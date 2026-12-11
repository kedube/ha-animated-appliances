import { html, nothing, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { segText } from '../../shared/segments';
import { mdiPower } from '../../shared/icons';
import { t } from '../../i18n';

/** View model for the Classic 300S drawing. */
export interface LevoitView {
  on: boolean;
  displayOn: boolean;
  /** Two-digit value on the LED display (humidity or target). */
  displayValue?: number;
  /** Blink the digits (showing a freshly set target). */
  displayBlink: boolean;
  mode: 'auto' | 'sleep' | 'manual';
  mistLevel: number; // 1..9
  misting: boolean;
  nightLight: number; // 0, 0.5, 1
  waterLow: boolean;
  tankLifted: boolean;
  wifi: boolean;
  /** 0..1 fill of the 6 L tank. */
  waterLevel: number;
  dark: boolean;
  /** Render in reference-photo space for alignment checks. */
  trace?: boolean;
}

/*
 * Geometry is measured in the pixel space of a front reference photo of the
 * unit (1890×1420, the FCC exhibit). The stage transform below scales it into
 * the card.
 *
 * That photo is taken from slightly above and in perspective, so two things
 * are not traced from it but placed from the side and top views, as a true
 * front elevation:
 *  - The lift handles are finger pockets moulded into the middle of each side
 *    wall. Perspective pulls them in from the edges in every front photo; seen
 *    straight on they sit hard against both walls, mirror images.
 *  - The lid in that photo is on back to front, which puts the nozzle on the
 *    right. Fitted properly (as in Levoit's manual and every retail photo) the
 *    nozzle sits over the mist tube, halfway back.
 */
export const LEVOIT_REF = { w: 1890, h: 1420 };
export const VB: [number, number] = [400, 400];
const S = 0.27;
const TX = 200 - 1055 * S;
const TY = 382 - 1245 * S;
const stage = (x: number, y: number) => ({ x: TX + x * S, y: TY + y * S });

// Key outlines (photo px)
const TANK = { top: 212, bot: 892, lt: 675, rt: 1435, lb: 675, rb: 1435 };
const BASE = { top: 893, bot: 1222, lt: 675, rt: 1435, lb: 675, rb: 1435 };
const LID = { top: 170, face: 196, bot: 214, l: 671, r: 1439 };
const TUBE = { top: 290, bot: 752, tl: 845, tr: 990, bl: 862, br: 964 };
const FLOOR = { back: 740, front: 884 };
/**
 * The 360° nozzle: a low round cap (about a quarter of the lid's width) on
 * the lid, centred over the mist tube's collar. Straight skirt, a fine groove,
 * a shallow dome, and a raised spout carrying the curved mist slot. The cap
 * turns freely; it is drawn with the spout aimed to the right.
 */
const NOZ = {
  cx: 914,
  rx: 100,
  /** Depth of the cap's circular outline as seen from just above the lid. */
  ry: 5,
  /** Skirt from where it stands on the lid (sides) up to the groove, then the dome's crown. */
  base: 183,
  rim: 166,
  crown: 137,
  /** Spout: centre (as a fraction of the radius) and how far it stands above the dome. */
  spoutAt: 0.37,
  spoutH: 8,
};
/** Handles: the finger pockets' depth into the tank, the ledge under the lid, and the pocket floor. */
const POCKET = { w: 88, ledge: 262, floor: 410, r: 14, floorBand: 12 };

/** Mist slot on the spout and tank interior, in stage units (for particle effects). */
export const NOZZLE = stage(NOZ.cx + NOZ.spoutAt * NOZ.rx, NOZ.crown - NOZ.spoutH + 2);
/** Direction the slot faces: up, leaning the way the spout points (radians, 0 = right). */
export const NOZZLE_ANGLE = -Math.PI / 2 + 0.3;
const tankTL = stage(TANK.lt + 20, TANK.top + 10);
const tankBR = stage(TANK.rb - 20, FLOOR.back + 40);
export const TANK_INNER = { x: tankTL.x, y: tankTL.y, w: tankBR.x - tankTL.x, h: tankBR.y - tankTL.y };
const WATER_TOP_FULL = TANK.top + 70;

/** Water surface height for a 0..1 fill (photo px). */
function waterLine(level: number): number {
  const lo = FLOOR.back;
  return lo - Math.max(0, Math.min(1, level)) * (lo - WATER_TOP_FULL);
}
/** Water surface in stage units. */
export function waterY(level: number): number {
  return stage(0, waterLine(level)).y;
}

/** Levoit's mist icon: three vertical wavy strokes. */
const MIST_PATH =
  'M7 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M12 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M17 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5';
const MOON_PATH = 'M14.5 4.2a8 8 0 1 0 5.3 11.6A7 7 0 0 1 14.5 4.2z M18 3.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z';
const BULB_PATH =
  'M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17h5.2v-1.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z M9.6 19.2h4.8 M10.4 21.2h3.2';

function touchIcon(cx: number, cy: number, path: string, stroke: boolean): SVGTemplateResult {
  const s = 1.15;
  const c = '#8f969f';
  return svg`<g transform="translate(${cx} ${cy})">
    <circle r="21.5" fill="none" stroke=${c} stroke-width="2" />
    <g transform="translate(${-12 * s} ${-12 * s}) scale(${s})">
      ${stroke
        ? svg`<path d=${path} fill="none" stroke=${c} stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />`
        : svg`<path d=${path} fill=${c} />`}
    </g>
  </g>`;
}

function display(v: LevoitView, uid: string): SVGTemplateResult {
  const x = 957;
  const y = 992;
  const w = 193;
  const h = 106;
  const lit = v.displayOn;
  const on = '#eef7ff';
  const off = 'rgba(255,255,255,0.03)';
  const blue = '#4fa7ff';
  const dim = 'rgba(255,255,255,0.045)';
  const val = v.displayValue === undefined ? '--' : String(Math.max(0, Math.min(99, Math.round(v.displayValue)))).padStart(2, ' ');
  const level = v.mistLevel;
  const bars = level >= 7 ? 3 : level >= 4 ? 2 : 1;
  const sans = 'Helvetica, Arial, sans-serif';
  return svg`
    <g class=${v.displayBlink && lit ? 'blink' : ''}>
      <rect x=${x} y=${y} width=${w} height=${h} rx="10" fill="#060708" />
      <rect x=${x + 2} y=${y + 2} width=${w - 4} height=${h - 4} rx="8.5" fill=${`url(#${uid}-lcdGloss)`} />
      ${segText(lit ? val : '  ', x + 46, y + 18, 36, 56, { on, off, weight: 0.2, slant: 0.05, glow: lit ? `${uid}-led` : undefined }, 0.32)}
    </g>
    <g font-family=${sans} font-weight="700">
      <g transform=${`translate(${x + 12} ${y + 14}) scale(0.75)`} fill=${lit && v.wifi ? blue : dim}>
        <path d="M12 21l3.6-4.8a6 6 0 0 0-7.2 0L12 21m0-18C7.9 3 4.2 4.4 1.2 6.6l1.8 2.4C5.5 7.2 8.6 6 12 6s6.5 1.2 9 3l1.8-2.4C19.8 4.4 16.1 3 12 3m0 6c-2.7 0-5.2.9-7.2 2.4l1.8 2.4C8.1 12.7 10 12 12 12s3.9.7 5.4 1.8l1.8-2.4C17.2 9.9 14.7 9 12 9z" />
      </g>
      <g transform=${`translate(${x + 12} ${y + 44}) scale(0.75)`} class=${v.waterLow && lit ? 'blink-fast' : ''} fill=${lit && v.waterLow ? '#ffb347' : dim}>
        <path d="M12 3.2s-6 6.8-6 10.8a6 6 0 0 0 12 0C18 10 12 3.2 12 3.2zM3 3l18 18-1.4 1.4L1.6 4.4z" />
      </g>
      <g transform=${`translate(${x + 162} ${y + 14}) scale(0.72)`} fill="none" stroke=${dim} stroke-width="2.4">
        <circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" />
      </g>
      <text x=${x + 160} y=${y + 66} font-size="17" fill=${lit ? on : dim}>%</text>
      <text x=${x + 13} y=${y + 98} font-size="10" letter-spacing="0.4" fill=${lit && v.mode === 'auto' ? blue : dim}>AUTO</text>
      ${['LOW', 'MED', 'HIGH'].map((t, i) => {
        const tx = x + 58 + i * 38;
        const active = lit && v.mode !== 'auto' && i < bars;
        return svg`<rect x=${tx} y=${y + 84} width="26" height="3.4" rx="1.2" fill=${active ? blue : dim} />
          <text x=${tx} y=${y + 98} font-size="10" fill=${active ? blue : dim}>${t}</text>`;
      })}
    </g>`;
}

/**
 * One lift handle: a finger pocket moulded into the top of the side wall,
 * seen through the front of the tank. Drawn against the left wall; the right
 * one is its mirror image. The pocket's own walls add two more layers of
 * tinted plastic, so it reads a deeper blue, with its inner wall and floor
 * seen edge-on as dark lines.
 */
function pocket(side: 'left' | 'right'): SVGTemplateResult {
  const x0 = TANK.lt;
  const x1 = TANK.lt + POCKET.w;
  const { ledge, floor, r, floorBand: fb } = POCKET;
  const top = TANK.top;
  const edge = '#173563';
  const flip = side === 'right' ? `translate(${TANK.lt + TANK.rt} 0) scale(-1 1)` : undefined;
  return svg`<g transform=${flip ?? nothing}>
    <!-- the finger slot under the lid's edge -->
    <rect x=${x0} y=${top} width=${POCKET.w + 4} height=${ledge - top} fill="#29579f" fill-opacity="0.42" />
    ${[0.3, 0.55, 0.8].map(
      (f) => svg`<path d=${`M${x0 + POCKET.w * f} ${top + 4} V${ledge - 4}`} stroke=${edge} stroke-opacity="0.22" stroke-width="3" />`,
    )}
    <!-- the pocket -->
    <path d=${`M${x0} ${ledge} H${x1} V${floor - r} Q${x1} ${floor} ${x1 - r} ${floor} H${x0} Z`} fill="#3a6db7" fill-opacity="0.42" />
    <!-- its floor, seen from just above -->
    <path d=${`M${x0} ${floor - fb} H${x1 - 3} Q${x1 - 2} ${floor - 2} ${x1 - r} ${floor} H${x0} Z`} fill="#a9c7ec" fill-opacity="0.4" />
    <!-- a far edge of the moulding, faint through two walls -->
    <path d=${`M${x1 - 18} ${ledge + 12} L${x0 + 26} ${floor - fb - 6}`} stroke="#1d4486" stroke-opacity="0.22" stroke-width="3" />
    <!-- ledge, inner wall and floor edges -->
    <path d=${`M${x0} ${ledge} H${x1}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="3" />
    <path d=${`M${x1} ${top} V${floor - r} Q${x1} ${floor} ${x1 - r} ${floor} H${x0}`} fill="none" stroke=${edge} stroke-opacity="0.75" stroke-width="5" />
    <!-- light caught just inside the inner wall -->
    <path d=${`M${x1 - 8} ${ledge + 8} V${floor - r - 6}`} stroke="#e6f0fb" stroke-opacity="0.45" stroke-width="3" />
  </g>`;
}

/** The cap's outline from its left rim over the dome (and spout) to its right rim. */
function capOutline(): string {
  const { cx, rx, rim, crown, spoutAt, spoutH } = NOZ;
  const pts: string[] = [];
  const n = 60;
  for (let i = 0; i <= n; i++) {
    const u = -1 + (2 * i) / n;
    // A flattened dome: nearly level on top, rounding off steeply at the rim
    // (profile measured from a side-on photo of the cap).
    let y = rim - (rim - crown) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.6)), 1 / 1.8);
    // The spout: a short plateau with sloping sides.
    const t = Math.min(1, Math.max(0, (0.33 - Math.abs(u - spoutAt)) / 0.14));
    y -= spoutH * t * t * (3 - 2 * t);
    // The dome's lip overhangs the skirt very slightly.
    pts.push(`${(cx + u * (rx + 1.5)).toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${pts.join(' L')}`;
}

function nozzle(uid: string): SVGTemplateResult {
  const url = (n: string) => `url(#${uid}-${n})`;
  const { cx, rx, ry, base, rim, crown, spoutAt, spoutH } = NOZ;
  const l = cx - rx;
  const r = cx + rx;
  const sx = cx + spoutAt * rx;
  const sy = crown - spoutH;
  const outline = capOutline();
  return svg`
    <!-- soft shadow on the lid around the cap -->
    <ellipse cx=${cx} cy=${base + 1} rx=${rx + 10} ry=${ry + 4} fill="#000" opacity="0.14" filter=${url('soft')} />
    <!-- skirt -->
    <path d=${`M${l} ${rim} V${base} A${rx} ${ry} 0 0 0 ${r} ${base} V${rim} A${rx} ${ry} 0 0 1 ${l} ${rim} Z`} fill=${url('nozSkirt')} />
    <path d=${`M${l + 1} ${base} A${rx} ${ry} 0 0 0 ${r - 1} ${base}`} fill="none" stroke="#7f8995" stroke-opacity="0.6" stroke-width="2" />
    <!-- shadow the dome's lip throws on the top of the skirt -->
    <path d=${`M${l} ${rim + 1} A${rx} ${ry} 0 0 0 ${r} ${rim + 1} V${rim + 6} A${rx} ${ry} 0 0 1 ${l} ${rim + 6} Z`} fill="#000" opacity="0.07" />
    <!-- dome and spout -->
    <path d=${`${outline} L${r} ${rim} A${rx} ${ry} 0 0 1 ${l} ${rim} Z`} fill=${url('nozzle')} />
    <path d=${outline} fill="none" stroke="#aab3bd" stroke-opacity="0.7" stroke-width="1.5" />
    <ellipse cx=${cx - 0.32 * rx} cy=${crown + 8} rx=${0.4 * rx} ry="5.5" fill="#fff" opacity="0.8" />
    <!-- groove between dome and skirt -->
    <path d=${`M${l} ${rim} A${rx} ${ry} 0 0 0 ${r} ${rim}`} fill="none" stroke="#97a1ac" stroke-width="2" />
    <path d=${`M${l + 3} ${rim + 2.4} A${rx - 3} ${ry} 0 0 0 ${r - 3} ${rim + 2.4}`} fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="1.4" />
    <!-- the curved mist slot on top of the spout, just showing over its front lip -->
    <path d=${`M${sx - 17} ${sy + 2.6} Q${sx} ${sy - 0.2} ${sx + 17} ${sy + 1.8} Q${sx} ${sy + 3.6} ${sx - 17} ${sy + 2.6} Z`} fill="#3a424c" />
    <path d=${`M${sx - 21} ${sy + 4.4} Q${sx} ${sy + 1.6} ${sx + 21} ${sy + 3.6}`} fill="none" stroke="#fff" stroke-width="1.5" />`;
}

export function renderLevoit(v: LevoitView, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const lift = v.tankLifted ? -95 : 0;
  const wl = waterLine(v.waterLevel);
  const nl = v.nightLight;
  const glowColor = '#ffe2b0';
  const misting = v.misting;
  const tankPath = `M${TANK.lt} ${TANK.top} L${TANK.rt} ${TANK.top} L${TANK.rb} ${TANK.bot} L${TANK.lb} ${TANK.bot} Z`;
  const basePath = `M${BASE.lt} ${BASE.top + 6} Q${BASE.lt} ${BASE.top} ${BASE.lt + 8} ${BASE.top} H${BASE.rt - 8} Q${BASE.rt} ${BASE.top} ${BASE.rt} ${BASE.top + 6}
    L${BASE.rb} ${BASE.bot - 30} Q${BASE.rb - 2} ${BASE.bot} ${BASE.rb - 32} ${BASE.bot} H${BASE.lb + 32} Q${BASE.lb + 2} ${BASE.bot} ${BASE.lb} ${BASE.bot - 30} Z`;
  const tubePath = `M${TUBE.tl} ${TUBE.top} L${TUBE.tr} ${TUBE.top} L${TUBE.br} ${TUBE.bot} L${TUBE.bl} ${TUBE.bot} Z`;

  const device = svg`
    <!-- contact shadow -->
    <ellipse cx="1055" cy=${BASE.bot + 22} rx="430" ry="26" fill=${url('shadow')} />

    <!-- BASE -->
    <path d=${basePath} fill=${url('baseH')} />
    <path d=${basePath} fill=${url('baseV')} />
    <path d=${`M${BASE.lb + 30} ${BASE.bot - 1} H${BASE.rb - 30}`} stroke="#5a6068" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round" />
    <path d=${`M${BASE.lb + 40} ${BASE.bot + 9} H${BASE.rb - 40}`} stroke="#1a1d21" stroke-opacity=${v.dark ? 0.7 : 0.5} stroke-width="16" stroke-linecap="round" />
    <rect x=${BASE.lt + 4} y=${BASE.top} width=${BASE.rt - BASE.lt - 8} height="5" fill="#ffffff" />
    <rect x=${BASE.lt + 2} y=${BASE.top + 6} width=${BASE.rt - BASE.lt - 4} height="3" fill="#000" opacity="0.1" />
    <!-- night light shining up out of the base -->
    <rect x=${BASE.lt + 60} y=${BASE.top - 6} width=${BASE.rt - BASE.lt - 120} height="8" rx="4" fill=${glowColor}
      opacity=${nl * 0.9} style="transition: opacity .6s" />
    ${touchIcon(898, 1012, MOON_PATH, false)} ${touchIcon(898, 1078, BULB_PATH, true)}
    ${touchIcon(1209, 1011, MIST_PATH, true)} ${touchIcon(1209, 1077, mdiPower, false)}
    ${display(v, uid)}

    <!-- TANK, LID and NOZZLE (lift off together) -->
    <g transform="translate(0 ${lift})" style="transition: transform .6s cubic-bezier(.3,.7,.2,1)">
      ${v.tankLifted ? svg`<rect x=${TANK.lb + 20} y=${TANK.bot} width=${TANK.rb - TANK.lb - 40} height=${-lift} fill="#000" opacity="0.16" filter=${url('soft')} />` : null}
      <g clip-path=${url('tankClip')}>
        <!-- see-through blue plastic (back wall), deeper under the lid -->
        ${v.dark ? svg`<rect x=${TANK.lt} y=${TANK.top} width=${TANK.rt - TANK.lt} height=${TANK.bot - TANK.top} fill="#9fb4d2" opacity="0.2" />` : null}
        <rect x=${TANK.lt} y=${TANK.top} width=${TANK.rt - TANK.lt} height=${TANK.bot - TANK.top} fill=${url('tankBody')} />
        <rect x=${TANK.lt} y=${TANK.top} width=${TANK.rt - TANK.lt} height=${TANK.bot - TANK.top} fill=${url('tankEdge')} />

        <!-- under the lid: the rim, and the stepped collar the mist tube hangs from (the nozzle sits right above it) -->
        <rect x=${TANK.lt} y=${TANK.top} width=${TANK.rt - TANK.lt} height="18" fill="#22477f" opacity="0.8" />
        <path d=${`M1022 236 H${TANK.rt - POCKET.w}`} stroke="#1d4486" stroke-opacity="0.3" stroke-width="3" />
        <path d="M806 228 H1022 V256 L1012 262 V278 L990 292 H845 L823 278 V262 L806 256 Z" fill=${url('collar')} />
        <path d="M806 230 H1022" stroke="#7da6de" stroke-width="3" />
        <path d="M823 262 H1012" stroke="#1d4486" stroke-opacity="0.6" stroke-width="3" />
        <!-- lift handles, one in each side wall -->
        ${pocket('left')} ${pocket('right')}

        <!-- mist tube: a tapered cylinder from the collar down into its socket -->
        <path d=${tubePath} fill=${url('tube')} />
        <g clip-path=${url('tubeClip')} opacity=${misting ? 1 : 0} style="transition: opacity 1s">
          <rect class="tube-mist" x=${TUBE.tl - 10} y="0" width="180" height="200" fill=${url('tubeMist')} />
          <rect class="tube-mist d2" x=${TUBE.tl - 10} y="0" width="180" height="200" fill=${url('tubeMist')} />
        </g>
        <path d=${`M${TUBE.tl + 30} ${TUBE.top + 4} L${TUBE.bl + 24} ${TUBE.bot - 8}`} stroke="#ffffff" stroke-opacity="0.32" stroke-width="10" stroke-linecap="round" />
        <path d=${`M${TUBE.tl + 4} ${TUBE.top + 2} L${TUBE.bl + 3} ${TUBE.bot}`} stroke="#1d4486" stroke-opacity="0.45" stroke-width="4" />
        <path d=${`M${TUBE.tr - 4} ${TUBE.top + 2} L${TUBE.br - 3} ${TUBE.bot}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="5" />

        <!-- frosted tray moulded into the tank floor -->
        <path d="M728 736 H1392 Q1404 736 1406 750 L1420 872 Q1421 888 1404 888 H708 Q690 888 692 872 L716 750 Q718 736 728 736 Z" fill=${url('tray')} />
        <path d="M728 736 H1392 Q1404 736 1406 750 L1420 872 M692 872 L716 750 Q718 736 728 736" fill="none" stroke="#eef6ff" stroke-opacity="0.55" stroke-width="8" />
        <path d="M716 760 Q718 748 730 748 H1390 Q1400 748 1402 760" fill="none" stroke="#5f87c0" stroke-opacity="0.25" stroke-width="6" />
        <path d="M736 752 H1386" stroke="#7fa3d3" stroke-opacity="0.5" stroke-width="3" />
        <path d="M700 884 H1412" stroke="#ffffff" stroke-opacity="0.6" stroke-width="4" />

        <!-- frosted socket the tube stands in -->
        <path d="M800 712 Q800 698 814 698 H958 Q972 698 972 712 V832 Q972 848 956 848 H816 Q800 848 800 832 Z" fill=${url('frost')} />
        <path d="M800 712 Q800 698 814 698 H860 V848 H816 Q800 848 800 832 Z" fill="#9dbde4" opacity="0.28" />
        <path d="M806 700 H966" stroke="#ffffff" stroke-opacity="0.8" stroke-width="4" />
        <path d=${`M${TUBE.bl - 1} 700 V752 Q${(TUBE.bl + TUBE.br) / 2} 764 ${TUBE.br + 1} 752 V700`} fill="#4a7fc6" opacity="0.38" />

        <!-- night-light lens: a small clear dome -->
        <ellipse cx="1040" cy="880" rx="36" ry="9" fill="#cfe1f5" />
        <path d="M1016 880 A24 26 0 0 1 1064 880 Z" fill=${url('dome')} />
        <ellipse cx="1031" cy="864" rx="7" ry="5" fill="#ffffff" opacity="0.85" />

        <!-- ribbed filter cap in its round recess -->
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="#a9c6ea" />
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="none" stroke="#eef5fd" stroke-width="4" />
        <ellipse cx="1210" cy="838" rx="70" ry="15" fill="#86a9d8" opacity="0.7" />
        <path d="M1152 752 Q1152 738 1166 738 H1252 Q1266 738 1266 752 V838 Q1209 852 1152 838 Z" fill=${url('frostCyl')} />
        ${Array.from({ length: 9 }, (_, i) => {
          const x = 1160 + i * 12.5;
          const w = 1 - Math.abs((x - 1209) / 60);
          return svg`<path d=${`M${x} 752 V836`} stroke="#7e9fcc" stroke-opacity=${(0.25 + 0.45 * (1 - w)).toFixed(2)} stroke-width="3.5" />`;
        })}
        <ellipse cx="1209" cy="745" rx="52" ry="8" fill="#eef5fd" opacity="0.85" />

        <!-- water: tints everything below its surface -->
        ${v.waterLevel > 0
          ? svg`<g>
              <rect x=${TANK.lt} y=${wl} width=${TANK.rt - TANK.lt} height=${TANK.bot - wl} fill=${url('water')} />
              <g class=${misting ? 'wave' : 'wave still'}>
                <path d=${wavePath(wl, TANK.lt - 240, TANK.rt + 240)} fill="none" stroke="#f2f8ff" stroke-opacity="0.85" stroke-width="3" />
                <path d=${wavePath(wl + 9, TANK.lt - 240, TANK.rt + 240)} fill="none" stroke="#123a7a" stroke-opacity="0.18" stroke-width="8" />
              </g>
            </g>`
          : null}

        <!-- front wall of the tank over everything inside -->
        <rect x=${TANK.lt} y=${TANK.top} width=${TANK.rt - TANK.lt} height=${TANK.bot - TANK.top} fill="#3a78cc" opacity="0.1" />
      </g>
      <!-- gloss on the plastic -->
      <path d=${tankPath} fill=${url('sheen')} opacity="0.45" />
      <!-- night light glow through water and plastic -->
      <g clip-path=${url('tankClip')} opacity=${nl} style="transition: opacity .8s">
        <rect x=${TANK.lt} y=${TANK.top} width=${TANK.rt - TANK.lt} height=${TANK.bot - TANK.top} fill=${url('nl')} style="mix-blend-mode:screen" />
      </g>
      <path d=${`M${TANK.lt + 5} ${TANK.top + 10} L${TANK.lb + 5} ${TANK.bot - 4}`} stroke="#ffffff" stroke-opacity="0.42" stroke-width="5" />
      <path d=${`M${TANK.rt - 6} ${TANK.top + 10} L${TANK.rb - 6} ${TANK.bot - 4}`} stroke="#ffffff" stroke-opacity="0.28" stroke-width="4" />
      <!-- logo (printed grey on the tank) -->
      <text x="1076" y="374" text-anchor="middle" font-family="'Avenir Next','Montserrat','Helvetica Neue',Arial,sans-serif"
        font-size="74" font-weight="500" fill="#7b8592" fill-opacity="0.9" letter-spacing="-1">lēvoit</text>
      <!-- white lid -->
      <rect x=${LID.l} y=${LID.top} width=${LID.r - LID.l} height=${LID.face - LID.top + 2} rx="5" fill=${url('lidTop')} />
      <rect x=${LID.l} y=${LID.face} width=${LID.r - LID.l} height=${LID.bot - LID.face} rx="6" fill=${url('lidFace')} />
      <path d=${`M${LID.l + 4} ${LID.face + 1} H${LID.r - 4}`} stroke="#ffffff" stroke-width="3" />
      <path d=${`M${LID.l + 2} ${LID.bot} H${LID.r - 2}`} stroke="#25303d" stroke-opacity="0.55" stroke-width="5" />
      <!-- nozzle -->
      ${nozzle(uid)}
    </g>`;

  return html`<svg viewBox=${v.trace ? `0 0 ${LEVOIT_REF.w} ${LEVOIT_REF.h}` : `0 0 ${VB[0]} ${VB[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label=${t('Levoit Classic 300S humidifier')}>
    <defs>
      <linearGradient id=${id('baseH')} x1="0" x2="1">
        <stop offset="0" stop-color="#cdd2d8" />
        <stop offset="0.04" stop-color="#e6e9ec" />
        <stop offset="0.18" stop-color="#f7f8f9" />
        <stop offset="0.5" stop-color="#ffffff" />
        <stop offset="0.86" stop-color="#f1f3f5" />
        <stop offset="0.97" stop-color="#d9dde2" />
        <stop offset="1" stop-color="#c4cad1" />
      </linearGradient>
      <linearGradient id=${id('baseV')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.12" />
        <stop offset="0.05" stop-color="#000" stop-opacity="0" />
        <stop offset="0.85" stop-color="#000" stop-opacity="0.02" />
        <stop offset="1" stop-color="#000" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id=${id('tankBody')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#1f4f99" stop-opacity="0.8" />
        <stop offset="0.07" stop-color="#2f69bd" stop-opacity="0.62" />
        <stop offset="0.45" stop-color="#3f7fd0" stop-opacity="0.5" />
        <stop offset="0.75" stop-color="#4b8ad6" stop-opacity="0.46" />
        <stop offset="1" stop-color="#5d9be0" stop-opacity="0.42" />
      </linearGradient>
      <linearGradient id=${id('tankEdge')} x1="0" x2="1">
        <stop offset="0" stop-color="#173a70" stop-opacity="0.45" />
        <stop offset="0.04" stop-color="#173a70" stop-opacity="0.12" />
        <stop offset="0.16" stop-color="#173a70" stop-opacity="0" />
        <stop offset="0.84" stop-color="#173a70" stop-opacity="0" />
        <stop offset="0.96" stop-color="#173a70" stop-opacity="0.14" />
        <stop offset="1" stop-color="#173a70" stop-opacity="0.38" />
      </linearGradient>
      <linearGradient id=${id('water')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#1d5fc4" stop-opacity="0.2" />
        <stop offset="1" stop-color="#103f96" stop-opacity="0.3" />
      </linearGradient>
      <linearGradient id=${id('collar')} x1="0" x2="1">
        <stop offset="0" stop-color="#244f93" />
        <stop offset="0.35" stop-color="#3a6cb6" />
        <stop offset="0.7" stop-color="#2e5fa8" />
        <stop offset="1" stop-color="#1f4787" />
      </linearGradient>
      <linearGradient id=${id('tray')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#a8c8ee" stop-opacity="0.85" />
        <stop offset="0.2" stop-color="#bcd7f4" stop-opacity="0.9" />
        <stop offset="1" stop-color="#d4e7fa" stop-opacity="0.95" />
      </linearGradient>
      <linearGradient id=${id('frost')} x1="0" x2="1">
        <stop offset="0" stop-color="#d3e3f6" />
        <stop offset="0.45" stop-color="#f1f6fc" />
        <stop offset="1" stop-color="#d7e6f7" />
      </linearGradient>
      <linearGradient id=${id('frostCyl')} x1="0" x2="1">
        <stop offset="0" stop-color="#b3cdec" />
        <stop offset="0.3" stop-color="#e8f1fb" />
        <stop offset="0.6" stop-color="#d6e6f8" />
        <stop offset="1" stop-color="#9fbde4" />
      </linearGradient>
      <radialGradient id=${id('dome')} cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="0.5" stop-color="#cfe2f7" stop-opacity="0.8" />
        <stop offset="1" stop-color="#8fb3e0" stop-opacity="0.85" />
      </radialGradient>
      <linearGradient id=${id('sheen')} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.36" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.42" stop-color="#fff" stop-opacity="0.3" />
        <stop offset="0.48" stop-color="#fff" stop-opacity="0.04" />
        <stop offset="0.56" stop-color="#fff" stop-opacity="0.14" />
        <stop offset="0.6" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${id('tube')} x1="0" x2="1">
        <stop offset="0" stop-color="#2a5ea8" />
        <stop offset="0.12" stop-color="#3a70bd" />
        <stop offset="0.32" stop-color="#5b91d6" />
        <stop offset="0.55" stop-color="#4a82cb" />
        <stop offset="0.85" stop-color="#3468b3" />
        <stop offset="1" stop-color="#25579f" />
      </linearGradient>
      <linearGradient id=${id('tubeMist')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.5" stop-color="#fff" stop-opacity="0.55" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${id('lidTop')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#e3e6ea" />
        <stop offset="1" stop-color="#f5f6f8" />
      </linearGradient>
      <linearGradient id=${id('lidFace')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="1" stop-color="#e4e7eb" />
      </linearGradient>
      <linearGradient id=${id('nozzle')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.45" stop-color="#f4f6f8" />
        <stop offset="0.8" stop-color="#e2e6ea" />
        <stop offset="1" stop-color="#ccd2d9" />
      </linearGradient>
      <!-- the cap's skirt is a short cylinder, lit from the upper left -->
      <linearGradient id=${id('nozSkirt')} x1="0" x2="1">
        <stop offset="0" stop-color="#c9cfd6" />
        <stop offset="0.12" stop-color="#eceff2" />
        <stop offset="0.38" stop-color="#ffffff" />
        <stop offset="0.75" stop-color="#eef0f3" />
        <stop offset="0.94" stop-color="#d3d8de" />
        <stop offset="1" stop-color="#bfc6ce" />
      </linearGradient>
      <linearGradient id=${id('lcdGloss')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.14" />
        <stop offset="0.42" stop-color="#fff" stop-opacity="0.03" />
        <stop offset="0.43" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <radialGradient id=${id('nl')} cx="0.5" cy="1" r="0.9">
        <stop offset="0" stop-color=${glowColor} stop-opacity="0.95" />
        <stop offset="0.45" stop-color=${glowColor} stop-opacity="0.35" />
        <stop offset="1" stop-color=${glowColor} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('room')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${glowColor} stop-opacity="0.5" />
        <stop offset="1" stop-color=${glowColor} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('shadow')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${v.dark ? 0.55 : 0.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <filter id=${id('led')} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.6" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id=${id('soft')} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5" /></filter>
      <clipPath id=${id('tankClip')}>
        <path d=${`M${TANK.lt} ${TANK.top} L${TANK.rt} ${TANK.top} L${TANK.rb} ${TANK.bot} L${TANK.lb} ${TANK.bot} Z`} />
      </clipPath>
      <clipPath id=${id('tubeClip')}><path d=${`M${TUBE.tl} ${TUBE.top} L${TUBE.tr} ${TUBE.top} L${TUBE.br} ${TUBE.bot} L${TUBE.bl} ${TUBE.bot} Z`} /></clipPath>
    </defs>
    ${v.trace
      ? device
      : svg`
        <!-- light the night light throws into the room -->
        <ellipse cx="200" cy="262" rx="210" ry="175" fill=${url('room')} opacity=${nl * (v.dark ? 0.7 : 0.35)} style="transition: opacity .8s" />
        <g transform=${`translate(${TX} ${TY}) scale(${S})`}>${device}</g>`}
  </svg>`;
}

function wavePath(y: number, x0: number, x1: number): string {
  let d = `M${x0} ${y}`;
  for (let x = x0; x < x1; x += 110) d += ` q27.5 -5 55 0 t55 0`;
  return d;
}

export const levoitStageStyles = `
  .wave { animation: aa-wave 3.2s linear infinite; }
  .wave.still { animation-duration: 9s; }
  @keyframes aa-wave { from { transform: translateX(0); } to { transform: translateX(-110px); } }
  .tube-mist { animation: aa-rise 2.4s linear infinite; }
  .tube-mist.d2 { animation-delay: -1.2s; }
  @keyframes aa-rise { from { transform: translateY(760px); } to { transform: translateY(80px); } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-fast { animation: aa-blink .7s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.15; } }
`;
