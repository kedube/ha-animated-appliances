import { css, html, nothing } from 'lit';
import type { PropertyValues } from 'lit';
import {
  mdiArmFlexOutline,
  mdiBatteryAlertVariantOutline,
  mdiBone,
  mdiHumanMaleHeightVariant,
  mdiPercentOutline,
  mdiShoePrint,
  mdiTarget,
  mdiWaterPercent,
} from '@mdi/js';
import { ApplianceCard, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { deviceCandidates, findDevices, type Candidate, type RoleSpecs } from '../../shared/discovery';
import type { HassEntity, HomeAssistant } from '../../ha-types';
import { isAvailable } from '../../ha-types';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { rowDate, statistics, startOfDay, type StatRow } from '../../shared/stats';
import { stubFor } from '../../shared/stub';
import {
  COLS,
  Frame,
  ROWS,
  drawScreen,
  pathFor,
  scaleDigits,
  type Pictogram,
  type Screen,
  type WeatherSlot,
  type WeightUnit,
} from './lcd';
import { VB, applyLcd, dotPixels, renderScale, type ScaleFinish } from './render';
import { withingsFixture } from './fixture';
import { msg, t } from '../../i18n';

type Role =
  | 'fat_ratio'
  | 'fat_mass'
  | 'fat_free_mass'
  | 'muscle_mass'
  | 'bone_mass'
  | 'hydration'
  | 'height'
  | 'steps'
  | 'step_goal'
  | 'weight_goal'
  | 'battery'
  | 'weight';

/** The screens a Body+ can show after the weight, in the scale's default order (User Guide v4.1 p.6–7). */
export type ScreenId = 'fat' | 'water' | 'bone' | 'muscle' | 'bmi' | 'weather' | 'trend' | 'steps';
const DEFAULT_SCREENS: ScreenId[] = ['fat', 'water', 'bone', 'muscle', 'weather', 'trend', 'steps'];

export interface WithingsConfig extends BaseConfig {
  /** Glass colour. */
  finish?: ScaleFinish;
  /** The scale's three-letter user name; derived from the account or HA user when omitted. */
  shortname?: string;
  /** A weather entity for the Weather screen. */
  weather?: string;
  /** Screens after the weight, in order (as set under "Customize screens" in the Withings app). */
  screens?: ScreenId[];
}

/*
 * Timing of one weigh-in on the display (seconds from stepping on).
 *  - The backlight comes up as soon as the load is felt.
 *  - The number "will fluctuate slightly as you move around the scale before
 *    settling… Once it decides on that number, it'll flash. The whole process
 *    only takes a second or two." (DC Rainmaker, Withings Body review).
 *  - The shortname appears once the user is recognised (User Guide p.30).
 *  - Each further screen holds about 2½ s: TechRadar has the screens cycle
 *    "after a couple of seconds"; Withings doesn't publish the dwell time.
 *  - The display then "fades … off" (DC Rainmaker).
 */
const T = { on: 0.35, settle: 1.55, blink: 1.8, blinkLen: 0.22, weight: 4.6, screen: 2.6, off: 0.9 };
/** LCD response: a pixel takes ~80 ms to turn on and ~150 ms to clear (STN). */
const TAU_ON = 0.035;
const TAU_OFF = 0.06;
/** Low-battery icon blink, from Withings' support animation (520 ms on / 480 ms off). */
const BATT_BLINK = [0.52, 0.48];

const NBSP = String.fromCharCode(0xa0);
const MASS: Record<string, number> = { kg: 1, g: 0.001, lb: 0.45359237, oz: 0.028349523, st: 6.35029318 };
const LENGTH: Record<string, number> = { m: 1, cm: 0.01, mm: 0.001, in: 0.0254, ft: 0.3048 };

const PICTO: Record<string, Pictogram> = {
  sunny: 'clear',
  'clear-night': 'clear',
  partlycloudy: 'partly',
  cloudy: 'cloudy',
  fog: 'cloudy',
  windy: 'cloudy',
  'windy-variant': 'cloudy',
  exceptional: 'cloudy',
  rainy: 'rain',
  pouring: 'rain',
  hail: 'rain',
  lightning: 'thunder',
  'lightning-rainy': 'thunder',
  snowy: 'snow',
  'snowy-rainy': 'snow',
};
const SEVERITY: Record<Pictogram, number> = { clear: 1, partly: 1.1, cloudy: 1.2, rain: 1.6, snow: 1.7, thunder: 2 };

interface WeighIn {
  t: number;
  v: number;
  /** Time known to the minute (otherwise only the hour, from statistics). */
  precise: boolean;
}

/** When a weigh-in was: today, yesterday or this week at a time, or further back a date. */
type When =
  | { kind: 'today'; time: string }
  | { kind: 'yesterday'; time: string }
  | { kind: 'weekday'; day: string; time: string }
  | { kind: 'date'; date: string };

interface Sequence {
  t0: number;
  seed: number;
  unit: WeightUnit;
  weight?: number;
  name?: string;
  lowBattery: boolean;
  /** Started by a tap rather than a new weigh-in. */
  replay: boolean;
  screens: Array<Screen | 'weather'>;
  total: number;
}

interface Forecast {
  id: string;
  at: number;
  kind: string;
  list: Array<Record<string, any>>;
}

const WITHINGS = ['withings'];
const ACCOUNT_SENSOR = (keys: string[], pattern: RegExp) => ({
  domains: ['sensor'],
  platforms: WITHINGS,
  keys,
  patterns: [pattern],
});

function hash(n: number): number {
  const s = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return s - Math.floor(s);
}
const easeOut = (x: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
const easeInOut = (x: number) => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

export class WithingsBodyPlusCard extends ApplianceCard<Role, WithingsConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    css`
      :host {
        --aa-accent: #3f63d6;
      }
      .hero.weigh {
        max-width: 31%;
      }
      /* the scale's left edge is at 32.6 % of the stage: a translation, longer than the English, wraps before it */
      .hero.weigh:not(:lang(en)) {
        max-width: calc(32% - 20px);
      }
    `,
  ];

  protected readonly primaryRole = 'weight' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Withings Body+');
  protected readonly roleSpecs: RoleSpecs<Role> = {
    // Keyed measurement sensors first, so the weight role can't take one of them.
    fat_ratio: { ...ACCOUNT_SENSOR(['fat_ratio'], /fat_ratio$/), units: ['%'] },
    fat_mass: ACCOUNT_SENSOR(['fat_mass'], /(^|_)fat_mass$/),
    fat_free_mass: ACCOUNT_SENSOR(['fat_free_mass'], /fat_free_mass$/),
    muscle_mass: ACCOUNT_SENSOR(['muscle_mass'], /(^|_)muscle_mass$/),
    bone_mass: ACCOUNT_SENSOR(['bone_mass'], /bone_mass$/),
    hydration: ACCOUNT_SENSOR(['hydration'], /hydration$/),
    height: ACCOUNT_SENSOR(['height'], /(^|_)height$/),
    steps: ACCOUNT_SENSOR(['activity_steps_today'], /steps_today$/),
    step_goal: ACCOUNT_SENSOR(['step_goal'], /step_goal$/),
    weight_goal: ACCOUNT_SENSOR(['weight_goal'], /weight_goal$/),
    // On the "Body+" device: an enum of low / medium / high.
    battery: { domains: ['sensor'], platforms: WITHINGS, keys: ['battery'], patterns: [/battery$/] },
    // The weight sensor has no translation key; it is the weight-class sensor named "Weight".
    weight: {
      domains: ['sensor'],
      platforms: WITHINGS,
      deviceClasses: ['weight'],
      patterns: [/(^|_)weight$/],
      names: [/\bweight$/i],
      units: Object.keys(MASS),
      filter: (c) => !c.reg?.translation_key,
    },
  };

  /** Weigh-ins recovered from long-term statistics (oldest first). */
  private levels?: WeighIn[];
  private statsAt = 0;
  private statsSig = '';
  private stepsYesterday?: number;
  /** Weigh-ins this card saw arrive, newest last. */
  private session: WeighIn[] = [];
  private prevSnap?: Map<string, HassEntity | undefined>;
  private startTimer?: ReturnType<typeof setTimeout>;
  private forecast?: Forecast;

  private seq?: Sequence;
  private readonly target = new Frame();
  private readonly level = new Float32Array(COLS * ROWS);
  private backlight = 0;
  private paths: [string, string, string, string] = ['', '', '', ''];
  private grid = 0;
  private settling = false;
  private screenKey = '';

  static getConfigElement() {
    return document.createElement('withings-body-plus-card-editor');
  }

  static getStubConfig(hass: HomeAssistant) {
    return stubFor(hass, WITHINGS, (d) => d.model === 'body+' || /\bbody\+/.test(d.name));
  }

  getCardSize(): number {
    return 8;
  }

  protected demoFixture() {
    return withingsFixture();
  }

  protected hasPower(): boolean {
    return false;
  }

  /** The display is the only thing that lights up. */
  protected isOn(): boolean {
    return !!this.seq;
  }

  // ---- discovery ------------------------------------------------------------------------

  protected defaultDevice(h: HomeAssistant): string | undefined {
    const scale = findDevices(h, WITHINGS, (d) => d.model === 'body+')[0];
    if (scale) return scale;
    const weight = Object.values(h.entities ?? {}).find(
      (e) => e.platform === 'withings' && e.entity_id.startsWith('sensor.') && /_weight$/.test(e.entity_id) && !e.translation_key,
    );
    return weight?.device_id;
  }

  /**
   * Measurements live on the per-user account device; the battery on the
   * "Body+" device, which hangs off the account through via_device. Whichever
   * one the card is bound to, add the other.
   */
  protected extraCandidates(h: HomeAssistant): Candidate[] {
    const dev = this.deviceId ? h.devices?.[this.deviceId] : undefined;
    if (!dev) return [];
    if (dev.via_device_id && h.devices?.[dev.via_device_id]) return deviceCandidates(h, dev.via_device_id);
    const scale = this.scaleFor(h, dev.id);
    return scale ? deviceCandidates(h, scale) : [];
  }

  private scaleFor(h: HomeAssistant, accountId: string): string | undefined {
    const withings = findDevices(h, WITHINGS, () => true);
    const linked = withings.filter((id) => h.devices?.[id]?.via_device_id === accountId);
    const isScale = (id: string) => /^body/i.test(h.devices?.[id]?.model ?? '');
    // A shared scale is linked to the first account that saw it, so fall back to any Body+.
    return linked.find(isScale) ?? withings.find((id) => (h.devices?.[id]?.model ?? '').toLowerCase() === 'body+');
  }

  /** The account device: whatever device the weight sensor belongs to. */
  private accountDevice(): string | undefined {
    const id = this.eid('weight');
    return id ? this.h?.entities?.[id]?.device_id : undefined;
  }

  private weatherId(): string | undefined {
    return this._config?.weather || this._config?.entities?.weather || undefined;
  }

  // ---- values -------------------------------------------------------------------------------

  private unitOf(role: Role): string | undefined {
    return this.ent(role)?.attributes.unit_of_measurement;
  }

  /** Display unit for weights: whatever the weight sensor is set to show. */
  private massUnit(): string {
    const u = this.unitOf('weight');
    return u && MASS[u] ? u : 'kg';
  }

  /** The scale only knows kg, lb and st; any other HA mass unit is shown in kg. */
  private lcdUnit(): WeightUnit {
    const u = this.massUnit();
    return u === 'lb' || u === 'st' ? u : 'kg';
  }

  /** A value in the weight sensor's unit, in the display's unit. */
  private toLcd(v: number, unit: WeightUnit = this.lcdUnit()): number {
    return (v * MASS[this.massUnit()]) / MASS[unit];
  }

  private weight(): number | undefined {
    return this.num('weight');
  }

  /** A mass from any role, converted to the weight sensor's unit. */
  private mass(role: Role): number | undefined {
    const v = this.num(role);
    const from = MASS[this.unitOf(role) ?? 'kg'];
    const to = MASS[this.massUnit()];
    return v === undefined || !from || !to ? undefined : (v * from) / to;
  }

  private fatPct(): number | undefined {
    const r = this.num('fat_ratio');
    if (r !== undefined) return r;
    const f = this.mass('fat_mass');
    const w = this.weight();
    return f !== undefined && w ? (f / w) * 100 : undefined;
  }

  /** Water % = hydration (kg of water) / weight. */
  private waterPct(): number | undefined {
    const hy = this.mass('hydration');
    const w = this.weight();
    return hy !== undefined && w ? (hy / w) * 100 : undefined;
  }

  /** BMI = weight (kg) / height (m)². */
  private bmi(): number | undefined {
    const w = this.weight();
    const hgt = this.num('height');
    const m = LENGTH[this.unitOf('height') ?? 'm'];
    if (w === undefined || hgt === undefined || !m) return undefined;
    const meters = hgt * m;
    return meters > 0.5 ? (w * MASS[this.massUnit()]) / (meters * meters) : undefined;
  }

  private stepGoal(): number {
    return this.num('step_goal') ?? 10000;
  }

  private batteryLow(): boolean {
    return this.st('battery') === 'low';
  }

  /**
   * The Withings shortname: the first letter of the given name and the first
   * two of the family name (support article 4405554743313), e.g. "Tom".
   */
  private shortname(): string | undefined {
    const cfg = this._config?.shortname?.trim();
    if (cfg) return cfg.slice(0, 3);
    const acct = this.accountDevice();
    const d = acct ? this.h?.devices?.[acct] : undefined;
    const title = (d?.name_by_user || d?.name || '').trim();
    const source = title && !/^withings\b/i.test(title) ? title : this.h?.user?.name;
    if (!source) return undefined;
    const words = source
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .replace(/[^A-Za-z ]+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!words.length) return undefined;
    const raw = words.length > 1 ? words[0][0] + words[words.length - 1].slice(0, 2) : words[0].slice(0, 3);
    return raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
  }

  // ---- weigh-in history -------------------------------------------------------------------

  /**
   * HA keeps no weigh-in time. Hourly long-term statistics of the weight sensor
   * (mean/min/max) are flat between weigh-ins; each new flat level is a
   * weigh-in, dated to the hour where min ≠ max (or where the level starts).
   */
  private static levelsFrom(rows: StatRow[]): WeighIn[] {
    const out: WeighIn[] = [];
    let cur: number | undefined;
    let changeAt: number | undefined;
    for (const r of rows) {
      const mean = typeof r.mean === 'number' ? r.mean : undefined;
      if (mean === undefined) continue;
      const lo = typeof r.min === 'number' ? r.min : mean;
      const hi = typeof r.max === 'number' ? r.max : mean;
      if (hi - lo > 1e-3) {
        changeAt ??= r.start;
        continue;
      }
      if (cur === undefined || Math.abs(mean - cur) > 1e-3) {
        out.push({ t: changeAt ?? r.start, v: mean, precise: false });
        cur = mean;
      }
      changeAt = undefined;
    }
    return out;
  }

  private history(): WeighIn[] {
    const out = [...(this.levels ?? [])];
    const eps = 0.004;
    for (const s of this.session) {
      const last = out[out.length - 1];
      if (!last || (s.t > last.t && (Math.abs(s.v - last.v) > eps || s.t - last.t > 3_600_000))) out.push(s);
    }
    const w = this.weight();
    const e = this.ent('weight');
    if (w !== undefined && e) {
      const changed = Date.parse(e.last_changed);
      const last = out[out.length - 1];
      if (!last || Math.abs(last.v - w) > eps) {
        out.push({ t: Number.isFinite(changed) ? changed : Date.now(), v: w, precise: true });
      } else if (!last.precise && Number.isFinite(changed) && changed >= last.t && changed < last.t + 3_600_000) {
        // last_changed falls in the hour the statistics put the weigh-in in: it is the weigh-in.
        out[out.length - 1] = { ...last, t: changed, precise: true };
      }
    }
    return out;
  }

  private latest(): { at?: WeighIn; prev?: WeighIn } {
    const h = this.history();
    return { at: h[h.length - 1], prev: h[h.length - 2] };
  }

  private when(w: WeighIn): When {
    const lang = this.h?.locale?.language || undefined;
    const d = new Date(w.t);
    const d0 = new Date(w.t);
    d0.setHours(0, 0, 0, 0);
    const days = Math.round((startOfDay(0).getTime() - d0.getTime()) / 86_400_000);
    let time: string;
    try {
      // Only the hour is known when the time comes from hourly statistics.
      time = w.precise
        ? d.toLocaleTimeString(lang, { hour: 'numeric', minute: '2-digit' })
        : `~${d.toLocaleTimeString(lang, { hour: 'numeric' })}`;
    } catch {
      time = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
    }
    time = time.replace(/\s/g, NBSP);
    if (days <= 0) return { kind: 'today', time };
    if (days === 1) return { kind: 'yesterday', time };
    try {
      if (days < 7) return { kind: 'weekday', day: d.toLocaleDateString(lang, { weekday: 'long' }), time };
      return { kind: 'date', date: d.toLocaleDateString(lang, { day: 'numeric', month: 'short', year: days > 300 ? 'numeric' : undefined }) };
    } catch {
      return { kind: 'date', date: d.toDateString() };
    }
  }

  /** "Today, 7:30 AM", "Monday, 7:30 AM" or "Mar 3". */
  private whenText(w: WeighIn): string {
    const x = this.when(w);
    if (x.kind === 'today') return t('Today, {time}', { time: x.time });
    if (x.kind === 'yesterday') return t('Yesterday, {time}', { time: x.time });
    return x.kind === 'weekday' ? t('{day}, {time}', { day: x.day, time: x.time }) : x.date;
  }

  /** "Weighed today, 7:30 AM"; "Updated …" when the time may only be Home Assistant's last restart. */
  private weighedText(w: WeighIn, verified: boolean): string {
    const x = this.when(w);
    if (verified) {
      if (x.kind === 'today') return t('Weighed today, {time}', { time: x.time });
      if (x.kind === 'yesterday') return t('Weighed yesterday, {time}', { time: x.time });
      return x.kind === 'weekday' ? t('Weighed {day}, {time}', { day: x.day, time: x.time }) : t('Weighed {date}', { date: x.date });
    }
    if (x.kind === 'today') return t('Updated today, {time}', { time: x.time });
    if (x.kind === 'yesterday') return t('Updated yesterday, {time}', { time: x.time });
    return x.kind === 'weekday' ? t('Updated {day}, {time}', { day: x.day, time: x.time }) : t('Updated {date}', { date: x.date });
  }

  private signed(n: number, digits = 1): string {
    const s = this.fmt(Math.abs(n), digits);
    return n > 0 ? `+${s}` : n < 0 ? `−${s}` : s;
  }

  // ---- statistics, forecast ------------------------------------------------------------------

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    this.detectWeighIn();
    void this.maybeFetchStats();
  }

  private async maybeFetchStats(): Promise<void> {
    const h = this.h;
    const id = this.eid('weight');
    if (!h || !id || !h.states[id]) return;
    const unit = this.massUnit();
    const steps = this.eid('steps');
    const sig = `${id}|${unit}|${steps}`;
    if (sig === this.statsSig && Date.now() - this.statsAt < 30 * 60_000) return;
    this.statsSig = sig;
    this.statsAt = Date.now();
    try {
      const start = new Date(Date.now() - 60 * 86_400_000);
      const rows = await statistics(h, [id], start, 'hour', ['mean', 'min', 'max'], 30 * 60_000, { mass: unit });
      if (sig !== this.statsSig) return; // a newer request (another device, unit or span) owns the card now
      this.levels = WithingsBodyPlusCard.levelsFrom(rows[id] ?? []);
      if (steps) {
        // The scale's Steps screen shows yesterday's total; HA's sensor only has today's.
        // From a day early: Home Assistant's yesterday can start before the browser's.
        const daily = await statistics(h, [steps], startOfDay(2), 'day', ['change'], 30 * 60_000);
        if (sig !== this.statsSig) return; // a newer request (another device, unit or span) owns the card now
        const y = startOfDay(1).toDateString();
        const row = (daily[steps] ?? []).find((r) => rowDate(r.start, h.config.time_zone).toDateString() === y);
        this.stepsYesterday = typeof row?.change === 'number' ? row.change : undefined;
      }
      // requestUpdate() alone is filtered out by the base card's shouldUpdate.
      this.bump();
    } catch (err) {
      console.debug('[animated-appliances] withings statistics unavailable', err);
    }
  }

  private async fetchForecast(): Promise<void> {
    const h = this.h;
    const id = this.weatherId();
    if (!h || !id || !h.states[id]) return;
    if (this.forecast?.id === id && Date.now() - this.forecast.at < 30 * 60_000) return;
    for (const kind of ['hourly', 'twice_daily', 'daily']) {
      try {
        const r = await h.callWS<any>({
          type: 'call_service',
          domain: 'weather',
          service: 'get_forecasts',
          service_data: { type: kind },
          target: { entity_id: id },
          return_response: true,
        });
        const list = r?.response?.[id]?.forecast;
        if (Array.isArray(list) && list.length) {
          this.forecast = { id, at: Date.now(), kind, list };
          return;
        }
      } catch {
        /* this entity doesn't offer that forecast type; try the next */
      }
    }
    this.forecast = { id, at: Date.now(), kind: 'none', list: [] };
  }

  /**
   * Morning (6–12 h) and afternoon (12–21 h) as the Weather screen shows them,
   * for tomorrow after 19:00 (support article 219025037).
   */
  private weatherSlots(): [WeatherSlot, WeatherSlot] | undefined {
    const id = this.weatherId();
    const e = id ? this.h?.states[id] : undefined;
    if (!e || !isAvailable(e)) return undefined;
    const now = new Date();
    const day = startOfDay(now.getHours() >= 19 ? -1 : 0);
    const dayEnd = day.getTime() + 86_400_000;
    const fc = this.forecast?.id === id ? this.forecast : undefined;
    const pick = (conds: string[]): Pictogram => {
      const score = new Map<Pictogram, number>();
      for (const c of conds) {
        const p = PICTO[c] ?? 'cloudy';
        score.set(p, (score.get(p) ?? 0) + SEVERITY[p]);
      }
      return [...score.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'cloudy';
    };
    const num = (x: unknown) => (Number.isFinite(Number(x)) && x !== null && x !== '' ? Number(x) : undefined);
    const nowSlot = (): WeatherSlot => ({ icon: PICTO[e.state] ?? 'cloudy', temp: num(e.attributes.temperature) });
    if (fc?.kind === 'hourly') {
      const win = (h0: number, h1: number): WeatherSlot | undefined => {
        const rows = fc.list.filter((r) => {
          const t = new Date(r.datetime);
          return t.getTime() >= day.getTime() && t.getTime() < dayEnd && t.getHours() >= h0 && t.getHours() < h1;
        });
        if (!rows.length) return undefined;
        const temps = rows.map((r) => num(r.temperature)).filter((x): x is number => x !== undefined);
        return { icon: pick(rows.map((r) => r.condition)), temp: temps.length ? temps.reduce((a, b) => a + b, 0) / temps.length : undefined };
      };
      const am = win(6, 12) ?? nowSlot();
      const pm = win(12, 21) ?? am;
      return [am, pm];
    }
    if (fc && fc.list.length) {
      const row = fc.list.find((r) => {
        const t = new Date(r.datetime).getTime();
        return t >= day.getTime() && t < dayEnd && r.is_daytime !== false;
      }) ?? fc.list[0];
      // One condition for the day; the morning sits between its low and high, the afternoon near the high.
      const hi = num(row.temperature);
      const lo = num(row.templow);
      const icon = PICTO[row.condition] ?? 'cloudy';
      if (hi !== undefined && lo !== undefined) return [{ icon, temp: lo + (hi - lo) * 0.45 }, { icon, temp: lo + (hi - lo) * 0.9 }];
      return [{ icon, temp: hi }, { icon, temp: hi }];
    }
    return undefined;
  }

  // ---- weigh-in detection ------------------------------------------------------------------------

  /**
   * A new weigh-in is a measurement sensor moving from one real value to
   * another (the integration only updates on new data; last_reported is not
   * used since it ticks on every 10-minute poll). Restarts (unavailable →
   * value), display-unit changes and stale updates (a tab waking up hours
   * later) don't count.
   */
  private detectWeighIn(): void {
    const h = this.h;
    if (!h) return;
    const roles: Role[] = ['weight', 'fat_ratio', 'fat_mass', 'muscle_mass', 'bone_mass', 'hydration'];
    const snap = new Map<string, HassEntity | undefined>();
    for (const r of roles) {
      const id = this.eid(r);
      if (id) snap.set(id, h.states[id]);
    }
    const prev = this.prevSnap;
    this.prevSnap = snap;
    if (!prev) return;
    let fresh = false;
    for (const [id, e] of snap) {
      const p = prev.get(id);
      if (!e || !p || e === p || !isAvailable(e) || !isAvailable(p) || e.state === p.state) continue;
      if (e.attributes.unit_of_measurement !== p.attributes.unit_of_measurement) continue;
      const changed = Date.parse(e.last_changed);
      if (Number.isFinite(changed) && Math.abs(Date.now() - changed) > 30 * 60_000) continue;
      fresh = true;
    }
    if (!fresh) return;
    const w = this.weight();
    if (w !== undefined) this.session = [...this.session.slice(-7), { t: Date.now(), v: w, precise: true }];
    // All of a weigh-in's sensors update together; give them a moment to land.
    clearTimeout(this.startTimer);
    this.startTimer = setTimeout(() => this.play(false), 900);
  }

  // ---- the display -----------------------------------------------------------------------------

  private screenList(): ScreenId[] {
    const cfg = this._config?.screens;
    return Array.isArray(cfg) ? cfg.filter((s): s is ScreenId => typeof s === 'string') : DEFAULT_SCREENS;
  }

  /** Build the screens with the data as it is now; screens without data are skipped, as on the scale. */
  private buildScreens(unit: WeightUnit): Array<Screen | 'weather'> {
    const out: Array<Screen | 'weather'> = [];
    // Body composition in kg or lb (stones users see pounds, as for the trend).
    const mu: WeightUnit = unit === 'st' ? 'lb' : unit;
    const one = (n: number) => (Math.round(n * 10) / 10).toFixed(1);
    const comp = (role: Role) => {
      const v = this.mass(role);
      return v === undefined ? undefined : this.toLcd(v, mu);
    };
    for (const id of this.screenList()) {
      switch (id) {
        case 'fat': {
          const v = this.fatPct();
          if (v !== undefined) out.push({ kind: 'value', label: 'fat (%)', value: one(v) });
          break;
        }
        case 'water': {
          const v = this.waterPct();
          if (v !== undefined) out.push({ kind: 'value', label: 'water (%)', value: one(v) });
          break;
        }
        case 'bone': {
          const v = comp('bone_mass');
          if (v !== undefined) out.push({ kind: 'value', label: `bone (${mu})`, value: one(v) });
          break;
        }
        case 'muscle': {
          const v = comp('muscle_mass');
          if (v !== undefined) out.push({ kind: 'value', label: `muscle (${mu})`, value: one(v) });
          break;
        }
        case 'bmi': {
          const v = this.bmi();
          if (v !== undefined) out.push({ kind: 'value', label: 'BMI', value: one(v) });
          break;
        }
        case 'weather': {
          const wid = this.weatherId();
          if (wid && isAvailable(this.h?.states[wid])) out.push('weather');
          break;
        }
        case 'trend': {
          const pts = this.history().slice(-8);
          if (pts.length >= 2) {
            const step = unit === 'kg' ? 0.1 : 0.2;
            const toU = (v: number) => (unit === 'st' ? this.toLcd(v, 'lb') : this.toLcd(v, unit));
            const d = Math.round((toU(pts[pts.length - 1].v) - toU(pts[pts.length - 2].v)) / step) * step;
            const delta = Math.abs(d) < 1e-6 ? '0.0' : `${d > 0 ? '+' : '-'}${Math.abs(d).toFixed(1)}`;
            out.push({ kind: 'trend', unit, points: pts.map((p) => toU(p.v)), delta });
          }
          break;
        }
        case 'steps': {
          const steps = this.stepsYesterday ?? this.num('steps');
          if (steps !== undefined) out.push({ kind: 'steps', steps, goal: this.stepGoal() });
          break;
        }
      }
    }
    return out;
  }

  /** Play a weigh-in on the display: a real one, or a replay when the scale is tapped. */
  private play(replay: boolean): void {
    clearTimeout(this.startTimer);
    if (!this.animationsEnabled || !this.h) return;
    const unit = this.lcdUnit();
    const screens = this.buildScreens(unit);
    if (screens.includes('weather')) void this.fetchForecast();
    this.grid = this.gridFor();
    this.level.fill(0);
    this.screenKey = '';
    const w = this.weight();
    this.seq = {
      t0: performance.now(),
      seed: Math.floor(Math.random() * 1e6),
      unit,
      weight: w === undefined ? undefined : this.toLcd(w, unit),
      name: this.shortname(),
      lowBattery: this.batteryLow(),
      replay,
      screens,
      total: T.weight + screens.length * T.screen + T.off,
    };
    this.bump();
  }

  protected handleStageTap(): boolean {
    const tap = this._config?.stage_tap;
    if (tap === 'more-info' || tap === 'none' || !this.animationsEnabled) return false;
    this.play(true);
    return true;
  }

  /** What the weight digits read t seconds after stepping on: wandering, then settled. */
  private settleDigits(s: Sequence, t: number): string | undefined {
    const w = s.weight;
    if (w === undefined) return undefined;
    if (t >= T.settle) return scaleDigits(w, s.unit);
    // The display refreshes ~8 times a second while the load cells settle.
    const k = Math.floor(t / 0.125);
    const tk = k * 0.125;
    const a0 = s.unit === 'kg' ? 0.8 : s.unit === 'lb' ? 1.8 : 0.13;
    const approach = -a0 * Math.exp(-tk / 0.2);
    const wander = (hash(s.seed + k) * 2 - 1) * a0 * 0.6 * Math.exp(-tk / 0.42);
    return scaleDigits(Math.max(0, w + approach + wander), s.unit);
  }

  private screenAt(s: Sequence, t: number): Screen | undefined {
    if (t < T.weight) {
      const blinkOff = t >= T.blink && t < T.blink + T.blinkLen;
      let battery: 'low' | 'low-off' | undefined;
      if (s.lowBattery) battery = t % (BATT_BLINK[0] + BATT_BLINK[1]) < BATT_BLINK[0] ? 'low-off' : 'low';
      return {
        kind: 'weight',
        unit: s.unit,
        digits: blinkOff ? '' : this.settleDigits(s, t) ?? '--.-',
        name: t >= T.blink + T.blinkLen ? s.name : undefined,
        battery,
      };
    }
    if (!s.screens.length) return this.screenAt(s, T.weight - 0.01);
    const i = Math.min(s.screens.length - 1, Math.floor((t - T.weight) / T.screen));
    const scr = s.screens[i];
    if (scr !== 'weather') return scr;
    const slots = this.weatherSlots();
    return slots ? { kind: 'weather', slots } : { kind: 'weather', slots: [{ icon: 'cloudy' }, { icon: 'cloudy' }] };
  }

  private backlightAt(s: Sequence, t: number): number {
    if (t < T.on) return easeOut(t / T.on);
    const offAt = s.total - T.off;
    return t > offAt ? 1 - easeInOut((t - offAt) / T.off) : 1;
  }

  /** The weight screen as a still picture (animations off / reduced motion). */
  private stillScreen(): Screen | undefined {
    const w = this.weight();
    if (w === undefined) return undefined;
    const unit = this.lcdUnit();
    return { kind: 'weight', unit, digits: scaleDigits(this.toLcd(w, unit), unit), name: this.shortname(), battery: this.batteryLow() ? 'low' : undefined };
  }

  private gridFor(): number {
    const px = dotPixels(this.renderRoot);
    return Math.max(0, Math.min(1, (px - 2.2) / 2));
  }

  private renderPaths(): void {
    const steps: Array<[number, number]> = [
      // Each band is drawn at about its middle brightness; below 6 % a dot reads as off.
      [0.06, 0.32],
      [0.32, 0.58],
      [0.58, 0.86],
      [0.86, 1],
    ];
    this.paths = steps.map(([lo, hi]) => pathFor(this.level, lo, hi)) as [string, string, string, string];
  }

  private paint(): void {
    applyLcd(this.renderRoot, { backlight: this.backlight, paths: this.paths, grid: this.grid });
  }

  /** Move every pixel toward its target with the LCD's response time. */
  private stepPixels(dt: number): boolean {
    const kOn = 1 - Math.exp(-dt / TAU_ON);
    const kOff = 1 - Math.exp(-dt / TAU_OFF);
    const tgt = this.target.d;
    const lv = this.level;
    let moved = false;
    for (let i = 0; i < lv.length; i++) {
      const g = tgt[i];
      const v = lv[i];
      if (v === g) continue;
      let n = v + (g - v) * (g > v ? kOn : kOff);
      if (Math.abs(g - n) < 0.03) n = g;
      lv[i] = n;
      moved = true;
    }
    return moved;
  }

  protected wantsAnimation(): boolean {
    return !!this.seq || this.settling;
  }

  protected onFrame(dt: number, now: number): void {
    const s = this.seq;
    const bl = this.backlight;
    if (s) {
      const t = (now - s.t0) / 1000;
      if (t >= s.total) {
        this.seq = undefined;
        this.backlight = 0;
        this.settling = false;
        this.paint();
        this.bump();
        return;
      }
      const scr = this.screenAt(s, t);
      const key = scr ? JSON.stringify(scr) : '';
      if (key !== this.screenKey) {
        this.screenKey = key;
        if (scr) drawScreen(this.target, scr);
        else this.target.clear();
      }
      this.backlight = this.backlightAt(s, t);
    }
    const moved = this.stepPixels(dt);
    this.settling = moved;
    if (moved) this.renderPaths();
    if (moved || this.backlight !== bl) this.paint();
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    if (!this.animationsEnabled) {
      // A still picture: the weight screen, lit.
      this.seq = undefined;
      const scr = this.stillScreen();
      if (scr) drawScreen(this.target, scr);
      else this.target.clear();
      this.level.set(this.target.d);
      this.backlight = scr ? 1 : 0;
      this.renderPaths();
    }
    this.grid = this.gridFor();
    this.paint();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.startTimer);
  }

  // ---- header, readouts ---------------------------------------------------------------------------

  protected statusText(): string {
    const e = this.ent('weight');
    if (!e) return t('Not found');
    if (e.state === 'unavailable') return t('Withings unavailable');
    if (e.state === 'unknown') return t('No recent weigh-in');
    if (this.seq) return this.seq.replay ? t('Replaying the last weigh-in') : t('New weigh-in');
    const { at } = this.latest();
    // Without statistics or a weigh-in seen live, last_changed may just be HA's last restart.
    const verified = !!this.levels?.length || this.session.length > 0;
    const parts = [at ? this.weighedText(at, verified) : t('Waiting for a weigh-in')];
    if (this.batteryLow()) parts.push(t('battery low'));
    return parts.join(' · ');
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    if (this.batteryLow()) out.push({ icon: mdiBatteryAlertVariantOutline, text: t('The scale’s batteries are low. Replace the four AAA cells soon.') });
    if (this.st('weight') === 'unknown') out.push({ tone: 'info', text: t('No weigh-in in the last 14 days, so Withings reports no weight.') });
    return out;
  }

  protected stats(): StatItem[] {
    const mu = this.massUnit();
    const items: StatItem[] = [];
    const w = this.weight();
    const fat = this.fatPct();
    if (fat !== undefined) {
      const fm = this.mass('fat_mass');
      items.push({ key: 'fat', icon: mdiPercentOutline, label: t('Body fat'), value: this.fmt(fat, 1), unit: '%', sub: fm !== undefined ? t('{mass} {unit} fat mass', { mass: this.fmt(fm, 1), unit: mu }) : undefined, entity: this.eid('fat_ratio') ?? this.eid('fat_mass') });
    }
    const muscle = this.mass('muscle_mass');
    if (muscle !== undefined) {
      items.push({ key: 'muscle', icon: mdiArmFlexOutline, label: t('Muscle'), value: this.fmt(muscle, 1), unit: mu, sub: w ? t('{pct} % of weight', { pct: this.fmt((muscle / w) * 100, 0) }) : undefined, entity: this.eid('muscle_mass') });
    }
    const water = this.waterPct();
    if (water !== undefined) {
      items.push({ key: 'water', icon: mdiWaterPercent, label: t('Water'), value: this.fmt(water, 1), unit: '%', sub: `${this.fmt(this.mass('hydration'), 1)} ${mu}`, entity: this.eid('hydration') });
    }
    const bone = this.mass('bone_mass');
    if (bone !== undefined) items.push({ key: 'bone', icon: mdiBone, label: t('Bone'), value: this.fmt(bone, 1), unit: mu, entity: this.eid('bone_mass') });
    const bmi = this.bmi();
    if (bmi !== undefined) {
      const hm = (this.num('height') ?? 0) * (LENGTH[this.unitOf('height') ?? 'm'] ?? 1);
      items.push({ key: 'bmi', icon: mdiHumanMaleHeightVariant, label: t('BMI'), value: this.fmt(bmi, 1), sub: t('Height {height} m', { height: this.fmt(hm, 2) }), entity: this.eid('height') });
    }
    const goal = this.mass('weight_goal');
    if (goal !== undefined && items.length < 6) {
      const left = w !== undefined ? w - goal : undefined;
      items.push({
        key: 'goal',
        icon: mdiTarget,
        label: t('Goal'),
        value: this.fmt(goal, 1),
        unit: mu,
        sub:
          left === undefined
            ? undefined
            : Math.abs(left) < 0.05
              ? t('Reached')
              : left > 0
                ? t('{mass} {unit} to lose', { mass: this.fmt(Math.abs(left), 1), unit: mu })
                : t('{mass} {unit} to gain', { mass: this.fmt(Math.abs(left), 1), unit: mu }),
        entity: this.eid('weight_goal'),
      });
    }
    const steps = this.num('steps');
    if (steps !== undefined && items.length < 6) {
      items.push({ key: 'steps', icon: mdiShoePrint, label: t('Steps today'), value: this.fmt(steps, 0), sub: t('Goal {steps}', { steps: this.fmt(this.stepGoal(), 0) }), entity: this.eid('steps') });
    }
    return items;
  }

  // ---- stage ----------------------------------------------------------------------------------------

  protected renderStage() {
    const finish: ScaleFinish = this._config?.finish === 'white' ? 'white' : 'black';
    return renderScale({ finish, dark: this.dark }, this.uid);
  }

  protected renderOverlay() {
    const e = this.ent('weight');
    if (!e) return nothing;
    const w = this.weight();
    const { at, prev } = this.latest();
    const delta = w !== undefined && prev ? w - prev.v : undefined;
    return html`<div class="hero left weigh">
      <div class="big">${w !== undefined ? html`${this.fmt(w, 1)}<span class="u">${this.massUnit()}</span>` : '—'}</div>
      ${at && w !== undefined ? html`<div class="cap">${this.whenText(at)}</div>` : nothing}
      ${delta !== undefined
        ? html`<div class="cap2">${Math.abs(delta) < 0.05 ? t('Same as last time') : t('{delta} {unit} since last', { delta: this.signed(delta), unit: this.massUnit() })}</div>`
        : nothing}
    </div>`;
  }
}
