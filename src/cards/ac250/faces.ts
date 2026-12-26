import { svg } from 'lit';
import type { SVGTemplateResult } from 'lit';
import { wheels } from './counter';
import { digit } from './digits';
import type { IndexArt } from './sensus';

/** What the meter's index reads with: number wheels, or the older four pointer dials. */
export type GasIndex = 'counter' | 'dials';

// The AC-250's index, in its photo's coordinates
const DIAL_Y = 612;
const DIAL_R = 33;
const DIAL_XS = [990, 1065, 1140, 1213];
/** Cubic feet per digit on each dial (its label is the volume per revolution). */
const PLACES = [100_000, 10_000, 1_000, 100];
/** Adjacent dials are geared to turn in opposite directions; the right-hand one turns clockwise. */
const CLOCKWISE = [false, true, false, true];
const dialAngle = (cf: number, i: number) => (CLOCKWISE[i] ? 1 : -1) * ((cf / PLACES[i]) % 10) * 36;
const TEST = { half: { x: 968, y: 708 }, two: { x: 1050, y: 708 } };
const TEST_R = 30;

/*
 * The number-wheel index, laid out from a photo of one straightened by its test dials (ten even ticks each).
 * The windows are about 1.6 times their photographed size, so the reading can be made out on a card.
 */
const WHEEL_XS = [986, 1036, 1086, 1136];
const WHEEL_Y = 578;
const WHEEL_W = 38;
const WHEEL_H = 56;
/** Digit height, and the distance between digits round the wheel: the next one just shows at the window's edge. */
const DIGIT_H = 36;
const PITCH = 44.6;
const C_TEST = { half: { x: 970, y: 676 }, two: { x: 1083, y: 676 } };
const C_TEST_R = 38;

const sans = 'Helvetica, Arial, sans-serif';

/** Each dial's label is the volume for one full turn, so every number on the "1,000" dial is 100 ft³ and the four dials read out CCF directly. */
const DIAL_LABELS = ['1,000,000', '100,000', '10,000', '1,000'];

/** One pointer dial's printing. */
function dial(i: number): SVGTemplateResult {
  const [cx, cy, cw] = [DIAL_XS[i], DIAL_Y, CLOCKWISE[i]]; // cw: its numbers increase clockwise
  const parts: SVGTemplateResult[] = [];
  for (let i = 0; i < 10; i++) {
    const a = ((cw ? i : -i) * 36 - 90) * (Math.PI / 180);
    const nx = cx + Math.cos(a) * (DIAL_R - 9.5);
    const ny = cy + Math.sin(a) * (DIAL_R - 9.5);
    parts.push(svg`<text x=${nx.toFixed(1)} y=${(ny + 4).toFixed(1)} font-size="11" text-anchor="middle" fill="#2a2d30" font-family=${sans}>${i}</text>`);
    parts.push(svg`<line x1=${(cx + Math.cos(a) * (DIAL_R - 3.5)).toFixed(1)} y1=${(cy + Math.sin(a) * (DIAL_R - 3.5)).toFixed(1)}
      x2=${(cx + Math.cos(a) * DIAL_R).toFixed(1)} y2=${(cy + Math.sin(a) * DIAL_R).toFixed(1)} stroke="#2a2d30" stroke-width="1.4" />`);
  }
  return svg`<g>
    <circle cx=${cx} cy=${cy} r=${DIAL_R} fill="none" stroke="#2a2d30" stroke-opacity="0.45" stroke-width="1.6" />
    ${parts}
    <text x=${cx} y=${cy - DIAL_R - 8} font-size="11.5" text-anchor="middle" fill="#2a2d30" font-family=${sans} letter-spacing="0.3">${DIAL_LABELS[i]}</text>
  </g>`;
}

/** Its hand and hub. applyIndex() turns the hand. */
function dialHand(i: number, cf: number | undefined): SVGTemplateResult {
  const [cx, cy] = [DIAL_XS[i], DIAL_Y];
  return svg`<g class=${`hand-d${i}`} transform=${`rotate(${(cf === undefined ? 0 : dialAngle(cf, i)).toFixed(2)} ${cx} ${cy})`}>
      <path d=${`M${cx - 4} ${cy + 7} L${cx - 1.2} ${cy - DIAL_R + 7} L${cx + 1.2} ${cy - DIAL_R + 7} L${cx + 4} ${cy + 7} Z`} fill="#111315" />
    </g>
    <circle cx=${cx} cy=${cy} r="6.5" fill="#111315" />`;
}

