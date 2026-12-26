// The E-Coder's display, the R900 radio's flags, and what the readings say of use and flow.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  LCD_OFF,
  LCD_TEST,
  PLACES,
  READING_AT,
  REGISTERS,
  WAKE_MS,
  cadence,
  flagValue,
  flagsFrom,
  flowFrom,
  gallonsPer,
  gpmPer,
  isR900,
  knownDecimals,
  lcdFor,
  rateDigits,
  readingDigits,
  readingsFrom,
  registerFor,
  scaleFor,
  screenAt,
  usedByDay,
  usedSince,
  type Lcd,
  type LcdInput,
  type Reading,
} from '../../src/cards/neptune/model';

const MIN = 60_000;
const Q = 15 * MIN;
const { gallons, cubic_feet: feet, cubic_meters: meters } = REGISTERS;

/** The digits with their marks, as they read on the glass: "0,084,213.7_". */
const text = (v: Pick<Lcd, 'digits' | 'marks'>) => [...v.digits].map((d, i) => (d === ' ' ? '_' : d) + (v.marks[i] ?? '').trim()).join('');
const near = (a: number | undefined, b: number, e = 1e-6) => assert.ok(a !== undefined && Math.abs(a - b) < e, `${a} is not ${b}`);

test('the reading fills nine places, as in the photo of a lit one', () => {
  assert.equal(text(readingDigits(75.5, gallons, 2)), '0,000,075.50');
  assert.equal(text(readingDigits(84213.7, gallons, 1)), '0,084,213.7_');
  assert.equal(text(readingDigits(84213, gallons, 0)), '0,084,213.__');
  assert.equal(text(readingDigits(1234.56, feet, 2)), '001,234.56_');
  assert.equal(text(readingDigits(812.345, meters, 3)), '00,812.345_');
  for (const r of [gallons, feet, meters]) assert.equal(r.int + r.dec, PLACES);
});

test('a reading is rounded down like a register, but not by a float’s last bit, and starts over past its end', () => {
  assert.equal(text(readingDigits(0.1 * 3, gallons, 1)), '0,000,000.3_');
  assert.equal(text(readingDigits(9.99, gallons, 1)), '0,000,009.9_');
  assert.equal(text(readingDigits(10_000_001.2, gallons, 1)), '0,000,001.2_');
});

test('the rate stands at the right with two decimals', () => {
  assert.equal(text(rateDigits(50.7)), '_____50.70');
  assert.equal(text(rateDigits(0)), '______0.00');
  assert.equal(text(rateDigits(-2.345)), '______2.35');
  assert.equal(rateDigits(1).marks.length, PLACES - 1);
});

test('the display wakes dark, tests itself, shows the reading 20 s, then the rate 4 s and the reading 8 s in turn', () => {
  assert.equal(screenAt(0, true), 'off');
  assert.equal(screenAt(1000, true), 'test');
  assert.equal(screenAt(WAKE_MS, true), 'reading');
  assert.equal(screenAt(WAKE_MS + 19_900, true), 'reading');
  assert.equal(screenAt(WAKE_MS + 20_100, true), 'rate');
  assert.equal(screenAt(WAKE_MS + 23_900, true), 'rate');
  assert.equal(screenAt(WAKE_MS + 24_100, true), 'reading');
  assert.equal(screenAt(WAKE_MS + 32_100, true), 'rate');
  assert.equal(screenAt(READING_AT, true), 'reading');
  assert.equal(screenAt(READING_AT - 100, true), 'rate');
  assert.equal(screenAt(WAKE_MS + 20_100, false), 'reading', 'no rate to show');
});

test('the icons: the arrow flashes for a slow flow and points back for reverse, the faucet follows the leak flag, RATE flashes', () => {
  const at = (o: Partial<LcdInput>) => lcdFor({ screen: 'reading', value: 1, known: 1, reg: gallons, rate: 1, flow: 'none', leakNow: 0, blink: false, ...o });
  assert.equal(at({}).arrow, 'none');
  assert.equal(at({ flow: 'forward' }).arrow, 'forward');
  assert.equal(at({ flow: 'slow' }).arrow, 'none');
  assert.equal(at({ flow: 'slow', blink: true }).arrow, 'forward');
  assert.equal(at({ flow: 'reverse' }).arrow, 'reverse');
  assert.equal(at({ leakNow: 1 }).faucet, false);
  assert.equal(at({ leakNow: 1, blink: true }).faucet, true);
  assert.equal(at({ leakNow: 2 }).faucet, true);
  assert.equal(at({ leakNow: undefined, blink: true }).faucet, false);
  assert.equal(at({ screen: 'rate' }).rate, false);
  assert.equal(at({ screen: 'rate', blink: true }).rate, true);
  assert.equal(at({ blink: true }).rate, false, 'RATE is only for the rate');
  assert.deepEqual(at({ screen: 'test' }), LCD_TEST);
  assert.deepEqual(at({ value: undefined }), LCD_OFF, 'a meter that isn’t heard');
});

