import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { t } from '../../i18n';
import { stamped } from './digits';

/**
 * Sensus R-275 diaphragm gas meter with a clear Itron cover over its index, seen straight on. Traced from photos of
 * an installed one: coordinates are the photo's, levelled, and every shape is drawn evenly about the meter's middle.
 * The paint's colours are sampled from the photo; its moss, rust and scratches, and the utility's label, are left out.
 */
export interface SensusBody {
  serial: string;
  dark: boolean;
  /** Render in the reference photo's space, for alignment checks. */
  trace?: boolean;
}
/** What the index holds, in the three layers it's drawn in: printed on the plate, moving, and over the glass. */
export interface IndexArt {
  plate: SVGTemplateResult;
  moving: SVGTemplateResult;
  front?: SVGTemplateResult;
  /** What each of the three refers to. */
  defs?: SVGTemplateResult;
  movingDefs?: SVGTemplateResult;
  frontDefs?: SVGTemplateResult;
}

export const SENSUS_REF = { w: 1660, h: 1850 };
export const SENSUS_VB: [number, number] = [460, 372];
const S = 0.245;
const STAGE = `translate(${(14 - 355 * S).toFixed(2)} ${(2 - 268 * S).toFixed(2)}) scale(${S})`;

/** The meter's middle. The index stands nearer the camera, so the photo shows it a little to the right: it's drawn centred. */
const MID = 845;
const COVER_MID = 859;

type Pt = [number, number];

/** A smooth line through points (Catmull–Rom, as Béziers). */
function through(p: Pt[], move = true): string {
  const n = (v: number) => v.toFixed(1);
  let d = move ? `M${n(p[0][0])} ${n(p[0][1])}` : `L${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
    d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`;
  }
  return d;
}
/** A closed outline from runs of points down its left side (each [distance from the middle, y]), mirrored up the right. */
function outline(mid: number, ...runs: Pt[][]): string {
  const left = runs.map((r) => r.map(([w, y]): Pt => [mid - w, y]));
  const right = runs.map((r) => r.map(([w, y]): Pt => [mid + w, y]).reverse()).reverse();
  return `${[...left, ...right].map((r, i) => through(r, i === 0)).join('')}Z`;
}

/** The upper casting: its rounded shoulders, its nearly upright sides, and the flare down to the flange. */
const HOUSING = outline(MID, [
  [386, 570], [404, 573], [417, 581], [427, 597], [434, 620], [444, 670], [450, 725], [455, 790], [459, 840], [466, 868], [476, 890], [482, 912], [484, 949],
]);
/** The lower casting, down to its foot. */
const BODY = outline(MID, [
  [443, 975], [436, 1015], [430, 1060], [421, 1150], [413, 1250], [405, 1350], [395, 1435], [382, 1487], [361, 1530], [333, 1573], [300, 1618], [273, 1652], [260, 1684], [254, 1720], [249, 1747], [240, 1753],
]);
/** The clear cover's front rim, then the dome of its back shell behind it. */
const RIM = outline(
  COVER_MID,
  [[0, 477], [40, 478], [80, 483], [120, 491], [160, 503], [187, 514], [200, 522], [208, 531], [213, 542], [216, 553], [220, 563], [228, 573], [240, 581], [254, 587.5], [262, 595], [266, 607], [266, 616]],
  [[261, 822], [259, 834], [250, 845], [238, 851.5], [226, 860], [217, 870], [211, 882], [203, 892], [194, 898], [180, 902], [150, 905.5]],
);
const DOME = outline(COVER_MID, [[0, 431], [60, 434], [120, 446], [160, 459], [171, 468], [177, 484], [182, 498], [191, 510], [204, 522], [204, 540]]);
/** Inside the rim's upper edge, down to the index plate: what shows through the clear cover above it. */
const WINDOW = outline(COVER_MID, [[0, 487], [40, 488], [80, 493], [120, 501.5], [160, 514], [184, 524], [196, 533], [203, 545], [205, 560], [205, 575]]);
/** The white index plate, with its scooped corners. */
const PLATE = outline(
  COVER_MID,
  [[190, 560], [198, 561], [201, 570], [206, 583], [216, 593], [231, 599], [240, 604], [243, 615]],
  [[240, 836], [232, 844], [218, 853], [207, 866], [199, 879], [188, 883]],
);
/** The index's dark base, behind the cover's lower edge. */
const BASE = outline(COVER_MID, [[232, 850], [232, 890], [226, 905], [214, 915], [198, 918]]);

const PIPE = 'M497.500 230C498 265 499 295 504 320 510 345 517 362 520 392 523 410 525 425 525 446H620C619 410 615 385 611 362 607 335 601 305 600 280 599.500 262 600 245 600 230Z';
const NUT =
  'M526 442H614C630 446 641 453 643 466 646 478 647 488 647 497 651 501 652.500 508 652 516 650 527 641 537 633 539 610 516 526 514 508 537 498 536 487 530 485 524 484 514 487 503 490.500 497L490 469C492 455 508 446 526 442Z';

