/**
 * The Body+ display: a 128 × 64 dot-matrix LCD, 61 × 41 mm (User Guide v4.1,
 * p.52), so every dot is 0.477 mm wide and 0.641 mm tall. Withings draws its
 * screens for those tall dots: a sun that is 18 dots wide and 14 tall is round
 * on the glass. Everything here works in whole dots on that grid.
 *
 * Fonts and layouts are measured from Withings' own screen art (2021 Quick
 * Installation Guide p.7, the product-sheet and Best Buy top-down renders, the
 * support-article screens) and checked against the lit LCD in Tom's Guide's
 * top-down photo (big digits ≈ 24 dots tall, right-aligned near dot 110):
 *  - BIG digits (weight, body composition, steps): 18 × 24 dots, 5-dot-wide
 *    verticals and 4-dot bars, the middle bar above centre (rows 9–12), a
 *    flagged "1", a "4" whose right stroke starts below the top bar, a "7" with
 *    a short tick at its left end, 4 dots between characters.
 *  - MEDIUM digits (trend change, temperatures): 12 × 16, 3-dot verticals and
 *    bars, 3 dots apart, a squared "°".
 *  - SMALL text (name, unit, labels): proportional, 2-dot verticals and 1-dot
 *    bars, x-height 7, ascenders 10, descenders 3, 2 dots apart.
 * The pictograms are drawn here in the style of Withings' six weather icons
 * (support article 219025037), not copied from them.
 */

export const COLS = 128;
export const ROWS = 64;
/** Dot pitch in millimetres. */
export const DOT_W = 61 / COLS;
export const DOT_H = 41 / ROWS;

export class Bits {
  readonly d: Uint8Array;
  constructor(
    readonly w: number,
    readonly h: number,
  ) {
    this.d = new Uint8Array(w * h);
  }
  get(x: number, y: number): number {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0;
  }
  set(x: number, y: number, v = 1): void {
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = v;
  }
  rect(x: number, y: number, w: number, h: number, v = 1): void {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, v);
  }
  blit(b: Bits, x: number, y: number): void {
    for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) if (b.d[j * b.w + i]) this.set(x + i, y + j);
  }
  clear(): void {
    this.d.fill(0);
  }
}

export class Frame extends Bits {
  constructor() {
    super(COLS, ROWS);
  }
}

function fromRows(rows: string[]): Bits {
  const w = Math.max(...rows.map((r) => r.length));
  const b = new Bits(w, rows.length);
  rows.forEach((r, y) => {
    for (let x = 0; x < r.length; x++) if (r[x] === '#') b.set(x, y);
  });
  return b;
}

// ---- Segment-built digit fonts ---------------------------------------------------

interface SegFont {
  w: number;
  h: number;
  /** Vertical stroke width and bar height, in dots. */
  v: number;
  b: number;
  /** Top row of the middle bar. */
  mid: number;
  gap: number;
  /** Width of the "1"'s flag. */
  flag: number;
}

const BIG_F: SegFont = { w: 18, h: 24, v: 5, b: 4, mid: 9, gap: 4, flag: 4 };
const MED_F: SegFont = { w: 12, h: 16, v: 3, b: 3, mid: 6, gap: 3, flag: 2 };

type R = [number, number, number, number];

