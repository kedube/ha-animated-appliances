import { svg, type SVGTemplateResult } from 'lit';
import { CONSOLE, type Kind } from './model';
import { clock, known, type LaundryState } from './state';

/**
 * The display in the console's right half: black glass printed with the
 * option pads' names (white, a few in GE's blue) and, behind it, the lights:
 * a 7-segment clock (H:MM, the hour blank under an hour), the status words
 * (the washer's Fill, Wash, Rinse, Spin; the dryer's Sense, Drying, Damp,
 * Cool), the Wi-Fi mark, the lock and warning words, the option settings
 * (one lit in each column) and a light bar under each option pad that's on.
 * Unlit, a light shows as a faint gray behind the glass, as on the real one.
 *
 * Laid out in millimetres from the display's middle (x right, y down along
 * the face), measured on GE's close-up pictures of each console (the glass
 * 189 × 86 mm; positions to about half a millimetre). What it shows when
 * follows GE's owner's manuals: the time left counting down, the delay's,
 * "AP" when armed for a remote start, "End" at the end (the washer's scrolls
 * across), the dryer's "PAUSE" and its 00 through Wrinkle Care, the Door lock
 * blinking while it unlocks, Venting blinking when UltraFresh Vent can run,
 * Check Filter for 15 seconds after a dryer cycle, Check Vent while its vent's
 * blocked, Tank Low when the SmartDispense tank's low.
 */

export interface DisplayOptions {
  /** Washer: the Soil, Temp and Spin settings, the rinse option and the option pads' states. */
  soil?: string;
  washTemp?: string;
  spin?: string;
  rinse?: string;
  timeSaver?: boolean;
  powerSteam?: boolean;
  preWash?: boolean;
  tumbleCare?: boolean;
  /** SmartDispense in use (the washer has its tank), its tank low, the loads it has left. */
  dispense?: boolean;
  tankLow?: boolean;
  loadsLeft?: number;
  /** Dryer: the dryness level and temperature, ecoDry, Wrinkle Care, the vent blocked. */
  dryness?: string;
  dryTemp?: string;
  ecoDry?: boolean;
  wrinkleCare?: boolean;
  ventBlocked?: boolean;
  /** Wi-Fi: connected (Home Assistant hears from it), commissioning. */
  online?: boolean;
}

export interface DisplayView {
  kind: Kind;
  awake: boolean;
  /** What the clock shows: one frame, or several in turn (`step` s each). */
  frames: Array<{ cells: [string, string, string]; colon: boolean }>;
  step: number;
  blinkDigits: boolean;
  /** The frame to show when nothing moves (animations off). */
  key: number;
  /** A light lit with the second of two frames (Loads Left, with the loads left). */
  alt?: string;
  /** Lights on (ids below), blinking, and the option pads' bars on. */
  lit: string[];
  blink: string[];
  bars: string[];
  /** The row lit in each option column. */
  rows: Record<string, number | undefined>;
}

const lc = (s: string | undefined) => (s ?? '').trim().toLowerCase();

/** The option columns, top to bottom, and the integration's values for each row. */
const COLUMNS: Record<Kind, Array<{ id: string; x: number; rows: string[]; values: string[][] }>> = {
  washer: [
    { id: 'soil', x: -36, rows: ['Extra Heavy', 'Heavy', 'Normal', 'Light', 'Extra Light'], values: [['extra heavy'], ['heavy'], ['normal'], ['light'], ['extra light']] },
    { id: 'temp', x: -1, rows: ['Extra Hot', 'Hot', 'Warm', 'Cold', 'Tap Cold'], values: [['extra hot'], ['hot'], ['warm'], ['cold', 'cool', 'colors'], ['tap cold']] },
    { id: 'spin', x: 35, rows: ['Max', 'High', 'Medium', 'Low', 'No Spin'], values: [['max', 'extra high'], ['high'], ['medium'], ['low'], ['no spin']] },
  ],
  dryer: [
    { id: 'level', x: -36, rows: ['', 'More Dry', 'Dry', 'Less Dry', 'Damp'], values: [[], ['more dry', 'extra dry'], ['dry'], ['less dry'], ['damp']] },
    { id: 'temp', x: -1.4, rows: ['High', 'Medium', 'Low', 'Extra Low', 'No Heat'], values: [['high'], ['medium'], ['low'], ['extra low'], ['no heat']] },
    { id: 'time', x: 35, rows: ['90 min', '60 min', '40 min', '20 min', '10 min'], values: [[], [], [], [], []] },
  ],
};
const ROW_Y: Record<Kind, number[]> = { washer: [-2.85, 3.06, 8.56, 14.27, 19.97], dryer: [-3.15, 2.82, 8.8, 14.77, 20.75] };

