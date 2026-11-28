// Release numbering rules (see scripts/version.mjs). Run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bump, display, displayVersion, fromSemver, fromTag, nextRelease, toSemver } from './version.mjs';

const after = (v, kind) => display(bump(fromTag(v), kind));

test('a minor release adds 0.01 and x.99 rolls over to the next whole number', () => {
  assert.equal(after('1.00', 'minor'), '1.01');
  assert.equal(after('1.09', 'minor'), '1.10');
  assert.equal(after('1.98', 'minor'), '1.99');
  assert.equal(after('1.99', 'minor'), '2.00');
  assert.equal(after('2.00', 'minor'), '2.01');
});

test('a major release goes to the next whole number', () => {
  assert.equal(after('1.00', 'major'), '2.00');
  assert.equal(after('1.37', 'major'), '2.00');
  assert.equal(after('2.99', 'major'), '3.00');
  assert.throws(() => bump({ major: 1, minor: 1 }, 'patch'));
});

test('from the old 0.xx numbers, the next release is 1.00', () => {
  assert.equal(after('0.00', 'minor'), '1.00');
  assert.equal(after('0.01', 'minor'), '1.00');
  assert.equal(after('0.99', 'minor'), '1.00');
  assert.equal(after('0.01', 'major'), '1.00');
});

test('package.json keeps npm-style versions', () => {
  assert.equal(toSemver(fromTag('1.00')), '1.0.0');
  assert.equal(toSemver(fromTag('1.07')), '1.7.0');
  assert.equal(toSemver(fromTag('1.10')), '1.10.0');
  assert.equal(displayVersion('0.0.0'), '0.00');
  assert.equal(displayVersion('0.1.0'), '0.01');
  assert.equal(displayVersion('1.0.0'), '1.00');
  assert.equal(displayVersion('1.7.0'), '1.07');
  assert.equal(displayVersion('1.99.0'), '1.99');
  assert.throws(() => fromSemver('1.100.0'));
  assert.throws(() => fromSemver('1.01'));
});

test('release tags are X.YY, and the older vX.YY form still counts', () => {
  assert.deepEqual(fromTag('1.07'), { major: 1, minor: 7 });
  assert.deepEqual(fromTag('v0.01'), { major: 0, minor: 1 });
  assert.equal(fromTag('1.7'), undefined);
  assert.equal(fromTag('1.0.0'), undefined);
  assert.equal(fromTag('latest'), undefined);
});

test('releases are tagged without a "v" and count on from the highest of tags and package.json', () => {
  assert.equal(nextRelease('0.0.0', [], 'minor').tag, '1.00');
  assert.deepEqual(nextRelease('0.1.0', ['v0.01'], 'minor'), { previous: '0.01', version: '1.00', semver: '1.0.0', tag: '1.00' });
  assert.deepEqual(nextRelease('1.0.0', ['v0.01', '1.00'], 'minor'), { previous: '1.00', version: '1.01', semver: '1.1.0', tag: '1.01' });
  assert.equal(nextRelease('1.5.0', ['1.03'], 'minor').tag, '1.06');
  assert.equal(nextRelease('1.0.0', ['1.99', '1.98', 'other'], 'minor').tag, '2.00');
  assert.equal(nextRelease('1.2.0', ['1.02'], 'major').tag, '2.00');
});