function segGlyph(f: SegFont, ch: string): Bits | undefined {
  const { w, h, v, b, mid } = f;
  const A: R = [0, 0, w, b];
  const G: R = [0, mid, w, b];
  const D: R = [0, h - b, w, b];
  const L: R = [0, 0, v, h];
  const Rt: R = [w - v, 0, v, h];
  const UL: R = [0, 0, v, mid + b];
  const UR: R = [w - v, 0, v, mid + b];
  const LL: R = [0, mid, v, h - mid];
  const LR: R = [w - v, mid, v, h - mid];
  let width = w;
  let rects: R[];
  switch (ch) {
    case '0': rects = [A, D, L, Rt]; break;
    case '1':
      width = f.flag + v;
      rects = [[f.flag, 0, v, h], [0, 0, f.flag, b]];
      break;
    case '2': rects = [A, UR, G, LL, D]; break;
    case '3': rects = [A, Rt, [v, mid, w - v, b], D]; break;
    case '4': rects = [UL, G, [w - v, b, v, h - b]]; break;
    case '5': rects = [A, UL, G, LR, D]; break;
    case '6': rects = [A, L, G, LR, D]; break;
    case '7': rects = [A, Rt, [0, 0, v, mid]]; break;
    case '8': rects = [A, G, D, L, Rt]; break;
    case '9': rects = [A, UL, Rt, G, D]; break;
    case '.':
      width = v;
      rects = [[0, h - b, v, b]];
      break;
    case ':':
      width = v - 1;
      rects = [[0, mid - b - 1, v - 1, b], [0, h - b * 2 - 1, v - 1, b]];
      break;
    case '-':
      width = Math.round(w * 0.72);
      rects = [[0, mid, width, b]];
      break;
    case '+': {
      width = Math.round(w * 0.72);
      const vx = Math.round((width - v) / 2);
      rects = [[0, mid, width, b], [vx, mid - b, v, b * 3]];
      break;
    }
    case ' ':
      // A blank digit: pads "0: 0.0" the way the scale prints stones and pounds.
      rects = [];
      break;
    case '°':
      return fromRows(['.#######.', '#########', '#########', '###...###', '###...###', '#########', '#########', '.#######.']);
    default:
      return undefined;
  }
  const g = new Bits(width, h);
  for (const [x, y, rw, rh] of rects) g.rect(x, y, rw, rh);
  return g;
}

// ---- Small proportional text font -------------------------------------------------

/*
 * Rows 0–9 sit on the baseline (ascenders from row 0, x-height from row 3);
 * rows 10–12 are descenders. '#' is a lit dot. Repeated rows use "*n".
 */
const SMALL_SRC: Record<string, string> = {
  a: '3:.#####.|.....##*2|.######|##...##*2|.######',
  b: '0:##.....*3|######.|##...##*5|######.',
  c: '3:.#####|##....*5|.#####',
  d: '0:.....##*3|.######|##...##*5|.######',
  e: '3:.#####.|##...##*2|#######|##.....*2|.######',
  f: '0:..####|.##...*2|#####.|.##...*6',
  g: '3:.######|##...##*5|.######|.....##*2|.#####.',
  h: '0:##.....*3|######.|##...##*6',
  i: '1:##|..|##*7',
  j: '1:..##|....|..##*9|###.',
  k: '0:##.....*3|##...##|##..##.|##.##..|####...|##.##..|##..##.|##...##',
  l: '0:##*10',
  m: '3:#########.|##..##..##*6',
  n: '3:######.|##...##*6',
  o: '3:.#####.|##...##*5|.#####.',
  p: '3:######.|##...##*5|######.|##.....*3',
  q: '3:.######|##...##*5|.######|.....##*3',
  r: '3:######|##..##|##....*5',
  s: '3:.######|##.....*2|.#####.|.....##*2|######.',
  t: '0:.##...*3|#####.|.##...*5|..####',
  u: '3:##...##*6|.######',
  v: '3:##...##*4|.##.##.*2|..###..',
  w: '3:##......##*2|##..##..##*4|.########.',
  x: '3:##...##*2|.##.##.|..###..|.##.##.|##...##*2',
  y: '3:##...##*6|.######|.....##*2|.#####.',
  z: '3:#######|.....##|....##.|..###..|.##....|##.....|#######',
  A: '0:.#####.|##...##*3|#######|##...##*5',
  B: '0:######.|##...##*3|######.|##...##*4|######.',
  C: '0:.######|##.....*8|.######',
  D: '0:######.|##...##*8|######.',
  E: '0:#######|##.....*3|######.|##.....*4|#######',
  F: '0:#######|##.....*3|######.|##.....*5',
  G: '0:.######|##.....*3|##..###|##...##*4|.######',
  H: '0:##...##*4|#######|##...##*5',
  I: '0:######|..##..*8|######',
  J: '0:.....##*8|##...##|.#####.',
  K: '0:##...##|##..##.|##.##..|####...|###....|####...|##.##..|##..##.|##...##*2',
  L: '0:##.....*9|#######',
  M: '0:###....###|####..####|##.####.##|##..##..##|##......##*6',
  N: '0:##....##|###...##|####..##|##.##.##|##..####|##...###|##....##*4',
  O: '0:.#####.|##...##*8|.#####.',
  P: '0:######.|##...##*3|######.|##.....*5',
  Q: '0:.#####.|##...##*6|##.#.##|##..##.|.###.##',
  R: '0:######.|##...##*3|######.|##.##..|##..##.|##...##*3',
  S: '0:.######|##.....*3|.#####.|.....##*4|######.',
  T: '0:########|...##...*9',
  U: '0:##...##*9|.#####.',
  V: '0:##...##*6|.##.##.*2|..###..*2',
  W: '0:##......##*4|##..##..##*4|##.####.##|.###..###.',
  X: '0:##...##*2|.##.##.*2|..###..*2|.##.##.*2|##...##*2',
  Y: '0:##....##*2|.##..##.*2|..####..|...##...*5',
  Z: '0:#######|.....##|....##.*2|...##..|..##...|.##....*2|##.....|#######',
  '(': '0:.##|##.*10|.##',
  ')': '0:##.|.##*10|##.',
  '%': '0:###....##|#.#...##.|###...##.|.....##..|....##...|...##....|..##.....|.##...###|.##...#.#|##....###',
  '.': '8:##*2',
  ':': '3:##*2|..*3|##*2',
  '-': '6:#####',
  '+': '4:..##..*2|######|..##..*2',
  '/': '0:....##*2|...##.*2|..##..*2|.##...*2|##....*2',
  ' ': '0:....',
};

