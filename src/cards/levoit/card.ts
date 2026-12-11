import { css, html, nothing, unsafeCSS } from 'lit';
import { ApplianceCard, ICON_WATER_ALERT, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import type { RoleSpecs } from '../../shared/discovery';
import type { ParticleField } from '../../shared/particles';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { icon, type SegmentOption } from '../../shared/controls';
import {
  mdiAutorenew,
  mdiLightbulbOnOutline,
  mdiLightbulbOutline,
  mdiMonitor,
  mdiTimerOutline,
  mdiTune,
  mdiWater,
  mdiWaterPercent,
  mdiWeatherNight,
  mdiWeatherWindy,
} from '../../shared/icons';
import { NOZZLE, NOZZLE_ANGLE, TANK_INNER, VB, levoitStageStyles, renderLevoit, waterY, type LevoitView } from './render';
import { levoitFixture } from './fixture';
import { stubFor } from '../../shared/stub';
import { msg, t, tx } from '../../i18n';

type Role =
  | 'humidifier'
  | 'mist_level'
  | 'night_light'
  | 'display'
  | 'auto_off'
  | 'water_lacks'
  | 'tank_lifted'
  | 'humidity';

type UiMode = 'auto' | 'sleep' | 'manual';

const NIGHT_LEVELS: Record<string, number> = { off: 0, dim: 0.5, bright: 1 };

export class LevoitClassic300sCard extends ApplianceCard<Role, BaseConfig> {
  static styles = [cardStyles, heroStyles, css`${unsafeCSS(levoitStageStyles)}`, css`:host { --aa-accent: #3d8bfd; }`];

  protected readonly primaryRole = 'humidifier' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Levoit Classic 300S');
  protected readonly roleSpecs: RoleSpecs<Role> = {
    humidifier: { domains: ['humidifier'], keys: ['vesync'], anyOfDomain: true },
    mist_level: { domains: ['number'], keys: ['mist_level'], patterns: [/mist_level$/, /mist/] },
    night_light: {
      domains: ['select', 'light', 'number'],
      keys: ['night_light_level', 'night_light'],
      patterns: [/night_light/],
    },
    display: { domains: ['switch'], keys: ['display'], patterns: [/_display$/] },
    auto_off: { domains: ['switch'], keys: ['auto_off_config', 'automatic_stop'], patterns: [/auto_off|automatic_stop/] },
    water_lacks: { domains: ['binary_sensor'], keys: ['water_lacks'], patterns: [/low_water|water_lacks|lack/] },
    tank_lifted: { domains: ['binary_sensor'], keys: ['water_tank_lifted'], patterns: [/tank_lifted/] },
    humidity: { domains: ['sensor'], deviceClasses: ['humidity'], patterns: [/humidity$/] },
  };

  static getConfigElement() {
    return document.createElement('levoit-classic-300s-card-editor');
  }

  static getStubConfig(hass: any) {
    return stubFor(hass, ['vesync'], (d) => /classic ?300s|luh-a601s/.test(d.model) || /classic ?300s/.test(d.name));
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto', min_columns: 6 };
  }

  protected demoFixture() {
    return levoitFixture();
  }

  // ---- state helpers -----------------------------------------------------

  private uiMode(): UiMode {
    const m = this.pending('mode', this.attr<string>('humidifier', 'mode'));
    if (m === 'sleep') return 'sleep';
    if (m === 'auto' || m === 'humidity') return 'auto';
    return 'manual';
  }

  private haModeFor(ui: UiMode): string {
    const modes = this.attr<string[]>('humidifier', 'available_modes') ?? ['auto', 'normal', 'sleep'];
    if (ui === 'manual') return modes.includes('normal') ? 'normal' : modes.includes('manual') ? 'manual' : 'normal';
    return ui;
  }

  private current(): number | undefined {
    return this.num('humidifier', 'current_humidity') ?? this.num('humidity');
  }

  private target(): number | undefined {
    return this.pending('target', this.num('humidifier', 'humidity'));
  }

  private mistLevel(): number {
    const v = this.pending('mist', this.num('mist_level'));
    return Math.max(1, Math.min(9, Math.round(v ?? 5)));
  }

  private nightLevel(): number {
    const e = this.ent('night_light');
    if (!e) return 0;
    const domain = e.entity_id.split('.')[0];
    if (domain === 'select') return NIGHT_LEVELS[this.pending('night', e.state)] ?? 0;
    if (domain === 'light') return e.state === 'on' ? Number(e.attributes.brightness ?? 255) / 255 : 0;
    const n = Number(this.pending('night', e.state));
    return Number.isFinite(n) ? n / 100 : 0;
  }

  private waterLow(): boolean {
    return this.isTrue('water_lacks');
  }

  private tankLifted(): boolean {
    return this.isTrue('tank_lifted');
  }

  private displayEnabled(): boolean {
    if (!this.ent('display')) return true;
    return this.pending('display', this.st('display')) === 'on';
  }

  /** Is mist actually coming out right now (best inference from state)? */
  private misting(): boolean {
    if (!this.pending('power', this.isOn())) return false;
    if (this.waterLow() || this.tankLifted()) return false;
    if (this.uiMode() === 'auto') {
      const cur = this.current();
      const tgt = this.target();
      if (cur !== undefined && tgt !== undefined && cur >= tgt + 1) return false;
    }
    return true;
  }

  private effectiveLevel(): number {
    return this.uiMode() === 'sleep' ? 2 : this.mistLevel();
  }

  // ---- header / stats / alerts --------------------------------------------

  protected statusText(): string {
    const e = this.ent('humidifier');
    if (!e || e.state === 'unavailable') return t('Offline');
    if (!this.pending('power', this.isOn())) return t('Off');
    if (this.tankLifted()) return t('Water tank removed');
    if (this.waterLow()) return t('Out of water');
    const mode = this.uiMode();
    const tgt = this.target();
    if (mode === 'auto') {
      return this.misting() ? t('Auto · Humidifying to {target}%', { target: this.fmt(tgt) }) : t('Auto · Target {target}% reached', { target: this.fmt(tgt) });
    }
    if (mode === 'sleep') return t('Sleep · Quiet mist, display off');
    return t('Manual · Mist level {level}', { level: this.mistLevel() });
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    if (this.tankLifted()) out.push({ icon: ICON_WATER_ALERT, text: t('The water tank is off the base. Seat it to resume.') });
    else if (this.waterLow()) out.push({ icon: ICON_WATER_ALERT, text: t('Water tank is empty. Refill it to resume misting.') });
    return out;
  }

  protected stats(): StatItem[] {
    const cur = this.current();
    const mode = this.uiMode();
    const on = this.pending('power', this.isOn());
    return [
      {
        key: 'hum',
        icon: mdiWaterPercent,
        label: t('Humidity'),
        value: this.fmt(cur),
        unit: '%',
        entity: this.eid('humidity') ?? this.eid('humidifier'),
      },
      {
        key: 'mist',
        icon: mdiWeatherWindy,
        label: t('Mist'),
        value: on ? (mode === 'sleep' ? t('Quiet') : String(this.mistLevel())) : t('Off'),
        unit: on && mode !== 'sleep' ? '/9' : undefined,
        sub: mode === 'auto' && on ? t('Auto') : undefined,
        entity: this.eid('mist_level'),
      },
      {
        key: 'water',
        icon: mdiWater,
        label: t('Water'),
        value: this.tankLifted() ? t('Removed') : this.waterLow() ? tx('state', 'Empty') : t('OK'),
        tone: this.tankLifted() || this.waterLow() ? 'warn' : 'good',
        entity: this.eid('water_lacks'),
      },
    ];
  }

  // ---- stage --------------------------------------------------------------

  private view(): LevoitView {
    const on = this.pending('power', this.isOn());
    const showTarget = this.pending('showTarget', false) as boolean;
    const mode = this.uiMode();
    return {
      on,
      displayOn: on && this.displayEnabled() && mode !== 'sleep',
      displayValue: showTarget ? this.target() : this.current(),
      displayBlink: showTarget,
      mode,
      mistLevel: this.effectiveLevel(),
      misting: this.misting(),
      nightLight: this.nightLevel(),
      waterLow: this.waterLow(),
      tankLifted: this.tankLifted(),
      wifi: this.has('humidifier'),
      waterLevel: this.waterLow() ? 0.05 : 0.68,
      dark: this.dark,
    };
  }

  protected renderStage() {
    return renderLevoit(this.view(), this.uid);
  }

  protected renderOverlay() {
    const cur = this.current();
    const tgt = this.target();
    if (cur === undefined) return nothing;
    return html`<div class="hero left">
      <div class="big">${this.fmt(cur)}<span class="u">%</span></div>
      <div class="cap">${t('Relative humidity')}</div>
      ${tgt !== undefined ? html`<div class="cap2">${t('Target {target}%', { target: this.fmt(tgt) })}</div>` : nothing}
    </div>`;
  }

  protected syncEffects(field: ParticleField): void {
    const v = this.view();
    const L = v.mistLevel;
    if (v.misting) {
      const dark = v.dark;
      const color = dark ? '236,244,252' : '128,150,180';
      // Dense jet leaving the slot on the nozzle's spout, leaning the way the spout points…
      field.set('jet', {
        kind: 'puff',
        x: NOZZLE.x,
        y: NOZZLE.y - 1,
        spreadX: 3.5,
        spreadY: 1,
        rate: 10 + L * 3,
        angle: NOZZLE_ANGLE,
        cone: 0.12,
        speed: [40 + L * 6, 58 + L * 8],
        life: [0.7, 1.1],
        size: [3.5, 9 + L * 0.6],
        alpha: dark ? 0.12 + L * 0.008 : 0.16 + L * 0.01,
        color,
        drag: 1.1,
        turbulence: 4,
        fadeIn: 0.1,
      });
      // …that slows and billows into a soft cloud, carried a little further along.
      const lean = Math.cos(NOZZLE_ANGLE);
      const rise = 14 + L * 1.5;
      field.set('mist', {
        kind: 'puff',
        x: NOZZLE.x + lean * rise,
        y: NOZZLE.y - rise,
        spreadX: 6,
        spreadY: 4,
        rate: 4 + L * 2.2,
        angle: (NOZZLE_ANGLE - Math.PI / 2) / 2,
        cone: 0.35,
        speed: [14 + L * 2.5, 26 + L * 3.5],
        life: [2.4, 3.4 + L * 0.15],
        size: [9, 26 + L * 2.4],
        alpha: dark ? 0.07 + L * 0.007 : 0.09 + L * 0.009,
        color,
        drag: 0.45,
        gravity: [0, 3],
        turbulence: 13,
        fadeIn: 0.2,
      });
      const wy = waterY(v.waterLevel);
      field.set('bubbles', {
        kind: 'dot',
        x: 250,
        y: TANK_INNER.y + TANK_INNER.h - 6,
        spreadX: 10,
        rate: 0.6 + L * 0.18,
        angle: -Math.PI / 2,
        cone: 0.15,
        speed: [22, 40],
        life: [2.5, 4],
        size: [1.1, 1.7],
        alpha: 0.75,
        color: '235,245,255',
        turbulence: 4,
        clip: [TANK_INNER.x, wy + 2, TANK_INNER.w, TANK_INNER.y + TANK_INNER.h - wy - 2],
      });
    } else {
      field.set('jet', null);
      field.set('mist', null);
      field.set('bubbles', null);
    }
  }

  // ---- controls -------------------------------------------------------------

  protected renderControls() {
    const on = this.pending('power', this.isOn());
    const mode = this.uiMode();
    const modes = this.attr<string[]>('humidifier', 'available_modes') ?? ['auto', 'normal', 'sleep'];
    const opts: SegmentOption[] = [
      { value: 'auto', label: t('Auto'), icon: mdiAutorenew },
      { value: 'sleep', label: t('Sleep'), icon: mdiWeatherNight },
      { value: 'manual', label: t('Manual'), icon: mdiTune },
    ].filter((o) => (o.value === 'manual' ? modes.includes('normal') || modes.includes('manual') : modes.includes(o.value)));
    const min = this.num('humidifier', 'min_humidity') ?? 30;
    const max = this.num('humidifier', 'max_humidity') ?? 80;
    const tgt = this.target();
    const nl = this.nightLevel();
    const nlLabel = nl >= 1 ? t('Bright') : nl > 0 ? tx('state', 'Dim') : t('Off');
    const disp = this.displayEnabled();
    const autoOff = this.st('auto_off') === 'on';
    return html`
      <aa-segmented
        .options=${opts}
        .value=${on ? mode : ''}
        label=${t('Mode')}
        @value-changed=${(e: CustomEvent) => this.setMode(e.detail.value as UiMode)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head"><span>${mode === 'auto' ? t('Target humidity') : t('Target humidity · used in Auto')}</span><span class="val">${this.fmt(tgt)}%</span></div>
        <aa-slider
          novalue
          label=${t('Target humidity')}
          unit="%"
          .min=${min}
          .max=${max}
          .step=${1}
          .value=${tgt ?? 50}
          .marker=${this.current()}
          @value-changing=${() => this.setPending('showTarget', true, 4000)}
          @value-changed=${(e: CustomEvent) => this.setTarget(e.detail.value)}
        ></aa-slider>
      </div>
      ${this.ent('mist_level')
        ? html`<div class="row">
            <div class="row-head">
              <span>${mode === 'auto' ? t('Mist level · set automatically in Auto') : t('Mist level')}</span>
              <span class="val">${this.mistLevel()} / 9</span>
            </div>
            <aa-slider
              segments
              label=${t('Mist level')}
              .min=${1}
              .max=${9}
              .step=${1}
              .value=${this.mistLevel()}
              @value-changed=${(e: CustomEvent) => this.setMist(e.detail.value)}
            ></aa-slider>
          </div>`
        : nothing}
      <div class="chips">
        ${this.ent('night_light')
          ? html`<button class="chip ${nl > 0 ? 'on' : ''}" @click=${() => this.cycleNight()} title=${t('Night light')}>
              ${icon(nl > 0 ? mdiLightbulbOnOutline : mdiLightbulbOutline)} ${t('Night light')}
              <span class="state">${nlLabel}</span>
            </button>`
          : nothing}
        ${this.ent('display')
          ? html`<button
              class="chip ${disp ? 'on' : ''}"
              ?disabled=${mode === 'sleep' && on}
              title=${mode === 'sleep' && on ? t('The display stays off in Sleep mode') : t('Display')}
              @click=${() => this.toggleSwitch('display', 'display', disp)}
            >
              ${icon(mdiMonitor)} ${t('Display')} <span class="state">${disp ? t('On') : t('Off')}</span>
            </button>`
          : nothing}
        ${this.ent('auto_off')
          ? html`<button
              class="chip ${autoOff ? 'on' : ''}"
              title=${t('Turn off automatically once the target humidity is reached')}
              @click=${() => this.toggleSwitch('auto_off', 'autooff', autoOff)}
            >
              ${icon(mdiTimerOutline)} ${t('Auto off')} <span class="state">${autoOff ? t('On') : t('Off')}</span>
            </button>`
          : nothing}
      </div>
    `;
  }

  private setMode(ui: UiMode): void {
    const id = this.eid('humidifier');
    if (!id) return;
    const mode = this.haModeFor(ui);
    this.setPending('mode', mode);
    this.setPending('power', true);
    void this.call('humidifier', 'set_mode', { entity_id: id, mode });
  }

  private setTarget(value: number): void {
    const id = this.eid('humidifier');
    if (!id) return;
    // VeSync only reports the new target on its next cloud poll (~1–3 min).
    this.setPending('target', value, 200000);
    this.setPending('showTarget', true, 4000);
    void this.call('humidifier', 'set_humidity', { entity_id: id, humidity: value });
  }

  private setMist(value: number): void {
    const id = this.eid('mist_level');
    if (!id) return;
    this.setPending('mist', value);
    void this.call('number', 'set_value', { entity_id: id, value });
  }

  private cycleNight(): void {
    const e = this.ent('night_light');
    if (!e) return;
    const domain = e.entity_id.split('.')[0];
    const lvl = this.nightLevel();
    if (domain === 'select') {
      const opts: string[] = e.attributes.options ?? ['bright', 'dim', 'off'];
      // Same order as the physical button: off → 50% → 100% → off.
      const next = lvl === 0 ? 'dim' : lvl < 1 ? 'bright' : 'off';
      const option = opts.includes(next) ? next : opts[0];
      this.setPending('night', option);
      void this.call('select', 'select_option', { entity_id: e.entity_id, option });
    } else if (domain === 'light') {
      if (lvl === 0) void this.call('light', 'turn_on', { entity_id: e.entity_id, brightness_pct: 50 });
      else if (lvl < 1) void this.call('light', 'turn_on', { entity_id: e.entity_id, brightness_pct: 100 });
      else void this.call('light', 'turn_off', { entity_id: e.entity_id });
    } else {
      const value = lvl === 0 ? 50 : lvl < 1 ? 100 : 0;
      this.setPending('night', String(value));
      void this.call('number', 'set_value', { entity_id: e.entity_id, value });
    }
  }

  private toggleSwitch(role: Role, key: string, isOn: boolean): void {
    const id = this.eid(role);
    if (!id) return;
    this.setPending(key, isOn ? 'off' : 'on');
    void this.call('switch', isOn ? 'turn_off' : 'turn_on', { entity_id: id });
  }
}