function testDial({ x: cx, y: cy }: { x: number; y: number }, label: string): SVGTemplateResult {
  const ticks: SVGTemplateResult[] = [];
  for (let i = 0; i < 20; i++) {
    const a = (i * 18 - 90) * (Math.PI / 180);
    const long = i % 5 === 0;
    ticks.push(svg`<line x1=${(cx + Math.cos(a) * (TEST_R - (long ? 9 : 5))).toFixed(1)} y1=${(cy + Math.sin(a) * (TEST_R - (long ? 9 : 5))).toFixed(1)}
      x2=${(cx + Math.cos(a) * TEST_R).toFixed(1)} y2=${(cy + Math.sin(a) * TEST_R).toFixed(1)} stroke="#2a2d30" stroke-width="1.3" />`);
  }
  return svg`<g>
    <circle cx=${cx} cy=${cy} r=${TEST_R} fill="none" stroke="#2a2d30" stroke-opacity="0.5" stroke-width="1.4" />
    ${ticks}
    <text x=${cx} y=${cy + TEST_R + 14} font-size="10" text-anchor="middle" fill="#2a2d30" font-family=${sans}>${label}</text>
  </g>`;
}

function testHand({ x: cx, y: cy }: { x: number; y: number }, cls: string): SVGTemplateResult {
  return svg`<g class=${cls} transform=${`rotate(0 ${cx} ${cy})`}>
      <path d=${`M${cx - 3.4} ${cy + 6} L${cx} ${cy - TEST_R + 6} L${cx + 3.4} ${cy + 6} Z`} fill="#111315" />
    </g>
    <circle cx=${cx} cy=${cy} r="5" fill="#111315" />`;
}

/** The four pointer dials over their two test dials: the printed face, then the hands. */
export function pointerDials(cf: number | undefined): { face: SVGTemplateResult; hands: SVGTemplateResult } {
  return {
    face: svg`<text x="924" y="552" font-family=${sans} font-size="10" fill="#555b5a">8424</text>
      <text x="1288" y="552" text-anchor="end" font-family=${sans} font-size="10" fill="#555b5a">CU FT PER REV</text>
      ${DIAL_XS.map((_, i) => dial(i))}
      ${testDial(TEST.half, '½ CU FT')} ${testDial(TEST.two, '2 CU FT')}
      <text x="1182" y="702" text-anchor="middle" font-family=${sans} font-size="27" fill="#3a3f42">CUBIC</text>
      <text x="1182" y="731" text-anchor="middle" font-family=${sans} font-size="27" fill="#3a3f42">FEET</text>`,
    hands: svg`${DIAL_XS.map((_, i) => dialHand(i, cf))} ${testHand(TEST.half, 'hand-half')} ${testHand(TEST.two, 'hand-two')}`,
  };
}

