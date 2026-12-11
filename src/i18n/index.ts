/**
 * The cards' words in Home Assistant's eight most used languages: English, German, French, Dutch, Spanish,
 * Simplified Chinese, Italian and Polish (the README's Languages section says how they were picked). English is
 * the source: the code writes its words in English, and each language's table maps that English to its own.
 * Anything a table lacks stays English, and so does a card in any other language.
 *
 *   t('Time left')                                  a word or sentence
 *   t('Layer {n} of {total}', { n, total })         with values put in
 *   tn('{n} zone', '{n} zones', count)              that depends on a count (Polish has three forms)
 *   tx('door state', 'Open')                        where the same English means two things
 *   th('Set {code} in YAML.', { code: html`…` })    with markup put in: parts for a Lit template
 *   msg('Drying')                                   marks words in a table built when the file loads; t() them
 *                                                   where they're shown
 *
 * The garage door card keeps its own tables (src/cards/garage/i18n), in the 14 languages it came with.
 */
import de from './de';
import es from './es';
import fr from './fr';
import it from './it';
import nl from './nl';
import pl from './pl';
import zhHans from './zh-Hans';

export type PluralCategory = 'zero' | 'one' | 'two' | 'few' | 'many' | 'other';
/** Words whose form depends on a count: a form for each plural category the language uses (CLDR's). */
export type Plural = { [category in PluralCategory]?: string } & { other: string };
/** One language's words, keyed by the English. */
export type Table = Record<string, string | Plural>;
export type Params = Record<string, string | number>;

export const LANGUAGES = ['en', 'de', 'fr', 'nl', 'es', 'zh-Hans', 'it', 'pl'] as const;
export type Language = (typeof LANGUAGES)[number];

export const TABLES: Record<Exclude<Language, 'en'>, Table> = { de, fr, nl, es, 'zh-Hans': zhHans, it, pl };

/** The separator between a tx() context and its English in a table's key: "door state|Open". */
export const CONTEXT = '|';

const english = new Intl.PluralRules('en');
let asked: string | undefined;
let current: Language = 'en';
let table: Table | undefined;
let rules = english;
let tag = 'en';

/** The table for a Home Assistant language code: "de-CH" reads German, any Chinese the one Chinese table. */
export function resolveLanguage(code: string | null | undefined): Language {
  const c = (code ?? '').trim();
  if (/^zh\b/i.test(c)) return 'zh-Hans';
  const base = c.split(/[-_]/)[0].toLowerCase();
  return (LANGUAGES as readonly string[]).includes(base) ? (base as Language) : 'en';
}

/** Speak a language, by Home Assistant's code for it ("de", "zh-Hans", "en-GB"). */
export function setLanguage(code: string | null | undefined): void {
  const next = code || 'en';
  if (next === asked) return;
  asked = next;
  current = resolveLanguage(next);
  table = current === 'en' ? undefined : TABLES[current];
  try {
    rules = new Intl.PluralRules(current);
  } catch {
    rules = english;
  }
  try {
    tag = Intl.getCanonicalLocales(next)[0] ?? current;
  } catch {
    tag = current;
  }
}

/** The table in use. */
export function language(): Language {
  return current;
}

/** The language as Home Assistant named it, for Intl's number and date formats ("de-CH" keeps its region). */
export function locale(): string {
  return tag;
}

/** The language a Home Assistant user picked in their profile. */
export function hassLanguage(hass: { locale?: { language?: string }; language?: string } | null | undefined): string | undefined {
  return hass?.locale?.language || hass?.language || undefined;
}

/** Home Assistant's language before any card has drawn (the card picker reads the cards' descriptions). */
export function pageLanguage(): string | undefined {
  if (typeof document === 'undefined') return undefined;
  const app = document.querySelector('home-assistant') as (Element & { hass?: Parameters<typeof hassLanguage>[0] }) | null;
  return hassLanguage(app?.hass) || document.documentElement.lang || undefined;
}

const fill = (text: string, params?: Params): string =>
  params ? text.replace(/\{(\w+)\}/g, (m, k: string) => (k in params ? String(params[k]) : m)) : text;

function word(key: string, english: string): string {
  const v = table?.[key];
  return typeof v === 'string' ? v : english;
}

/** The English in the user's language, with {name} filled from params. */
export function t(text: string, params?: Params): string {
  return fill(word(text, text), params);
}

/** Words that depend on a count: English's two forms, and the language's own; {n} is the count unless params say. */
export function tn(one: string, other: string, count: number, params?: Params): string {
  const p = { n: count, ...params };
  const v = table?.[one];
  if (v === undefined) return fill(english.select(count) === 'one' ? one : other, p);
  return fill(typeof v === 'string' ? v : (v[rules.select(count)] ?? v.other), p);
}

/** English that means more than one thing, told apart by a context ("door state", "button"). */
export function tx(context: string, text: string, params?: Params): string {
  return fill(word(`${context}${CONTEXT}${text}`, text), params);
}

/**
 * A sentence with markup in it, as parts for a Lit template: each {name} is the part given for it (a
 * TemplateResult, a string), so the translation can put the markup where its language needs it.
 */
export function th(text: string, parts: Record<string, unknown>): unknown[] {
  const s = word(text, text);
  const out: unknown[] = [];
  let at = 0;
  for (const m of s.matchAll(/\{(\w+)\}/g)) {
    out.push(s.slice(at, m.index), m[1] in parts ? parts[m[1]] : m[0]);
    at = (m.index ?? 0) + m[0].length;
  }
  out.push(s.slice(at));
  return out;
}

/** Marks English for translation where it's defined, in a table built when the file loads: t() it where it's shown. */
export const msg = (text: string): string => text;