function rowOf(kind: Kind, col: string, value: string | undefined): number | undefined {
  const v = lc(value);
  if (!known(v)) return undefined;
  const c = COLUMNS[kind].find((x) => x.id === col);
  const i = c?.values.findIndex((vs) => vs.includes(v)) ?? -1;
  return i >= 0 ? i : undefined;
}

/** A message scrolled across the three digits, right to left, a frame per step. */
export function scroll(text: string, hold = 0): Array<{ cells: [string, string, string]; colon: boolean }> {
  const padded = `   ${text}   `;
  const out: Array<{ cells: [string, string, string]; colon: boolean }> = [];
  for (let i = 0; i + 3 <= padded.length; i++) {
    const cells = [padded[i], padded[i + 1], padded[i + 2]].map((c) => c.trim()) as [string, string, string];
    out.push({ cells, colon: false });
    // hold the whole word a while
    if (i === 3 && hold) for (let k = 0; k < hold; k++) out.push({ cells, colon: false });
  }
  return out;
}

function time(s: number | undefined): { cells: [string, string, string]; colon: boolean } {
  if (s === undefined) return { cells: ['', '', ''], colon: false };
  const c = clock(s);
  return { cells: [c.h, c.mm[0], c.mm[1]], colon: true };
}

/** What the display shows, from what the machine's doing and its options. */
export function displayView(s: LaundryState, o: DisplayOptions, now: number): DisplayView {
  const kind = s.kind;
  const washer = kind === 'washer';
  const v: DisplayView = { kind, awake: false, frames: [{ cells: ['', '', ''], colon: false }], step: 1, blinkDigits: false, key: 0, lit: [], blink: [], bars: [], rows: {} };
  if (s.phase === 'none' || s.phase === 'off') return v;
  v.awake = true;
  const lit = (id: string, on = true) => on && v.lit.push(id);
  // Wi-Fi: lit while connected, blinking while it pairs (commissioning) or has lost its connection
  if (o.online === false || s.phase === 'service') v.blink.push('wifi');
  else lit('wifi');
  // the option settings
  if (washer) {
    v.rows.soil = rowOf(kind, 'soil', o.soil);
    v.rows.temp = rowOf(kind, 'temp', o.washTemp);
    v.rows.spin = rowOf(kind, 'spin', o.spin);
    lit('auto', !!o.dispense);
    lit('dispense_bar', !!o.dispense);
    lit('tank_low', !!o.tankLow);
    const r = lc(o.rinse);
    if (known(r) && r !== 'normal') v.bars.push('rinse');
    if (o.dispense) v.bars.push('dispense');
    if (o.powerSteam) v.bars.push('steam');
    if (o.timeSaver) v.bars.push('timesaver');
    if (o.preWash) v.bars.push('prewash');
    if (o.tumbleCare) v.bars.push('tumblecare');
    lit('door', s.locked);
  } else {
    v.rows.level = rowOf(kind, 'level', o.dryness);
    v.rows.temp = rowOf(kind, 'temp', o.dryTemp);
    if (/timed/.test(lc(s.cycle)) && s.remaining !== undefined) {
      const m = s.remaining / 60;
      const times = [90, 60, 40, 20, 10];
      let best = 0;
      times.forEach((t, i) => {
        if (t >= m - 0.5) best = i;
      });
      v.rows.time = best;
    }
    if (o.ecoDry) v.bars.push('ecodry');
    if (o.wrinkleCare) v.bars.push('wrinkle');
    if (/air fluff/.test(lc(s.cycle))) v.bars.push('fluff');
    lit('check_vent', !!o.ventBlocked);
    lit('steam', s.steamCycle && (s.phase === 'running' || s.phase === 'paused' || s.phase === 'delay'));
  }
  switch (s.phase) {
    case 'standby': {
      const t = time(s.remaining);
      v.frames = [t];
      // the loads the SmartDispense tank has left, in turn with the time
      if (washer && o.loadsLeft !== undefined && o.loadsLeft >= 0) {
        const n = String(Math.min(999, Math.round(o.loadsLeft))).padStart(3, ' ');
        v.frames = [t, { cells: [n[0].trim(), n[1].trim(), n[2].trim()], colon: false }];
        v.step = 3;
        v.alt = 'loads_left';
      }
      break;
    }
    case 'delay':
      v.bars.push('delay');
      v.frames = [s.remote ? { cells: ['', 'A', 'P'], colon: false } : time(s.delay)];
      break;
    case 'running':
      v.frames = [s.activity === 'care' ? time(0) : time(s.remaining)];
      if (s.step) lit(s.step);
      if (washer && s.activity === 'vent') {
        lit('venting');
        v.bars.push('vent');
      }
      break;
    case 'paused':
      if (washer) {
        v.frames = [time(s.remaining)];
        v.blinkDigits = true;
        // the Door light blinks while it unlocks
        if (s.locked) {
          v.lit = v.lit.filter((x) => x !== 'door');
          v.blink.push('door');
        }
      } else {
        v.frames = scroll('PAUSE');
        v.step = 0.4;
        v.key = 3;
      }
      if (s.step) lit(s.step);
      break;
    case 'finished': {
      const since = s.finishedAt !== undefined ? now - s.finishedAt : Infinity;
      if (washer) {
        v.frames = scroll('End', 5);
        v.step = 0.35;
        v.key = 3;
        // UltraFresh Vent can run now (once the door's been shut on an empty drum)
        if (!s.open) v.blink.push('venting');
      } else {
        v.frames = [time(0)];
        if (since < 15000) lit('check_filter');
      }
      break;
    }
    case 'service':
      v.frames = [{ cells: ['-', '-', '-'], colon: false }];
      v.blinkDigits = true;
      break;
  }
  return v;
}

