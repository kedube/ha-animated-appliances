import { svg } from 'lit';
import type { SVGTemplateResult } from 'lit';
import { PLACES, type Lcd } from './model';

/**
 * The E-Coder's display, in the photo's pixels: nine upright digits with a dot and comma tail after each,
 * under a row of icons (Neptune's mark, the leak faucet, RATE, the flow arrow). The shapes and places
 * are measured from the segment test in Neptune's reading guide and a photo of the display lit.
 */
export const LCD = { x: 362.7, y: 597, w: 344.3, h: 108.4 };

/** Digits: the first one's left edge, from one to the next, their top, and their size. */
const DIGIT = { x: LCD.x + 12.6, pitch: 36.75, y: 634.2, w: 25.6, h: 55.6 };

/** Which segments make each character. */
const SEGMENTS: Record<string, string> = {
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
  ' ': '',
};

/** The segments on a 90 × 180 box: thick uprights and slimmer bars with cut corners, as in the guide's picture. */
const SHAPES: Record<string, string> = {
  a: 'M13 1H77L61 20H29Z',
  b: 'M87 7V86L80 87 67 77V27Z',
  c: 'M80 93L89 94V172L67 153V103Z',
  d: 'M29 160H61L77 179H13Z',
  e: 'M10 93L23 103V153L1 172V94Z',
  f: 'M3 7L23 27V77L10 87 3 86Z',
  g: 'M25 90L37 81H53L65 90 53 99H37Z',
};
const NAMES = Object.keys(SHAPES);

const ON = '#26332b';
const GHOST = 0.045;
const lit = (on: boolean) => (on ? 0.93 : GHOST);

/** The leak icon: a tap with a drop under its spout. */
const FAUCET = 'M8 0H20V3H16V6H25V12H13V9H7C5.6 9 5 9.8 5 11V13H0V10C0 6.6 2.4 4.6 6 4.6H12V3H8ZM2.5 15.4C3.8 17.4 4.6 18.4 4.6 19.6A2.1 2.1 0 0 1 .4 19.6C.4 18.4 1.2 17.4 2.5 15.4Z';

export function renderLcd(v: Lcd): SVGTemplateResult {
  const sx = DIGIT.w / 90;
  const sy = DIGIT.h / 180;
  const icon = (on: boolean) => (on ? 0.85 : 0);
  return svg`<g fill=${ON}>
    ${Array.from({ length: PLACES }, (_, i) => {
      const x = DIGIT.x + i * DIGIT.pitch;
      const on = SEGMENTS[v.digits[i] ?? ' '] ?? '';
      const mark = v.marks[i] ?? ' ';
      return svg`<g transform=${`translate(${x.toFixed(2)} ${DIGIT.y}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})`}>
        ${NAMES.map((s) => svg`<path d=${SHAPES[s]} opacity=${lit(on.includes(s))} />`)}
      </g>
      ${i < PLACES - 1
        ? svg`<circle cx=${(x + 31.2).toFixed(2)} cy=${DIGIT.y + DIGIT.h + 1.6} r="4.6" opacity=${lit(mark !== ' ')} />
            <path d=${`M${(x + 33.6).toFixed(2)} ${DIGIT.y + DIGIT.h + 7.6}q-1.6 5.6-10.6 6.2 4.2-2.6 5-7Z`} opacity=${lit(mark === ',')} />`
        : null}`;
    })}
    <g opacity=${icon(v.logo)} fill="none" stroke=${ON} stroke-width="1.7">
      <circle cx="403.5" cy="618" r="11.6" /><circle cx="403.5" cy="618" r="8" /><circle cx="403.5" cy="618" r="4.6" />
      <path d="M402 620.4V615.6L405 620.4V615.6" stroke-width="1.3" />
    </g>
    <path d=${FAUCET} transform="translate(439.5 607)" opacity=${icon(v.faucet)} />
    <g opacity=${icon(v.rate)} fill="none" stroke=${ON} stroke-width="1.9">
      <path d="M487.5 627.6V608.4H492Q496 608.4 496 613.2T492 618H487.5M492.4 618L496.4 627.6M499.4 627.6L504 608.4 508.6 627.6M500.8 621.6H507.2M510 609.3H519.4M514.7 609.3V627.6M532 609.3H523.4V626.7H532M523.4 617.8H530.6" />
    </g>
    <path d="M559.4 618L574 608V613H587.5V623H574V628ZM565.5 616.6V619.4H577.5V616.6Z" fill-rule="evenodd" opacity=${icon(v.arrow === 'reverse' || v.arrow === 'all')} />
    <rect x="592" y="613" width="19" height="10" opacity=${icon(v.arrow === 'all')} />
    <path d="M643.6 618L629 608V613H615.5V623H629V628ZM631.4 612.4V616.6H635.6V619.4H631.4V623.6H628.6V619.4H624.4V616.6H628.6V612.4Z" fill-rule="evenodd"
      opacity=${icon(v.arrow === 'forward' || v.arrow === 'all')} />
  </g>`;
}
