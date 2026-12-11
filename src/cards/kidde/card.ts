import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues } from 'lit';
// Icons not in shared/icons.ts are imported straight from @mdi/js (tree-shaken the same way).
import {
  mdiBattery,
  mdiBatteryAlertVariantOutline,
  mdiBellRingOutline,
  mdiCalendarClock,
  mdiGestureTapHold,
  mdiPowerPlug,
  mdiPowerPlugOff,
  mdiThermometer,
  mdiThermometerAlert,
  mdiVolumeHigh,
  mdiVolumeOff,
} from '@mdi/js';
import { ApplianceCard, ICON_INFO, ICON_WARN, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import type { RoleSpecs } from '../../shared/discovery';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { icon } from '../../shared/controls';
import { isAvailable, type HassEntity, type HomeAssistant } from '../../ha-types';
import { msg, t, tx } from '../../i18n';
import { VB, kiddeStageStyles, renderKidde, type KiddeView } from './render';
import { kiddeFixture } from './fixture';

type Role =
  | 'alarm'
  | 'test'
  | 'hush'
  | 'battery'
  | 'battery_low'
  | 'problem'
  | 'tamper'
  | 'connectivity'
  | 'power'
  | 'temperature';

export interface KiddeConfig extends BaseConfig {
  /** Date code from the back label (or the install date). Kidde and the NFPA say to replace the alarm 10 years later. */
  date_code?: string | Date;
}

/** What the alarm is doing, as far as Home Assistant can tell. */
type Mode = 'offline' | 'standby' | 'alarm' | 'sounding' | 'test';

/** HD135F: "135ºF fixed temperature only" (user guide §1). */
const TRIP_F = 135;
/** UL maximum ambient at the ceiling (user guide §1, §6: false alarms above it). */
const MAX_AMBIENT_F = 100;
/**
 * The bridge only says "an alarm on the interconnect is sounding". A wall
 * sensor reading this warm or warmer counts as evidence that the heat is
 * here; it reads lower than the ceiling, so the bar sits well under 135 °F.
 */
const HOT_HERE_F = 120;
/** A guided test waits this long for the alarm to reach Home Assistant. */
const GUIDED_WINDOW_MS = 120_000;
/** Results of a test stay on the card this long. */
const RESULT_MS = 60_000;
/** A test started from a smart alarm's test button counts as running for this long. */
const REMOTE_TEST_MS = 20_000;
/** The alarm's TEST button as printed on it: the card's sentences name it, and it stays as printed in every language. */
const TEST_LABEL = 'TEST';

/** Object ids and device classes that are never the alarm signal itself. */
const NOT_ALARM =
  /battery|tamper|cover|online|offline|connect|node_status|firmware|update|end_of_life|eol|replace|fault|malfunction|idle|power|test|hush|identif|locate|lost|reset|signal|ping|co_alarm|hardwire_co|carbon_monoxide|water|freeze|leak|motion|occupancy/;
const NOT_ALARM_CLASS = [
  'battery',
  'battery_charging',
  'tamper',
  'connectivity',
  'update',
  'power',
  'plug',
  'running',
  'moving',
  'light',
  'carbon_monoxide',
  'moisture',
  'cold',
  'motion',
  'occupancy',
  'presence',
  'vibration',
];
/**
 * Temperature sensors that don't measure the room air, by entity ID: electronics (a Tesla Wall
 * Connector's MCU, PCB and handle), appliances, water and heating (ViCare's supply, return, boiler,
 * DHW and heat-pump readings), EV chargers, the weather and set points. Diagnostic entities are
 * skipped too. A few short words count only whole, so "spare room", "home theater" and "Chandler"
 * aren't caught by spa, heater and handle.
 */
const NOT_ROOM_TEMP = new RegExp(
  [
    'cpu|chip|soc|processor|board|internal|battery|device_temp|mcu|pcb|heat_?sink',
    'freezer|fridge|refrigerator|oven|cooler|probe',
    'water|pool|hot_?tub|dhw|boiler(?!_room)|furnace(?!_room)|supply|return|exhaust|extract|flue|buffer|solar_|collector',
    'compressor|condenser|evaporator|inverter|charger|connector|evse|wallbox',
    'outdoor|outside|dew|feels|apparent|forecast|setpoint|setting|target',
    '(^|_)(spa|heaters?|handle)(_|\\d|$)',
  ].join('|'),
);
/** Smart smoke alarms that bridge the interconnect sit in another room, so their own temperature isn't used. */
const SMART_ALARM_PLATFORMS = ['kidde', 'kidde_homesafe'];
/** Words in a device name that say nothing about where it is. */
const GENERIC_WORDS = new Set([
  'zooz', 'zen16', 'zen17', 'zen55', 'kidde', 'ecolink', 'ring', 'relay', 'universal', 'smoke', 'heat', 'alarm', 'listener',
  'detector', 'sensor', 'node', 'input', 'firefighter', 'homesafe', 'the', 'module', 'contact', 'zwave', 'wave', 'signal',
]);
/**
 * Devices made to pass on a hardwired alarm's interconnect signal, which they report as smoke: the
 * Zooz ZEN55 DC Signal Sensor (and ZEN55 LR) on the interconnect wire, and the Ecolink FireFighter
 * listener (FF-ZWAVE5).
 */
const ALARM_BRIDGE_MODEL = /zen\s*55|ff-?zwave|firefighter/i;
/**
 * Input and relay modules whose inputs can be set to "Heat alarm", so their "Overheat detected" is a
 * wired heat alarm: the Zooz ZEN16 Multirelay and ZEN17 Universal Relay. Other devices (water valves
 * such as the Zooz Titan, smart plugs, dimmers, thermostats) report their own overheating the same way.
 */
const ALARM_INPUT_MODEL = /zen\s*1[67]\b|multi\s*relay|universal relay/i;
/** A device named after a heat alarm: "Heat Alarm", "Garage Heat Detector", "Heat Sensor", "HD135F". */
const HEAT_ALARM_NAME = /\bheat\s*(alarm|detector|sensor)|\bhd135/i;
/**
 * Words that put a sensor in a room. A sensor named for a room the alarm isn't in ("Basement
 * Temperature" for a garage alarm) is skipped even in the same area: areas often span several rooms,
 * and in a fire, air from the wrong room would wrongly say the heat is somewhere else.
 */
const ROOM_WORDS = new Set([
  'basement', 'cellar', 'crawlspace', 'crawl', 'utility', 'mechanical', 'boiler', 'furnace', 'attic', 'loft', 'kitchen',
  'pantry', 'bedroom', 'nursery', 'office', 'study', 'den',
  'living', 'lounge', 'family', 'dining', 'hall', 'hallway', 'landing', 'stairs', 'stairway', 'upstairs', 'downstairs',
  'bathroom', 'laundry', 'mudroom', 'foyer', 'entry', 'entryway', 'porch', 'deck', 'patio', 'yard', 'garden', 'shed',
  'workshop', 'barn', 'garage', 'closet', 'playroom', 'gym', 'sunroom', 'library', 'outdoor', 'outside',
]);
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

function toF(v: number, unit?: string): number {
  if (unit === '°C') return v * 1.8 + 32;
  if (unit === 'K') return (v - 273.15) * 1.8 + 32;
  return v;
}

/** Parse a date code: 2019-10-15, 2019-10, 2019, "2019 OCT 15", "Oct 2019", "10/2019". */
export function parseDateCode(raw: unknown): Date | undefined {
  if (raw === undefined || raw === null || raw === '') return undefined;
  // Home Assistant's YAML editor hands over an unquoted 2019-10-15 as a Date at UTC midnight.
  if (raw instanceof Date) return Number.isNaN(raw.getTime()) ? undefined : new Date(raw.getUTCFullYear(), raw.getUTCMonth(), raw.getUTCDate());
  const s = String(raw).trim();
  let m = /^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/.exec(s);
  if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3] ?? 1));
  m = /^(\d{4})[\s/.,-]*([a-z]{3})[a-z]*\.?(?:[\s/.,-]*(\d{1,2}))?$/i.exec(s);
  if (m && MONTHS.includes(m[2].toLowerCase())) return new Date(Number(m[1]), MONTHS.indexOf(m[2].toLowerCase()), Number(m[3] ?? 1));
  m = /^([a-z]{3})[a-z]*\.?[\s/.,-]*(?:(\d{1,2})[\s/.,-]+)?(\d{4})$/i.exec(s);
  if (m && MONTHS.includes(m[1].toLowerCase())) return new Date(Number(m[3]), MONTHS.indexOf(m[1].toLowerCase()), Number(m[2] ?? 1));
  m = /^(\d{1,2})[/.-](\d{4})$/.exec(s);
  if (m) return new Date(Number(m[2]), Number(m[1]) - 1, 1);
  m = /^(\d{4})$/.exec(s);
  if (m) return new Date(Number(m[1]), 0, 1);
  return undefined;
}

