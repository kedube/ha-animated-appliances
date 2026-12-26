import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';
import { GAL_PER_FT3, GAL_PER_M3, type Register } from './model';

/** What the demo's meter is, whichever program reads it. */
export const NEPTUNE_ID = '1553208074';
export const NEPTUNE_DEVICE = 'demo_neptune';

export interface NeptuneFixtureOptions {
  /** Which program publishes the radio (they name and scale things differently). */
  via?: 'rtlamr2mqtt' | 'amr2mqtt' | 'rtl_433';
  /** What the register counts in (rtl_433 sends its bare count, whichever it is). */
  register?: Register;
  /** Water comes and goes on its own. */
  simulate?: boolean;
  /** How long ago the water last ran, in minutes: 0 (the default) is up to now. */
  idle?: number;
  /** Readings only every quarter hour, as Neptune's radio takes them (else also every 15 s in the last minutes water ran). */
  quarterly?: boolean;
}

/** The entities' ids, as each program's names give them. */
export function neptuneIds(via: NeptuneFixtureOptions['via'] = 'rtlamr2mqtt') {
  const p = via === 'rtl_433' ? 'sensor.neptune_r900_1553208074' : 'sensor.water_meter';
  return {
    reading: `${p}_${via === 'rtl_433' ? 'consumption_value' : via === 'amr2mqtt' ? 'consumption' : 'reading'}`,
    lastSeen: `${p}_last_seen`,
    leakNow: `${p}_leak_now`,
    leak: `${p}_leak`,
    backflow: `${p}_back_flow`,
    noUse: `${p}_no_use`,
  };
}

const START = 84_213.7; // gallons, at the simulation's start
const MINUTE = 60_000;

/** A day's use in the demo's house, by hour: showers in the morning, supper, laundry at the weekend. */
function hourly(day: Date): number[] {
  const k = day.getDate() * 7 + day.getDay();
  const wash = day.getDay() === 0 || day.getDay() === 6 ? 34 : 0;
  const vary = (i: number) => 0.7 + (((k * 31 + i * 17) % 13) / 13) * 0.7;
  return Array.from({ length: 24 }, (_, i) => {
    const base = i === 6 || i === 7 ? 27 : i === 8 ? 9 : i === 12 ? 6 : i === 10 && wash ? wash : i >= 17 && i <= 20 ? 11 : i > 8 && i < 23 ? 3 : 0;
    return base * vary(i);
  });
}

/** The readings of the last days, going back from the start's: a quarter hour apart, and every 15 s in the last few minutes water ran. */
function pastReadings(born: number, days: number, idle: number, quarterly = false): Array<{ t: number; v: number }> {
  const now = born - idle * MINUTE;
  const out: Array<{ t: number; v: number }> = [];
  let v = START;
  for (let t = now; !quarterly && t > now - 4 * MINUTE; t -= 15_000) {
    out.push({ t, v });
    v -= 0.5;
  }
  for (let t = quarterly ? now : now - 5 * MINUTE; t > now - days * 24 * 60 * MINUTE; t -= 15 * MINUTE) {
    const d = new Date(t);
    out.push({ t, v });
    // quarterly: a tap has been running this last hour, whatever the time of day
    v -= quarterly && t > now - 60 * MINUTE ? 13.5 : Math.round((hourly(d)[d.getHours()] / 4) * 10) / 10;
  }
  return out.reverse();
}

/** The state a program writes for so many gallons more than the start's: in the register's unit with the radio's decimals, or its bare count of the last one. */
export function neptuneReading(more: number, register: Register = 'gallons', bare = false): string {
  const [g, dec] = { gallons: [1, 1], cubic_feet: [GAL_PER_FT3, 2], cubic_meters: [GAL_PER_M3, 3] }[register];
  const count = Math.floor(((START + more) / g) * 10 ** dec + 1e-6);
  return bare ? String(count) : (count / 10 ** dec).toFixed(dec);
}

