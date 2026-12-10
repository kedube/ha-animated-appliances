// What the GE washer and dryer cards take from Home Assistant's history: the runs (pauses left out,
// an outage not breaking one), when the last ended and its cycle, the door's openings since, and
// what a run used of each running total, in the units Home Assistant shows.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { changes, currentRun, lastRun, openings, runs, stateAt, used, usedText, valueAt, withNow, type Change } from '../../src/cards/ge-laundry/history';
import { known } from '../../src/cards/ge-laundry/state';

const MIN = 60e3;
const T = Date.parse('2026-12-10T12:00:00Z');
const at = (min: number) => T + min * MIN;
const rows = (...xs: Array<[string, number]>): Change[] => xs.map(([s, m]) => ({ s, t: at(m) }));

test('history rows: the compressed form (seconds, last_changed where it differs) and whole states, oldest first', () => {
  const h = changes([
    { s: 'Run', lu: at(10) / 1000 },
    { s: 'Standby', lu: at(5) / 1000 + 30, lc: at(5) / 1000 },
    { state: 'Finished', last_changed: new Date(at(60)).toISOString() },
    { s: 'Paused' },
    null,
    'Off',
  ]);
  assert.deepEqual(h, rows(['Standby', 5], ['Run', 10], ['Finished', 60]));
  assert.deepEqual(changes(undefined), []);
  assert.deepEqual(changes({}), []);
});

test('the state now is added to the history only when the recorder hasn’t written it yet', () => {
  const h = rows(['Standby', 0], ['Run', 10]);
  const run = { state: 'Run', last_changed: new Date(at(10)).toISOString() };
  assert.equal(withNow(h, run), h);
  const done = { state: 'Finished', last_changed: new Date(at(50)).toISOString() };
  assert.deepEqual(withNow(h, done), rows(['Standby', 0], ['Run', 10], ['Finished', 50]));
  assert.equal(withNow(h, undefined), h);
  assert.equal(withNow(h, { state: 'Run', last_changed: 'never' }), h);
});

test('a run: Run and Paused unbroken, its time running with the pauses left out', () => {
  const h = rows(['Standby', 0], ['Run', 10], ['Paused', 30], ['Run', 45], ['Finished', 70], ['Off', 80]);
  const rs = runs(h, at(100));
  assert.equal(rs.length, 1);
  assert.deepEqual(rs[0], { start: at(10), end: at(70), ran: 45 * MIN });
  assert.equal(currentRun(rs), undefined);
  assert.equal(lastRun(rs), rs[0]);
});

test('a run under way: its time running up to now, the last ended run still there', () => {
  const h = rows(['Run', 0], ['Finished', 40], ['Standby', 300], ['Run', 310], ['Paused', 320], ['Run', 325]);
  const rs = runs(h, at(340));
  assert.equal(rs.length, 2);
  assert.deepEqual(currentRun(rs), { start: at(310), ran: 25 * MIN });
  assert.equal(lastRun(rs)?.end, at(40));
  // paused now: the pause isn't counted
  const paused = runs(rows(['Run', 0], ['Paused', 20]), at(60));
  assert.equal(currentRun(paused)?.ran, 20 * MIN);
});

test('a Home Assistant restart in the middle of a run doesn’t break it, or end it', () => {
  const h = rows(['Run', 0], ['unavailable', 20], ['unknown', 21], ['Run', 22], ['Finished', 50]);
  const rs = runs(h, at(60));
  assert.equal(rs.length, 1);
  assert.deepEqual(rs[0], { start: at(0), end: at(50), ran: 50 * MIN });
  // a delayed start isn't running
  assert.deepEqual(runs(rows(['Delay Run', 0], ['Run', 30], ['Finished', 60]), at(70)), [{ start: at(30), end: at(60), ran: 30 * MIN }]);
});

