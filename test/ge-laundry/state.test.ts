// How the GE washer and dryer cards read the GE Home (SmartHQ) integration's laundry states: the
// machine's phase, what the drum is doing, whether a load's been left, the durations' units.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ageText, agoText, clock, interpret, knobFor, minutesText, phaseOf, seconds, sentenceCase } from '../../src/cards/ge-laundry/state';

const MIN = 60e3;
const NOW = Date.parse('2026-12-10T12:00:00Z');

test('the Machine State values as phases', () => {
  assert.equal(phaseOf('Run'), 'running');
  assert.equal(phaseOf('Paused'), 'paused');
  assert.equal(phaseOf('Delay Paused'), 'paused');
  assert.equal(phaseOf('Delay Run'), 'delay');
  assert.equal(phaseOf('Finished'), 'finished');
  for (const m of ['Drain Timeout', 'Commissioning', 'Bulk Flush', 'Clean Speak']) assert.equal(phaseOf(m), 'service', m);
  assert.equal(phaseOf('Standby'), 'standby');
  assert.equal(phaseOf('Off'), 'off');
  assert.equal(phaseOf('unavailable'), 'none');
  assert.equal(phaseOf(undefined), 'none');
  // End of Cycle stays on after the machine drops back to standby, until the door opens
  assert.equal(phaseOf('Standby', true), 'finished');
  assert.equal(phaseOf('Off', true), 'finished');
});

test('a running wash: the drum, the water and the status light by sub-cycle', () => {
  const run = (sub: string) => interpret('washer', { machine: 'Run', cycle: 'Normal', sub, remaining: 38 * 60, locked: true, door: false }, NOW);
  const fill = run('Fill');
  assert.equal(fill.activity, 'fill');
  assert.equal(fill.water, 'filling');
  assert.equal(fill.step, 'fill');
  assert.equal(fill.loaded, true);
  assert.equal(fill.locked, true);
  assert.equal(run('Wash').water, 'full');
  assert.equal(run('Soak').activity, 'soak');
  assert.equal(run('Rinse').step, 'rinse');
  assert.deepEqual([run('Drain').activity, run('Drain').water, run('Drain').step], ['drain', 'draining', 'spin']);
  assert.deepEqual([run('Spin').activity, run('Spin').water], ['spin', 'none']);
  assert.equal(run('Load Size Detection').activity, 'sense');
  // paused: the drum stands still, the water stays
  const paused = interpret('washer', { machine: 'Paused', cycle: 'Normal', sub: 'Wash' }, NOW);
  assert.equal(paused.activity, 'still');
  assert.equal(paused.water, 'full');
});

test('the dryer: drying, steam, cool down; its steam cycles', () => {
  const dry = (sub: string, cycle = 'Mixed') => interpret('dryer', { machine: 'Run', cycle, sub, remaining: 30 * 60 }, NOW);
  assert.deepEqual([dry('Drying').activity, dry('Drying').step, dry('Drying').water], ['tumble', 'drying', 'none']);
  assert.equal(dry('Cool Down').activity, 'cool');
  assert.equal(dry('Mist Steam').activity, 'steam');
  assert.equal(dry('Damp').step, 'damp');
  assert.equal(dry('Drying', 'Steam Refresh').steamCycle, true);
  assert.equal(dry('Drying', 'Mixed').steamCycle, false);
});

test('a load left in the washer: finished, the door not opened since; Tumble Care from 10 minutes on', () => {
  const left = (ago: number) =>
    interpret('washer', { machine: 'Finished', end: true, endSince: NOW - ago, machineSince: NOW - ago, door: false, doorSince: NOW - 3 * 3600e3, care: true }, NOW);
  const s = left(42 * MIN);
  assert.equal(s.phase, 'finished');
  assert.equal(s.loaded, true);
  assert.equal(s.unattended, NOW - 42 * MIN);
  assert.equal(s.finishedAt, NOW - 42 * MIN);
  assert.equal(s.activity, 'care');
  assert.equal(left(5 * MIN).activity, 'still');
  assert.equal(left(9 * 3600e3).activity, 'still');
  // Tumble Care off: no tumbling, still left
  const off = interpret('washer', { machine: 'Finished', end: true, endSince: NOW - 42 * MIN, door: false, care: false }, NOW);
  assert.equal(off.activity, 'still');
  assert.equal(off.unattended, NOW - 42 * MIN);
});

test('the dryer’s Wrinkle Care tumbles for the hour after the cycle', () => {
  const left = (ago: number) => interpret('dryer', { machine: 'Finished', end: true, endSince: NOW - ago, door: false, care: true }, NOW);
  assert.equal(left(30 * MIN).activity, 'care');
  assert.equal(left(70 * MIN).activity, 'still');
});

test('the door opened after the cycle: unloading while open, empty once shut', () => {
  const end = NOW - 42 * MIN;
  const open = interpret('washer', { machine: 'Finished', end: true, endSince: end, door: true, doorSince: NOW - MIN }, NOW);
  assert.equal(open.open, true);
  assert.equal(open.loaded, true);
  assert.equal(open.unattended, undefined);
  assert.equal(open.lamp, true);
  const shut = interpret('washer', { machine: 'Finished', end: true, endSince: end, door: false, doorSince: NOW - 10e3 }, NOW);
  assert.equal(shut.loaded, false);
  assert.equal(shut.unattended, undefined);
  // the drum light goes out five minutes after the door opens
  assert.equal(interpret('dryer', { machine: 'Off', door: true, doorSince: NOW - 6 * MIN }, NOW).lamp, false);
});

