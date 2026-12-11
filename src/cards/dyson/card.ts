import { css, html, nothing } from 'lit';
import type { PropertyValues } from 'lit';
import { ApplianceCard, ICON_WARN, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import type { RoleSpecs } from '../../shared/discovery';
import type { HomeAssistant } from '../../ha-types';
import { aqiCategory, owmCategory, pollutantLabel, usAqi } from '../../shared/aqi';
import { barChart, chartStyles, type Bar } from '../../shared/chart';
import { statistics } from '../../shared/stats';
import type { ParticleField } from '../../shared/particles';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { icon, type SegmentOption } from '../../shared/controls';
import { stubFor } from '../../shared/stub';
import { Smooth } from '../../shared/anim';
import {
  mdiAirFilter,
  mdiArrowLeft,
  mdiAutorenew,
  mdiFan,
  mdiMoleculeCo2,
  mdiRotate3dVariant,
  mdiSleep,
  mdiThermometer,
  mdiTimerOutline,
  mdiWaterPercent,
  mdiWeatherNight,
  mdiWeatherWindy,
} from '../../shared/icons';
import { CX, R, SHROUD, VB, airSlots, applyPose, renderDyson, type DysonFinish, type DysonView } from './render';
import { dysonFixture } from './fixture';
import { language, locale, msg, t, tn } from '../../i18n';

type Role =
  | 'fan'
  | 'pm25'
  | 'pm10'
  | 'voc'
  | 'no2'
  | 'co2'
  | 'hcho'
  | 'temperature'
  | 'humidity'
  | 'aqi_category'
  | 'hepa'
  | 'carbon'
  | 'night_mode'
  | 'monitoring'
  | 'oscillation'
  | 'sleep_timer'
  | 'filter_replace'
  | 'aqi'
  | 'dominant_pollutant'
  | 'outdoor_aqi'
  | 'outdoor_pollutant';

/** Dyson's own air-quality bands (PM2.5 µg/m³) and colours. */
const BANDS: Array<[number, string, string]> = [
  [35, msg('Good'), '#3fc06b'],
  [53, msg('Fair'), '#f4c430'],
  [70, msg('Poor'), '#f08a24'],
  [150, msg('Very poor'), '#e5484d'],
  [250, msg('Extremely poor'), '#b6337a'],
  [Infinity, msg('Severe'), '#7a1f3d'],
];
const CATEGORY_COLORS: Record<string, string> = {
  good: '#3fc06b',
  fair: '#f4c430',
  poor: '#f08a24',
  'very poor': '#e5484d',
  'extremely poor': '#b6337a',
  severe: '#7a1f3d',
};
const SLEEP_STEPS = [0, 30, 60, 120, 240, 480];
const NEVER = () => false;
/** Integrations that report outdoor air quality. */
const OUTDOOR_PLATFORMS = [
  'airnow', 'waqi', 'airvisual', 'google_air_quality', 'openweathermap', 'purpleair', 'iqair', 'open_meteo', 'accuweather',
  'ambee', 'airly', 'gios', 'luftdaten', 'sensor_community', 'nam',
];
const OUTDOOR_WORDS = /outdoor|outside|airnow|waqi|airvisual|iqair|google|purpleair|openweathermap|open_meteo/;

/** An outdoor reading on the purifier itself: hass-dyson's "Outdoor AQI", Dyson's feed for the purifier's location. */
const isOwnOutdoor = (oid: string, translationKey?: string) => translationKey === 'outdoor_aqi' || /(^|_)(outdoor|outside)_aqi$/.test(oid);
/** Anything the purifier reports about outdoors, which never stands in for its indoor readings. */
const OUTDOOR_ID = /outdoor|outside/;

/**
 * The best outdoor air-quality index sensor: the purifier's own outdoor reading first (hass-dyson
 * fetches the one the Dyson app shows), else an AQI (by device class or name) from an outdoor
 * air-quality integration or named as outdoors.
 */
function findOutdoorAqi(h: HomeAssistant, ownDevice?: string): string | undefined {
  let best: string | undefined;
  let bestScore = 0;
  for (const [id, st] of Object.entries(h.states)) {
    if (!id.startsWith('sensor.')) continue;
    const reg = h.entities?.[id];
    const oid = id.slice(7);
    let s: number;
    if (ownDevice && reg?.device_id === ownDevice) {
      if (!isOwnOutdoor(oid, reg.translation_key)) continue;
      s = 7;
    } else {
      const isAqi = st.attributes.device_class === 'aqi' || /(^|_)(us_)?aqi($|_)|air_quality_index/.test(oid);
      if (!isAqi || /category|level|pollutant/.test(oid)) continue;
      const platform = reg?.platform ?? '';
      const outdoor = OUTDOOR_PLATFORMS.includes(platform) || OUTDOOR_WORDS.test(`${oid} ${String(st.attributes.friendly_name ?? '').toLowerCase()}`);
      if (!outdoor) continue;
      s = 1;
      if (OUTDOOR_PLATFORMS.includes(platform)) s += 2;
      if (st.attributes.device_class === 'aqi') s += 2;
      if (/(^|_)us_aqi|universal/.test(oid)) s -= 1; // prefer the local (US) index over Google's universal one
    }
    if (reg?.hidden) s -= 2;
    if (s > bestScore) {
      best = id;
      bestScore = s;
    }
  }
  return best;
}

/** An air-quality index for a tile. */
interface Reading {
  value: number;
  category: string;
  pollutant?: string;
  tone?: 'warn' | 'error';
}

/** On the EPA's 0–500 scale: amber from "Unhealthy for sensitive groups", red from "Unhealthy". */
const valueTone = (v: number): 'warn' | 'error' | undefined => (v > 150 ? 'error' : v > 100 ? 'warn' : undefined);

/** How worrying an air-quality category name is ("Poor", "Unhealthy for sensitive groups", "Very poor"…). */
function categoryTone(name: string): 'warn' | 'error' | undefined {
  const n = name.toLowerCase();
  if (/very poor|extremely|severe|hazard|very unhealthy|^unhealthy$/.test(n)) return 'error';
  if (/poor|sensitive|unhealthy/.test(n)) return 'warn';
  return undefined;
}

/** A pollutant state worth showing: not empty, unknown or hass-dyson's "None" (index 0). */
function pollutantText(raw: unknown): string | undefined {
  if (Array.isArray(raw)) return pollutantText(raw.join(', '));
  if (typeof raw !== 'string') return undefined;
  const s = raw.trim();
  if (!s || ['unknown', 'unavailable', 'none'].includes(s.toLowerCase())) return undefined;
  return pollutantLabel(s);
}

export interface DysonConfig extends BaseConfig {
  /** Colour of the tower: white/silver (default), iron/blue or black/nickel. */
  finish?: DysonFinish;
  /** Hours of particulate history in the chart (0 hides it). */
  history_hours?: number;
}

export class DysonPureCoolCard extends ApplianceCard<Role, DysonConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    chartStyles,
    css`
      :host {
        --aa-accent: #8e6cf0;
      }
      .aq-dot {
        display: inline-block;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        margin-right: 8px;
        vertical-align: middle;
        box-shadow: 0 0 0 4px color-mix(in srgb, currentColor 18%, transparent);
      }
      .filters {
        display: grid;
        gap: 8px;
      }
      .filter {
        display: grid;
        grid-template-columns: 96px 1fr 42px;
        align-items: center;
        gap: 10px;
        font-size: 0.8rem;
        color: var(--aa-fg2);
      }
      .filter .bar {
        height: 6px;
        border-radius: 3px;
        background: var(--aa-surface-strong);
        overflow: hidden;
      }
      .filter .bar > i {
        display: block;
        height: 100%;
        border-radius: 3px;
        background: var(--aa-ok);
      }
      .filter .bar > i.low {
        background: var(--aa-warn);
      }
      .history {
        cursor: pointer;
      }
      .filter b {
        color: var(--aa-fg);
        font-weight: 600;
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
    `,
  ];

  protected readonly primaryRole = 'fan' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Dyson Pure Cool');
  protected readonly roleSpecs: RoleSpecs<Role> = {
    fan: { domains: ['fan'], keys: ['dyson_fan'], anyOfDomain: true },
    pm25: { domains: ['sensor'], keys: ['pm25'], deviceClasses: ['pm25'], patterns: [/pm2_?5$/] },
    pm10: { domains: ['sensor'], keys: ['pm10'], deviceClasses: ['pm10'], patterns: [/pm10$/] },
    voc: { domains: ['sensor'], keys: ['voc'], deviceClasses: ['volatile_organic_compounds', 'volatile_organic_compounds_parts'], patterns: [/_voc$/] },
    no2: { domains: ['sensor'], keys: ['no2'], deviceClasses: ['nitrogen_dioxide'], patterns: [/_no2$/] },
    co2: { domains: ['sensor'], keys: ['co2'], deviceClasses: ['carbon_dioxide'] },
    hcho: { domains: ['sensor'], keys: ['hcho'], patterns: [/_hcho$|formaldehyde/] },
    temperature: { domains: ['sensor'], keys: ['temperature'], deviceClasses: ['temperature'] },
    humidity: { domains: ['sensor'], keys: ['humidity'], deviceClasses: ['humidity'] },
    aqi_category: { domains: ['sensor'], keys: ['aqi_category'], patterns: [/air_quality_category$/] },
    hepa: { domains: ['sensor'], keys: ['hepa_filter_life'], patterns: [/hepa_filter_life$/] },
    carbon: { domains: ['sensor'], keys: ['carbon_filter_life'], patterns: [/carbon_filter_life$/] },
    night_mode: { domains: ['switch'], keys: ['night_mode'], patterns: [/night_mode$/] },
    monitoring: { domains: ['switch'], keys: ['continuous_monitoring'], patterns: [/continuous_monitoring$/] },
    oscillation: { domains: ['select'], keys: ['oscillation_mode'], patterns: [/_oscillation$/] },
    sleep_timer: { domains: ['number'], keys: ['sleep_timer'], patterns: [/sleep_timer$/] },
    filter_replace: { domains: ['binary_sensor'], keys: ['filter_replacement'], patterns: [/filter_replacement$/] },
    // The purifier's own index, if its integration has one; otherwise the card works out the US AQI from PM2.5 and PM10.
    // hass-dyson's "Outdoor AQI" sits on the same device and is an AQI too, so outdoor readings are kept out.
    aqi: {
      domains: ['sensor'],
      keys: ['aqi', 'air_quality_index'],
      deviceClasses: ['aqi'],
      patterns: [/(^|_)aqi$|air_quality_index$/],
      filter: (c) => !OUTDOOR_ID.test(c.objectId) && c.reg?.translation_key !== 'outdoor_aqi',
    },
    // Which pollutant sets the purifier's own index (hass-dyson: "PM2.5", "VOC", "PM2.5, PM10"…).
    dominant_pollutant: {
      domains: ['sensor'],
      keys: ['dominant_pollutant'],
      patterns: [/dominant_?pollutants?$/],
      filter: (c) => !OUTDOOR_ID.test(c.objectId),
    },
    // Outdoors: the purifier's own outdoor reading, or another integration (AirNow, WAQI, AirVisual, Google Air
    // Quality…): found in afterResolve.
    outdoor_aqi: { domains: ['sensor'], filter: NEVER },
    outdoor_pollutant: { domains: ['sensor'], filter: NEVER },
  };

  private pose = new Smooth(0, 2.5);
  /** Hourly PM2.5 from the recorder's long-term statistics, for the chart: each hour's start (ms) and mean. */
  private hist?: { at: number; key: string; points: Array<{ at: number; value: number }> };
  private phase = 0;
  private lcdTimer?: ReturnType<typeof setInterval>;

  static getConfigElement() {
    return document.createElement('dyson-pure-cool-card-editor');
  }

  static getStubConfig(hass: any) {
    return stubFor(hass, ['hass_dyson', 'dyson_local', 'dyson'], (d) => d.manufacturer.includes('dyson'));
  }

  protected demoFixture() {
    return dysonFixture();
  }

  connectedCallback(): void {
    super.connectedCallback();
    // The real LCD rotates through its readings; mirror that.
    this.lcdTimer = setInterval(() => this._visible && this.bump(), 6000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.lcdTimer);
  }

  // ---- state ---------------------------------------------------------------

  private on(): boolean {
    return this.pending('power', this.isOn());
  }

  private auto(): boolean {
    const p = this.pending('preset', this.attr<string>('fan', 'preset_mode'));
    return p === 'auto' || (p == null && this.attr<boolean>('fan', 'auto_mode') === true);
  }

  private speed(): number {
    const pct = this.pending('pct', this.num('fan', 'percentage') ?? 0);
    return Math.max(1, Math.min(10, Math.round(pct / 10)));
  }

  private oscillating(): boolean {
    return !!this.pending('osc', this.attr<boolean>('fan', 'oscillating'));
  }

  private span(): number {
    const opt = this.pending('oscMode', this.st('oscillation'));
    const m = opt?.match(/(\d+)/);
    if (m) return Number(m[1]);
    const s = this.num('fan', 'oscillation_span');
    if (s) return s;
    const lo = this.num('fan', 'angle_low');
    const hi = this.num('fan', 'angle_high');
    return lo !== undefined && hi !== undefined ? Math.abs(hi - lo) : 90;
  }

  private back(): boolean {
    return this.pending('dir', this.attr<string>('fan', 'direction')) === 'reverse';
  }

  private night(): boolean {
    return this.pending('night', this.st('night_mode')) === 'on' || this.attr<boolean>('fan', 'night_mode') === true;
  }

  /**
   * Outdoor air quality, unless set in `entities:`: the purifier's own outdoor reading or another
   * integration's; then that integration's dominant-pollutant sensor.
   */
  protected afterResolve(h: HomeAssistant): void {
    if (!this.roles.outdoor_aqi) {
      const id = findOutdoorAqi(h, this.deviceId);
      if (id) this.roles.outdoor_aqi = id;
    }
    const aqiId = this.roles.outdoor_aqi;
    if (aqiId && !this.roles.outdoor_pollutant) {
      const dev = h.entities?.[aqiId]?.device_id;
      // On the purifier itself the dominant-pollutant sensor is about the indoor air, so it isn't borrowed.
      const sib = dev && dev !== this.deviceId
        ? Object.values(h.entities ?? {}).find(
            (r) => r.device_id === dev && r.entity_id.startsWith('sensor.') && /dominant_?pollutant|main_?pollutant|dominentpol/.test(r.entity_id) && h.states[r.entity_id],
          )
        : undefined;
      if (sib) this.roles.outdoor_pollutant = sib.entity_id;
    }
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    void this.fetchHistory();
  }

  private historyHours(): number {
    const n = Number(this._config?.history_hours ?? 24);
    return Number.isFinite(n) ? Math.max(0, Math.min(72, Math.round(n))) : 24;
  }

  /** Hourly mean PM2.5 over the last hours (long-term statistics, refreshed every 10 minutes). */
  private async fetchHistory(): Promise<void> {
    const h = this.h;
    const id = this.eid('pm25');
    const hours = this.historyHours();
    if (!h || !id || !hours) return;
    const key = `${id}|${hours}`;
    if (this.hist && this.hist.key === key && Date.now() - this.hist.at < 10 * 60 * 1000) return;
    this.hist = { at: Date.now(), key, points: this.hist?.key === key ? this.hist.points : [] };
    try {
      // Hourly statistics start on the hour in UTC, which isn't the local hour in half-hour zones.
      const end = new Date(Math.floor(Date.now() / 3_600_000) * 3_600_000);
      const start = new Date(end.getTime() - hours * 3_600_000);
      const rows = (await statistics(h, [id], start, 'hour', ['mean']))[id] ?? [];
      const mean = new Map(rows.map((r) => [new Date(r.start).getTime(), r.mean]));
      const points: Array<{ at: number; value: number }> = [];
      for (let i = 0; i < hours; i++) {
        const at = start.getTime() + i * 3_600_000;
        const v = mean.get(at);
        if (typeof v === 'number') points.push({ at, value: v });
      }
      this.hist = { at: Date.now(), key, points };
      this.requestUpdate();
    } catch (err) {
      console.debug('[animated-appliances] statistics unavailable', err);
    }
  }

  private pm25(): number | undefined {
    return this.num('pm25');
  }

  /**
   * Indoor index: the purifier's own sensor, with its own category and dominant pollutant (hass-dyson
   * counts VOC, NO₂ and HCHO too), else the US AQI worked out from PM2.5 and PM10.
   */
  private indoorAqi(): Reading | undefined {
    const own = this.num('aqi');
    if (own === undefined) {
      const calc = usAqi(this.pm25(), this.num('pm10'));
      return calc && { ...calc, tone: valueTone(calc.value) };
    }
    const cat = this.attr<string>('aqi', 'category');
    const named = typeof cat === 'string' && cat.trim() !== '';
    return {
      value: own,
      category: named ? cat : aqiCategory(own),
      pollutant: pollutantText(this.st('dominant_pollutant')) ?? pollutantText(this.attr('aqi', 'dominant_pollutants')),
      tone: named ? categoryTone(cat) : valueTone(own),
    };
  }

  private outdoorAqi(): Reading | undefined {
    const v = this.num('outdoor_aqi');
    if (v === undefined) return undefined;
    const id = this.eid('outdoor_aqi');
    // hass-dyson passes on the feed's own category ("Good", "Poor"…); its scale isn't documented, so the name decides.
    // A name the cards have words for is shown in the user's language; any other as the feed writes it.
    const name = this.attr<string>('outdoor_aqi', 'aqi_name');
    if (typeof name === 'string' && name.trim()) {
      return { value: v, category: t(name), pollutant: pollutantText(this.st('outdoor_pollutant')), tone: categoryTone(name) };
    }
    const owm = !!id && this.h?.entities?.[id]?.platform === 'openweathermap';
    return {
      value: v,
      category: owm ? owmCategory(v) : aqiCategory(v),
      pollutant: pollutantText(this.st('outdoor_pollutant')),
      tone: owm ? (v >= 4 ? 'warn' : undefined) : valueTone(v),
    };
  }

  private band(): { label: string; color: string; level: number } {
    const cat = this.st('aqi_category');
    const pm = this.pm25();
    if (cat && CATEGORY_COLORS[cat.toLowerCase()]) {
      const idx = Object.keys(CATEGORY_COLORS).indexOf(cat.toLowerCase());
      // one of Dyson's bands: in English as the integration writes it ("Very Poor"), in another language the band's name
      const label = language() === 'en' ? cat : t(BANDS[idx][1]);
      return { label, color: CATEGORY_COLORS[cat.toLowerCase()], level: (idx + 1) / 6 };
    }
    if (pm === undefined) return { label: '—', color: '#8a9099', level: 0 };
    const i = BANDS.findIndex(([max]) => pm <= max);
    return { label: t(BANDS[i][1]), color: BANDS[i][2], level: (i + 1) / BANDS.length };
  }

  private lcdScreens(): Array<{ value: string; unit: string; label: string }> {
    const out: Array<{ value: string; unit: string; label: string }> = [];
    const add = (role: Role, label: string, digits = 0) => {
      const n = this.num(role);
      if (n !== undefined) out.push({ value: this.fmt(n, digits), unit: this.attr<string>(role, 'unit_of_measurement') ?? '', label });
    };
    add('pm25', 'PM 2.5');
    add('pm10', 'PM 10');
    add('voc', 'VOC', 2);
    add('no2', 'NO2');
    add('temperature', 'TEMP');
    add('humidity', 'HUMIDITY');
    return out;
  }

  // ---- header / stats / alerts --------------------------------------------------

  protected statusText(): string {
    const e = this.ent('fan');
    if (!e || e.state === 'unavailable') return t('Offline');
    if (!this.on()) return this.st('monitoring') === 'on' ? t('Off · monitoring air') : t('Off');
    const speed = this.speed();
    const parts = [this.auto() ? t('Auto · speed {speed}', { speed }) : t('Speed {speed}', { speed })];
    if (this.oscillating()) parts.push(t('oscillating {angle}°', { angle: this.span() }));
    if (this.back()) parts.push(t('diffused'));
    if (this.night()) parts.push(t('night'));
    return parts.join(' · ');
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    if (this.isTrue('filter_replace')) out.push({ icon: mdiAirFilter, text: t('Filter life is low. Order a replacement filter soon.') });
    const faults = Object.values(this.h?.entities ?? {}).filter(
      (r) => r.device_id === this.deviceId && /_fault_/.test(r.entity_id) && this.h?.states[r.entity_id]?.state === 'on',
    );
    for (const f of faults) {
      const name = this.h?.states[f.entity_id]?.attributes.friendly_name;
      out.push({ icon: ICON_WARN, text: name != null ? t('{name} reported', { name: String(name) }) : t('Fault reported'), tone: 'error' });
    }
    return out;
  }

  protected stats(): StatItem[] {
    const items: StatItem[] = [];
    const add = (role: Role, label: string, ic: string, digits = 0) => {
      const e = this.ent(role);
      if (!e) return;
      items.push({ key: role, icon: ic, label, value: this.fmt(this.num(role), digits), unit: e.attributes.unit_of_measurement, entity: e.entity_id });
    };
    const inside = this.indoorAqi();
    if (inside) {
      items.push({
        key: 'aqi',
        icon: mdiAirFilter,
        label: t('AQI'),
        value: this.fmt(inside.value),
        sub: [inside.category, inside.pollutant].filter(Boolean).join(' · '),
        tone: inside.tone,
        entity: this.eid('aqi') ?? this.eid('pm25'),
      });
    }
    const outside = this.outdoorAqi();
    if (outside) {
      items.push({
        key: 'outdoor',
        icon: mdiWeatherWindy,
        label: t('Outdoor AQI'),
        value: this.fmt(outside.value),
        sub: [outside.category, outside.pollutant].filter(Boolean).join(' · '),
        tone: outside.tone,
        entity: this.eid('outdoor_aqi'),
      });
    }
    add('pm25', 'PM2.5', mdiWeatherWindy);
    add('pm10', 'PM10', mdiWeatherWindy);
    add('voc', 'VOC', mdiMoleculeCo2, 2);
    add('no2', 'NO₂', mdiMoleculeCo2);
    add('co2', 'CO₂', mdiMoleculeCo2);
    add('hcho', 'HCHO', mdiMoleculeCo2, 3);
    add('temperature', t('Temp'), mdiThermometer, 1);
    add('humidity', t('Humidity'), mdiWaterPercent);
    return items;
  }

  // ---- stage ----------------------------------------------------------------------

  private view(): DysonView {
    const screens = this.lcdScreens();
    const scr = screens.length ? screens[Math.floor(Date.now() / 6000) % screens.length] : { value: '--', unit: '', label: '' };
    const b = this.band();
    return {
      on: this.on(),
      auto: this.auto(),
      speed: this.speed(),
      night: this.night(),
      lcdValue: scr.value,
      lcdUnit: scr.unit,
      lcdLabel: scr.label,
      aqColor: b.color,
      aqLevel: Math.max(0.12, b.level),
      dark: this.dark,
      finish: this._config?.finish ?? 'white_silver',
    };
  }

  protected renderStage() {
    return renderDyson(this.view(), this.uid);
  }

  protected renderOverlay() {
    const b = this.band();
    const pm = this.pm25();
    return html`<div class="hero left">
      <div class="big" style="font-size:clamp(1.5rem, 7cqi, 2.3rem)">
        <span class="aq-dot" style="background:${b.color};color:${b.color}"></span>${b.label}
      </div>
      <div class="cap">${t('Indoor air quality')}</div>
      ${pm !== undefined ? html`<div class="cap2">PM2.5 · ${this.fmt(pm)} µg/m³</div>` : nothing}
    </div>`;
  }

  protected wantsAnimation(): boolean {
    return this.on() || Math.abs(this.pose.value) > 0.5;
  }

  protected onFrame(dt: number): void {
    const on = this.on();
    const span = Math.min(350, this.span());
    if (on && this.oscillating()) {
      // Constant-ish sweep speed (~11°/s at the centre of the sweep).
      const omega = 11 / Math.max(12, span / 2);
      this.phase += omega * dt;
      this.pose.value = (span / 2) * Math.sin(this.phase);
    } else {
      this.pose.step(0, dt);
    }
    applyPose(this.renderRoot, this.pose.value);
    if (this.field) this.updateAir(this.field, this.pose.value);
  }

  protected updated(changed: Map<PropertyKey, unknown>): void {
    super.updated(changed);
    applyPose(this.renderRoot, this.pose.value);
  }

  protected syncEffects(field: ParticleField): void {
    this.updateAir(field, this.pose.value);
    const pm = this.pm25() ?? 10;
    const on = this.on();
    const dark = this.dark;
    // Room air (and the dust in it) drawn into the 360° filter, more when the air is dirtier.
    const rate = on ? Math.min(9, 0.6 + pm / 7) * (0.5 + this.speed() / 12) : 0;
    const mid = (SHROUD.top + SHROUD.bottom) / 2;
    const half = (SHROUD.bottom - SHROUD.top) / 2;
    for (const side of [-1, 1] as const) {
      field.set(`dust${side}`, {
        kind: 'dot',
        x: CX + side * (R + 70),
        y: mid,
        spreadX: 40,
        spreadY: half - 4,
        rate,
        angle: side < 0 ? 0 : Math.PI,
        cone: 0.3,
        speed: [16, 30],
        life: [2.4, 3.6],
        size: [1.3, 0.7],
        alpha: dark ? 0.6 : 0.5,
        color: dark ? '196,184,166' : '128,114,96',
        turbulence: 5,
        fadeIn: 0.3,
        clip: side < 0 ? [0, SHROUD.top, CX - R - 1, SHROUD.bottom - SHROUD.top] : [CX + R + 1, SHROUD.top, VB[0] - CX - R, SHROUD.bottom - SHROUD.top],
      });
    }
  }

  /** Air leaving the slots along the loop: thrown forward and outward, following the oscillation. */
  private updateAir(field: ParticleField, deg: number): void {
    const on = this.on();
    const th = (deg * Math.PI) / 180;
    const c = Math.cos(th);
    const s = Math.sin(th);
    const sp = this.speed();
    const back = this.back();
    const dark = this.dark;
    airSlots(deg).forEach((slot, i) => {
      const id = `air${i}`;
      if (!on) {
        field.set(id, null);
        return;
      }
      const out = slot.x < CX ? -1 : 1;
      // Screen-space drift: outward from the slot plus the way the loop is facing.
      const vxs = out * 0.6 * Math.abs(c) + s * (back ? -0.45 : 1);
      const mag = Math.min(1.2, Math.max(0.15, Math.abs(vxs)));
      field.set(id, {
        kind: 'streak',
        x: slot.x + out * 2,
        y: (slot.top + slot.bottom) / 2,
        spreadX: 1.5,
        spreadY: (slot.bottom - slot.top) / 2,
        rate: (2.5 + sp * 1.5) * Math.min(1.4, Math.max(0.25, Math.abs(vxs) / 0.6)) * (back ? 0.45 : 1),
        angle: vxs >= 0 ? 0 : Math.PI,
        cone: 0.16,
        speed: [(38 + sp * 8) * mag, (58 + sp * 11) * mag],
        life: [0.55, 0.95],
        size: [1.1, 0.4],
        alpha: (dark ? 0.2 : 0.17) * (back ? 0.6 : 1),
        color: dark ? '205,225,255' : '92,124,176',
        drag: 0.5,
        turbulence: 4,
        fadeIn: 0.3,
      });
    });
  }

  // ---- controls ------------------------------------------------------------------

  protected renderControls() {
    const on = this.on();
    const presets = (this.attr<string[]>('fan', 'preset_modes') ?? ['auto', 'manual']).map((p) => p.toLowerCase());
    const modeOpts: SegmentOption[] = [
      { value: 'auto', label: t('Auto'), icon: mdiAutorenew },
      { value: 'manual', label: t('Manual'), icon: mdiFan },
    ].filter((o) => presets.includes(o.value));
    const features = this.num('fan', 'supported_features') ?? 63;
    const canOsc = (features & 2) === 2;
    const canDir = (features & 4) === 4;
    const oscOptions = (this.attr<string[]>('oscillation', 'options') ?? []).filter((o) => /\d/.test(o));
    const curOsc = this.pending('oscMode', this.st('oscillation'));
    const night = this.night();
    const timer = Number(this.pending('sleep', this.st('sleep_timer')) ?? 0);
    const monitoring = this.st('monitoring') === 'on';
    return html`
      ${modeOpts.length > 1
        ? html`<aa-segmented
            .options=${modeOpts}
            .value=${on ? (this.auto() ? 'auto' : 'manual') : ''}
            label=${t('Mode')}
            @value-changed=${(e: CustomEvent) => this.setPreset(e.detail.value)}
          ></aa-segmented>`
        : nothing}
      <div class="row">
        <div class="row-head">
          <span>${this.auto() ? t('Airflow speed · set automatically in Auto') : t('Airflow speed')}</span>
          <span class="val">${on ? this.speed() : t('Off')} / 10</span>
        </div>
        <aa-slider
          segments
          label=${t('Airflow speed')}
          .min=${1}
          .max=${10}
          .step=${1}
          .value=${this.speed()}
          @value-changed=${(e: CustomEvent) => this.setSpeed(e.detail.value)}
        ></aa-slider>
      </div>
      ${canOsc
        ? html`<div class="row">
            <div class="row-head"><span>${t('Oscillation')}</span><span class="val">${this.oscillating() ? `${this.span()}°` : t('Off')}</span></div>
            <aa-segmented
              .options=${[{ value: 'off', label: t('Off') }, ...oscOptions.map((o) => ({ value: o, label: o }))]}
              .value=${this.oscillating() ? curOsc ?? '' : 'off'}
              label=${t('Oscillation')}
              @value-changed=${(e: CustomEvent) => this.setOsc(e.detail.value)}
            ></aa-segmented>
          </div>`
        : nothing}
      <div class="chips">
        ${canDir
          ? html`<button class="chip ${this.back() ? 'on' : ''}" @click=${() => this.toggleDir()}
              title=${t('Front airflow cools you; diffused airflow purifies without a breeze')}>
              ${icon(this.back() ? mdiArrowLeft : mdiRotate3dVariant)} ${t('Airflow')}
              <span class="state">${this.back() ? t('Diffused') : t('Front')}</span>
            </button>`
          : nothing}
        ${this.ent('night_mode')
          ? html`<button class="chip ${night ? 'on' : ''}" @click=${() => this.toggle('night_mode', 'night', night)}>
              ${icon(mdiWeatherNight)} ${t('Night mode')} <span class="state">${night ? t('On') : t('Off')}</span>
            </button>`
          : nothing}
        ${this.ent('sleep_timer')
          ? html`<button class="chip ${timer > 0 ? 'on' : ''}" @click=${() => this.cycleSleep(timer)} title=${t('Tap to cycle')}>
              ${icon(mdiTimerOutline)} ${t('Sleep timer')}
              <span class="state">${timer > 0 ? (timer >= 60 ? t('{h} h', { h: new Intl.NumberFormat(locale(), { maximumFractionDigits: 1 }).format(timer / 60) }) : t('{m} min', { m: timer })) : t('Off')}</span>
            </button>`
          : nothing}
        ${this.ent('monitoring')
          ? html`<button class="chip ${monitoring ? 'on' : ''}" @click=${() => this.toggle('monitoring', 'mon', monitoring)}
              title=${t('Keep sensing air quality while the fan is off')}>
              ${icon(mdiSleep)} ${t('Monitoring')} <span class="state">${monitoring ? t('On') : t('Off')}</span>
            </button>`
          : nothing}
      </div>
      ${this.renderFilters()} ${this.renderHistory()}
    `;
  }

  /** Hourly PM2.5 bars for the last day, with its average. */
  private renderHistory() {
    const points = this.hist?.points ?? [];
    if (!this.historyHours() || points.length < 3) return nothing;
    const pm = this.pm25();
    // The hours are labelled as the card draws, not when the statistics arrive, so a change of language reaches them.
    const lang = this.h?.locale?.language || undefined;
    let hourFmt: Intl.DateTimeFormat | undefined;
    try {
      hourFmt = new Intl.DateTimeFormat(lang, { hour: 'numeric' });
    } catch {
      hourFmt = undefined;
    }
    const fmtHour = (d: Date) => (hourFmt ? hourFmt.format(d) : String(d.getHours()));
    const bars: Bar[] = points.map(({ at, value }) => {
      const d = new Date(at);
      return { label: d.getHours() % 6 === 0 ? fmtHour(d) : '', value, title: `${fmtHour(d)}: ${this.fmt(value, 1)} µg/m³` };
    });
    return html`<div class="history" @click=${() => this.moreInfo(this.eid('pm25'))}>
      <div class="section-title">
        <span>${tn('PM2.5 · last {n} h', 'PM2.5 · last {n} h', this.historyHours())}</span>
        ${pm !== undefined ? html`<span class="aside">${t('now {value} µg/m³', { value: this.fmt(pm) })}</span>` : nothing}
      </div>
      ${barChart(bars, 'µg/m³', 1, msg('Particulate history'))}
    </div>`;
  }

  private renderFilters() {
    const rows = (
      [
        ['hepa', t('HEPA filter')],
        ['carbon', t('Carbon filter')],
      ] as Array<[Role, string]>
    ).filter(([r]) => this.num(r) !== undefined);
    if (!rows.length) return nothing;
    return html`<div class="filters">
      ${rows.map(([r, label]) => {
        const v = this.num(r) ?? 0;
        return html`<div class="filter" @click=${() => this.moreInfo(this.eid(r))}>
          <span>${label}</span>
          <div class="bar"><i class=${v <= 15 ? 'low' : ''} style="width:${Math.max(2, Math.min(100, v))}%"></i></div>
          <b>${this.fmt(v)}%</b>
        </div>`;
      })}
    </div>`;
  }

  private fanId(): string | undefined {
    return this.eid('fan');
  }

  private setPreset(preset: string): void {
    const id = this.fanId();
    if (!id) return;
    this.setPending('preset', preset);
    this.setPending('power', true);
    void this.call('fan', 'set_preset_mode', { entity_id: id, preset_mode: preset });
  }

  private setSpeed(level: number): void {
    const id = this.fanId();
    if (!id) return;
    const percentage = level * 10;
    this.setPending('pct', percentage);
    this.setPending('preset', 'manual');
    this.setPending('power', true);
    void this.call('fan', 'set_percentage', { entity_id: id, percentage });
  }

  private setOsc(value: string): void {
    const id = this.fanId();
    if (!id) return;
    if (value === 'off') {
      this.setPending('osc', false);
      void this.call('fan', 'oscillate', { entity_id: id, oscillating: false });
      return;
    }
    this.setPending('osc', true);
    this.setPending('oscMode', value);
    const sel = this.eid('oscillation');
    if (sel) void this.call('select', 'select_option', { entity_id: sel, option: value });
    else void this.call('fan', 'oscillate', { entity_id: id, oscillating: true });
  }

  private toggleDir(): void {
    const id = this.fanId();
    if (!id) return;
    const direction = this.back() ? 'forward' : 'reverse';
    this.setPending('dir', direction);
    void this.call('fan', 'set_direction', { entity_id: id, direction });
  }

  private toggle(role: Role, key: string, isOn: boolean): void {
    const id = this.eid(role);
    if (!id) return;
    this.setPending(key, isOn ? 'off' : 'on');
    void this.call('switch', isOn ? 'turn_off' : 'turn_on', { entity_id: id });
  }

  private cycleSleep(current: number): void {
    const id = this.eid('sleep_timer');
    if (!id) return;
    const idx = SLEEP_STEPS.findIndex((m) => m > current);
    const next = idx < 0 ? 0 : SLEEP_STEPS[idx];
    this.setPending('sleep', String(next));
    void this.call('number', 'set_value', { entity_id: id, value: next });
  }
}
