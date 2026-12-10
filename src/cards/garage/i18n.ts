/**
 * The garage door card's strings, in the 14 languages the MyQ integration's card spoke, with
 * English as the fallback. They're bundled (the card is one file), so a language is ready at once.
 */
import cs from './i18n/cs';
import da from './i18n/da';
import de from './i18n/de';
import en from './i18n/en';
import es from './i18n/es';
import fr from './i18n/fr';
import it from './i18n/it';
import ja from './i18n/ja';
import nl from './i18n/nl';
import pl from './i18n/pl';
import ptBR from './i18n/pt-BR';
import ru from './i18n/ru';
import sv from './i18n/sv';
import zhHans from './i18n/zh-Hans';

export interface Strings {
  [key: string]: string | Strings;
}

const TABLES: Record<string, Strings> = { cs, da, de, en, es, fr, it, ja, nl, pl, 'pt-BR': ptBR, ru, sv, 'zh-Hans': zhHans };

let strings: Strings = en;
let locale = 'en';
/** The code last asked for, as Home Assistant gave it. */
let requested = 'en';

/** Map a Home Assistant language code to the closest bundled translation. */
export function resolveLanguage(code: string | undefined | null): string {
  if (!code) return 'en';
  if (TABLES[code]) return code;
  const base = code.split('-')[0].toLowerCase();
  if (base === 'pt') return 'pt-BR';
  if (base === 'zh') return 'zh-Hans';
  return Object.keys(TABLES).find((language) => language.toLowerCase() === base) ?? 'en';
}

/** Use a language's strings, and its locale for numbers and dates. */
export function setLanguage(code: string | undefined | null): void {
  const next = code || 'en';
  if (next === requested) return;
  requested = next;
  strings = TABLES[resolveLanguage(next)];
  try {
    locale = Intl.getCanonicalLocales(next)[0] ?? 'en';
  } catch {
    locale = 'en';
  }
}

export function currentLocale(): string {
  return locale;
}

function lookup(table: Strings, key: string): unknown {
  let node: unknown = table;
  for (const part of key.split('.')) {
    if (node == null || typeof node !== 'object') return undefined;
    node = (node as Strings)[part];
  }
  return node;
}

function format(template: string, params: Record<string, unknown>): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) => (name in params ? String(params[name]) : match));
}

/** Translate a key such as "door.open", replacing {placeholders} with params. */
export function t(key: string, params: Record<string, unknown> = {}): string {
  const value = lookup(strings, key) ?? lookup(en, key);
  return typeof value === 'string' ? format(value, params) : key;
}