test('switched itself off after the cycle with the door shut since: the history says the load is still in it', () => {
  const end = NOW - 8 * 3600e3 - 5 * MIN;
  // End of Cycle out, the machine off (a restart since: every last change is recent), the cycle cleared
  const r = { machine: 'Off', end: false, cycle: '---', door: false, machineSince: NOW - 5 * MIN, doorSince: NOW - 2 * MIN, lastEnd: end, lastCycle: 'Delicates' };
  const s = interpret('washer', { ...r, openedSince: 0 }, NOW);
  assert.equal(s.phase, 'off');
  assert.equal(s.loaded, true);
  assert.equal(s.unattended, end);
  assert.equal(s.finishedAt, end);
  assert.equal(s.cycle, 'Delicates');
  assert.equal(s.knob, knobFor('washer', 'Delicates'));
  assert.equal(s.activity, 'still');
  // on again (Standby), the door still shut: the same
  assert.equal(interpret('dryer', { ...r, machine: 'Standby', openedSince: 0 }, NOW).unattended, end);
  // the door open for the first time since: being unloaded; shut again, or opened before: empty
  const unloading = interpret('washer', { ...r, door: true, openedSince: 1 }, NOW);
  assert.equal(unloading.loaded, true);
  assert.equal(unloading.unattended, undefined);
  assert.equal(unloading.finishedAt, end);
  assert.equal(interpret('washer', { ...r, openedSince: 1 }, NOW).loaded, false);
  assert.equal(interpret('washer', { ...r, door: true, openedSince: 2 }, NOW).loaded, false);
  // a cleaning cycle leaves nothing in it
  assert.equal(interpret('washer', { ...r, lastCycle: 'Self Clean', openedSince: 0 }, NOW).loaded, false);
  // without the history (or the door's): off is off
  assert.equal(interpret('washer', { ...r, lastEnd: undefined, openedSince: undefined }, NOW).loaded, false);
  assert.equal(interpret('washer', { ...r, openedSince: undefined }, NOW).loaded, false);
});

test('finished: when it ended and the door’s openings come from the history when there is one (a restart moves the last changes)', () => {
  const end = NOW - 50 * MIN;
  // restarted a minute ago: End of Cycle's and the door's last changes are the restart's
  const r = { machine: 'Finished', end: true, endSince: NOW - MIN, machineSince: NOW - MIN, door: false, doorSince: NOW - MIN, lastEnd: end };
  const s = interpret('washer', { ...r, openedSince: 0 }, NOW);
  assert.equal(s.unattended, end);
  assert.equal(s.finishedAt, end);
  // opened and shut since (the door's last change alone would miss it after the restart)
  assert.equal(interpret('washer', { ...r, openedSince: 1 }, NOW).loaded, false);
  // without the history: from End of Cycle's last change
  assert.equal(interpret('washer', { ...r, lastEnd: undefined }, NOW).unattended, NOW - MIN);
});

test('cleaning cycles run empty; a delayed start has its load in', () => {
  assert.equal(interpret('washer', { machine: 'Run', cycle: 'Self Clean', sub: 'Wash' }, NOW).loaded, false);
  assert.equal(interpret('washer', { machine: 'Run', cycle: 'Ultra Fresh Vent', sub: '---' }, NOW).activity, 'vent');
  const delay = interpret('dryer', { machine: 'Delay Run', cycle: 'Mixed', remote: true, delay: 0 }, NOW);
  assert.equal(delay.phase, 'delay');
  assert.equal(delay.loaded, true);
  assert.equal(delay.remote, true);
  assert.equal(delay.delay, undefined);
});

test('durations in the unit Home Assistant shows them in', () => {
  assert.equal(seconds('38', 'min'), 2280);
  assert.equal(seconds('38.0', 'min'), 2280);
  assert.equal(seconds('1.5', 'h'), 5400);
  assert.equal(seconds('90', 's'), 90);
  assert.equal(seconds('0:42:00', undefined), 2520);
  assert.equal(seconds('Off', undefined), 0);
  assert.equal(seconds('soon', 'min'), undefined);
  assert.deepEqual(clock(42 * 60), { h: '', mm: '42' });
  assert.deepEqual(clock(65 * 60), { h: '1', mm: '05' });
  assert.equal(minutesText(65 * 60), '1 h 05 min');
  // rounded up, as the display counts
  assert.equal(minutesText(20), '1 min');
  assert.equal(minutesText(0), 'under a minute');
  assert.equal(ageText(42 * MIN), '42 min');
  assert.equal(ageText(26 * 3600e3), '1 d 2 h');
  assert.equal(agoText(42 * MIN), '42 min ago');
  assert.equal(agoText(20e3), 'just now');
  assert.equal(sentenceCase('Normal Or Mixed Load'), 'Normal or mixed load');
});

test('the knob turns to the integration’s cycle', () => {
  assert.equal(knobFor('washer', 'Normal'), 0);
  assert.equal(knobFor('washer', 'Normal Or Mixed Load'), 0);
  assert.equal(knobFor('washer', 'Self Clean'), 11);
  assert.equal(knobFor('washer', 'Washer Steam Refresh'), undefined);
  assert.equal(knobFor('dryer', 'Mixed'), 0);
  assert.equal(knobFor('dryer', 'Steam Dewrinkle'), 11);
  assert.equal(knobFor('dryer', 'Steam Refresh2'), 10);
  assert.equal(knobFor('dryer', '---'), undefined);
});
