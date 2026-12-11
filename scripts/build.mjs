import * as esbuild from 'esbuild';
import { readFileSync } from 'node:fs';
import { packTables } from './pack-tables.mjs';
import { displayVersion } from './version.mjs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
// 1.07-style release number (package.json holds it as npm semver, 1.7.0); shown with no "v" in front.
const version = displayVersion(pkg.version);
const watch = process.argv.includes('--watch');

const common = {
  bundle: true,
  format: 'esm',
  target: ['es2021', 'chrome100', 'safari15', 'firefox100'],
  legalComments: 'none',
  logLevel: 'info',
  define: { __VERSION__: JSON.stringify(version) },
  plugins: [packTables()],
};

const builds = [
  {
    ...common,
    entryPoints: ['src/index.ts'],
    outfile: 'dist/ha-animated-appliances.js',
    minify: !watch,
    // The translations are mostly letters outside ASCII: written as they are (a dashboard resource is a module
    // script, always read as UTF-8), not as escapes up to three times their size.
    charset: 'utf8',
    // Lit (BSD-3-Clause) and three.js (MIT) ask that their notices travel with the code.
    legalComments: 'eof',
    banner: {
      js: `/*! ha-animated-appliances ${version} | AGPL-3.0-only | https://github.com/kedube/ha-animated-appliances */`,
    },
  },
  {
    ...common,
    entryPoints: ['demo/demo.ts'],
    outfile: 'demo/build/demo.js',
    minify: false,
    sourcemap: true,
  },
  {
    ...common,
    entryPoints: ['demo/trace.ts'],
    outfile: 'demo/build/trace.js',
    minify: false,
  },
  {
    ...common,
    entryPoints: ['demo/review.ts'],
    outfile: 'demo/build/review.js',
    minify: !watch,
  },
];

if (watch) {
  for (const b of builds) {
    const ctx = await esbuild.context(b);
    await ctx.watch();
  }
  console.log('watching…');
} else {
  await Promise.all(builds.map((b) => esbuild.build(b)));
}