// ---- drawing -----------------------------------------------------------------------------------------

/** 7-segment glyphs (segments a–g: top, upper right, lower right, bottom, lower left, upper left, middle). */
const GLYPH: Record<string, string> = {
  '0': 'abcdef',
  '1': 'bc',
  '2': 'abdeg',
  '3': 'abcdg',
  '4': 'bcfg',
  '5': 'acdfg',
  '6': 'acdefg',
  '7': 'abc',
  '8': 'abcdefg',
  '9': 'abcdfg',
  A: 'abcefg',
  P: 'abefg',
  U: 'bcdef',
  S: 'acdfg',
  E: 'adefg',
  n: 'ceg',
  d: 'bcdeg',
  h: 'cefg',
  r: 'eg',
  o: 'cdeg',
  C: 'adef',
  L: 'def',
  b: 'cdefg',
  t: 'defg',
  y: 'bcdfg',
  H: 'bcefg',
  F: 'aefg',
  '-': 'g',
};

interface DigitSpec {
  x: number[];
  colonX: number;
  y: number;
  w: number;
  h: number;
}
const DIGITS: Record<Kind, DigitSpec> = {
  washer: { x: [-16.2, -1.0, 11.8], colonX: -8.3, y: -29.1, w: 10.8, h: 15.9 },
  dryer: { x: [-17.0, 0.5, 13.2], colonX: -8.7, y: -30.7, w: 10.4, h: 15.3 },
};

/** The seven segments of a digit w × h about (0, 0), as polygons (hexagonal ends, a hair apart). */
function segments(w: number, h: number): Record<string, string> {
  const t = w * 0.2;
  const g = 0.35;
  const x0 = -w / 2;
  const x1 = w / 2;
  const y0 = -h / 2;
  const y1 = h / 2;
  const ht = t / 2;
  const horiz = (y: number) =>
    `${x0 + ht + g},${y} ${x0 + t + g},${y - ht} ${x1 - t - g},${y - ht} ${x1 - ht - g},${y} ${x1 - t - g},${y + ht} ${x0 + t + g},${y + ht}`;
  const vert = (x: number, ya: number, yb: number) =>
    `${x},${ya + ht + g} ${x + ht},${ya + t + g} ${x + ht},${yb - t - g} ${x},${yb - ht - g} ${x - ht},${yb - t - g} ${x - ht},${ya + t + g}`;
  const xl = x0 + ht;
  const xr = x1 - ht;
  const ya = y0 + ht;
  const yd = y1 - ht;
  return {
    a: horiz(ya),
    b: vert(xr, ya, 0),
    c: vert(xr, 0, yd),
    d: horiz(yd),
    e: vert(xl, 0, yd),
    f: vert(xl, ya, 0),
    g: horiz(0),
  };
}