const SMALL_H = 13;
const smallCache = new Map<string, Bits | undefined>();

function smallGlyph(ch: string): Bits | undefined {
  if (smallCache.has(ch)) return smallCache.get(ch);
  const src = SMALL_SRC[ch];
  let g: Bits | undefined;
  if (src) {
    const [top, body] = src.split(':');
    const rows: string[] = [];
    for (const part of body.split('|')) {
      const [r, n] = part.split('*');
      for (let i = 0; i < Number(n ?? 1); i++) rows.push(r);
    }
    const w = rows[0].length;
    g = new Bits(w, SMALL_H);
    rows.forEach((r, j) => {
      for (let x = 0; x < r.length; x++) if (r[x] === '#') g!.set(x, Number(top) + j);
    });
  }
  smallCache.set(ch, g);
  return g;
}

export type FontId = 'big' | 'med' | 'small';

const segCache = new Map<string, Bits | undefined>();
function glyph(font: FontId, ch: string): Bits | undefined {
  if (font === 'small') return smallGlyph(ch) ?? smallGlyph(ch.toLowerCase());
  const key = `${font}${ch}`;
  if (!segCache.has(key)) segCache.set(key, segGlyph(font === 'big' ? BIG_F : MED_F, ch));
  return segCache.get(key);
}

function gapOf(font: FontId): number {
  return font === 'big' ? BIG_F.gap : font === 'med' ? MED_F.gap : 2;
}

export function fontHeight(font: FontId): number {
  return font === 'big' ? BIG_F.h : font === 'med' ? MED_F.h : SMALL_H;
}

export function measure(font: FontId, text: string): number {
  let w = 0;
  let n = 0;
  for (const ch of text) {
    const g = glyph(font, ch);
    if (!g) continue;
    w += g.w;
    n++;
  }
  return n ? w + gapOf(font) * (n - 1) : 0;
}

/** Draw text with its top-left at (x, y). Returns the x after the last glyph. */
export function text(f: Bits, font: FontId, s: string, x: number, y: number): number {
  const gap = gapOf(font);
  let cx = x;
  for (const ch of s) {
    const g = glyph(font, ch);
    if (!g) continue;
    f.blit(g, cx, y);
    cx += g.w + gap;
  }
  return cx - gap;
}

export function textAt(f: Bits, font: FontId, s: string, x: number, y: number, align: 'left' | 'center' | 'right'): void {
  const w = measure(font, s);
  const x0 = align === 'left' ? x : align === 'center' ? Math.round(x - w / 2) : x - w;
  text(f, font, s, x0, y);
}

// ---- Pictograms ---------------------------------------------------------------------

