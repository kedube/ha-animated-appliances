/**
 * The ESP32 SDR meter reader as Home Assistant shows it (github.com/kedube/esp32-sdr-meter, main/mqtt_ha.c):
 * for the tests and the demo pages. The IDs and readings are made up.
 */
import type { DeviceRegistryEntry } from '../ha-types';
import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from './demo';
import type { MeterKind } from './radio-meter';

export interface ReaderMeter {
  kind: MeterKind;
  /** The name given on the board's page. */
  name?: string;
  id?: number;
  protocol?: 'SCM' | 'SCM+' | 'IDM' | 'R900';
  unit?: string;
  /** Reading = the number the radio sends × scale: also the step it moves in. */
  scale?: number;
  /** The use in the history's last 40 minutes and from then on, in kWh, ft³ or gal an hour; 0 stops it `stopped` minutes ago. */
  now?: number;
  stopped?: number;
}

export interface ReaderOptions {
  meters?: ReaderMeter[];
  /** Before 0.4.0 every meter was on the board's own device. */
  version?: '0.4.0' | '0.3.0';
  /** How many days ago the meters were added: the recorder has nothing from before. */
  since?: number;
  /** Go on counting. */
  simulate?: boolean;
  /** The device a demo card is set to: this kind's meter rather than the board. */
  primary?: MeterKind;
}

const MINUTE = 60_000;
const DEFAULTS: Record<MeterKind, Required<Omit<ReaderMeter, 'kind' | 'stopped'>> & { total: number; model: string; type: number }> = {
  energy: { name: 'Electric meter', id: 70412286, protocol: 'SCM+', unit: 'kWh', scale: 0.01, now: 1.4, total: 45_231, model: 'Electric', type: 7 },
  gas: { name: 'Gas meter', id: 41907352, protocol: 'SCM', unit: 'ft³', scale: 1, now: 62, total: 452_130, model: 'Gas', type: 12 },
  water: { name: 'Water meter', id: 1553208074, protocol: 'R900', unit: 'gal', scale: 0.1, now: 126, total: 84_213, model: 'Water', type: 3 },
};
/** What one of a unit is worth in the kind's usual one (kWh, ft³, gal). */
const WORTH: Record<MeterKind, Record<string, number>> = {
  energy: { kWh: 1, Wh: 0.001, MWh: 1000 },
  gas: { 'ft³': 1, CCF: 100, 'm³': 35.3147 },
  water: { gal: 1, 'ft³': 7.480519, CCF: 748.0519, 'm³': 264.172, L: 0.264172 },
};

/** An ordinary house's use at a time, in usual units an hour. */
function usual(kind: MeterKind, t: number): number {
  const d = new Date(t);
  const h = d.getHours() + d.getMinutes() / 60;
  const vary = 0.8 + ((d.getDate() * 7) % 5) / 10;
  if (kind === 'energy') return (0.35 + (h > 6 && h < 9 ? 0.9 : 0) + (h > 17 && h < 22 ? 1.6 : 0) + (h > 9 && h <= 17 ? 0.5 : 0)) * vary;
  if (kind === 'gas') return h > 5 && h < 23 && Math.floor(t / MINUTE) % 30 < 11 ? 66 * vary : 0;
  const k = Math.floor(t / MINUTE) % 60;
  return (h > 6 && h < 8 && k < 12) || (h > 17 && h < 21 && k < 4) || (h > 8 && h < 23 && k < 1) ? 120 * vary : 0;
}

export function meterReaderIds(m: ReaderMeter, version: ReaderOptions['version'] = '0.4.0') {
  const slug = (m.name ?? DEFAULTS[m.kind].name).toLowerCase().replace(/[^a-z0-9]+/g, '_');
  const p = version === '0.4.0' ? slug : `sdr_meter_reader_${slug}`;
  return { reading: `sensor.${p}`, id: `sensor.${p}_id`, lastSeen: `sensor.${p}_last_seen`, leak: `binary_sensor.${p}_${version === '0.4.0' ? 'leak_warning' : 'leak'}` };
}