test('units: volumes, the register they point to, and flows', () => {
  near(gallonsPer('ft³'), 7.480519, 1e-5);
  near(gallonsPer('CCF'), 748.0519, 1e-3);
  near(gallonsPer('m³'), 264.17205, 1e-4);
  near(gallonsPer('L'), 0.26417205, 1e-7);
  assert.equal(gallonsPer('kWh'), undefined);
  assert.equal(registerFor('gal'), 'gallons');
  assert.equal(registerFor(undefined), 'gallons');
  for (const u of ['ft³', 'CCF', 'MCF']) assert.equal(registerFor(u), 'cubic_feet', u);
  for (const u of ['m³', 'L', 'mL']) assert.equal(registerFor(u), 'cubic_meters', u);
  assert.equal(gpmPer('gal/min'), 1);
  near(gpmPer('gal/h'), 1 / 60);
  near(gpmPer('L/min'), 0.26417205);
  near(gpmPer('m³/h'), 264.17205 / 60, 1e-4);
  assert.equal(gpmPer('W'), undefined);
});

test('a sensor without a unit is the radio’s count, unless its numbers have decimals; a multiplier settles it', () => {
  near(scaleFor(undefined, gallons, ['842137']).gal, 0.1);
  near(scaleFor('', gallons, ['842137.0', '842142.0']).gal, 0.1); // rtlamr2mqtt writes floats
  near(scaleFor(undefined, feet, ['112577']).gal, 0.0748052, 1e-6);
  near(scaleFor(undefined, gallons, ['84213.0', '84213.7']).gal, 1); // a format gave it decimals
  near(scaleFor('ft³', gallons, ['11257.7']).gal, 7.480519, 1e-5);
  near(scaleFor(undefined, gallons, ['842137'], 1).gal, 1);
  near(scaleFor('gal', gallons, ['842137'], 0.1).gal, 0.1);
});

test('the display lights only the places the sensor tells: the radio leaves out the ninth', () => {
  const known = (states: string[], unit: string | undefined, reg = gallons, multiplier?: number) => knownDecimals(states, scaleFor(unit, reg, states, multiplier), reg);
  assert.equal(known(['84213.7'], 'gal'), 1);
  assert.equal(known(['84213.0'], 'gal'), 1);
  assert.equal(known(['84213.70000000001'], 'gal'), 1);
  assert.equal(known(['84213'], 'gal'), 0);
  assert.equal(known(['84213.70', '84213.75'], 'gal'), 2);
  assert.equal(known(['842137'], undefined), 1);
  assert.equal(known(['318.784'], 'm³'), 1, 'cubic meters from a gallon register');
  assert.equal(known(['842137'], 'gal', gallons, 0.1), 1);
  assert.equal(known(['11257.71'], 'ft³', feet), 2);
});

test('flags: rtlamr’s attributes, rtl_433’s, and sensors of their own', () => {
  assert.deepEqual(flagsFrom({ Unkn1: 163, NoUse: 2, BackFlow: 1, Unkn3: 0, Leak: 3, LeakNow: 2, protocol: 'r900' }), { noUse: 2, backflow: 1, leak: 3, leakNow: 2 });
  assert.deepEqual(flagsFrom({ nouse: 0, backflow: 0, leak: 0, leaknow: 0, friendly_name: 'x' }), { noUse: 0, backflow: 0, leak: 0, leakNow: 0 });
  assert.deepEqual(flagsFrom({ friendly_name: 'Water', leak: null }), {});
  assert.deepEqual(flagsFrom(undefined), {});
  assert.equal(flagValue('leakNow', '2'), 2);
  assert.equal(flagValue('leakNow', '1.0'), 1);
  assert.equal(flagValue('leakNow', 'on'), 1);
  assert.equal(flagValue('leakNow', 'off'), 0);
  assert.equal(flagValue('leakNow', 'unavailable'), undefined);
  // The leak field is read with a bit of the reading in it past 1,677,721 gallons.
  assert.equal(flagValue('leak', 8 + 2), 2);
  assert.equal(isR900({ protocol: 'r900' }), true);
  assert.equal(isR900({ protocol: 'r900bcd' }), true);
  assert.equal(isR900({ NoUse: 0, BackFlow: 0, Leak: 0, LeakNow: 0 }), true);
  assert.equal(isR900({ protocol: 'scm', type: 13 }), false);
  assert.equal(isR900({ leak: 0 }), false);
});

const from = (vals: number[], every: number, t0 = 0): Reading[] => vals.map((v, i) => ({ v, t: t0 + i * every }));