/** Rasterise a shape given in millimetres (origin at the cell centre) onto tall dots. */
function raster(w: number, h: number, inside: (x: number, y: number) => boolean, cx = w / 2, cy = h / 2): Bits {
  const b = new Bits(w, h);
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const x = (i + 0.5 - cx) * DOT_W;
      const y = (j + 0.5 - cy) * DOT_H;
      if (inside(x, y)) b.set(i, j);
    }
  }
  return b;
}

/** Distance from (x, y) to the segment a→b. */
function segDist(x: number, y: number, ax: number, ay: number, bx: number, by: number): number {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - ax - t * dx, y - ay - t * dy);
}

function sunShape(r: number, r0: number, r1: number, thick: number) {
  return (x: number, y: number) => {
    const d = Math.hypot(x, y);
    if (d <= r) return true;
    if (d < r0 || d > r1) return false;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      if (segDist(x, y, ca * r0, sa * r0, ca * r1, sa * r1) <= thick / 2) return true;
    }
    return false;
  };
}

/** A cumulus: three overlapping puffs on a flat base (mm, origin at its centre). */
function cloudShape(s = 1) {
  const puffs: Array<[number, number, number]> = [
    [-0.6, -1.9, 5.0],
    [-5.7, 1.1, 3.0],
    [4.5, 0.2, 3.9],
  ];
  return (x: number, y: number, grow = 0) => {
    x /= s;
    y /= s;
    if (y > 4.1 + grow) return false;
    for (const [px, py, r] of puffs) if (Math.hypot(x - px, y - py) <= r + grow) return true;
    return y >= 0.9 - grow && x >= -5.7 && x <= 4.5;
  };
}

export type Pictogram = 'clear' | 'partly' | 'cloudy' | 'rain' | 'thunder' | 'snow';
const ICON_W = 50;
const ICON_H = 40;
const iconCache = new Map<Pictogram, Bits>();

/** One of the six weather pictograms in a 50 × 40-dot cell. */
export function pictogram(kind: Pictogram): Bits {
  const hit = iconCache.get(kind);
  if (hit) return hit;
  const cloud = cloudShape();
  // Cell centre is (25, 20) dots = (11.9, 12.8) mm; shapes are placed in mm from it.
  let b: Bits;
  switch (kind) {
    case 'clear':
      b = raster(ICON_W, ICON_H, sunShape(4.1, 6.1, 8.9, 1.15), 25, 18);
      break;
    case 'partly': {
      const sun = sunShape(3.4, 5.0, 7.3, 1.0);
      b = raster(ICON_W, ICON_H, (x, y) => {
        const cx = x - 2.9;
        const cy = y - 3.6;
        if (cloud(cx, cy)) return true;
        if (cloud(cx, cy, 0.9)) return false; // a dark ring keeps the sun off the cloud
        return sun(x + 4.6, y + 3.5);
      }, 25, 17);
      break;
    }
    case 'cloudy':
      b = raster(ICON_W, ICON_H, (x, y) => cloud(x, y), 25, 20);
      break;
    case 'rain':
    case 'thunder':
    case 'snow': {
      b = raster(ICON_W, ICON_H, (x, y) => cloud(x, y), 25, 13);
      if (kind === 'rain' || kind === 'thunder') {
        // Slanting rain: short dotted streaks falling down and to the left.
        const streaks = kind === 'rain' ? [-7, -2.5, 2, 6.5] : [-8, 6.5];
        for (const sx of streaks) {
          for (let k = 0; k < 5; k++) {
            const y = 22 + k * 3 + (sx > 0 ? 1 : 0);
            const x = 25 + sx / DOT_W - k * 1.4;
            b.set(x, y);
            b.set(x - 0.6, y + 1);
          }
        }
      }
      if (kind === 'thunder') {
        // A zigzag bolt hanging from the cloud (mm, from the cell centre).
        const poly: Array<[number, number]> = [[-0.2, -0.8], [2.6, -0.8], [1.0, 2.9], [3.0, 2.9], [-2.4, 9.6], [-0.9, 4.6], [-2.8, 4.6]];
        const inPoly = (x: number, y: number) => {
          let inside = false;
          for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
            const [xi, yi] = poly[i];
            const [xj, yj] = poly[j];
            if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
          }
          return inside;
        };
        b.blit(raster(ICON_W, ICON_H, inPoly, 25, 20), 0, 0);
      }
      if (kind === 'snow') {
        const flakes: Array<[number, number]> = [[13, 25], [24, 24], [35, 25], [18, 31], [30, 32], [12, 36], [23, 37], [36, 36]];
        for (const [x, y] of flakes) {
          b.set(x, y);
          b.set(x - 1, y);
          b.set(x + 1, y);
          b.set(x, y - 1);
          b.set(x, y + 1);
        }
      }
      break;
    }
  }
  iconCache.set(kind, b);
  return b;
}

