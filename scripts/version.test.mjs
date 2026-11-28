// Release numbering rules (see scripts/version.mjs). Run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bump, display, displayVersion, fromSemver, fromTag, nextRelease, toSemver } from './version.mjs';

const after = (v, kind) => display(bump(fromTag(v), kind));

test('a minor release adds 0.01 and 0.99 rolls over to 1.00', () => {
  assert.equal(after('0.00', 'minor'), '0.01');
  assert.equal(after('0.01', 'minor'), '0.02');
  assert.equal(after('0.09', 'minor'), '0.10');
  assert.equal(after('0.98', 'minor'), '0.99');
  assert.equal(after('0.99', 'minor'), '1.00');
  assert.equal(after('1.00', 'minor'), '1.01');
  assert.equal(after('1.99', 'minor'), '2.00');
});

test('a major release goes to the next whole number', () => {
  assert.equal(after('0.01', 'major'), '1.00');
  assert.equal(after('0.37', 'major'), '1.00');
  assert.equal(after('1.00', 'major'), '2.00');
  assert.throws(() => bump({ major: 0, minor: 1 }, 'patch'));
});

test('package.json keeps npm-style versions', () => {
  assert.equal(toSemver(fromTag('v0.01')), '0.1.0');
  assert.equal(toSemver(fromTag('v0.10')), '0.10.0');
  assert.equal(toSemver(fromTag('v1.00')), '1.0.0');
  assert.equal(displayVersion('0.0.0'), '0.00');
  assert.equal(displayVersion('0.1.0'), '0.01');
  assert.equal(displayVersion('0.99.0'), '0.99');
  assert.equal(displayVersion('1.0.0'), '1.00');
  assert.throws(() => fromSemver('0.100.0'));
  assert.throws(() => fromSemver('0.01'));
});

test('only vX.YY tags count as releases', () => {
  assert.deepEqual(fromTag('v0.07'), { major: 0, minor: 7 });
  assert.equal(fromTag('v0.7'), undefined);
  assert.equal(fromTag('v0.1.0'), undefined);
  assert.equal(fromTag('latest'), undefined);
});

test('the first release is 0.01, and numbering continues from the highest of tags and package.json', () => {
  assert.equal(nextRelease('0.0.0', [], 'minor').tag, 'v0.01');
  assert.deepEqual(nextRelease('0.1.0', ['v0.01'], 'minor'), { previous: '0.01', version: '0.02', semver: '0.2.0', tag: 'v0.02' });
  assert.equal(nextRelease('0.0.0', ['v0.99', 'v0.98', 'other'], 'minor').tag, 'v1.00');
  assert.equal(nextRelease('0.5.0', ['v0.03'], 'minor').tag, 'v0.06');
  assert.equal(nextRelease('0.2.0', ['v0.02'], 'major').tag, 'v1.00');
});
