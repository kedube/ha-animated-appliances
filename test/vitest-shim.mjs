// The few vitest helpers the Standing Desk Card's tests used, on node:test, so they run here unchanged.
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it, mock } from 'node:test';

export { afterEach, beforeEach, describe, it };

/** vitest's toEqual: deep equality that treats an undefined property as a missing one. */
function equals(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) return a.length === b.length && a.every((v, i) => equals(v, b[i]));
  const keys = (o) => Object.keys(o).filter((k) => o[k] !== undefined);
  const ka = keys(a);
  const kb = keys(b);
  return ka.length === kb.length && ka.every((k) => equals(a[k], b[k]));
}

/** vitest's toMatchObject: every property of the expected object, recursively, is in the actual one. */
function matches(actual, expected) {
  if (typeof expected !== 'object' || expected === null) return Object.is(actual, expected);
  if (typeof actual !== 'object' || actual === null) return false;
  if (Array.isArray(expected)) return Array.isArray(actual) && actual.length === expected.length && expected.every((v, i) => matches(actual[i], v));
  return Object.keys(expected).every((k) => matches(actual[k], expected[k]));
}

const show = (v) => {
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
};

export function expect(actual) {
  const matchers = {
    toBe: (expected) => assert.ok(Object.is(actual, expected), `expected ${show(actual)} to be ${show(expected)}`),
    toEqual: (expected) => assert.ok(equals(actual, expected), `expected ${show(actual)} to equal ${show(expected)}`),
    toMatchObject: (expected) => assert.ok(matches(actual, expected), `expected ${show(actual)} to match ${show(expected)}`),
    toBeNull: () => assert.equal(actual, null),
    toBeCloseTo: (expected, digits = 2) =>
      assert.ok(Math.abs(actual - expected) < 10 ** -digits / 2, `expected ${actual} to be close to ${expected} (${digits} digits)`),
    toBeGreaterThan: (n) => assert.ok(actual > n, `expected ${actual} > ${n}`),
    toBeGreaterThanOrEqual: (n) => assert.ok(actual >= n, `expected ${actual} >= ${n}`),
    toBeLessThan: (n) => assert.ok(actual < n, `expected ${actual} < ${n}`),
    toBeLessThanOrEqual: (n) => assert.ok(actual <= n, `expected ${actual} <= ${n}`),
    toContain: (item) => assert.ok(actual.includes(item), `expected ${show(actual)} to contain ${show(item)}`),
    toThrow: () => assert.throws(actual),
  };
  // expect(x).not.toBe(y) and the like: the matcher must fail.
  const not = Object.fromEntries(
    Object.entries(matchers).map(([name, matcher]) => [
      name,
      (...args) => {
        let failed = false;
        try {
          matcher(...args);
        } catch {
          failed = true;
        }
        assert.ok(failed, `expected ${show(actual)} not to pass ${name}(${args.map(show).join(', ')})`);
      },
    ]),
  );
  return { ...matchers, not };
}

/** vitest's fake timers, on node:test's mock timers (setTimeout, setInterval and Date). */
export const vi = {
  useFakeTimers() {
    mock.timers.enable({ apis: ['setTimeout', 'setInterval', 'Date'] });
  },
  useRealTimers() {
    mock.timers.reset();
  },
  setSystemTime(date) {
    mock.timers.setTime(new Date(date).getTime());
  },
  advanceTimersByTime(ms) {
    // node:test moves the clock to the end before running what's due, so a timer set by another
    // timer would start late; vitest runs each at its own time. Stepping a millisecond at a time does too.
    for (let t = 0; t < ms; t++) mock.timers.tick(1);
  },
};
