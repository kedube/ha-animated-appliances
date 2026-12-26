// The gas meter's number wheels: what they read, how they carry, and that they never jump or run backward.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { roll, wheels, wheelsMove } from '../../src/cards/ac250/counter';

const near = (a: number[], b: number[]) => a.forEach((x, i) => assert.ok(Math.abs(x - b[i]) < 1e-6, `${a} is not ${b}`));

test('the wheels read the register in hundreds of cubic feet', () => {
  near(wheels(102_600), [1, 0, 2, 6]); // the photographed meter: 1026 then a printed 00
  near(wheels(452_900), [4, 5, 2, 9]);
  near(wheels(0), [0, 0, 0, 0]);
});

test('the right-hand wheel shows the digit reached for most of its 100 ft³, then rolls over', () => {
  for (const cf of [452_600, 452_630, 452_660, 452_675]) assert.equal(Math.round(wheels(cf)[3]), 6, String(cf));
  assert.equal(Math.round(wheels(452_695)[3]), 7);
  near(wheels(452_650).slice(0, 3), [4, 5, 2]);
});

test('a wheel going from 9 to 0 turns the next one with it, all the way up', () => {
  const [a, b, c, d] = wheels(199_990); // 1999.9
  assert.ok(a > 1.5 && a < 2 && b > 9.5 && c > 9.5 && d > 9.5);
  assert.ok(Math.abs(a - 1 - (d - 9)) < 1e-6, 'turned by the same amount');
  near(wheels(200_000), [2, 0, 0, 0]);
});

test('past 9999 the index starts over, and a register below zero still gives digits', () => {
  near(wheels(1_000_000), [0, 0, 0, 0]);
  near(wheels(-100), [9, 9, 9, 9]);
});

test('the roll is steady: from 0 to 1, never backward, with no jump', () => {
  assert.equal(roll(0), 0);
  assert.ok(Math.abs(roll(1) - 1) < 1e-9);
  let last = 0;
  for (let i = 1; i <= 1000; i++) {
    const x = roll(i / 1000);
    assert.ok(x >= last && x - last < 0.01, `at ${i / 1000}`);
    last = x;
  }
});

test('a day too small to turn a wheel isn’t worth replaying', () => {
  assert.equal(wheelsMove(452_610, 452_640), false);
  assert.equal(wheelsMove(452_610, 452_710), true);
});