/** A test dial of the number-wheel index: ten ticks across a ring, its volume and an arrow round the hub. Its hand turns counterclockwise. */
function counterTestDial(at: { x: number; y: number }, cls: string, label: string, start: number, uid: string): SVGTemplateResult {
  const R = C_TEST_R;
  const p = (deg: number, r: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
  };
  return svg`<g transform=${`translate(${at.x} ${at.y})`}>
    <circle r=${R} fill="none" stroke="#2b2c30" stroke-width="2.2" />
    <path d=${Array.from({ length: 10 }, (_, i) => `M${p(i * 36 - 90, R - 3.6)}L${p(i * 36 - 90, R + 3.6)}`).join('')} stroke="#2b2c30" stroke-width="2.4" />
    <path id=${`${uid}-${cls}`} d=${`M${p(start, 21.5)}A21.5 21.5 0 0 1 ${p(330, 21.5)}`} fill="none" />
    <text font-family=${sans} font-size="9.6" font-weight="500" fill="#2b2c30"><textPath href=${`#${uid}-${cls}`}>${label}</textPath></text>
    <path d=${`M${p(Math.min(start - 8, 168), 25)}A25 25 0 0 0 ${p(112, 25)}`} fill="none" stroke="#2b2c30" stroke-width="2" />
    <path d=${`M${p(97, 25.5)}L${p(114, 28.6)}L${p(114, 21)}Z`} fill="#2b2c30" />
    ${wheelTestHand(cls)}
  </g>`;
}
const wheelTestHand = (cls: string) => svg`<g class=${cls}>
      <circle cx="-1.5" cy="-2.5" r="13" fill="#5b6470" opacity="0.18" />
      <path d="M-6.5 -6L-1.8 -36H1.8L6.5 -6Z" fill="#2f2f33" />
    </g>
    <circle r="11.5" fill="#2f2f33" />
    <circle cx="-1" cy="-1.4" r="8.6" fill="#45454a" />`;

/** Where a wheel stands: `pitch` is the distance between its digits. */
const wheelAt = (at: number, pitch: number) => `translate(0 ${(-at * pitch).toFixed(2)})`;
/** One wheel's digits, unrolled: 9 before the 0, and 0 and 1 again after the 9, for the ends of its turn. */
const strip = (pitch: number, draw: (n: number, y: number) => SVGTemplateResult) => Array.from({ length: 13 }, (_, k) => draw((k + 9) % 10, (k - 1) * pitch));

/** The AC-250's number-wheel index: a white plate whose raised hood has a window for each wheel, over the two test dials. */
export function counterIndex(cf: number | undefined, uid: string): SVGTemplateResult {
  const url = (n: string) => `url(#${uid}-${n})`;
  const at = wheels(cf ?? 0);
  return svg`<g>
    <rect x="905" y="530" width="395" height="222" rx="6" fill=${url('plate')} />
    <!-- the hood over the wheels: a sloped top, a rounded front and the shadow under it -->
    <path d="M943 626H1269V633Q1106 641 943 633Z" fill="#8a949e" opacity="0.35" />
    <path d="M941 530H1271V619Q1271 628 1262 628H950Q941 628 941 619Z" fill=${url('hood')} />
    <path d="M941 541H1271" stroke="#fff" stroke-width="2.5" />
    <path d="M942 530V620M1270 530V620" stroke="#a9b2ba" stroke-opacity="0.6" stroke-width="2" />
    ${WHEEL_XS.map((x, i) => {
      const l = x - WHEEL_W / 2;
      const top = WHEEL_Y - WHEEL_H / 2;
      return svg`<g>
        <rect x=${l - 3} y=${top - 3} width=${WHEEL_W + 6} height=${WHEEL_H + 6} rx="2" fill="#fbfcfd" stroke="#c3cad0" stroke-width="1" />
        <rect x=${l} y=${top} width=${WHEEL_W} height=${WHEEL_H} fill="#e4dfd3" />
        <g clip-path=${url(`win${i}`)}>
          <g class=${`wheel-${i}`} data-pitch=${PITCH} transform=${wheelAt(at[i], PITCH)}><use href=${`#${uid}-strip`} x=${x} y=${WHEEL_Y} /></g>
        </g>
        <rect x=${l} y=${top} width=${WHEEL_W} height=${WHEEL_H} fill=${url('drum')} />
        <path d=${`M${l} ${top + WHEEL_H}V${top}H${l + WHEEL_W}`} fill="none" stroke="#2a251d" stroke-opacity="0.55" stroke-width="2" />
      </g>`;
    })}
    <g fill="none" stroke="#26272b" stroke-linejoin="round">${digit(0, 1187, WHEEL_Y, DIGIT_H, 1.8)} ${digit(0, 1226, WHEEL_Y, DIGIT_H, 1.8)}</g>
    ${counterTestDial(C_TEST.half, 'hand-half', '1/2 FOOT', 156, uid)}
    ${counterTestDial(C_TEST.two, 'hand-two', '2 FEET', 184, uid)}
    <g font-family=${sans}>
      <text x="1158" y="651" font-size="12.5" font-weight="700" fill="#b3262c" textLength="72">TEMP. COMP.</text>
      <text x="1162" y="667" font-size="12.5" font-weight="700" fill="#b3262c" textLength="62">60°F. BASE</text>
      <text x="1157" y="694" font-size="28" fill="#26272b" textLength="80">CUBIC</text>
      <text x="1157" y="720" font-size="28" fill="#26272b" textLength="70">FEET</text>
      <text x="1158" y="742" font-size="12" fill="#26272b" textLength="69">CL 175-250</text>
      <text transform="translate(917 729) rotate(28)" font-size="13" fill="#26272b">8-69</text>
    </g>
  </g>`;
}


/** What counterIndex() refers to. */
export function counterDefs(uid: string): SVGTemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  return svg`<linearGradient id=${id('plate')} x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#eef2f5" />
      <stop offset="1" stop-color="#dfe5ea" />
    </linearGradient>
    <linearGradient id=${id('hood')} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#d5dce2" />
      <stop offset="0.12" stop-color="#e6ebef" />
      <stop offset="0.3" stop-color="#f8fafb" />
      <stop offset="0.7" stop-color="#eff3f6" />
      <stop offset="0.92" stop-color="#d3dae0" />
      <stop offset="1" stop-color="#bcc5cc" />
    </linearGradient>
    <linearGradient id=${id('drum')} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#3a3226" stop-opacity="0.6" />
      <stop offset="0.24" stop-color="#5c5240" stop-opacity="0.12" />
      <stop offset="0.5" stop-color="#5c5240" stop-opacity="0" />
      <stop offset="0.76" stop-color="#5c5240" stop-opacity="0.16" />
      <stop offset="1" stop-color="#3a3226" stop-opacity="0.66" />
    </linearGradient>
    ${WHEEL_XS.map((x, i) => svg`<clipPath id=${id(`win${i}`)}><rect x=${x - WHEEL_W / 2} y=${WHEEL_Y - WHEEL_H / 2} width=${WHEEL_W} height=${WHEEL_H} /></clipPath>`)}
    <g id=${id('strip')} fill="none" stroke="#1d1b18" stroke-linejoin="round">
      ${strip(PITCH, (n, y) => svg`${digit(n, -1.5, y, DIGIT_H, 2.4)}<path d=${`M${WHEEL_W / 2 - 2} ${(y - 9).toFixed(1)}v18`} stroke="#4a4336" stroke-width="4" />`)}
    </g>`;
}

