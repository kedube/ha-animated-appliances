import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { t } from '../../i18n';

/** Honeywell / American Meter AC-250 diaphragm gas meter. */
export interface GasView {
  /** Register in cubic feet (drives the four pointer dials). */
  cubicFeet?: number;
  /** Show an Itron ERT radio module around the index. */
  ert: boolean;
  serial: string;
  dark: boolean;
  /** Render in reference-photo space for alignment checks. */
  trace?: boolean;
}

/*
 * Traced from a straight-on photo of an AC-250 (2214×1652). The photographed
 * unit had the tall remote-disconnect top cover; this drawing uses the
 * standard, shorter top cover. The stage transform fits it into the card.
 */
export const GAS_REF = { w: 2214, h: 1652 };
export const VB: [number, number] = [460, 340];
const S = 0.19;
const TX = 160 - 1120 * S;
const TY = 325 - 1600 * S;

// Index geometry (photo px)
const DIAL_Y = 612;
const DIAL_R = 33;
const DIAL_XS = [990, 1065, 1140, 1213];
/** Cubic feet per digit on each dial (its label is the volume per revolution). */
const PLACES = [100_000, 10_000, 1_000, 100];
/** Adjacent dials are geared to turn in opposite directions; the right-hand one turns clockwise. */
const CLOCKWISE = [false, true, false, true];
const dialAngle = (cf: number, i: number) => (CLOCKWISE[i] ? 1 : -1) * ((cf / PLACES[i]) % 10) * 36;
export const TEST = { half: { x: 968, y: 708 }, two: { x: 1050, y: 708 } };
const TEST_R = 30;

const sans = 'Helvetica, Arial, sans-serif';

/** One pointer dial. `cw` = numbers increase clockwise. The hand is turned with applyDials(). */
function dial(i: number, cx: number, cy: number, cf: number | undefined, cw: boolean, label: string): SVGTemplateResult {
  const parts: SVGTemplateResult[] = [];
  for (let i = 0; i < 10; i++) {
    const a = ((cw ? i : -i) * 36 - 90) * (Math.PI / 180);
    const nx = cx + Math.cos(a) * (DIAL_R - 9.5);
    const ny = cy + Math.sin(a) * (DIAL_R - 9.5);
    parts.push(svg`<text x=${nx.toFixed(1)} y=${(ny + 4).toFixed(1)} font-size="11" text-anchor="middle" fill="#2a2d30" font-family=${sans}>${i}</text>`);
    parts.push(svg`<line x1=${(cx + Math.cos(a) * (DIAL_R - 3.5)).toFixed(1)} y1=${(cy + Math.sin(a) * (DIAL_R - 3.5)).toFixed(1)}
      x2=${(cx + Math.cos(a) * DIAL_R).toFixed(1)} y2=${(cy + Math.sin(a) * DIAL_R).toFixed(1)} stroke="#2a2d30" stroke-width="1.4" />`);
  }
  const angle = cf === undefined ? 0 : dialAngle(cf, i);
  return svg`<g>
    <circle cx=${cx} cy=${cy} r=${DIAL_R} fill="none" stroke="#2a2d30" stroke-opacity="0.45" stroke-width="1.6" />
    ${parts}
    <g class=${`hand-d${i}`} transform=${`rotate(${angle.toFixed(2)} ${cx} ${cy})`}>
      <path d=${`M${cx - 4} ${cy + 7} L${cx - 1.2} ${cy - DIAL_R + 7} L${cx + 1.2} ${cy - DIAL_R + 7} L${cx + 4} ${cy + 7} Z`} fill="#111315" />
    </g>
    <circle cx=${cx} cy=${cy} r="6.5" fill="#111315" />
    <text x=${cx} y=${cy - DIAL_R - 8} font-size="11.5" text-anchor="middle" fill="#2a2d30" font-family=${sans} letter-spacing="0.3">${label}</text>
  </g>`;
}

