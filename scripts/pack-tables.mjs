// The language tables as the bundle carries them. Each table in src/i18n is keyed by the cards' English, the same
// English in all seven: the bundle carries that English once, and each language as its words in the same order.
// That's a third of the translations' size gone; the code reads the tables just as it does from the sources.
import * as esbuild from 'esbuild';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dir = join(root, 'src/i18n');
const PACKED = 'aa-i18n:tables';

/** Every language's table, read the way the code reads them (src/i18n/index.ts's TABLES). */
export async function loadTables() {
  const built = await esbuild.build({
    entryPoints: [join(dir, 'index.ts')],
    bundle: true,
    write: false,
    format: 'iife',
    globalName: 'i18n',
    platform: 'node',
    logLevel: 'silent',
  });
  return new Function(`${built.outputFiles[0].text}; return i18n.TABLES;`)();
}

/** The module that holds every table: the English once, then each language's words in its order (null: not translated). */
export function packedModule(tables) {
  const english = [...new Set(Object.values(tables).flatMap((t) => Object.keys(t)))];
  const words = Object.entries(tables).map(([lang, t]) => `${JSON.stringify(lang)}: table(${JSON.stringify(english.map((k) => t[k] ?? null))})`);
  return [
    `const english = ${JSON.stringify(english)};`,
    `const table = (words) => { const t = {}; words.forEach((w, i) => { if (w !== null) t[english[i]] = w; }); return t; };`,
    `export default {\n${words.join(',\n')}\n};`,
  ].join('\n');
}

/** An esbuild plugin: src/i18n/<language>.ts is that language's table from the packed module. */
export function packTables() {
  return {
    name: 'pack-tables',
    setup(build) {
      let tables = {};
      build.onStart(async () => {
        tables = await loadTables();
      });
      build.onResolve({ filter: new RegExp(`^${PACKED}$`) }, () => ({ path: PACKED, namespace: 'aa-i18n' }));
      build.onLoad({ filter: /.*/, namespace: 'aa-i18n' }, () => ({
        contents: packedModule(tables),
        loader: 'js',
        // rebuilt (watch) when any table changes
        watchFiles: Object.keys(tables).map((lang) => join(dir, `${lang}.ts`)),
      }));
      build.onLoad({ filter: /[\\/]src[\\/]i18n[\\/][\w-]+\.ts$/ }, (args) => {
        const lang = basename(args.path, '.ts');
        if (!(lang in tables)) return undefined; // index.ts
        return { contents: `import tables from '${PACKED}';\nexport default tables[${JSON.stringify(lang)}];`, loader: 'js' };
      });
    },
  };
}
