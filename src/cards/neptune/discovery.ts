/**
 * Finding a Neptune meter's sensors, however its R900 radio is received. No integration knows the meter: a
 * software radio (an RTL-SDR stick) hears it, and one of these publishes it to Home Assistant over MQTT:
 *
 *   rtlamr2mqtt   a device by the name in its settings (manufacturer RTLAMR2MQTT unless set) with Reading,
 *                 which keeps the whole message in its attributes, flags included, and Last Seen
 *   amr2mqtt      a device by the name in its settings with "<name> Consumption", and the flags and Last Seen
 *                 as sensors that are disabled until turned on
 *   rtl_433       a device "Neptune-R900 <id>" for every one of these meters in range, the neighbours' too,
 *                 with Consumption Value, the radio's bare count
 *   YAML          `mqtt:` or template sensors, which may have no device at all
 *
 * or the ESP32 SDR meter reader, which needs no computer: see shared/radio-meter.ts. It names the reading for the
 * meter and keeps the flags in its attributes.
 */
import type { HassEntity, HomeAssistant } from '../../ha-types';
import { type Candidate, deviceCandidates, prefixCandidates, type RoleMap, type RoleSpecs, resolveRoles } from '../../shared/discovery';
import { isBoardReading } from '../../shared/radio-meter';
import { gallonsPer, isR900 } from './model';

export type Role = 'leak_now' | 'leak' | 'backflow' | 'no_use' | 'last_seen' | 'flow' | 'reading';

const FLAG = /(?:^|_)(?:leak_?now|leak|back_?flow|no_?use)(?:_\d+)?$/;
/** Sensors that count something else: an interval, or the radio's own measurements. */
const OTHER = /last_interval|interval_consumption|last_?seen|(?:^|_)(?:battery|rssi|snr|noise|signal|temperature|id|unkn_?\d|cost|daily|today|weekly|monthly|yearly)(?:_|$)/;

const numeric = (e: HassEntity | undefined) => !!e && (!Number.isNaN(parseFloat(e.state)) || ['unavailable', 'unknown'].includes(e.state));

/** Whether a sensor could be the meter's total. */
function couldBeReading(c: Candidate): boolean {
  const a = c.state?.attributes ?? {};
  if (FLAG.test(c.objectId) || OTHER.test(c.objectId)) return false;
  if (a.device_class && a.device_class !== 'water') return false;
  if (a.unit_of_measurement && gallonsPer(a.unit_of_measurement) === undefined) return false;
  return numeric(c.state);
}

const FLAG_DOMAINS = ['sensor', 'binary_sensor'];

export const ROLE_SPECS: RoleSpecs<Role> = {
  leak_now: { domains: FLAG_DOMAINS, patterns: [/(?:^|_)leak_?now(?:_\d+)?$/] },
  leak: { domains: FLAG_DOMAINS, patterns: [/(?:^|_)leak(?:_\d+)?$/] },
  backflow: { domains: FLAG_DOMAINS, patterns: [/(?:^|_)back_?flow(?:_\d+)?$/] },
  no_use: { domains: FLAG_DOMAINS, patterns: [/(?:^|_)no_?use(?:_\d+)?$/] },
  last_seen: { domains: ['sensor'], patterns: [/(?:^|_)last_?seen(?:_\d+)?$/], filter: (c) => c.state?.attributes.device_class === 'timestamp' },
  flow: { domains: ['sensor'], deviceClasses: ['volume_flow_rate'] },
  reading: {
    domains: ['sensor'],
    deviceClasses: ['water'],
    patterns: [/(?:^|_)(?:reading|consumption(?:_value|_data)?|register|total)(?:_\d+)?$/],
    units: ['gal', 'ft³', 'CCF', 'm³', 'L'],
    filter: couldBeReading,
    // A renamed one: the only number left on the meter's device.
    anyOfDomain: true,
  },
};

/** A device's or entity's words name the meter: "Neptune", the R900 radio, the E-Coder. */
const NEPTUNE = /\bneptune\b|\br-?900(?:i|bcd)?\b|\be-?coder\b/i;
/** The programs that publish a software radio's meters, by the maker they give their devices. */
const BRIDGE = /rtlamr|amr2mqtt|rtl_?433/i;

interface Info {
  /** What the maker and model say. */
  kind: string;
  name: string;
  bridge: boolean;
  /** Someone has named it or put it in an area: more likely their own than a neighbour's. */
  kept: boolean;
}

