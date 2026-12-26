// What a meter's readings tell: the size of its steps, and how fast it's being used now.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rateFrom, stepSize, type Reading } from '../../src/shared/readings';
import { LARGE_STEP_GAL, flowFrom } from '../../src/cards/neptune/model';

const MIN = 60_000;
const near = (a: number | undefined, b: number, by: number) => assert.ok(a !== undefined && Math.abs(a - b) <= by, `${a} isn't within ${by} of ${b}`);

/** What a meter hears and says of a steady or changing use: a message every `every` ms, counting in `step`. */
function heard(use: Array<[minutes: number, perHour: number]>, step: number, every = MIN, start = 1000): { readings: Reading[]; end: number } {
  const readings: Reading[] = [];
  let v = start;
  let t = 0;
  for (const [minutes, perHour] of use) {
    for (const end = t + minutes * MIN; t < end; t += every) {
      const shown = Math.floor(v / step + 1e-9) * step;
      if (!readings.length || Math.abs(shown - readings[readings.length - 1].v) > 1e-9) readings.push({ v: shown, t });
      v += (perHour * every) / 3_600_000;
    }
  }
  return { readings, end: t };
}

test('the step: the power of ten the readings are whole multiples of', () => {
  assert.equal(stepSize(['84210', '84220', '84250', '84260']), 10);
  assert.equal(stepSize(['84213.7', '84214.2', '84214.9']), 0.1);
  assert.equal(stepSize(['84213.0', '84214.0', '84217.0']), 1);
  assert.equal(stepSize(['45231.25', '45231.26', '45231.28']), 0.01);
  // One reading alone says no more than its last digit.
  assert.equal(stepSize(['84200']), 1);
});

test('the step: the board’s bare count beside the reading settles it, even from one reading', () => {
  assert.equal(stepSize(['84210'], { state: '84210', raw: 8421 }), 10);
  assert.equal(stepSize(['4521'], { state: '4521', raw: 4521 }), 1);
  assert.equal(stepSize(['45231.5'], { state: '45231.5', raw: 4523150 }).toFixed(6), '0.010000');
});

test('the step: readings Home Assistant shows in another unit than the meter counts in', () => {
  // Whole cubic feet shown in gallons.
  const ft3 = [100, 101, 103, 104, 105, 108, 109].map((n) => (n * 7.480519).toFixed(3));
  near(stepSize(ft3), 7.48, 0.01);
  // Uneven rises aren't steps, however large.
  assert.equal(stepSize(['100.1', '113.6', '121.9', '140.2', '149.7', '163.0', '180.4']), 0.1);
});

test('water: no flow is made up from a meter that only reports in large steps', () => {
  const readings: Reading[] = [84210, 84220, 84230, 84250].map((v, i) => ({ v, t: i * 15 * MIN }));
  assert.equal(flowFrom(readings, 46 * MIN, 10), undefined);
  near(flowFrom(readings, 46 * MIN, 1)?.gpm, 20 / 15, 0.01);
  // A gallon or a hundredth of a cubic meter is fine enough; a cubic foot isn't.
  assert.ok(LARGE_STEP_GAL > 2.65 && LARGE_STEP_GAL < 7.48);
});

const POWER = { step: 0.01, large: 0.2, longest: 60 * MIN, always: true };
const GAS = { step: 1, large: 10, longest: 15 * MIN };

test('electricity: the power now, from a hundredth of a kWh at a time', () => {
  for (const kw of [0.2, 0.5, 1.4, 5, 11]) {
    const { readings, end } = heard([[180, kw]], 0.01);
    near(rateFrom(readings, end, POWER)?.perHour, kw, kw * 0.15);
  }
});

test('electricity: an oven turning on shows within a few messages, and turning off once the next change is overdue', () => {
  const on = heard([[120, 0.4], [3, 5]], 0.01);
  near(rateFrom(on.readings, on.end, POWER)?.perHour, 5, 0.8);
  const off = heard([[60, 0.4], [30, 5], [8, 0.4]], 0.01);
  near(rateFrom(off.readings, off.end, POWER)?.perHour, 0.4, 0.15);
});

