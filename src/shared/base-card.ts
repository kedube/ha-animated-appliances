import { LitElement, html, nothing } from 'lit';
import type { CSSResultGroup, PropertyValues, TemplateResult } from 'lit';
import type { HassEntity, HomeAssistant, LovelaceCardConfig } from '../ha-types';
import { isAvailable } from '../ha-types';
import {
  type Candidate,
  deviceCandidates,
  deviceName,
  prefixCandidates,
  resolveDeviceId,
  resolveRoles,
  type RoleMap,
  type RoleSpecs,
} from './discovery';
import { VisibilityWatcher, prefersReducedMotion, subscribeFrame } from './anim';
import { ParticleField } from './particles';
import { cardStyles } from './styles';
import { icon } from './controls';
import { mdiAlertCircleOutline, mdiInformationOutline, mdiPower, mdiWaterAlert } from './icons';
import { DemoHass, type DemoFixture } from './demo';
import { hassLanguage, language, setLanguage, t, th } from '../i18n';

export interface BaseConfig extends LovelaceCardConfig {
  /** Device registry id to bind to (preferred). */
  device?: string;
  /** Alternatively, the primary entity of the appliance. */
  entity?: string;
  name?: string;
  /** Per-role entity overrides, e.g. { mist_level: number.bedroom_mist_level }. */
  entities?: Record<string, string>;
  show_header?: boolean;
  show_stats?: boolean;
  show_controls?: boolean;
  /** Set false to render a still image (no animation). */
  animations?: boolean;
  /** Render with simulated data instead of live entities. */
  demo?: boolean;
  /** What tapping the appliance does. */
  stage_tap?: 'more-info' | 'toggle' | 'none';
  /** 'auto' (default) splits stage/controls side-by-side on wide cards. */
  layout?: 'auto' | 'stacked';
}