export function meterReaderFixture(opts: ReaderOptions = {}): DemoFixture {
  const version = opts.version ?? '0.4.0';
  const own = version === '0.4.0';
  const born = Date.now();
  const days = opts.since ?? 20;
  const node = 'sdrmeter_a1b2c3';
  const board = demoDevice('demo_reader', '', 'ESP32-S31 + Airspy Mini', 'SDR Meter Reader', { manufacturer: null, sw_version: version, identifiers: [['mqtt', node]] });
  const iso = (t: number) => new Date(Math.floor(t / 1000) * 1000).toISOString().replace('.000Z', '+00:00');

  const meters = (opts.meters ?? [{ kind: 'energy' }, { kind: 'gas' }, { kind: 'water' }]).map((m) => {
    const c = { ...DEFAULTS[m.kind], ...m };
    const worth = WORTH[m.kind][c.unit] ?? 1;
    // The total each minute from the day the meter was added, ending at `total`.
    const n = days * 1440;
    const sum = new Float64Array(n + 1);
    for (let i = 1; i <= n; i++) {
      const left = n - i;
      const rate = m.now === 0 ? (left < (m.stopped ?? 30) ? 0 : usual(m.kind, born - left * MINUTE)) : left < 40 ? c.now : usual(m.kind, born - left * MINUTE);
      sum[i] = sum[i - 1] + rate / 60;
    }
    const start = c.total - sum[n];
    const slug = `${{ SCM: 'scm', 'SCM+': 'scmplus', IDM: 'idm', R900: 'r900' }[c.protocol]}_${c.id}`;
    const raw = (usualUnits: number) => Math.floor(usualUnits / worth / c.scale + 1e-6);
    return { ...c, worth, slug, ids: meterReaderIds(m, version), raw, value: (u: number) => Math.round(raw(u) * c.scale * 1e6) / 1e6, at: (t: number) => start + sum[Math.max(0, Math.min(n, n - Math.round((born - t) / MINUTE)))], total: c.total };
  });
  type Meter = (typeof meters)[number];

  const message = (m: Meter, t: number): Record<string, unknown> => ({
    value: m.value(m.total),
    raw: m.raw(m.total),
    protocol: m.protocol,
    meter_id: m.id,
    endpoint_type: m.type,
    ...(m.protocol === 'R900' ? (own ? { leak_now: 0, leak: 1, backflow: 0, no_use: 1 } : { leak: 'OFF', leak_now: 0, backflow: 0 }) : m.protocol === 'IDM' ? {} : { tamper: 0 }),
    snr_db: 18.4,
    ...(own ? { last_seen: iso(t) } : {}),
  });

  const devices = new Map<string, DeviceRegistryEntry>();
  const entities: DemoEntity[] = [];
  for (const m of meters) {
    const device = own ? `demo_reader_${m.slug}` : board.id;
    if (own) devices.set(device, demoDevice(device, 'ESP32 SDR Meter', `${m.model} meter (${m.protocol})`, m.name, { serial_number: String(m.id), via_device_id: board.id, identifiers: [['mqtt', `${node}_${m.slug}`]] }));
    const label = own ? m.name : `SDR Meter Reader ${m.name}`;
    entities.push({
      entity_id: m.ids.reading,
      state: String(m.value(m.total)),
      attributes: { state_class: 'total_increasing', ...message(m, born), unit_of_measurement: m.unit, device_class: m.kind, friendly_name: label },
      reg: { device_id: device, name: own ? undefined : m.name },
    });
    entities.push({ entity_id: m.ids.id, state: String(m.id), attributes: { icon: 'mdi:identifier', friendly_name: `${label} ID` }, reg: { device_id: device, entity_category: 'diagnostic', name: own ? 'ID' : `${m.name} ID` } });
    if (own) entities.push({ entity_id: m.ids.lastSeen, state: iso(born), attributes: { device_class: 'timestamp', friendly_name: `${label} Last seen` }, reg: { device_id: device, entity_category: 'diagnostic', name: 'Last seen' } });
    if (m.protocol === 'R900') entities.push({ entity_id: m.ids.leak, state: 'off', attributes: { device_class: 'problem', friendly_name: `${label} ${own ? 'Leak warning' : 'leak'}` }, reg: { device_id: device } });
  }
  // The board's own health.
  const health: Array<[string, string, string, Record<string, unknown>]> = [
    ['binary_sensor', 'Receiver', 'on', { device_class: 'running' }],
    ['sensor', 'Messages decoded', '48213', { state_class: 'total_increasing' }],
    ['sensor', 'Input level', '-31.4', { unit_of_measurement: 'dBFS', state_class: 'measurement' }],
    ['sensor', 'Samples received', '100.0', { unit_of_measurement: '%', state_class: 'measurement' }],
    ['binary_sensor', 'Health problem', 'off', { device_class: 'problem', details: '' }],
    ['sensor', 'Processor load, network', '22', { unit_of_measurement: '%', state_class: 'measurement' }],
    ['sensor', 'Processor load, radio', '71', { unit_of_measurement: '%', state_class: 'measurement' }],
    ['sensor', 'Memory used', '61.2', { unit_of_measurement: '%', state_class: 'measurement' }],
    ['sensor', 'Chip temperature', '58', { unit_of_measurement: '°C', device_class: 'temperature', state_class: 'measurement' }],
    ['sensor', 'Wi-Fi signal', '-58', { unit_of_measurement: 'dBm', device_class: 'signal_strength', state_class: 'measurement' }],
    ['sensor', 'Running for', '212.4', { unit_of_measurement: 'h', device_class: 'duration', state_class: 'measurement' }],
    ['sensor', 'Last restart', 'Power on', {}],
  ];
  for (const [domain, name, state, attributes] of health) {
    entities.push({
      entity_id: `${domain}.sdr_meter_reader_${name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
      state,
      attributes: { ...attributes, friendly_name: `SDR Meter Reader ${name}` },
      reg: { device_id: board.id, entity_category: 'diagnostic', name },
    });
  }

  let next = 60;
  const publish = (ctx: DemoCtx, m: Meter) => {
    ctx.set(m.ids.reading, String(m.value(m.total)), message(m, Date.now()));
    if (own) ctx.set(m.ids.lastSeen, iso(Date.now()));
  };
  const all = [board, ...devices.values()];
  const primary = (own && opts.primary && devices.get(`demo_reader_${meters.find((m) => m.kind === opts.primary)?.slug}`)) || board;
  return {
    device: primary,
    extraDevices: all.filter((d) => d !== primary),
    platform: 'mqtt',
    entities,
    tick(ctx, dt) {
      if (!opts.simulate) return;
      for (const m of meters) m.total += (m.now * dt) / 3600;
      next -= dt;
      if (next > 0) return;
      next += 60;
      for (const m of meters) publish(ctx, m);
    },
    ws(_ctx, msg) {
      const ids: string[] = msg.entity_ids ?? msg.statistic_ids ?? [];
      const mine = meters.filter((m) => ids.includes(m.ids.reading));
      if (!mine.length) return undefined;
      const added = born - days * 1440 * MINUTE;
      const from = Math.max(Date.parse(msg.start_time), added);
      const out: Record<string, unknown> = {};
      for (const m of mine) {
        if (msg.type === 'history/history_during_period') {
          const rows: Array<{ s: string; lu: number }> = [];
          for (let t = from; t <= born; t += MINUTE) {
            const s = String(m.value(m.at(t)));
            if (s !== rows[rows.length - 1]?.s) rows.push({ s, lu: t / 1000 });
          }
          out[m.ids.reading] = rows;
        } else if (msg.type === 'recorder/statistics_during_period') {
          const rows: Array<{ start: number; end: number; change: number }> = [];
          const d = new Date(from);
          d.setHours(0, 0, 0, 0);
          while (d.getTime() <= born) {
            const start = d.getTime();
            d.setDate(d.getDate() + 1);
            rows.push({ start, end: d.getTime(), change: m.value(m.at(Math.min(d.getTime(), born))) - m.value(m.at(Math.max(start, added))) });
          }
          out[m.ids.reading] = rows;
        }
      }
      return Object.keys(out).length ? out : undefined;
    },
  };
}