// ---- the Sensus meter's index, in its own photo's coordinates --------------------------------------------

/** Its wheels' windows: centres, top edge and size, all at the size they are on the meter, and the wheels' digits. */
const R_XS = [759.5, 809, 858.5, 908];
const R_WIN = { top: 627.5, w: 27, h: 45 };
const R_Y = 652;
const R_DIGIT = 27.5;
const R_PITCH = 35.6;
const R_TEST = { half: { x: 693, y: 782.5 }, two: { x: 828, y: 782.5 } };
const R_TEST_R = 47.5;
const INK = '#2b2d35';

/** The test dials' lettering, as strokes in a 10 × 16 box like the digits. */
const LETTERS: Record<string, string> = { F: 'M1 16V0H9.500M1 7.600H8', O: 'M5 0C1.800 0 0 3 0 8S1.800 16 5 16 10 13 10 8 8.200 0 5 0Z', T: 'M0 0H10M5 0V16', E: 'M9.500 0H1V16H9.500M1 7.600H8', '/': 'M2 17L8 -1', '-': 'M2 8.500H8' };

/** Characters round a dial's centre, each [character, degrees, radius], standing on the inner side or (`foot`) hanging with its foot outward. */
function around(chars: [string, number, number][], h: number, w: number, foot = false): SVGTemplateResult[] {
  return chars.map(([c, deg, r]) => {
    const at = `rotate(${foot ? deg - 90 : deg + 90}) translate(0 ${foot ? r : -r})`;
    return svg`<g transform=${at}>${c >= '0' && c <= '9' ? digit(+c, 0, 0, h, w) : svg`<path d=${LETTERS[c]} transform=${`translate(${(-5 * h) / 16} ${-h / 2}) scale(${h / 16})`} stroke-width=${w} />`}</g>`;
  });
}

function rTestDial(at: { x: number; y: number }, label: [string, number, number][], from: number): SVGTemplateResult {
  const p = (deg: number, r: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
  };
  return svg`<g transform=${`translate(${at.x} ${at.y})`} fill="none" stroke=${INK} stroke-linejoin="round">
    <circle r=${R_TEST_R} stroke-width="2.700" />
    <path d=${Array.from({ length: 10 }, (_, i) => `M${p(i * 36 - 90, R_TEST_R - 4.4)}L${p(i * 36 - 90, R_TEST_R + 4.4)}`).join('')} stroke-width="3" />
    ${around(label, 11, 1.75)}
    <path d=${`M${p(from, 31)}A31 31 0 0 0 ${p(108, 31)}`} stroke-width="2.500" />
    <path d=${`M${p(91, 32.5)}L${p(109, 35)}L${p(107, 26)}Z`} fill=${INK} stroke="none" />
  </g>`;
}