/** How many ems a text is wide in the tiles' semibold: a little over what it measures. */
const ems = (text: string) => [...text].reduce((w, c) => w + (/[\s.,:'’]/.test(c) ? 0.3 : 0.645), 0);

/** The size at which a value and its unit (0.78rem, 2 px apart) fit across their tile. */
const fitted = (value: string, unit = '') =>
  `font-size:min(1.25rem, calc((100cqi - ${unit ? `${(ems(unit) * 0.78).toFixed(2)}rem - 2px` : '0px'}) / ${Math.max(0.6, ems(value)).toFixed(2)}))`;

export interface StatItem {
  key: string;
  icon?: string;
  label: string;
  value: string;
  unit?: string;
  sub?: string;
  tone?: 'warn' | 'error' | 'good';
  /** Every character counts (a serial number, a meter's reading): drawn smaller where the tile is too narrow, never cut short. */
  whole?: boolean;
  /** Tapping the tile opens this entity's more-info dialog. */
  entity?: string;
}

export interface AlertItem {
  icon?: string;
  text: string;
  tone?: 'warn' | 'error' | 'info';
}

export const ICON_WARN = mdiAlertCircleOutline;
export const ICON_INFO = mdiInformationOutline;
export const ICON_WATER_ALERT = mdiWaterAlert;

let instanceCounter = 0;

export abstract class ApplianceCard<R extends string, C extends BaseConfig = BaseConfig> extends LitElement {
  static styles: CSSResultGroup = cardStyles;

  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _visible: { state: true },
    _demoSnap: { state: true },
    _nonce: { state: true },
  };

  declare hass?: HomeAssistant;
  declare _config?: C;
  declare _visible: boolean;
  declare _demoSnap?: HomeAssistant;
  declare _nonce: number;
  // Set on every card by Home Assistant's hui-card. Declared (no field of their own) so that a card
  // member by the same name fails to compile: on a dashboard, Home Assistant's value would replace it.
  declare layout?: string;
  declare preview?: boolean;
  declare editMode?: boolean;
  declare isPanel?: boolean;

  /** Unique prefix for SVG ids inside this card instance. */
  protected readonly uid = `aa${(++instanceCounter).toString(36)}`;
  protected roles: RoleMap<R> = {};
  protected deviceId?: string;
  protected field?: ParticleField;

  private _rolesFor?: { entities: unknown; devices: unknown; config: unknown; count: number };
  private _seen = new Map<string, HassEntity | undefined>();
  private _seenDark?: boolean;
  /** The language the card last drew in. */
  private _seenLang?: string;
  private _demo?: DemoHass;
  private _demoUnsub?: () => void;
  private _watcher?: VisibilityWatcher;
  private _unsubFrame?: () => void;
  private _ro?: ResizeObserver;
  private _canvas?: HTMLCanvasElement;
  /** Fits the headlines again when the stage changes size. */
  private _fitRo?: ResizeObserver;
  private _fitStage?: Element;
  /** Headlines drawn smaller to fit, with the size their card gave them. */
  private _fitted = new WeakMap<HTMLElement, string>();
  private _pending = new Map<string, { value: unknown; until: number }>();
  /** One expiry redraw per optimistic value, so a short one set later can't cancel a longer one's. */
  private _pendingTimers = new Map<string, ReturnType<typeof setTimeout>>();
  /** Set by a bare requestUpdate(): the card itself asked to redraw. */
  private _forced = false;

  constructor() {
    super();
    this._visible = false;
    this._nonce = 0;
  }

  // ---- Subclass contract -------------------------------------------------

  protected abstract readonly roleSpecs: RoleSpecs<R>;
  protected abstract readonly primaryRole: R;
  /** Stage viewBox size [width, height]. */
  protected abstract readonly viewBox: [number, number];
  protected abstract readonly defaultName: string;
  protected abstract renderStage(): TemplateResult;
  protected renderOverlay(): TemplateResult | typeof nothing {
    return nothing;
  }
  /** More of the picture, under the stage on its backdrop (the AMS units beside an X1-Carbon). Nothing by default. */
  protected renderUnderStage(): TemplateResult | typeof nothing {
    return nothing;
  }
  protected renderControls(): TemplateResult | typeof nothing {
    return nothing;
  }
  protected stats(): StatItem[] {
    return [];
  }
  protected alerts(): AlertItem[] {
    return [];
  }
  protected statusText(): string {
    const e = this.ent(this.primaryRole);
    if (!e) return t('Not found');
    return this.h?.formatEntityState?.(e) ?? e.state;
  }
  /** Whether the appliance counts as "on" (accent styling, power button). */
  protected isOn(): boolean {
    const e = this.ent(this.primaryRole);
    return !!e && !['off', 'unavailable', 'unknown', 'standby'].includes(e.state);
  }
  protected hasPower(): boolean {
    return true;
  }
  /** The header button's icon: a power button, unless the card's button does something else (start/pause). */
  protected powerIcon(_on: boolean): string {
    return mdiPower;
  }
  /** The header button's label (title and aria-label). */
  protected powerLabel(on: boolean): string {
    return on ? t('Turn off') : t('Turn on');
  }
  protected togglePower(): void {
    const id = this.roles[this.primaryRole];
    if (!id) return;
    const domain = id.split('.')[0];
    const on = this.isOn();
    this.setPending('power', !on);
    void this.call(domain, on ? 'turn_off' : 'turn_on', { entity_id: id });
  }
  /** Return true while something on stage needs per-frame updates. */
  protected wantsAnimation(): boolean {
    return false;
  }
  /** Per-frame hook (only called while visible and animating). */
  protected onFrame(_dt: number, _now: number): void {}
  /** Update particle emitters to reflect current state. */
  protected syncEffects(_field: ParticleField): void {}
  /** Simulated device for previews. */
  protected demoFixture(): DemoFixture | undefined {
    return undefined;
  }
  /** Extra entity ids (outside roles) whose changes should re-render. */
  protected extraWatched(): string[] {
    return [];
  }
  /** Extra discovery candidates beyond the bound device (multi-device cards). */
  protected extraCandidates(_h: HomeAssistant): Candidate[] {
    return [];
  }
  /** Whether enough was discovered to render controls and readouts. */
  protected isFound(): boolean {
    const id = this.roles[this.primaryRole];
    return !!id && !!this.h?.states[id];
  }
  /** Device to bind when the config names none (auto-detection). */
  protected defaultDevice(_h: HomeAssistant): string | undefined {
    return undefined;
  }
  /** Called after roles are (re)resolved, for card-specific discovery. */
  protected afterResolve(_h: HomeAssistant): void {}
  /** A card's own stage-tap action (e.g. replaying a display); return true when handled. */
  protected handleStageTap(): boolean {
    return false;
  }

  // ---- Lovelace API ------------------------------------------------------

  setConfig(config: C): void {
    if (!config) throw new Error('Invalid configuration');
    if (config.entities && typeof config.entities !== 'object') {
      throw new Error('`entities` must be a mapping of role: entity_id');
    }
    this._config = config;
    this._rolesFor = undefined;
    this.setupDemo();
  }

  getCardSize(): number {
    return 8;
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto', min_columns: 6 };
  }

  // ---- Helpers for subclasses -------------------------------------------

  /** The effective hass object (live or simulated). */
  protected get h(): HomeAssistant | undefined {
    return this._config?.demo ? this._demoSnap : this.hass;
  }

  protected get dark(): boolean {
    return !!this.h?.themes?.darkMode;
  }

  protected get animationsEnabled(): boolean {
    return this._config?.animations !== false && !prefersReducedMotion();
  }

  protected ent(role: R): HassEntity | undefined {
    const id = this.roles[role];
    return id ? this.h?.states[id] : undefined;
  }

  protected has(role: R): boolean {
    return isAvailable(this.ent(role));
  }

  protected st(role: R): string | undefined {
    return this.ent(role)?.state;
  }

  protected num(role: R, attr?: string): number | undefined {
    const e = this.ent(role);
    if (!isAvailable(e)) return undefined;
    const raw = attr ? e.attributes[attr] : e.state;
    const n = typeof raw === 'number' ? raw : parseFloat(raw);
    return Number.isFinite(n) ? n : undefined;
  }

  protected attr<T = any>(role: R, key: string): T | undefined {
    return this.ent(role)?.attributes[key] as T | undefined;
  }

  protected isTrue(role: R): boolean {
    const s = this.st(role);
    return s === 'on' || s === 'true' || s === 'open' || s === 'problem';
  }

  protected eid(role: R): string | undefined {
    return this.roles[role];
  }

  protected fmt(n: number | undefined, digits = 0): string {
    if (n === undefined || Number.isNaN(n)) return '—';
    const lang = this.h?.locale?.language || undefined;
    try {
      return new Intl.NumberFormat(lang, { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);
    } catch {
      return n.toFixed(digits);
    }
  }

  protected setPending(key: string, value: unknown, ms = 10000): void {
    this._pending.set(key, { value, until: Date.now() + ms });
    clearTimeout(this._pendingTimers.get(key));
    this._pendingTimers.set(
      key,
      setTimeout(() => {
        this._pendingTimers.delete(key);
        this.requestUpdate();
      }, ms + 50),
    );
    this.requestUpdate();
  }

  /** Optimistic value while a service call is in flight. */
  protected pending<T>(key: string, actual: T): T {
    const p = this._pending.get(key);
    if (!p) return actual;
    if (Date.now() > p.until || p.value === actual) {
      this._pending.delete(key);
      return actual;
    }
    return p.value as T;
  }

  protected clearPending(key: string): void {
    this._pending.delete(key);
  }

  /**
   * Call an action, and say whether Home Assistant took it; a failure clears the optimistic values and
   * tells the user. With `response`, ask for the action's answer too.
   */
  protected async call(
    domain: string,
    service: string,
    data: Record<string, unknown>,
    opts: { response?: boolean } = {},
  ): Promise<{ ok: boolean; response?: unknown }> {
    const h = this.h;
    if (!h) return { ok: false };
    try {
      if (!opts.response) {
        await h.callService(domain, service, data);
        return { ok: true };
      }
      const r = (await h.callService(domain, service, data, undefined, true, true)) as { response?: unknown } | undefined;
      return { ok: true, response: r?.response };
    } catch (err: any) {
      this._pending.clear();
      this.requestUpdate();
      const message = t('{action} failed: {error}', { action: `${domain}.${service}`, error: String(err?.message ?? err) });
      this.dispatchEvent(new CustomEvent('hass-notification', { detail: { message }, bubbles: true, composed: true }));
      console.warn('[animated-appliances]', `${domain}.${service} failed: ${err?.message ?? err}`);
      return { ok: false };
    }
  }

  protected moreInfo(entityId?: string): void {
    if (!entityId || this._config?.demo) return;
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
  }

  // ---- Internals ---------------------------------------------------------

  /** The user's language: Home Assistant's, even in demo mode (the simulated house speaks the browser's). */
  private languageCode(): string | undefined {
    return hassLanguage(this.hass) ?? hassLanguage(this.h);
  }

  private setupDemo(): void {
    const want = !!this._config?.demo;
    if (want && !this._demo) {
      const fx = this.demoFixture();
      if (fx) {
        this._demo = new DemoHass().add(fx);
        this._demo.darkMode = !!this.hass?.themes?.darkMode;
        this._demo.language = hassLanguage(this.hass) ?? this._demo.language;
        if (this.isConnected) this._demoUnsub = this._demo.subscribe((s) => (this._demoSnap = s));
      }
    } else if (!want && this._demo) {
      this._demoUnsub?.();
      this._demoUnsub = undefined;
      this._demo = undefined;
      this._demoSnap = undefined;
    }
  }

  private resolve(): void {
    const h = this.h;
    const cfg = this._config;
    if (!h || !cfg) return;
    const count = Object.keys(h.states).length;
    const key = this._rolesFor;
    if (key && key.entities === h.entities && key.devices === h.devices && key.config === cfg && key.count === count) {
      return;
    }
    this._rolesFor = { entities: h.entities, devices: h.devices, config: cfg, count };
    const demoDeviceId = this._config?.demo
      ? cfg.device && h.devices?.[cfg.device]
        ? cfg.device
        : Object.keys(h.devices ?? {})[0]
      : undefined;
    this.deviceId = demoDeviceId ?? resolveDeviceId(h, cfg) ?? (cfg.entity ? undefined : this.defaultDevice(h));
    let candidates = this.deviceId ? deviceCandidates(h, this.deviceId) : [];
    if (!candidates.length && cfg.entity) candidates = prefixCandidates(h, cfg.entity);
    candidates = [...candidates, ...this.extraCandidates(h)];
    const overrides = { ...(cfg.entities ?? {}) } as Partial<Record<R, string>>;
    if (cfg.entity && !overrides[this.primaryRole] && h.states[cfg.entity]) {
      overrides[this.primaryRole] = cfg.entity;
    }
    this.roles = resolveRoles(h, candidates, this.roleSpecs, overrides);
    // Second pass for roles that may live on a companion device (smart plug…).
    const primary = this.roles[this.primaryRole];
    const missing = (Object.keys(this.roleSpecs) as R[]).filter((r) => !this.roles[r] && this.roleSpecs[r].nearby);
    if (primary && missing.length) {
      const taken = new Set(Object.values(this.roles) as string[]);
      const near = prefixCandidates(h, primary).filter((c) => !taken.has(c.entityId));
      const sub = Object.fromEntries(missing.map((r) => [r, this.roleSpecs[r]])) as RoleSpecs<R>;
      Object.assign(this.roles, resolveRoles(h, near, sub));
    }
    this.afterResolve(h);
  }

  private watchedIds(): string[] {
    return [...(Object.values(this.roles) as string[]), ...this.extraWatched()];
  }

  /**
   * A bare requestUpdate() (no property name) comes from the card itself: an
   * optimistic value, a toggle, statistics that just arrived. shouldUpdate()
   * filters hass churn, so remember these and always let them through.
   */
  override requestUpdate(...args: Parameters<LitElement['requestUpdate']>): void {
    if (args[0] === undefined) this._forced = true;
    super.requestUpdate(...args);
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!this._config) return false;
    if (this._forced) {
      this._forced = false;
      return true;
    }
    for (const k of changed.keys()) if (k !== 'hass' && k !== '_demoSnap') return true;
    const h = this.h;
    if (!h) return false;
    if (!this._rolesFor || this._rolesFor.entities !== h.entities || this._rolesFor.devices !== h.devices) return true;
    if (Object.keys(h.states).length !== this._rolesFor.count) return true;
    if (!!h.themes?.darkMode !== this._seenDark) return true;
    if (this.languageCode() !== this._seenLang) return true;
    for (const id of this.watchedIds()) if (h.states[id] !== this._seen.get(id)) return true;
    return false;
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    if (changed.has('hass') && this._demo && this.hass) {
      const dark = !!this.hass.themes?.darkMode;
      if (dark !== this._demo.darkMode) this._demo.setDarkMode(dark);
      // the simulated home speaks the dashboard's language, so its numbers and dates are written the same way
      const lang = hassLanguage(this.hass);
      if (lang && lang !== this._demo.language) this._demo.setLanguage(lang);
    }
    const lang = this.languageCode();
    setLanguage(lang);
    // words worked out while finding the entities (a panel's fallback name) are found again in the new language
    if (lang !== this._seenLang) this._rolesFor = undefined;
    this._seenLang = lang;
    this.resolve();
    const h = this.h;
    this._seen.clear();
    if (h) for (const id of this.watchedIds()) this._seen.set(id, h.states[id]);
    this._seenDark = !!h?.themes?.darkMode;
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (this._demo && !this._demoUnsub) this._demoUnsub = this._demo.subscribe((s) => (this._demoSnap = s));
    this._watcher = new VisibilityWatcher(this, (v) => {
      this._visible = v;
      this.ensureLoop();
    });
    this._watcher.start();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._watcher?.stop();
    this._watcher = undefined;
    this._unsubFrame?.();
    this._unsubFrame = undefined;
    this._ro?.disconnect();
    this._ro = undefined;
    this._fitRo?.disconnect();
    this._fitRo = undefined;
    this._fitStage = undefined;
    this._demoUnsub?.();
    this._demoUnsub = undefined;
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    const canvas = this.renderRoot.querySelector<HTMLCanvasElement>('canvas.fx') ?? undefined;
    if (canvas !== this._canvas) {
      this._canvas = canvas;
      this._ro?.disconnect();
      if (canvas) {
        this.field = new ParticleField(canvas, this.viewBox[0], this.viewBox[1]);
        this._ro = new ResizeObserver(() => {
          this.field?.resize();
          this.field?.draw();
        });
        this._ro.observe(canvas);
      } else {
        this.field = undefined;
      }
    }
    if (this.field) {
      this.syncEffects(this.field);
      if (!this.animationsEnabled) {
        // Still image: pre-simulate so plumes look natural, then freeze.
        this.field.clear();
        this.field.prewarm(3);
        this.field.draw();
      }
    }
    const stage = this.renderRoot.querySelector('.stage') ?? undefined;
    if (stage !== this._fitStage) {
      this._fitStage = stage;
      this._fitRo?.disconnect();
      this._fitRo = undefined;
      if (stage) {
        this._fitRo = new ResizeObserver(() => this.fitHeadlines());
        this._fitRo.observe(stage);
      }
    }
    this.fitHeadlines();
    this.ensureLoop();
  }

  /**
   * A headline over the stage that's wider than its hero (the room beside the drawing) is drawn smaller to fit, so it
   * stays off the drawing: a translation, mostly, as the heroes were sized for English, which is drawn as it always was.
   */
  private fitHeadlines(): void {
    for (const big of this.renderRoot.querySelectorAll<HTMLElement>('.hero .big')) {
      const own = this._fitted.get(big);
      if (own !== undefined) {
        big.style.fontSize = own;
        this._fitted.delete(big);
      }
      if (language() === 'en') continue;
      const room = big.parentElement?.clientWidth ?? 0;
      const need = big.scrollWidth;
      if (!room || need <= room + 1) continue;
      this._fitted.set(big, big.style.fontSize);
      big.style.fontSize = `${Math.floor((parseFloat(getComputedStyle(big).fontSize) * room * 10) / need) / 10}px`;
    }
  }

  private ensureLoop(): void {
    const run =
      this._visible && this.animationsEnabled && (this.wantsAnimation() || (this.field?.active ?? false));
    if (run && !this._unsubFrame) {
      this._unsubFrame = subscribeFrame((dt, now) => this.frame(dt, now));
    } else if (!run && this._unsubFrame) {
      this._unsubFrame();
      this._unsubFrame = undefined;
    }
  }

  private frame(dt: number, now: number): void {
    this.onFrame(dt, now);
    if (this.field) {
      this.field.update(dt);
      this.field.draw();
    }
    if (!this.wantsAnimation() && !(this.field?.active ?? false)) {
      this._unsubFrame?.();
      this._unsubFrame = undefined;
    }
  }

  private onStageTap(): void {
    if (this.handleStageTap()) return;
    const action = this._config?.stage_tap ?? 'more-info';
    if (action === 'toggle' && this.hasPower()) this.togglePower();
    else if (action === 'more-info') this.moreInfo(this.roles[this.primaryRole]);
  }

  protected cardTitle(): string {
    const h = this.h;
    if (this._config?.name) return this._config.name;
    const dn = h && this.deviceId ? deviceName(h, this.deviceId) : undefined;
    if (dn) return dn;
    const e = this.ent(this.primaryRole);
    return (e?.attributes.friendly_name as string) || t(this.defaultName);
  }

  protected renderHeader(): TemplateResult | typeof nothing {
    if (this._config?.show_header === false) return nothing;
    const on = this.pending('power', this.isOn());
    const avail = this.has(this.primaryRole);
    const alerts = this.alerts();
    const dotCls = !avail ? '' : alerts.some((a) => a.tone !== 'info') ? 'warn' : on ? 'on' : '';
    return html`<div class="header">
      <div class="titles">
        <div class="title">${this.cardTitle()}</div>
        <div class="subtitle"><span class="dot ${dotCls}"></span><span>${this.statusText()}</span></div>
      </div>
      ${this.hasPower() && avail
        ? html`<button
            class="power ${on ? 'on' : ''}"
            title=${this.powerLabel(on)}
            aria-label=${this.powerLabel(on)}
            aria-pressed=${on ? 'true' : 'false'}
            @click=${() => this.togglePower()}
          >
            ${icon(this.powerIcon(on))}
          </button>`
        : nothing}
    </div>`;
  }

  protected renderStats(): TemplateResult | typeof nothing {
    if (this._config?.show_stats === false) return nothing;
    const items = this.stats();
    if (!items.length) return nothing;
    const n = items.length;
    const stacked = n <= 4 ? n : 3;
    const narrow = n === 4 ? 2 : Math.min(n, 3);
    const split = n <= 3 ? n : n === 4 ? 2 : 3;
    return html`<div class="stats ${n > 4 && items.some((s) => s.whole) ? 'roomy' : ''}" style="--cols-stacked:${stacked};--cols-narrow:${narrow};--cols-split:${split}">
      ${items.map((s) => {
        const body = html`<div class="label">${s.icon ? icon(s.icon) : nothing}<span>${s.label}</span></div>
          <div class="value" style=${s.whole ? fitted(s.value, s.unit) : nothing}>${s.value}${s.unit ? html`<span class="unit">${s.unit}</span>` : nothing}</div>
          ${s.sub ? html`<div class="sub">${s.sub}</div>` : nothing}`;
        const cls = `stat ${s.tone ?? ''}${s.whole ? ' whole' : ''}`;
        return s.entity && !this._config?.demo
          ? html`<button class=${cls} @click=${() => this.moreInfo(s.entity)}>${body}</button>`
          : html`<div class=${cls}>${body}</div>`;
      })}
    </div>`;
  }

  protected renderAlerts(): TemplateResult | typeof nothing {
    const items = this.alerts();
    if (!items.length) return nothing;
    return html`<div class="alerts" role="status">
      ${items.map(
        (a) => html`<div class="alert ${a.tone ?? 'warn'}">${icon(a.icon ?? ICON_WARN)}<span>${a.text}</span></div>`,
      )}
    </div>`;
  }

  protected renderMissing(): TemplateResult {
    return html`<div class="unavailable">
      ${th('{name} not found.', { name: html`<b>${t(this.defaultName)}</b>` })}<br />
      ${th('Pick the device in the card editor, or set {entity} / {entities} in YAML.', {
        entity: html`<code>entity:</code>`,
        entities: html`<code>entities:</code>`,
      })}
      ${th('Add {demo} to preview the card with simulated data.', { demo: html`<code>demo: true</code>` })}
    </div>`;
  }

  protected render() {
    if (!this._config) return nothing;
    const h = this.h;
    const found = !!h && this.isFound();
    const [w, hgt] = this.viewBox;
    const split = (this._config.layout ?? 'auto') === 'auto';
    const showControls = this._config.show_controls !== false;
    // lang: the language the card's text is in, for screen readers, glyphs, quotes and the longer-language styles
    return html`<ha-card lang=${language()}>
      <div class="shell ${split ? 'split' : ''}">
        ${this.renderHeader()}
        <div class="stage-wrap">
          <div
            class="stage ${this._visible ? '' : 'paused'} ${this.animationsEnabled ? '' : 'still'}"
            style="aspect-ratio:${w} / ${hgt}"
            role="button"
            tabindex="0"
            aria-label=${t('{name} details', { name: this.cardTitle() })}
            @click=${() => this.onStageTap()}
            @keydown=${(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && this.onStageTap()}
          >
            ${this.renderStage()}
            <canvas class="fx"></canvas>
            <div class="overlay">${this.renderOverlay()}</div>
          </div>
          ${this.renderUnderStage()}
        </div>
        <div class="side">
          ${found
            ? html`${this.renderAlerts()}${this.renderStats()}${showControls
                ? html`<div class="controls">${this.renderControls()}</div>`
                : nothing}`
            : this.renderMissing()}
        </div>
      </div>
    </ha-card>`;
  }

  /** Force a re-render (e.g. for time-based display cycling). */
  protected bump(): void {
    this._nonce++;
  }
}
