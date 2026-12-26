/**
 * What a Neptune E-Coder shows and what its R900 radio says, without any drawing: the register's
 * digits, the display's cycle, the flags the radio carries, and the flow worked out from the readings.
 *
 * The display's behaviour is from Neptune's "How to Read the Neptune E-Coder Register" and the E-Coder
 * FAQ; the radio's fields from rtlamr's r900 package and rtl_433's neptune_r900.c.
 */
import { rowDate } from '../../shared/stats';

// ---- units ----------------------------------------------------------------------------------------

export const GAL_PER_FT3 = 7.480519480519481;
export const GAL_PER_M3 = 264.1720523581484;

/** What the meter's register counts in: it's printed under the display. */
export type Register = 'gallons' | 'cubic_feet' | 'cubic_meters';

export interface RegisterSpec {
  /** Digits before the decimal point and after it: nine in all. */
  int: number;
  dec: number;
  /** Decimals the radio sends (it carries eight of the nine digits). */
  radio: number;
  /** Gallons in one of the register's units. */
  gal: number;
  /** The unit as Home Assistant writes it. */
  unit: string;
  /** What's printed under the display, for the reading and for the rate. */
  label: string;
  rate: string;
}

/** Neptune's resolution table for the 5/8" to 1" T-10: 0.1 gal, 0.01 ft³ or 0.001 m³ by radio. */
export const REGISTERS: Record<Register, RegisterSpec> = {
  gallons: { int: 7, dec: 2, radio: 1, gal: 1, unit: 'gal', label: 'GALLONS', rate: '(GPM)' },
  cubic_feet: { int: 6, dec: 3, radio: 2, gal: GAL_PER_FT3, unit: 'ft³', label: 'CUBIC FEET', rate: '(GPM)' },
  cubic_meters: { int: 5, dec: 4, radio: 3, gal: GAL_PER_M3, unit: 'm³', label: 'CUBIC METERS', rate: '(LPM)' },
};

const VOLUME: Record<string, number> = {
  gal: 1,
  gals: 1,
  gallon: 1,
  gallons: 1,
  l: GAL_PER_M3 / 1000,
  liters: GAL_PER_M3 / 1000,
  litres: GAL_PER_M3 / 1000,
  ml: GAL_PER_M3 / 1e6,
  'm³': GAL_PER_M3,
  m3: GAL_PER_M3,
  'ft³': GAL_PER_FT3,
  ft3: GAL_PER_FT3,
  cf: GAL_PER_FT3,
  'cu ft': GAL_PER_FT3,
  ccf: 100 * GAL_PER_FT3,
  mcf: 1000 * GAL_PER_FT3,
};

/** Gallons in one of a volume unit, or undefined if it isn't one. */
export function gallonsPer(unit: string | null | undefined): number | undefined {
  return VOLUME[String(unit ?? '').trim().toLowerCase()];
}

/** The register a reading's unit points to. A reading without a unit is the radio's own count: gallons, unless told. */
export function registerFor(unit: string | null | undefined): Register {
  const g = gallonsPer(unit);
  if (g === undefined || g === 1) return 'gallons';
  return /^(m|l)/i.test(String(unit).trim()) && !/^mcf/i.test(String(unit).trim()) ? 'cubic_meters' : 'cubic_feet';
}

/** Gallons per minute in one of a flow unit ("gal/min", "L/min", "m³/h", "gpm"), or undefined. */
export function gpmPer(unit: string | null | undefined): number | undefined {
  const u = String(unit ?? '').trim().toLowerCase();
  if (u === 'gpm') return 1;
  if (u === 'lpm') return VOLUME.l;
  const [vol, per] = u.split('/');
  const g = gallonsPer(vol);
  const minutes = ({ s: 1 / 60, sec: 1 / 60, min: 1, m: 1, h: 60, hr: 60, d: 1440 } as Record<string, number>)[per ?? ''];
  return g === undefined || minutes === undefined ? undefined : g / minutes;
}

/** What a sensor's number means. */
export interface Scale {
  /** Gallons in one of the sensor's units. */
  gal: number;
  /** The number is the radio's bare count of the register's last place it sends, not a volume. */
  raw: boolean;
}

/**
 * How to read the sensor. One without a unit gives the radio's bare count (tenths of a gallon, or hundredths
 * of a cubic foot), unless its numbers have decimals ("84213.7"): then a format has already been applied.
 * rtlamr2mqtt writes every number as a float, so "842137.0" is still a count. `multiplier` settles it.
 */
export function scaleFor(unit: string | null | undefined, reg: RegisterSpec, states: string[], multiplier?: number): Scale {
  const g = gallonsPer(unit);
  if (multiplier) return { gal: multiplier * (g ?? reg.gal), raw: false };
  if (g !== undefined) return { gal: g, raw: false };
  const raw = !states.some((s) => /\.\d*[1-9]/.test(s));
  return { gal: raw ? reg.gal / 10 ** reg.radio : reg.gal, raw };
}