test('electricity: never said to be none while the meter is heard, and nothing once it hasn’t moved for an hour', () => {
  const { readings, end } = heard([[60, 1]], 0.01);
  const later = rateFrom(readings, end + 20 * MIN, POWER)!;
  assert.ok(later.perHour > 0 && later.perHour < 0.05);
  assert.equal(rateFrom(readings, end + 90 * MIN, POWER), undefined);
});

test('electricity: solar power sent out is negative', () => {
  const { readings, end } = heard([[60, -2]], 0.01);
  near(rateFrom(readings, end, POWER)?.perHour, -2, 0.3);
});

test('electricity: a meter that counts whole kWh says nothing of the power now', () => {
  const { readings, end } = heard([[300, 2]], 1);
  assert.equal(rateFrom(readings, end, { ...POWER, step: 1 }), undefined);
});

test('gas: a boiler’s flow, by the cubic foot', () => {
  const { readings, end } = heard([[60, 0], [20, 70]], 1);
  near(rateFrom(readings, end, GAS)?.perHour, 70, 12);
});

test('gas: a stove’s, slower than the readings are published', () => {
  const { readings, end } = heard([[60, 0], [40, 10]], 1);
  near(rateFrom(readings, end, GAS)?.perHour, 10, 2);
});

test('gas: none a few minutes after the burner stops, though the last readings rose', () => {
  const { readings, end } = heard([[60, 0], [20, 70]], 1);
  assert.equal(rateFrom(readings, end + 4 * MIN, GAS)?.perHour, 0);
});

test('gas: the first count after a quiet spell says gas flowed, not how fast', () => {
  const readings: Reading[] = [{ v: 1000, t: 0 }, { v: 1001, t: 5 * 60 * MIN }];
  assert.equal(rateFrom(readings, 5 * 60 * MIN + 30_000, GAS), undefined);
  assert.equal(rateFrom(readings, 5 * 60 * MIN + 16 * MIN, GAS)?.perHour, 0);
});

test('nothing is worked out across an outage', () => {
  const readings: Reading[] = [{ v: 1000, t: 0 }, { v: 1040, t: 10 * MIN, lost: true }];
  assert.equal(rateFrom(readings, 11 * MIN, GAS), undefined);
});

test('a radio that is heard off and on, sometimes twice in seconds, doesn’t make the use jump', () => {
  // Messages 5 to 170 s apart, as a frequency-hopping radio is caught; the use is steady throughout.
  const steady = (perHour: number, step: number) => {
    const readings: Reading[] = [];
    let seed = 7;
    const ends: number[] = [];
    for (let t = 0; t < 6 * 60 * MIN; ) {
      const v = Math.floor((1000 + (perHour * t) / 3_600_000) / step + 1e-9) * step;
      if (!readings.length || Math.abs(v - readings[readings.length - 1].v) > 1e-9) readings.push({ v, t });
      ends.push(t);
      seed = (seed * 16807) % 2147483647;
      t += 5000 + (seed % 1000) ** 2 * 0.165;
    }
    return { readings, ends };
  };
  for (const [perHour, o] of [[60, GAS], [120, GAS], [1, POWER], [4, POWER]] as const) {
    const { readings, ends } = steady(perHour, o.step);
    for (const now of ends.filter((t) => t > 30 * MIN)) {
      const got = rateFrom(readings.filter((r) => r.t <= now), now, o)?.perHour;
      assert.ok(got !== undefined && got > perHour * 0.5 && got < perHour * 1.6, `${got} at ${now / MIN} min, using ${perHour}`);
    }
  }
});

test('two counts within seconds, after a rest, say nothing of the flow yet', () => {
  const readings: Reading[] = [{ v: 100, t: 0 }, { v: 101, t: 60 * MIN }, { v: 102, t: 60 * MIN + 15_000 }];
  assert.equal(rateFrom(readings, 60 * MIN + 16_000, GAS), undefined);
});