/**
 * Devices that most likely relay a heat alarm: a ZEN16 or ZEN17 input set to
 * "Heat alarm" (Overheat detected), a Kidde HomeSafe alarm's hardwire signal,
 * a Zooz ZEN55 or Ecolink FireFighter (which report the alarm as smoke), or
 * any bridge named after a heat alarm. Best first. An "Overheat detected"
 * sensor on any other device is its own overheating, so it counts only on a
 * device named like a heat alarm.
 */
export function findHeatAlarmBridges(h: HomeAssistant): string[] {
  const score = new Map<string, number>();
  for (const e of Object.values(h.entities ?? {})) {
    if (!e.device_id || !e.entity_id.startsWith('binary_sensor.')) continue;
    const st = h.states[e.entity_id];
    if (!st) continue;
    const oid = e.entity_id.slice(14);
    const dc = st.attributes.device_class;
    const dev = h.devices?.[e.device_id];
    const model = `${dev?.model ?? ''} ${dev?.model_id ?? ''}`;
    let s = 0;
    if (/overheat_detected$|heat_alarm|heat_detected/.test(oid) || dc === 'heat') s = ALARM_INPUT_MODEL.test(model) ? 3 : 1;
    else if (/hardwire_?smoke/.test(oid)) s = 2;
    else if (dc === 'smoke' || /smoke_detected$/.test(oid)) s = 1;
    if (!s) continue;
    if (ALARM_BRIDGE_MODEL.test(model)) s += 1;
    if (HEAT_ALARM_NAME.test(`${dev?.name_by_user ?? ''} ${dev?.name ?? ''}`)) s += 2;
    score.set(e.device_id, Math.max(score.get(e.device_id) ?? 0, s));
  }
  return [...score.entries()]
    .filter(([, s]) => s >= 2)
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => id);
}