function info(h: HomeAssistant, id: string): Info | undefined {
  const d = h.devices?.[id];
  if (!d) return undefined;
  const ids = (d.identifiers ?? []).map((i) => String(i[1] ?? '')).join(' ');
  const kind = [d.manufacturer, d.model, d.model_id].filter(Boolean).join(' ').replace(/_/g, ' ');
  return {
    kind,
    name: (d.name_by_user || d.name || '').replace(/_/g, ' '),
    bridge: BRIDGE.test(`${d.manufacturer ?? ''} ${ids}`),
    kept: !!(d.name_by_user || d.area_id),
  };
}

/** The meter reader's "<name> leak" (before 0.4.0) is on for a leak now, which its message tells better: it isn't the count of days with one. */
export function withoutLeakNow(h: HomeAssistant, roles: RoleMap<Role>): RoleMap<Role> {
  const { leak, ...rest } = roles;
  return leak?.startsWith('binary_sensor.') && isBoardReading(h, h.states[roles.reading ?? '']) ? rest : roles;
}

const says = (e: HassEntity | undefined) => String(e?.attributes.protocol ?? e?.attributes.Protocol ?? '');

/** Whether a total is water by what the entity says of itself. */
function isWater(e: HassEntity): boolean {
  const a = e.attributes;
  return a.device_class === 'water' || /^mdi:(water|faucet|pipe)/.test(String(a.icon ?? '')) || /\bwater\b/i.test(`${a.friendly_name ?? ''} ${e.entity_id.replace(/[._]/g, ' ')}`);
}

/**
 * How surely a device is a Neptune meter: 3 its messages are the R900's, 2 its name says so, 1 a water meter
 * from a software radio, 0 anything else (another brand's meter, a water valve's own flow count).
 */
function rank(h: HomeAssistant, id: string): number {
  const at = info(h, id);
  if (!at) return 0;
  const cands = deviceCandidates(h, id);
  const roles = resolveRoles(h, cands, ROLE_SPECS);
  const reading = roles.reading ? h.states[roles.reading] : undefined;
  if (!reading) return 0;
  // Another meter's radio message (SCM, IDM…) isn't a Neptune's, whatever it's called.
  if (says(reading) && !/^r900/i.test(says(reading))) return 0;
  if (cands.some((c) => isR900(c.state?.attributes)) || (roles.backflow && roles.no_use) || /\br900/i.test(at.kind)) return 3;
  if (NEPTUNE.test(at.kind) || (at.bridge && NEPTUNE.test(at.name))) return 2;
  return at.bridge && isWater(reading) ? 1 : 0;
}

/** The home's Neptune meter: the surest device, one that's been named or given an area before a neighbour's. */
export function findMeterDevice(h: HomeAssistant): string | undefined {
  const seen = new Set<string>();
  let best: { id: string; score: number } | undefined;
  for (const e of Object.values(h.entities ?? {})) {
    if (!e.device_id || seen.has(e.device_id) || !e.entity_id.startsWith('sensor.')) continue;
    // MQTT, or a template or helper someone put on a device of its own
    if (e.platform && !['mqtt', 'template'].includes(e.platform)) continue;
    seen.add(e.device_id);
    const r = rank(h, e.device_id);
    const score = r ? r + (info(h, e.device_id)?.kept ? 0.5 : 0) : 0;
    if (score > (best?.score ?? 0)) best = { id: e.device_id, score };
  }
  return best?.id;
}

/** A meter set up by hand, without a device: a sensor with the radio's message, or one named for the meter. */
export function findMeterEntity(h: HomeAssistant): string | undefined {
  let named: string | undefined;
  for (const e of Object.values(h.states)) {
    if (!e.entity_id.startsWith('sensor.') || h.entities?.[e.entity_id]?.device_id) continue;
    const c = { entityId: e.entity_id, domain: 'sensor', objectId: e.entity_id.slice(7), state: e };
    if (!couldBeReading(c)) continue;
    if (isR900(e.attributes)) return e.entity_id;
    const total = e.attributes.device_class === 'water' || /^total/.test(String(e.attributes.state_class ?? ''));
    if (total && NEPTUNE.test(`${e.attributes.friendly_name ?? ''} ${c.objectId.replace(/_/g, ' ')}`)) named ??= e.entity_id;
  }
  return named;
}

/** The other sensors of a meter that has no device: those named like its total ("water_meter_reading" → "water_meter_leak"). */
export function siblings(h: HomeAssistant, entityId: string): Candidate[] {
  const base = entityId.replace(/_(?:reading|consumption(?:_value|_data)?|register|total)(?:_\d+)?$/, '');
  return prefixCandidates(h, base).filter((c) => !h.entities?.[c.entityId]?.device_id && (c.entityId === entityId || c.objectId.startsWith(`${base.split('.')[1]}_`)));
}

