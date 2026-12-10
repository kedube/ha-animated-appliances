// The demo washer's day as the card reads it with the recorder's history: the run under way and what
// it has used, the load left after it, still there once the washer has switched itself off eight
// hours on (End of Cycle out), being unloaded, then gone.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DemoHass, type DemoCtx } from '../../src/shared/demo';
import { washerFixture } from '../../src/cards/ge-laundry/fixture';
import { changes, recall, used, valueAt, type Recorded } from '../../src/cards/ge-laundry/history';
import { interpret, seconds, type LaundryState } from '../../src/cards/ge-laundry/state';

const MIN = 60e3;
const id = (domain: string, suffix: string) => `${domain}.ms410276g_${suffix}`;
const M = id('sensor', 'laundry_machine_state');
const C = id('sensor', 'laundry_cycle');
const D = id('binary_sensor', 'laundry_door');
const TOTALS = [id('sensor', 'resource_cumulative_energy'), id('sensor', 'resource_cumulative_cold_water_liters'), id('sensor', 'resource_cumulative_hot_water_liters')];

function day() {
  const fx = washerFixture();
  const demo = new DemoHass().add(fx);
  let t = -1;
  const ctx = (time: number): DemoCtx => ({
    get: (e) => demo.states[e],
    set: (e, s, a) => demo.set(e, s, a),
    backdate: (e, ms) => demo.backdate(e, ms),
    time,
  });
  /** On through the day, a second at a time, to `to` seconds. */
  const go = (to: number) => {
    while (t < to) fx.tick!(ctx(++t), 1);
  };
  const history = (ids: string[], from: number, to?: number) =>
    demo.callWS<Record<string, unknown>>({
      type: 'history/history_during_period',
      start_time: new Date(from).toISOString(),
      ...(to !== undefined ? { end_time: new Date(to).toISOString() } : {}),
      entity_ids: ids,
      minimal_response: true,
      no_attributes: true,
    });
  /** What the card reads: the history over three days, with the states now. */
  const read = async (): Promise<{ rec: Recorded; s: LaundryState }> => {
    const now = Date.now();
    const res = await history([M, C, D], now - 72 * 3600e3);
    const st = demo.states;
    const rec = recall({ machine: changes(res[M]), cycle: changes(res[C]), door: changes(res[D]) }, { machine: st[M], cycle: st[C], door: st[D] }, now);
    const s = interpret(
      'washer',
      {
        machine: st[M].state,
        cycle: st[C].state,
        end: st[id('binary_sensor', 'laundry_end_of_cycle')].state === 'on',
        door: st[D].state === 'on',
        remaining: seconds(st[id('sensor', 'laundry_time_remaining')].state, 'min'),
        machineSince: Date.parse(st[M].last_changed),
        doorSince: Date.parse(st[D].last_changed),
        lastEnd: rec.last?.end,
        lastCycle: rec.lastCycle,
        openedSince: rec.openings,
      },
      now,
    );
    return { rec, s };
  };
  /** What a run used (kWh, litres), as the card works it out: the totals when it began, and when it ended (and settled) or now. */
  const usage = async (start: number, end?: number) => {
    const until = end !== undefined ? end + 10 * MIN : undefined;
    const res = await history(TOTALS, start, until);
    return used(
      TOTALS.map((x) => {
        const rows = changes(res[x]);
        const e = demo.states[x];
        return {
          kind: x.includes('energy') ? ('energy' as const) : ('water' as const),
          unit: e.attributes.unit_of_measurement,
          then: valueAt(rows, start) ?? NaN,
          now: until !== undefined ? (valueAt(rows, until) ?? NaN) : Number(e.state),
        };
      }),
    );
  };
  return { go, read, usage, demo };
}

const near = (a: number | undefined, b: number, tol = 2 * MIN) => a !== undefined && Math.abs(a - b) <= tol;

test('the demo washer mid-wash: the run began 14 minutes back (when it opened), and has used what the fill and wash do', async () => {
  const d = day();
  d.go(20);
  const { rec, s } = await d.read();
  assert.equal(s.phase, 'running');
  assert.ok(rec.run, 'a run under way');
  assert.ok(near(rec.run.start, Date.now() - 14 * MIN, 5e3));
  assert.ok(near(rec.run.ran, 14 * MIN, 5e3));
  const u = await d.usage(rec.run.start);
  assert.ok(Math.abs(u.energy! - 0.12) < 1e-9);
  assert.ok(Math.abs(u.water! - 31) < 1e-9);
});

test('the demo washer done and left, then off eight hours on with the load still in it, unloaded, empty', async () => {
  const d = day();
  // done: End of Cycle on, a while ago
  d.go(120);
  let { rec, s } = await d.read();
  assert.equal(s.phase, 'finished');
  assert.equal(s.loaded, true);
  assert.ok(near(s.unattended, Date.now() - 20 * MIN));
  assert.equal(rec.last?.end, s.finishedAt);
  // switched itself off: off, End of Cycle out; the history says it finished 8 hours ago and the door's stayed shut
  d.go(150);
  ({ rec, s } = await d.read());
  assert.equal(s.phase, 'off');
  assert.equal(d.demo.states[id('binary_sensor', 'laundry_end_of_cycle')].state, 'off');
  assert.equal(s.loaded, true);
  assert.ok(near(s.unattended, Date.now() - (8 * 60 + 10) * MIN, 5 * MIN));
  assert.equal(s.cycle, 'Normal');
  assert.equal(rec.openings, 0);
  // the whole run: what it used
  const u = await d.usage(rec.last!.start, rec.last!.end);
  assert.ok(Math.abs(u.energy! - 0.21) < 1e-9);
  assert.ok(Math.abs(u.water! - 53) < 1e-9);
  // the door opens: being unloaded
  d.go(160);
  ({ s } = await d.read());
  assert.equal(s.open, true);
  assert.equal(s.loaded, true);
  assert.equal(s.unattended, undefined);
  assert.ok(s.finishedAt !== undefined);
  // shut again: empty; and open again to load the next: empty, the drum shown as it is
  d.go(168);
  ({ s } = await d.read());
  assert.equal(s.loaded, false);
  d.go(175);
  ({ s } = await d.read());
  assert.equal(s.phase, 'standby');
  assert.equal(s.open, true);
  assert.equal(s.loaded, false);
});

test('the demo washer’s next run: a new run from its start, its use from nothing', async () => {
  const d = day();
  d.go(200);
  const { rec, s } = await d.read();
  assert.equal(s.phase, 'running');
  assert.ok(rec.run && rec.last, 'the run under way, and the last before it');
  assert.ok(rec.run.start > rec.last.end!, 'the last ended before this began');
  const u = await d.usage(rec.run.start);
  // Load Size Detection and Fill so far
  assert.ok(Math.abs(u.energy! - 0.06) < 1e-9, `energy ${u.energy}`);
  assert.ok(Math.abs(u.water! - 31) < 1e-9, `water ${u.water}`);
});
