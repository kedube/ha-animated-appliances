import { svg } from 'lit';
import type { SVGTemplateResult } from 'lit';

/**
 * Seven-segment glyph renderer for appliance LCD/LED displays.
 * Segments: a (top), b (top-right), c (bottom-right), d (bottom),
 * e (bottom-left), f (top-left), g (middle).
 */
const GLYPHS: Record<string, string> = {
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
  '-': 'g',
  _: 'd',
  ' ': '',
  A: 'abcefg',
  b: 'cdefg',
  C: 'adef',
  c: 'deg',
  d: 'bcdeg',
  E: 'adefg',
  F: 'aefg',
  H: 'bcefg',
  h: 'cefg',
  L: 'def',
  n: 'ceg',
  o: 'cdeg',
  P: 'abefg',
  r: 'eg',
  t: 'defg',
  U: 'bcdef',
  u: 'cde',
  y: 'bcdfg',
};

export interface SegStyle {
  on: string;
  off: string;
  /** Segment thickness relative to digit width (default 0.18). */
  weight?: number;
  /** Italic slant in units of x per unit of y (default 0.08). */
  slant?: number;
  /** Optional filter id for glow (e.g. LED bloom). */
  glow?: string;
}

function segPolys(w: number, h: number, t: number): Record<string, Array<[number, number]>> {
  const g = t * 0.22; // gap between segments
  const hh = h / 2;
  const ht = t / 2;
  const horiz = (y: number): Array<[number, number]> => [
    [g + ht * 0.3, y],
    [g + t * 0.75, y - ht],
    [w - g - t * 0.75, y - ht],
    [w - g - ht * 0.3, y],
    [w - g - t * 0.75, y + ht],
    [g + t * 0.75, y + ht],
  ];
  const vert = (x: number, y0: number, y1: number): Array<[number, number]> => [
    [x, y0 + g + ht * 0.3],
    [x + ht, y0 + g + t * 0.75],
    [x + ht, y1 - g - t * 0.75],
    [x, y1 - g - ht * 0.3],
    [x - ht, y1 - g - t * 0.75],
    [x - ht, y0 + g + t * 0.75],
  ];
  return {
    a: horiz(ht),
    g: horiz(hh),
    d: horiz(h - ht),
    f: vert(ht, ht, hh),
    b: vert(w - ht, ht, hh),
    e: vert(ht, hh, h - ht),
    c: vert(w - ht, hh, h - ht),
  };
}

const polyCache = new Map<string, Record<string, string>>();

function pointsFor(w: number, h: number, t: number, slant: number): Record<string, string> {
  const key = `${w}|${h}|${t}|${slant}`;
  let p = polyCache.get(key);
  if (p) return p;
  const raw = segPolys(w, h, t);
  p = {};
  for (const [k, pts] of Object.entries(raw)) {
    p[k] = pts.map(([x, y]) => `${(x + (h - y) * slant).toFixed(2)},${y.toFixed(2)}`).join(' ');
  }
  polyCache.set(key, p);
  return p;
}

/** Render a string of 7-segment digits starting at (x, y). Returns the template. */
export function segText(
  text: string,
  x: number,
  y: number,
  w: number,
  h: number,
  style: SegStyle,
  spacing = 0.28,
): SVGTemplateResult {
  const t = w * (style.weight ?? 0.18);
  const pts = pointsFor(w, h, t, style.slant ?? 0.08);
  const chars = [...text];
  let cx = x;
  const parts: SVGTemplateResult[] = [];
  for (const ch of chars) {
    if (ch === '.' || ch === ':') {
      // Decimal point / colon sit between digits.
      const r = t * 0.55;
      if (ch === '.') parts.push(svg`<circle cx=${cx - w * spacing * 0.5} cy=${y + h - r} r=${r} fill=${style.on} />`);
      else {
        parts.push(svg`<circle cx=${cx - w * spacing * 0.5} cy=${y + h * 0.3} r=${r} fill=${style.on} />`);
        parts.push(svg`<circle cx=${cx - w * spacing * 0.5} cy=${y + h * 0.7} r=${r} fill=${style.on} />`);
      }
      continue;
    }
    const lit = GLYPHS[ch] ?? '';
    parts.push(svg`<g transform="translate(${cx.toFixed(2)} ${y.toFixed(2)})">
      ${'abcdefg'.split('').map((s) => {
        const on = lit.includes(s);
        return svg`<polygon points=${pts[s]} fill=${on ? style.on : style.off} />`;
      })}
    </g>`);
    cx += w * (1 + spacing);
  }
  return style.glow
    ? svg`<g filter=${`url(#${style.glow})`}>${parts}</g>`
    : svg`<g>${parts}</g>`;
}

/** Width of rendered text in user units, for alignment. */
export function segWidth(text: string, w: number, spacing = 0.28): number {
  const n = [...text].filter((c) => c !== '.' && c !== ':').length;
  return n ? n * w + (n - 1) * w * spacing : 0;
}