/** A service swivel, its union nut on the meter's brass spud, and the boss under it (the left one; the right is its mirror image). */
function union(url: (n: string) => string): SVGTemplateResult {
  // Lumpy under its paint: each hollow is dark, with a light upper lip.
  const cast = (d: string) => svg`<path d=${d} transform="translate(0 -1.500)" fill="#eef3fa" filter=${url('hammer')} opacity="0.13" /><path d=${d} fill="#10151b" filter=${url('hammer')} opacity="0.17" />`;
  return svg`<g>
    <g>
      <path d=${PIPE} fill=${url('pipe')} />
      <g clip-path=${url('pipeClip')}>
        <path d="M498 230H540C536 280 540 320 560 352L500 340Z" fill="#20262d" opacity="0.42" filter=${url('shade')} />
        <path d="M500 318C520 338 560 352 618 346V378C585 392 545 396 512 400Z" fill="#12171d" opacity="0.8" filter=${url('shade')} />
        <path d="M578 235C580 285 585 310 594 335" fill="none" stroke="#9ba4b0" stroke-opacity="0.35" stroke-width="16" filter=${url('blur')} />
        <path d="M568 412Q566 428 564 446M586 420Q586 434 585 446" fill="none" stroke="#e6e9f0" stroke-opacity="0.62" stroke-width="13" filter=${url('blur')} />
        ${cast(PIPE)}
        <path d=${PIPE} fill="none" stroke="#1f242b" stroke-opacity="0.42" stroke-width="6" filter=${url('soft')} />
      </g>
    </g>
    <!-- the spud: dark thread, then the turned band that catches the light -->
    <path d="M500 512H640V536H509Z" fill="#120f0c" />
    <path d="M514 522Q568 513 634 524V537Q575 529 511 537Z" fill=${url('brass')} opacity="0.85" />
    <path d="M509 535Q570 527 636 535L638 548H506Z" fill=${url('brass')} />
    <path d="M511 534.500Q570 526.500 636 534.500" fill="none" stroke="#5d584a" stroke-opacity="0.5" stroke-width="1.600" filter=${url('soft')} />
    <path d="M491 555Q492 550 500 547 565 533 642 551 647 553 647 558V576H491Z" fill=${url('boss')} />
    <path d="M492 554Q500 547 512 545 570 535 640 550" fill="none" stroke="#e2eaf2" stroke-opacity="0.5" stroke-width="2" filter=${url('soft')} />
    <!-- the nut: lit front face, shaded side faces, flared skirt -->
    <path d=${NUT} fill=${url('nut')} />
    <g clip-path=${url('nutClip')}>
      <path d="M485 497Q565 478 652 496V545H485Z" fill=${url('skirt')} />
      ${cast(NUT)}
      <path d="M489 499Q565 480 650 497" fill="none" stroke="#dbe4f0" stroke-opacity="0.4" stroke-width="4" filter=${url('soft')} />
      <path d="M526 440V488M590 440V488" stroke="#d5deea" stroke-opacity="0.5" stroke-width="3" filter=${url('soft')} />
      <path d="M484 446Q565 434 652 448" fill="none" stroke="#e1e9f3" stroke-opacity="0.35" stroke-width="6" filter=${url('blur')} />
      <path d=${NUT} fill="none" stroke="#2a3038" stroke-opacity="0.38" stroke-width="5" filter=${url('soft')} />
      <path d="M484 526Q498 512 512 512 568 503 628 511 645 516 654 530L640 545H490Z" fill="#0f0c0b" filter=${url('soft')} />
    </g>
  </g>`;
}

/** A flange bolt in its pocket, on the boss that carries it down through the flange (the left one). */
function bolt(url: (n: string) => string): SVGTemplateResult {
  return svg`<g>
    <path d="M494 949C494 885 512 846 543 846S594 885 596 949Z" fill=${url('pocket')} filter=${url('blur')} />
    <path d="M497 949V911Q498 903.500 506 903.500H576Q585 903.500 586 911V949Z" fill=${url('lug')} filter=${url('soft')} />
    <path d="M497 912V949M586 912V949" stroke="#5b6b79" stroke-opacity="0.4" stroke-width="5" filter=${url('blur')} />
    <path d="M500 905H584" stroke="#d5e0ec" stroke-opacity="0.75" stroke-width="2" filter=${url('soft')} />
    <path d="M543 908V946" stroke="#c9d3dc" stroke-opacity="0.6" stroke-width="3.400" filter=${url('soft')} />
    <ellipse cx="538" cy="903" rx="27" ry="3.600" fill="#1c2124" opacity="0.65" filter=${url('soft')} />
    <path d="M517 888Q518 881.500 525 881H552Q559 881.500 560 888V901Q539 906 517 901Z" fill=${url('steel')} />
    <path d="M518.500 888Q539 892 558.500 888" fill="none" stroke="#2a2b2c" stroke-opacity="0.45" stroke-width="1.500" />
    <path d="M521 885Q539 881 556 885" fill="none" stroke="#f3f6f8" stroke-opacity="0.8" stroke-width="2.400" filter=${url('soft')} />
  </g>`;
}

