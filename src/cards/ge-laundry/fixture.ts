import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';
import type { Change } from './history';
import type { Kind } from './model';

/**
 * A GE GFW650SSNWW washer and GFD65GSSNWW gas dryer as the GE Home (SmartHQ)
 * integration (simbaja/ha_gehome) sets them up:
 *  - each machine's device: "GE Washer <serial>" / "GE Dryer <serial>",
 *    made by GE, its model number as the model, the appliance's and the
 *    Wi-Fi module's software as its version;
 *  - its entities named "<serial> <ERD name>" with no entity naming of
 *    Home Assistant's (so their ids start with the serial number), most of
 *    them diagnostic: Laundry Machine State, Cycle, Sub Cycle, Time
 *    Remaining (minutes) and Delay Time Remaining (hours), End Of Cycle, the
 *    door, remote start and the Start Cycle button (there only while remote
 *    start is on);
 *  - the washer's options (soil, wash temperature, spin, rinse, Time Saver,
 *    Power Steam, PreWash, Tumble Care), its door lock and SmartDispense;
 *    the dryer's dryness and temperature, Wrinkle Care (extended tumble),
 *    EcoDry, its blocked-vent fault;
 *  - Sabbath mode, the clock and what they use (energy, water, gas, power).
 * The serial numbers and software versions are made up. Each runs through
 * a wash day in a few minutes: the washer mid-wash, then rinsing, spinning,
 * done and left (an hour passing in seconds), switched itself off eight
 * hours on with the load still in it, unloaded, loaded and started again,
 * filling; the dryer drying, cooling, done with Wrinkle Care, unloaded,
 * loaded and set for a remote start. Each keeps the history Home
 * Assistant's recorder would (`ws`): the run, the door, what it used.
 */
export const WASHER_DEVICE = 'demo_ge_washer';
export const DRYER_DEVICE = 'demo_ge_dryer';
const SERIAL: Record<Kind, string> = { washer: 'MS410276G', dryer: 'MS410281G' };

/** A stretch of the day: what the machine reports, for `s` seconds. */
interface Beat {
  s: number;
  machine: 'Off' | 'Standby' | 'Run' | 'Paused' | 'Finished' | 'Delay Run';
  sub?: string;
  /** Time remaining (min) at the start and the end of it. */
  left?: [number, number];
  door?: boolean;
  lock?: boolean;
  end?: boolean;
  remote?: boolean;
  /** How long ago it finished (min), from and to: the hours after the cycle, in seconds. */
  waited?: [number, number];
  /** With `waited`: how long after it finished (min) it switched itself off, End of Cycle going out with it. */
  offAfter?: number;
}

const WASHER_DAY: Beat[] = [
  { s: 32, machine: 'Run', sub: 'Wash', left: [38, 33], lock: true },
  { s: 10, machine: 'Run', sub: 'Drain', left: [33, 31], lock: true },
  { s: 26, machine: 'Run', sub: 'Rinse', left: [31, 24], lock: true },
  { s: 34, machine: 'Run', sub: 'Spin', left: [24, 1], lock: true },
  { s: 40, machine: 'Finished', end: true, left: [0, 0], waited: [0, 45] },
  // Tumble Care's eight hours over: off, End of Cycle out, the load still in it (only the history tells)
  { s: 14, machine: 'Off', waited: [8 * 60 + 5, 8 * 60 + 15], offAfter: 8 * 60 },
  { s: 10, machine: 'Off', door: true },
  { s: 6, machine: 'Off' },
  { s: 8, machine: 'Standby', door: true, left: [52, 52] },
  { s: 8, machine: 'Standby', left: [52, 52] },
  { s: 8, machine: 'Run', sub: 'Load Size Detection', left: [52, 52], lock: true },
  { s: 60, machine: 'Run', sub: 'Fill', left: [52, 49], lock: true },
  { s: 30, machine: 'Run', sub: 'Wash', left: [49, 38], lock: true },
];

