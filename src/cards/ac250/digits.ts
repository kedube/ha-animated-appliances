import { svg } from 'lit';
import type { SVGTemplateResult } from 'lit';

/** The index wheels' digits, drawn as strokes in a 10 × 16 box so they look the same on every device. */
const DIGITS = [
  'M5 0C1.8 0 0 3 0 8S1.8 16 5 16 10 13 10 8 8.2 0 5 0Z',
  'M1.6 3.2L5.4 .4V16M1.2 16H9.2',
  'M.6 4.4C.6 1.8 2.4 0 5 0S9.4 1.8 9.4 4.2C9.4 6.4 8 8 5.8 10L.4 16H9.8',
  'M.8 3C1.4 1.2 3 0 5 0 7.6 0 9.2 1.6 9.2 3.9 9.2 6.2 7.4 7.5 4.6 7.5 7.8 7.5 9.7 9.1 9.7 11.7 9.7 14.3 7.8 16 4.9 16 2.6 16 .9 14.8 .3 12.7',
  'M7.4 16V0L0 11.4H10',
  'M9 0H2L1.2 7.4C2.2 6.5 3.5 6 5 6 7.9 6 9.8 8 9.8 10.9 9.8 14 7.8 16 4.8 16 2.5 16 .9 14.9 .3 13',
  'M8.9 1.6C8 .5 6.8 0 5.6 0 2 0 .2 3.4 .2 8.6 .2 13.4 2 16 5 16 7.9 16 9.8 13.9 9.8 11 9.8 8.1 7.9 6.1 5.1 6.1 2.6 6.1 .6 7.8 .3 10.2',
  'M.2 0H9.8L3.8 16',
  'M5 7.4C2.6 7.4 .9 5.9 .9 3.7S2.6 0 5 0 9.1 1.5 9.1 3.7 7.4 7.4 5 7.4C2.1 7.4 .2 9.1 .2 11.7S2.1 16 5 16 9.8 14.3 9.8 11.7 7.9 7.4 5 7.4Z',
  'M1.1 14.4C2 15.5 3.2 16 4.4 16 8 16 9.8 12.6 9.8 7.4 9.8 2.6 8 0 5 0 2.1 0 .2 2.1 .2 5 .2 7.9 2.1 9.9 4.9 9.9 7.4 9.9 9.4 8.2 9.7 5.8',
];
/** The other characters stamped into a nameplate. */
const MARKS: Record<string, string> = {
  R: 'M.6 16V0H5.4C8 0 9.4 1.700 9.400 4.300S8 8.600 5.400 8.600H.6M5 8.600L9.600 16',
  W: 'M0 0L2.400 16 5 4 7.600 16 10 0',
  '-': 'M1 8.600H9',
};

/** One digit centred on a point, `h` tall, its stroke `w` (in the 10 × 16 box). */
export const digit = (n: number, cx: number, cy: number, h: number, w: number): SVGTemplateResult =>
  svg`<path d=${DIGITS[n]} transform=${`translate(${cx - (5 * h) / 16} ${cy - h / 2}) scale(${h / 16})`} stroke-width=${w} />`;

/** A line of characters stamped into metal: `x` is the first one's centre, `pitch` from one to the next, `k` their width against the wheels' digits. */
export function stamped(text: string, x: number, cy: number, h: number, pitch: number, k = 0.8): SVGTemplateResult {
  const s = h / 16;
  const lines = [...text].map((c, i) => {
    const at = `translate(${(x + i * pitch - 5 * s * k).toFixed(2)} ${(cy - h / 2).toFixed(2)}) scale(${(s * k).toFixed(3)} ${s.toFixed(3)})`;
    const d = DIGITS[c >= '0' && c <= '9' ? +c : -1] ?? MARKS[c.toUpperCase()];
    return d ? svg`<path d=${d} transform=${at} />` : svg`<text transform=${at} y="16" font-size="21" font-family="Helvetica, Arial, sans-serif" stroke-width="1">${c}</text>`;
  });
  // The light comes from above: a stamped line is bright on its upper left and shaded below.
  const pass = (dx: number, dy: number, color: string, w: number, o = 1) =>
    svg`<g transform=${`translate(${dx} ${dy})`} fill="none" stroke=${color} stroke-opacity=${o} stroke-width=${w} stroke-linejoin="round" stroke-linecap="round">${lines}</g>`;
  return svg`${pass(h * 0.045, h * 0.05, '#5f6669', 2.6, 0.6)}${pass(-h * 0.02, -h * 0.025, '#fbfcfd', 2.5)}${pass(0.2, 0.3, '#c9ccd0', 1.2)}`;
}
