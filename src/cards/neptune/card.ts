import { css, html, nothing, render, svg } from 'lit';
import type { PropertyValues } from 'lit';
import { keyed } from 'lit/directives/keyed.js';
import { ApplianceCard, ICON_WATER_ALERT, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { deviceCandidates, type Candidate, type RoleSpecs } from '../../shared/discovery';
import type { HomeAssistant } from '../../ha-types';
import { isAvailable } from '../../ha-types';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { barChart, chartStyles, type Bar } from '../../shared/chart';
import { agoText } from '../../shared/live-meter';
import { ReadingLog, stepSize, type DayUse } from '../../shared/readings';
import { heardAt, isBoard, meterId, meterIdEntity, meterName } from '../../shared/radio-meter';
import { rowDate } from '../../shared/stats';
import { clockText } from '../../shared/printer';
import { icon } from '../../shared/controls';
import { mdiCalendarMonth, mdiChartBar, mdiGauge, mdiIdentifier, mdiPipeLeak, mdiSwapHorizontal, mdiWater, mdiWaterOffOutline, mdiWifiOff } from '../../shared/icons';
import { STAGE, VB, renderMeter } from './render';
import { renderLcd } from './lcd';
import { ROLE_SPECS, findMeterDevice, findMeterEntity, siblings, withoutLeakNow, type Role } from './discovery';
import {
  DAY_BINS,
  GAL_PER_FT3,
  GAL_PER_M3,
  LARGE_STEP_GAL,
  READING_AT,
  REGISTERS,
  SLOW_GPM,
  flagValue,
  flagsFrom,
  flowFrom,
  gpmPer,
  knownDecimals,
  lcdFor,
  readingsFrom,
  registerFor,
  scaleFor,
  screenAt,
  usedByDay,
  type Flags,
  type Flow,
  type Lcd,
  type Reading,
  type Register,
  type RegisterSpec,
  type Scale,
} from './model';
import { neptuneFixture } from './fixture';
import { locale, msg, t, tn, tx } from '../../i18n';

export interface NeptuneConfig extends BaseConfig {
  /** What the register counts in, printed under its display. 'auto' (default) goes by the reading's unit. */
  register?: 'auto' | Register;
  /** The reading times this is a volume: in its own unit, or in the register's if it has none. */
  multiplier?: number;
  /** Added to the reading, in the register's unit, to match the display. */
  reading_offset?: number;
  history_days?: number;
}

/** The recorder keeps ten days of states unless told otherwise. */
const HISTORY_DAYS = 10;
/** The radio sends every 14 seconds: not heard for this long, something's wrong. */
const SILENT_MS = 6 * 3_600_000;
const TICK_MS = 250;

export class NeptuneWaterMeterCard extends ApplianceCard<Role, NeptuneConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    chartStyles,
    css`
      :host {
        --aa-accent: #1f8fe0;
      }
      /* The display and the radio's waves on layers of their own, so the meter under them isn't painted again. */
      .lcd,
      .waves {
        pointer-events: none;
        will-change: transform;
      }
      .waves path {
        fill: none;
        stroke: var(--aa-accent);
        stroke-linecap: round;
        opacity: 0;
        animation: wave 1.5s ease-out both;
      }
      .waves path:nth-child(2) {
        animation-delay: 0.16s;
      }
      .waves path:nth-child(3) {
        animation-delay: 0.32s;
      }
      @keyframes wave {
        0% {
          opacity: 0;
        }
        22% {
          opacity: 0.85;
        }
        100% {
          opacity: 0;
        }
      }
      .drop {
        display: inline-block;
        width: 0.62em;
        height: 0.62em;
        margin-right: 0.7em;
        border-radius: 0 50% 50% 50%;
        background: linear-gradient(135deg, #7cc8f7, var(--aa-accent));
        transform: rotate(45deg);
        vertical-align: 0.06em;
        animation: drip 1.1s cubic-bezier(0.5, 0, 0.8, 0.5) infinite;
      }
      .drop.slow {
        animation-duration: 2.6s;
      }
      @keyframes drip {
        0% {
          transform: translateY(-0.6em) rotate(45deg) scale(0.35);
          opacity: 0;
        }
        25% {
          transform: translateY(-0.35em) rotate(45deg) scale(1);
          opacity: 1;
        }
        45% {
          transform: translateY(-0.28em) rotate(45deg) scale(1);
        }
        100% {
          transform: translateY(0.55em) rotate(45deg) scale(0.8);
          opacity: 0;
        }
      }
      .stage.still .drop {
        opacity: 1;
      }
      /* The meter fills two thirds of the stage: the readout is drawn to fit the rest. */
      .hero .big {
        font-size: clamp(1.1rem, 7.4cqi, 2.5rem);
      }
      @container (min-width: 620px) {
        .shell.split .hero .big {
          font-size: clamp(1.5rem, 4.1cqi, 2.5rem);
        }
      }
      .checks {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .check {
        display: grid;
        grid-template-columns: auto 1fr;
        align-content: center;
        align-items: center;
        column-gap: 9px;
        padding: 9px 11px;
        border-radius: 12px;
        background: var(--aa-surface);
        font-size: 0.8rem;
        line-height: 1.25;
        color: var(--aa-fg2);
      }
      .check svg {
        width: 19px;
        height: 19px;
        grid-row: span 2;
        color: var(--aa-ok);
      }
      .check b {
        font-weight: 600;
        color: var(--aa-fg);
      }
      .check.note svg {
        color: var(--aa-fg2);
      }
      .check.warn svg {
        color: var(--aa-warn);
      }
      .check.error svg {
        color: var(--aa-error);
      }
    `,
  ];

  protected readonly primaryRole = 'reading' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Water Meter');
  protected readonly roleSpecs: RoleSpecs<Role> = ROLE_SPECS;

  /** The reading's states and daily statistics. */
  private readonly log = new ReadingLog(() => {
    this.memo = undefined;
    this.requestUpdate();
  });
  private memo?: { key: string; reg: RegisterSpec; scale: Scale; known: number; step: number; readings: Reading[]; days: Map<string, number> };

  /** The display: when it woke, and what it shows (gallons), on its way from one reading to the next. */
  private wokeAt?: number;
  private shown?: number;
  private glide?: { from: number; to: number; t0: number; ms: number };
  private lcdKey = '';
  /** Radio messages heard: each sends its waves. */
  private heard = 0;
  private heardKey?: string;
  private timer?: ReturnType<typeof setInterval>;
  private tickKey = '';

  static getConfigElement() {
    return document.createElement('neptune-water-meter-card-editor');
  }

  static getStubConfig(hass: HomeAssistant) {
    try {
      const device = hass?.entities ? findMeterDevice(hass) : undefined;
      if (device) return { device };
      const entity = hass?.states ? findMeterEntity(hass) : undefined;
      if (entity) return { entity };
    } catch {
      /* fall through to demo */
    }
    return { demo: true };
  }

  protected demoFixture() {
    return neptuneFixture({ simulate: true });
  }

  protected hasPower(): boolean {
    return false;
  }

  protected cardTitle(): string {
    return this._config?.name || (this.h && isBoard(this.h, this.deviceId) && meterName(this.h, this.eid('reading'))) || super.cardTitle();
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    return findMeterDevice(h);
  }

  /** A meter without a device: its total (the configured entity, or the one found) and the sensors named like it. */
  protected extraCandidates(h: HomeAssistant): Candidate[] {
    // Set to the meter reader, as it was before its meters had devices of their own: its Neptune.
    const own = isBoard(h, this.deviceId) ? findMeterDevice(h) : undefined;
    if (own && own !== this.deviceId) return deviceCandidates(h, own);
    if (this.deviceId) return [];
    const id = this._config?.entity ?? this._config?.entities?.reading ?? findMeterEntity(h);
    return id ? siblings(h, id) : [];
  }

  protected afterResolve(h: HomeAssistant): void {
    if (!this._config?.entities?.leak) this.roles = withoutLeakNow(h, this.roles);
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.timer = setInterval(() => this.tick(), TICK_MS);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
  }

  // ---- the meter's numbers ---------------------------------------------------------------------------

  /** The reading's states as gallons, with what they're counted in: worked out again only when they change. */
  private data() {
    const e = this.ent('reading');
    const unit = e?.attributes.unit_of_measurement;
    const set = this._config?.register;
    const register: Register = set && set !== 'auto' ? set : registerFor(unit);
    const rows = this.log.rows;
    const last = rows[rows.length - 1];
    const tz = this.h?.config?.time_zone;
    const key = [register, unit, this._config?.multiplier, this._config?.reading_offset, tz, this.log.past.length, rows.length, last?.t, last?.s].join('|');
    if (this.memo?.key === key) return this.memo;
    const reg = REGISTERS[register];
    const states = rows.map((r) => r.s).filter((s) => Number.isFinite(parseFloat(s)));
    const scale = scaleFor(unit, reg, states, this._config?.multiplier);
    const readings = readingsFrom(rows, scale);
    const known = knownDecimals(states, scale, reg);
    // In gallons, and no finer than the register's last place the radio sends.
    const step = Math.max(reg.gal / 10 ** known, stepSize(states, e && { state: e.state, raw: e.attributes.raw }) * scale.gal);
    this.memo = { key, reg, scale, known, step, readings, days: usedByDay(readings, tz) };
    return this.memo;
  }

  private register(): Register {
    const set = this._config?.register;
    return set && set !== 'auto' ? set : registerFor(this.ent('reading')?.attributes.unit_of_measurement);
  }

  /** The register's total now, in gallons; undefined when the meter isn't reporting. */
  private total(): number | undefined {
    const n = this.num('reading');
    if (n === undefined) return undefined;
    const { scale, reg } = this.data();
    return n * scale.gal + (this._config?.reading_offset ?? 0) * reg.gal;
  }

  /**
   * The flow: a flow sensor's own figure if there is one, else the average the last readings give. A meter that
   * only reports in large steps gives none.
   */
  private flow(): Flow | undefined {
    const f = this.num('flow');
    if (f !== undefined) {
      const per = gpmPer(this.attr<string>('flow', 'unit_of_measurement')) ?? 1;
      return { gpm: f * per, span: 0 };
    }
    const { readings, step } = this.data();
    return isAvailable(this.ent('reading')) ? flowFrom(readings, Date.now(), step) : undefined;
  }

  /** The step the meter reports in (gallons), if that's too large to tell the flow from. */
  private largeStep(): number | undefined {
    const { step } = this.data();
    return this.num('flow') === undefined && step > LARGE_STEP_GAL ? step : undefined;
  }

  private flags(): Flags {
    const out = flagsFrom(this.ent('reading')?.attributes);
    const from = (role: Role, name: keyof Flags) => {
      const n = this.has(role) ? flagValue(name, this.st(role)) : undefined;
      if (n !== undefined) out[name] = n;
    };
    from('leak_now', 'leakNow');
    from('leak', 'leak');
    from('backflow', 'backflow');
    from('no_use', 'noUse');
    return out;
  }

  /** When the radio was last heard, if it's reported. */
  private lastHeard(): Date | undefined {
    return this.h && heardAt(this.h, this.ent('reading'), this.st('last_seen'));
  }

  private today(): string {
    return rowDate(Date.now(), this.h?.config?.time_zone).toDateString();
  }

  /** The last `n` days' use, in gallons: today's from the readings, the others from statistics where there are any. */
  private days(n: number): DayUse[] {
    const { days, readings, scale } = this.data();
    return this.log.days(n, readings, days, scale.gal, this.h?.config?.time_zone);
  }

  private historyDays(): number {
    return this._config?.history_days ?? 14;
  }

  // ---- units ---------------------------------------------------------------------------------------------

  /** A volume as this meter's owner knows it: gallons, cubic feet, or litres on a cubic-metre register. */
  private volume(gal: number): { value: string; unit: string; digits: number; n: number } {
    const r = this.register();
    if (r === 'cubic_feet') {
      const n = gal / GAL_PER_FT3;
      const digits = n < 10 ? 2 : n < 100 ? 1 : 0;
      return { value: this.fmt(n, digits), unit: 'ft³', digits, n };
    }
    if (r === 'cubic_meters') {
      const n = (gal / GAL_PER_M3) * 1000;
      return { value: this.fmt(n), unit: 'L', digits: 0, n };
    }
    const digits = gal < 10 ? 1 : 0;
    return { value: this.fmt(gal, digits), unit: 'gal', digits, n: gal };
  }

  /** A volume in the everyday unit beside it: gallons for a cubic-foot register. */
  private alsoGallons(gal: number | undefined): string | undefined {
    return gal !== undefined && this.register() === 'cubic_feet' ? `${this.fmt(gal, gal < 10 ? 1 : 0)} gal` : undefined;
  }

  private rate(gpm: number): { value: string; unit: string } {
    const metric = this.register() === 'cubic_meters';
    const n = Math.abs(metric ? (gpm / GAL_PER_M3) * 1000 : gpm);
    const value = n > 0 && n < 0.01 ? `<${this.fmt(0.01, 2)}` : this.fmt(n, n < 1 ? 2 : n < 100 ? 1 : 0);
    return { value, unit: metric ? 'L/min' : 'gal/min' };
  }

  /** A large step in the register's unit, kept together: "10 gal". */
  private stepText(gal: number): string {
    const reg = REGISTERS[this.register()];
    const n = gal / reg.gal;
    return `${this.fmt(n, Math.abs(n - Math.round(n)) < 0.005 ? 0 : n < 1 ? 2 : 1)}\u00a0${reg.unit}`;
  }

  // ---- words -----------------------------------------------------------------------------------------------

  protected isOn(): boolean {
    return Math.abs(this.flow()?.gpm ?? 0) > 0;
  }

  protected statusText(): string {
    if (!this.ent('reading')) return t('Not found');
    if (!this.has('reading')) return t('Not reporting');
    const f = this.flow();
    if (f && f.gpm < 0) return t('Water flowing back');
    if (f && f.gpm > 0) {
      const r = this.rate(f.gpm);
      return t('Water running · ≈ {flow}', { flow: `${r.value} ${r.unit}` });
    }
    if (f) return t('No water running');
    const today = this.largeStep() ? this.days(1)[0].value : undefined;
    if (today === undefined) return t('Waiting for the next reading');
    const v = this.volume(today);
    return t('{amount} used today', { amount: `${v.value} ${v.unit}` });
  }

  protected stats(): StatItem[] {
    const reading = this.eid('reading');
    const items: StatItem[] = [];
    const days = this.days(Math.max(2, this.historyDays()));
    const now = days[days.length - 1];
    const before = days[days.length - 2];
    const tile = (key: string, icon: string, label: string, gal: number) => {
      const v = this.volume(gal);
      items.push({ key, icon, label, value: v.value, unit: v.unit, sub: this.alsoGallons(gal), entity: reading });
    };
    if (now.value !== undefined) tile('today', mdiWater, t('Today'), now.value);
    if (before.value !== undefined && !before.partial) tile('yesterday', mdiCalendarMonth, t('Yesterday'), before.value);
    const whole = days.filter((d) => !d.partial && d.value !== undefined);
    if (whole.length > 1) tile('average', mdiChartBar, t('Average day'), whole.reduce((s, d) => s + d.value!, 0) / whole.length);
    const total = this.total();
    const { reg, known } = this.data();
    const at = this.lastHeard();
    const id = this.h && meterId(this.h, reading);
    items.push({
      key: 'register',
      icon: mdiGauge,
      label: t('Register'),
      value: this.fmt(total === undefined ? undefined : Math.floor((total / reg.gal) * 10 ** known + 1e-4) / 10 ** known, known),
      unit: total === undefined ? undefined : reg.unit,
      whole: true,
      sub: at && !id ? t('heard {when}', { when: agoText(at) }) : undefined,
      entity: reading,
    });
    if (id) {
      items.push({
        key: 'id',
        icon: mdiIdentifier,
        label: t('Meter ID'),
        value: id,
        whole: true,
        sub: at ? t('heard {when}', { when: agoText(at) }) : undefined,
        entity: meterIdEntity(this.h!, reading) ?? reading,
      });
    }
    return items;
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    if (!this.has('reading')) {
      return [{ icon: mdiWifiOff, tone: 'warn', text: t('The meter’s sensor isn’t available. Check the SDR receiver and the program that reads it.') }];
    }
    const f = this.flags();
    if (f.leakNow === 2) out.push({ icon: ICON_WATER_ALERT, tone: 'error', text: t('Continuous leak: water has run in every quarter hour of the last 24 hours.') });
    else if (f.leakNow === 1) out.push({ icon: ICON_WATER_ALERT, tone: 'warn', text: t('Possible leak: water has run on and off through more than half of the last 24 hours.') });
    if (f.backflow === 2) out.push({ icon: mdiSwapHorizontal, tone: 'warn', text: t('A lot of water has flowed backward through the meter in the last 35 days.') });
    else if (f.backflow === 1) out.push({ icon: mdiSwapHorizontal, tone: 'info', text: t('A little water has flowed backward through the meter in the last 35 days.') });
    const at = this.lastHeard();
    if (at && Date.now() - at.getTime() > SILENT_MS) {
      out.push({ icon: mdiWifiOff, tone: 'warn', text: t('The meter was last heard {when}. Its radio sends every 14 seconds, so check the SDR receiver.', { when: agoText(at) }) });
    }
    return out;
  }

  // ---- stage -------------------------------------------------------------------------------------------------

  protected renderStage() {
    const id = this.deviceId;
    const serial = (id && this.h?.devices?.[id]?.serial_number) || this.eid('reading') || 'neptune';
    return html`${renderMeter({ register: this.register(), serial, dark: this.dark }, this.uid)}
      <svg class="lcd" viewBox="0 0 ${VB[0]} ${VB[1]}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"></svg>
      <svg class="waves" viewBox="0 0 ${VB[0]} ${VB[1]}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        ${this.heard > 0
          ? keyed(
              this.heard,
              svg`<g transform=${STAGE} stroke-width="9">${[218, 258, 298].map((r) => {
                const at = (deg: number) => `${(700 + r * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(262 + r * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`;
                return svg`<path d=${`M${at(-42)}A${r} ${r} 0 0 1 ${at(-8)}`} />`;
              })}</g>`,
            )
          : nothing}
      </svg>`;
  }

  protected renderOverlay() {
    if (!this.isFound()) return nothing;
    if (!this.has('reading')) return html`<div class="hero right" style="top:30%;max-width:31%"><div class="big">—</div><div class="cap">${t('Not reporting')}</div></div>`;
    const f = this.flow();
    if (f && f.gpm !== 0) {
      const r = this.rate(f.gpm);
      const min = Math.round(f.span / 60_000);
      return html`<div class="hero right" style="top:30%;max-width:31%">
        <div class="big">${r.value}<span class="u">${r.unit}</span></div>
        <div class="cap"><span class="drop ${Math.abs(f.gpm) < SLOW_GPM ? 'slow' : ''}"></span>${f.gpm < 0 ? t('Flowing back') : t('Water running')}</div>
        ${f.span > 0 && min > 1 ? html`<div class="cap2">${tn('average over {n} minute', 'average over {n} minutes', min)}</div>` : nothing}
      </div>`;
    }
    const today = this.days(1)[0].value;
    if (today === undefined) return html`<div class="hero right" style="top:30%;max-width:31%"><div class="big">—</div><div class="cap">${t('Waiting for data')}</div></div>`;
    const v = this.volume(today);
    const step = this.largeStep();
    return html`<div class="hero right" style="top:30%;max-width:31%">
      <div class="big">${v.value}<span class="u">${v.unit}</span></div>
      <div class="cap">${t('Used today')}</div>
      ${step ? html`<div class="cap2">${t('counts in steps of {step}', { step: this.stepText(step) })}</div>` : nothing}
      ${f?.last !== undefined ? html`<div class="cap2">${t('last use {when}', { when: (clockText(this.h, new Date(f.last), true) ?? '').replace(/ /g, '\u00a0') })}</div>` : nothing}
    </div>`;
  }

  // ---- the display ---------------------------------------------------------------------------------------------

  /** Follow the total: a new reading counts up on the display; a first one, a correction or a new register just appears. */
  private follow(now: number): void {
    const total = this.total();
    if (total === undefined) {
      this.shown = undefined;
      this.glide = undefined;
      return;
    }
    const to = this.glide?.to ?? this.shown;
    if (to !== undefined && Math.abs(total - to) < 1e-6) return;
    const d = to === undefined || this.shown === undefined ? NaN : total - this.shown;
    if (!(Math.abs(d) <= 500) || !this.animationsEnabled || !this._visible) {
      this.shown = total;
      this.glide = undefined;
      return;
    }
    this.glide = { from: this.shown!, to: total, t0: now, ms: Math.min(6000, 1200 + Math.abs(d) * 500) };
    // The reading comes up to be seen counting.
    if (this.wokeAt !== undefined && screenAt(now - this.wokeAt, true) === 'rate') this.wokeAt = now - READING_AT;
  }

  private step(now: number): void {
    const g = this.glide;
    if (!g) return;
    const k = Math.min(1, (now - g.t0) / g.ms);
    this.shown = g.from + (g.to - g.from) * (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2);
    if (k >= 1) {
      this.shown = g.to;
      this.glide = undefined;
    }
  }

  private lcd(now: number): Lcd {
    const { reg, known } = this.data();
    const f = this.flow();
    const live = this.animationsEnabled;
    const metric = this.register() === 'cubic_meters';
    return lcdFor({
      screen: !live ? 'reading' : this.wokeAt === undefined ? 'off' : screenAt(now - this.wokeAt, f !== undefined),
      value: this.shown === undefined ? undefined : this.shown / reg.gal,
      known,
      reg,
      rate: f === undefined ? undefined : metric ? (f.gpm / GAL_PER_M3) * 1000 : f.gpm,
      flow: !f || f.gpm === 0 ? 'none' : f.gpm < 0 ? 'reverse' : f.gpm < SLOW_GPM ? 'slow' : 'forward',
      leakNow: this.flags().leakNow,
      blink: !live || Math.floor(now / 500) % 2 === 0,
    });
  }

  private drawLcd(now: number): void {
    const el = this.renderRoot.querySelector<SVGSVGElement>('svg.lcd');
    if (!el) return;
    const v = this.lcd(now);
    const key = JSON.stringify(v);
    if (key === this.lcdKey && el.childElementCount) return;
    this.lcdKey = key;
    render(svg`<g transform=${STAGE}>${renderLcd(v)}</g>`, el as unknown as HTMLElement);
  }

  protected wantsAnimation(): boolean {
    return !!this.glide;
  }

  protected onFrame(_dt: number, now: number): void {
    this.step(now);
    this.drawLcd(now);
  }

  /** Four times a second: the display's cycle and flashing icons, a flow that has run out, and how long ago the meter was heard. */
  private tick(): void {
    // Readings that came while the page was asleep are in the history; the next one's gap isn't known until then.
    if (this.log.tick()) void this.fetchLog();
    if (!this._visible || !this._config || !this.h) return;
    const at = this.lastHeard();
    const key = `${this.flow()?.gpm.toFixed(3)}|${at && agoText(at)}`;
    if (key !== this.tickKey) {
      this.tickKey = key;
      this.bump();
    }
    if (this.animationsEnabled && !this.glide) this.drawLcd(performance.now());
  }

  // ---- data -------------------------------------------------------------------------------------------------------

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    this.track();
  }

  /** Keep each new state of the reading, and notice each message. */
  private track(): void {
    const e = this.ent('reading');
    if (this.log.follow(e, [e?.entity_id, this._config?.demo].join('|'))) {
      this.shown = undefined;
      this.glide = undefined;
      this.heardKey = undefined;
    }
    if (!e) return;
    // A message heard: Last Seen moves on, or without that sensor the reading does.
    const heard = this.st('last_seen') ?? `${e.state}|${e.last_updated}`;
    if (isAvailable(e) && this.heardKey !== undefined && heard !== this.heardKey) this.heard++;
    this.heardKey = heard;
  }

  private fetchLog(): Promise<void> {
    return this.log.fetch(this.h, this.eid('reading'), Math.min(HISTORY_DAYS, Math.max(2, this.historyDays())), this.historyDays());
  }

  protected updated(changed: PropertyValues): void {
    const now = performance.now();
    if (this._visible && this.wokeAt === undefined) this.wokeAt = now;
    this.follow(now);
    super.updated(changed);
    this.drawLcd(now);
    void this.fetchLog();
  }

  // ---- details ------------------------------------------------------------------------------------------------------

  protected renderControls() {
    return html`${this.renderChecks()}${this.renderDays()}`;
  }

  /** What the radio says of the last day and the last 35. */
  private renderChecks() {
    const f = this.flags();
    if (Object.keys(f).length === 0) return nothing;
    const bin = (n: number) => (n === 0 ? t('None') : t('{range} days', { range: DAY_BINS[n] }));
    const row = (tone: string, path: string, label: string, value: string) =>
      html`<div class="check ${tone}">${icon(path)}<b>${value}</b><span>${label}</span></div>`;
    return html`<div>
      <div class="section-title"><span>${t('Meter checks')}</span><span class="aside">${t('last 35 days')}</span></div>
      <div class="checks">
        ${f.leakNow !== undefined
          ? row(
              ['', 'warn', 'error'][f.leakNow],
              mdiPipeLeak,
              t('Leak, last 24 hours'),
              f.leakNow === 0 ? tx('leak', 'None') : f.leakNow === 1 ? t('On and off') : t('Continuous'),
            )
          : nothing}
        ${f.leak !== undefined ? row(f.leak > 0 ? 'warn' : '', ICON_WATER_ALERT, t('Days with a leak'), bin(f.leak)) : nothing}
        ${f.backflow !== undefined
          ? row(['', 'note', 'warn'][f.backflow], mdiSwapHorizontal, t('Reverse flow'), [t('None'), t('A little'), t('A lot')][f.backflow])
          : nothing}
        ${f.noUse !== undefined ? row('note', mdiWaterOffOutline, t('Days without use'), bin(f.noUse)) : nothing}
      </div>
    </div>`;
  }

  private renderDays() {
    const n = this.historyDays();
    if (!n) return nothing;
    const days = this.days(n);
    const known = days.filter((d) => d.value !== undefined);
    if (known.length < 2) return nothing;
    // One unit and as many decimals for all of them, by the largest.
    const top = this.volume(Math.max(...known.map((d) => d.value!)));
    const bars: Bar[] = days.map((d) => {
      const v = this.volume(d.value ?? 0);
      const date = d.day.toLocaleDateString(locale(), { weekday: 'short', month: 'short', day: 'numeric' });
      return {
        label: d.day.toLocaleDateString(locale(), { weekday: 'narrow' }),
        value: v.n,
        partial: d.partial,
        highlight: d.day.toDateString() === this.today(),
        title: d.value === undefined ? t('{date}: no readings', { date }) : `${date}: ${v.value} ${v.unit}`,
      };
    });
    return html`<div>
      <div class="section-title"><span>${tn('Last {n} day', 'Last {n} days', n)}</span><span class="aside">${top.unit}</span></div>
      ${barChart(bars, top.unit, top.digits)}
    </div>`;
  }
}