/**
 * One bare footprint for the Steps screen's icon, heel on the left and toes on
 * the right, the arch cut out of its lower edge (as in Withings' screen art).
 */
const FOOT = fromRows([
  '...#########...##...',
  '.############.####..',
  '#############.#####.',
  '#############..####.',
  '.###.....####.####..',
  '..........###..##...',
]);

function flipV(b: Bits): Bits {
  const o = new Bits(b.w, b.h);
  for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) if (b.get(x, y)) o.set(x, b.h - 1 - y);
  return o;
}

const BATTERY = fromRows([
  '##############..',
  '##..........##..',
  '##..........####',
  '##..........####',
  '##..........##..',
  '##############..',
]);

// ---- Screens ----------------------------------------------------------------------------

export type WeightUnit = 'kg' | 'lb' | 'st';

/** Format a weight the way the scale prints it: 100 g or 0.2 lb steps, stones as "st: lb". */
export function scaleDigits(value: number, unit: WeightUnit): string {
  if (unit === 'kg') return (Math.round(value * 10) / 10).toFixed(1);
  const lb = unit === 'st' ? value * 14 : value;
  const q = Math.round(lb * 5) / 5;
  if (unit === 'lb') return q.toFixed(1);
  const st = Math.floor(q / 14 + 1e-6);
  const rest = q - st * 14;
  return `${st}:${rest < 9.95 ? ' ' : ''}${rest.toFixed(1)}`;
}

export interface WeightScreen {
  kind: 'weight';
  unit: WeightUnit;
  /** Digits as printed (already rounded), or undefined for dashes. */
  digits?: string;
  name?: string;
  battery?: 'low' | 'low-off';
}

export interface ValueScreen {
  kind: 'value';
  label: string;
  value?: string;
}

export interface TrendScreen {
  kind: 'trend';
  unit: WeightUnit;
  /** Oldest first, in the display unit. */
  points: number[];
  delta?: string;
}

export interface StepsScreen {
  kind: 'steps';
  steps?: number;
  goal: number;
}

export interface WeatherSlot {
  icon: Pictogram;
  temp?: number;
}

export interface WeatherScreen {
  kind: 'weather';
  slots: [WeatherSlot, WeatherSlot];
}

export type Screen = WeightScreen | ValueScreen | TrendScreen | StepsScreen | WeatherScreen;

const unitLabel = (u: WeightUnit) => (u === 'st' ? 'st lb' : u);