/** The Neptune meter as a software radio's program publishes it over MQTT. */
export function neptuneFixture(opts: NeptuneFixtureOptions = {}): DemoFixture {
  const via = opts.via ?? 'rtlamr2mqtt';
  const ids = neptuneIds(via);
  const write = (gal: number): string => neptuneReading(gal - START, opts.register, via === 'rtl_433');
  const unit = via === 'rtl_433' ? {} : { unit_of_measurement: { gallons: 'gal', cubic_feet: 'ft³', cubic_meters: 'm³' }[opts.register ?? 'gallons'] };
  const idle = opts.idle ?? 0;
  const born = Date.now();
  const flags = { NoUse: 1, BackFlow: 0, Leak: 1, LeakNow: 0 };
  const seen = () => new Date(Math.floor(Date.now() / 1000) * 1000).toISOString();

  const entities: DemoEntity[] = [
    via === 'rtlamr2mqtt'
      ? {
          entity_id: ids.reading,
          state: write(START),
          attributes: { friendly_name: 'Water Meter Reading', state_class: 'total_increasing', device_class: 'water', ...unit, Unkn1: 163, Unkn3: 0, ...flags, protocol: 'r900' },
        }
      : {
          entity_id: ids.reading,
          state: write(START),
          attributes:
            via === 'amr2mqtt'
              ? { friendly_name: 'Water Meter Consumption', state_class: 'total', icon: 'mdi:water', ...unit }
              : { friendly_name: 'Neptune-R900 1553208074 Consumption Value', state_class: 'total_increasing' },
        },
  ];
  if (via === 'amr2mqtt') {
    const flag = (id: string, name: string, v: number): DemoEntity => ({ entity_id: id, state: String(v), attributes: { friendly_name: `Water Meter ${name}`, state_class: 'measurement' } });
    entities.push(flag(ids.noUse, 'No Use', 1), flag(ids.backflow, 'Back Flow', 0), flag(ids.leak, 'Leak', 1), flag(ids.leakNow, 'Leak Now', 0));
  }
  if (via !== 'rtl_433') {
    entities.push({ entity_id: ids.lastSeen, state: seen(), attributes: { friendly_name: 'Water Meter Last Seen', device_class: 'timestamp' } });
  }

  // The simulation: a tap or shower for a while, then a pause. A message every 15 s brings the reading up to date.
  let gal = START;
  let flow = 2.1;
  let phase = 95;
  let next = 15;
  const SPELLS = [
    { flow: 0, s: 90 },
    { flow: 1.4, s: 45 },
    { flow: 0, s: 90 },
    { flow: 2.4, s: 105 },
    { flow: 0, s: 90 },
    { flow: 6.2, s: 75 },
  ];
  let spell = -1;

  return {
    device:
      via === 'rtl_433'
        ? demoDevice(NEPTUNE_DEVICE, 'rtl_433', 'Neptune-R900', 'Neptune-R900-1553208074')
        : via === 'amr2mqtt'
          ? demoDevice(NEPTUNE_DEVICE, '', '', 'Water Meter', { manufacturer: null, model: null, identifiers: [['mqtt', `amr2mqtt_${NEPTUNE_ID}`]] })
          : demoDevice(NEPTUNE_DEVICE, 'RTLAMR2MQTT', 'Smart Meter', 'Water Meter', { serial_number: NEPTUNE_ID, identifiers: [['mqtt', `meter_${NEPTUNE_ID}`]] }),
    platform: 'mqtt',
    entities,
    tick(ctx: DemoCtx, dt: number) {
      if (!opts.simulate) return;
      phase -= dt;
      if (phase <= 0) {
        spell = (spell + 1) % SPELLS.length;
        flow = SPELLS[spell].flow;
        phase = SPELLS[spell].s;
      }
      gal += (flow / 60) * dt;
      next -= dt;
      if (next <= 0) {
        next += 15;
        ctx.set(ids.reading, write(Math.floor(gal * 10) / 10));
        if (via !== 'rtl_433') ctx.set(ids.lastSeen, seen());
      }
    },
    ws(_ctx: DemoCtx, msg: Record<string, any>) {
      if (msg.type === 'history/history_during_period') {
        if (!msg.entity_ids?.includes(ids.reading)) return undefined;
        const from = Date.parse(msg.start_time);
        const rows = pastReadings(born, 45, idle, opts.quarterly);
        const before = rows.filter((r) => r.t <= from).pop();
        const since = rows.filter((r) => r.t > from);
        const all = before ? [{ t: from, v: before.v }, ...since] : since;
        let last = '';
        return { [ids.reading]: all.map((r) => ({ s: write(r.v), lu: r.t / 1000 })).filter((r) => r.s !== last && ((last = r.s), true)) };
      }
      if (msg.type === 'recorder/statistics_during_period') {
        if (!msg.statistic_ids?.includes(ids.reading)) return undefined;
        const rows: Array<{ start: number; end: number; change: number }> = [];
        const d = new Date(msg.start_time);
        d.setHours(0, 0, 0, 0);
        const all = pastReadings(born, 45, idle, opts.quarterly);
        const at = (t: number) => Number(write(all.filter((r) => r.t <= t).pop()?.v ?? all[0].v));
        while (d.getTime() <= born) {
          const start = d.getTime();
          d.setDate(d.getDate() + 1);
          rows.push({ start, end: d.getTime(), change: at(Math.min(d.getTime(), born)) - at(start) });
        }
        return { [ids.reading]: rows };
      }
      return undefined;
    },
  };
}