const rTestHand = (at: { x: number; y: number }, cls: string) => svg`<g transform=${`translate(${at.x} ${at.y})`}>
    <circle cx="1.500" cy="2" r="14" fill="#6f7a8c" opacity="0.32" />
    <g class=${cls}><path d="M-5 -8L-1.500 -44.500H1.500L5 -8Z" fill="#282a31" /></g>
    <circle r="12.300" fill="#1f2126" /><circle cx="-1.200" cy="-1.800" r="8.600" fill="#34373e" /><path d="M-8 -5A9.500 9.500 0 0 1 4 -8.700" fill="none" stroke="#6b7079" stroke-opacity="0.7" stroke-width="1.500" />
  </g>`;

/** The white plate's printing, the hood over the wheels with its four windows, the wheels, and the shade inside each window. */
export function sensusCounter(cf: number | undefined, uid: string): IndexArt {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const at = wheels(cf ?? 0);
  const { top, w, h } = R_WIN;
  const text = (s: string, x: number, y: number, size: number, len: number, weight: number, color: string) =>
    svg`<text x=${x} y=${y} font-size=${size} font-weight=${weight} fill=${color} textLength=${len} lengthAdjust="spacingAndGlyphs">${s}</text>`;
  const grad = (n: string, y1: number, y2: number, s: [number, string, number][]) =>
    svg`<linearGradient id=${id(n)} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1=${y1} y2=${y2}>${s.map(([o, c, a]) => svg`<stop offset=${o} stop-color=${c} stop-opacity=${a} />`)}</linearGradient>`;
  return {
    plate: svg`
      <path d="M660 566V716M1043 566V716" fill="none" stroke="#b9cde2" stroke-opacity="0.6" stroke-width="12" filter=${url('blur')} />
      <path d="M669 717H1034L1030 724H674Z" fill="#8f99a6" opacity="0.35" filter=${url('soft')} />
      <path d="M666 557H1037L1033.500 717H668.500Z" fill=${url('rHood')} />
      <path d="M666 557.500H1037" stroke="#fbfcfe" stroke-width="2.200" />
      <path d="M667 603.500H1036" stroke="#f4f8ff" stroke-width="1.800" /><path d="M668 683H1034.500" stroke="#c9ced6" stroke-opacity="0.8" stroke-width="1.400" />
      <path d="M667 558L669 716M1036 558L1033 716" fill="none" stroke="#aeb9c6" stroke-opacity="0.55" stroke-width="1.600" />
      ${R_XS.map((x) => {
        const l = x - w / 2;
        return svg`<path d=${`M${l - 4} ${top - 2}H${l + w + 4}L${l + w + 5} ${top + h + 3.5}H${l - 5}Z`} fill="#f8faff" /><path d=${`M${l - 4} ${top - 1.6}H${l + w + 4}`} stroke="#bfc7d4" stroke-width="1.400" />
          <rect x=${l} y=${top} width=${w} height=${h} fill="#bdb9ba" /><rect x=${l + 4.5} y=${top} width=${w - 6} height=${h} fill="#f3f1ee" />`;
      })}
      <g fill="none" stroke="#454852">${[962.5, 995].map((x) => svg`<ellipse cx=${x} cy="649.500" rx="8" ry="12.300" stroke-width="2.400" />`)}</g>
      ${rTestDial(R_TEST.half, [['1', 151, 29.5], ['/', 167, 29.5], ['2', 184, 29.5], ['F', 209, 29.5], ['O', 231, 29.5], ['O', 252.5, 29.5], ['T', 275, 29.5]], 133)}
      ${rTestDial(R_TEST.two, [['2', 183, 29.5], ['F', 210, 29.5], ['E', 233, 29.5], ['E', 255.5, 29.5], ['T', 278, 29.5]], 167)}
      <g transform=${`translate(${R_TEST.half.x} ${R_TEST.half.y})`} fill="none" stroke=${INK}>${around([['8', 138, 72], ['-', 128.5, 72], ['6', 118, 73], ['9', 105, 75.5]], 14, 1.8, true)}</g>
      <g font-family=${sans}>
        ${text('TEMP. COMP.', 919.5, 750.5, 16, 88.5, 700, '#cb3a55')} ${text('60°F. BASE', 926, 770, 16, 75, 700, '#cb3a55')}
        ${text('CUBIC', 919, 805.5, 35, 94, 300, INK)} ${text('FEET', 919.5, 840, 35, 85, 300, INK)} ${text('CL 175-250', 923, 873.5, 16.5, 88, 400, '#4a4d5a')}
      </g>`,
    moving: svg`${R_XS.map(
      (_, i) => svg`<g clip-path=${url(`win${i}`)}><g class=${`wheel-${i}`} data-pitch=${R_PITCH} transform=${wheelAt(at[i], R_PITCH)}><use href=${`#${id('strip')}`} x=${R_XS[i]} y=${R_Y} /></g></g>`,
    )}
      ${rTestHand(R_TEST.half, 'hand-half')} ${rTestHand(R_TEST.two, 'hand-two')}`,
    front: svg`${R_XS.map((x) => {
      const l = x - w / 2;
      return svg`<rect x=${l} y=${top} width=${w} height=${h} fill=${url('drum')} />
        <path d=${`M${l} ${top + h}V${top}H${l + w}V${top + h}`} fill="none" stroke="#3b3a40" stroke-opacity="0.5" stroke-width="1.500" /><path d=${`M${l + 4.4} ${top + 1}V${top + h}`} stroke="#5d5a5e" stroke-opacity="0.35" stroke-width="1.200" />`;
    })}`,
    defs: grad('rHood', 557, 717, [[0, '#dee4ed', 1], [0.285, '#e0e6ef', 1], [0.295, '#e8eefa', 1], [0.55, '#eaeef7', 1], [0.78, '#e2e5eb', 1], [0.795, '#d8dbe0', 1], [1, '#babdc2', 1]]),
    movingDefs: svg`${R_XS.map((x, i) => svg`<clipPath id=${id(`win${i}`)}><rect x=${x - w / 2} y=${top} width=${w} height=${h} /></clipPath>`)}
      <g id=${id('strip')} fill="none" stroke="#24252b" stroke-linejoin="round">${strip(R_PITCH, (n, y) => digit(n, 1.6, y, R_DIGIT, 1.7))}</g>`,
    frontDefs: grad('drum', top, top + h, [[0, '#2c2a2e', 0.5], [0.16, '#4a474a', 0.12], [0.45, '#4a474a', 0], [0.8, '#4a474a', 0.05], [1, '#2c2a2e', 0.3]]),
  };
}

