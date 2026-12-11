// The cards' English, as the code marks it for translation (src/i18n), and how each language's table covers it.
//   node scripts/i18n.mjs                       what each language is missing, has left over or has wrong
//   node scripts/i18n.mjs --catalog out.json    every English text with where it's used, for translators
// test/i18n runs the same checks.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const LIT = String.raw`('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|\`(?:[^\`\\$]|\\.|\$(?!\{))*\`)`;
const CALLS = [
  { fn: 't', re: new RegExp(String.raw`(?<![\w.$])t\(\s*${LIT}`, 'g') },
  { fn: 'msg', re: new RegExp(String.raw`(?<![\w.$])msg\(\s*${LIT}`, 'g') },
  { fn: 'th', re: new RegExp(String.raw`(?<![\w.$])th\(\s*${LIT}`, 'g') },
  { fn: 'tn', re: new RegExp(String.raw`(?<![\w.$])tn\(\s*${LIT}\s*,\s*${LIT}`, 'g') },
  { fn: 'tx', re: new RegExp(String.raw`(?<![\w.$])tx\(\s*${LIT}\s*,\s*${LIT}`, 'g') },
];

/** A string literal's text. */
function unquote(lit) {
  const body = lit.slice(1, -1);
  return body.replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g, (_, e) => {
    if (e[0] === 'u') return String.fromCodePoint(parseInt(e.replace(/[u{}]/g, ''), 16));
    if (e[0] === 'x') return String.fromCharCode(parseInt(e.slice(1), 16));
    return { n: '\n', t: '\t', r: '\r', 0: '\0' }[e] ?? e;
  });
}

const walk = (d) =>
  readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.ts') ? [join(d, e.name)] : []));

/** Whether a file imports the cards' translations (src/i18n), not a card's own (the garage door's). */
function usesShared(file, src, i18nDir) {
  for (const m of src.matchAll(/import\s+(?:type\s+)?\{[^}]*\}\s+from\s+'([^']+)'/g)) {
    if (m[1].startsWith('.') && resolve(dirname(file), m[1]) === i18nDir) return true;
  }
  return false;
}

/**
 * Every English text the code marks: key -> { kind: 'text' | 'plural', english, other?, uses: [{ file, line, fn }] }.
 * A tx() key is "context|text"; a tn() key is its English for one, with the English for others beside it.
 */
export function collectKeys(root) {
  const src = join(root, 'src');
  const i18nDir = join(src, 'i18n');
  const keys = new Map();
  for (const file of walk(src)) {
    if (file.startsWith(i18nDir)) continue;
    const text = readFileSync(file, 'utf8');
    if (!usesShared(file, text, i18nDir)) continue;
    const lineAt = (i) => text.slice(0, i).split('\n').length;
    for (const { fn, re } of CALLS) {
      for (const m of text.matchAll(re)) {
        const a = unquote(m[1]);
        const b = m[2] !== undefined ? unquote(m[2]) : undefined;
        const key = fn === 'tx' ? `${a}|${b}` : a;
        const english = fn === 'tx' ? b : a;
        const kind = fn === 'tn' ? 'plural' : 'text';
        const use = { file: relative(root, file), line: lineAt(m.index), fn };
        const had = keys.get(key);
        if (had) {
          if (had.kind !== kind) had.conflict = true;
          had.uses.push(use);
        } else keys.set(key, { kind, english, ...(fn === 'tn' ? { other: b } : {}), ...(fn === 'tx' ? { context: a } : {}), uses: [use] });
      }
    }
  }
  return keys;
}

const holes = (s) => new Set([...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]));
const same = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));

/** The plural forms a language's whole numbers need. */
export function neededForms(language) {
  const rules = new Intl.PluralRules(language);
  const need = new Set(['other']);
  for (let i = 0; i <= 1000; i++) need.add(rules.select(i));
  return [...need];
}

/** What's wrong with one language's table: missing, left over, a placeholder that doesn't match, a count form short. */
export function checkTable(language, table, keys) {
  const problems = { missing: [], stale: [], placeholders: [], plurals: [] };
  for (const [key, k] of keys) {
    const v = table[key];
    if (v === undefined) {
      problems.missing.push(key);
      continue;
    }
    if (k.kind === 'text') {
      if (typeof v !== 'string') problems.plurals.push(`${key}: a plural where one text is wanted`);
      else if (!same(holes(v), holes(k.english))) problems.placeholders.push(`${key} → ${v}`);
    } else {
      const allowed = new Set([...holes(k.english), ...holes(k.other), 'n']);
      const forms = typeof v === 'string' ? { other: v } : v;
      const need = neededForms(language);
      if (typeof v === 'string' && need.length > 1) problems.plurals.push(`${key}: needs forms ${need.join(', ')}`);
      for (const f of need) if (typeof v !== 'string' && forms[f] === undefined) problems.plurals.push(`${key}: no "${f}" form`);
      for (const [f, s] of Object.entries(forms)) {
        if ([...holes(s)].some((h) => !allowed.has(h))) problems.placeholders.push(`${key} [${f}] → ${s}`);
      }
    }
  }
  for (const key of Object.keys(table)) if (!keys.has(key)) problems.stale.push(key);
  return problems;
}

// run as a script (not when a test bundles it)
if (/[\\/]scripts[\\/]i18n\.mjs$/.test(process.argv[1] ?? '')) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const keys = collectKeys(root);
  const at = process.argv.indexOf('--catalog');
  if (at > 0) {
    const out = [...keys].map(([key, k]) => ({ key, ...k }));
    writeFileSync(process.argv[at + 1], JSON.stringify(out, null, 1));
    console.log(`${out.length} English texts written to ${process.argv[at + 1]}`);
  } else {
    const esbuild = await import('esbuild');
    const built = await esbuild.build({ entryPoints: [join(root, 'src/i18n/index.ts')], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' });
    const mod = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);
    console.log(`${keys.size} English texts`);
    let bad = 0;
    for (const [language, table] of Object.entries(mod.TABLES)) {
      const p = checkTable(language, table, keys);
      const n = Object.values(p).reduce((s, a) => s + a.length, 0);
      bad += n;
      console.log(`${language.padEnd(8)} ${Object.keys(table).length} entries; missing ${p.missing.length}, left over ${p.stale.length}, placeholders ${p.placeholders.length}, plurals ${p.plurals.length}`);
      for (const [what, list] of Object.entries(p)) if (what !== 'missing') for (const x of list.slice(0, 20)) console.log(`  ${what}: ${x}`);
    }
    for (const [key, k] of keys) if (k.conflict) console.log(`  "${key}" is used both with tn() and without`);
    process.exitCode = bad ? 1 : 0;
  }
}