function testDial(cx: number, cy: number, cls: string, label: string): SVGTemplateResult {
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
    <g class=${cls} transform=${`rotate(0 ${cx} ${cy})`}>
      <path d=${`M${cx - 3.4} ${cy + 6} L${cx} ${cy - TEST_R + 6} L${cx + 3.4} ${cy + 6} Z`} fill="#111315" />
    </g>
    <circle cx=${cx} cy=${cy} r="5" fill="#111315" />
    <text x=${cx} y=${cy + TEST_R + 14} font-size="10" text-anchor="middle" fill="#2a2d30" font-family=${sans}>${label}</text>
  </g>`;
}

function screw(x: number, y: number, r = 15): SVGTemplateResult {
  return svg`<g>
    <circle cx=${x} cy=${y} r=${r} fill="#2f3638" />
    <circle cx=${x - r * 0.25} cy=${y - r * 0.25} r=${r * 0.8} fill="#4a5457" />
    <path d=${`M${x - r * 0.55} ${y} H${x + r * 0.55} M${x} ${y - r * 0.55} V${y + r * 0.55}`} stroke="#1c2122" stroke-width=${r * 0.22} stroke-linecap="round" />
  </g>`;
}

function hub(cx: number, uid: string): SVGTemplateResult {
  const url = (n: string) => `url(#${uid}-${n})`;
  return svg`<g>
    <!-- service pipe and swivel nut -->
    <rect x=${cx - 42} y="-220" width="84" height="370" fill=${url('pipe')} />
    <rect x=${cx - 42} y="-40" width="84" height="10" fill="#000" opacity="0.25" />
    <path d=${`M${cx - 70} 150 H${cx + 70} L${cx + 80} 180 L${cx + 70} 210 H${cx - 70} L${cx - 80} 180 Z`} fill=${url('nut')} stroke="#4c5357" stroke-width="2" />
    <path d=${`M${cx - 28} 150 V210 M${cx + 28} 150 V210`} stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" />
    <!-- threaded spud on top of the hub boss -->
    <rect x=${cx - 54} y="210" width="108" height="36" fill=${url('nut')} />
    ${[0, 1, 2].map((i) => svg`<rect x=${cx - 54} y=${216 + i * 9} width="108" height="3" fill="#000" opacity="0.18" />`)}
    <!-- hub boss, cast as part of the top cover's side lobe -->
    <path d=${`M${cx - 88} 252 H${cx + 88} V320 H${cx - 88} Z`} fill=${url('paintH')} />
    <ellipse cx=${cx} cy="252" rx="88" ry="11" fill="#86939a" />
    <ellipse cx=${cx} cy="250" rx="56" ry="7" fill="#000" opacity="0.2" />
  </g>`;
}

export function renderGasMeter(v: GasView, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const cf = v.cubicFeet;
  // Each dial's label is the volume for one full turn, so every number on the
  // "1,000" dial is 100 ft³ and the four dials read out CCF directly.
  const labels = ['1,000,000', '100,000', '10,000', '1,000'];

  // Lower body: the big front cover, wider than the top, with bulging sides
  // and large rounded bottom corners.
  const coverPath = `M780 800 Q728 800 718 852 C700 950 690 1150 692 1300 C694 1450 722 1562 832 1594
    H1410 C1522 1562 1548 1450 1550 1300 C1552 1150 1542 950 1524 852 Q1512 800 1462 800 Z`;
  const casePath = `M770 788 Q714 788 704 846 C684 950 674 1150 676 1302 C678 1462 708 1578 828 1610
    H1414 C1536 1578 1564 1462 1566 1302 C1568 1150 1558 950 1538 846 Q1526 788 1472 788 Z`;
  const topPath = `M776 490 V372 Q776 296 852 296 H1414 Q1490 296 1490 372 V490 Z`;

  const meter = svg`
    <ellipse cx="1120" cy="1618" rx="560" ry="40" fill=${url('shadow')} />
    ${hub(848, uid)} ${hub(1392, uid)}

    <!-- top cover: three rounded lobes split by two shallow grooves -->
    <path d=${topPath} fill=${url('paintH')} />
    <path d=${topPath} fill=${url('paintV')} />
    <path d=${topPath} fill=${url('lobes')} />
    <path d="M938 316 Q946 306 954 316 V488 H938 Z" fill="#000" opacity="0.22" />
    <path d="M1284 316 Q1292 306 1300 316 V488 H1284 Z" fill="#000" opacity="0.22" />
    <path d="M956 318 V486 M1302 318 V486" stroke="#fff" stroke-opacity="0.18" stroke-width="4" />
    <path d="M820 308 Q846 298 900 300 M990 300 H1250 M1338 300 Q1390 298 1440 308" stroke="#fff" stroke-opacity="0.4" stroke-width="5" stroke-linecap="round" />

    <!-- flange where the top cover bolts to the case -->
    <rect x="742" y="470" width="756" height="36" rx="8" fill=${url('paintH')} />
    <path d="M748 474 H1492" stroke="#fff" stroke-opacity="0.25" stroke-width="3" />
    <path d="M748 504 H1492" stroke="#000" stroke-opacity="0.3" stroke-width="3" />
    ${screw(975, 462, 12)} ${screw(1278, 462, 12)}

    <!-- waist holding the index -->
    <path d="M772 506 H1478 V800 H772 Z" fill=${url('paintH')} />
    <path d="M772 506 H1478 V800 H772 Z" fill="#000" opacity="0.08" />
    <path d="M820 540 H886 V760 H820 Q808 650 820 540 Z" fill="#000" opacity="0.12" />
    <path d="M1314 540 H1380 Q1392 650 1380 760 H1314 Z" fill="#000" opacity="0.12" />

    <!-- case lip and front cover -->
    <path d=${casePath} fill="#3b4447" />
    <path d=${coverPath} fill=${url('paintH')} />
    <path d=${coverPath} fill=${url('paintV')} />
    <path d=${coverPath} fill=${url('gloss')} />
    ${[
      [930, 802],
      [1310, 802],
      [722, 1016],
      [1517, 1016],
      [702, 1380],
      [1532, 1380],
      [936, 1556],
      [1302, 1556],
    ].map(([x, y]) => screw(x, y))}

    <!-- raised badge with the nameplate -->
    <rect x="815" y="885" width="312" height="338" rx="26" fill="#fff" opacity="0.06" />
    <rect x="815" y="885" width="312" height="338" rx="26" fill="none" stroke="#000" stroke-opacity="0.25" stroke-width="3" />
    <path d="M840 888 H1100" stroke="#fff" stroke-opacity="0.2" stroke-width="3" />
    <circle cx="848" cy="1128" r="5" fill="#1d2224" /><circle cx="1100" cy="1128" r="5" fill="#1d2224" />
    <g>
      <rect x="830" y="904" width="286" height="146" rx="10" fill="#c4cac9" />
      <path d="M840 904 H1106 Q1116 904 1116 914 V986 H830 V914 Q830 904 840 904 Z" fill="#203f8c" />
      <text x="846" y="944" font-family=${sans} font-weight="800" font-size="30" fill="#f2f5fa">AC-250</text>
      <text x="972" y="944" font-family=${sans} font-weight="800" font-size="25" fill="#f2f5fa">MAOP 5 PSI</text>
      <text x="972" y="964" font-family=${sans} font-weight="700" font-size="11" fill="#dfe6f2">250 C.F.H. @ 1/2" DIFF.</text>
      <text x="972" y="980" font-family=${sans} font-weight="700" font-size="11" fill="#dfe6f2">ANSI CLASS 250</text>
      <text x="846" y="976" font-family=${sans} font-weight="700" font-size="13" fill="#dfe6f2">American Meter</text>
      <circle cx="846" cy="1002" r="6" fill="#8d9493" /><circle cx="1100" cy="1002" r="6" fill="#8d9493" />
      <text x="973" y="1036" text-anchor="middle" font-family=${sans} font-weight="700" font-size="34" letter-spacing="3"
        fill="#aab1b0" stroke="#7f8786" stroke-width="0.8">${v.serial}</text>
    </g>

    <!-- index: chrome frame, dial face and clear cover -->
    ${v.ert
      ? svg`<g>
          <rect x="866" y="494" width="468" height="300" rx="26" fill="#40474c" />
          <rect x="866" y="494" width="468" height="300" rx="26" fill="none" stroke="#5f686e" stroke-width="3" />
          <rect x="1010" y="772" width="180" height="18" rx="3" fill="#eceeed" />
          <text x="1018" y="786" font-family=${sans} font-weight="800" font-size="13" fill="#1d2023">ERT</text>
          <g fill="#1d2023">${Array.from({ length: 26 }, (_, i) => svg`<rect x=${1052 + i * 5} y="775" width=${i % 3 ? 2 : 3} height="12" />`)}</g>
        </g>`
      : null}
    <rect x="885" y="510" width="430" height="262" rx="16" fill=${url('chrome')} />
    <rect x="885" y="510" width="430" height="262" rx="16" fill="none" stroke="#6e7472" stroke-width="2" />
    <rect x="905" y="530" width="395" height="222" rx="6" fill="#e3e8e7" />
    <text x="924" y="552" font-family=${sans} font-size="10" fill="#555b5a">8424</text>
    <text x="1288" y="552" text-anchor="end" font-family=${sans} font-size="10" fill="#555b5a">CU FT PER REV</text>
    ${DIAL_XS.map((x, i) => dial(i, x, DIAL_Y, cf, CLOCKWISE[i], labels[i]))}
    ${testDial(TEST.half.x, TEST.half.y, 'hand-half', '½ CU FT')}
    ${testDial(TEST.two.x, TEST.two.y, 'hand-two', '2 CU FT')}
    <text x="1182" y="702" text-anchor="middle" font-family=${sans} font-size="27" fill="#3a3f42">CUBIC</text>
    <text x="1182" y="731" text-anchor="middle" font-family=${sans} font-size="27" fill="#3a3f42">FEET</text>
    ${screw(927, 690, 8)} ${screw(1285, 690, 8)}
    <rect x="905" y="530" width="395" height="222" rx="6" fill=${url('glass')} />
    <rect x="890" y="514" width="420" height="254" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="3" />

    <!-- tamper seals -->
    <circle cx="845" cy="695" r="23" fill="#b3261e" /><circle cx="838" cy="688" r="9" fill="#ff8a80" opacity="0.55" />
    <circle cx="1355" cy="576" r="23" fill="#b3261e" /><circle cx="1348" cy="569" r="9" fill="#ff8a80" opacity="0.55" />
    ${screw(845, 585, 10)} ${screw(1355, 690, 10)}
  `;

  return html`<svg viewBox=${v.trace ? `0 0 ${GAS_REF.w} ${GAS_REF.h}` : `0 0 ${VB[0]} ${VB[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label=${t('American Meter AC-250 gas meter')}>
    <defs>
      <linearGradient id=${id('paintH')} x1="0" x2="1">
        <stop offset="0" stop-color="#4c575b" />
        <stop offset="0.12" stop-color="#6c787c" />
        <stop offset="0.38" stop-color="#7d898d" />
        <stop offset="0.62" stop-color="#6f7b7f" />
        <stop offset="0.9" stop-color="#535e61" />
        <stop offset="1" stop-color="#40494c" />
      </linearGradient>
      <linearGradient id=${id('paintV')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.14" />
        <stop offset="0.3" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id=${id('gloss')} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.45" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.55" stop-color="#fff" stop-opacity="0.08" />
        <stop offset="0.62" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${id('lobes')} x1="776" x2="1490" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" stop-opacity="0.18" />
        <stop offset="0.07" stop-color="#fff" stop-opacity="0.12" />
        <stop offset="0.2" stop-color="#000" stop-opacity="0" />
        <stop offset="0.235" stop-color="#000" stop-opacity="0.16" />
        <stop offset="0.27" stop-color="#fff" stop-opacity="0.1" />
        <stop offset="0.5" stop-color="#fff" stop-opacity="0.03" />
        <stop offset="0.71" stop-color="#000" stop-opacity="0.06" />
        <stop offset="0.72" stop-color="#000" stop-opacity="0.16" />
        <stop offset="0.76" stop-color="#fff" stop-opacity="0.08" />
        <stop offset="0.93" stop-color="#000" stop-opacity="0.05" />
        <stop offset="1" stop-color="#000" stop-opacity="0.22" />
      </linearGradient>
      <linearGradient id=${id('chrome')} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f3f5f4" />
        <stop offset="0.4" stop-color="#a9afad" />
        <stop offset="0.6" stop-color="#e2e5e4" />
        <stop offset="1" stop-color="#8f9593" />
      </linearGradient>
      <linearGradient id=${id('glass')} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.4" />
        <stop offset="0.35" stop-color="#fff" stop-opacity="0.05" />
        <stop offset="0.7" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${id('pipe')} x1="0" x2="1">
        <stop offset="0" stop-color="#2d3135" />
        <stop offset="0.3" stop-color="#6b7177" />
        <stop offset="0.5" stop-color="#8a9096" />
        <stop offset="1" stop-color="#2a2e32" />
      </linearGradient>
      <linearGradient id=${id('nut')} x1="0" x2="1">
        <stop offset="0" stop-color="#6d747a" />
        <stop offset="0.5" stop-color="#c8cdd1" />
        <stop offset="1" stop-color="#5f666c" />
      </linearGradient>
      <radialGradient id=${id('shadow')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${v.dark ? 0.6 : 0.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${v.trace ? meter : svg`<g transform=${`translate(${TX} ${TY}) scale(${S})`}>${meter}</g>`}
  </svg>`;
}

/** Point the four register dials at a reading (cubic feet); `alpha` fades the hands. */
export function applyDials(root: ParentNode, cubicFeet: number, alpha = 1): void {
  for (let i = 0; i < 4; i++) {
    const el = root.querySelector(`.hand-d${i}`);
    if (!el) continue;
    el.setAttribute('transform', `rotate(${dialAngle(cubicFeet, i).toFixed(2)} ${DIAL_XS[i]} ${DIAL_Y})`);
    el.setAttribute('opacity', alpha.toFixed(3));
  }
}

/** Spin the test dials (degrees). */
export function applyTestDials(root: ParentNode, halfDeg: number, twoDeg: number): void {
  root.querySelector('.hand-half')?.setAttribute('transform', `rotate(${halfDeg.toFixed(2)} ${TEST.half.x} ${TEST.half.y})`);
  root.querySelector('.hand-two')?.setAttribute('transform', `rotate(${twoDeg.toFixed(2)} ${TEST.two.x} ${TEST.two.y})`);
}
