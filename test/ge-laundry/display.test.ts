// What the GE washer's and dryer's displays show: the time, the step lit, the options, End scrolling,
// PAUSE, AP for a remote start, the SmartDispense loads in turn with the time.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { displayView } from '../../src/cards/ge-laundry/display';
import { interpret, type Readings } from '../../src/cards/ge-laundry/state';
import type { Kind } from '../../src/cards/ge-laundry/model';

const NOW = Date.parse('2026-12-10T12:00:00Z');
const view = (kind: Kind, r: Readings, o = {}) => displayView(interpret(kind, r, NOW), { online: true, ...o }, NOW);
const shown = (v: ReturnType<typeof displayView>) => v.frames[v.key].cells.join('');

test('off, the display is dark', () => {
  assert.equal(view('washer', { machine: 'Off' }).awake, false);
  assert.equal(view('dryer', { machine: 'unavailable' }).awake, false);
});

test('washing: the time left, Wash lit, the door locked, the options in their rows', () => {
  const v = view('washer', { machine: 'Run', cycle: 'Normal', sub: 'Wash', remaining: 38 * 60, locked: true }, { soil: 'Normal', washTemp: 'Warm', spin: 'High', dispense: true, tumbleCare: true });
  assert.equal(v.awake, true);
  assert.deepEqual(v.frames, [{ cells: ['', '3', '8'], colon: true }]);
  for (const id of ['wash', 'door', 'wifi', 'auto', 'dispense_bar']) assert.ok(v.lit.includes(id), id);
  assert.deepEqual(v.rows, { soil: 2, temp: 2, spin: 1 });
  assert.ok(v.bars.includes('tumblecare'));
  assert.ok(v.bars.includes('dispense'));
});

test('over an hour shows the hour', () => {
  const v = view('washer', { machine: 'Run', cycle: 'Bulky', sub: 'Fill', remaining: 72 * 60 });
  assert.deepEqual(v.frames[0], { cells: ['1', '1', '2'], colon: true });
});

test('paused: the washer’s time blinks and its Door light while it unlocks; the dryer scrolls PAUSE', () => {
  const w = view('washer', { machine: 'Paused', cycle: 'Normal', sub: 'Wash', remaining: 20 * 60, locked: true });
  assert.equal(w.blinkDigits, true);
  assert.ok(w.blink.includes('door'));
  assert.ok(!w.lit.includes('door'));
  const d = view('dryer', { machine: 'Paused', cycle: 'Mixed', sub: 'Drying', remaining: 20 * 60 });
  assert.equal(shown(d), 'PAU');
  assert.ok(d.frames.length > 3);
});

test('finished: the washer scrolls End and offers UltraFresh Vent; the dryer shows 0 and Check Filter a moment', () => {
  const w = view('washer', { machine: 'Finished', end: true, endSince: NOW - 60e3, door: false });
  assert.equal(shown(w), 'End');
  assert.ok(w.blink.includes('venting'));
  const d = view('dryer', { machine: 'Finished', end: true, endSince: NOW - 5e3 });
  assert.deepEqual(d.frames[0].cells, ['', '0', '0']);
  assert.ok(d.lit.includes('check_filter'));
  assert.ok(!view('dryer', { machine: 'Finished', end: true, endSince: NOW - 60e3 }).lit.includes('check_filter'));
});

test('a remote start ready shows AP; a delayed start counts down', () => {
  const ap = view('dryer', { machine: 'Delay Run', cycle: 'Mixed', remote: true });
  assert.equal(shown(ap), 'AP');
  assert.ok(ap.bars.includes('delay'));
  const later = view('washer', { machine: 'Delay Run', cycle: 'Normal', delay: 3 * 3600 + 30 * 60 });
  assert.deepEqual(later.frames[0], { cells: ['3', '3', '0'], colon: true });
});

test('standing by: the cycle’s time, in turn with the SmartDispense loads left', () => {
  const v = view('washer', { machine: 'Standby', cycle: 'Normal', remaining: 52 * 60 }, { dispense: true, loadsLeft: 23 });
  assert.equal(v.frames.length, 2);
  assert.deepEqual(v.frames[1].cells, ['', '2', '3']);
  assert.equal(v.alt, 'loads_left');
});

test('the dryer: Timed Dry’s minutes, Check Vent, its steam light, Wi-Fi blinking offline', () => {
  const timed = view('dryer', { machine: 'Standby', cycle: 'Timed Dry', remaining: 40 * 60 });
  assert.equal(timed.rows.time, 2);
  assert.ok(view('dryer', { machine: 'Run', cycle: 'Mixed', sub: 'Drying' }, { ventBlocked: true }).lit.includes('check_vent'));
  assert.ok(view('dryer', { machine: 'Run', cycle: 'Steam Refresh', sub: 'Drying' }).lit.includes('steam'));
  assert.ok(view('dryer', { machine: 'Run', cycle: 'Mixed', sub: 'Drying' }, { online: false }).blink.includes('wifi'));
  const opts = view('dryer', { machine: 'Run', cycle: 'Mixed', sub: 'Drying' }, { dryness: 'Dry', dryTemp: 'Medium', wrinkleCare: true, ecoDry: true });
  assert.deepEqual(opts.rows, { level: 2, temp: 1 });
  assert.ok(opts.bars.includes('wrinkle') && opts.bars.includes('ecodry'));
});
