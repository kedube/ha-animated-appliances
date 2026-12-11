import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues } from 'lit';
import { mdiBattery, mdiBatteryAlertVariantOutline, mdiClockOutline, mdiLedOn, mdiSignal, mdiThermometer, mdiWater, mdiWaterAlert, mdiWaterOff } from '@mdi/js';
import { ApplianceCard, ICON_INFO, ICON_WARN, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { findDevices, type RoleSpecs } from '../../shared/discovery';
import type { ParticleField } from '../../shared/particles';
import { Puddle, applyPuddle } from '../../shared/puddle';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { icon } from '../../shared/controls';
import { stubFor } from '../../shared/stub';
import type { HassEntity, HomeAssistant } from '../../ha-types';
import { msg, t, tn, tx } from '../../i18n';
import { DRIP, DRIP_HEIGHT, PUDDLE, SILHOUETTE, VB, WATER, applyLed, aqaraStageStyles, floorScale, onFloor, renderAqara } from './render';
import { aqaraZhaFixture } from './fixture';

type Role = 'leak' | 'battery_low' | 'battery' | 'voltage' | 'temperature' | 'linkquality' | 'rssi' | 'last_seen' | 'identify';

export interface AqaraLeakConfig extends BaseConfig {
  /**
   * The leak sensor arrives as a contact sensor (some Aqara hub bridges over
   * Matter or HomeKit): treat "off" / closed as wet.
   */
  invert?: boolean;
}

type Leak = 'wet' | 'dry' | 'unavailable' | 'unknown' | 'missing';

/** Device models this card draws (ZHA model ids and Zigbee2MQTT / Aqara model codes). */
const MODELS = /sensor_wleak|flood\.agl02|flood\.acn001|sjcgq1[123]lm|wls-s01|wl-s02d|as010|water leak sensor/;

/** ZHA (and Zigbee2MQTT availability) mark a silent battery device unavailable after hours; ZHA's default is 6 h. */
const ZHA_SILENCE_H = 6;
/** The sensor checks in about once an hour (Zigbee2MQTT's check-in interval is 1 h; ZHA sees ~50–60 min heartbeats). */
const CHECK_IN_MIN = 60;

/** CR2032 under load: Aqara's own percentage runs from 2.82 V (ZHA quirk) / 2.85 V (Zigbee2MQTT) to about 3.0–3.1 V. */
const LOW_PCT = 15;
const LOW_VOLTS = 2.85;

/**
 * ZHA's identify button asks the device to identify for 5 s. The blue LED
 * behind the drop answers with short blinks; the cadence (about one a second)
 * is an assumption: Aqara documents that it blinks, not how fast.
 */
const IDENTIFY_MS = 5000;
const BLINK_MS = 1000;

export class AqaraWaterLeakCard extends ApplianceCard<Role, AqaraLeakConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    css`
      ${unsafeCSS(aqaraStageStyles)}
    `,
    css`
      :host {
        --aa-accent: #3b8ff0;
      }
      .hero .big.wet {
        color: var(--aa-error);
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
      .chip.blinking svg {
        color: #3b8ff0;
      }
    `,
  ];

  protected readonly primaryRole = 'leak' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Aqara Water Leak Sensor');
  protected readonly roleSpecs: RoleSpecs<Role> = {
    // ZHA: the primary moisture sensor (no suffix since HA 2025.3; `_moisture` or `_ias_zone` on older pairings).
    // Zigbee2MQTT: `_water_leak`. Matter / HomeKit bridges: moisture, or a contact sensor (use `invert`).
    leak: {
      domains: ['binary_sensor'],
      keys: ['water_leak', 'moisture', 'ias_zone', 'leak'],
      deviceClasses: ['moisture'],
      patterns: [/_water_leak$/, /_moisture$/, /_ias_?zone$/, /_leak$/, /_flood$/],
      filter: (c) => !['battery', 'connectivity', 'tamper', 'problem', 'update', 'safety'].includes(c.state?.attributes.device_class ?? ''),
      anyOfDomain: true,
    },
    battery_low: { domains: ['binary_sensor'], keys: ['battery_low'], deviceClasses: ['battery'], patterns: [/_battery_low$/] },
    battery: { domains: ['sensor'], keys: ['battery'], deviceClasses: ['battery'], units: ['%'], patterns: [/_battery$/] },
    voltage: { domains: ['sensor'], keys: ['voltage', 'battery_voltage'], deviceClasses: ['voltage'], units: ['mV', 'V'], patterns: [/_voltage$/] },
    temperature: {
      domains: ['sensor'],
      keys: ['device_temperature'],
      deviceClasses: ['temperature'],
      patterns: [/_device_temperature$/, /_temperature$/],
    },
    linkquality: { domains: ['sensor'], keys: ['lqi', 'linkquality'], units: ['lqi'], patterns: [/_linkquality$/, /_lqi$/] },
    rssi: { domains: ['sensor'], keys: ['rssi'], deviceClasses: ['signal_strength'], units: ['dBm'], patterns: [/_rssi$/] },
    last_seen: { domains: ['sensor'], keys: ['last_seen'], deviceClasses: ['timestamp'], patterns: [/_last_seen$/] },
    identify: { domains: ['button'], keys: ['identify'], deviceClasses: ['identify'], patterns: [/_identify$/] },
  };

  private puddle = new Puddle(PUDDLE);
  /** The wet state the water was last told about (undefined before the first render). */
  private wetApplied?: boolean;
  private clock = 0;
  private dripIn = 0.4;
  private landings: number[] = [];
  private ledFrom = -1;
  private lastIdentify?: string;
  private density = AqaraWaterLeakCard.densityFor(420);
  private sinceTimer?: ReturnType<typeof setInterval>;
  private silhouette?: Path2D;
  private imagesReady = () => this.bump();

  static getConfigElement() {
    return document.createElement('aqara-water-leak-card-editor');
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    return stubFor(hass, ['zha', 'mqtt', 'homekit_controller', 'matter'], (d) => MODELS.test(`${d.model} ${d.modelId}`));
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    return findDevices(h, ['zha', 'mqtt', 'homekit_controller', 'matter'], (d) => MODELS.test(`${d.model} ${d.modelId}`))[0];
  }

  protected demoFixture() {
    return aqaraZhaFixture();
  }

  getCardSize(): number {
    return 6;
  }

  connectedCallback(): void {
    super.connectedCallback();
    // Keep "since …" and "last seen …" current.
    this.sinceTimer ??= setInterval(() => this._visible && this.bump(), 30_000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.sinceTimer);
    this.sinceTimer = undefined;
  }

  // ---- state ----------------------------------------------------------------------------------------

  private leak(): Leak {
    const e = this.ent('leak');
    if (!e) return 'missing';
    if (e.state === 'unavailable') return 'unavailable';
    if (e.state !== 'on' && e.state !== 'off') return 'unknown';
    const on = e.state === 'on';
    return (this._config?.invert ? !on : on) ? 'wet' : 'dry';
  }

  /** Wet or dry when the sensor is reporting; undefined when there is no data (never "dry"). */
  private reading(): boolean | undefined {
    const l = this.leak();
    return l === 'wet' ? true : l === 'dry' ? false : undefined;
  }

  protected isOn(): boolean {
    const l = this.leak();
    return l === 'wet' || l === 'dry';
  }

  protected hasPower(): boolean {
    return false;
  }

  private batteryPct(): number | undefined {
    return this.num('battery');
  }

  /** Cell voltage in volts: Zigbee2MQTT reports mV, ZHA puts volts on the battery sensor. */
  private volts(): number | undefined {
    const v = this.num('voltage');
    if (v !== undefined) {
      const unit = this.attr<string>('voltage', 'unit_of_measurement');
      return unit === 'mV' || v > 100 ? v / 1000 : v;
    }
    return this.num('battery', 'battery_voltage');
  }

  private batteryLow(): boolean {
    if (this.isTrue('battery_low')) return true;
    const p = this.batteryPct();
    if (p !== undefined && p <= LOW_PCT) return true;
    const v = this.volts();
    return v !== undefined && v <= LOW_VOLTS;
  }

  /** When the sensor was last heard from (ms since epoch). */
  private lastSeen(): { at: number; exact: boolean } | undefined {
    const ls = this.ent('last_seen');
    if (ls && ls.state && !['unknown', 'unavailable'].includes(ls.state)) {
      const t = Date.parse(ls.state);
      if (Number.isFinite(t)) return { at: t, exact: true };
    }
    // ZHA has no last-seen entity: every report rewrites an entity, so use the newest of them.
    let best = 0;
    for (const role of ['leak', 'battery', 'voltage', 'temperature', 'linkquality', 'rssi', 'battery_low'] as Role[]) {
      const e = this.ent(role);
      if (!e || e.state === 'unavailable') continue;
      const t = Date.parse(((e as HassEntity & { last_reported?: string }).last_reported ?? e.last_updated) || '');
      if (Number.isFinite(t)) best = Math.max(best, t);
    }
    return best ? { at: best, exact: false } : undefined;
  }

  private since(): number | undefined {
    const e = this.ent('leak');
    const t = e ? Date.parse(e.last_changed) : NaN;
    return Number.isFinite(t) ? t : undefined;
  }

  // ---- formatting -------------------------------------------------------------------------------------

  /**
   * A duration as a number and a unit ("4" "min") and as text ("4 min"), or undefined for under a minute.
   * `days` is the count when it is in days, for sentences whose words change with it.
   */
  private span(ms: number): { n: string; unit: string; text: string; days?: number } | undefined {
    const s = Math.max(0, Math.round(ms / 1000));
    if (s < 45) return undefined;
    const m = Math.round(s / 60);
    if (m < 60) return { n: String(m), unit: t('min'), text: t('{m} min', { m }) };
    const h = Math.floor(m / 60);
    if (h < 24) {
      return m % 60 && h < 6
        ? { n: `${h} ${t('h')} ${m % 60}`, unit: t('min'), text: t('{h} h {m} min', { h, m: m % 60 }) }
        : { n: String(h), unit: t('h'), text: t('{h} h', { h }) };
    }
    const d = Math.floor(h / 24);
    return { n: String(d), unit: tn('day', 'days', d), text: tn('{n} day', '{n} days', d), days: d };
  }

  private ago(ms: number): string {
    return this.span(ms)?.text ?? t('under a minute');
  }

  /** "last seen 4 min ago" / "last seen just now". */
  private lastSeenText(ms: number): string {
    const x = this.span(ms);
    if (!x) return t('last seen just now');
    return x.days !== undefined ? tn('last seen {n} day ago', 'last seen {n} days ago', x.days) : t('last seen {time} ago', { time: x.text });
  }

  private clockTime(t: number): string {
    const d = new Date(t);
    const lang = this.h?.locale?.language || undefined;
    const today = new Date().toDateString() === d.toDateString();
    try {
      return today
        ? d.toLocaleTimeString(lang, { hour: 'numeric', minute: '2-digit' })
        : d.toLocaleString(lang, { weekday: 'short', hour: 'numeric', minute: '2-digit' });
    } catch {
      return d.toISOString().slice(11, 16);
    }
  }

  // ---- header, alerts, stats -----------------------------------------------------------------------

  protected statusText(): string {
    const l = this.leak();
    const at = this.since();
    switch (l) {
      case 'missing':
        return t('Not found');
      case 'unavailable':
        return t('Offline · no data');
      case 'unknown':
        return t('Waiting for the first report');
      case 'wet':
        return at ? t('Leak detected · {time}', { time: this.span(Date.now() - at)?.text ?? t('just now') }) : t('Leak detected');
      default:
        return at && Date.now() - at < 86_400_000 ? t('Dry · since {time}', { time: this.clockTime(at) }) : tx('state', 'Dry');
    }
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    const l = this.leak();
    const at = this.since();
    if (l === 'wet') {
      const span = at ? this.span(Date.now() - at) : undefined;
      out.push({
        icon: mdiWaterAlert,
        text: at
          ? span
            ? t('Water at the sensor since {time} ({duration}). Find the source and shut off the supply if needed.', { time: this.clockTime(at), duration: span.text })
            : t('Water at the sensor since {time}. Find the source and shut off the supply if needed.', { time: this.clockTime(at) })
          : t('Water at the sensor. Find the source and shut off the supply if needed.'),
        tone: 'error',
      });
    } else if (l === 'unavailable') {
      out.push({
        icon: mdiWaterOff,
        text: t(
          'No reports from the sensor, so a leak would go unnoticed. Zigbee marks a silent battery sensor unavailable (after {h} h in ZHA). Check the CR2032 and the distance to the nearest router.',
          { h: ZHA_SILENCE_H },
        ),
        tone: 'warn',
      });
    } else if (l === 'unknown') {
      out.push({ icon: ICON_INFO, text: t('No leak state yet. It appears with the sensor’s next report.'), tone: 'info' });
    }
    if (this.batteryLow() && l !== 'unavailable') {
      const p = this.batteryPct();
      const v = this.volts();
      const detail = [p !== undefined ? `${this.fmt(p)} %` : '', v !== undefined ? `${this.fmt(v, 2)} V` : ''].filter(Boolean).join(' · ');
      out.push({
        icon: mdiBatteryAlertVariantOutline,
        text: detail
          ? t('Battery low ({detail}). Replace the CR2032 under the screw-in bottom cap.', { detail })
          : t('Battery low. Replace the CR2032 under the screw-in bottom cap.'),
        tone: 'warn',
      });
    }
    // With a real last-seen entity, flag a sensor that has missed a couple of hourly check-ins.
    const seen = this.lastSeen();
    if (l === 'dry' && seen?.exact && Date.now() - seen.at > 2.5 * CHECK_IN_MIN * 60_000) {
      const days = this.span(Date.now() - seen.at)?.days;
      out.push({
        icon: ICON_WARN,
        text:
          days !== undefined
            ? tn('Not heard from for {n} day. It normally checks in about once an hour.', 'Not heard from for {n} days. It normally checks in about once an hour.', days)
            : t('Not heard from for {time}. It normally checks in about once an hour.', { time: this.ago(Date.now() - seen.at) }),
        tone: 'warn',
      });
    }
    return out;
  }

  protected stats(): StatItem[] {
    const items: StatItem[] = [];
    const l = this.leak();
    const at = this.since();
    items.push({
      key: 'water',
      icon: l === 'wet' ? mdiWaterAlert : mdiWater,
      label: t('Water'),
      value: l === 'wet' ? t('Wet') : l === 'dry' ? tx('state', 'Dry') : '—',
      sub: l === 'wet' || l === 'dry' ? (at ? t('since {time}', { time: this.clockTime(at) }) : undefined) : l === 'unavailable' ? t('Unavailable') : t('No data'),
      tone: l === 'wet' ? 'error' : l === 'dry' ? 'good' : undefined,
      entity: this.eid('leak'),
    });
    if (this.ent('battery') || this.ent('voltage')) {
      const p = this.batteryPct();
      const v = this.volts();
      const low = this.batteryLow();
      items.push({
        key: 'battery',
        icon: low ? mdiBatteryAlertVariantOutline : mdiBattery,
        label: t('Battery'),
        value: p !== undefined ? this.fmt(p) : v !== undefined ? this.fmt(v, 2) : '—',
        unit: p !== undefined ? '%' : v !== undefined ? 'V' : undefined,
        sub: [p !== undefined && v !== undefined ? `${this.fmt(v, 2)} V` : '', low ? t('low') : 'CR2032'].filter(Boolean).join(' · '),
        tone: low ? 'warn' : undefined,
        entity: this.eid('battery') ?? this.eid('voltage'),
      });
    }
    const temp = this.ent('temperature');
    if (temp) {
      items.push({
        key: 'temp',
        icon: mdiThermometer,
        label: t('Sensor temp'),
        value: this.fmt(this.num('temperature')),
        unit: temp.attributes.unit_of_measurement,
        sub: t('inside the sensor'),
        entity: temp.entity_id,
      });
    }
    const lqi = this.num('linkquality');
    const rssi = this.num('rssi');
    if (this.ent('linkquality') || this.ent('rssi')) {
      items.push({
        key: 'signal',
        icon: mdiSignal,
        label: t('Signal'),
        value: lqi !== undefined ? this.fmt(lqi) : rssi !== undefined ? this.fmt(rssi) : '—',
        unit: lqi !== undefined ? 'LQI' : rssi !== undefined ? 'dBm' : undefined,
        sub: lqi !== undefined ? signalWord(lqi / 255) : rssi !== undefined ? signalWord((rssi + 95) / 40) : undefined,
        entity: this.eid('linkquality') ?? this.eid('rssi'),
      });
    }
    const seen = this.lastSeen();
    const span = seen ? this.span(Date.now() - seen.at) : undefined;
    items.push({
      key: 'seen',
      icon: mdiClockOutline,
      label: t('Last seen'),
      value: seen ? (span ? span.n : t('Now')) : '—',
      unit: span?.unit,
      sub: seen ? (span ? t('ago · {time}', { time: this.clockTime(seen.at) }) : this.clockTime(seen.at)) : undefined,
      entity: this.eid('last_seen'),
    });
    return items;
  }

  // ---- stage ------------------------------------------------------------------------------------------

  private static densityFor(cssWidth: number): number {
    const dpr = typeof window !== 'undefined' ? Math.min(3, window.devicePixelRatio || 1) : 1;
    const raw = (cssWidth * dpr) / VB[0];
    // Quantised so resizes do not keep re-rendering the images.
    return Math.max(1, Math.min(4, Math.ceil(raw * 2) / 2));
  }

  protected renderStage() {
    // No data: the scene is muted and frozen as it was, rather than shown dry.
    return renderAqara({ dark: this.dark, density: this.density, ready: this.imagesReady, muted: this.reading() === undefined }, this.uid);
  }

  protected renderOverlay() {
    const l = this.leak();
    if (l === 'missing') return nothing;
    const at = this.since();
    const big = l === 'wet' ? t('Wet') : l === 'dry' ? tx('state', 'Dry') : l === 'unavailable' ? t('Offline') : '—';
    const cap = l === 'wet' ? t('Water at the probes') : l === 'dry' ? t('No water detected') : l === 'unavailable' ? t('No data') : t('Waiting for a report');
    const seen = this.lastSeen();
    const span = at ? this.span(Date.now() - at) : undefined;
    const cap2 =
      (l === 'wet' || l === 'dry') && at
        ? l === 'wet'
          ? span
            ? t('since {time} · {duration}', { time: this.clockTime(at), duration: span.text })
            : t('since {time}', { time: this.clockTime(at) })
          : span
            ? span.days !== undefined
              ? tn('for {n} day', 'for {n} days', span.days)
              : t('for {time}', { time: span.text })
            : t('since {time}', { time: this.clockTime(at) })
        : seen
          ? this.lastSeenText(Date.now() - seen.at)
          : '';
    return html`<div class="hero left">
      <div class="big ${l === 'wet' ? 'wet' : l === 'dry' ? '' : 'dim'}">${big}</div>
      <div class="cap">${cap}</div>
      ${cap2 ? html`<div class="cap2">${cap2}</div>` : nothing}
    </div>`;
  }

  protected renderControls() {
    const id = this.eid('identify');
    // A button that was never pressed reads "unknown"; only "unavailable" means it cannot be used.
    if (!id || !this.ent('identify') || this.st('identify') === 'unavailable') return nothing;
    const blinking = this.ledFrom >= 0 && performance.now() - this.ledFrom < IDENTIFY_MS;
    return html`<div class="chips">
      <button class="chip ${blinking ? 'on blinking' : ''}" title=${t('Blink the sensor’s blue LED to find it')} @click=${() => this.identify()}>
        ${icon(mdiLedOn)} ${t('Identify')} <span class="state">${blinking ? t('Blinking') : t('Blink LED')}</span>
      </button>
    </div>`;
  }

  private identify(): void {
    const id = this.eid('identify');
    if (!id) return;
    this.ledFrom = performance.now();
    this.bump();
    void this.call('button', 'press', { entity_id: id });
    setTimeout(() => this.bump(), IDENTIFY_MS + 50);
  }

  /** LED brightness for the identify blink: a quick rise, a short hold, a soft fall (the diffuser). */
  private ledLevel(now: number): number {
    if (this.ledFrom < 0) return 0;
    const e = now - this.ledFrom;
    if (e < 0 || e > IDENTIFY_MS) return 0;
    const x = e % BLINK_MS;
    if (x < 30) return x / 30;
    if (x < 230) return 1;
    if (x < 330) return 1 - (x - 230) / 100;
    return 0;
  }

  protected wantsAnimation(): boolean {
    const r = this.reading();
    return r === true || (r === false && this.puddle.level > 0) || (this.ledFrom >= 0 && performance.now() - this.ledFrom < IDENTIFY_MS + 100);
  }

  /** The drop's flight on screen: from the top of the stage to where it lands. */
  private static readonly FALL = (() => {
    const land = onFloor(DRIP[0], DRIP[1], WATER);
    // Height at which the falling drop enters the top of the stage.
    let lo = 0;
    let hi = DRIP_HEIGHT;
    for (let i = 0; i < 30; i++) {
      const m = (lo + hi) / 2;
      if (onFloor(DRIP[0], DRIP[1], m)[1] > -4) lo = m;
      else hi = m;
    }
    const enter = onFloor(DRIP[0], DRIP[1], lo);
    const g = 9810; // mm/s²
    const v = Math.sqrt(2 * g * (DRIP_HEIGHT - lo / 2)); // mean speed over the visible part
    const mm = lo; // visible fall, mm
    const seconds = mm / v;
    const dist = Math.hypot(land[0] - enter[0], land[1] - enter[1]);
    return { land, enter, speed: dist / seconds, seconds, angle: Math.atan2(land[1] - enter[1], land[0] - enter[0]) };
  })();

  protected onFrame(dt: number, now: number): void {
    this.clock += dt;
    const r = this.reading();
    const wet = r === true;
    // Without data the water stays as it was.
    if (r !== undefined) this.puddle.step(dt, wet);
    applyPuddle(this.renderRoot, 'aq-water', this.puddle, 0.5 + 0.5 * Math.sin(this.clock * 0.6));
    const field = this.field;
    if (field) {
      if (this.puddle.wet) this.syncRipples(field);
      if (wet) {
        this.dripIn -= dt;
        if (this.dripIn <= 0) {
          // A steady drip: a drop every 1.1–1.7 s.
          this.dripIn = 1.1 + Math.random() * 0.6;
          field.burst('fall', 1);
          this.landings.push(this.clock + AqaraWaterLeakCard.FALL.seconds);
        }
      }
      while (this.landings.length && this.landings[0] <= this.clock) {
        this.landings.shift();
        if (this.puddle.wet) field.burst('ripple', 3);
      }
    }
    applyLed(this.renderRoot, this.ledLevel(now));
  }

  protected updated(changed: PropertyValues): void {
    const r = this.reading();
    const live = this.animationsEnabled;
    if (r !== undefined && (this.wetApplied === undefined || !live)) {
      // First reading (or a still image): show the water as it is now, without replaying the spill.
      this.puddle.settle(r);
    }
    if (r !== undefined) this.wetApplied = r;
    // A press made elsewhere (device page, automation) blinks the LED here too.
    const press = this.st('identify');
    if (press && press !== this.lastIdentify) {
      const t = Date.parse(press);
      if (this.lastIdentify !== undefined && Number.isFinite(t) && Date.now() - t < 4000 && performance.now() - this.ledFrom > IDENTIFY_MS) {
        this.ledFrom = performance.now() - Math.max(0, Date.now() - t);
      }
      this.lastIdentify = press;
    }
    super.updated(changed);
    applyPuddle(this.renderRoot, 'aq-water', this.puddle, 0.5);
    applyLed(this.renderRoot, live ? this.ledLevel(performance.now()) : 0);
    // Render the images at the stage's real pixel density.
    const stage = this.renderRoot.querySelector('.stage') as HTMLElement | null;
    if (stage && stage.clientWidth > 0) {
      const d = AqaraWaterLeakCard.densityFor(stage.clientWidth);
      if (d !== this.density) {
        this.density = d;
        this.bump();
      }
    }
  }

  private syncRipples(field: ParticleField): void {
    const s = floorScale(DRIP[0], DRIP[1]);
    const land = AqaraWaterLeakCard.FALL.land;
    this.silhouette ??= typeof Path2D !== 'undefined' ? new Path2D(SILHOUETTE) : undefined;
    const dark = this.dark;
    field.set('ripple', {
      kind: 'ring',
      x: land[0],
      y: land[1],
      rate: this.animationsEnabled ? 0 : 1.4,
      angle: 0,
      speed: [0, 0],
      // Ripples on a 1.5 mm film run out at about 12 cm/s (shallow-water speed) and are damped within a second.
      life: [0.35, 0.95],
      size: [0.8 * s.scale, 21 * s.scale],
      alpha: dark ? 0.3 : 0.38,
      color: dark ? '214,226,238' : '255,255,255',
      width: 0.6,
      squash: s.squash,
      fadeIn: 0.06,
      clipPath: this.puddle.path2d(),
      clipOut: this.silhouette,
    });
  }

  protected syncEffects(field: ParticleField): void {
    const f = AqaraWaterLeakCard.FALL;
    const dark = this.dark;
    // A falling drop is a blur at this scale: a faint streak one frame's travel long.
    field.set('fall', {
      kind: 'streak',
      x: f.enter[0],
      y: f.enter[1],
      rate: 0,
      angle: f.angle,
      speed: [f.speed, f.speed],
      life: [f.seconds + 1 / 60, f.seconds + 1 / 60],
      size: [1.1, 1.1],
      alpha: dark ? 0.5 : 0.75,
      color: dark ? '220,232,245' : '255,255,255',
      fadeIn: 0,
      trail: 1 / 60,
      clip: [0, -20, VB[0], f.land[1] + 20],
    });
    if (this.puddle.wet) this.syncRipples(field);
    else field.set('ripple', null);
  }
}

function signalWord(x: number): string {
  if (x >= 0.6) return t('strong');
  if (x >= 0.35) return t('good');
  if (x >= 0.18) return t('fair');
  return t('weak');
}
