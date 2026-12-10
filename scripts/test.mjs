// Unit tests: the release-number rules, and the cards' TypeScript tests (test/**/*.test.ts), which
// esbuild bundles for Node first (the sources import without file extensions). Run with `npm test`.
import * as esbuild from 'esbuild';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const find = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? find(join(dir, e.name)) : e.name.endsWith('.test.ts') ? [join(dir, e.name)] : [],
  );
const sources = find(join(root, 'test'));
const outdir = mkdtempSync(join(tmpdir(), 'aa-tests-'));
try {
  await esbuild.build({
    entryPoints: sources,
    outdir,
    outbase: join(root, 'test'),
    outExtension: { '.js': '.mjs' },
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node22',
    logLevel: 'warning',
    define: { __VERSION__: '"test"' },
  });
  const bundles = sources.map((s) => join(outdir, relative(join(root, 'test'), s)).replace(/\.ts$/, '.mjs'));
  const run = spawnSync(process.execPath, ['--test', join(root, 'scripts/version.test.mjs'), ...bundles], { stdio: 'inherit' });
  process.exitCode = run.status ?? 1;
} finally {
  rmSync(outdir, { recursive: true, force: true });
}