test('use: rises add up, a new register’s fall doesn’t count, reverse flow does', () => {
  const r: Reading[] = [
    { v: 100, t: 0 },
    { v: 110, t: Q },
    { v: 109.5, t: 2 * Q },
    { v: 120, t: 3 * Q },
  ];
  near(usedSince(r, 0), 20);
  near(usedSince(r, Q), 10);
  near(usedSince([{ v: 84_000, t: 0 }, { v: 3, t: Q }, { v: 8, t: 2 * Q }], -1), 5);
});

test('use by day goes by Home Assistant’s days, not the browser’s', () => {
  const noon = Date.UTC(2026, 5, 10, 12);
  const r: Reading[] = [
    { v: 0, t: noon },
    { v: 10, t: Date.UTC(2026, 5, 11, 3, 30) }, // 23:30 on the 10th in New York
    { v: 15, t: Date.UTC(2026, 5, 11, 4, 30) }, // 00:30 on the 11th
  ];
  const d = usedByDay(r, 'America/New_York');
  assert.equal(d.get(new Date(2026, 5, 10).toDateString()), 10);
  assert.equal(d.get(new Date(2026, 5, 11).toDateString()), 5);
});

test('the flow is the last rise over the time it took', () => {
  const r = from([0, 30, 60, 75, 90], Q);
  assert.equal(cadence(r), Q);
  const f = flowFrom(r, 4 * Q + MIN)!;
  near(f.gpm, 1);
  assert.equal(f.span, Q);
  // the next reading came and didn't rise: the water stopped
  const idle = flowFrom(r, 4 * Q + 30 * MIN)!;
  assert.equal(idle.gpm, 0);
  assert.equal(idle.last, 4 * Q);
});

test('water after a quiet night ran within the last refresh, not all night', () => {
  const r = [...from([0, 5, 10, 15], Q), { v: 30, t: 3 * Q + 8 * 60 * MIN }];
  const f = flowFrom(r, r[4].t + MIN)!;
  near(f.gpm, 1);
  assert.equal(f.span, Q);
});

test('a reading after an outage says nothing of the flow now', () => {
  const rows = [...from([0, 5, 10, 15], Q).map((x) => ({ s: String(x.v), t: x.t })), { s: 'unavailable', t: 4 * Q }, { s: '300.0', t: 40 * Q }];
  const r = readingsFrom(rows, { gal: 1, raw: false });
  assert.equal(r[r.length - 1].lost, true);
  assert.equal(flowFrom(r, 40 * Q + MIN)!.gpm, 0);
  // but its water counts
  near(usedSince(r, -1), 300);
  // and the one after it is measured again
  const next = readingsFrom([...rows, { s: '315.0', t: 41 * Q }], { gal: 1, raw: false });
  near(flowFrom(next, 41 * Q + MIN)!.gpm, 1);
});

test('reverse flow is negative, and nothing is claimed from one reading', () => {
  near(flowFrom(from([100, 99.7], Q), Q + MIN)!.gpm, -0.02);
  assert.equal(flowFrom(from([100], Q), MIN), undefined);
  assert.equal(flowFrom([], MIN), undefined);
});

test('a program that reports each 15 s message gives a flow over 15 s', () => {
  const r = from([0, 0.5, 1, 1.5, 2, 2.5], 15_000);
  const f = flowFrom(r, 5 * 15_000 + 5000)!;
  near(f.gpm, 2);
  assert.equal(f.span, 15_000);
});

test('a drip that counts only now and then flows over the time between its counts', () => {
  // refreshed every 15 s (a bath earlier), then a tenth of a gallon every minute
  const bath = from([0, 0.5, 1, 1.5, 2], 15_000);
  const drip = [1, 2, 3, 4].map((i) => ({ v: 2 + 0.1 * i, t: 10 * MIN + i * MIN }));
  const f = flowFrom([...bath, ...drip], 14 * MIN + 40_000, 0.1)!;
  near(f.gpm, 0.1, 1e-3);
  assert.equal(f.span, MIN);
  assert.equal(flowFrom([...bath, ...drip], 17 * MIN, 0.1)!.gpm, 0, 'and it has stopped');
  // one count alone after an idle spell isn't a drip
  near(flowFrom([...bath, { v: 2.1, t: 60 * MIN }], 60 * MIN + 5000, 0.1)!.gpm, 0.4, 1e-3);
});

test('how often readings come goes by the latest ones, not by weeks of slower ones before', () => {
  const slow = from(Array.from({ length: 200 }, (_, i) => i), Q);
  const t0 = slow[199].t + Q;
  const quick = Array.from({ length: 16 }, (_, i) => ({ v: 200 + i * 0.5, t: t0 + i * 15_000 }));
  assert.equal(cadence([...slow, ...quick]), 15_000);
  assert.equal(flowFrom([...slow, ...quick], quick[15].t + 60_000)!.gpm, 0, 'stopped a minute ago');
  near(flowFrom([...slow, ...quick], quick[15].t + 16_000)!.gpm, 2);
});
