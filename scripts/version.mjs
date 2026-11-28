// Release numbers run 1.00, 1.01 … 1.99, 2.00, 2.01 …
//   minor: adds 0.01; x.99 rolls over to the next whole number (1.99 → 2.00)
//   major: the next whole number (1.37 → 2.00)
// The first release is 1.00. The one release before this scheme was v0.01; from any 0.xx version,
// minor or major, the next release is 1.00.
// npm only accepts three-part versions, so package.json stores 1.00 as 1.0.0 and 1.07 as 1.7.0.
// Tags (1.00), GitHub releases and the cards show the two-digit form, with no "v" in front.
// 0.00 means "not released yet".
//
//   node scripts/version.mjs              the current version, e.g. 1.00
//   node scripts/version.mjs next minor   the next release as key=value lines; changes nothing
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_MINOR = 99;

/** package.json semver → { major, minor }. */
export function fromSemver(s) {
  const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(String(s).trim());
  if (!m) throw new Error(`package.json version "${s}" isn't in major.minor.patch form`);
  if (Number(m[2]) > MAX_MINOR) throw new Error(`package.json version "${s}": the minor number only goes up to ${MAX_MINOR}`);
  return { major: Number(m[1]), minor: Number(m[2]) };
}

/** A release tag (1.07, or the older v0.01 form) → { major, minor }; anything else → undefined. */
export function fromTag(tag) {
  const m = /^v?(\d+)\.(\d{2})$/.exec(String(tag).trim());
  return m ? { major: Number(m[1]), minor: Number(m[2]) } : undefined;
}

export const display = (v) => `${v.major}.${String(v.minor).padStart(2, '0')}`;
export const toSemver = (v) => `${v.major}.${v.minor}.0`;
export const compare = (a, b) => a.major - b.major || a.minor - b.minor;

export function bump(v, kind) {
  if (kind !== 'minor' && kind !== 'major') throw new Error(`the bump must be "minor" or "major", not "${kind}"`);
  // 0.xx numbers belong to the old scheme: whatever the bump, the next release is 1.00.
  if (v.major < 1) return { major: 1, minor: 0 };
  if (kind === 'major' || v.minor >= MAX_MINOR) return { major: v.major + 1, minor: 0 };
  return { major: v.major, minor: v.minor + 1 };
}

/** The version the bundle banner and the cards show, from package.json's semver. */
export const displayVersion = (semver) => display(fromSemver(semver));

/**
 * The next release. It counts on from whichever is higher: the last release tag or package.json,
 * so a deleted tag or a hand-edited package.json can't make a number go backwards.
 */
export function nextRelease(pkgSemver, tags, kind) {
  const current = fromSemver(pkgSemver);
  const released = tags.map(fromTag).filter(Boolean).sort(compare).at(-1);
  const base = released && compare(released, current) > 0 ? released : current;
  const next = bump(base, kind);
  const tag = display(next);
  if (tags.includes(tag) || tags.includes(`v${tag}`)) throw new Error(`a tag for ${tag} already exists`);
  return { previous: released ? display(released) : 'none', version: tag, semver: toSemver(next), tag };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const [cmd, kind] = process.argv.slice(2);
  if (!cmd) {
    console.log(displayVersion(pkg.version));
  } else if (cmd === 'next') {
    const tags = execFileSync('git', ['tag', '--list'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
    for (const [k, v] of Object.entries(nextRelease(pkg.version, tags, kind))) console.log(`${k}=${v}`);
  } else {
    console.error('usage: node scripts/version.mjs [next minor|major]');
    process.exit(2);
  }
}