const DRYER_DAY: Beat[] = [
  { s: 70, machine: 'Run', sub: 'Drying', left: [34, 6] },
  { s: 15, machine: 'Run', sub: 'Cool Down', left: [6, 1] },
  { s: 40, machine: 'Finished', end: true, left: [0, 0], waited: [0, 50] },
  { s: 10, machine: 'Finished', end: true, left: [0, 0], door: true },
  { s: 10, machine: 'Off' },
  { s: 10, machine: 'Standby', door: true, left: [45, 45] },
  { s: 20, machine: 'Delay Run', left: [45, 45], remote: true },
  { s: 30, machine: 'Run', sub: 'Drying', left: [45, 34] },
];

const DAYS: Record<Kind, Beat[]> = { washer: WASHER_DAY, dryer: DRYER_DAY };

const CYCLE: Record<Kind, string> = { washer: 'Normal', dryer: 'Mixed' };

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

function where(day: Beat[], t: number): { i: number; u: number } {
  const total = day.reduce((n, b) => n + b.s, 0);
  let x = ((t % total) + total) % total;
  for (let i = 0; i < day.length; i++) {
    if (x < day[i].s) return { i, u: x / day[i].s };
    x -= day[i].s;
  }
  return { i: 0, u: 0 };
}

/** The time a beat starts, in the day. */
function startOf(day: Beat[], i: number): number {
  return day.slice(0, i).reduce((n, b) => n + b.s, 0);
}

/** The beats of the run under way at beat i, or of the last one before it, in order (the day goes round). */
function runBeats(day: Beat[], i: number): number[] {
  const n = day.length;
  let j = i;
  for (let k = 0; k < n && day[j].machine !== 'Run'; k++) j = (j - 1 + n) % n;
  const out: number[] = [];
  for (let k = 0; k < n && day[j].machine === 'Run'; k++) {
    out.unshift(j);
    j = (j - 1 + n) % n;
  }
  return out;
}

/** History rows from `from` to `to` as history/history_during_period sends them: the state at `from` first, times in seconds. */
function clip(rows: Change[], from: number, to: number): Array<{ s: string; lu: number }> {
  const out: Array<{ s: string; lu: number }> = [];
  let first: string | undefined;
  for (const r of [...rows].sort((a, b) => a.t - b.t)) {
    if (r.t <= from) first = r.s;
    else if (r.t <= to) out.push({ s: r.s, lu: r.t / 1000 });
  }
  if (first !== undefined) out.unshift({ s: first, lu: from / 1000 });
  return out;
}

/**
 * The run the recorder's history tells of (wall-clock ms, moved back with the hours the demo passes in
 * seconds): when it began and ended, the machine's states and the door's changes since, what each
 * running total has gone up by since it began, and the machine's and the door's history before it
 * (what of it comes before the run, once the run has been moved back).
 */
interface Story {
  start: number;
  end?: number;
  after: Change[];
  doorAfter: Change[];
  spent: Record<string, number>;
  prior: Change[];
  priorDoor: Change[];
}

/** Rows a run's story has before it: those before it began (and the two minutes on standby before). */
const before = (s: Story, rows: Change[]) => rows.filter((r) => r.t < s.start - 2 * 60000);

/** The machine state's history with a run's story: the history before it, standby, the run, Finished and what came after. */
function machineRows(s: Story): Change[] {
  const rows: Change[] = [...before(s, s.prior), { s: 'Standby', t: s.start - 2 * 60000 }, { s: 'Run', t: s.start }];
  if (s.end !== undefined) rows.push({ s: 'Finished', t: s.end }, ...s.after);
  return rows;
}