export function drawScreen(f: Frame, s: Screen): void {
  f.clear();
  switch (s.kind) {
    case 'weight': {
      if (s.name) text(f, 'small', s.name, 1, 2);
      textAt(f, 'small', unitLabel(s.unit), 64, 2, 'center');
      // Big digits, right-aligned like the real display (Tom's Guide: "10.2" ends at dot ~110);
      // a long stones-and-pounds reading moves out to the edge.
      if (s.digits !== undefined) textAt(f, 'big', s.digits, measure('big', s.digits) > 110 ? 127 : 111, 23, 'right');
      if (s.battery === 'low') f.blit(BATTERY, 1, 55);
      else if (s.battery === 'low-off') {
        f.blit(BATTERY, 1, 55);
        f.rect(4, 57, 3, 2);
      }
      break;
    }
    case 'value':
      textAt(f, 'small', s.label, 64, 2, 'center');
      textAt(f, 'big', s.value ?? '--.-', 64, 23, 'center');
      break;
    case 'trend':
      textAt(f, 'small', unitLabel(s.unit), 64, 2, 'center');
      if (s.delta) textAt(f, 'med', s.delta, 126, 17, 'right');
      drawTrend(f, s.points, s.unit);
      break;
    case 'steps': {
      f.blit(FOOT, 62, 2);
      f.blit(flipV(FOOT), 46, 10);
      const n = s.steps === undefined ? '----' : String(Math.max(0, Math.round(s.steps)));
      const big = measure('big', n) <= 124;
      textAt(f, big ? 'big' : 'med', n, 64, big ? 23 : 27, 'center');
      // Progress toward the step goal: a thick bar over a thin rule.
      const x0 = 22;
      const w = 84;
      const p = s.steps === undefined ? 0 : Math.max(0, Math.min(1, s.steps / Math.max(1, s.goal)));
      const fill = Math.round(w * p);
      f.rect(x0, 54, w, 1);
      f.rect(x0, 52, fill, 5);
      break;
    }
    case 'weather':
      s.slots.forEach((slot, i) => {
        const cx = i === 0 ? 32 : 96;
        f.blit(pictogram(slot.icon), cx - 25, 0);
        if (slot.temp !== undefined) textAt(f, 'med', `${Math.round(slot.temp)}°`, cx, 46, 'center');
      });
      break;
  }
}

/**
 * The trend graph as the scale draws it: up to eight squares (6 × 4 dots,
 * about 2.9 × 2.6 mm) joined by dotted lines, newest on the right.
 */
function drawTrend(f: Frame, pts: number[], unit: WeightUnit): void {
  const n = pts.length;
  if (!n) return;
  const top = 35;
  const bottom = 56;
  let lo = Math.min(...pts);
  let hi = Math.max(...pts);
  const minSpan = unit === 'kg' ? 1 : 2;
  if (hi - lo < minSpan) {
    const c = (hi + lo) / 2;
    lo = c - minSpan / 2;
    hi = c + minSpan / 2;
  }
  const step = n > 1 ? (126 - 6 - 1) / (n - 1) : 0;
  const xs = pts.map((_, i) => Math.round(n > 1 ? 1 + i * step : 61));
  const ys = pts.map((v) => Math.round(bottom - ((v - lo) / (hi - lo)) * (bottom - top)));
  // Dotted joins, a dot about every 1.3 mm along the line.
  for (let i = 0; i + 1 < n; i++) {
    const ax = (xs[i] + 3) * DOT_W;
    const ay = (ys[i] + 2) * DOT_H;
    const bx = (xs[i + 1] + 3) * DOT_W;
    const by = (ys[i + 1] + 2) * DOT_H;
    const len = Math.hypot(bx - ax, by - ay);
    const k = Math.max(1, Math.round(len / 1.3));
    for (let j = 1; j < k; j++) {
      const x = Math.round((ax + ((bx - ax) * j) / k) / DOT_W - 0.5);
      const y = Math.round((ay + ((by - ay) * j) / k) / DOT_H - 0.5);
      const nearSquare = (px: number, py: number) => x >= px - 1 && x <= px + 6 && y >= py - 1 && y <= py + 4;
      if (nearSquare(xs[i], ys[i]) || nearSquare(xs[i + 1], ys[i + 1])) continue;
      f.set(x, y);
    }
  }
  for (let i = 0; i < n; i++) f.rect(xs[i], ys[i], 6, 4);
}

// ---- Output ----------------------------------------------------------------------------

/**
 * Pixels as an SVG path in dot units: lit runs merged along each row. The dot
 * structure itself comes from the grid overlay, so small renders don't shimmer.
 */
export function pathFor(level: Float32Array, lo: number, hi: number): string {
  let d = '';
  for (let y = 0; y < ROWS; y++) {
    let x = 0;
    while (x < COLS) {
      const v = level[y * COLS + x];
      if (v > lo && v <= hi) {
        let e = x + 1;
        while (e < COLS) {
          const u = level[y * COLS + e];
          if (!(u > lo && u <= hi)) break;
          e++;
        }
        d += `M${x} ${y}h${e - x}v1h${x - e}z`;
        x = e;
      } else x++;
    }
  }
  return d;
}