/** The flange's lower edge drops round each bolt's lug. */
function lug(x: number, w: number, bottom: number, url: (n: string) => string): SVGTemplateResult {
  const h = w / 2;
  return svg`<g>
    <path d=${`M${x - h - 14} 980Q${x - h - 2} 983 ${x - h} ${bottom - 14}Q${x - h + 2} ${bottom} ${x - h + 14} ${bottom}H${x + h - 14}Q${x + h - 2} ${bottom} ${x + h} ${bottom - 14}Q${x + h + 2} 983 ${x + h + 14} 980Z`}
      transform="translate(0 9)" fill="#1d2224" opacity="0.5" filter=${url('blur')} />
    <path d=${`M${x - h - 12} 978Q${x - h - 1} 983 ${x - h} ${bottom - 14}Q${x - h + 2} ${bottom} ${x - h + 14} ${bottom}H${x + h - 14}Q${x + h - 2} ${bottom} ${x + h} ${bottom - 14}Q${x + h + 1} 983 ${x + h + 12} 978V953H${x - h - 12}Z`}
      fill=${url('flange')} />
    <path d=${`M${x - h * 0.2} 957V${bottom - 5}`} stroke="#aab6bf" stroke-opacity="0.36" stroke-width="7" filter=${url('soft')} />
    <path d=${`M${x + h * 0.62} 960V${bottom - 6}`} stroke="#3c4549" stroke-opacity="0.4" stroke-width="9" filter=${url('blur')} />
  </g>`;
}

const sans = "'Helvetica Neue', Helvetica, Arial, sans-serif";
/** Lettering set to the length it has on the meter, whatever the device's font. */
const line = (s: string, x: number, y: number, size: number, len: number, weight = 700) =>
  svg`<text x=${x} y=${y} font-size=${size} font-weight=${weight} textLength=${len} lengthAdjust="spacingAndGlyphs">${s}</text>`;

/** The aluminium nameplate, its red field printed round the stamped values. */
function nameplate(serial: string, url: (n: string) => string): SVGTemplateResult {
  const n = serial.length;
  const pitch = Math.min(28.7, 236 / n);
  // The maker's name: squared letters four units thick, three bars stacked over the E.
  const s = (x: number) => `M${x + 16.500} 1069.200H${x + 1.700}V1075.200H${x + 14.800}V1081.200H${x}`;
  return svg`<g>
    <rect x="697" y="1040" width="302" height="143" rx="10" fill="#20272b" opacity="0.4" filter=${url('soft')} />
    <rect x="697" y="1038" width="302" height="143" rx="10" fill=${url('aluminium')} />
    <rect x="697" y="1038" width="302" height="143" rx="10" fill="#fff" filter=${url('brushed')} opacity="0.55" />
    <rect x="698" y="1039" width="300" height="141" rx="9" fill="none" stroke="#f4f7f8" stroke-opacity="0.75" stroke-width="1.600" />
    <path d="M709 1044H847.500V1076.500H992V1139H703V1050Q703 1044 709 1044Z" fill=${url('red')} />
    <rect x="729.500" y="1099.500" width="53" height="17" fill="#c3c6ca" /><rect x="940" y="1079.500" width="46.500" height="17" fill="#d6d8db" />
    <rect x="886.500" y="1099.500" width="60" height="17" fill="#cfd1d4" /><rect x="706.500" y="1120" width="49" height="17" fill="#c0c3c8" />
    <g fill="#d8cdd6" font-family=${sans}>
      ${line('Assembled in Mexico', 761, 1051.500, 7.800, 84, 500)}
      ${line('accuWAVE™ Diaphragm', 713, 1096.500, 8.600, 110, 500)}
      ${line('CL', 916.500, 1092, 12.500, 18.500)}${line('CFH', 786.500, 1112.500, 12.500, 28)}
      ${line('MAOP', 841.500, 1112.500, 12.500, 41)}${line('PSI', 949.500, 1112.500, 12.500, 24)}
      ${line('TEMP.', 762, 1133.500, 12.500, 41)}${line('COMP.', 815, 1133.500, 12.500, 44)}${line('60°F', 871, 1133.500, 12.500, 32)}${line('BASE', 914, 1133.500, 12.500, 38)}
    </g>
    <path d=${`${s(709)}M746 1069.200H731.700V1081.200H746M731.700 1075.200H746M752 1083V1069.200H764.700V1083${s(770.500)}M792.700 1067.500V1081.200H806V1067.500${s(811.500)}M729.500 1054.300H746M729.500 1059.200H746M729.500 1064H746`}
      fill="none" stroke="#c9c6ce" stroke-width="3.300" />
    ${stamped('R-275', 911, 1062.500, 19, 17.300)} ${stamped('250', 953.500, 1088, 12, 11)} ${stamped('275', 746.500, 1108, 12.500, 11)}
    ${stamped('5', 929.500, 1108, 12.500, 11)} ${stamped('20-W', 713.500, 1128.500, 12, 11)}
    ${stamped(serial, 861 - (pitch * (n - 1)) / 2, 1161.500, 30, pitch, 0.86)}
    ${[709.500, 984.500].map(
      (x) => svg`<circle cx=${x + 0.8} cy="1113.200" r="7.600" fill="#1b1a19" opacity="0.4" /><circle cx=${x} cy="1112" r="7" fill="#7d8182" /><circle cx=${x - 1.6} cy="1110" r="3.600" fill="#c9cdce" opacity="0.8" filter=${url('soft')} />`,
    )}
  </g>`;
}

