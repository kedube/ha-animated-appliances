import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { t } from '../../i18n';
import { counterDefs, counterIndex, pointerDials, sensusCounter, sensusDials, type GasIndex } from './faces';
import { SENSUS_REF, SENSUS_VB, renderSensus } from './sensus';

/** The meters drawn: a Sensus R-275 under a clear Itron cover, or a Honeywell / American Meter AC-250. */
export type GasModel = 'r275' | 'ac250';

export interface GasView {
  model: GasModel;
  /** Register in cubic feet (drives the number wheels or the four pointer dials). */
  cubicFeet?: number;
  index: GasIndex;
  /** Show an Itron ERT radio module around the AC-250's index (the R-275 always has its Itron cover). */
  ert: boolean;
  serial: string;
  dark: boolean;
  /** Render in reference-photo space for alignment checks. */
  trace?: boolean;
}

/*
 * The AC-250: traced from a straight-on photo of one (2214×1652). The photographed
 * unit had the tall remote-disconnect top cover; this drawing uses the
 * standard, shorter top cover. The stage transform fits it into the card.
 */
const AC_REF = { w: 2214, h: 1652 };
const VB: [number, number] = [460, 340];
export const GAS_REFS: Record<GasModel, { w: number; h: number }> = { r275: SENSUS_REF, ac250: AC_REF };
/** The stage each meter is drawn on. */
export const GAS_VB: Record<GasModel, [number, number]> = { r275: SENSUS_VB, ac250: VB };
const S = 0.19;
const TX = 160 - 1120 * S;
const TY = 325 - 1600 * S;

const sans = 'Helvetica, Arial, sans-serif';

function screw(x: number, y: number, r = 15): SVGTemplateResult {
  return svg`<g>
    <circle cx=${x} cy=${y} r=${r} fill="#2f3638" />
    <circle cx=${x - r * 0.25} cy=${y - r * 0.25} r=${r * 0.8} fill="#4a5457" />
    <path d=${`M${x - r * 0.55} ${y} H${x + r * 0.55} M${x} ${y - r * 0.55} V${y + r * 0.55}`} stroke="#1c2122" stroke-width=${r * 0.22} stroke-linecap="round" />
  </g>`;
}

/** The bright cross-head screws that hold the number-wheel index. */
function steelScrew(x: number, y: number): SVGTemplateResult {
  return svg`<g>
    <circle cx=${x + 1} cy=${y + 2} r="10.5" fill="#6f7a84" opacity="0.45" />
    <circle cx=${x} cy=${y} r="9.5" fill="#a9b8c1" />
    <circle cx=${x - 1.5} cy=${y - 2} r="6.8" fill="#dfe8ec" />
    <path d=${`M${x - 5} ${y}H${x + 5}M${x} ${y - 5}V${y + 5}`} stroke="#44606e" stroke-width="3" stroke-linecap="round" />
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
  if (v.model === 'r275') return renderSensus(v, v.index === 'counter' ? sensusCounter(v.cubicFeet, uid) : sensusDials(v.cubicFeet), uid);
  return renderAc250(v, uid);
}

function renderAc250(v: GasView, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const cf = v.cubicFeet;
  const dials = v.index === 'dials' ? pointerDials(cf) : undefined;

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
    ${dials ? svg`${dials.face} ${dials.hands} ${screw(927, 690, 8)} ${screw(1285, 690, 8)}` : svg`${counterIndex(cf, uid)} ${steelScrew(921, 636)} ${steelScrew(1285, 636)}`}
    <rect x="905" y="530" width="395" height="222" rx="6" fill=${url('glass')} opacity=${dials ? 1 : 0.3} />
    <rect x="890" y="514" width="420" height="254" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="3" />

    <!-- tamper seals -->
    <circle cx="845" cy="695" r="23" fill="#b3261e" /><circle cx="838" cy="688" r="9" fill="#ff8a80" opacity="0.55" />
    <circle cx="1355" cy="576" r="23" fill="#b3261e" /><circle cx="1348" cy="569" r="9" fill="#ff8a80" opacity="0.55" />
    ${screw(845, 585, 10)} ${screw(1355, 690, 10)}
  `;

  return html`<svg viewBox=${v.trace ? `0 0 ${AC_REF.w} ${AC_REF.h}` : `0 0 ${VB[0]} ${VB[1]}`}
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
      ${dials ? null : counterDefs(uid)}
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

