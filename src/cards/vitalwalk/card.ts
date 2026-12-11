import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues } from 'lit';
import {
  mdiBluetooth,
  mdiBluetoothOff,
  mdiFire,
  mdiFootPrint,
  mdiHeartPulse,
  mdiLightningBolt,
  mdiMapMarkerDistance,
  mdiPause,
  mdiPlay,
  mdiRestart,
  mdiSpeedometer,
  mdiStop,
  mdiTimerOutline,
  mdiTrendingUp,
  mdiRun,
  mdiWeightLifter,
} from '@mdi/js';
import { ApplianceCard, ICON_INFO, ICON_WARN, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { findDevices, type RoleSpecs } from '../../shared/discovery';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { icon, type SegmentOption } from '../../shared/controls';
import { stubFor } from '../../shared/stub';
import { approach } from '../../shared/demo';
import type { HomeAssistant } from '../../ha-types';
import { DISPLAY_ITEMS, VB, placeFaces, renderWalkingPad, walkStageStyles, type DisplayItem, type WalkView } from './render';
import { WalkStage, type Quality } from './stage';
import { glAvailable, onRestore } from './gl';
import { vitalwalkFixture } from './fixture';
import { MAX_INCLINE, tiltFor } from './model';
import { msg, t, tx } from '../../i18n';

type Role =
  | 'speed'
  | 'speed_avg'
  | 'incline'
  | 'ramp'
  | 'distance'
  | 'elev_up'
  | 'elev_down'
  | 'energy'
  | 'energy_hour'
  | 'energy_minute'
  | 'heart_rate'
  | 'met'
  | 'elapsed'
  | 'remaining'
  | 'steps'
  | 'force'
  | 'power'
  | 'status'
  | 'target_speed'
  | 'target_incline'
  | 'start'
  | 'pause'
  | 'stop'
  | 'reset'
  | 'connection';

/** The readouts the card can show as tiles, in the order it shows them. */
export const READOUTS = ['time', 'distance', 'energy', 'steps', 'heart_rate', 'pace', 'speed_avg', 'elevation', 'incline', 'met', 'power', 'remaining'] as const;
export type Readout = (typeof READOUTS)[number];

export interface WalkingPadConfig extends BaseConfig {
  /** auto (as Home Assistant shows the speed sensor), metric (km/h, km) or imperial (mph, mi). */
  units?: 'auto' | 'metric' | 'imperial';
  /** Which readouts to show as tiles, in order; by default up to six of what the treadmill reports. */
  readouts?: Readout[];
}

/** What the treadmill is doing, as far as Home Assistant can tell. */
type Phase = 'missing' | 'released' | 'offline' | 'starting' | 'running' | 'paused' | 'stopped';

/** The FTMS integration (michaelw/hassio-ftms), the one Home Assistant integration for Bluetooth FTMS machines. */
const PLATFORMS = ['ftms'];

/** The integration names a device after its machine type; VitalWalk's own name or model, if the treadmill reports them. */
export function isTreadmill(d: { manufacturer: string; model: string; name: string; modelId: string }): boolean {
  return /treadmill|walk|vitalwalk|apollo|tm1\dgy/.test(`${d.manufacturer} ${d.model} ${d.name} ${d.modelId}`);
}

// ---- units ---------------------------------------------------------------------------------------

const KMH: Record<string, number> = { 'km/h': 1, mph: 1.609344, 'm/s': 3.6, 'ft/s': 1.09728, kn: 1.852, 'mm/s': 0.0036 };
const METERS: Record<string, number> = { m: 1, km: 1000, ft: 0.3048, mi: 1609.344, yd: 0.9144, in: 0.0254, cm: 0.01, mm: 0.001 };
const KCAL: Record<string, number> = { kcal: 1, cal: 0.001, Mcal: 1000, kJ: 0.239006, J: 0.000239006, MJ: 239.006, Wh: 0.859845, kWh: 859.845 };
const SECONDS: Record<string, number> = { s: 1, ms: 0.001, min: 60, h: 3600, d: 86400 };

/** Speed in km/h shown in mph or km/h. */
const KMH_PER_MPH = 1.609344;

/** "1:05:09" or "23:41". */
function clock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

export class VitalWalkCard extends ApplianceCard<Role, WalkingPadConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    css`${unsafeCSS(walkStageStyles)}`,
    css`
      :host {
        --aa-accent: #f26b1d;
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
      .hero .big .sep {
        color: var(--aa-fg2);
        font-weight: 300;
      }
    `,
  ];

  protected readonly primaryRole = 'speed' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('VitalWalk Apollo 11 Vibe');
  protected readonly roleSpecs: RoleSpecs<Role> = {
    speed: {
      domains: ['sensor'],
      keys: ['speed_instant'],
      deviceClasses: ['speed'],
      patterns: [/_speed$/, /speed_instant$/],
      filter: (c) => !/average|target/.test(c.objectId),
    },
    speed_avg: { domains: ['sensor'], keys: ['speed_average'], patterns: [/speed_average$/] },
    incline: { domains: ['sensor'], keys: ['inclination'], units: ['%'], patterns: [/_inclination$/, /_incline$/] },
    ramp: { domains: ['sensor'], keys: ['ramp_angle'], patterns: [/ramp_angle$/] },
    distance: {
      domains: ['sensor'],
      keys: ['distance_total'],
      deviceClasses: ['distance'],
      patterns: [/distance_total$/, /_distance$/],
      filter: (c) => !/elevation/.test(c.objectId),
    },
    elev_up: { domains: ['sensor'], keys: ['elevation_gain_positive'], patterns: [/elevation_gain_positive$/] },
    elev_down: { domains: ['sensor'], keys: ['elevation_gain_negative'], patterns: [/elevation_gain_negative$/] },
    energy: { domains: ['sensor'], keys: ['energy_total'], patterns: [/energy_total$/, /_calories$/] },
    energy_hour: { domains: ['sensor'], keys: ['energy_per_hour'], patterns: [/energy_per_hour$/] },
    energy_minute: { domains: ['sensor'], keys: ['energy_per_minute'], patterns: [/energy_per_minute$/] },
    heart_rate: { domains: ['sensor'], keys: ['heart_rate'], patterns: [/heart_rate$/] },
    met: { domains: ['sensor'], keys: ['metabolic_equivalent'], patterns: [/metabolic_equivalent$/] },
    elapsed: { domains: ['sensor'], keys: ['time_elapsed'], patterns: [/time_elapsed$/, /elapsed_time$/] },
    remaining: { domains: ['sensor'], keys: ['time_remaining'], patterns: [/time_remaining$/] },
    steps: { domains: ['sensor'], keys: ['step_count'], patterns: [/step_count$/, /_steps$/] },
    force: { domains: ['sensor'], keys: ['force_on_belt'], patterns: [/force_on_belt$/] },
    power: { domains: ['sensor'], keys: ['power_output'], patterns: [/power_output$/] },
    status: { domains: ['sensor'], keys: ['training_status'], deviceClasses: ['enum'], patterns: [/_status$/, /training_status$/] },
    target_speed: { domains: ['number'], keys: ['target_speed'], patterns: [/_speed$/] },
    target_incline: { domains: ['number'], keys: ['target_inclination'], patterns: [/_inclination$/, /_incline$/] },
    start: { domains: ['button'], keys: ['start'], patterns: [/_start_resume$/, /_start$/] },
    pause: { domains: ['button'], keys: ['pause'], patterns: [/_pause$/] },
    stop: { domains: ['button'], keys: ['stop'], patterns: [/_stop$/] },
    reset: { domains: ['button'], keys: ['reset'], patterns: [/_reset$/] },
    connection: { domains: ['switch'], keys: ['connection'], patterns: [/_connection$/] },
  };

  private stage?: WalkStage;
  private unRestore?: () => void;
  private ro?: ResizeObserver;
  /** The last command this card sent, and when: FTMS tells Home Assistant nothing of pause or stop, only the speed. */
  private hold?: { cmd: 'start' | 'pause' | 'stop' | 'reset'; at: number };
  /** The belt: how far it has run (mm) and how fast it runs now (mm/s), eased toward the reported speed. */
  private beltPos = 0;
  private beltV = 0;
  /** The deck's tilt as drawn (radians), eased toward the reported incline. */
  private tilt?: number;
  private tiltDrawn?: number;
  private lastDraft = 0;
  /** The console's scan through its readings. */
  private scan = 0;
  private scanAt = 0;

  static getConfigElement() {
    return document.createElement('vitalwalk-apollo-11-card-editor');
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    return stubFor(hass, PLATFORMS, isTreadmill);
  }

  getCardSize(): number {
    return 7;
  }

  protected demoFixture() {
    return vitalwalkFixture({ simulate: true });
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    return findDevices(h, PLATFORMS, isTreadmill)[0];
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unRestore?.();
    this.unRestore = undefined;
    this.ro?.disconnect();
    this.ro = undefined;
    this.stage = undefined;
  }

  // ---- readings, in the card's own units (km/h, m, kcal, s, %) --------------------------------

  private conv(role: Role, table: Record<string, number>, fallback: string): number | undefined {
    const v = this.num(role);
    if (v === undefined) return undefined;
    const u = (this.ent(role)?.attributes.unit_of_measurement as string | undefined) ?? fallback;
    return v * (table[u] ?? 1);
  }

  private kmh(role: 'speed' | 'speed_avg' | 'target_speed' = 'speed'): number | undefined {
    return this.conv(role, KMH, 'km/h');
  }

  private meters(role: 'distance' | 'elev_up' | 'elev_down'): number | undefined {
    return this.conv(role, METERS, 'm');
  }

  private kcal(): number | undefined {
    return this.conv('energy', KCAL, 'kcal');
  }

  private seconds(role: 'elapsed' | 'remaining'): number | undefined {
    return this.conv(role, SECONDS, 's');
  }

  /** Incline in percent: the sensor's, or the ramp angle's rise over run. */
  private incline(): number | undefined {
    const p = this.num('incline');
    if (p !== undefined) return p;
    const deg = this.num('ramp');
    return deg !== undefined ? Math.tan((deg * Math.PI) / 180) * 100 : undefined;
  }

  /** Imperial (mph, mi, ft) or metric (km/h, km, m): as configured, else as Home Assistant shows the speed. */
  private imperial(): boolean {
    const u = this._config?.units ?? 'auto';
    if (u !== 'auto') return u === 'imperial';
    const su = this.ent('speed')?.attributes.unit_of_measurement as string | undefined;
    if (su) return su === 'mph' || su === 'ft/s';
    return this.h?.config?.unit_system?.length === 'mi';
  }

  private speedUnit(): string {
    return this.imperial() ? 'mph' : 'km/h';
  }

  /** km/h in the card's speed unit. */
  private toShown(kmh: number): number {
    return this.imperial() ? kmh / KMH_PER_MPH : kmh;
  }

  private fromShown(v: number): number {
    return this.imperial() ? v * KMH_PER_MPH : v;
  }

  /** "1.24 mi" / "820 m" / "2.31 km": a distance in metres for the readouts. */
  private distText(m: number | undefined): [string, string] {
    if (m === undefined) return ['—', this.imperial() ? 'mi' : 'km'];
    if (this.imperial()) return [this.fmt(m / 1609.344, 2), 'mi'];
    return m < 1000 ? [this.fmt(m, 0), 'm'] : [this.fmt(m / 1000, 2), 'km'];
  }

  /** Minutes per mile (or km) at a speed: "17:32". */
  private paceText(kmh: number | undefined): string {
    if (!kmh || kmh < 0.3) return '—';
    const perUnit = this.imperial() ? 60 / (kmh / KMH_PER_MPH) : 60 / kmh;
    return clock(perUnit * 60);
  }

  // ---- what it's doing ---------------------------------------------------------------------------

  private phase(): Phase {
    if (!this.ent('speed')) return 'missing';
    if (this.st('connection') === 'off') return 'released';
    if (!this.has('speed')) return 'offline';
    const moving = (this.kmh() ?? 0) > 0.05;
    const h = this.hold;
    const age = h ? Date.now() - h.at : Infinity;
    if (moving) {
      // Slowing to a stop after a pause or stop from here; otherwise it's walking (whoever started it).
      if (h && (h.cmd === 'pause' || h.cmd === 'stop') && age < 8000) return h.cmd === 'pause' ? 'paused' : 'stopped';
      return 'running';
    }
    if (h?.cmd === 'start' && age < 9000) return 'starting';
    if (h?.cmd === 'pause') return 'paused';
    if (h?.cmd === 'stop' || h?.cmd === 'reset') return 'stopped';
    const ts = this.st('status');
    if (ts && ['idle', 'pre_workout', 'post_workout'].includes(ts)) return 'stopped';
    // FTMS keeps a paused walk's time; a stopped one's is cleared (or kept for the summary: no way to tell).
    return (this.seconds('elapsed') ?? 0) > 0 ? 'paused' : 'stopped';
  }

  private reachable(): boolean {
    const p = this.phase();
    return p !== 'missing' && p !== 'released' && p !== 'offline';
  }

  /** Forget a command once what the treadmill reports has moved on from it. */
  private settleHold(): void {
    const h = this.hold;
    if (!h) return;
    const age = Date.now() - h.at;
    const moving = (this.kmh() ?? 0) > 0.05;
    if (h.cmd === 'start' && (moving || age > 9000)) this.hold = undefined;
    else if ((h.cmd === 'pause' || h.cmd === 'stop' || h.cmd === 'reset') && moving && age > 8000) this.hold = undefined;
  }

  private send(cmd: 'start' | 'pause' | 'stop' | 'reset'): void {
    const id = this.eid(cmd);
    if (!id) return;
    this.hold = { cmd, at: Date.now() };
    this.requestUpdate();
    void this.call('button', 'press', { entity_id: id });
  }

  // ---- header ------------------------------------------------------------------------------------

  protected hasPower(): boolean {
    return !!(this.eid('start') && (this.eid('pause') || this.eid('stop')));
  }

  protected isOn(): boolean {
    const p = this.phase();
    return p === 'running' || p === 'starting';
  }

  protected powerIcon(on: boolean): string {
    return on ? mdiPause : mdiPlay;
  }

  protected powerLabel(on: boolean): string {
    return on ? (this.eid('pause') ? t('Pause') : tx('action', 'Stop')) : this.phase() === 'paused' ? t('Resume') : t('Start');
  }

  protected togglePower(): void {
    if (!this.reachable()) return;
    if (this.isOn()) this.send(this.eid('pause') ? 'pause' : 'stop');
    else this.send('start');
  }

  protected statusText(): string {
    const p = this.phase();
    switch (p) {
      case 'missing':
        return t('Not found');
      case 'released':
        return t('Bluetooth released');
      case 'offline':
        return t('Out of reach');
      case 'starting':
        return t('Starting…');
      case 'running': {
        const k = this.kmh();
        return k !== undefined ? t('Walking · {speed} {unit}', { speed: this.fmt(this.toShown(k), 1), unit: this.speedUnit() }) : t('Walking');
      }
      case 'paused':
        return t('Paused');
      default:
        return (this.seconds('elapsed') ?? 0) > 0 ? t('Stopped') : t('Ready');
    }
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    switch (this.phase()) {
      case 'released':
        out.push({
          icon: mdiBluetoothOff,
          tone: 'info',
          text: t("Home Assistant has let go of the treadmill (its Connection switch is off), so an app or another device can connect to it. Turn Connection on to see and control it here."),
        });
        break;
      case 'offline':
        out.push({
          icon: ICON_WARN,
          tone: 'warn',
          text: t("Home Assistant can't reach the treadmill over Bluetooth: it's off or asleep, out of range of the adapter or proxy, or another app (FitShow, Zwift, Kinomap) has the connection; it takes one at a time. It reconnects once it's free."),
        });
        break;
    }
    const ts = this.st('status');
    if (ts === 'speed_too_low' || ts === 'speed_too_high') {
      out.push({
        icon: ICON_INFO,
        tone: 'info',
        text: ts === 'speed_too_low' ? t('The treadmill says the speed is too low for its programme.') : t('The treadmill says the speed is too high for its programme.'),
      });
    }
    return out;
  }

  // ---- readouts ----------------------------------------------------------------------------------

  private readouts(): Readout[] {
    const want = this._config?.readouts;
    if (Array.isArray(want) && want.length) return want.filter((r) => (READOUTS as readonly string[]).includes(r));
    // By default, what the treadmill reports, up to six. Heart rate only from a machine with a sensor (a strap
    // or grips), which reports more than zero; a walking pad without one sends none or zeros.
    const out: Readout[] = [];
    for (const r of READOUTS) {
      if (out.length >= 6) break;
      if (r === 'heart_rate' && !((this.num('heart_rate') ?? 0) > 0)) continue;
      if (r === 'incline' || r === 'power' || r === 'remaining' || r === 'speed_avg') continue;
      if (this.readoutAvailable(r)) out.push(r);
    }
    return out;
  }

  private readoutAvailable(r: Readout): boolean {
    switch (r) {
      case 'time':
        return !!this.ent('elapsed');
      case 'distance':
        return !!this.ent('distance');
      case 'energy':
        return !!this.ent('energy');
      case 'steps':
        return !!this.ent('steps');
      case 'heart_rate':
        return !!this.ent('heart_rate');
      case 'pace':
        return !!this.ent('speed');
      case 'speed_avg':
        return !!this.ent('speed_avg');
      case 'elevation':
        return !!this.ent('elev_up');
      case 'incline':
        return !!(this.ent('incline') || this.ent('ramp'));
      case 'met':
        return !!this.ent('met');
      case 'power':
        return !!(this.ent('power') || this.ent('force'));
      case 'remaining':
        return !!this.ent('remaining');
    }
  }

  protected stats(): StatItem[] {
    const out: StatItem[] = [];
    for (const r of this.readouts()) {
      const item = this.readout(r);
      if (item) out.push(item);
    }
    return out;
  }

  private readout(r: Readout): StatItem | undefined {
    switch (r) {
      case 'time': {
        if (!this.ent('elapsed')) return undefined;
        const s = this.seconds('elapsed');
        const left = this.seconds('remaining');
        return { key: r, label: t('Time'), icon: mdiTimerOutline, value: s !== undefined ? clock(s) : '—', sub: left ? t('{time} to go', { time: clock(left) }) : undefined, entity: this.eid('elapsed') };
      }
      case 'distance': {
        if (!this.ent('distance')) return undefined;
        const [v, u] = this.distText(this.meters('distance'));
        return { key: r, label: t('Distance'), icon: mdiMapMarkerDistance, value: v, unit: u, entity: this.eid('distance') };
      }
      case 'energy': {
        if (!this.ent('energy')) return undefined;
        const perH = this.num('energy_hour') ?? (this.num('energy_minute') !== undefined ? this.num('energy_minute')! * 60 : undefined);
        return {
          key: r,
          label: t('Burned'),
          icon: mdiFire,
          value: this.fmt(this.kcal(), 0),
          unit: 'kcal',
          sub: perH && this.phase() === 'running' ? `${this.fmt(perH, 0)} kcal/h` : undefined,
          entity: this.eid('energy'),
        };
      }
      case 'steps':
        if (!this.ent('steps')) return undefined;
        return { key: r, label: t('Steps'), icon: mdiFootPrint, value: this.fmt(this.num('steps'), 0), entity: this.eid('steps') };
      case 'heart_rate': {
        if (!this.ent('heart_rate')) return undefined;
        const bpm = this.num('heart_rate');
        return { key: r, label: t('Heart rate'), icon: mdiHeartPulse, value: bpm ? this.fmt(bpm, 0) : '—', unit: t('bpm'), entity: this.eid('heart_rate') };
      }
      case 'pace': {
        const avg = this.kmh('speed_avg');
        return {
          key: r,
          label: t('Pace'),
          icon: mdiRun,
          value: this.paceText(this.kmh()),
          unit: this.imperial() ? '/mi' : '/km',
          sub: avg ? t('avg {pace}', { pace: this.paceText(avg) }) : undefined,
          entity: this.eid('speed'),
        };
      }
      case 'speed_avg': {
        const a = this.kmh('speed_avg');
        if (!this.ent('speed_avg')) return undefined;
        return { key: r, label: t('Avg speed'), icon: mdiSpeedometer, value: a !== undefined ? this.fmt(this.toShown(a), 1) : '—', unit: this.speedUnit(), entity: this.eid('speed_avg') };
      }
      case 'elevation': {
        if (!this.ent('elev_up')) return undefined;
        const up = this.meters('elev_up');
        const down = this.meters('elev_down');
        const ft = this.imperial();
        const f = (m: number | undefined) => (m === undefined ? '—' : this.fmt(ft ? m / 0.3048 : m, 0));
        return {
          key: r,
          label: t('Climbed'),
          icon: mdiTrendingUp,
          value: f(up),
          unit: ft ? 'ft' : 'm',
          sub: down ? t('{distance} {unit} down', { distance: f(down), unit: ft ? 'ft' : 'm' }) : undefined,
          entity: this.eid('elev_up'),
        };
      }
      case 'incline': {
        const p = this.incline();
        if (p === undefined && !this.ent('incline') && !this.ent('ramp')) return undefined;
        return { key: r, label: t('Incline'), icon: mdiTrendingUp, value: this.fmt(p, 0), unit: '%', entity: this.eid('incline') ?? this.eid('ramp') };
      }
      case 'met':
        if (!this.ent('met')) return undefined;
        return { key: r, label: t('Effort'), icon: mdiWeightLifter, value: this.fmt(this.num('met'), 1), unit: 'MET', entity: this.eid('met') };
      case 'power': {
        const w = this.num('power');
        const n = this.num('force');
        if (!this.ent('power') && !this.ent('force')) return undefined;
        return w !== undefined || !this.ent('force')
          ? { key: r, label: t('Power'), icon: mdiLightningBolt, value: this.fmt(w, 0), unit: 'W', sub: n !== undefined ? t('{force} N on the belt', { force: this.fmt(n, 0) }) : undefined, entity: this.eid('power') }
          : { key: r, label: t('Force'), icon: mdiLightningBolt, value: this.fmt(n, 0), unit: 'N', entity: this.eid('force') };
      }
      case 'remaining': {
        if (!this.ent('remaining')) return undefined;
        const s = this.seconds('remaining');
        return { key: r, label: t('Remaining'), icon: mdiTimerOutline, value: s !== undefined ? clock(s) : '—', entity: this.eid('remaining') };
      }
    }
  }

  // ---- controls ----------------------------------------------------------------------------------

  /** A number entity's range and step (in its own unit), with the treadmill's defaults if it gives none. */
  private range(role: 'target_speed' | 'target_incline', min: number, max: number, step: number): { min: number; max: number; step: number } {
    const a = this.ent(role)?.attributes ?? {};
    const n = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
    return { min: n(a.min, min), max: n(a.max, max), step: n(a.step, step) || step };
  }

  /** The target speed, in the card's unit, as the slider shows it. */
  private speedSlider() {
    const r = this.range('target_speed', 1, 6.1, 0.1);
    const unit = (this.ent('target_speed')?.attributes.unit_of_measurement as string | undefined) ?? 'km/h';
    const toKmh = KMH[unit] ?? 1;
    const step = this.imperial() ? 0.1 : Math.max(0.1, r.step * toKmh);
    const snap = (v: number) => Math.round(v / step) * step;
    const min = Math.max(step, snap(this.toShown(r.min * toKmh) + step * 0.49));
    const max = snap(this.toShown(r.max * toKmh) + step * 0.01);
    const target = this.kmh('target_speed');
    return { min, max, step, value: target !== undefined ? snap(this.toShown(target)) : min, toKmh, unit, r };
  }

  private setSpeed(shown: number): void {
    const s = this.speedSlider();
    const kmh = this.fromShown(shown);
    // pyftms sends whole hundredths of a km/h and truncates: half a hundredth more keeps 3.2 from going out as 3.19.
    const native = Math.min(s.r.max, Math.max(s.r.min, kmh / s.toKmh + 0.005 / s.toKmh));
    this.setPending('target_speed', shown);
    void this.call('number', 'set_value', { entity_id: this.eid('target_speed'), value: Math.round(native * 1000) / 1000 });
  }

  private setIncline(pct: number): void {
    const r = this.range('target_incline', 0, MAX_INCLINE, 1);
    // The same truncation, in tenths of a percent.
    const v = Math.min(r.max, Math.max(r.min, pct + 0.05));
    this.setPending('target_incline', pct);
    void this.call('number', 'set_value', { entity_id: this.eid('target_incline'), value: Math.round(v * 100) / 100 });
  }

  protected renderControls() {
    const p = this.phase();
    const ok = this.reachable();
    const seg = p === 'running' || p === 'starting' ? 'run' : p === 'paused' ? 'pause' : 'stop';
    const opts: SegmentOption[] = [];
    if (this.eid('stop')) opts.push({ value: 'stop', label: tx('action', 'Stop'), icon: mdiStop });
    if (this.eid('pause')) opts.push({ value: 'pause', label: t('Pause'), icon: mdiPause, disabled: !(p === 'running' || p === 'starting') });
    if (this.eid('start')) opts.push({ value: 'run', label: p === 'paused' ? t('Resume') : t('Start'), icon: mdiPlay });
    const speed = this.ent('target_speed') ? this.speedSlider() : undefined;
    const actual = this.kmh();
    const inc = this.ent('target_incline') ? this.range('target_incline', 0, MAX_INCLINE, 1) : undefined;
    const incT = this.num('target_incline');
    const incNow = this.incline();
    const conn = this.ent('connection');
    const linked = conn?.state === 'on';
    return html`
      ${opts.length
        ? html`<aa-segmented
            .options=${opts}
            .value=${this.pending('transport', seg)}
            label=${t('Belt')}
            ?disabled=${!ok}
            @value-changed=${(e: CustomEvent) => {
              const v = e.detail.value as 'run' | 'pause' | 'stop';
              this.setPending('transport', v, 6000);
              this.send(v === 'run' ? 'start' : v);
            }}
          ></aa-segmented>`
        : nothing}
      ${speed
        ? html`<div class="row">
            <div class="row-head">
              <span>${actual !== undefined && p === 'running' ? t('Speed · now {speed}', { speed: this.fmt(this.toShown(actual), 1) }) : t('Speed')}</span>
              <span class="val">${this.fmt(this.pending('target_speed', speed.value), 1)} ${this.speedUnit()}</span>
            </div>
            <aa-slider
              novalue
              label=${t('Speed')}
              unit=${this.speedUnit()}
              ?disabled=${!ok}
              .min=${speed.min}
              .max=${speed.max}
              .step=${speed.step}
              .value=${this.pending('target_speed', speed.value)}
              .marker=${actual !== undefined && actual > 0.05 ? this.toShown(actual) : undefined}
              @value-changed=${(e: CustomEvent) => this.setSpeed(e.detail.value)}
            ></aa-slider>
          </div>`
        : nothing}
      ${inc
        ? html`<div class="row">
            <div class="row-head">
              <span>${incNow !== undefined && incT !== undefined && Math.abs(incNow - incT) >= 0.5 ? t('Incline · now {incline} %', { incline: this.fmt(incNow, 0) }) : t('Incline')}</span>
              <span class="val">${this.fmt(this.pending('target_incline', incT ?? incNow ?? 0), 0)} %</span>
            </div>
            <aa-slider
              novalue
              label=${t('Incline')}
              unit="%"
              ?disabled=${!ok}
              .min=${inc.min}
              .max=${inc.max}
              .step=${inc.step}
              .value=${this.pending('target_incline', incT ?? incNow ?? 0)}
              .marker=${incNow}
              @value-changed=${(e: CustomEvent) => this.setIncline(e.detail.value)}
            ></aa-slider>
          </div>`
        : nothing}
      ${conn || this.eid('reset')
        ? html`<div class="chips">
            ${conn
              ? html`<button
                  class="chip ${linked ? 'on' : ''}"
                  title=${linked ? t('Let go of the treadmill, so an app can connect') : t('Connect Home Assistant to the treadmill')}
                  @click=${() => {
                    this.setPending('connection', !linked);
                    void this.call('switch', linked ? 'turn_off' : 'turn_on', { entity_id: this.eid('connection') });
                  }}
                >
                  ${icon(linked ? mdiBluetooth : mdiBluetoothOff)} ${t('Connection')}
                  <span class="state">${this.pending('connection', linked) ? t('On') : t('Off')}</span>
                </button>`
              : nothing}
            ${this.eid('reset')
              ? html`<button class="chip" ?disabled=${!ok || p === 'running'} title=${t("Reset the walk's time, distance and counters")} @click=${() => this.send('reset')}>
                  ${icon(mdiRestart)} ${t('Reset')}
                </button>`
              : nothing}
          </div>`
        : nothing}
    `;
  }

  // ---- stage ---------------------------------------------------------------------------------------

  /** What the console shows: its scan through the readings while walking; the time, blinking, while paused. */
  private console(): Pick<WalkView, 'digits' | 'item' | 'blink'> {
    const p = this.phase();
    if (!this.reachable()) return { blink: false };
    const items = DISPLAY_ITEMS.filter((i) => this.consoleValue(i) !== undefined);
    if (p === 'paused') return { digits: this.consoleValue('time') ?? '0:00', item: 'time', blink: true };
    if (p !== 'running' || !items.length) return { digits: this.consoleValue('speed') ?? '0.0', item: 'speed', blink: false };
    const item = items[this.scan % items.length];
    return { digits: this.consoleValue(item), item, blink: false };
  }

  /** A reading as the console's four digits show it. */
  private consoleValue(i: DisplayItem): string | undefined {
    switch (i) {
      case 'speed': {
        const k = this.kmh();
        return k === undefined ? undefined : this.toShown(k).toFixed(1);
      }
      case 'time': {
        const s = this.seconds('elapsed');
        if (s === undefined) return undefined;
        // mm:ss up to an hour, then h:mm
        return s < 3600 ? clock(s).padStart(5, ' ') : `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}`;
      }
      case 'distance': {
        const m = this.meters('distance');
        if (m === undefined) return undefined;
        const v = this.imperial() ? m / 1609.344 : m / 1000;
        return v < 10 ? v.toFixed(2) : v.toFixed(1);
      }
      case 'calories': {
        const k = this.kcal();
        return k === undefined ? undefined : String(Math.min(9999, Math.round(k)));
      }
      case 'steps': {
        const n = this.num('steps');
        return n === undefined ? undefined : String(Math.min(9999, Math.round(n)));
      }
    }
  }

  private view(): WalkView {
    return { ...this.console(), link: this.reachable(), dark: this.dark, tilt: this.tilt ?? this.tiltTarget() };
  }

  protected renderStage() {
    return renderWalkingPad(this.view(), this.uid, glAvailable());
  }

  protected renderOverlay() {
    if (!this.ent('speed')) return nothing;
    const p = this.phase();
    const k = this.kmh();
    const s = this.seconds('elapsed');
    const [dv, du] = this.distText(this.meters('distance'));
    const dist = this.ent('distance') ? `${dv} ${du}` : '';
    const kcal = this.kcal();
    const inc = this.incline();
    let big: unknown;
    let cls = '';
    let cap = '';
    let cap2: string | undefined;
    switch (p) {
      case 'running':
      case 'starting':
        big = html`${p === 'starting' && !k ? '0.0' : this.fmt(this.toShown(k ?? 0), 1)}<span class="u">${this.speedUnit()}</span>`;
        cap = p === 'starting' ? t('Starting') : inc !== undefined && inc >= 0.5 ? t('Walking · {incline} % incline', { incline: this.fmt(inc, 0) }) : t('Walking');
        cap2 = [s !== undefined ? clock(s) : '', dist].filter(Boolean).join(' · ') || undefined;
        break;
      case 'paused':
        big = s !== undefined ? clock(s) : t('Paused');
        cap = t('Paused');
        cap2 = [dist, kcal !== undefined ? `${this.fmt(kcal, 0)} kcal` : ''].filter(Boolean).join(' · ') || undefined;
        break;
      case 'stopped':
        if ((s ?? 0) > 0) {
          big = clock(s!);
          cap = t('Walk ended');
          cap2 = [dist, kcal !== undefined ? `${this.fmt(kcal, 0)} kcal` : ''].filter(Boolean).join(' · ') || undefined;
        } else {
          big = t('Ready');
          cap = inc !== undefined && inc >= 0.5 ? t('{incline} % incline', { incline: this.fmt(inc, 0) }) : t('Stopped');
        }
        break;
      case 'released':
        big = t('Released');
        cls = 'dim';
        cap = t('Connection off');
        break;
      default:
        big = t('Offline');
        cls = 'dim';
        cap = t('Out of reach');
    }
    return html`<div class="hero left">
      <div class="big ${cls}">${big}</div>
      <div class="cap">${cap}</div>
      ${cap2 ? html`<div class="cap2">${cap2}</div>` : nothing}
    </div>`;
  }

  /** The deck's tilt for the incline the treadmill reports (none when it can't be reached: it's as it was left). */
  private tiltTarget(): number {
    return tiltFor(this.incline() ?? 0);
  }

  /** How fast the belt runs on screen (mm/s): the reported speed, nothing when the pad isn't reachable. */
  private beltTarget(): number {
    if (!this.reachable()) return 0;
    return ((this.kmh() ?? 0) * 1000) / 3.6;
  }

  protected wantsAnimation(): boolean {
    const tilting = this.tilt !== undefined && Math.abs(this.tilt - this.tiltTarget()) > 1e-4;
    return this.beltV > 0.5 || this.beltTarget() > 0.5 || tilting || this.phase() === 'running';
  }

  protected onFrame(dt: number, now: number): void {
    // The belt eases to the reported speed (the motor ramps about 0.5 km/h a second; reports come once a second).
    this.beltV = approach(this.beltV, this.beltTarget(), 420, dt);
    if (this.beltV < 0.5 && this.beltTarget() === 0) this.beltV = 0;
    this.beltPos += this.beltV * dt;
    // The deck follows the reported incline at about the lift's pace.
    const want = this.tiltTarget();
    this.tilt = approach(this.tilt ?? want, want, 0.03, dt);
    if (this.tilt !== this.tiltDrawn) {
      const settled = Math.abs(this.tilt - want) < 1e-6;
      if (settled || now - this.lastDraft > 70) {
        this.lastDraft = now;
        this.paint(settled ? 'final' : 'draft');
      }
    }
    this.stage?.belt(this.beltPos, this.beltV, this.tilt);
    // The console scans its readings every 4 s while walking.
    if (this.phase() === 'running' && now - this.scanAt > 4000) {
      this.scanAt = now;
      this.scan++;
      this.bump();
    }
  }

  private paint(q: Quality): void {
    const tilt = this.tilt ?? this.tiltTarget();
    if (!this.stage) return;
    this.stage.paint({ tilt, dark: this.dark }, q);
    this.tiltDrawn = tilt;
    placeFaces(this.renderRoot, tilt);
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    this.settleHold();
    // Without animation (or before the first frame), draw the deck where the incline is.
    if (!this.animationsEnabled || this.tilt === undefined) this.tilt = this.tiltTarget();
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    if (!this.stage) {
      this.stage = new WalkStage(this.renderRoot);
      this.unRestore = onRestore(() => {
        this.stage?.reset();
        this.paint('final');
        this.stage?.belt(this.beltPos, 0, this.tilt ?? this.tiltTarget());
      });
      const cv = this.renderRoot.querySelector('canvas.vw-obj');
      if (cv && typeof ResizeObserver !== 'undefined') {
        this.ro = new ResizeObserver(() => {
          this.paint('final');
          this.stage?.belt(this.beltPos, this.beltV, this.tilt ?? this.tiltTarget());
        });
        this.ro.observe(cv);
      }
    }
    const moving = this.tilt !== undefined && Math.abs(this.tilt - this.tiltTarget()) > 1e-6 && this.animationsEnabled;
    if (!moving) this.paint('final');
    this.stage.belt(this.beltPos, this.beltV, this.tilt ?? this.tiltTarget());
  }
}