/** A bright cross-head screw. */
function plateScrew(x: number, y: number, turn: number, url: (n: string) => string): SVGTemplateResult {
  return svg`<g transform=${`translate(${x} ${y})`}>
    <circle cx="1" cy="3" r="15" fill="#77808a" opacity="0.5" filter=${url('soft')} />
    <circle r="14.300" fill=${url('zinc')} /><circle r="13.600" fill="none" stroke="#6d7f8c" stroke-opacity="0.6" stroke-width="1.200" />
    <g transform=${`rotate(${turn})`}>
      <path d="M-3.300 -10H3.300V-3.300H10V3.300H3.300V10H-3.300V3.300H-10V-3.300H-3.300Z" fill="#54707f" />
      <path d="M-3.300 -10H3.300V-3.300H10V0H-10V-3.300H-3.300Z" fill="#89a5b3" />
      <circle r="3.200" fill="#c5d6df" />
    </g>
  </g>`;
}

/** The meter up to its index's white plate, whose printing `art` brings. */
function still(v: SensusBody, art: IndexArt, url: (n: string) => string): SVGTemplateResult {
  const mirror = `translate(${2 * MID} 0) scale(-1 1)`;
  return svg`
    <ellipse cx=${MID} cy="1756" rx="300" ry="14" fill="#000" opacity=${v.dark ? 0.45 : 0.2} filter=${url('shade')} />
    ${union(url)}<g transform=${mirror}>${union(url)}</g>

    <!-- the lower casting: rolled sides, the recess for the nameplate, the shade under the flange -->
    <path d="M627 1745H1063Q1062 1760 1050 1760H640Q628 1760 627 1745Z" fill="#4c5457" />
    <path d=${BODY} fill=${url('body')} />
    <g clip-path=${url('bodyClip')}>
      <rect x="360" y="975" width="970" height="785" fill=${url('bodyV')} />
      <path d=${BODY} fill="none" stroke="#48525a" stroke-opacity="0.64" stroke-width="18" filter=${url('blur')} />
      <path d=${BODY} fill="none" stroke="#3b4347" stroke-opacity="0.5" stroke-width="3" filter=${url('soft')} />
      <path d="M500 1010C486 1160 492 1330 508 1430 522 1500 590 1580 640 1640V1745M1190 1010C1204 1160 1198 1330 1182 1430 1168 1500 1100 1580 1050 1640V1745" fill="none" stroke="#a9b8c1" stroke-opacity="0.1" stroke-width="40" filter=${url('shade2')} />
      <path d="M666 985V1310Q668 1344 702 1346H988Q1022 1344 1024 1310V985" fill="none" stroke="#a7b4bc" stroke-opacity="0.36" stroke-width="7" filter=${url('blur')} />
      <path d="M679 985V1305Q681 1334 708 1336H982Q1009 1334 1011 1305V985" fill="none" stroke="#434d53" stroke-opacity="0.4" stroke-width="7" filter=${url('blur')} />
      <path d="M640 1672Q845 1650 1050 1672" fill="none" stroke="#c9d5de" stroke-opacity="0.2" stroke-width="40" filter=${url('shade2')} />
      <rect x="360" y="975" width="970" height="130" fill=${url('under')} />
      <path d=${BODY} fill="#1a2226" filter=${url('grain')} opacity="0.12" />
    </g>
    ${[711, 979].map((x) => svg`<ellipse cx=${x} cy="1267.500" rx="5" ry="4.600" fill="#aebac1" opacity="0.5" /><circle cx=${x} cy="1266.500" r="4.200" fill="#101416" />`)}
    ${[703, 987].map((x) => svg`<path d=${`M${x - 9} 992Q${x - 9} 1021 ${x} 1023 ${x + 9} 1021 ${x + 9} 992`} fill="#3c464b" opacity="0.6" filter=${url('soft')} /><path d=${`M${x - 5} 996V1014`} stroke="#9ba8af" stroke-opacity="0.22" stroke-width="3" filter=${url('soft')} />`)}

    <!-- the upper casting -->
    <path d=${HOUSING} fill=${url('housing')} />
    <g clip-path=${url('housingClip')}>
      <rect x="355" y="560" width="980" height="395" fill=${url('housingV')} />
      <path d=${HOUSING} fill="none" stroke="#5c6a78" stroke-opacity="0.6" stroke-width="22" filter=${url('shade')} />
      <path d=${HOUSING} fill="none" stroke="#566370" stroke-opacity="0.5" stroke-width="5" filter=${url('soft')} />
      <path d="M430 612C442 680 452 760 458 836" fill="none" stroke="#dce8f6" stroke-opacity="0.3" stroke-width="22" filter=${url('shade')} />
      <path d="M1260 612C1248 680 1238 760 1232 836" fill="none" stroke="#dce8f6" stroke-opacity="0.3" stroke-width="22" filter=${url('shade')} />
      <path d="M372 905C400 897 420 885 436 846M1318 905C1290 897 1270 885 1254 846" fill="none" stroke="#dbe7f3" stroke-opacity="0.35" stroke-width="20" filter=${url('shade')} />
      <path d="M470 872Q455 912 470 950M1220 872Q1235 912 1220 950" fill="none" stroke="#dbe7f3" stroke-opacity="0.3" stroke-width="26" filter=${url('shade')} />
      <path d="M455 573H590M1100 573H1235" stroke="#5e6d7d" stroke-opacity="0.5" stroke-width="12" filter=${url('blur')} />
      <path d=${RIM} transform=${`translate(${MID - COVER_MID} 8)`} fill="none" stroke="#3b4754" stroke-opacity="0.3" stroke-width="18" filter=${url('shade')} />
      ${bolt(url)}<g transform=${mirror}>${bolt(url)}</g>
      <!-- the recess under the index -->
      <path d="M638 880H1052V950H638Z" fill="#6f7f8d" /><path d="M651 890H1039V950H651Z" fill=${url('recess')} />
      <path d="M651 912V948M1039 912V948" stroke="#c2ced9" stroke-opacity="0.65" stroke-width="2" filter=${url('soft')} />
      <path d=${HOUSING} fill="#26323f" filter=${url('grain')} opacity="0.2" />
    </g>

    <!-- the gasket, and the flange under it -->
    <path d="M361 953H1329V966Q1329 983 1316 983H374Q361 983 361 966Z" fill=${url('flange')} />
    <path d="M361 953H1329V966Q1329 983 1316 983H374Q361 983 361 966Z" fill=${url('flangeV')} />
    ${lug(538, 60, 1006, url)} ${lug(1152, 60, 1006, url)} ${lug(845, 66, 995, url)}
    <path d="M600 953H1090V983H600Z" fill="#1c2225" opacity="0.6" filter=${url('shade')} />
    <path d="M356 945.500Q600 948.500 845 947.500T1334 945.500V953.500Q1100 955.500 845 955T356 953.500Z" fill=${url('gasket')} />
    <path d="M357 946.500Q600 949.500 845 948.500T1333 946.500" fill="none" stroke="#c9c5ae" stroke-opacity="0.4" stroke-width="1.600" />
    <path d="M356 954.500H1334" stroke="#14181a" stroke-opacity="0.55" stroke-width="2.200" filter=${url('soft')} />

    ${nameplate(v.serial, url)}

    <!-- the index: its base, the seals either side, then the clear cover's back shell -->
    <g transform=${v.trace ? '' : `translate(${MID - COVER_MID} 0)`}>
      <path d=${BASE} fill=${url('base')} />
      <path d="M660 917.500H1058" stroke="#5a5d5c" stroke-opacity="0.6" stroke-width="1.600" />
      <circle cx="649" cy="892" r="13" fill="#a4a9ad" /><circle cx="647" cy="889" r="8" fill="#cdd1d4" opacity="0.7" filter=${url('soft')} /><path d="M640 884L659 900M655 883L643 900" stroke="#26292a" stroke-width="3.600" />
      ${[
        [628, 590, 28],
        [1063, 897, 37],
      ].map(
        ([x, y, r]) => svg`<circle cx=${x} cy=${y + 3} r=${r + 1} fill="#1d2326" opacity="0.4" filter=${url('soft')} />
          <circle cx=${x} cy=${y} r=${r} fill=${url('cup')} /><circle cx=${x} cy=${y} r=${r - 1} fill="none" stroke="#eef1f0" stroke-opacity="0.6" stroke-width="1.600" />
          <circle cx=${x} cy=${y} r=${r * 0.8} fill="#6a2a26" /><circle cx=${x - 1} cy=${y} r=${r * 0.76} fill=${url('seal')} />
          <path d=${`M${x + r * 0.1} ${y - r * 0.6}A${r * 0.6} ${r * 0.6} 0 0 1 ${x + r * 0.6} ${y}`} fill="none" stroke="#ff9d9a" stroke-opacity="0.45" stroke-width="3.500" filter=${url('soft')} />`,
      )}
      <path d=${DOME} fill=${url('dome')} opacity="0.93" />
      <g clip-path=${url('domeClip')}>
        <path d=${Array.from({ length: 92 }, (_, i) => `M${(859 + (i - 45.5) * 4.1).toFixed(1)} 428L${(859 + (i - 45.5) * 4.25).toFixed(1)} 520`).join('')} stroke="#e3e9ee" stroke-opacity="0.13" stroke-width="1.500" />
        <path d="M690 500Q760 462 859 456T1030 500" fill="none" stroke="#c3cbd2" stroke-opacity="0.22" stroke-width="13" filter=${url('blur')} />
        <path d=${DOME} fill="none" stroke="#31373b" stroke-opacity="0.55" stroke-width="9" filter=${url('soft')} />
      </g>
      <path d=${through([[678, 494], [682, 480], [688, 469], [699, 459], [739, 446], [799, 434], [859, 431], [919, 434], [979, 446], [1019, 459], [1030, 469], [1036, 480], [1040, 494]])} fill="none" stroke="#b9bfc4" stroke-width="1.700" stroke-opacity="0.85" />

      <!-- the cover's front: smoky wall, what shows above the plate, the plate -->
      <path d=${RIM} fill=${url('wall')} />
      <path d=${WINDOW} fill=${url('through')} />
      <g clip-path=${url('windowClip')}>
        <path d="M764 480H771V570H764Z" fill="#aab4bf" opacity="0.5" filter=${url('soft')} />
        <path d="M900 480L878 570H1070V480Z" fill="#c3ccd6" opacity="0.2" filter=${url('soft')} />
        <path d="M985 480L972 570H1070V480Z" fill="#c3ccd6" opacity="0.22" filter=${url('soft')} />
      </g>
      <path d=${PLATE} fill="#2b3135" opacity="0.4" filter=${url('soft')} transform="translate(0 2)" />
      <path d=${PLATE} fill=${url('plate')} />
      ${art.plate}
      ${plateScrew(632, 725, 8, url)} ${plateScrew(1080, 725, 42, url)}
    </g>`;
}