export class KiddeHd135fCard extends ApplianceCard<Role, KiddeConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    css`${unsafeCSS(kiddeStageStyles)}`,
    css`
      :host {
        --aa-accent: #43a047;
      }
      /* The stage is the ceiling: a plain, softly lit surface, not tinted by the accent. */
      .stage-wrap {
        background:
          radial-gradient(80% 70% at 55% 35%, color-mix(in srgb, var(--aa-fg) 3%, transparent), transparent 75%),
          color-mix(in srgb, var(--aa-fg) 2.5%, transparent);
      }
      .kd-gauge {
        position: relative;
        width: 112px;
        max-width: 100%;
        height: 4px;
        margin: 7px 0 5px;
        border-radius: 2px;
        background: color-mix(in srgb, var(--aa-fg) 13%, transparent);
      }
      .kd-gauge .fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 2px;
        background: var(--aa-fg2);
        transition: width 1.2s ease, background 1.2s ease;
      }
      .kd-gauge .fill.warm {
        background: var(--aa-warn);
      }
      .kd-gauge .fill.hot {
        background: var(--aa-error);
      }
      .kd-gauge .trip {
        position: absolute;
        top: -3px;
        bottom: -3px;
        width: 2px;
        margin-left: -1px;
        border-radius: 1px;
        background: var(--aa-error);
      }
      .hero .big.hot {
        color: var(--aa-error);
      }
      .kd-horn {
        position: absolute;
        left: 16px;
        bottom: 12px;
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 0.78rem;
        font-weight: 500;
        color: var(--aa-fg);
        pointer-events: none;
      }
      .kd-horn svg {
        width: 18px;
        height: 18px;
        color: var(--aa-error);
        animation: kd-t3 4s linear infinite;
      }
      .kd-horn.test svg {
        color: var(--aa-fg2);
      }
      /* Temporal-3: 0.5 s on, 0.5 s off three times, then 1.5 s off. */
      @keyframes kd-t3 {
        0%, 12.4% { opacity: 1; }
        12.5%, 24.9% { opacity: 0.22; }
        25%, 37.4% { opacity: 1; }
        37.5%, 49.9% { opacity: 0.22; }
        50%, 62.4% { opacity: 1; }
        62.5%, 100% { opacity: 0.22; }
      }
      .chip.confirm {
        background: color-mix(in srgb, var(--aa-error) 16%, transparent);
      }
      .chip.confirm svg {
        color: var(--aa-error);
      }
      .hint {
        font-size: 0.8rem;
        color: var(--aa-fg2);
        line-height: 1.35;
      }
      @container (max-width: 400px) {
        .kd-gauge {
          width: 84px;
        }
        /* The gauge's red tick (and the readout below) already give the trip point; keep clear of the trim ring. */
        .hero .cap2 {
          display: none;
        }
        .kd-horn {
          left: 12px;
          bottom: 8px;
          font-size: 0.72rem;
        }
      }
    `,
  ];

  protected readonly primaryRole = 'alarm' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Kidde HD135F Heat Alarm');
  protected readonly roleSpecs: RoleSpecs<Role> = {
    // Whatever relays the alarm: on = an alarm on the interconnect is sounding.
    alarm: {
      domains: ['binary_sensor'],
      patterns: [/overheat_detected$/, /heat_(alarm|detected)/, /hardwire_?smoke/, /(^|_)interconnect/, /smoke_detected$/, /smoke_alarm$/],
      names: [/heat|hardwire|interconnect|hd135/i],
      // Diagnostic entities are allowed on purpose: Z-Wave JS files a relay's heat notification as diagnostic.
      deviceClasses: ['heat', 'smoke', 'safety', 'sound', 'problem', 'door', 'opening', 'window', 'garage_door'],
      filter: (c) => !NOT_ALARM.test(c.objectId) && !NOT_ALARM_CLASS.includes(String(c.state?.attributes.device_class ?? '')),
      anyOfDomain: true,
    },
    test: {
      domains: ['button'],
      keys: ['test'],
      patterns: [/(^|_)test$/],
      names: [/\btest\b/i],
      filter: (c) => !/ping|identify|idle|reset|restart|reboot|clear/.test(c.objectId),
    },
    hush: { domains: ['button'], keys: ['hush'], patterns: [/(^|_)(hush|silence)$/], names: [/hush|silence/i] },
    battery: { domains: ['sensor', 'binary_sensor'], deviceClasses: ['battery'], units: ['%'], patterns: [/battery(_level)?$/, /battery_state$/] },
    battery_low: { domains: ['binary_sensor'], deviceClasses: ['battery'], patterns: [/low_battery|battery_low|replace_battery/] },
    problem: {
      domains: ['binary_sensor'],
      deviceClasses: ['problem'],
      patterns: [/fault|problem|end_of_life|malfunction/],
      filter: (c) => !/battery|test/.test(c.objectId),
    },
    tamper: { domains: ['binary_sensor'], deviceClasses: ['tamper'], patterns: [/tamper|cover_removed/] },
    connectivity: {
      domains: ['binary_sensor', 'sensor'],
      keys: ['node_status'],
      deviceClasses: ['connectivity'],
      patterns: [/node_status$/, /(^|_)online$/, /connectivity$/],
    },
    // AC present (drives the green LED). On = powered; Z-Wave "mains disconnected" style sensors are the opposite, so skipped.
    power: {
      domains: ['binary_sensor'],
      deviceClasses: ['power', 'plug'],
      patterns: [/ac_power|mains|ac_present|power_status/],
      names: [/\bac\b|mains/i],
      filter: (c) => !/disconnect|lost|fail|outage|off$/.test(c.objectId),
    },
    temperature: {
      domains: ['sensor'],
      deviceClasses: ['temperature'],
      units: ['°F', '°C', 'K'],
      patterns: [/temperature$/, /_temp$/],
      filter: (c) =>
        !NOT_ROOM_TEMP.test(c.objectId) &&
        c.reg?.entity_category !== 'diagnostic' &&
        !SMART_ALARM_PLATFORMS.includes(c.reg?.platform ?? ''),
    },
  };

  /** Each unit blinks on its own 30–40 s period (user guide §5), starting somewhere in it, so alarms on one dashboard don't flash together. */
  private readonly period = 30 + Math.random() * 10;
  private readonly phase = Math.random() * this.period;
  /** Temperature came from a sensor near the alarm rather than the bridge device. */
  private tempNearby = false;
  private guided?: { start: number; on?: number; off?: number; done?: 'pass' | 'timeout'; at?: number };
  private confirmUntil = 0;
  /** Last test-button press already scheduled for a redraw. */
  private testSeen?: string;
  private timers = new Set<ReturnType<typeof setTimeout>>();

  static getConfigElement() {
    return document.createElement('kidde-hd135f-card-editor');
  }

  static getStubConfig(hass: HomeAssistant) {
    try {
      const ids = hass?.entities ? findHeatAlarmBridges(hass) : [];
      if (ids.length) return { device: ids[0] };
    } catch {
      /* fall through to the demo */
    }
    return { demo: true };
  }

  getCardSize(): number {
    return 7;
  }

  protected demoFixture() {
    return kiddeFixture();
  }

  protected hasPower(): boolean {
    return false;
  }

  protected isOn(): boolean {
    return this.mode() !== 'offline';
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    return findHeatAlarmBridges(h)[0];
  }

  /** A room sensor near the alarm when the bridge has none: same area, or named like the bridge. */
  protected afterResolve(h: HomeAssistant): void {
    this.tempNearby = false;
    if (this.roles.temperature) return;
    // A smart alarm that bridges the interconnect hangs in another room, so "near the bridge" isn't near the HD135F.
    const alarm = this.roles.alarm;
    if (alarm && SMART_ALARM_PLATFORMS.includes(h.entities?.[alarm]?.platform ?? '')) return;
    const id = this.nearbyTemperature(h);
    if (id) {
      this.roles.temperature = id;
      this.tempNearby = true;
    }
  }

  private nearbyTemperature(h: HomeAssistant): string | undefined {
    const alarm = this.roles.alarm;
    const reg = alarm ? h.entities?.[alarm] : undefined;
    const devId = reg?.device_id ?? this.deviceId;
    const dev = devId ? h.devices?.[devId] : undefined;
    const area = reg?.area_id ?? dev?.area_id ?? undefined;
    const alarmName = dev?.name_by_user || dev?.name || String(this.ent('alarm')?.attributes.friendly_name ?? '');
    const token = slug(alarmName)
      .split('_')
      .find((w) => w.length >= 4 && !GENERIC_WORDS.has(w));
    // Rooms the alarm is in, by its name and its area's name.
    const here = new Set(slug(`${alarmName} ${(area && h.areas?.[area]?.name) || ''}`).split('_'));
    let best: string | undefined;
    let bestScore = 0;
    for (const [id, st] of Object.entries(h.states)) {
      if (!id.startsWith('sensor.') || st.attributes.device_class !== 'temperature') continue;
      if (!['°F', '°C', 'K'].includes(String(st.attributes.unit_of_measurement))) continue;
      const oid = id.slice(7);
      if (NOT_ROOM_TEMP.test(oid)) continue;
      const er = h.entities?.[id];
      // A device's own temperature (a charger's MCU, a network switch's chip) is diagnostic.
      if (er?.entity_category === 'diagnostic') continue;
      if (devId && er?.device_id === devId) continue;
      if (SMART_ALARM_PLATFORMS.includes(er?.platform ?? '')) continue;
      const words = slug(`${oid} ${String(st.attributes.friendly_name ?? '')}`).split('_');
      if (words.some((w) => ROOM_WORDS.has(w) && !here.has(w))) continue;
      const eArea = er?.area_id ?? (er?.device_id ? h.devices?.[er.device_id]?.area_id : undefined);
      let s = 0;
      if (area && eArea === area) s += 10;
      if (token && oid.startsWith(`${token}_`)) s += 6;
      if (!s) continue;
      if (er?.hidden) s -= 2;
      if (/(^|_)(air|room|ambient|ceiling)(_|$)/.test(oid)) s += 1;
      if (s > bestScore) {
        best = id;
        bestScore = s;
      }
    }
    return bestScore >= 6 ? best : undefined;
  }

  // ---- time-based state (tests) -------------------------------------------

  /** Re-render after `ms` (for test windows that end on their own). */
  private later(ms: number): void {
    const t = setTimeout(() => {
      this.timers.delete(t);
      this.bump();
    }, ms);
    this.timers.add(t);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    for (const t of this.timers) clearTimeout(t);
    this.timers.clear();
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    this.trackGuidedTest();
    // A test pressed elsewhere (the HA UI, an automation) ends on its own: redraw when its window closes.
    const pressed = this.ent('test')?.state;
    const age = this.remoteTestAge();
    if (pressed && pressed !== this.testSeen && age !== undefined && age >= 0 && age < REMOTE_TEST_MS) {
      this.testSeen = pressed;
      this.later(REMOTE_TEST_MS - age + 200);
    }
  }

  /** A guided test passes once the alarm reaches Home Assistant and clears again. */
  private trackGuidedTest(): void {
    const g = this.guided;
    if (!g) return;
    const now = Date.now();
    if (g.done) {
      if (now - (g.at ?? now) > RESULT_MS) this.guided = undefined;
      return;
    }
    const on = this.st('alarm') === 'on';
    if (on && !g.on) g.on = now;
    if (!on && g.on) {
      g.off = now;
      g.done = 'pass';
      g.at = now;
      this.later(RESULT_MS + 100);
    } else if (!g.on && now - g.start > GUIDED_WINDOW_MS) {
      g.done = 'timeout';
      g.at = now;
      this.later(RESULT_MS + 100);
    }
  }

  private guidedRunning(): boolean {
    return !!this.guided && !this.guided.done;
  }

  /** Time of the last press of the bridge's own test button (button entities report it as their state). */
  private remoteTestAge(): number | undefined {
    const e = this.ent('test');
    const at = e ? Date.parse(e.state) : NaN;
    const pressed = this.pending('test', false) as boolean;
    if (pressed) return 0;
    return Number.isFinite(at) ? Date.now() - at : undefined;
  }

  private remoteTesting(): boolean {
    const age = this.remoteTestAge();
    return age !== undefined && age >= -5000 && age < REMOTE_TEST_MS;
  }

  // ---- readings ---------------------------------------------------------------

  private userUnit(): '°F' | '°C' {
    return this.h?.config?.unit_system?.temperature === '°C' ? '°C' : '°F';
  }

  /** Nearby air temperature in °F. */
  private tempF(): number | undefined {
    const e = this.ent('temperature');
    if (!isAvailable(e)) return undefined;
    const v = parseFloat(e.state);
    if (!Number.isFinite(v)) return undefined;
    return toF(v, e.attributes.unit_of_measurement ?? this.userUnit());
  }

  /** °F in the user's unit, as a number. */
  private inUnit(f: number): number {
    return this.userUnit() === '°C' ? (f - 32) / 1.8 : f;
  }

  private fmtTemp(f: number): string {
    const v = this.inUnit(f);
    return this.fmt(v, Math.abs(v) < 100 && this.userUnit() === '°C' ? 1 : 0);
  }

  private tripText(): string {
    return this.userUnit() === '°C' ? '57\u00a0°C' : `${TRIP_F}\u00a0°F`;
  }

  private acPower(): boolean {
    const e = this.ent('power');
    if (!isAvailable(e)) return true; // no sensor: assume the 120 V circuit is live, as it normally is
    return e.state === 'on';
  }

  private bridgeOffline(): boolean {
    const a = this.ent('alarm');
    if (!isAvailable(a)) return true;
    const c = this.ent('connectivity');
    if (!c) return false;
    if (c.entity_id.startsWith('sensor.')) return c.state === 'dead';
    return c.state === 'off';
  }

  private mode(): Mode {
    const a = this.ent('alarm');
    if (!a || this.bridgeOffline()) return 'offline';
    const t = this.tempF();
    if (a.state === 'on') {
      // Heat here beats everything, a test included.
      if (t !== undefined && t >= HOT_HERE_F) return 'alarm';
      if (this.guidedRunning() || this.remoteTesting()) return 'test';
      return t === undefined ? 'alarm' : 'sounding';
    }
    // A smart alarm's own test sounds the interconnect even if its hardwire sensor doesn't report it.
    if (this.remoteTesting()) return 'test';
    return 'standby';
  }

  /** 0..1 hot-gas layer for the drawing: grows from 95 °F to full at 150 °F. */
  private heat(): number {
    const t = this.tempF();
    if (t === undefined || t <= 95) return 0;
    return Math.min(1, (t - 95) / 55);
  }

  /**
   * The device carrying the alarm signal, e.g. "Zooz ZEN17"; undefined when there is none to name, and
   * the card says "the bridge" (its sentences come in both forms).
   */
  private bridgeName(): string | undefined {
    const h = this.h;
    const id = this.eid('alarm');
    const reg = id ? h?.entities?.[id] : undefined;
    const dev = reg?.device_id ? h?.devices?.[reg.device_id] : undefined;
    const model = dev?.model && dev?.manufacturer ? `${dev.manufacturer} ${dev.model}`.replace(/\s*\(.*\)$/, '') : '';
    // "Zooz ZEN17" says what it is; a long model string ("Kidde Smoke + Carbon Monoxide Detector") reads better as the device's name.
    if (model && model.length <= 20) return model;
    // Z-Wave JS gives a product's description as the model ("DC Signal Sensor") and its code as the model id ("ZEN55 LR").
    const code = dev?.model_id && dev.model_id.length <= 12 ? dev.model_id : undefined;
    if (code && dev?.manufacturer) return `${dev.manufacturer} ${code}`;
    return dev?.name_by_user || dev?.name || model || undefined;
  }

  private replaceBy(): Date | undefined {
    const d = parseDateCode(this._config?.date_code);
    if (!d || Number.isNaN(d.getTime())) return undefined;
    return new Date(d.getFullYear() + 10, d.getMonth(), d.getDate());
  }

  private monthYear(d: Date): string {
    try {
      return d.toLocaleDateString(this.h?.locale?.language || undefined, { month: 'short', year: 'numeric' });
    } catch {
      return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    }
  }

  private clock(ms: number): string {
    try {
      return new Date(ms).toLocaleTimeString(this.h?.locale?.language || undefined, { hour: 'numeric', minute: '2-digit' });
    } catch {
      return new Date(ms).toTimeString().slice(0, 5);
    }
  }

  private batteryInfo(): { pct?: number; low: boolean; entity?: HassEntity } {
    const e = this.ent('battery');
    const lowFlag = this.isTrue('battery_low');
    if (!isAvailable(e)) return { low: lowFlag };
    if (e.entity_id.startsWith('binary_sensor.')) return { low: lowFlag || e.state === 'on', entity: e };
    const pct = parseFloat(e.state);
    return { pct: Number.isFinite(pct) ? pct : undefined, low: lowFlag || (Number.isFinite(pct) && pct <= 20), entity: e };
  }

  /** Where the temperature is read: its area, else its device's name; undefined when it has neither. */
  private place(): string | undefined {
    const e = this.ent('temperature');
    if (!e) return undefined;
    const h = this.h;
    const reg = h?.entities?.[e.entity_id];
    const dev = reg?.device_id ? h?.devices?.[reg.device_id] : undefined;
    const areaId = reg?.area_id ?? dev?.area_id;
    const area = areaId ? h?.areas?.[areaId]?.name : undefined;
    return area || dev?.name_by_user || dev?.name || undefined;
  }

  /** The place to show beside the temperature: its area or device, else "Nearby". */
  private where(): string {
    if (!this.ent('temperature')) return '';
    return this.place() ?? t('Nearby');
  }

  // ---- header / stats / alerts --------------------------------------------------

  protected statusText(): string {
    const a = this.ent('alarm');
    if (!a) return t('Not found');
    const m = this.mode();
    const temp = this.tempF();
    switch (m) {
      case 'offline':
        return a.state === 'unknown' ? t('Waiting for the first report') : t('No signal from the bridge');
      case 'alarm':
        return temp !== undefined
          ? t('Heat alarm · {temp}\u00a0{unit} nearby', { temp: this.fmtTemp(temp), unit: this.userUnit() })
          : t('Alarm sounding');
      case 'sounding':
        return t('Sounding · set off on the interconnect');
      case 'test':
        return t('Test · alarms sounding');
    }
    if (this.guidedRunning()) return t('Test · waiting for the alarm');
    const parts = [t('Standby'), this.acPower() ? t('AC power') : t('battery backup')];
    return parts.join(' · ');
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    const a = this.ent('alarm');
    if (!a) return out;
    const m = this.mode();
    const temp = this.tempF();
    const unit = this.userUnit();
    // Without a device to name, the sentences say "the bridge" (a sentence each way).
    const bridge = this.bridgeName();
    if (m === 'alarm') {
      out.push({
        icon: mdiThermometerAlert,
        tone: 'error',
        text:
          temp !== undefined
            ? t('Heat alarm: the air at the alarm is above {trip}. Check for fire; if there is one, get out and call the fire department.', {
                trip: this.tripText(),
              })
            : t('The alarm is sounding. Check for fire; if there is one, get out and call the fire department.'),
      });
    } else if (m === 'sounding') {
      // "The air here" when the sensor has no area or device to name.
      const place = this.place();
      const reads = { temp: this.fmtTemp(temp ?? 0), unit };
      out.push({
        icon: mdiBellRingOutline,
        tone: 'error',
        text:
          !place || place.toLowerCase() === 'nearby'
            ? t(
                'Every alarm on the interconnect is sounding, but the air here reads {temp}\u00a0{unit}, so another alarm (or a test) probably set it off. Check the other alarms.',
                reads,
              )
            : t(
                'Every alarm on the interconnect is sounding, but {place} reads {temp}\u00a0{unit}, so another alarm (or a test) probably set it off. Check the other alarms.',
                { ...reads, place },
              ),
      });
    } else if (m === 'test') {
      out.push({
        icon: ICON_INFO,
        tone: 'info',
        text: this.guidedRunning()
          ? t('Test received: the alarm reached Home Assistant. Let go of {test}; the horns stop a few seconds later.', { test: TEST_LABEL })
          : t('Test running: every alarm on the interconnect sounds for a few seconds.'),
      });
    } else if (m === 'offline') {
      out.push({
        icon: ICON_WARN,
        tone: 'warn',
        text: bridge
          ? t("{bridge} isn't reporting, so this card can't see the alarm. The alarm itself still works on its own.", { bridge })
          : t("The bridge isn't reporting, so this card can't see the alarm. The alarm itself still works on its own."),
      });
    }
    const g = this.guided;
    if (g && m !== 'test' && m !== 'alarm') {
      if (!g.done) {
        out.push({
          icon: mdiGestureTapHold,
          tone: 'info',
          text: t(
            'Press and hold {test} on the alarm for 5\u00a0seconds. Every alarm on the interconnect sounds; the card waits up to 2\u00a0minutes for it to arrive.',
            { test: TEST_LABEL },
          ),
        });
      } else if (g.done === 'pass') {
        const secs = g.on !== undefined && g.off !== undefined ? Math.round((g.off - g.on) / 1000) : undefined;
        const time = this.clock(g.off ?? Date.now());
        out.push({
          icon: ICON_INFO,
          tone: 'info',
          text: secs
            ? t('Test passed at {time}: the alarm reached Home Assistant, sounded for {secs}\u00a0s and reset.', { time, secs })
            : t('Test passed at {time}: the alarm reached Home Assistant and reset.', { time }),
        });
      } else {
        out.push({
          icon: ICON_WARN,
          tone: 'warn',
          text: bridge
            ? t("No alarm reached Home Assistant. If the horn sounded, check the relay module and {bridge}; if it didn't, check the alarm's power and battery.", {
                bridge,
              })
            : t("No alarm reached Home Assistant. If the horn sounded, check the relay module and the bridge; if it didn't, check the alarm's power and battery."),
        });
      }
    }
    if (!this.acPower()) {
      out.push({ icon: mdiPowerPlugOff, tone: 'warn', text: t('No AC power: the alarm is running on its 9\u00a0V backup battery.') });
    }
    if (m !== 'alarm' && temp !== undefined && temp > MAX_AMBIENT_F && temp < TRIP_F) {
      out.push({
        icon: mdiThermometer,
        tone: 'warn',
        text: t('{temp}\u00a0{unit} here is above the {max} the alarm is rated for at the ceiling, so it may sound.', {
          temp: this.fmtTemp(temp),
          unit,
          max: unit === '°C' ? '38\u00a0°C' : '100\u00a0°F',
        }),
      });
    }
    if (temp !== undefined && temp < 32 && m === 'standby') {
      out.push({
        icon: ICON_INFO,
        tone: 'info',
        text: t('Below freezing the {test} button may not set the alarm off. Test with a hair dryer about 1\u00a0ft from the sensor instead.', {
          test: TEST_LABEL,
        }),
      });
    }
    const bat = this.batteryInfo();
    if (bat.low) {
      out.push({
        icon: mdiBatteryAlertVariantOutline,
        tone: 'warn',
        text: this.batteryText(bridge, bat.pct === undefined ? undefined : this.fmt(bat.pct)),
      });
    }
    if (this.isTrue('problem')) {
      const name: unknown = this.ent('problem')?.attributes.friendly_name;
      out.push({
        icon: ICON_WARN,
        tone: 'warn',
        text: name === undefined || name === null ? t('The bridge: problem reported.') : t('{name}: problem reported.', { name: String(name) }),
      });
    }
    if (this.isTrue('tamper')) {
      out.push({
        icon: ICON_WARN,
        tone: 'warn',
        text: bridge ? t('{bridge}: cover removed or tampered with.', { bridge }) : t('The bridge: cover removed or tampered with.'),
      });
    }
    const rb = this.replaceBy();
    if (rb) {
      const days = (rb.getTime() - Date.now()) / 86_400_000;
      if (days < 0) {
        out.push({ icon: mdiCalendarClock, tone: 'error', text: t('Past its 10-year life ({date}). Replace the alarm.', { date: this.monthYear(rb) }) });
      } else if (days < 365) {
        out.push({ icon: mdiCalendarClock, tone: 'warn', text: t('Replace the alarm by {date}, 10 years after its date code.', { date: this.monthYear(rb) }) });
      }
    }
    return out;
  }

  /** The bridge's battery is low: named when it has a name, with the level when it reports one. */
  private batteryText(bridge: string | undefined, pct: string | undefined): string {
    if (bridge) {
      return pct !== undefined
        ? t('{bridge} battery is low ({pct}\u00a0%). Replace it so alarms keep reaching Home Assistant.', { bridge, pct })
        : t('{bridge} battery is low. Replace it so alarms keep reaching Home Assistant.', { bridge });
    }
    return pct !== undefined
      ? t('The bridge battery is low ({pct}\u00a0%). Replace it so alarms keep reaching Home Assistant.', { pct })
      : t('The bridge battery is low. Replace it so alarms keep reaching Home Assistant.');
  }

  protected stats(): StatItem[] {
    const out: StatItem[] = [];
    const m = this.mode();
    const temp = this.tempF();
    const te = this.ent('temperature');
    if (te) {
      out.push({
        key: 'temp',
        icon: mdiThermometer,
        label: this.tempNearby ? this.where() : t('Temperature'),
        value: temp === undefined ? '—' : this.fmtTemp(temp),
        unit: temp === undefined ? undefined : this.userUnit(),
        sub: t('Alarm at {trip}', { trip: this.tripText() }),
        tone: temp === undefined ? undefined : temp >= TRIP_F ? 'error' : temp > MAX_AMBIENT_F ? 'warn' : undefined,
        entity: te.entity_id,
      });
    }
    const alarmValue: Record<Mode, string> = {
      offline: t('No signal'),
      standby: t('Quiet'),
      alarm: t('Sounding'),
      sounding: t('Sounding'),
      test: tx('state', 'Test'),
    };
    const bridge = this.bridgeName();
    out.push({
      key: 'alarm',
      icon: m === 'standby' ? mdiBellRingOutline : mdiVolumeHigh,
      label: t('Alarm'),
      value: alarmValue[m],
      sub: bridge ? t('via {bridge}', { bridge }) : t('via the bridge'),
      tone: m === 'standby' ? 'good' : m === 'alarm' || m === 'sounding' ? 'error' : m === 'offline' ? 'warn' : undefined,
      entity: this.eid('alarm'),
    });
    if (this.ent('power')) {
      const ac = this.acPower();
      out.push({
        key: 'ac',
        icon: ac ? mdiPowerPlug : mdiPowerPlugOff,
        label: tx('supply', 'Power'),
        value: ac ? t('AC') : t('Battery'),
        sub: ac ? t('Green LED on') : t('9\u00a0V backup'),
        tone: ac ? undefined : 'warn',
        entity: this.eid('power'),
      });
    }
    const bat = this.batteryInfo();
    if (bat.entity) {
      out.push({
        key: 'bat',
        icon: bat.low ? mdiBatteryAlertVariantOutline : mdiBattery,
        label: t('Battery'),
        value: bat.pct !== undefined ? this.fmt(bat.pct) : bat.low ? t('Low') : t('OK'),
        unit: bat.pct !== undefined ? '%' : undefined,
        sub: bridge ?? t('the bridge'),
        tone: bat.low ? 'warn' : undefined,
        entity: bat.entity.entity_id,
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
        sub: t('10 years from date code'),
        tone: days < 0 ? 'error' : days < 365 ? 'warn' : undefined,
      });
    }
    return out;
  }

  // ---- stage ----------------------------------------------------------------------

  private view(): KiddeView {
    const m = this.mode();
    const g = this.guided;
    // Only the alarm that started it (or is being tested) flashes rapidly; the rest just sound (user guide §5).
    const here = m === 'alarm' || (m === 'test' && this.guidedRunning());
    return {
      ac: this.acPower(),
      red: here ? 'rapid' : 'standby',
      heat: this.heat(),
      cueTest: !!g && !g.done && !g.on,
      period: this.period,
      phase: this.phase,
      dark: this.dark,
    };
  }

  protected renderStage() {
    return renderKidde(this.view(), this.uid);
  }

  protected renderOverlay() {
    const m = this.mode();
    const temp = this.tempF();
    const hasTemp = !!this.ent('temperature');
    const sounding = m === 'alarm' || m === 'sounding' || m === 'test';
    // Gauge from freezing to 150 °F with the 135 °F trip point marked.
    const lo = 32;
    const hi = 150;
    const pos = (f: number) => `${(Math.max(0, Math.min(1, (f - lo) / (hi - lo))) * 100).toFixed(1)}%`;
    const alarmAt = t('Alarm at {trip}', { trip: this.tripText() });
    return html`${hasTemp
      ? html`<div class="hero left">
          <div class="big ${temp !== undefined && temp >= TRIP_F ? 'hot' : ''}">
            ${temp === undefined ? '—' : this.fmtTemp(temp)}<span class="u">${this.userUnit()}</span>
          </div>
          <div class="cap">${this.where()}</div>
          <div class="kd-gauge" title=${alarmAt}>
            <div class="fill ${temp !== undefined && temp >= TRIP_F ? 'hot' : temp !== undefined && temp > MAX_AMBIENT_F ? 'warm' : ''}" style=${`width:${temp === undefined ? '0%' : pos(temp)}`}></div>
            <div class="trip" style=${`left:${pos(TRIP_F)}`}></div>
          </div>
          <div class="cap2">${alarmAt}</div>
        </div>`
      : nothing}
    ${sounding
      ? html`<div class="kd-horn ${m === 'test' ? 'test' : ''}">${icon(mdiVolumeHigh)}<span>${t('Horn sounding · 85\u00a0dB')}</span></div>`
      : nothing}`;
  }

  // ---- controls ---------------------------------------------------------------------

  protected renderControls() {
    const m = this.mode();
    const testId = this.eid('test');
    const confirming = Date.now() < this.confirmUntil;
    const g = this.guided;
    const sounding = m === 'alarm' || m === 'sounding' || m === 'test';
    let testChip;
    if (testId) {
      testChip = html`<button
        class="chip ${confirming ? 'confirm' : ''}"
        title=${t('Sounds every alarm on the interconnect')}
        @click=${() => this.pressTest()}
      >
        ${icon(mdiGestureTapHold)} ${confirming ? t('Sound every alarm? Tap again') : tx('action', 'Test')}
      </button>`;
    } else {
      const running = !!g && !g.done;
      testChip = html`<button
        class="chip ${running ? 'on' : ''}"
        title=${t('Watch for the alarm while you press {test} on it', { test: TEST_LABEL })}
        @click=${() => this.guidedTest()}
      >
        ${icon(mdiGestureTapHold)} ${running ? t('Cancel test') : tx('action', 'Test')}
        ${running ? html`<span class="state">${g?.on ? t('Received') : t('Waiting')}</span>` : nothing}
      </button>`;
    }
    const hush =
      this.eid('hush') && sounding
        ? html`<button class="chip" title=${t('Hush the smart alarm (the HD135F has no hush)')} @click=${() => this.press('hush')}>
            ${icon(mdiVolumeOff)} ${t('Hush')}
          </button>`
        : nothing;
    const hint = testId
      ? t('Test sounds every alarm on the interconnect for a few seconds.')
      : t('Test weekly: press and hold {test} on the alarm for 5\u00a0seconds. Every alarm on the interconnect sounds.', { test: TEST_LABEL });
    return html`<div class="chips">${testChip}${hush}</div>
      <div class="hint">${hint}</div>`;
  }

  private pressTest(): void {
    const id = this.eid('test');
    if (!id) return;
    if (Date.now() < this.confirmUntil) {
      this.confirmUntil = 0;
      this.setPending('test', true, REMOTE_TEST_MS);
      this.later(REMOTE_TEST_MS + 200);
      void this.call('button', 'press', { entity_id: id });
    } else {
      // Every alarm in the house sounds at 85 dB, so ask once more.
      this.confirmUntil = Date.now() + 4000;
      this.later(4100);
      this.bump();
    }
  }

  private guidedTest(): void {
    if (this.guided && !this.guided.done) {
      this.guided = undefined;
    } else {
      this.guided = { start: Date.now() };
      this.later(GUIDED_WINDOW_MS + 200);
    }
    this.bump();
  }

  private press(role: Role): void {
    const id = this.eid(role);
    if (id) void this.call('button', 'press', { entity_id: id });
  }
}
