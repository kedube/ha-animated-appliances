import { css, html, nothing, unsafeCSS } from 'lit';
import { ApplianceCard, ICON_WATER_ALERT, ICON_WARN, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import type { RoleSpecs } from '../../shared/discovery';
import type { ParticleField } from '../../shared/particles';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { icon, type SegmentOption } from '../../shared/controls';
import { stubFor } from '../../shared/stub';
import {
  mdiAutorenew,
  mdiFlash,
  mdiThermometer,
  mdiTshirtCrewOutline,
  mdiWaterCheck,
  mdiWaterPump,
} from '../../shared/icons';
import { BODY_STAGE, OUTLET, VB, WINDOW, goveeStageStyles, renderGovee, type GoveeView } from './render';
import { goveeFixture } from './fixture';
import { msg, t, tn, tx } from '../../i18n';

type Role =
  | 'humidifier'
  | 'humidity'
  | 'temperature'
  | 'drain_mode'
  | 'pump_fault'
  | 'water_full'
  | 'water_latch'
  | 'clear_alert'
  | 'connectivity'
  | 'power'
  | 'energy';

export interface GoveeConfig extends BaseConfig {
  /** Plug power (W) above which the compressor is considered running. */
  compressor_watts?: number;
}

const SPEED_ICONS = {
  low: 'M5 16h2V8H5zm0 0',
  medium: 'M4 16h2V8H4zm5 0h2V8H9z',
  high: 'M3 16h2V8H3zm5 0h2V8H8zm5 0h2V8h-2z',
};

export class GoveeH7152Card extends ApplianceCard<Role, GoveeConfig> {
  static styles = [cardStyles, heroStyles, css`${unsafeCSS(goveeStageStyles)}`, css`:host { --aa-accent: #e0892e; }`];

  protected readonly primaryRole = 'humidifier' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Govee H7152 Dehumidifier');
  protected readonly roleSpecs: RoleSpecs<Role> = {
    humidifier: { domains: ['humidifier'], keys: ['govee_humidifier'], anyOfDomain: true },
    humidity: { domains: ['sensor'], keys: ['sensor_humidity'], deviceClasses: ['humidity'], patterns: [/humidity$/] },
    temperature: { domains: ['sensor'], keys: ['sensor_temperature'], deviceClasses: ['temperature'] },
    drain_mode: {
      domains: ['sensor'],
      keys: ['govee_dehumidifier_mode', 'drain_mode'],
      filter: (c) => !c.state?.attributes.options || (c.state.attributes.options as string[]).includes('pump'),
    },
    pump_fault: { domains: ['binary_sensor'], keys: ['govee_pump_state', 'pump_fault'], patterns: [/pump_(state|fault)$/] },
    water_full: { domains: ['binary_sensor'], keys: ['govee_water_full', 'water_full'], patterns: [/water_(tank_)?full/] },
    // The integration's own latch ("Water tank full"): Govee's event sets it when the bucket fills or is pulled out,
    // and only the Clear water alert button resets it. Usually the same entity as water_full, unless that is overridden.
    water_latch: { domains: ['binary_sensor'], keys: ['govee_water_full'], patterns: [/water_tank_full$/], shared: true },
    clear_alert: { domains: ['button'], keys: ['clear_water_full'], patterns: [/clear_water/] },
    connectivity: { domains: ['binary_sensor'], keys: ['device_connectivity'], deviceClasses: ['connectivity'] },
    power: { domains: ['sensor'], deviceClasses: ['power'], units: ['W'], patterns: [/_power$/], nearby: true },
    energy: { domains: ['sensor'], deviceClasses: ['energy'], units: ['kWh'], patterns: [/_energy$/], nearby: true },
  };

  static getConfigElement() {
    return document.createElement('govee-h7152-card-editor');
  }

  static getStubConfig(hass: any) {
    return stubFor(hass, ['govee', 'goveelife', 'mqtt'], (d) => d.model.includes('h7152') || d.model.includes('h715'));
  }

  protected demoFixture() {
    return goveeFixture();
  }

  // ---- state ---------------------------------------------------------------

  private mode(): string {
    return String(this.pending('mode', this.attr<string>('humidifier', 'mode') ?? 'auto')).toLowerCase();
  }

  private target(): number | undefined {
    return this.pending('target', this.num('humidifier', 'humidity'));
  }

  private current(): number | undefined {
    return this.num('humidity') ?? this.num('humidifier', 'current_humidity');
  }

  private full(): boolean {
    return this.isTrue('water_full');
  }

  /** Govee's latch is set, whether or not `water_full` (which may be overridden) agrees. */
  private latched(): boolean {
    return this.isTrue('water_latch');
  }

  /**
   * How long the bucket has been flagged full: from the earlier of the latch's own `changed_at` stamp
   * (kept across restarts, renewed by a repeat event) and its last change (the reverse). Whole days, else
   * whole hours; neither when it is under an hour.
   */
  private flaggedFor(): { days?: number; hours?: number } | undefined {
    const e = this.latched() ? this.ent('water_latch') : this.full() ? this.ent('water_full') : undefined;
    if (!e) return undefined;
    const times = [Date.parse(String(e.attributes.changed_at ?? '')), Date.parse(e.last_changed)].filter((x) => Number.isFinite(x));
    if (!times.length) return undefined;
    const ms = Date.now() - Math.min(...times);
    const days = Math.floor(ms / 86_400_000);
    if (days >= 1) return { days };
    const hours = Math.floor(ms / 3_600_000);
    return hours >= 1 ? { hours } : {};
  }

  /** How long it has been flagged, on its own: "2 days", "3 h", "under an hour". */
  private flaggedText(f: { days?: number; hours?: number }): string {
    if (f.days !== undefined) return tn('{n} day', '{n} days', f.days);
    return f.hours !== undefined ? t('{h} h', { h: f.hours }) : t('under an hour');
  }

  private pumpMode(): boolean {
    return this.st('drain_mode') === 'pump';
  }

  /** Best guess at whether the compressor is pulling water right now. */
  private compressor(): boolean {
    const on = this.pending('power', this.isOn());
    if (!on || this.full()) return false;
    const watts = this.num('power');
    if (watts !== undefined) return watts >= (this._config?.compressor_watts ?? 150);
    if (this.mode() === 'auto') {
      const cur = this.current();
      const tgt = this.target();
      if (cur !== undefined && tgt !== undefined && cur <= tgt) return false;
    }
    return true;
  }

  /** 0 = off, 1..3 fan speed. */
  private fanLevel(): number {
    if (!this.pending('power', this.isOn())) return 0;
    const m = this.mode();
    if (m === 'low') return 1;
    if (m === 'medium') return 2;
    if (m === 'high' || m === 'dryer') return 3;
    // Auto: the fan keeps running a few minutes after the target is met.
    return this.compressor() ? 2 : this.num('power') !== undefined && (this.num('power') ?? 0) > 15 ? 1 : 0;
  }

  // ---- header / stats -----------------------------------------------------------

  protected statusText(): string {
    const e = this.ent('humidifier');
    if (!e || e.state === 'unavailable') return t('Offline');
    if (!this.pending('power', this.isOn())) return t('Off');
    if (this.full()) {
      const f = this.flaggedFor();
      if (!f) return t('Bucket full · stopped');
      if (f.days !== undefined) return tn('Bucket full for {n} day · stopped', 'Bucket full for {n} days · stopped', f.days);
      return f.hours !== undefined ? t('Bucket full for {h} h · stopped', { h: f.hours }) : t('Bucket full for under an hour · stopped');
    }
    const m = this.mode();
    const tgt = this.target();
    const run = this.compressor();
    if (m === 'auto') return run ? t('Auto · Drying to {target}%', { target: this.fmt(tgt) }) : t('Auto · {target}% reached, idle', { target: this.fmt(tgt) });
    if (m === 'dryer') return t('Laundry drying · High speed');
    return m === 'low' ? t('Continuous · Low speed') : m === 'medium' ? t('Continuous · Medium speed') : t('Continuous · High speed');
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    const f = this.flaggedFor();
    // A sentence of its own, between the alert's two.
    const flagged = !f
      ? undefined
      : f.days !== undefined
        ? tn('Flagged {n} day ago.', 'Flagged {n} days ago.', f.days)
        : f.hours !== undefined
          ? t('Flagged {h} h ago.', { h: f.hours })
          : t('Flagged under an hour ago.');
    if (this.full()) {
      out.push({
        icon: ICON_WATER_ALERT,
        text: this.pumpMode()
          ? flagged
            ? t('Bucket full or removed. {flagged} Check the drain hose and pump.', { flagged })
            : t('Bucket full or removed. Check the drain hose and pump.')
          : flagged
            ? t('Bucket full or removed. {flagged} Empty it, then clear the alert.', { flagged })
            : t('Bucket full or removed. Empty it, then clear the alert.'),
        tone: 'warn',
      });
    } else if (this.latched()) {
      // Govee's alert is still latched (no "cleared" event ever comes) while the bucket-full signal says otherwise.
      out.push({
        icon: ICON_WATER_ALERT,
        text: flagged
          ? t('Govee still flags the bucket full. {flagged} If it has been emptied, clear the alert.', { flagged })
          : t('Govee still flags the bucket full. If it has been emptied, clear the alert.'),
        tone: 'info',
      });
    }
    if (this.isTrue('pump_fault')) out.push({ icon: ICON_WARN, text: t('Pump malfunction reported. Check the hose for kinks or blockage.'), tone: 'error' });
    return out;
  }

  protected stats(): StatItem[] {
    const items: StatItem[] = [];
    const temp = this.ent('temperature');
    if (temp) {
      items.push({
        key: 't',
        icon: mdiThermometer,
        label: t('Temperature'),
        value: this.fmt(this.num('temperature'), 1),
        unit: temp.attributes.unit_of_measurement,
        entity: temp.entity_id,
      });
    }
    const watts = this.num('power');
    if (this.ent('power')) {
      items.push({
        key: 'p',
        icon: mdiFlash,
        label: t('Power'),
        value: this.fmt(watts),
        unit: 'W',
        sub: this.compressor() ? t('Compressor on') : (watts ?? 0) > 15 ? t('Fan only') : t('Standby'),
        entity: this.eid('power'),
      });
    }
    const f = this.flaggedFor();
    items.push({
      key: 'drain',
      icon: this.pumpMode() ? mdiWaterPump : mdiWaterCheck,
      label: t('Drain'),
      value: this.pumpMode() ? t('Pump') : this.ent('drain_mode') ? t('Bucket') : '—',
      sub: this.full()
        ? f
          ? t('Full · {time}', { time: this.flaggedText(f) })
          : t('Full!')
        : this.isTrue('pump_fault')
          ? t('Pump fault')
          : this.latched()
            ? t('Alert latched')
            : undefined,
      tone: this.full() || this.isTrue('pump_fault') ? 'warn' : undefined,
      entity: this.eid('drain_mode'),
    });
    return items;
  }

  // ---- stage ---------------------------------------------------------------------

  private view(): GoveeView {
    const on = this.pending('power', this.isOn());
    const showTarget = this.pending('showTarget', false) as boolean;
    return {
      on,
      mode: this.mode(),
      displayValue: showTarget ? this.target() : this.current(),
      displayBlink: showTarget,
      bucket: this.pumpMode() ? 0.12 : 0.45,
      bucketFull: this.full(),
      pump: this.pumpMode(),
      pumpFault: this.isTrue('pump_fault'),
      pumping: this.pumpMode() && this.compressor(),
      wifi: this.st('connectivity') !== 'off',
      dark: this.dark,
    };
  }

  protected renderStage() {
    return renderGovee(this.view(), this.uid);
  }

  protected renderOverlay() {
    const cur = this.current();
    if (cur === undefined) return nothing;
    const tgt = this.target();
    return html`<div class="hero left">
      <div class="big">${this.fmt(cur, cur % 1 ? 1 : 0)}<span class="u">%</span></div>
      <div class="cap">${t('Room humidity')}</div>
      ${tgt !== undefined
        ? html`<div class="cap2">${this.mode() === 'auto' ? t('Target {target}%', { target: this.fmt(tgt) }) : t('Auto target {target}%', { target: this.fmt(tgt) })}</div>`
        : nothing}
    </div>`;
  }

  protected syncEffects(field: ParticleField): void {
    const fan = this.fanLevel();
    const comp = this.compressor();
    const dark = this.dark;
    if (fan > 0) {
      // Warm, dry air leaving the top grille.
      field.set('exhaust', {
        kind: 'streak',
        x: (OUTLET.x0 + OUTLET.x1) / 2,
        y: OUTLET.y - 4,
        spreadX: (OUTLET.x1 - OUTLET.x0) / 2 - 10,
        spreadY: 3,
        rate: 7 + fan * 6,
        angle: -Math.PI / 2,
        cone: 0.12,
        speed: [70 + fan * 25, 100 + fan * 30],
        life: [0.8, 1.2],
        size: [1.6, 0.6],
        alpha: comp ? (dark ? 0.22 : 0.26) : dark ? 0.14 : 0.16,
        color: comp ? (dark ? '255,214,176' : '214,138,80') : dark ? '215,225,240' : '130,140,155',
        drag: 0.6,
        turbulence: 5,
        fadeIn: 0.25,
      });
      field.set('heat', {
        kind: 'puff',
        x: (OUTLET.x0 + OUTLET.x1) / 2,
        y: OUTLET.y - 8,
        spreadX: 60,
        spreadY: 4,
        rate: comp ? 6 + fan * 2 : 0,
        angle: -Math.PI / 2,
        cone: 0.3,
        speed: [30, 55],
        life: [1.2, 1.8],
        size: [10, 34],
        alpha: dark ? 0.05 : 0.06,
        color: dark ? '255,190,130' : '240,150,80',
        drag: 0.6,
        turbulence: 10,
      });
      // Humid room air drawn in around the back of the unit.
      for (const side of [-1, 1] as const) {
        const edge = side < 0 ? BODY_STAGE.x0 : BODY_STAGE.x1;
        field.set(`intake${side}`, {
          kind: 'streak',
          x: edge + side * 58,
          y: 255,
          spreadX: 14,
          spreadY: 80,
          rate: 2 + fan * 2,
          angle: side < 0 ? 0 : Math.PI,
          cone: 0.12,
          speed: [26 + fan * 8, 38 + fan * 10],
          life: [1.3, 1.7],
          size: [1.3, 0.5],
          alpha: dark ? 0.3 : 0.28,
          color: dark ? '130,190,255' : '70,135,215',
          drag: 0.15,
          turbulence: 3,
          fadeIn: 0.35,
          clip: side < 0 ? [0, 150, edge - 2, 260] : [edge + 2, 150, VB[0] - edge, 260],
        });
      }
    } else {
      for (const id of ['exhaust', 'heat', 'intake-1', 'intake1']) field.set(id, null);
    }
    // Condensate dripping inside the level window (bucket mode).
    if (comp && !this.pumpMode() && !this.full()) {
      field.set('drip', {
        kind: 'drop',
        x: WINDOW.x + WINDOW.w / 2,
        y: WINDOW.y + 2,
        spreadX: 1,
        rate: 1.2,
        angle: Math.PI / 2,
        speed: [10, 20],
        life: [0.9, 1.1],
        size: [1.1, 1.1],
        alpha: 0.9,
        color: '170,215,255',
        gravity: [0, 90],
        clip: [WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h],
        floorY: WINDOW.y + WINDOW.h * 0.55,
      });
    } else field.set('drip', null);
  }

  // ---- controls ------------------------------------------------------------------

  protected renderControls() {
    const on = this.pending('power', this.isOn());
    const modes = (this.attr<string[]>('humidifier', 'available_modes') ?? ['low', 'medium', 'high', 'auto', 'dryer']).map(
      (m) => m.toLowerCase(),
    );
    const label: Record<string, [string, string]> = {
      auto: [t('Auto'), mdiAutorenew],
      low: [t('Low'), SPEED_ICONS.low],
      medium: [t('Med'), SPEED_ICONS.medium],
      high: [t('High'), SPEED_ICONS.high],
      // the dehumidifier's mode for drying laundry, not the appliance ("Dryer" elsewhere)
      dryer: [tx('mode', 'Dryer'), mdiTshirtCrewOutline],
    };
    const order = ['auto', 'low', 'medium', 'high', 'dryer'].filter((m) => modes.includes(m));
    const opts: SegmentOption[] = order.map((m) => ({ value: m, label: label[m][0], icon: label[m][1] }));
    const min = this.num('humidifier', 'min_humidity') ?? 30;
    const max = this.num('humidifier', 'max_humidity') ?? 80;
    const tgt = this.target();
    const isAuto = this.mode() === 'auto';
    return html`
      <aa-segmented
        .options=${opts}
        .value=${on ? this.mode() : ''}
        label=${t('Mode')}
        @value-changed=${(e: CustomEvent) => this.setMode(e.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head">
          <span>${isAuto ? t('Target humidity') : t('Target humidity · switches to Auto')}</span><span class="val">${this.fmt(tgt)}%</span>
        </div>
        <aa-slider
          novalue
          label=${t('Target humidity')}
          unit="%"
          .min=${min}
          .max=${max}
          .step=${5}
          .value=${tgt ?? 45}
          .marker=${this.current()}
          @value-changing=${() => this.setPending('showTarget', true, 4000)}
          @value-changed=${(e: CustomEvent) => this.setTarget(e.detail.value)}
        ></aa-slider>
      </div>
      ${(this.full() || this.latched()) && this.ent('clear_alert')
        ? html`<div class="chips">
            <button class="chip" @click=${() => this.clearAlert()}>
              ${icon(mdiWaterCheck)} ${t('Bucket emptied · clear alert')}
            </button>
          </div>`
        : nothing}
      ${this.has('humidity')
        ? nothing
        : html`<div class="row-head"><span>${t('Room humidity needs the Govee account login in the integration options.')}</span></div>`}
    `;
  }

  private setMode(mode: string): void {
    const id = this.eid('humidifier');
    if (!id) return;
    this.setPending('mode', mode);
    this.setPending('power', true);
    void this.call('humidifier', 'set_mode', { entity_id: id, mode });
  }

  private setTarget(value: number): void {
    const id = this.eid('humidifier');
    if (!id) return;
    this.setPending('target', value, 90000);
    this.setPending('showTarget', true, 4000);
    void this.call('humidifier', 'set_humidity', { entity_id: id, humidity: value });
    // The H7152 only honours the setpoint in Auto mode.
    if (this.mode() !== 'auto' && (this.attr<string[]>('humidifier', 'available_modes') ?? []).includes('auto')) {
      this.setMode('auto');
    }
  }

  private clearAlert(): void {
    const id = this.eid('clear_alert');
    if (id) void this.call('button', 'press', { entity_id: id });
  }
}