/**
 * How many of the register's decimals a sensor's states tell: the radio's, or more if one of them really has
 * more. A tail like "84213.70000000001" is arithmetic, not a finer reading, and "84213" tells none.
 */
export function knownDecimals(states: string[], scale: Scale, reg: RegisterSpec): number {
  // A count, or a volume in another unit than the register's: what the radio sends.
  if (scale.raw || Math.abs(scale.gal / reg.gal - 1) > 1e-6) return reg.radio;
  let known = 0;
  for (const s of states) {
    const written = /^-?\d+\.(\d+)$/.exec(s.trim())?.[1].length ?? 0;
    const real = /\.(\d*[1-9])0*$/.exec(Number(s).toFixed(reg.dec + 2))?.[1].length ?? 0;
    known = Math.max(known, Math.min(written, reg.radio), real);
  }
  return Math.min(known, reg.dec);
}

// ---- the display -----------------------------------------------------------------------------------

/** What the LCD shows: nine digit places (' ' is unlit), the mark after each place, and the icons. */
export interface Lcd {
  digits: string;
  /** The mark after each of the first eight places: '.', ',' or ' '. */
  marks: string;
  logo: boolean;
  /** The leak icon. */
  faucet: boolean;
  rate: boolean;
  /** The flow arrow: forward (+), reverse (−), or neither; the segment test lights every part. */
  arrow: 'forward' | 'reverse' | 'all' | 'none';
}

export const PLACES = 9;
const NO_MARKS = ' '.repeat(PLACES - 1);
export const LCD_OFF: Lcd = { digits: ' '.repeat(PLACES), marks: NO_MARKS, logo: false, faucet: false, rate: false, arrow: 'none' };
/** The segment test the display starts with. */
export const LCD_TEST: Lcd = { digits: '8'.repeat(PLACES), marks: ','.repeat(PLACES - 1), logo: true, faucet: true, rate: true, arrow: 'all' };

/**
 * The reading as the register shows it, "0,000,075.50": every place lit, a comma each three. Places finer
 * than `known` decimals stay unlit: the radio sends eight digits, so the ninth isn't known. A register
 * past its last place starts over from zero, as the real one does.
 */
export function readingDigits(value: number, reg: RegisterSpec, known: number): Pick<Lcd, 'digits' | 'marks'> {
  const k = Math.max(0, Math.min(reg.dec, known));
  // Whole counts of the finest place known, rounded down like a register: 0.1 * 3 mustn't read 0.2.
  const n = Math.floor(Math.abs(value) * 10 ** k + 1e-4) % 10 ** (reg.int + k);
  const digits = String(n).padStart(reg.int + k, '0').padEnd(PLACES, ' ');
  let marks = '';
  for (let i = 0; i < PLACES - 1; i++) {
    const left = reg.int - 1 - i; // whole places still to come
    marks += left === 0 ? '.' : left > 0 && left % 3 === 0 ? ',' : ' ';
  }
  return { digits, marks };
}

/** The flow rate as the register shows it: two decimals, against the right edge ("50.70"). */
export function rateDigits(rate: number): Pick<Lcd, 'digits' | 'marks'> {
  const digits = String(Math.round(Math.min(Math.abs(rate), 9999.99) * 100)).padStart(3, '0').padStart(PLACES, ' ');
  return { digits, marks: NO_MARKS.slice(0, PLACES - 3) + '.' + ' ' };
}

export type Screen = 'off' | 'test' | 'reading' | 'rate';

/** Dark for a moment as light reaches the solar panel, then the segment test. */
const DARK_MS = 300;
const TEST_MS = 1500;
/** The first reading stays 20 s, then the rate 4 s and the reading 8 s in turn. */
const FIRST_MS = 20_000;
const RATE_MS = 4_000;
const READING_MS = 8_000;
export const WAKE_MS = DARK_MS + TEST_MS;
/** A time since waking at which the reading has just come up for its 8 s (where a new reading restarts the cycle). */
export const READING_AT = WAKE_MS + FIRST_MS + RATE_MS;

/** Which screen is up `ms` after the display wakes. Without a rate to show, the reading stays up. */
export function screenAt(ms: number, hasRate: boolean): Screen {
  if (ms < DARK_MS) return 'off';
  if (ms < WAKE_MS) return 'test';
  const t = ms - WAKE_MS - FIRST_MS;
  if (t < 0 || !hasRate) return 'reading';
  return t % (RATE_MS + READING_MS) < RATE_MS ? 'rate' : 'reading';
}

