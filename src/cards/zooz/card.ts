import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues } from 'lit';
import { ApplianceCard, ICON_INFO, ICON_WARN, ICON_WATER_ALERT, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { findDevices, type Candidate, type RoleSpecs } from '../../shared/discovery';
import type { ParticleField } from '../../shared/particles';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { noise1 } from '../../shared/anim';
import { Puddle, applyPuddle } from '../../shared/puddle';
import { stubFor } from '../../shared/stub';
import type { SegmentOption } from '../../shared/controls';
import { isAvailable, type HassEntity, type HomeAssistant } from '../../ha-types';
import { mdiHeatWave, mdiPowerPlug, mdiSnowflakeMelt, mdiThermometer, mdiWater, mdiWaterOff } from '../../shared/icons';
import { msg, t, tx } from '../../i18n';
import { DRIP, FLOOR_SQUASH, PROBE_OUTLINE, PUDDLE, STAGE_PER_MM, VB, renderZooz, zoozStageStyles, type LedMode, type ZoozView } from './render';
import { ZoozStage, type Quality } from './stage';
import { glAvailable, onRestore } from './gl';
import { ZOOZ_TRAVEL_S, zoozFixture } from './fixture';

type Role =
  | 'valve'
  | 'position'
  | 'leak'
  | 'temperature'
  | 'freeze'
  | 'overheat'
  | 'jammed'
  | 'mains'
  | 'mains_lost'
  | 'battery'
  | 'battery_low'
  | 'battery_missing'
  | 'led'
  | 'invert_report'
  | 'leak_close';

export interface ZoozConfig extends BaseConfig {
  /**
   * What the valve switch reports (setting 17, Invert Water Valve Report):
   * 'auto' (default) reads the setting's select or learns it from the
   * "On / Open" sensor; 'off' = switch on is open; 'on' = switch on is closed.
   */
  invert?: 'auto' | 'on' | 'off' | boolean;
  /**
   * Early freeze warning: warn once the air temperature at the valve is at or
   * below this, in the temperature sensor's unit (e.g. 37 for °F), before the
   * Titan's own freeze alarm (setting 40, 32 °F by default). Off when unset.
   */
  freeze_temp?: number;
}

/** Device alarm points (settings 40 and 36 defaults), °F. */
const FREEZE_F = 32;
const OVERHEAT_F = 104;
/** Seconds a sent command is trusted before the reported position wins again. */
const COMMAND_S = 20;
/** Real gravity in stage units (mm/s² × stage units per mm). */
const G = 9810 * STAGE_PER_MM;
/** Seconds for frost to form or melt on the drawing, and for the joint to dry. */
const FROST_S = 4;
const DRY_S = 8;
const approach = (v: number, target: number, step: number) => (v < target ? Math.min(target, v + step) : Math.max(target, v - step));

const slug = (c: Candidate) =>
  `${c.objectId} ${String(c.reg?.name ?? c.state?.attributes.friendly_name ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')}`;
const named = (re: RegExp) => (c: Candidate) => re.test(slug(c));
const isTitan = (d: { manufacturer: string; model: string }) => d.manufacturer.includes('zooz') && /zac36|titan/.test(d.model);

interface Motion {
  from: number;
  to: number;
  t0: number;
  dur: number;
}

/** Lever angle along a move: the gear motor ramps up and down over ~¼ s and runs at constant speed between. */
function motionAngle(m: Motion, now: number): number {
  const t = (now - m.t0) / 1000;
  if (t <= 0 || m.dur <= 0) return t <= 0 ? m.from : m.to;
  if (t >= m.dur) return m.to;
  const r = Math.min(0.25, m.dur / 2);
  const v = 1 / (m.dur - r);
  let s: number;
  if (t < r) s = (0.5 * v * t * t) / r;
  else if (t > m.dur - r) s = 1 - (0.5 * v * (m.dur - t) ** 2) / r;
  else s = 0.5 * v * r + v * (t - r);
  return m.from + (m.to - m.from) * s;
}

export class ZoozZac36Card extends ApplianceCard<Role, ZoozConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    css`${unsafeCSS(zoozStageStyles)}`,
    css`
      :host {
        --aa-accent: #2f7dd1;
      }
      .hint {
        font-size: 0.78rem;
        color: var(--aa-fg2);
        line-height: 1.35;
      }
    `,
  ];

  protected readonly primaryRole = 'valve' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Zooz Titan Valve Actuator');
  protected readonly roleSpecs: RoleSpecs<Role> = {
    // The valve itself: Z-Wave JS makes the Binary Switch a `switch`; a `valve` (switch_as_x or another integration) also works.
    valve: { domains: ['valve', 'switch'], deviceClasses: ['water'], patterns: [/valve|titan|water|zac36/], filter: (c) => !c.reg?.entity_category, anyOfDomain: true },
    // Water Valve notification "On / Open": the true position, whatever setting 17 says.
    position: { domains: ['binary_sensor'], patterns: [/_on_open(_\d+)?$/], names: [/on\s*\/\s*open/i], filter: named(/on_open|valve_operation|valve_position/) },
    leak: { domains: ['binary_sensor'], deviceClasses: ['moisture'], patterns: [/water_leak/], filter: (c) => c.state?.attributes.device_class === 'moisture' || named(/leak/)(c) },
    temperature: { domains: ['sensor'], deviceClasses: ['temperature'], patterns: [/air_temperature$/], filter: (c) => !/battery/.test(c.objectId) },
    freeze: { domains: ['binary_sensor'], deviceClasses: ['heat', 'cold'], patterns: [/underheat/], filter: named(/underheat|freez/) },
    overheat: { domains: ['binary_sensor'], deviceClasses: ['heat'], patterns: [/overheat/], filter: named(/overheat/) },
    jammed: { domains: ['binary_sensor'], deviceClasses: ['problem'], patterns: [/valve_jammed$/], filter: named(/jam/) },
    mains: { domains: ['binary_sensor'], deviceClasses: ['plug', 'power'], patterns: [/ac_mains_re_connected$/], filter: named(/mains_re_?connected|mains_connected/) },
    mains_lost: { domains: ['binary_sensor'], patterns: [/ac_mains_disconnected$/], filter: named(/mains_disconnected/) },
    battery: { domains: ['sensor'], deviceClasses: ['battery'], units: ['%'], patterns: [/battery_level$/], filter: named(/battery/) },
    battery_low: { domains: ['binary_sensor'], patterns: [/back_up_battery_is_low$/], filter: named(/back_?up_battery_is_low|backup_battery_low/) },
    battery_missing: { domains: ['binary_sensor'], patterns: [/back_up_battery_disconnected$/], filter: named(/back_?up_battery_disconnected/) },
    led: { domains: ['number'], patterns: [/led_brightness/], names: [/led brightness/i], filter: named(/led/) },
    invert_report: { domains: ['select', 'switch'], patterns: [/invert_water_valve_report$/], filter: named(/invert/) },
    leak_close: {
      domains: ['select', 'switch'],
      patterns: [/allow_valve_control_water_leak_detected$/],
      filter: (c) => named(/allow_valve_control_water_leak/)(c) && !/freeze/.test(slug(c)),
    },
  };

  /** Drawn lever angle (0 closed … 90 open) and the move in progress. */
  private angle?: number;
  private motion?: Motion;
  /** A command just sent, or the shut-off the Titan makes by itself when the probe gets wet. */
  private intent?: { open: boolean; until: number };
  private intentTimer?: ReturnType<typeof setTimeout>;
  /** Setting 17 learned from the switch and the "On / Open" sensor agreeing or not. */
  private polarity?: boolean;
  private lastSwitch?: string;
  private prevLeak?: boolean;
  /** Seen in this session: the probe dried while the valve stayed shut (the Titan's alarm may still be latched). */
  private leakCleared = false;

  private puddle = new Puddle(PUDDLE);
  private puddleReady = false;
  /** The 3D stage, and the frost and wet film as drawn (they fade in and out over seconds). */
  private stage?: ZoozStage;
  private frostShown = 0;
  private wetShown = 0;
  private finalTimer?: ReturnType<typeof setTimeout>;
  private unRestore?: () => void;
  private ro?: ResizeObserver;
  /** Drip from the leaking joint: progress of the hanging bead, drops still to fall, impacts due. */
  private drip = { phase: 0, interval: 1.2, left: 0, t: 0 };
  private impacts: number[] = [];

  static getConfigElement() {
    return document.createElement('zooz-zac36-card-editor');
  }

  static getStubConfig(hass: HomeAssistant) {
    return stubFor(hass, ['zwave_js'], isTitan);
  }

  protected demoFixture() {
    return zoozFixture();
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    return findDevices(h, ['zwave_js'], isTitan)[0];
  }

  /** Prefer a `valve` entity wrapping the switch (Change device type) when there is one. */
  protected afterResolve(h: HomeAssistant): void {
    const cur = this.roles.valve;
    if (this._config?.entities?.valve || !cur?.startsWith('switch.') || !this.deviceId) return;
    const alt = Object.values(h.entities ?? {}).find(
      (r) => r.device_id === this.deviceId && r.entity_id.startsWith('valve.') && h.states[r.entity_id],
    );
    if (alt) this.roles.valve = alt.entity_id;
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.intentTimer);
    clearTimeout(this.finalTimer);
    this.unRestore?.();
    this.unRestore = undefined;
    this.ro?.disconnect();
    this.ro = undefined;
    this.stage = undefined;
  }

  // ---- valve state -----------------------------------------------------------

  private valveDomain(): boolean {
    return !!this.eid('valve')?.startsWith('valve.');
  }

  /** What "switch on" means: true = open (setting 17 off, the default since firmware 1.2x). */
  private switchOnIsOpen(): boolean {
    const cfg = this._config?.invert;
    if (cfg === true || cfg === 'on') return false;
    if (cfg === false || cfg === 'off') return true;
    const sel = this.ent('invert_report');
    if (isAvailable(sel)) {
      const s = sel.state.toLowerCase();
      if (['enable', 'enabled', 'on', '1'].includes(s)) return false;
      if (['disable', 'disabled', 'off', '0'].includes(s)) return true;
    }
    return this.polarity ?? true;
  }

  /** Reported position: true = open, false = closed, undefined = unknown. */
  private reportedOpen(): boolean | undefined {
    const pos = this.ent('position');
    if (isAvailable(pos)) return pos.state === 'on';
    const v = this.ent('valve');
    if (!isAvailable(v)) return undefined;
    if (this.valveDomain()) {
      if (v.state === 'open' || v.state === 'closing') return true;
      if (v.state === 'closed' || v.state === 'opening') return false;
      return undefined;
    }
    if (v.state === 'on' || v.state === 'off') return (v.state === 'on') === this.switchOnIsOpen();
    return undefined;
  }

  /** Where the valve is heading: a command just sent, the leak shut-off, a reported transition, or where it is. */
  private targetOpen(): boolean | undefined {
    const v = this.ent('valve');
    let goal = this.reportedOpen();
    if (this.valveDomain() && (v?.state === 'opening' || v?.state === 'closing')) goal = v.state === 'opening';
    // A Binary Switch that has just gone 'unknown' (0xFE, "working") is moving away from where the valve was.
    if (!this.valveDomain() && v?.state === 'unknown' && this.lastSwitch && Date.now() - Date.parse(v.last_changed) < 20000) {
      const pos = this.ent('position');
      if (isAvailable(pos)) goal = pos.state !== 'on';
    }
    const i = this.intent;
    if (i) {
      if (Date.now() > i.until || goal === i.open) this.intent = undefined;
      else return i.open;
    }
    return goal;
  }

  private online(): boolean {
    return this.has('valve') || this.has('position');
  }

  private moving(): 'opening' | 'closing' | undefined {
    const m = this.motion;
    return m ? (m.to > m.from ? 'opening' : 'closing') : undefined;
  }

  private leakOn(): boolean {
    return this.isTrue('leak');
  }

  /** Setting 51: does a wet probe close the valve? undefined = unknown (the default is yes). */
  private autoClose(): boolean | undefined {
    const e = this.ent('leak_close');
    if (!isAvailable(e)) return undefined;
    return !['disable', 'disabled', 'off', '0'].includes(e.state.toLowerCase());
  }

  /** The Titan refuses to open while its leak alarm is on (OEM manual §9.1). */
  private alarmLatched(): boolean {
    return this.leakOn() && this.autoClose() !== false;
  }

  private tempUnit(): string {
    return this.attr<string>('temperature', 'unit_of_measurement') ?? this.h?.config.unit_system.temperature ?? '°F';
  }

  private fromF(f: number): number {
    return this.tempUnit() === '°C' ? (f - 32) / 1.8 : f;
  }

  private temperature(): number | undefined {
    return this.num('temperature');
  }

  private freezing(): boolean {
    if (this.ent('freeze') && this.has('freeze')) return this.isTrue('freeze');
    const t = this.temperature();
    return t !== undefined && t <= this.fromF(FREEZE_F);
  }

  /** The early-warning temperature from `freeze_temp`, in the sensor's unit; undefined when unset. */
  private warnTemp(): number | undefined {
    const raw = this._config?.freeze_temp;
    const v = raw === undefined || raw === null || (raw as unknown) === '' ? NaN : Number(raw);
    return Number.isFinite(v) ? v : undefined;
  }

  /** At or below `freeze_temp`, but not yet the Titan's own freeze alarm. */
  private nearFreezing(): boolean {
    const limit = this.warnTemp();
    const t = this.temperature();
    return limit !== undefined && t !== undefined && t <= limit && !this.freezing();
  }

  private overheated(): boolean {
    if (this.ent('overheat') && this.has('overheat')) return this.isTrue('overheat');
    const t = this.temperature();
    return t !== undefined && t >= this.fromF(OVERHEAT_F);
  }

  /** On mains power? Z-Wave JS only learns it from a power event, so an online Titan with none reported is taken as on mains. */
  private onMains(): boolean | undefined {
    if (this.has('mains')) return this.isTrue('mains');
    if (this.has('mains_lost')) return !this.isTrue('mains_lost');
    if (!this.ent('mains') && !this.ent('mains_lost')) return undefined;
    return this.online() ? true : undefined;
  }

  /** Backup battery: 'none' when no ZAC92 is fitted (the level then reads 0 %). */
  private backup(): { state: 'none' | 'ok' | 'low' | 'unknown'; level?: number } {
    const level = this.num('battery');
    if (this.isTrue('battery_missing')) return { state: 'none' };
    if (this.isTrue('battery_low')) return { state: 'low', level };
    if (level !== undefined && level > 0) return { state: 'ok', level };
    // 0 % with no low-battery report is what an empty ZAC92 socket reads: not an alarm.
    return { state: level === 0 ? 'none' : 'unknown' };
  }

  private ledLevel(): number {
    const n = this.pending('led', this.num('led'));
    return n === undefined ? 0.8 : Math.max(0, Math.min(99, Number(n))) / 100;
  }

  private ledMode(): LedMode {
    if (!this.online()) return 'off';
    if (this.leakOn()) return 'alarm';
    return this.moving() ?? 'idle';
  }

  // ---- motion ------------------------------------------------------------------

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    const now = Date.now();
    const sw = this.ent('valve');
    if (sw && (sw.state === 'on' || sw.state === 'off')) this.lastSwitch = sw.state;
    this.learnPolarity(now);
    // The Titan closes the valve on its own as soon as the wired probe is wet (setting 51).
    const leak = this.leakOn();
    if (leak && this.prevLeak === false && this.autoClose() !== false && this.reportedOpen() === true) {
      this.trust(false);
    }
    if (!leak && this.prevLeak === true && this.reportedOpen() === false) this.leakCleared = true;
    if (leak || this.reportedOpen() === true) this.leakCleared = false;
    if (this.ent('leak')) this.prevLeak = leak;
    this.syncMotion(now);
  }

  /** Learn setting 17 from a switch and position sensor that have both been still for a while. */
  private learnPolarity(now: number): void {
    const sw = this.ent('valve');
    const pos = this.ent('position');
    if (!sw || !pos || this.valveDomain() || this.motion) return;
    if (!['on', 'off'].includes(sw.state) || !['on', 'off'].includes(pos.state)) return;
    const still = (e: HassEntity) => now - Date.parse(e.last_changed) > 20000;
    if (still(sw) && still(pos)) this.polarity = (sw.state === 'on') === (pos.state === 'on');
  }

  private trust(open: boolean): void {
    this.intent = { open, until: Date.now() + COMMAND_S * 1000 };
    clearTimeout(this.intentTimer);
    this.intentTimer = setTimeout(() => this.bump(), COMMAND_S * 1000 + 60);
  }

  private currentAngle(now: number): number | undefined {
    return this.motion ? motionAngle(this.motion, now) : this.angle;
  }

  /** Start, retarget or skip the lever's travel so the drawing follows the valve over real time. */
  private syncMotion(now: number): void {
    const target = this.targetOpen();
    if (target === undefined) return;
    const goal = target ? 90 : 0;
    const cur = this.currentAngle(now);
    if (cur === undefined || !this.animationsEnabled) {
      this.angle = goal;
      this.motion = undefined;
      return;
    }
    const heading = this.motion ? this.motion.to : cur;
    if (heading !== goal) {
      this.motion = { from: cur, to: goal, t0: now, dur: (Math.abs(goal - cur) / 90) * ZOOZ_TRAVEL_S };
    }
    this.angle = cur;
  }

  // ---- header, hero, stats, alerts -------------------------------------------------

  protected isOn(): boolean {
    return this.targetOpen() === true;
  }

  protected hasPower(): boolean {
    return false;
  }

  protected statusText(): string {
    if (!this.ent('valve')) return t('Not found');
    if (!this.online()) return t('Offline');
    const temp = this.temperature();
    const unit = this.tempUnit();
    const target = this.targetOpen();
    const mv = this.moving();
    const parts: string[] = [];
    if (this.leakOn()) {
      parts.push(t('Water leak detected'));
      parts.push(mv === 'closing' ? t('closing the valve') : target === false ? t('valve closed') : t('valve still open'));
    } else if (this.isTrue('jammed')) parts.push(t('Valve jammed'));
    else if (mv) parts.push(mv === 'opening' ? t('Opening…') : t('Closing…'));
    else parts.push(target === undefined ? t('Position unknown') : target ? t('Open · water on') : t('Closed · water off'));
    const reading = temp !== undefined ? { temp: this.fmt(temp, 1), unit } : undefined;
    if (this.freezing()) parts.push(reading ? t('freeze alarm {temp} {unit}', reading) : t('freeze alarm'));
    else if (this.nearFreezing()) parts.push(t('near freezing {temp} {unit}', { temp: this.fmt(temp, 1), unit }));
    else if (this.overheated()) parts.push(reading ? t('overheat alarm {temp} {unit}', reading) : t('overheat alarm'));
    if (this.onMains() === false) parts.push(t('on backup battery'));
    return parts.join(' · ');
  }

  /** "since 9:41 AM" (today) or "since Nov 26": when the valve last changed position. */
  private sinceText(): string | undefined {
    const e = this.ent('position') ?? this.ent('valve');
    const ts = e ? Date.parse(e.last_changed) : NaN;
    if (!Number.isFinite(ts)) return undefined;
    const d = new Date(ts);
    const lang = this.h?.locale?.language || undefined;
    try {
      const today = d.toDateString() === new Date().toDateString();
      const f = new Intl.DateTimeFormat(lang, today ? { hour: 'numeric', minute: '2-digit' } : { month: 'short', day: 'numeric' });
      return t('since {when}', { when: f.format(d) });
    } catch {
      return undefined;
    }
  }

  protected renderOverlay() {
    if (!this.ent('valve')) return nothing;
    const target = this.targetOpen();
    const mv = this.moving();
    const big = !this.online()
      ? t('Offline')
      : mv
        ? mv === 'opening'
          ? t('Opening')
          : t('Closing')
        : target === undefined
          ? '—'
          : target
            ? tx('state', 'Open')
            : t('Closed');
    const cap = !this.online() || target === undefined ? t('Water valve') : mv ? t('Turning the valve') : target ? t('Water on') : t('Water off');
    const since = mv || !this.online() ? undefined : this.sinceText();
    return html`<div class="hero left">
      <div class="big">${big}</div>
      <div class="cap">${cap}</div>
      ${since ? html`<div class="cap2">${since}</div>` : nothing}
    </div>`;
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    if (!this.online()) return out;
    const target = this.targetOpen();
    const unit = this.tempUnit();
    const temp = this.temperature();
    if (this.leakOn()) {
      out.push({ icon: ICON_WATER_ALERT, text: this.leakText(target), tone: 'error' });
    } else if (target === false && this.leakCleared) {
      out.push({
        icon: ICON_INFO,
        text: t('The probe is dry again. If the valve will not open, hold its button until it beeps twice to reset the leak alarm.'),
        tone: 'info',
      });
    }
    if (this.isTrue('jammed')) {
      out.push({
        icon: ICON_WARN,
        text: t('The valve jammed: the motor stalled before reaching its stop. Check that the handle turns freely and the clamps are tight.'),
        tone: 'error',
      });
    }
    if (this.freezing()) {
      out.push({
        icon: mdiSnowflakeMelt,
        text:
          temp !== undefined
            ? t('Freeze alarm: {temp} {unit} at the valve. Insulate or heat the pipe before it bursts.', { temp: this.fmt(temp, 1), unit })
            : t('Freeze alarm. Insulate or heat the pipe before it bursts.'),
        tone: 'error',
      });
    } else if (this.nearFreezing()) {
      out.push({
        icon: mdiSnowflakeMelt,
        text: t('Near freezing: {temp} {unit} at the valve (warning at {warn} {unit}). Insulate or heat the pipe before it freezes.', {
          temp: this.fmt(temp, 1),
          unit,
          warn: this.fmt(this.warnTemp()),
        }),
        tone: 'warn',
      });
    } else if (this.overheated()) {
      out.push({
        icon: mdiHeatWave,
        text: temp !== undefined ? t('Overheat alarm: {temp} {unit} at the valve.', { temp: this.fmt(temp, 1), unit }) : t('Overheat alarm.'),
        tone: 'warn',
      });
    }
    const b = this.backup();
    if (this.onMains() === false) {
      out.push({
        icon: mdiPowerPlug,
        text:
          b.state === 'none'
            ? t('Mains power is out and no backup battery is fitted.')
            : b.level !== undefined
              ? t('Mains power is out: running on the ZAC92 backup battery ({pct} %). It closes the valve if the battery runs low.', { pct: this.fmt(b.level) })
              : t('Mains power is out: running on the ZAC92 backup battery. It closes the valve if the battery runs low.'),
        tone: 'warn',
      });
    } else if (b.state === 'low') {
      out.push({ icon: mdiPowerPlug, text: t('The backup battery is low. Recharge or replace the ZAC92.'), tone: 'warn' });
    }
    return out;
  }

  /** The leak alarm: whether the valve has closed or is closing, and whether the Titan did it by itself (setting 51). */
  private leakText(target: boolean | undefined): string {
    const auto = this.autoClose();
    if (target === false) {
      if (this.moving() === 'closing') {
        return auto === false
          ? t('Water leak at the probe. The valve is closing and stays shut until the alarm is reset at the valve.')
          : t('Water leak at the probe. The valve is closing automatically and stays shut until the alarm is reset at the valve.');
      }
      return auto === false
        ? t('Water leak at the probe. The valve closed and stays shut until the alarm is reset at the valve.')
        : t('Water leak at the probe. The valve closed automatically and stays shut until the alarm is reset at the valve.');
    }
    return auto === false
      ? t('Water leak at the probe, and leak shut-off (setting 51) is disabled. Close the valve.')
      : t('Water leak at the probe. The valve should be closing; check it if it does not.');
  }

  protected stats(): StatItem[] {
    const items: StatItem[] = [];
    const temp = this.ent('temperature');
    if (temp) {
      const f = this.freezing();
      const near = this.nearFreezing();
      const o = this.overheated();
      const warn = this.warnTemp();
      items.push({
        key: 'temp',
        icon: mdiThermometer,
        label: t('Temp'),
        value: this.fmt(this.temperature(), 1),
        unit: this.tempUnit(),
        sub: f
          ? t('Freeze alarm')
          : near
            ? t('Near freezing')
            : o
              ? t('Overheat alarm')
              : warn !== undefined
                ? t('Warn at {temp}°', { temp: this.fmt(warn) })
                : t('Freeze at {temp}°', { temp: this.fmt(this.fromF(FREEZE_F)) }),
        tone: f ? 'error' : near || o ? 'warn' : undefined,
        entity: temp.entity_id,
      });
    }
    if (this.ent('leak')) {
      const wet = this.leakOn();
      const auto = this.autoClose();
      items.push({
        key: 'leak',
        icon: ICON_WATER_ALERT,
        label: t('Leak'),
        value: !this.has('leak') ? '—' : wet ? t('Wet') : tx('state', 'Dry'),
        sub: auto === false ? t('Shut-off off') : t('Shut-off on'),
        tone: wet ? 'error' : this.has('leak') ? 'good' : undefined,
        entity: this.eid('leak'),
      });
    }
    const mains = this.onMains();
    const b = this.backup();
    if (this.ent('mains') || this.ent('mains_lost') || this.ent('battery') || this.ent('battery_missing')) {
      items.push({
        key: 'power',
        icon: mdiPowerPlug,
        label: tx('supply', 'Power'),
        value: mains === false ? t('Battery') : mains ? t('Mains') : '—',
        sub:
          b.state === 'none'
            ? t('No backup')
            : b.state === 'low'
              ? t('Backup low')
              : b.level !== undefined
                ? t('Backup {pct} %', { pct: this.fmt(b.level) })
                : undefined,
        tone: mains === false || b.state === 'low' ? 'warn' : undefined,
        entity: this.eid('mains') ?? this.eid('battery'),
      });
    }
    return items;
  }

  // ---- stage ---------------------------------------------------------------------

  private view(): ZoozView {
    return { led: this.ledMode(), ledLevel: this.ledLevel(), dark: this.dark };
  }

  protected renderStage() {
    return renderZooz(this.view(), this.uid, glAvailable());
  }

  private frostTarget(): number {
    return this.online() && this.freezing() ? 1 : 0;
  }

  /** The joint is wet while it drips, and dries a few seconds after. */
  private wetTarget(): number {
    return this.dripping() ? 1 : 0;
  }

  /** Something on the 3D stage is still changing (lever, frost, water film). */
  private busy(): boolean {
    return !!this.motion || this.frostShown !== this.frostTarget() || this.wetShown !== this.wetTarget();
  }

  private paint(q: Quality): void {
    if (!this.stage) return;
    const target = this.targetOpen();
    this.stage.paint(
      { angle: this.currentAngle(Date.now()) ?? (target ? 90 : 0), frost: this.frostShown, wet: this.wetShown, dark: this.dark },
      this.puddle,
      q,
    );
    if (q === 'draft') {
      // The sharp, supersampled frame follows once things are still.
      clearTimeout(this.finalTimer);
      this.finalTimer = setTimeout(() => {
        if (!this.busy()) this.paint('final');
      }, 160);
    }
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    if (!this.stage) {
      this.stage = new ZoozStage(this.renderRoot);
      this.unRestore = onRestore(() => {
        this.stage?.reset();
        this.paint('final');
      });
      const cv = this.renderRoot.querySelector('canvas.vz-obj');
      if (cv && typeof ResizeObserver !== 'undefined') {
        this.ro = new ResizeObserver(() => this.paint(this.busy() ? 'draft' : 'final'));
        this.ro.observe(cv);
      }
    }
    const wet = this.leakOn();
    if (!this.puddleReady || !this.animationsEnabled) {
      // First sight (or a still image): the floor is already as wet as the sensor says.
      this.puddle.settle(wet);
      if (wet && !this.dripping()) this.puddle.level = 0.62;
      this.frostShown = this.frostTarget();
      this.wetShown = this.wetTarget();
      this.puddleReady = true;
    }
    if (!this.animationsEnabled) this.setBead(this.dripping() ? 0.6 : -1);
    applyPuddle(this.renderRoot, 'vz-pd', this.puddle, 0.5);
    this.paint(this.busy() && this.animationsEnabled ? 'draft' : 'final');
  }

  /** Water is still under pressure at the leaking joint: the leak is on and the valve is not yet shut. */
  private dripping(): boolean {
    return this.leakOn() && ((this.currentAngle(Date.now()) ?? 0) > 12 || this.drip.left > 0);
  }

  private puddleBusy(): boolean {
    const lvl = this.puddle.level;
    return this.leakOn() ? this.dripping() || lvl < 0.45 : lvl > 0;
  }

  protected wantsAnimation(): boolean {
    return this.busy() || this.dripping() || this.drip.phase > 0.01 || this.impacts.length > 0 || this.puddleBusy();
  }

  protected onFrame(dt: number): void {
    const now = Date.now();
    let changed = false;
    if (this.motion) {
      const done = now >= this.motion.t0 + this.motion.dur * 1000;
      this.angle = done ? this.motion.to : motionAngle(this.motion, now);
      if (done) {
        this.motion = undefined;
        this.bump(); // LED, status and hero change when the valve gets there
      }
      changed = true;
    }
    const ft = this.frostTarget();
    if (this.frostShown !== ft) {
      this.frostShown = approach(this.frostShown, ft, dt / FROST_S);
      changed = true;
    }
    const wt = this.wetTarget();
    if (this.wetShown !== wt) {
      this.wetShown = approach(this.wetShown, wt, dt / (wt > this.wetShown ? 1.5 : DRY_S));
      changed = true;
    }
    this.dripFrame(dt, now);
    const wet = this.leakOn();
    const wasWet = this.puddle.wet;
    const before = this.puddle.level;
    if (wet) {
      if (this.dripping() || this.puddle.level < 0.45) this.puddle.step(dt, true);
    } else if (this.puddle.level > 0) this.puddle.step(dt, false);
    applyPuddle(this.renderRoot, 'vz-pd', this.puddle, 0.5 + 0.5 * noise1(now / 3000, 4));
    if (changed || this.puddle.wet !== wasWet) this.paint('draft');
    // The outline moves on its own while water spreads or dries: re-lay the wet floor through it.
    if (this.puddle.level !== before) this.stage?.composite(this.puddle);
  }

  /** The leak at the joint: a bead swells, lets go, falls at 1 g and rings the puddle where it lands. */
  private dripFrame(dt: number, now: number): void {
    const d = this.drip;
    const leak = this.leakOn();
    const open = (this.currentAngle(now) ?? 0) > 12;
    if (leak && open) d.left = Infinity;
    else if (leak && d.left === Infinity) d.left = 3; // line just shut: the pressure bleeds off in a few last drops
    else if (!leak) d.left = 0;
    d.t += dt;
    const field = this.field;
    if (d.left > 0) {
      const slow = d.left === Infinity ? 1 : 1 + (4 - d.left) * 0.9;
      d.phase += dt / (d.interval * slow);
      if (d.phase >= 1) {
        d.phase = 0;
        d.interval = 1.05 + 0.3 * (0.5 + 0.5 * noise1(d.t * 0.7, 9));
        if (d.left !== Infinity) d.left -= 1;
        if (field) {
          const lip = 2.6 * STAGE_PER_MM;
          field.burst('vz-drop', 1, { x: DRIP.x, y: DRIP.y + lip });
          const h = DRIP.floor - DRIP.y - lip;
          const v0 = 10;
          const tFall = (-v0 + Math.sqrt(v0 * v0 + 2 * G * h)) / G;
          this.impacts.push(now + tFall * 1000);
        }
      }
    } else d.phase = Math.max(0, d.phase - dt * 0.8);
    this.setBead(d.left > 0 || d.phase > 0 ? d.phase : -1);
    // Ripples where drops land on water (a drop on dry floor just splashes).
    while (this.impacts.length && this.impacts[0] <= now) {
      this.impacts.shift();
      if (field && this.puddle.level > 0.04) {
        field.set('vz-ring', this.ringConfig());
        field.burst('vz-ring', 1 + Math.round(Math.random()), { x: DRIP.landX + (Math.random() - 0.5) * 1.5, y: DRIP.floor });
      }
    }
  }

  /** The bead hanging under the joint: swells slowly, stretches just before it drops (phase < 0 hides it). */
  private setBead(phase: number): void {
    const bead = this.renderRoot.querySelector('.vz-bead');
    if (!bead) return;
    const r = (phase < 0 ? 0 : 0.55 + 1.9 * Math.pow(phase, 0.7)) * STAGE_PER_MM;
    const stretch = 1 + 0.35 * Math.max(0, (phase - 0.75) / 0.25);
    bead.setAttribute('rx', (r / Math.sqrt(stretch)).toFixed(2));
    bead.setAttribute('ry', (r * stretch).toFixed(2));
    bead.setAttribute('cy', (DRIP.y + r * stretch * 0.92).toFixed(2));
  }

  /** Clip for ripples: the water's edge, minus the probe lying in it. */
  private ringClip(): Path2D | undefined {
    if (!this.puddle.wet || typeof Path2D === 'undefined') return undefined;
    return new Path2D(`${this.puddle.outline(0.98)} ${PROBE_OUTLINE}`);
  }

  private ringConfig() {
    const dark = this.dark;
    const still = !this.animationsEnabled;
    return {
      kind: 'ring' as const,
      x: DRIP.landX,
      y: DRIP.floor,
      spreadX: still ? 10 : 0.8,
      spreadY: still ? 2.5 : 0.2,
      rate: still && this.leakOn() && this.dripping() ? 1.2 : 0,
      angle: 0,
      speed: [0, 0] as [number, number],
      life: [0.7, 1.15] as [number, number],
      size: [0.6, 40] as [number, number],
      alpha: dark ? 0.42 : 0.6,
      color: dark ? '214,230,246' : '255,255,255',
      squash: FLOOR_SQUASH,
      width: 0.75,
      fadeIn: 0.04,
      clipPath: this.ringClip(),
    };
  }

  protected syncEffects(field: ParticleField): void {
    const dark = this.dark;
    field.set('vz-drop', {
      kind: 'drop',
      x: DRIP.x,
      y: DRIP.y,
      rate: 0,
      angle: Math.PI / 2,
      speed: [9, 11],
      life: [0.6, 0.6],
      size: [1.9, 1.9],
      alpha: dark ? 0.75 : 0.9,
      color: dark ? '190,212,232' : '160,190,218',
      gravity: [0, G],
      floorY: DRIP.floor - 0.5,
    });
    field.set('vz-ring', this.ringConfig());
  }

  // ---- controls ------------------------------------------------------------------

  protected renderControls() {
    const target = this.targetOpen();
    const avail = this.has('valve');
    const latched = this.alarmLatched();
    const opts: SegmentOption[] = [
      { value: 'open', label: tx('action', 'Open'), icon: mdiWater, disabled: latched },
      { value: 'closed', label: tx('action', 'Close'), icon: mdiWaterOff },
    ];
    const led = this.ent('led');
    const ledPct = Math.round(this.ledLevel() * 100);
    const mv = this.moving();
    return html`
      <div class="row">
        <div class="row-head">
          <span>${t('Main water')}</span>
          <span class="val">${mv ? (mv === 'opening' ? t('Opening…') : t('Closing…')) : target === undefined ? '—' : target ? t('On') : t('Off')}</span>
        </div>
        <aa-segmented
          .options=${opts}
          .value=${target === undefined ? '' : target ? 'open' : 'closed'}
          ?disabled=${!avail}
          label=${t('Water valve')}
          @value-changed=${(e: CustomEvent) => this.command(e.detail.value === 'open')}
        ></aa-segmented>
        ${latched
          ? html`<div class="hint">${t("Opening is blocked while the leak alarm is on. Dry the probe, then hold the Titan's button until it beeps twice.")}</div>`
          : nothing}
      </div>
      ${led
        ? html`<div class="row">
            <div class="row-head"><span>${t('Status LED')}</span><span class="val">${ledPct ? `${ledPct} %` : t('Off')}</span></div>
            <aa-slider
              novalue
              label=${t('Status LED brightness')}
              unit="%"
              .min=${0}
              .max=${99}
              .step=${1}
              .value=${ledPct}
              ?disabled=${!isAvailable(led)}
              @value-changed=${(e: CustomEvent) => this.setLed(e.detail.value)}
            ></aa-slider>
          </div>`
        : nothing}
    `;
  }

  private command(open: boolean): void {
    const id = this.eid('valve');
    if (!id || !this.h) return;
    this.trust(open);
    this.bump(); // the base card skips renders that no entity change asked for
    const [domain, service] = this.valveDomain()
      ? ['valve', open ? 'open_valve' : 'close_valve']
      : ['switch', open === this.switchOnIsOpen() ? 'turn_on' : 'turn_off'];
    this.h.callService(domain, service, { entity_id: id }).catch((err: any) => {
      this.intent = undefined;
      this.bump();
      const message = t('{action} failed: {error}', { action: `${domain}.${service}`, error: String(err?.message ?? err) });
      this.dispatchEvent(new CustomEvent('hass-notification', { detail: { message }, bubbles: true, composed: true }));
    });
  }

  private setLed(value: number): void {
    const id = this.eid('led');
    if (!id) return;
    this.setPending('led', value);
    void this.call('number', 'set_value', { entity_id: id, value });
  }
}
