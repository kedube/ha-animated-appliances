// Every English text the cards mark for translation has its translation in each language, with the same
// {placeholders}, and a form for each count a language tells apart (Polish's few and many). And the language
// a Home Assistant user picks is the one the cards speak.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LANGUAGES, TABLES, language, resolveLanguage, setLanguage, t, th, tn, tx } from '../../src/i18n';
// @ts-expect-error: a script, without types
import { checkTable, collectKeys } from '../../scripts/i18n.mjs';

const keys = collectKeys(process.cwd());

test('the cards mark their English for translation', () => {
  assert.ok(keys.size > 500, `only ${keys.size} English texts found`);
  const both = [...keys].filter(([, k]) => k.conflict).map(([key]) => key);
  assert.deepEqual(both, [], 'used both with tn() and without');
});

for (const [lang, table] of Object.entries(TABLES)) {
  test(`${lang}: every English text translated, placeholders and count forms right, nothing left over`, () => {
    const p = checkTable(lang, table, keys);
    const show = (list: string[]) => (list.length ? `${list.length}: ${list.slice(0, 12).join(' ¦ ')}` : '');
    assert.equal(show(p.missing), '', 'missing');
    assert.equal(show(p.stale), '', 'not in the code (left over)');
    assert.equal(show(p.placeholders), '', 'placeholders differ from the English');
    assert.equal(show(p.plurals), '', 'count forms');
  });
}

test('Home Assistant language codes read the nearest table', () => {
  assert.deepEqual(LANGUAGES, ['en', 'de', 'fr', 'nl', 'es', 'zh-Hans', 'it', 'pl']);
  const cases: Array<[string | undefined, string]> = [
    ['de', 'de'],
    ['de-CH', 'de'],
    ['fr-CA', 'fr'],
    ['nl-BE', 'nl'],
    ['es-419', 'es'],
    ['zh-Hans', 'zh-Hans'],
    ['zh-Hant', 'zh-Hans'],
    ['zh-HK', 'zh-Hans'],
    ['it', 'it'],
    ['pl', 'pl'],
    ['en-GB', 'en'],
    ['pt-BR', 'en'],
    ['sv', 'en'],
    [undefined, 'en'],
    ['', 'en'],
  ];
  for (const [code, want] of cases) assert.equal(resolveLanguage(code), want, String(code));
});

test('English is the fallback, and values fill the placeholders', () => {
  setLanguage('pt-BR');
  assert.equal(language(), 'en');
  assert.equal(t('Layer {n} of {total}', { n: 3, total: 120 }), 'Layer 3 of 120');
  assert.equal(tn('{n} zone', '{n} zones', 1), '1 zone');
  assert.equal(tn('{n} zone', '{n} zones', 0), '0 zones');
  assert.equal(tn('{n} zone', '{n} zones', 2), '2 zones');
  assert.equal(tx('state', 'Open'), 'Open');
  assert.deepEqual(th('Set {code} in YAML.', { code: 42 }), ['Set ', 42, ' in YAML.']);
  setLanguage('en');
});

test('a language with its own count forms picks the right one', () => {
  const pl = TABLES.pl;
  const plural = [...keys].find(([key, k]) => k.kind === 'plural' && typeof pl[key] === 'object');
  if (!plural) return; // nothing translated yet
  const [key, k] = plural;
  const forms = pl[key] as Record<string, string>;
  setLanguage('pl');
  for (const [n, form] of [[1, 'one'], [3, 'few'], [5, 'many'], [22, 'few'], [25, 'many']] as const) {
    assert.equal(tn(key, k.other, n), forms[form].replace(/\{n\}/g, String(n)), `${n}`);
  }
  setLanguage('en');
});