export interface LcdInput {
  screen: Screen;
  /** The reading in the register's units, and how many of its decimals are known. */
  value: number | undefined;
  known: number;
  reg: RegisterSpec;
  /** The rate in the register's rate unit (gal/min or L/min). */
  rate: number | undefined;
  flow: 'none' | 'slow' | 'forward' | 'reverse';
  /** Leak flag for the last 24 hours: 1 flashes the faucet, 2 keeps it lit. */
  leakNow: number | undefined;
  /** Whether flashing icons are lit at this moment. */
  blink: boolean;
}

export function lcdFor(i: LcdInput): Lcd {
  // Nothing is known of a meter that isn't heard: its display is left dark.
  if (i.screen === 'off' || i.value === undefined) return LCD_OFF;
  if (i.screen === 'test') return LCD_TEST;
  const icons = {
    logo: false,
    faucet: i.leakNow === undefined ? false : i.leakNow >= 2 || (i.leakNow === 1 && i.blink),
    rate: i.screen === 'rate' && i.blink,
    arrow: i.flow === 'reverse' ? ('reverse' as const) : i.flow === 'forward' || (i.flow === 'slow' && i.blink) ? ('forward' as const) : ('none' as const),
  };
  if (i.screen === 'rate' && i.rate !== undefined) return { ...rateDigits(i.rate), ...icons };
  return { ...readingDigits(i.value, i.reg, i.known), ...icons };
}

// ---- the radio's flags --------------------------------------------------------------------------------

/** What the R900 says about the last day and the last 35, each undefined when it isn't reported. */
export interface Flags {
  /** Water in the last 24 h: 0 no leak, 1 in at least 50 of its 96 quarter hours, 2 in every one. */
  leakNow?: number;
  /** Days with a leak in the last 35, as a range (see DAY_BINS). */
  leak?: number;
  /** Reverse flow in the last 35 days: 0 none, 1 a little, 2 a lot. */
  backflow?: number;
  /** Days without any use in the last 35, as a range. */
  noUse?: number;
}

/** The ranges of days the leak and no-use fields count in. */
export const DAY_BINS = ['0', '1–2', '3–7', '8–14', '15–21', '22–34', '35'] as const;

/** The flags' names, as each decoder writes them: LeakNow (rtlamr), leaknow (rtl_433), leak_now (an entity). */
const FLAG_NAMES: Record<string, keyof Flags> = { leaknow: 'leakNow', leak: 'leak', backflow: 'backflow', nouse: 'noUse' };

/** One flag's value from what an entity or attribute says; a yes-or-no sensor counts as the milder level. */
export function flagValue(name: keyof Flags, raw: unknown): number | undefined {
  if (raw === true || raw === 'on') return 1;
  if (raw === false || raw === 'off') return 0;
  if (raw === null || raw === undefined || raw === '') return undefined;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 0) return undefined;
  // The day ranges take three bits. rtlamr reads wider fields, whose extra bits belong to others (the leak's
  // top bit is the reading's 27th, on a meter past 1,677,721 gallons).
  if (name === 'leak' || name === 'noUse') return Math.min(n & 7, DAY_BINS.length - 1);
  return Math.min(n & 3, 2);
}

/** The flags among an entity's attributes (rtlamr2mqtt keeps the whole message on its Reading sensor). */
export function flagsFrom(attributes: Record<string, unknown> | undefined): Flags {
  const out: Flags = {};
  for (const [k, v] of Object.entries(attributes ?? {})) {
    const name = FLAG_NAMES[k.toLowerCase().replace(/[^a-z]/g, '')];
    const n = name && flagValue(name, v);
    if (name && n !== undefined) out[name] = n;
  }
  return out;
}

/** Whether attributes are an R900 message's: only Neptune's radio has a backflow and a no-use field. */
export function isR900(attributes: Record<string, unknown> | undefined): boolean {
  if (!attributes) return false;
  if (/^r900/i.test(String(attributes.protocol ?? attributes.Protocol ?? ''))) return true;
  const f = flagsFrom(attributes);
  return f.backflow !== undefined && f.noUse !== undefined;
}

// ---- the readings --------------------------------------------------------------------------------------

/** A reading in gallons and when it changed to that (ms), oldest first. */
export interface Reading {
  v: number;
  t: number;
  /** Nothing was heard just before it (an outage), so when its water ran isn't known. */
  lost?: boolean;
}

/** One state of the reading's entity and when it took it (ms). */
export interface Row {
  s: string;
  t: number;
  lost?: boolean;
}

/** The entity's states as readings: the outages among them mark the reading that follows. */
export function readingsFrom(rows: Row[], scale: Scale): Reading[] {
  const out: Reading[] = [];
  let lost = false;
  for (const r of [...rows].sort((a, b) => a.t - b.t)) {
    const n = parseFloat(r.s);
    if (!Number.isFinite(n)) {
      lost = true;
      continue;
    }
    out.push({ v: n * scale.gal, t: r.t, ...(lost || r.lost ? { lost: true } : {}) });
    lost = false;
  }
  return distinct(out);
}