/** The clear cover over it: its rim, the glare along its walls, the maker's name moulded in, and the tabs that hold it. */
function glass(v: SensusBody, art: IndexArt, url: (n: string) => string): SVGTemplateResult {
  return svg`<g transform=${v.trace ? '' : `translate(${MID - COVER_MID} 0)`}>
    ${art.front}
    <g clip-path=${url('rimClip')}>
      <!-- the lower wall, seen from a little above, and its tabs -->
      <path d="M655 883H1063V912H655Z" fill=${url('lip')} />
      ${[675, 991].map((x) => svg`<path d=${`M${x - 4} 881H${x + 56}V888H${x - 4}Z`} fill="#fbfcfe" opacity="0.9" /><rect x=${x + 7} y="888.500" width="30" height="7.500" fill="#121517" /><rect x=${x + 7} y="896" width="30" height="8" fill="#4e5456" />`)}
      <path d=${RIM} fill="none" stroke=${url('edge')} stroke-width="15" />
      <path d=${RIM} fill="none" stroke="#f1f5f8" stroke-opacity="0.75" stroke-width="2" transform=${`translate(${COVER_MID} 690) scale(0.969 0.963) translate(${-COVER_MID} -690)`} />
      <path d=${RIM} fill="none" stroke="#c7d0d9" stroke-opacity="0.35" stroke-width="5" transform=${`translate(${COVER_MID} 690) scale(0.945 0.945) translate(${-COVER_MID} -690)`} />
    </g>
    <path d="M668 520Q740 486 859 482.500T1050 520" fill="none" stroke="#b9c8dc" stroke-width="6.500" stroke-opacity="0.95" filter=${url('soft2')} />
    <path d=${RIM} fill="none" stroke="#3a3f41" stroke-opacity="0.7" stroke-width="1.400" />
    <!-- moulded into the clear plastic: a boss and "Itron" -->
    <circle cx="857" cy="855" r="14.500" fill="none" stroke="#a7b1bb" stroke-opacity="0.5" stroke-width="1.500" /><circle cx="857" cy="855" r="3.200" fill="none" stroke="#a7b1bb" stroke-opacity="0.7" stroke-width="1.500" />
    <g font-family=${sans} font-size="35" font-weight="800" font-style="italic" fill="#fff" fill-opacity="0.55" stroke="#8f9aa4" stroke-opacity="0.7" stroke-width="1.100">
      <text x="942" y="865.500" textLength="86" lengthAdjust="spacingAndGlyphs">Itron</text><path d="M997 844L1003 828H1016L1002 844Z" />
    </g>
  </g>`;
}