function laundryFixture(kind: Kind): DemoFixture {
  const sn = SERIAL[kind];
  const id = sn.toLowerCase();
  const day = DAYS[kind];
  const e = (domain: string, suffix: string) => `${domain}.${id}_${suffix}`;
  const ID = {
    machine: e('sensor', 'laundry_machine_state'),
    cycle: e('sensor', 'laundry_cycle'),
    sub: e('sensor', 'laundry_sub_cycle'),
    end: e('binary_sensor', 'laundry_end_of_cycle'),
    remaining: e('sensor', 'laundry_time_remaining'),
    delay: e('sensor', 'laundry_delay_time_remaining'),
    door: e('binary_sensor', 'laundry_door'),
    remote: e('binary_sensor', 'laundry_remote_status'),
    start: e('button', 'start_cycle'),
    sabbath: e('switch', 'sabbath_mode'),
    clock: e('sensor', 'clock_time'),
    lock: e('binary_sensor', 'laundry_washer_door_lock'),
    loads: e('sensor', 'laundry_washer_smart_dispense_loads_left'),
    energy: e('sensor', 'resource_cumulative_energy'),
    gas: e('sensor', 'resource_cumulative_gas_cubic_feet'),
    cold: e('sensor', 'resource_cumulative_cold_water_liters'),
    hot: e('sensor', 'resource_cumulative_hot_water_liters'),
    power: e('sensor', 'resource_dsm_power_usage_instantaneous_power_w'),
  };
  const first = day[0];
  // a diagnostic entity, named as the integration names them
  const diag = { entity_category: 'diagnostic' as const };
  const ent = (entity_id: string, state: string, name: string, attributes: Record<string, any> = {}, reg: Record<string, any> = {}): DemoEntity => ({
    entity_id,
    state,
    attributes: { friendly_name: `${sn} ${name}`, ...attributes },
    reg: { has_entity_name: false, ...reg },
  });
  const minutes = { unit_of_measurement: 'min', device_class: 'duration' };
  const entities: DemoEntity[] = [
    ent(ID.machine, first.machine, 'Laundry Machine State', { icon: kind === 'dryer' ? 'mdi:tumble-dryer' : undefined }, diag),
    ent(ID.cycle, CYCLE[kind], 'Laundry Cycle', { icon: 'mdi:state-machine' }),
    ent(ID.sub, first.sub ?? '---', 'Laundry Sub Cycle', { icon: 'mdi:state-machine' }),
    ent(ID.end, 'off', 'Laundry End Of Cycle'),
    ent(ID.remaining, String(first.left?.[0] ?? 0), 'Laundry Time Remaining', minutes),
    ent(ID.delay, '0.0', 'Laundry Delay Time Remaining', { unit_of_measurement: 'h', device_class: 'duration' }),
    ent(ID.door, 'off', 'Laundry Door', { device_class: 'door' }, diag),
    ent(ID.remote, 'off', 'Laundry Remote Status', {}, diag),
    ent(ID.start, 'unavailable', 'Start Cycle', { icon: 'mdi:play-circle' }),
    ent(ID.sabbath, 'off', 'Sabbath Mode'),
    ent(ID.clock, clockNow(), 'Clock Time', {}, diag),
  ];
  if (kind === 'washer') {
    entities.push(
      ent(ID.lock, first.lock ? 'on' : 'off', 'Laundry Washer Door Lock', {}, diag),
      ent(e('sensor', 'laundry_washer_soil_level'), 'Normal', 'Laundry Washer Soil Level', { icon: 'mdi:emoticon-poop' }, diag),
      ent(e('sensor', 'laundry_washer_washtemp_level'), 'Warm', 'Laundry Washer Washtemp Level', {}, diag),
      ent(e('sensor', 'laundry_washer_spintime_level'), 'High', 'Laundry Washer Spintime Level', { icon: 'mdi:speedometer' }, diag),
      ent(e('sensor', 'laundry_washer_rinse_option'), 'Normal', 'Laundry Washer Rinse Option', { icon: 'mdi:shimmer' }, diag),
      ent(e('binary_sensor', 'laundry_washer_timesaver'), 'off', 'Laundry Washer Timesaver', {}, diag),
      ent(e('binary_sensor', 'laundry_washer_powersteam'), 'off', 'Laundry Washer Powersteam', {}, diag),
      ent(e('binary_sensor', 'laundry_washer_prewash'), 'off', 'Laundry Washer Prewash', {}, diag),
      ent(e('binary_sensor', 'laundry_washer_tumblecare'), 'on', 'Laundry Washer Tumblecare', {}, diag),
      ent(ID.loads, '23', 'Laundry Washer Smart Dispense Loads Left', { unit_of_measurement: 'loads' }, diag),
      ent(e('sensor', 'laundry_washer_smart_dispense_tank_status'), 'Full', 'Laundry Washer Smart Dispense Tank Status', {}, diag),
      ent(ID.energy, '41870', 'Resource Cumulative Energy', { unit_of_measurement: 'Wh', device_class: 'energy', state_class: 'total_increasing' }, diag),
      ent(ID.cold, '9412', 'Resource Cumulative Cold Water Liters', { unit_of_measurement: 'L', device_class: 'water', state_class: 'total_increasing' }, diag),
      ent(ID.hot, '2216', 'Resource Cumulative Hot Water Liters', { unit_of_measurement: 'L', device_class: 'water', state_class: 'total_increasing' }, diag),
    );
  } else {
    entities.push(
      ent(e('binary_sensor', 'laundry_dryer_blocked_vent_fault'), 'off', 'Laundry Dryer Blocked Vent Fault', { icon: 'mdi:alert-circle' }, diag),
      ent(e('sensor', 'laundry_dryer_drynessnew_level'), 'Dry', 'Laundry Dryer Drynessnew Level', {}, diag),
      ent(e('sensor', 'laundry_dryer_temperaturenew_option'), 'Medium', 'Laundry Dryer Temperaturenew Option', {}, diag),
      ent(e('sensor', 'laundry_dryer_tumble_status'), 'Disable', 'Laundry Dryer Tumble Status', {}, diag),
      ent(e('sensor', 'laundry_dryer_extended_tumble_option_selection'), 'Enable', 'Laundry Dryer Extended Tumble Option Selection', {}, diag),
      ent(e('binary_sensor', 'laundry_dryer_washerlink_status'), 'off', 'Laundry Dryer Washerlink Status', {}, diag),
      ent(e('binary_sensor', 'laundry_dryer_level_sensor_disabled'), 'off', 'Laundry Dryer Level Sensor Disabled', {}, diag),
      ent(e('sensor', 'laundry_dryer_ecodry_option_selection'), 'Disabled', 'Laundry Dryer Ecodry Option Selection', {}, diag),
      ent(ID.energy, '18240', 'Resource Cumulative Energy', { unit_of_measurement: 'Wh', device_class: 'energy', state_class: 'total_increasing' }, diag),
      ent(ID.gas, '1386.4', 'Resource Cumulative Gas Cubic Feet', { unit_of_measurement: 'ft³', device_class: 'gas', state_class: 'total_increasing' }, diag),
    );
  }
  entities.push(ent(ID.power, first.machine === 'Run' ? (kind === 'washer' ? '182' : '310') : '2', 'Resource Dsm Power Usage Instantaneous Power W', { unit_of_measurement: 'W', device_class: 'power', state_class: 'measurement' }, diag));

  /** Where the day is: the demo's clock, moved on by a remote start. */
  let skip = 0;
  let last = -1;
  let used = 0;
  /** The whole cycle's time (min): what standby shows before it starts. */
  const full = Math.max(...day.map((b) => b.left?.[0] ?? 0));
  /** What a beat of a run uses, as it begins: [running total, how much, its decimals]. A gas dryer burns gas while it dries, not while it cools. */
  const uses = (b: Beat): Array<[string, number, number]> =>
    b.machine !== 'Run'
      ? []
      : kind === 'washer'
        ? [
            [ID.energy, 30, 0],
            [ID.cold, b.sub === 'Fill' || b.sub === 'Rinse' ? 22 : 0, 0],
            [ID.hot, b.sub === 'Fill' ? 9 : 0, 0],
          ]
        : [
            [ID.energy, 60, 0],
            [ID.gas, b.sub === 'Cool Down' ? 0 : 7, 1],
          ];
  let story: Story | undefined;
  /** The page opening part way through the day: the run under way (or the last) began, and used, as long ago as it's gone. */
  const begin = (i: number, u: number, now: number): Story => {
    const beats = runBeats(day, i);
    const spent: Record<string, number> = {};
    for (const j of beats) {
      if (j === i) break;
      for (const [eid, n] of uses(day[j])) spent[eid] = (spent[eid] ?? 0) + n;
    }
    const b = day[i];
    if (b.machine === 'Run') return { start: Math.round(now - (full - (b.left ? lerp(b.left[0], b.left[1], u) : full)) * 60000), after: [], doorAfter: [], spent, prior: [], priorDoor: [] };
    const end = now - 60 * 60000;
    return { start: end - full * 60000, end, after: [], doorAfter: [], spent, prior: [], priorDoor: [] };
  };
  const apply = (ctx: DemoCtx, i: number, u: number, entering: boolean) => {
    const b = day[i];
    const now = Date.now();
    const was = ctx.get(ID.machine)?.state;
    if (used === 0) story = begin(i, u, now);
    ctx.set(ID.machine, b.machine);
    if (entering && b.machine === 'Run' && (was !== 'Run' || used === 0)) {
      // a cycle already under way when the page opens: it began as long ago as it's run
      const ran = full - (b.left ? lerp(b.left[0], b.left[1], u) : full);
      if (ran > 0) ctx.backdate?.(ID.machine, ran * 60000);
      if (used > 0) {
        // a new run, the last in the history before it (the latest rows of it: the demo goes round all day)
        const prev = story;
        story = {
          start: Math.round(now - Math.max(0, ran) * 60000),
          after: [],
          doorAfter: [],
          spent: {},
          prior: prev ? machineRows(prev).slice(-24) : [],
          priorDoor: prev ? [...before(prev, prev.priorDoor), ...prev.doorAfter].slice(-24) : [],
        };
      }
    }
    if (story && b.machine !== 'Run' && b.machine !== 'Paused' && story.end === undefined) story.end = now;
    if (story?.end !== undefined && entering && was !== b.machine && !b.waited) story.after.push({ s: b.machine, t: now });
    ctx.set(ID.sub, b.machine === 'Run' || b.machine === 'Paused' ? (b.sub ?? '---') : '---');
    ctx.set(ID.cycle, b.machine === 'Off' ? '---' : CYCLE[kind]);
    ctx.set(ID.remaining, String(b.left ? Math.round(lerp(b.left[0], b.left[1], u)) : 0));
    const door = b.door ? 'on' : 'off';
    if (story?.end !== undefined && ctx.get(ID.door)?.state !== door) story.doorAfter.push({ s: door, t: now });
    ctx.set(ID.door, door);
    ctx.set(ID.end, b.end ? 'on' : 'off');
    ctx.set(ID.remote, b.remote ? 'on' : 'off');
    ctx.set(ID.start, b.remote ? (ctx.get(ID.start)?.state === 'unavailable' ? 'unknown' : undefined) : 'unavailable');
    if (kind === 'washer') ctx.set(ID.lock, b.lock ? 'on' : 'off');
    const running = b.machine === 'Run';
    const power = running ? (kind === 'washer' ? (b.sub === 'Spin' ? 420 : b.sub === 'Fill' ? 40 : 182) : 310) : b.machine === 'Off' ? 1 : 3;
    ctx.set(ID.power, String(power));
    if (b.waited) {
      // the hours after the cycle: its end, longer ago each second (and the run, and switching itself off, with it)
      const ago = lerp(b.waited[0], b.waited[1], u) * 60000;
      const off = (b.offAfter ?? 0) * 60000;
      ctx.backdate?.(ID.end, ago - off);
      ctx.backdate?.(ID.machine, ago - off);
      if (story) {
        story.end = Math.round(now - ago);
        story.start = story.end - full * 60000;
        story.after = b.offAfter !== undefined ? [{ s: b.machine, t: story.end + off }] : [];
        story.doorAfter = [];
      }
    }
    if (entering && running) {
      // what the load used
      for (const [eid, n, digits] of uses(b)) {
        const v = Number(ctx.get(eid)?.state);
        if (!n || !Number.isFinite(v)) continue;
        ctx.set(eid, (v + n).toFixed(digits));
        if (story) story.spent[eid] = (story.spent[eid] ?? 0) + n;
      }
    }
  };

  /** What the recorder has: the machine's run, the cycle, the door, the running totals (as of now). */
  const recorded = (ctx: DemoCtx, eid: string, now: number): Change[] | undefined => {
    const s = story;
    if (eid === ID.machine) return s ? machineRows(s) : [{ s: ctx.get(eid)?.state ?? 'Off', t: 0 }];
    if (eid === ID.cycle) return [{ s: CYCLE[kind], t: 0 }];
    if (eid === ID.door) return [{ s: 'off', t: 0 }, ...(s ? [...before(s, s.priorDoor), ...s.doorAfter] : [])];
    if (eid === ID.energy || eid === ID.cold || eid === ID.hot || eid === ID.gas) {
      const v = Number(ctx.get(eid)?.state);
      if (!Number.isFinite(v)) return undefined;
      const spent = s?.spent[eid] ?? 0;
      const digits = eid === ID.gas ? 1 : 0;
      return [
        { s: (v - spent).toFixed(digits), t: s?.start ?? 0 },
        // what it has gone up by, since the run began (a moment after, if the run began just now)
        { s: v.toFixed(digits), t: Math.max((s?.start ?? 0) + 1, Math.min(now, s?.end ?? now)) },
      ];
    }
    return undefined;
  };
  const mine = new Set(Object.values(ID));

  const device = demoDevice(kind === 'washer' ? WASHER_DEVICE : DRYER_DEVICE, 'GE', kind === 'washer' ? 'GFW650SSNWW' : 'GFD65GSSNWW', `GE ${kind === 'washer' ? 'Washer' : 'Dryer'} ${sn}`, {
    serial_number: sn,
    sw_version: kind === 'washer' ? 'Appliance=0.0.4.11/Wifi=1.4.3' : 'Appliance=0.0.3.6/Wifi=1.4.3',
    identifiers: [['ge_home', kind === 'washer' ? '00:1D:C9:4A:12:6E' : '00:1D:C9:4A:12:7B']],
  });

  return {
    device,
    platform: 'ge_home',
    entities,
    services: { button: ['press'], switch: ['turn_on', 'turn_off'] },
    service(ctx, domain, service, data) {
      if (domain === 'button' && service === 'press' && data.entity_id === ID.start) {
        // the integration starts it by setting the remote delay to none: on to the next beat that runs
        const at = where(day, ctx.time + skip);
        if (day[at.i].machine !== 'Delay Run' || ctx.get(ID.remote)?.state !== 'on') throw new Error('Remote start is not enabled');
        const next = (at.i + 1) % day.length;
        skip += startOf(day, next) - (startOf(day, at.i) + at.u * day[at.i].s) + 0.01;
        ctx.set(ID.start, new Date().toISOString());
        last = -1;
        this.tick?.(ctx, 0);
        return true;
      }
      if (domain === 'switch' && data.entity_id === ID.sabbath) {
        ctx.set(ID.sabbath, service === 'turn_on' ? 'on' : 'off');
        return true;
      }
      return false;
    },
    tick(ctx, _dt) {
      const at = where(day, ctx.time + skip);
      const entering = at.i !== last;
      last = at.i;
      apply(ctx, at.i, at.u, entering);
      used++;
      if (used % 30 === 0) ctx.set(ID.clock, clockNow());
    },
    ws(ctx, msg) {
      // the recorder's history, as history/history_during_period answers
      if (msg.type !== 'history/history_during_period') return undefined;
      const ids: string[] = Array.isArray(msg.entity_ids) ? msg.entity_ids : [];
      if (!ids.some((x) => mine.has(x))) return undefined;
      const now = Date.now();
      const from = Date.parse(String(msg.start_time));
      const to = msg.end_time ? Date.parse(String(msg.end_time)) : now;
      const out: Record<string, Array<{ s: string; lu: number }>> = {};
      for (const x of ids) {
        const rows = recorded(ctx, x, now);
        if (rows && Number.isFinite(from)) out[x] = clip(rows, from, Math.min(now, to));
      }
      return out;
    },
  };
}

function clockNow(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:00`;
}

export const washerFixture = (): DemoFixture => laundryFixture('washer');
export const dryerFixture = (): DemoFixture => laundryFixture('dryer');