/** A fall bigger than this (gallons) is a new or restarted register, not water running back. */
const RESET_GAL = 100;
/** Two readings closer than this are the same gallon (a float's last digits). */
const SAME = 1e-6;

/** Keep only the readings that changed. */
export function distinct(readings: Reading[]): Reading[] {
  const out: Reading[] = [];
  for (const r of [...readings].sort((a, b) => a.t - b.t)) {
    const last = out[out.length - 1];
    if (!last || Math.abs(r.v - last.v) > SAME) out.push(r);
  }
  return out;
}

interface Step {
  /** Gallons since the reading before, and the time between them (ms). */
  d: number;
  gap: number;
  t: number;
  lost?: boolean;
}

function steps(readings: Reading[]): Step[] {
  const out: Step[] = [];
  for (let i = 1; i < readings.length; i++) {
    const d = readings[i].v - readings[i - 1].v;
    if (d < -RESET_GAL) continue;
    out.push({ d, gap: readings[i].t - readings[i - 1].t, t: readings[i].t, lost: readings[i].lost });
  }
  return out;
}

/** Gallons used after a time: what the readings since then add up to. */
export function usedSince(readings: Reading[], from: number): number {
  return Math.max(0, steps(readings).reduce((s, x) => (x.t > from ? s + x.d : s), 0));
}

/** Gallons used each day, by Home Assistant's days, keyed by the day's toDateString(). */
export function usedByDay(readings: Reading[], timeZone?: string): Map<string, number> {
  const out = new Map<string, number>();
  for (const x of steps(readings)) {
    const k = rowDate(x.t, timeZone).toDateString();
    out.set(k, (out.get(k) ?? 0) + x.d);
  }
  for (const [k, v] of out) if (v < 0) out.set(k, 0);
  return out;
}

/** Neptune's radio takes a new reading from the register every 15 minutes. */
const QUARTER_HOUR = 15 * 60_000;
const SHORTEST = 10_000;
const LONGEST = 60 * 60_000;

/** How many of the latest changes tell how often the reading is refreshed: enough to have some from running water. */
const RECENT = 24;

/**
 * How often the reading is refreshed (ms). While water runs, readings come one refresh apart, so it's about
 * the shortest time between the latest changes (a low one, not the very shortest, which can be a late
 * message). A quarter of an hour until there are enough of them.
 */
export function cadence(readings: Reading[]): number {
  const gaps = steps(readings.slice(-RECENT))
    .map((x) => x.gap)
    .filter((g) => g >= SHORTEST)
    .sort((a, b) => a - b);
  if (gaps.length < 3) return QUARTER_HOUR;
  return Math.min(LONGEST, gaps[Math.floor(gaps.length * 0.2)]);
}

export interface Flow {
  /** Average gallons a minute over `span`; negative for reverse flow. 0 when no water has run lately. */
  gpm: number;
  /** What the average is over (ms); 0 for a flow sensor's own figure. */
  span: number;
  /** When the reading last rose (ms). */
  last?: number;
}

/** Below this (gal/min) the register's arrow flashes: "water is running slowly". */
export const SLOW_GPM = 0.25;

/** Whether water is only dripping: the last few rises are each a single count of the reading, evenly spaced. */
function dripping(s: Step[], count: number): boolean {
  const last = s.slice(-3);
  if (!count || last.length < 3 || last.some((x) => Math.abs(x.d) > count * 1.5)) return false;
  const gaps = last.map((x) => x.gap);
  return Math.max(...gaps) <= Math.min(LONGEST, 2 * Math.min(...gaps));
}

/**
 * The flow from the readings, since the radio doesn't send the rate the display shows: the last rise over
 * the time it took. After an idle spell the water ran within the last refresh, not over the whole spell,
 * but a drip too slow to count at every refresh (`count`: the reading's finest step, in gallons) took all
 * the time between its counts. Undefined until a change has been seen; 0 once the next readings should
 * have come and didn't rise.
 */
export function flowFrom(readings: Reading[], now: number, count = 0): Flow | undefined {
  const s = steps(readings).filter((y) => !y.lost);
  const x = s[s.length - 1];
  if (!x) return undefined;
  const every = cadence(readings);
  const last = [...s].reverse().find((y) => y.d > 0)?.t;
  const span = Math.max(SHORTEST, x.gap <= every * 1.6 || dripping(s, count) ? x.gap : every);
  if (now - x.t > Math.max(every, span) * 1.6) return { gpm: 0, span: every, last };
  return { gpm: x.d / (span / 60_000), span, last };
}