/** The four pointer dials on the same plate. */
export function sensusDials(cf: number | undefined): IndexArt {
  const place = 'translate(858.500 719) scale(1.200) translate(-1100 -641)';
  const { face, hands } = pointerDials(cf);
  return { plate: svg`<g transform=${place}>${face}</g>`, moving: svg`<g transform=${place}>${hands}</g>` };
}

// ---- moving either ----------------------------------------------------------------------------------------

/** Set the index to a reading (cubic feet): the wheels' digits or the four hands. `alpha` fades them. */
export function applyIndex(root: ParentNode, index: GasIndex, cubicFeet: number, alpha = 1): void {
  const at = index === 'counter' ? wheels(cubicFeet) : undefined;
  for (let i = 0; i < 4; i++) {
    const el = root.querySelector<SVGGElement>(at ? `.wheel-${i}` : `.hand-d${i}`);
    if (!el) continue;
    el.setAttribute('transform', at ? wheelAt(at[i], Number(el.dataset.pitch)) : `rotate(${dialAngle(cubicFeet, i).toFixed(2)} ${DIAL_XS[i]} ${DIAL_Y})`);
    el.setAttribute('opacity', alpha.toFixed(3));
  }
}

/** Spin the test dials (degrees). The number-wheel index's turn counterclockwise, as the arrows printed on them say. */
export function applyTestDials(root: ParentNode, index: GasIndex, halfDeg: number, twoDeg: number): void {
  const turn = (deg: number, at: { x: number; y: number }) => (index === 'counter' ? `rotate(${(-deg).toFixed(2)})` : `rotate(${deg.toFixed(2)} ${at.x} ${at.y})`);
  root.querySelector('.hand-half')?.setAttribute('transform', turn(halfDeg, TEST.half));
  root.querySelector('.hand-two')?.setAttribute('transform', turn(twoDeg, TEST.two));
}
