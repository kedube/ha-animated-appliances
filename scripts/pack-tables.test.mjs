// The language tables as the bundle packs them (scripts/pack-tables.mjs) read just as the sources. Run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as esbuild from 'esbuild';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadTables, packedModule, packTables } from './pack-tables.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));

test('the bundle reads every table just as the sources have it', async () => {
  const built = await esbuild.build({
    entryPoints: [join(root, 'src/i18n/index.ts')],
    bundle: true,
    write: false,
    format: 'iife',
    globalName: 'i18n',
    platform: 'node',
    logLevel: 'silent',
    plugins: [packTables()],
  });
  const packed = new Function(`${built.outputFiles[0].text}; return i18n.TABLES;`)();
  const sources = await loadTables();
  assert.ok(Object.keys(sources.de).length > 1000);
  assert.deepEqual(packed, sources);
});

test('a word one table has and another lacks stays out of the other', () => {
  const tables = {
    de: { Open: 'Offen', '{n} zone': { one: '{n} Zone', other: '{n} Zonen' } },
    pl: { '{n} zone': { one: '{n} strefa', few: '{n} strefy', many: '{n} stref', other: '{n} strefy' }, 'state|Open': 'Otwarte' },
  };
  const packed = new Function(packedModule(tables).replace('export default', 'return'))();
  assert.deepEqual(packed, tables);
});