const f1 = (n: number) => (Math.round(n * 100) / 100).toString();

/** The colours: the glass, unlit lights behind it, lit ones, the print, GE's blue. */
export const INK = { glass: '#0d0e10', off: '#26282c', on: '#f3f6f9', print: '#e9ebee', blue: '#4b92d9', bar: '#2c2f33' };

interface Label {
  t: string;
  x: number;
  y: number;
  s: number;
  /** Bold, GE's blue, anchored at its start. */
  b?: boolean;
  blue?: boolean;
  start?: boolean;
  /** A light (lit by id), not print. */
  id?: string;
}

/** The print on the glass, and the lights' words, for each display. */
const PRINT: Record<Kind, Label[]> = {
  washer: [
    { t: 'SMART', x: -72.9, y: -35.1, s: 4.6, b: true, blue: true },
    { t: 'DISPENSE', x: -72.9, y: -29.8, s: 4.2, blue: true },
    { t: 'WiFi *', x: -72.5, y: -13.0, s: 3.0 },
    { t: 'Delay Wash', x: -71.6, y: -2.2, s: 4.4 },
    { t: 'Remote Start', x: -72.6, y: 3.3, s: 3.1 },
    { t: 'Time Saver', x: -72.7, y: 16.9, s: 4.4 },
    { t: 'Sound', x: -72.5, y: 32.2, s: 4.4 },
    { t: 'ULTRAFRESH', x: 71.5, y: -34.4, s: 4.4, b: true, blue: true },
    { t: 'VENT', x: 71.7, y: -29.1, s: 4.2, blue: true },
    { t: 'Tumble', x: 72.1, y: -18.3, s: 4.4 },
    { t: 'Care', x: 72.1, y: -13.2, s: 4.4 },
    { t: 'PreWash', x: 72.5, y: -0.2, s: 4.4 },
    { t: 'Extra Rinse', x: 73.1, y: 16.3, s: 4.4 },
    { t: 'Light', x: 73.5, y: 31.0, s: 4.4 },
    { t: 'Control Lock *', x: 74.6, y: 35.9, s: 3.0 },
    { t: 'Soil', x: -36.2, y: 32.2, s: 4.5 },
    { t: 'Temp', x: -0.5, y: 32.2, s: 4.5 },
    { t: 'Spin', x: 35.8, y: 32.2, s: 4.5 },
    { t: '* Hold 3 Seconds', x: -0.3, y: 41.2, s: 3.0 },
    // lights
    { t: 'Auto', x: -50.9, y: -35.9, s: 3.2, start: true, id: 'auto' },
    { t: 'More', x: -50.9, y: -31.6, s: 3.2, start: true, id: 'more' },
    { t: 'Less', x: -50.9, y: -27.1, s: 3.2, start: true, id: 'less' },
    { t: 'Tank', x: -30.5, y: -35.9, s: 3.2, id: 'tank_low' },
    { t: 'Low', x: -30.5, y: -31.6, s: 3.2, id: 'tank_low' },
    { t: 'Loads', x: -30.5, y: -27.1, s: 3.2, id: 'loads_left' },
    { t: 'Left', x: -30.5, y: -22.8, s: 3.2, id: 'loads_left' },
    { t: 'Venting', x: 26.0, y: -35.3, s: 3.2, start: true, id: 'venting' },
    { t: 'Control', x: 26.0, y: -30.8, s: 3.2, start: true, id: 'control' },
    { t: 'Door', x: 26.0, y: -26.3, s: 3.2, start: true, id: 'door' },
    { t: 'Fill', x: -22.1, y: -15.9, s: 4.0, id: 'fill' },
    { t: 'Wash', x: -9.5, y: -15.9, s: 4.0, id: 'wash' },
    { t: 'Rinse', x: 4.6, y: -15.9, s: 4.0, id: 'rinse' },
    { t: 'Spin', x: 18.0, y: -15.9, s: 4.0, id: 'spin' },
  ],
  dryer: [
    { t: 'Reduce', x: -74.4, y: -36.0, s: 4.0, blue: true },
    { t: 'Static', x: -74.4, y: -30.7, s: 4.0, blue: true },
    { t: 'Damp Alert', x: -74.4, y: -19.1, s: 4.2 },
    { t: 'WiFi *', x: -74.4, y: -13.8, s: 3.0 },
    { t: 'Delay Dry', x: -73.7, y: -2.5, s: 4.2 },
    { t: 'Remote Start', x: -73.7, y: 3.2, s: 3.0 },
    { t: 'Air Fluff', x: -73.4, y: 17.4, s: 4.2 },
    { t: 'Sound', x: -73.4, y: 32.7, s: 4.2 },
    { t: 'Wrinkle Care', x: 73.1, y: -32.4, s: 4.2 },
    { t: 'More Time +', x: 73.1, y: -16.8, s: 4.2 },
    { t: 'Less Time −', x: 73.1, y: -0.2, s: 4.2 },
    { t: 'ecoDry', x: 74.0, y: 16.8, s: 4.2 },
    { t: 'Light', x: 73.1, y: 31.7, s: 4.2 },
    { t: 'Control Lock *', x: 76.3, y: 36.7, s: 3.0 },
    { t: 'Level', x: -36.0, y: 33.0, s: 4.5 },
    { t: 'Temp', x: -0.2, y: 33.0, s: 4.5 },
    { t: 'Time', x: 35.9, y: 33.0, s: 4.5 },
    { t: '* Hold 3 Seconds', x: 0.5, y: 42.0, s: 3.0 },
    // lights
    { t: 'Check', x: -32.2, y: -37.7, s: 3.2, id: 'check_vent' },
    { t: 'Vent', x: -32.2, y: -32.7, s: 3.2, id: 'check_vent' },
    { t: 'Steam', x: -44.6, y: -27.7, s: 3.2, id: 'steam' },
    { t: 'Control', x: 26.8, y: -32.4, s: 3.2, start: true, id: 'control' },
    { t: 'Check Filter', x: 26.8, y: -27.7, s: 3.2, start: true, id: 'check_filter' },
    { t: 'Sense', x: -20.1, y: -16.1, s: 4.0, id: 'sense' },
    { t: 'Drying', x: -7.1, y: -16.1, s: 4.0, id: 'drying' },
    { t: 'Damp', x: 6.8, y: -16.1, s: 4.0, id: 'damp' },
    { t: 'Cool', x: 18.6, y: -16.1, s: 4.0, id: 'cool' },
  ],
};