/** The meter in three layers, so its shaded body isn't painted again with every frame the index moves. */
export function renderSensus(v: SensusBody, art: IndexArt, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const box = v.trace ? `0 0 ${SENSUS_REF.w} ${SENSUS_REF.h}` : `0 0 ${SENSUS_VB[0]} ${SENSUS_VB[1]}`;
  const place = v.trace ? '' : STAGE;
  const stops = (s: [number, string, number?][]) => s.map(([o, c, a]) => svg`<stop offset=${o} stop-color=${c} stop-opacity=${a ?? 1} />`);
  /** A gradient across or down the photo, its stops at photo coordinates. */
  const run = (n: string, axis: 'x' | 'y', s: [number, string, number?][]) => {
    const a = s[0][0];
    const b = s[s.length - 1][0];
    const at = s.map(([p, c, o]): [number, string, number?] => [(p - a) / (b - a), c, o]);
    return axis === 'x'
      ? svg`<linearGradient id=${id(n)} gradientUnits="userSpaceOnUse" x1=${a} x2=${b} y1="0" y2="0">${stops(at)}</linearGradient>`
      : svg`<linearGradient id=${id(n)} gradientUnits="userSpaceOnUse" y1=${a} y2=${b} x1="0" x2="0">${stops(at)}</linearGradient>`;
  };
  // The blur's region is the whole drawing: a straight line has no box of its own to blur into.
  const blur = (n: string, r: number) =>
    svg`<filter id=${id(n)} filterUnits="userSpaceOnUse" x="0" y="0" width=${SENSUS_REF.w} height=${SENSUS_REF.h}><feGaussianBlur stdDeviation=${r} /></filter>`;
  const clip = (n: string, d: string) => svg`<clipPath id=${id(n)}><path d=${d} /></clipPath>`;
  /** Specks of the fill's colour where the noise runs high, inside the shape. */
  const specks = (n: string, freq: string, octaves: number, gain: number, cut: number) => svg`<filter id=${id(n)} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=${freq} numOctaves=${octaves} seed="4" />
      <feColorMatrix values=${`0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 ${gain} 0 0 0 ${cut}`} result="n" />
      <feComposite in="SourceGraphic" in2="n" operator="in" />
    </filter>`;
  return html`<svg class="body" viewBox=${box} preserveAspectRatio="xMidYMid meet" role="img" aria-label=${t('Sensus R-275 gas meter')}>
      <defs>
        ${blur('soft', 1.1)} ${blur('blur', 4)} ${blur('shade', 10)} ${blur('shade2', 18)}
        ${specks('grain', '0.62 0.55', 2, 1.9, -0.95)} ${specks('hammer', '0.1 0.14', 3, 2.4, -1.1)} ${specks('brushed', '0.02 0.5', 2, 1.1, -0.5)}
        ${clip('bodyClip', BODY)} ${clip('housingClip', HOUSING)} ${clip('domeClip', DOME)} ${clip('windowClip', WINDOW)}
        ${clip('pipeClip', PIPE)}
        ${clip('nutClip', NUT)}
        ${run('housing', 'x', [[387, '#9dafc3'], [440, '#b0c2d7'], [480, '#b1c3d9'], [540, '#a8bad1'], [600, '#9fb1c8'], [845, '#9fb0c6'], [1090, '#a3b3c8'], [1150, '#abbacd'], [1210, '#b2bfd0'], [1250, '#b1becf'], [1303, '#9fafc2']])}
        ${run('housingV', 'y', [[568, '#4c5a6a', 0.42], [582, '#5a6878', 0.12], [600, '#ffffff', 0.06], [640, '#ffffff', 0.02], [720, '#40505f', 0.05], [820, '#40505f', 0.1], [880, '#40505f', 0.16], [925, '#3a4853', 0.26], [950, '#333e47', 0.38]])}
        ${run('body', 'x', [[402, '#69757e'], [440, '#72808a'], [500, '#84929c'], [560, '#7c8992'], [640, '#78858d'], [760, '#76838b'], [845, '#77848b'], [930, '#77848b'], [1050, '#79868e'], [1130, '#7d8a92'], [1190, '#84929c'], [1250, '#72808a'], [1288, '#69757e']])}
        ${run('bodyV', 'y', [[975, '#1f2629', 0.4], [1060, '#1f2629', 0.17], [1150, '#1f2629', 0.05], [1250, '#ffffff', 0], [1480, '#ffffff', 0.02], [1640, '#ffffff', 0.01], [1700, '#20282c', 0.05], [1755, '#20282c', 0.14]])}
        ${run('under', 'y', [[980, '#0e1214', 0.62], [992, '#0e1214', 0.42], [1020, '#0e1214', 0.2], [1100, '#0e1214', 0]])}
        ${run('flange', 'x', [[361, '#59646a'], [420, '#68757c'], [470, '#738188'], [560, '#6b7880'], [650, '#5c676c'], [845, '#535c60'], [1040, '#5c676c'], [1130, '#677479'], [1220, '#738188'], [1280, '#68757c'], [1329, '#59646a']])}
        ${run('flangeV', 'y', [[953, '#0f1416', 0.35], [960, '#ffffff', 0.04], [970, '#ffffff', 0.05], [980, '#0f1416', 0.3], [984, '#0f1416', 0.6]])}
        ${run('gasket', 'x', [[356, '#7d7b69'], [500, '#8a8571'], [640, '#5e5647'], [845, '#4d4438'], [1050, '#5e5647'], [1190, '#8a8571'], [1334, '#7d7b69']])}
        ${run('recess', 'y', [[905, '#151617'], [925, '#2a2c2d'], [950, '#393d3e']])}
        ${run('base', 'y', [[850, '#4a4c49'], [900, '#33342f'], [918, '#20201e']])}
        ${run('pocket', 'y', [[846, '#4c5a66', 0], [880, '#4c5a66', 0.5], [949, '#4c5a66', 0.55]])}
        ${run('lug', 'x', [[497, '#7b8a97'], [512, '#80909d'], [524, '#8a9aa6'], [533, '#a2b2be'], [541, '#83939f'], [552, '#8b9ba7'], [586, '#798894']])}
        ${run('steel', 'x', [[517, '#5b5f61'], [524, '#a3a9ad'], [536, '#d6dadc'], [546, '#b1b5b7'], [556, '#6e7274'], [560, '#46494a']])}
        ${run('pipe', 'x', [[498, '#59626b'], [525, '#666f79'], [560, '#757c86'], [590, '#6d737c'], [620, '#5d636b']])}
        ${run('nut', 'x', [[484, '#5b646f'], [500, '#65707b'], [523, '#6a7580'], [527, '#97a5b8'], [545, '#a2b0c5'], [585, '#a4b0c0'], [591, '#848b95'], [620, '#7b838c'], [637, '#737a82'], [641, '#555b61'], [652, '#4c5258']])}
        ${run('skirt', 'x', [[485, '#79838f'], [520, '#8b96a5'], [560, '#a5b3c8'], [600, '#a1aab8'], [630, '#868f9b'], [652, '#646c75']])}
        ${run('boss', 'x', [[491, '#71808b'], [530, '#8b9caa'], [565, '#a8bacb'], [588, '#b9c2ca'], [606, '#9aa4ab'], [630, '#737d84'], [647, '#666e74']])}
        ${run('brass', 'x', [[506, '#343534'], [522, '#535856'], [535, '#7f8989'], [544, '#c9d6d6'], [552, '#e6f3f4'], [566, '#cfdddf'], [571, '#eef8f8'], [583, '#fbf4d8'], [593, '#e6cf9c'], [598, '#77705f'], [614, '#454644'], [638, '#242423']])}
        ${run('dome', 'x', [[655, '#5b6165'], [720, '#656b6f'], [859, '#6c7378'], [990, '#596064'], [1063, '#4b5255']])}
        ${run('wall', 'x', [[593, '#5a6064'], [604, '#7d8489'], [617, '#666d73'], [859, '#666c70'], [1101, '#a1a8af'], [1112, '#c0c7ce'], [1125, '#5d6366']])}
        ${run('through', 'x', [[655, '#4a4f4b'], [720, '#2b3034'], [800, '#31373b'], [880, '#39424a'], [960, '#767e88'], [1063, '#a3acb8']])}
        ${run('plate', 'y', [[558, '#dbe3ee'], [640, '#e8edf5'], [760, '#e5eaf3'], [883, '#dde3ec']])}
        ${run('aluminium', 'x', [[697, '#979fa7'], [760, '#959da5'], [850, '#a1a4a9'], [900, '#adafb3'], [935, '#c3c4c7'], [975, '#d9dadb'], [999, '#c9cccd']])}
        ${run('red', 'x', [[703, '#86131d'], [820, '#8f141f'], [992, '#a01a25']])}
        <radialGradient id=${id('cup')} cx="0.42" cy="0.4" r="0.62">${stops([[0, '#7d8078'], [0.78, '#858a83'], [0.88, '#b0b6b3'], [1, '#747b79']])}</radialGradient>
        <radialGradient id=${id('seal')} cx="0.6" cy="0.35" r="0.75">${stops([[0, '#d23c45'], [0.5, '#b8222d'], [1, '#86151e']])}</radialGradient>
        <radialGradient id=${id('zinc')} cx="0.4" cy="0.32" r="0.8">${stops([[0, '#f1f6f8'], [0.5, '#c3d1d9'], [1, '#7f929e']])}</radialGradient>
        ${art.defs}
      </defs>
      <g transform=${place}>${still(v, art, url)}</g>
    </svg>
    <svg class="moving" viewBox=${box} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>${art.movingDefs}</defs>
      <g transform=${`${place}${v.trace ? '' : ` translate(${MID - COVER_MID} 0)`}`}>${art.moving}</g>
    </svg>
    <svg class="glass" viewBox=${box} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        ${blur('soft2', 1.1)} ${clip('rimClip', RIM)} ${art.frontDefs}
        ${run('edge', 'y', [[477, '#5d6468', 0], [522, '#5d6468', 0.5], [560, '#4b5154', 0.95], [830, '#4d5356', 0.95], [880, '#6e7478', 0.8], [907, '#565b59', 0.9]])}
        ${run('lip', 'y', [[883, '#7f868e'], [890, '#6b727b'], [896, '#aeb6be'], [899, '#8b9291'], [907, '#5e625c']])}
      </defs>
      <g transform=${place}>${glass(v, art, url)}</g>
    </svg>`;
}
