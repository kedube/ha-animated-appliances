import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues } from 'lit';
import {
  mdiAccountVoice,
  mdiBattery,
  mdiBatteryAlertVariantOutline,
  mdiCalendarClock,
  mdiFire,
  mdiGestureTapButton,
  mdiLedOn,
  mdiLightbulbNightOutline,
  mdiLightbulbOnOutline,
  mdiMoleculeCo,
  mdiPotSteamOutline,
  mdiPowerPlug,
  mdiPowerPlugOff,
  mdiSmokeDetectorVariant,
  mdiSmokeDetectorVariantAlert,
  mdiVolumeHigh,
  mdiVolumeOff,
  mdiWifiOff,
} from '@mdi/js';
import { ApplianceCard, ICON_INFO, ICON_WARN, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { findDevices, type RoleSpecs } from '../../shared/discovery';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { icon, type SegmentOption } from '../../shared/controls';
import { stubFor } from '../../shared/stub';
import { isAvailable, type HomeAssistant } from '../../ha-types';
import { language, locale, msg, t, tx } from '../../i18n';
import { VB, nestStageStyles, renderNest, type NestView, type RingLook } from './render';
import { nestProtectFixture } from './fixture';

type Role =
  | 'smoke'
  | 'co'
  | 'heat'
  | 'smoke_state'
  | 'co_state'
  | 'hushed'
  | 'online'
  | 'battery'
  | 'battery_health'
  | 'line_power'
  | 'replace_by'
  | 'co_peak'
  | 'co_level'
  | 'manual_test'
  | 'removed'
  | 'pathlight'
  | 'pathlight_always'
  | 'nightly_promise'
  | 'heads_up'
  | 'steam_check'
  | 'brightness';

export type NestConfig = BaseConfig;

/** What one sensor says: the integration's alarm states. */
type Level = 'ok' | 'testing' | 'warning' | 'emergency';
/** What the Protect is doing, as far as Home Assistant can tell. */
type Mode = 'offline' | 'emergency' | 'heads_up' | 'testing' | 'standby';
type Hazard = 'smoke' | 'co' | 'heat';

const LEVELS: Level[] = ['ok', 'testing', 'warning', 'emergency'];
const RANK: Record<Level, number> = { ok: 0, testing: 1, warning: 2, emergency: 3 };

/**
 * The Protect platforms: the Nest Protect custom integration, the Starling Home
 * Hub's own integration, or a Starling hub bridged through HomeKit.
 */
const PLATFORMS = ['nest_protect', 'starling_home_hub', 'homekit_controller'];
/** Nest's model codes are Topaz-1.x (1st gen, 2013) and Topaz-2.x (2nd gen, 2015). */
const PROTECT = /topaz|nest protect/;

/** Guided test: how long the card waits for the Protect to report its test. */
const GUIDED_WINDOW_MS = 120_000;
const RESULT_MS = 60_000;

/** The integration's self-test sensors (disabled by default): what each one checks (Wi-Fi is a name). */
const COMPONENT_TESTS: Record<string, string> = {
  component_smoke_test_passed: msg('smoke sensor'),
  component_co_test_passed: msg('CO sensor'),
  component_speaker_test_passed: msg('speaker'),
  component_buzzer_test_passed: msg('horn'),
  component_wifi_test_passed: 'Wi-Fi',
  component_led_test_passed: msg('light ring'),
  component_pir_test_passed: msg('motion sensor'),
  component_hum_test_passed: msg('humidity sensor'),
  component_als_test_passed: msg('light sensor'),
  component_temp_test_passed: msg('temperature sensor'),
};

/** After an alarm the ring pulses green while it clears ("The smoke alarm is over in the hallway"); Google gives no length. */
const CLEARED_MS = 20_000;
/** Google reminds you 3 months, 1 month and 7 days before the replace-by date. */
const REPLACE_WARN_DAYS = 92;
/** After 48 hours without the internet the Protect's self-test reports it offline, and it glows yellow. */
const OFFLINE_YELLOW_MS = 48 * 3_600_000;
/**
 * The Protect says the room only when it was given one of Nest's standard
 * room names at setup; otherwise it leaves the room out.
 */
const SPOKEN_ROOMS = new Set([
  'attic', 'backyard', 'basement', 'bedroom', 'den', 'dining room', 'downstairs', 'entryway', 'family room', 'front yard',
  'garage', 'guest house', 'guest room', 'hallway', 'kids room', 'kitchen', 'living room', 'master bedroom', 'office',
  'outside', 'patio', 'upstairs', 'bathroom', 'laundry room', 'playroom', 'study', 'nursery', 'mudroom',
]);

/** Protect devices, best first: the Nest Protect integration's (model Topaz-…), then HomeKit bridges named like one. */
export function findProtects(h: HomeAssistant): string[] {
  return findDevices(h, PLATFORMS, (d) => PROTECT.test(`${d.model} ${d.modelId} ${d.name}`));
}

export class NestProtectCard extends ApplianceCard<Role, NestConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    css`${unsafeCSS(nestStageStyles)}`,
    css`
      :host {
        --aa-accent: #38c3e0;
      }
      /* The stage is the ceiling: a plain, softly lit surface. */
      .stage-wrap {
        background:
          radial-gradient(80% 70% at 62% 40%, color-mix(in srgb, var(--aa-fg) 3%, transparent), transparent 75%),
          color-mix(in srgb, var(--aa-fg) 2.5%, transparent);
      }
      .hero .big.alarm {
        color: var(--aa-error);
      }
      .hero .big.warn {
        color: var(--aa-warn);
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
      /* A translation is often longer than "All clear", and the alarm's top is level with the headline's foot: it
         takes two lines, in the room left of the alarm's side (at 43.5 % of the stage). */
      .hero:not(:lang(en)) {
        max-width: calc(40.5% - 16px);
      }
      .hero:not(:lang(en)) .big {
        white-space: normal;
        text-wrap: balance;
        line-height: 1.05;
      }
      .np-voice {
        position: absolute;
        left: 16px;
        bottom: 12px;
        max-width: 39%;
        display: flex;
        align-items: flex-start;
        gap: 6px;
        font-size: 0.78rem;
        line-height: 1.3;
        font-weight: 500;
        color: var(--aa-fg);
        pointer-events: none;
      }
      .np-voice svg {
        flex: none;
        width: 18px;
        height: 18px;
        color: var(--aa-fg2);
      }
      .np-voice.alarm svg {
        color: var(--aa-error);
        animation: np-t3 4s linear infinite;
      }
      .np-voice.alarm.co svg {
        animation: np-t4 5s linear infinite;
      }
      /* Temporal-3 for smoke (three 0.5 s beeps, then 1.5 s quiet) and temporal-4 for CO (four 0.1 s beeps, then 5 s). */
      @keyframes np-t3 {
        0%, 12.4% { opacity: 1; }
        12.5%, 24.9% { opacity: 0.22; }
        25%, 37.4% { opacity: 1; }
        37.5%, 49.9% { opacity: 0.22; }
        50%, 62.4% { opacity: 1; }
        62.5%, 100% { opacity: 0.22; }
      }
      @keyframes np-t4 {
        0%, 2% { opacity: 1; }
        2.1%, 4% { opacity: 0.22; }
        4.1%, 6% { opacity: 1; }
        6.1%, 8% { opacity: 0.22; }
        8.1%, 10% { opacity: 1; }
        10.1%, 12% { opacity: 0.22; }
        12.1%, 14% { opacity: 1; }
        14.1%, 100% { opacity: 0.22; }
      }
      .stage.paused .np-voice svg,
      .stage.still .np-voice svg {
        animation: none;
      }
      .hint {
        font-size: 0.8rem;
        color: var(--aa-fg2);
        line-height: 1.35;
      }
      @container (max-width: 400px) {
        .np-voice {
          left: 12px;
          bottom: 8px;
          max-width: 36%;
          font-size: 0.72rem;
        }
      }
    `,
  ];

  protected readonly primaryRole = 'smoke' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Nest Protect');
  protected readonly roleSpecs: RoleSpecs<Role> = {
    // The integration's keys first; device classes and names for a HomeKit bridge.
    smoke: {
      domains: ['binary_sensor'],
      keys: ['smoke_status'],
      deviceClasses: ['smoke'],
      patterns: [/smoke_status$/, /_smoke(_detected)?$/],
      filter: (c) => !/test|hush/.test(c.objectId),
      anyOfDomain: false,
    },
    co: {
      domains: ['binary_sensor'],
      keys: ['co_status'],
      deviceClasses: ['carbon_monoxide', 'gas'],
      patterns: [/co_status$/, /carbon_monoxide/],
      filter: (c) => !/test/.test(c.objectId),
    },
    heat: { domains: ['binary_sensor'], keys: ['heat_status'], deviceClasses: ['heat'], patterns: [/heat_status$/] },
    smoke_state: { domains: ['sensor'], keys: ['smoke_status_sensor'], patterns: [/smoke_alarm_state$/] },
    co_state: { domains: ['sensor'], keys: ['co_status_sensor'], patterns: [/co_alarm_state$/] },
    // Nest Protect's "Alarm hushed"; Starling's "Alarm Silenced"
    hushed: { domains: ['binary_sensor'], keys: ['hushed_state'], patterns: [/alarm_hushed$/, /hushed/, /alarm_silenced$/], names: [/hush/i, /silenced/i] },
    online: { domains: ['binary_sensor'], keys: ['is_online'], deviceClasses: ['connectivity'], patterns: [/_online$/] },
    battery: { domains: ['sensor'], keys: ['battery_level'], deviceClasses: ['battery'], units: ['%'], patterns: [/battery(_level)?$/] },
    battery_health: {
      domains: ['binary_sensor'],
      keys: ['battery_health_state'],
      deviceClasses: ['battery'],
      patterns: [/battery_health$/, /battery_low$/, /low_battery$/],
    },
    line_power: { domains: ['binary_sensor'], keys: ['line_power_present'], deviceClasses: ['power', 'plug'], patterns: [/line_power$/] },
    replace_by: { domains: ['sensor'], keys: ['replace_by_date_utc_secs'], deviceClasses: ['date'], patterns: [/replace_by$/] },
    // Only a real previous-peak sensor: Starling's CO sensor is the level now (co_level, below).
    co_peak: { domains: ['sensor'], keys: ['co_previous_peak'], units: ['ppm'], patterns: [/co_previous_peak$/, /_peak$/], names: [/peak/i] },
    co_level: {
      domains: ['sensor'],
      deviceClasses: ['carbon_monoxide'],
      units: ['ppm'],
      patterns: [/carbon_monoxide_concentration$/, /co_level$/],
      filter: (c) => !/peak/.test(c.objectId) && c.reg?.translation_key !== 'co_previous_peak',
    },
    manual_test: { domains: ['sensor'], keys: ['latest_manual_test_end_utc_secs'], patterns: [/last_manual_test$/] },
    removed: { domains: ['binary_sensor'], keys: ['removed_from_base'], patterns: [/removed_from_base$/] },
    pathlight: { domains: ['switch'], keys: ['night_light_enable'], patterns: [/_pathlight$/] },
    pathlight_always: { domains: ['switch'], keys: ['night_light_continuous'], patterns: [/pathlight_always_on$/] },
    nightly_promise: { domains: ['switch'], keys: ['ntp_green_led_enable'], patterns: [/nightly_promise$/] },
    heads_up: { domains: ['switch'], keys: ['heads_up_enable'], patterns: [/_heads_up$/] },
    steam_check: { domains: ['switch'], keys: ['steam_detection_enable'], patterns: [/steam_check$/] },
    brightness: { domains: ['select'], keys: ['night_light_brightness'], patterns: [/night_light_brightness$/] },
  };

  /** The integration's self-test sensors that are enabled, by translation key. */
  private componentTests: Array<{ id: string; what: string }> = [];
  private guided?: { start: number; seen?: number; done?: 'pass' | 'timeout'; at?: number };
  /** The alarm that just ended, while the ring pulses green. */
  private cleared?: { hazard: Hazard; level: Level; until: number };
  /** The top level and hazard last seen, to notice an alarm ending. */
  private lastTop?: { level: Level; hazard?: Hazard };
  /** The manual-test timestamp when a guided test started (a new one means the test ran). */
  private testMark?: string;
  /** When an outage reaches 48 hours, so the card turns the ring yellow then. */
  private offlineDue?: number;
  private timers = new Set<ReturnType<typeof setTimeout>>();

  static getConfigElement() {
    return document.createElement('nest-protect-card-editor');
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    return stubFor(hass, PLATFORMS, (d) => PROTECT.test(`${d.model} ${d.modelId} ${d.name}`));
  }

  getCardSize(): number {
    return 7;
  }

  protected demoFixture() {
    return nestProtectFixture({ simulate: true });
  }

  protected hasPower(): boolean {
    return false;
  }

  protected isOn(): boolean {
    return this.mode() !== 'offline';
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    return findProtects(h)[0];
  }

  protected afterResolve(h: HomeAssistant): void {
    this.componentTests = [];
    if (!this.deviceId) return;
    for (const e of Object.values(h.entities ?? {})) {
      if (e.device_id !== this.deviceId || !e.translation_key || !h.states[e.entity_id]) continue;
      const what = COMPONENT_TESTS[e.translation_key];
      if (what) this.componentTests.push({ id: e.entity_id, what });
    }
  }

  protected extraWatched(): string[] {
    return this.componentTests.map((t) => t.id);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    for (const t of this.timers) clearTimeout(t);
    this.timers.clear();
  }

  /** Re-render after `ms` (a guided test's window ending on its own). */
  private later(ms: number): void {
    const t = setTimeout(() => {
      this.timers.delete(t);
      this.bump();
    }, ms);
    this.timers.add(t);
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    this.trackGuidedTest();
    this.trackClearing();
    this.trackOffline();
  }

  /** Re-render when an outage reaches 48 hours, the moment the ring turns yellow. */
  private trackOffline(): void {
    const since = this.offlineSince();
    const due = since === undefined ? undefined : since + OFFLINE_YELLOW_MS;
    if (due === this.offlineDue) return;
    this.offlineDue = due;
    if (due !== undefined && due > Date.now()) this.later(due - Date.now() + 100);
  }

  /** An emergency or Heads-Up that has just ended: the ring pulses green for a while. */
  private trackClearing(): void {
    if (!this.ent('smoke') || this.offline()) {
      this.lastTop = undefined;
      return;
    }
    const m = this.mode();
    const level: Level = m === 'emergency' ? 'emergency' : m === 'heads_up' ? 'warning' : m === 'testing' ? 'testing' : 'ok';
    const prev = this.lastTop;
    this.lastTop = { level, hazard: this.hazards()[0] };
    if (prev && (prev.level === 'emergency' || prev.level === 'warning') && level === 'ok' && prev.hazard) {
      this.cleared = { hazard: prev.hazard, level: prev.level, until: Date.now() + CLEARED_MS };
      this.later(CLEARED_MS + 100);
    } else if (level !== 'ok') {
      this.cleared = undefined;
    }
  }

  private clearing(): { hazard: Hazard; level: Level } | undefined {
    const c = this.cleared;
    return c && Date.now() < c.until ? c : undefined;
  }

  // ---- state -------------------------------------------------------------------------------------

  private level(h: 'smoke' | 'co'): Level {
    const st = this.st(h === 'smoke' ? 'smoke_state' : 'co_state');
    if (st && (LEVELS as string[]).includes(st)) return st as Level;
    // No alarm-state sensor (older integration, a HomeKit bridge): the binary sensor is on in an alarm.
    return this.st(h) === 'on' ? 'emergency' : 'ok';
  }

  private levels(): Record<Hazard, Level> {
    return { smoke: this.level('smoke'), co: this.level('co'), heat: this.st('heat') === 'on' ? 'emergency' : 'ok' };
  }

  private offline(): boolean {
    const s = this.ent('smoke');
    if (!isAvailable(s)) return true;
    return this.st('online') === 'off';
  }

  /** When Nest last heard from the Protect, if it is offline but Home Assistant still has its last report. */
  private offlineSince(): number | undefined {
    if (!isAvailable(this.ent('smoke')) || this.st('online') !== 'off') return undefined;
    const t = Date.parse(this.ent('online')?.last_changed ?? '');
    return Number.isFinite(t) ? t : undefined;
  }

  private mode(): Mode {
    if (!this.ent('smoke') || this.offline()) return 'offline';
    const top = Math.max(...Object.values(this.levels()).map((l) => RANK[l]));
    return top === 3 ? 'emergency' : top === 2 ? 'heads_up' : top === 1 ? 'testing' : 'standby';
  }

  /** The hazards at the current alarm level, most serious first (CO before smoke before heat when both sound). */
  private hazards(): Hazard[] {
    const lv = this.levels();
    const m = this.mode();
    const want: Level | undefined = m === 'emergency' ? 'emergency' : m === 'heads_up' ? 'warning' : m === 'testing' ? 'testing' : undefined;
    if (!want) return [];
    return (['co', 'smoke', 'heat'] as Hazard[]).filter((h) => lv[h] === want);
  }

  private hushed(): boolean {
    return this.st('hushed') === 'on';
  }

  private wired(): boolean {
    const dev = this.deviceId ? this.h?.devices?.[this.deviceId] : undefined;
    if (dev?.hw_version) return dev.hw_version.toLowerCase() === 'wired';
    return !!this.ent('line_power');
  }

  private batteryLow(): boolean {
    if (this.st('battery_health') === 'on') return true;
    const p = this.num('battery');
    return p !== undefined && p <= 15;
  }

  private replaceBy(): Date | undefined {
    const s = this.st('replace_by');
    if (!s || !/^\d{4}-\d{2}-\d{2}/.test(s)) return undefined;
    const [y, m, d] = s.slice(0, 10).split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  private failedTests(): string[] {
    const h = this.h;
    return this.componentTests.filter((t) => h?.states[t.id]?.state === 'on').map((t) => t.what);
  }

  /**
   * Whether the Protect glows yellow for attention. Google: "When a problem is
   * identified during Self Test, Protect uses its yellow light to communicate
   * that it requires attention": low batteries, a failed self-test, expiring or
   * expired, or offline.
   */
  private needsAttention(): boolean {
    if (this.batteryLow() || this.failedTests().length) return true;
    const rb = this.replaceBy();
    if (rb && rb.getTime() - Date.now() < REPLACE_WARN_DAYS * 86_400_000) return true;
    const since = this.offlineSince();
    return since !== undefined && Date.now() - since >= OFFLINE_YELLOW_MS;
  }

  /**
   * The room, as the integrations name the device: "Nest Protect (Hallway)"
   * (Nest Protect), or "Hallway(Downstairs Hallway)" (Starling: Nest's room,
   * then your own label). Without brackets, the area, else the device name;
   * no label when there is neither.
   */
  private deviceNames(): { label?: string; before?: string } {
    const h = this.h;
    const dev = this.deviceId ? h?.devices?.[this.deviceId] : undefined;
    const name = dev?.name_by_user || dev?.name || '';
    const m = /^(.*?)\s*\(([^)]+)\)\s*$/.exec(name);
    if (m) return { label: m[2].trim(), before: m[1].trim() };
    const area = dev?.area_id ? h?.areas?.[dev.area_id]?.name : undefined;
    return { label: area || name.replace(/nest protect/i, '').trim() || undefined };
  }

  /** The room to show: the label in brackets ("Downstairs Hallway", or "Hallway" from "Nest Protect (Hallway)"). */
  private room(): string {
    return this.deviceNames().label ?? t('here');
  }

  /**
   * The room the Protect speaks: the one Nest knows it by. That is the name
   * before the brackets in Starling's "Hallway(Downstairs Hallway)", or the
   * one in the brackets in "Nest Protect (Hallway)".
   */
  private spokenRoom(): string {
    const n = this.deviceNames();
    return n.before && !/nest protect/i.test(n.before) ? n.before : (n.label ?? '');
  }

  private hazardName(z: Hazard, long = false): string {
    return z === 'co' ? (long ? t('carbon monoxide') : 'CO') : z === 'smoke' ? t('smoke') : t('heat');
  }

  private monthYear(d: Date): string {
    try {
      return d.toLocaleDateString(this.h?.locale?.language || undefined, { month: 'short', year: 'numeric' });
    } catch {
      return `${d.getMonth() + 1}/${d.getFullYear()}`;
    }
  }

  private clock(ms: number): string {
    try {
      return new Date(ms).toLocaleTimeString(this.h?.locale?.language || undefined, { hour: 'numeric', minute: '2-digit' });
    } catch {
      return new Date(ms).toTimeString().slice(0, 5);
    }
  }

  // ---- guided test --------------------------------------------------------------------------------

  private trackGuidedTest(): void {
    const g = this.guided;
    if (!g) return;
    const now = Date.now();
    if (g.done) {
      if (now - (g.at ?? now) > RESULT_MS) this.guided = undefined;
      return;
    }
    const testing = Object.values(this.levels()).includes('testing');
    const mark = this.st('manual_test');
    if (testing && !g.seen) g.seen = now;
    // Done once the test has been seen and has ended, or a new manual-test time has arrived.
    if ((g.seen && !testing) || (mark && this.testMark !== undefined && mark !== this.testMark && Date.parse(mark) > g.start)) {
      g.done = 'pass';
      g.at = now;
      this.later(RESULT_MS + 100);
    } else if (!g.seen && now - g.start > GUIDED_WINDOW_MS) {
      g.done = 'timeout';
      g.at = now;
      this.later(RESULT_MS + 100);
    }
  }

  private guidedRunning(): boolean {
    return !!this.guided && !this.guided.done;
  }

  private guidedTest(): void {
    if (this.guidedRunning()) {
      this.guided = undefined;
    } else {
      this.guided = { start: Date.now() };
      this.testMark = this.st('manual_test') ?? '';
      this.later(GUIDED_WINDOW_MS + 200);
    }
    this.bump();
  }

  // ---- the light ring -------------------------------------------------------------------------------

  /**
   * The light ring, as Google's help and the back label describe it: pulsing
   * red in an emergency and pulsing yellow for a Heads-Up (both keep pulsing
   * when silenced), pulsing blue for a manual test, pulsing green as an alarm
   * clears, and yellow while the Protect needs attention. Otherwise it is
   * dark. The green Nightly Promise and the white Pathlight come only when the
   * room goes dark, which Home Assistant can't see, so the card doesn't draw them.
   */
  private ring(): RingLook {
    const m = this.mode();
    if (m === 'emergency') return { color: 'red', pattern: 'pulse', period: 1.6 };
    if (m === 'heads_up') return { color: 'yellow', pattern: 'pulse', period: 2.4 };
    if (m === 'testing') return { color: 'blue', pattern: 'pulse', period: 2 };
    if (m === 'standby' && this.clearing()) return { color: 'green', pattern: 'pulse', period: 2.4 };
    // Needs attention: slower and softer than a Heads-Up, so the two read apart. Google gives neither speed.
    if ((m === 'standby' || this.offlineSince() !== undefined) && this.needsAttention()) {
      return { color: 'yellow', pattern: 'pulse', period: 4, level: 0.85 };
    }
    return { color: 'white', pattern: 'off' };
  }

  // ---- header / stats / alerts ------------------------------------------------------------------------

  protected statusText(): string {
    if (!this.ent('smoke')) return t('Not found');
    const m = this.mode();
    const z = this.hazards();
    // The hazards as a list in the user's language: "CO and smoke".
    // "and" in the language the words are in: the user's own variant of it (en-GB's "smoke and heat"), or the cards'
    // language when theirs has no translation
    const lang = language();
    const tag = locale().toLowerCase().startsWith(lang.split('-')[0].toLowerCase()) ? locale() : lang;
    const hazards = new Intl.ListFormat(tag, { type: 'conjunction' }).format(z.map((x) => this.hazardName(x)));
    switch (m) {
      case 'offline':
        return this.st('smoke') === 'unknown' ? t('Waiting for the first report') : t('Offline');
      case 'emergency':
        return this.hushed() ? t('Emergency · {hazards} · hushed', { hazards }) : t('Emergency · {hazards}', { hazards });
      case 'heads_up':
        // Heads-Up is Nest's name for its early warning: it stays as Google writes it.
        return this.hushed() ? t('Heads-Up · {hazards} · hushed', { hazards }) : t('Heads-Up · {hazards}', { hazards });
      case 'testing':
        return t('Testing');
    }
    if (this.guidedRunning()) return t('Test · waiting for the Protect');
    const parts = [this.needsAttention() ? t('Needs attention') : t('All clear')];
    if (this.ent('line_power')) parts.push(this.st('line_power') === 'off' ? t('on batteries') : t('wired'));
    return parts.join(' · ');
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    if (!this.ent('smoke')) return out;
    const m = this.mode();
    const room = this.deviceNames().label;
    const z = this.hazards();
    const peak = this.num('co_peak');
    const level = this.num('co_level');
    if (m === 'emergency') {
      if (z.includes('co')) {
        out.push({
          icon: mdiMoleculeCo,
          tone: 'error',
          text: !room
            ? peak
              ? t(
                  "Emergency: carbon monoxide (peak {ppm} ppm). Get everyone into fresh air and call the fire department; don't go back in until it's checked.",
                  { ppm: this.fmt(peak) },
                )
              : level
                ? t(
                    "Emergency: carbon monoxide ({ppm} ppm now). Get everyone into fresh air and call the fire department; don't go back in until it's checked.",
                    { ppm: this.fmt(level) },
                  )
                : t("Emergency: carbon monoxide. Get everyone into fresh air and call the fire department; don't go back in until it's checked.")
            : peak
              ? t(
                  "Emergency: carbon monoxide in the {room} (peak {ppm} ppm). Get everyone into fresh air and call the fire department; don't go back in until it's checked.",
                  { room, ppm: this.fmt(peak) },
                )
              : level
                ? t(
                    "Emergency: carbon monoxide in the {room} ({ppm} ppm now). Get everyone into fresh air and call the fire department; don't go back in until it's checked.",
                    { room, ppm: this.fmt(level) },
                  )
                : t(
                    "Emergency: carbon monoxide in the {room}. Get everyone into fresh air and call the fire department; don't go back in until it's checked.",
                    { room },
                  ),
        });
      }
      if (z.includes('smoke') || z.includes('heat')) {
        out.push({
          icon: z.includes('smoke') ? mdiSmokeDetectorVariantAlert : mdiFire,
          tone: 'error',
          text: !room
            ? z.includes('smoke')
              ? t("Emergency: smoke. If there's a fire, get everyone out and call the fire department from outside.")
              : t("Emergency: heat. If there's a fire, get everyone out and call the fire department from outside.")
            : z.includes('smoke')
              ? t("Emergency: smoke in the {room}. If there's a fire, get everyone out and call the fire department from outside.", { room })
              : t("Emergency: heat in the {room}. If there's a fire, get everyone out and call the fire department from outside.", { room }),
        });
      }
    } else if (m === 'heads_up') {
      out.push({
        icon: z.includes('co') ? mdiMoleculeCo : mdiSmokeDetectorVariantAlert,
        tone: 'warn',
        text: !room
          ? z.includes('co')
            ? t('Heads-Up: carbon monoxide is building up. Open windows, turn off fuel-burning appliances and get fresh air.')
            : t("Heads-Up: there's smoke, not yet at alarm level. Find what's causing it. Pressing the Protect's button hushes a Heads-Up.")
          : z.includes('co')
            ? t('Heads-Up: carbon monoxide is building up in the {room}. Open windows, turn off fuel-burning appliances and get fresh air.', { room })
            : t("Heads-Up: there's smoke in the {room}, not yet at alarm level. Find what's causing it. Pressing the Protect's button hushes a Heads-Up.", { room }),
      });
    } else if (m === 'testing') {
      out.push({
        icon: ICON_INFO,
        tone: 'info',
        text: this.guidedRunning()
          ? t('Test received: the Protect is running its Safety Checkup. The horn sounds, and every Protect in the home speaks.')
          : t('The Protect is running a manual test (Safety Checkup).'),
      });
    } else if (m === 'offline') {
      out.push({
        icon: mdiWifiOff,
        tone: 'warn',
        text: t(
          "The Protect isn't reporting to Nest, so this card can't see it. It still detects and sounds on its own; after 48 hours without the internet it glows yellow.",
        ),
      });
    }
    if (this.hushed() && (m === 'emergency' || m === 'heads_up')) {
      out.push({
        icon: mdiVolumeOff,
        tone: 'info',
        text:
          m === 'emergency'
            ? t('Hushed: the horn is silenced and the ring keeps pulsing red. It sounds again if the smoke or CO gets worse.')
            : t('Hushed: the Heads-Up is silenced and the ring keeps pulsing yellow. The alarm still sounds if levels reach an emergency.'),
      });
    }
    const g = this.guided;
    if (g && m !== 'testing' && m !== 'emergency') {
      if (!g.done) {
        out.push({
          icon: mdiGestureTapButton,
          tone: 'info',
          // "Press to test" is what the Protect says; a Protect speaks the user's language, so it is translated with the rest.
          text: t('Press the button on the Protect, and press it again when it says "Press to test". The card waits up to 2 minutes for the test.'),
        });
      } else if (g.done === 'pass') {
        out.push({
          icon: ICON_INFO,
          tone: 'info',
          text: t('Test passed at {time}: the Protect reported its test to Home Assistant.', { time: this.clock(g.at ?? Date.now()) }),
        });
      } else {
        out.push({ icon: ICON_WARN, tone: 'warn', text: t("No test reached Home Assistant. If the Protect tested, check its Wi-Fi; if it didn't, check its batteries and power.") });
      }
    }
    if (this.wired() && this.st('line_power') === 'off') {
      out.push({ icon: mdiPowerPlugOff, tone: 'warn', text: t('No line power: the Protect is running on its backup batteries.') });
    }
    if (this.batteryLow()) {
      const p = this.num('battery');
      out.push({ icon: mdiBatteryAlertVariantOutline, tone: 'warn', text: this.batteryText(p === undefined ? undefined : this.fmt(p)) });
    }
    if (this.st('removed') === 'on') out.push({ icon: ICON_WARN, tone: 'warn', text: t('The Protect is off its mounting plate.') });
    const failed = this.failedTests();
    if (failed.length) {
      out.push({ icon: ICON_WARN, tone: 'warn', text: t('Self-test problem: {parts}.', { parts: failed.map((w) => t(w)).join(', ') }) });
    }
    const rb = this.replaceBy();
    if (rb) {
      const days = (rb.getTime() - Date.now()) / 86_400_000;
      if (days < 0) {
        out.push({
          icon: mdiCalendarClock,
          tone: 'error',
          text: t('Expired {date}, 10 years after it was made. It chirps twice a minute until you replace it.', { date: this.monthYear(rb) }),
        });
      } else if (days < REPLACE_WARN_DAYS) {
        out.push({ icon: mdiCalendarClock, tone: 'warn', text: t('Replace the Protect by {date}, 10 years after it was made.', { date: this.monthYear(rb) }) });
      }
    }
    return out;
  }

  /**
   * Low batteries: a wired Protect takes 3 AA as its backup, a battery-powered one 6. A sentence for each
   * count, so each language can give the batteries the form that count takes.
   */
  private batteryText(pct: string | undefined): string {
    if (this.wired()) {
      return pct !== undefined
        ? t('Batteries low ({pct} %). Replace them soon with 3 Energizer Ultimate Lithium AA (L91), the only ones Google approves.', { pct })
        : t('Batteries low. Replace them soon with 3 Energizer Ultimate Lithium AA (L91), the only ones Google approves.');
    }
    return pct !== undefined
      ? t('Batteries low ({pct} %). Replace them soon with 6 Energizer Ultimate Lithium AA (L91), the only ones Google approves.', { pct })
      : t('Batteries low. Replace them soon with 6 Energizer Ultimate Lithium AA (L91), the only ones Google approves.');
  }

  protected stats(): StatItem[] {
    const out: StatItem[] = [];
    const lv = this.levels();
    const off = this.mode() === 'offline';
    // Heads-Up is Nest's name for its early warning: kept as Google writes it.
    const word: Record<Level, string> = { ok: t('OK'), testing: t('Testing'), warning: 'Heads-Up', emergency: t('Emergency') };
    const tone = (l: Level): StatItem['tone'] => (l === 'emergency' ? 'error' : l === 'warning' ? 'warn' : l === 'ok' ? 'good' : undefined);
    out.push({
      key: 'smoke',
      icon: mdiSmokeDetectorVariant,
      label: t('Smoke'),
      value: off ? '—' : word[lv.smoke],
      sub: this.ent('steam_check') ? (this.st('steam_check') === 'on' ? t('Steam Check on') : t('Steam Check off')) : undefined,
      tone: off ? undefined : tone(lv.smoke),
      entity: this.eid('smoke_state') ?? this.eid('smoke'),
    });
    if (this.ent('co')) {
      const peak = this.num('co_peak');
      const level = this.num('co_level');
      const subs = [
        level !== undefined ? t('{ppm} ppm now', { ppm: this.fmt(level) }) : '',
        peak !== undefined ? t('Peak {ppm} ppm', { ppm: this.fmt(peak) }) : '',
      ].filter(Boolean);
      out.push({
        key: 'co',
        icon: mdiMoleculeCo,
        label: 'CO',
        value: off ? '—' : word[lv.co],
        sub: subs.length ? subs.join(' · ') : undefined,
        tone: off ? undefined : tone(lv.co),
        entity: this.eid('co_state') ?? this.eid('co'),
      });
    }
    if (this.ent('battery') || this.ent('battery_health')) {
      const p = this.num('battery');
      const low = this.batteryLow();
      out.push({
        key: 'battery',
        icon: low ? mdiBatteryAlertVariantOutline : mdiBattery,
        label: t('Battery'),
        value: p !== undefined ? this.fmt(p) : low ? t('Low') : t('OK'),
        unit: p !== undefined ? '%' : undefined,
        sub: this.st('battery_health') === 'on' ? t('Replace soon') : this.wired() ? t('3 × AA backup') : t('6 × AA'),
        tone: low ? 'warn' : undefined,
        entity: this.eid('battery') ?? this.eid('battery_health'),
      });
    }
    if (this.ent('line_power')) {
      const on = this.st('line_power') !== 'off';
      out.push({
        key: 'power',
        icon: on ? mdiPowerPlug : mdiPowerPlugOff,
        label: tx('supply', 'Power'),
        value: on ? t('Wired') : t('Batteries'),
        sub: on ? '120 V' : t('No line power'),
        tone: on ? undefined : 'warn',
        entity: this.eid('line_power'),
      });
    }
    const rb = this.replaceBy();
    if (rb) {
      const days = (rb.getTime() - Date.now()) / 86_400_000;
      out.push({
        key: 'life',
        icon: mdiCalendarClock,
        label: t('Replace by'),
        value: this.monthYear(rb),
        sub: t('10-year life'),
        tone: days < 0 ? 'error' : days < REPLACE_WARN_DAYS ? 'warn' : undefined,
        entity: this.eid('replace_by'),
      });
    }
    return out;
  }

  // ---- stage -------------------------------------------------------------------------------------

  private view(): NestView {
    const m = this.mode();
    const lv = this.levels();
    // Smoke drifting along the ceiling: a light haze for a Heads-Up, thicker in an emergency.
    const smoke = m === 'offline' ? 0 : lv.smoke === 'emergency' ? 1 : lv.smoke === 'warning' ? 0.45 : 0;
    const power = !this.wired() || m === 'offline' ? undefined : this.st('line_power') === 'off' ? 'battery' : 'on';
    return { ring: this.ring(), power, smoke, heat: lv.heat === 'emergency' ? 1 : 0, dark: this.dark };
  }

  protected renderStage() {
    return renderNest(this.view(), this.uid);
  }

  protected renderOverlay() {
    if (!this.ent('smoke')) return nothing;
    const m = this.mode();
    const z = this.hazards();
    const lv = this.levels();
    const room = this.room();
    const attention = m === 'standby' && this.needsAttention();
    const big =
      m === 'emergency'
        ? t('Emergency')
        : m === 'heads_up'
          ? 'Heads-Up'
          : m === 'testing'
            ? t('Testing')
            : m === 'offline'
              ? t('Offline')
              : attention
                ? t('Needs attention')
                : t('All clear');
    const cls = m === 'emergency' ? 'alarm' : m === 'heads_up' || attention ? 'warn' : m === 'offline' ? 'dim' : '';
    // Each sensor's level after its name: "Smoke OK · CO alarm".
    const word: Record<Level, string> = { ok: t('OK'), testing: t('testing'), warning: 'Heads-Up', emergency: t('alarm') };
    const cap2 = m === 'offline' ? t('No reports') : t('Smoke {smoke} · CO {co}', { smoke: word[lv.smoke], co: word[lv.co] });
    // What the Protect says, in its own words (back label and Google's help). It names the room only when it
    // is one of Nest's standard rooms.
    const spoken = this.spokenRoom().toLowerCase();
    const said = language() === 'en' && SPOKEN_ROOMS.has(spoken) ? spoken : undefined;
    const cleared = m === 'standby' ? this.clearing() : undefined;
    let voice: string | undefined;
    let note: string | undefined;
    if ((m === 'emergency' || m === 'heads_up') && this.hushed()) {
      // Google's wording for a silenced Heads-Up or Emergency: "(Smoke or carbon monoxide) alarm silenced."
      voice = z[0] === 'co' ? t('Carbon monoxide alarm silenced.') : t('Smoke alarm silenced.');
    } else if (m === 'emergency') {
      voice = this.emergencySays(z[0], said);
    } else if (m === 'heads_up') {
      voice = this.headsUpSays(z[0], said);
    } else if (m === 'testing') {
      note = t('Safety Checkup · the horn sounds');
    } else if (cleared?.level === 'emergency') {
      if (cleared.hazard === 'co') {
        voice = said ? t('The carbon monoxide alarm is over in the {room}.', { room: said }) : t('The carbon monoxide alarm is over.');
      } else {
        voice = said ? t('The smoke alarm is over in the {room}.', { room: said }) : t('The smoke alarm is over.');
      }
    }
    const sounding = (m === 'emergency' && !this.hushed()) || m === 'testing';
    return html`<div class="hero left">
        <div class="big ${cls}">${big}</div>
        <div class="cap">${room}</div>
        <div class="cap2">${cap2}</div>
      </div>
      ${voice || note
        ? html`<div class="np-voice ${sounding ? 'alarm' : ''} ${z[0] === 'co' ? 'co' : ''}">
            ${icon(sounding ? mdiVolumeHigh : mdiAccountVoice)}<span
              >${voice ? html`<q>${voice}</q>` : note}${m === 'emergency' && sounding ? html`<br />${t('Horn · 85 dB')}` : nothing}</span
            >
          </div>`
        : nothing}`;
  }

  /** What the Protect says in an emergency, with the room when it names one. */
  private emergencySays(h: Hazard, room: string | undefined): string {
    if (h === 'co') {
      return room
        ? t("Emergency. There's carbon monoxide in the {room}. Move to fresh air.", { room })
        : t("Emergency. There's carbon monoxide. Move to fresh air.");
    }
    if (h === 'smoke') return room ? t("Emergency. There's smoke in the {room}.", { room }) : t("Emergency. There's smoke.");
    return room ? t("Emergency. There's heat in the {room}.", { room }) : t("Emergency. There's heat.");
  }

  /** What the Protect says for a Heads-Up, with the room when it names one. Only smoke and CO have one; heat doesn't. */
  private headsUpSays(h: Hazard, room: string | undefined): string {
    if (h === 'co') return room ? t("Heads-Up. There's carbon monoxide in the {room}.", { room }) : t("Heads-Up. There's carbon monoxide.");
    return room
      ? t("Heads-Up. There's smoke in the {room}. The alarm may sound.", { room })
      : t("Heads-Up. There's smoke. The alarm may sound.");
  }

  // ---- controls ------------------------------------------------------------------------------------

  protected renderControls() {
    const chip = (role: Role, label: string, ic: string, title: string) => {
      const e = this.ent(role);
      if (!e) return nothing;
      const on = this.pending(role, e.state === 'on');
      return html`<button class="chip ${on ? 'on' : ''}" title=${title} ?disabled=${!isAvailable(e)} @click=${() => this.toggle(role, !on)}>
        ${icon(ic)} ${label} <span class="state">${on ? t('On') : t('Off')}</span>
      </button>`;
    };
    const running = this.guidedRunning();
    const pathOn = this.st('pathlight') === 'on';
    const levels: SegmentOption[] = [
      { value: 'low', label: t('Low') },
      { value: 'medium', label: t('Medium') },
      { value: 'high', label: t('High') },
    ];
    // Pathlight, Nightly Promise, Heads-Up and Steam Check are Nest's names for its features: kept as Google writes them.
    return html`<div class="chips">
        ${chip('pathlight', 'Pathlight', mdiLightbulbNightOutline, t('A soft white light when you walk under the Protect in the dark (for 5 s, or 10 s on a wired Protect)'))}
        ${pathOn ? chip('pathlight_always', t('Always on'), mdiLightbulbOnOutline, t('Wired Protects: keep the Pathlight on whenever the room is dark')) : nothing}
        ${chip('nightly_promise', 'Nightly Promise', mdiLedOn, t('A brief green glow when you turn the lights off: batteries, sensors and Wi-Fi are fine (yellow if something needs attention)'))}
        ${chip('heads_up', 'Heads-Up', mdiSmokeDetectorVariant, t('A spoken early warning when smoke or CO starts to rise, before the alarm'))}
        ${chip('steam_check', 'Steam Check', mdiPotSteamOutline, t('Uses the humidity sensor to tell steam from smoke'))}
        <button class="chip ${running ? 'on' : ''}" title=${t("Watch for the Protect's test while you press its button twice")} @click=${() => this.guidedTest()}>
          ${icon(mdiGestureTapButton)} ${running ? t('Cancel test') : tx('action', 'Test')}
          ${running ? html`<span class="state">${this.guided?.seen ? t('Testing') : t('Waiting')}</span>` : nothing}
        </button>
      </div>
      ${this.ent('brightness') && pathOn
        ? html`<div class="row">
            <div class="row-head"><span>${t('Pathlight brightness')}</span></div>
            <aa-segmented
              .options=${levels}
              .value=${this.pending('brightness', this.st('brightness') ?? '')}
              label=${t('Pathlight brightness')}
              @value-changed=${(e: CustomEvent) => this.setBrightness(e.detail.value as string)}
            ></aa-segmented>
          </div>`
        : nothing}`;
  }

  private toggle(role: Role, on: boolean): void {
    const id = this.eid(role);
    if (!id) return;
    this.setPending(role, on);
    void this.call('switch', on ? 'turn_on' : 'turn_off', { entity_id: id });
  }

  private setBrightness(option: string): void {
    const id = this.eid('brightness');
    if (!id) return;
    this.setPending('brightness', option);
    void this.call('select', 'select_option', { entity_id: id, option });
  }
}