/** The option pads' light bars (under each pad's name): id, column x, y. */
const BARS: Record<Kind, Array<[string, number, number]>> = {
  washer: [
    ['dispense', -72.9, -25.9],
    ['steam', -72.9, -9.0],
    ['delay', -72.9, 9.0],
    ['timesaver', -72.9, 26.1],
    ['vent', 72.6, -25.3],
    ['tumblecare', 72.6, -8.4],
    ['prewash', 72.6, 7.3],
    ['rinse', 72.6, 24.7],
  ],
  dryer: [
    ['static', -74.0, -25.4],
    ['damp', -74.0, -8.8],
    ['delay', -74.0, 9.1],
    ['fluff', -74.0, 25.1],
    ['wrinkle', 73.3, -25.1],
    ['more', 73.3, -8.8],
    ['less', 73.3, 7.8],
    ['ecodry', 73.3, 25.1],
  ],
};

/** The lock after Control and Door, and the Wi-Fi mark (each about its middle, in mm). */
const LOCK = 'M-1 -0.2V-1.1A1 1 0 0 1 1 -1.1V-0.2M-1.45 -0.2H1.45V1.6H-1.45Z';
const WIFI = 'M-3 -0.8A4.3 4.3 0 0 1 3 -0.8M-1.9 0.4A2.7 2.7 0 0 1 1.9 0.4M-0.85 1.5A1.2 1.2 0 0 1 0.85 1.5';

const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif";

/**
 * The display drawn flat about its middle, in mm (x right, y down along its
 * face). `glass` draws the glass and its bezel too (for a picture of the
 * display on its own; on the machine they're the 3D model's). `id` makes the
 * glow filter's id unique.
 */