test('the cycle a run ran: the last named by its end, past the --- some models clear it to', () => {
  const cyc = rows(['Normal', 0], ['Delicates', 5], ['---', 70], ['Normal', 200]);
  assert.equal(stateAt(cyc, at(70), known), 'Delicates');
  assert.equal(stateAt(cyc, at(70)), '---');
  assert.equal(stateAt(cyc, at(-1)), undefined);
  assert.equal(stateAt(rows(['Normal', 0], ['unavailable', 10]), at(20)), 'Normal');
});

test('the door’s openings since a run ended; a restart’s unavailable is not an opening', () => {
  const door = rows(['off', 0], ['on', 5], ['off', 6], ['on', 80], ['off', 82], ['unavailable', 90], ['off', 91], ['on', 100]);
  assert.equal(openings(door, at(70)), 2);
  assert.equal(openings(door, at(85)), 1);
  assert.equal(openings(door, at(120)), 0);
  // open across a restart: one opening
  assert.equal(openings(rows(['off', 0], ['on', 80], ['unavailable', 90], ['on', 91]), at(70)), 1);
});

test('a running total at a time: its last number then, else the first after (the history’s first row)', () => {
  const h = rows(['41870', 0], ['unknown', 3], ['41900', 10], ['41930', 20]);
  assert.equal(valueAt(h, at(15)), 41900);
  assert.equal(valueAt(h, at(5)), 41870);
  assert.equal(valueAt(h, at(-5)), 41870);
  assert.equal(valueAt(h, at(30)), 41930);
  assert.equal(valueAt([], at(0)), undefined);
});

test('what a run used, in kWh, litres and cubic feet, whatever units the totals are in', () => {
  const u = used([
    { kind: 'energy', unit: 'Wh', now: 42080, then: 41870 },
    { kind: 'water', unit: 'L', now: 9456, then: 9412 },
    { kind: 'water', unit: 'mL', now: 2225000, then: 2216000 },
    { kind: 'gas', unit: 'ft³', now: 1400.4, then: 1386.4 },
  ]);
  assert.ok(Math.abs(u.energy! - 0.21) < 1e-9);
  assert.ok(Math.abs(u.water! - 53) < 1e-9);
  assert.ok(Math.abs(u.gas! - 14) < 1e-9);
  // gallons and CCF, as Home Assistant shows them to US users
  const us = used([
    { kind: 'water', unit: 'gal', now: 110, then: 100 },
    { kind: 'gas', unit: 'CCF', now: 2.5, then: 2.36 },
  ]);
  assert.ok(Math.abs(us.water! - 37.85411784) < 1e-9);
  assert.ok(Math.abs(us.gas! - 14) < 1e-9);
});

test('a total that was reset, isn’t known or has a unit not known is left out, and with it the rest of its kind', () => {
  const u = used([
    { kind: 'energy', unit: 'kWh', now: 0.1, then: 512.4 },
    { kind: 'water', unit: 'L', now: 9456, then: 9412 },
    { kind: 'water', unit: 'L', now: NaN, then: 2216 },
    { kind: 'gas', unit: 'therm', now: 3, then: 2 },
  ]);
  assert.deepEqual(u, {});
  assert.deepEqual(used([{ kind: 'energy', unit: undefined, now: 2, then: 1 }]), {});
});

test('in words: litres and cubic metres, or gallons and cubic feet (Home Assistant’s unit system)', () => {
  const u = { energy: 0.21, water: 53, gas: 14 };
  assert.equal(usedText(u, false), '0.21 kWh · 53 L · 0.40 m³');
  assert.equal(usedText(u, true), '0.21 kWh · 14 gal · 14.0 ft³');
  assert.equal(usedText({ water: 30 }, true), '7.9 gal');
  assert.equal(usedText({ energy: 12.34, water: 6.25 }, false), '12.3 kWh · 6.3 L');
  assert.equal(usedText({}, false), undefined);
  // the card's number format
  assert.equal(usedText({ energy: 0.5 }, false, (n, d) => `≈${n.toFixed(d)}`), '≈0.50 kWh');
});