export function displaySvg(v: DisplayView, id: (n: string) => string, opts: { glass?: boolean; fine?: boolean } = {}): SVGTemplateResult {
  const kind = v.kind;
  const D = CONSOLE.display;
  const lit = new Set(v.lit);
  const blink = new Set(v.blink);
  const bars = new Set(v.bars);
  const fine = opts.fine !== false;
  const glow = fine ? `url(#${id('glow')})` : '';
  const color = (lid: string | undefined) => (!lid ? INK.print : lit.has(lid) || blink.has(lid) ? INK.on : INK.off);
  const cls = (lid: string | undefined) => (lid && blink.has(lid) ? 'ge-blink' : '');
  const text = (l: Label) =>
    svg`<text x=${l.x} y=${f1(l.y + l.s * 0.36)} font-size=${l.s} text-anchor=${l.start ? 'start' : 'middle'} font-weight=${l.b ? 700 : 500}
      fill=${l.blue ? INK.blue : color(l.id)} class=${cls(l.id)} filter=${l.id && (lit.has(l.id) || blink.has(l.id)) ? glow : ''}>${l.t}</text>`;
  const labels = PRINT[kind].filter((l) => fine || l.id);
  // the lock marks after Control and Door, the Wi-Fi mark, the washer's SmartDispense level bar
  const marks: SVGTemplateResult[] = [];
  const mark = (d: string, x: number, y: number, lid: string, k = 1, stroke = false) =>
    svg`<path d=${d} transform=${`translate(${x} ${y}) scale(${k})`} class=${cls(lid)} filter=${lit.has(lid) || blink.has(lid) ? glow : ''}
      fill=${stroke ? 'none' : color(lid)} stroke=${stroke ? color(lid) : 'none'} stroke-width=${stroke ? 0.75 : 0} stroke-linecap="round" />`;
  if (kind === 'washer') {
    marks.push(mark(LOCK, 42.7, -31.4, 'control', 1));
    marks.push(mark(LOCK, 42.7, -26.9, 'door', 1));
    marks.push(mark(WIFI, -46.0, -16.0, 'wifi', 1, true));
    marks.push(svg`<rect x="-55.6" y="-37.1" width="1.2" height="10.4" rx="0.4" fill=${color('dispense_bar')} filter=${lit.has('dispense_bar') ? glow : ''} />`);
    marks.push(svg`<rect x="58.3" y="-37.1" width="0.9" height="10.4" fill=${INK.bar} />`);
  } else {
    marks.push(mark(LOCK, 47.8, -33.0, 'control', 1));
    marks.push(mark(WIFI, -46.5, -17.0, 'wifi', 1, true));
  }
  // the pads' light bars, and the dividers between the option columns' names
  const barW = 17;
  const padBars = BARS[kind].map(
    ([bid, x, y]) =>
      svg`<rect x=${f1(x - barW / 2)} y=${f1(y - 0.45)} width=${barW} height="0.9" rx="0.45" fill=${bars.has(bid) ? INK.on : INK.bar}
        filter=${bars.has(bid) ? glow : ''} />`,
  );
  const divX = kind === 'washer' ? [-18.7, 18.3] : [-18.2, 19.2];
  const divY = kind === 'washer' ? [27.7, 38.5] : [28.4, 39.0];
  const dividers = fine ? divX.map((x) => svg`<rect x=${x - 0.3} y=${divY[0]} width="0.6" height=${divY[1] - divY[0]} fill=${INK.bar} />`) : [];
  // the option columns
  const cols = COLUMNS[kind].map((c) =>
    c.rows.map((name, i) => {
      if (!name) return svg``;
      const on = v.rows[c.id] === i;
      if (!fine && !on) return svg``;
      return svg`<text x=${c.x} y=${f1(ROW_Y[kind][i] + (on ? 4.6 : 4.2) * 0.36)} font-size=${on ? 4.6 : 4.2} text-anchor="middle" font-weight="500"
        fill=${on ? INK.on : INK.off} filter=${on ? glow : ''}>${name}</text>`;
    }),
  );
  // the clock
  const S = DIGITS[kind];
  const seg = segments(S.w, S.h);
  const ghost = fine
    ? svg`${S.x.map((x) => svg`<g transform=${`translate(${x} ${S.y})`}>${Object.values(seg).map((p) => svg`<polygon points=${p} fill=${INK.off} />`)}</g>`)}
      ${[-1, 1].map((k) => svg`<rect x=${S.colonX - 0.9} y=${f1(S.y + k * 3.3 - 0.9)} width="1.8" height="1.8" fill=${INK.off} />`)}`
    : svg``;
  const frame = (f: { cells: [string, string, string]; colon: boolean }) =>
    svg`${f.cells.map((ch, i) => {
      const on = GLYPH[ch] ?? '';
      return svg`<g transform=${`translate(${S.x[i]} ${S.y})`}>${[...on].map((s) => svg`<polygon points=${seg[s]} fill=${INK.on} />`)}</g>`;
    })}${f.colon ? [-1, 1].map((k) => svg`<rect x=${S.colonX - 0.9} y=${f1(S.y + k * 3.3 - 0.9)} width="1.8" height="1.8" fill=${INK.on} />`) : svg``}`;
  const n = v.frames.length;
  const digits =
    n <= 1
      ? svg`<g class=${v.blinkDigits ? 'ge-blink' : ''} filter=${glow}>${frame(v.frames[0])}</g>`
      : svg`<g filter=${glow}>${v.frames.map(
          (f, i) =>
            svg`<g class=${`ge-f${Math.min(n, 24)}${i === v.key ? ' ge-key' : ''}`} style=${`animation-duration:${f1(n * v.step)}s;animation-delay:${f1(-(n - i) * v.step)}s`}>${frame(f)}</g>`,
        )}</g>`;
  // while the clock shows the loads left, Loads Left lights with it
  const alt = v.alt;
  const loadsAlt =
    alt && n === 2
      ? svg`<g class="ge-f2" style=${`animation-duration:${f1(2 * v.step)}s;animation-delay:${f1(-v.step)}s`} filter=${glow}>
          ${PRINT[kind]
            .filter((l) => l.id === alt)
            .map((l) => svg`<text x=${l.x} y=${f1(l.y + l.s * 0.36)} font-size=${l.s} text-anchor=${l.start ? 'start' : 'middle'} font-weight="500" fill=${INK.on}>${l.t}</text>`)}
        </g>`
      : svg``;
  const glassEl = opts.glass
    ? svg`<rect x=${-D.w / 2 - 3} y=${-D.h / 2 - 3} width=${D.w + 6} height=${D.h + 6} rx=${D.r + 3} fill="url(#${id('bezel')})" />
      <rect x=${-D.w / 2} y=${-D.h / 2} width=${D.w} height=${D.h} rx=${D.r} fill="url(#${id('glass')})" />
      <path d=${`M${-D.w / 2 + 4} ${-D.h / 2 + 1}H${D.w / 2 - 4}Q${D.w / 2 - 30} ${-D.h / 2 + 18} ${-D.w / 2 + 10} ${-D.h / 2 + 22}Z`} fill="#fff" opacity="0.05" />`
    : svg``;
  return svg`<g font-family=${FONT}>
    ${fine
      ? svg`<defs>
          <filter id=${id('glow')} x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="0.35" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          ${opts.glass
            ? svg`<linearGradient id=${id('glass')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17191c" /><stop offset="1" stop-color=${INK.glass} /></linearGradient>
              <linearGradient id=${id('bezel')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9ccd0" /><stop offset="0.5" stop-color="#8e9298" /><stop offset="1" stop-color="#b9bcc0" /></linearGradient>`
            : svg``}
        </defs>`
      : svg``}
    ${glassEl}
    ${ghost}
    ${dividers}
    ${padBars}
    ${labels.map(text)}
    ${marks}
    ${cols}
    ${digits}
    ${loadsAlt}
  </g>`;
}

/** The display's blinking and the frames of its messages (n frames, each shown for 1/n of the cycle). */
export const displayStyles = `
  .ge-blink { animation: ge-blink 1s steps(1, end) infinite; }
  @keyframes ge-blink { 50% { opacity: 0.1; } }
  ${Array.from({ length: 23 }, (_, k) => k + 2)
    .map((n) => {
      const p = (100 / n).toFixed(3);
      return `.ge-f${n} { opacity: 0; animation-name: ge-f${n}; animation-timing-function: steps(1, end); animation-iteration-count: infinite; }
  @keyframes ge-f${n} { 0% { opacity: 1; } ${p}% { opacity: 0; } 100% { opacity: 0; } }`;
    })
    .join('\n  ')}
  /* animations off: the message's key frame, still */
  .stage.still .ge-key { opacity: 1 !important; }
  @media (prefers-reduced-motion: reduce) {
    .ge-key { opacity: 1 !important; }
  }
`;
