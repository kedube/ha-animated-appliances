import { html, nothing, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { t } from '../../i18n';

/** View model for the HD135F drawing. */
export interface KiddeView {
  /** Green LED: steady while the alarm has 120 V AC. */
  ac: boolean;
  /**
   * Red LED under the TEST lens: 'standby' is one short flash every 30–40 s;
   * 'rapid' is about one flash a second, shown only by the unit that started
   * the alarm or is being tested (user guide §5); 'off' is no power at all.
   */
  red: 'standby' | 'rapid' | 'off';
  /** 0..1 strength of the hot-gas layer along the ceiling. */
  heat: number;
  /** Ring the TEST button while a guided test waits for someone to press it. */
  cueTest: boolean;
  /** Standby blink period, 30–40 s (each unit has its own), and how far into it this card starts, so cards don't blink in step. */
  period: number;
  phase: number;
  dark: boolean;
  /** Render in reference-photo pixel space for alignment checks (scripts/trace.mjs). */
  trace?: boolean;
}

/*
 * A true elevation of the HD135F's face, seen from directly below as it hangs
 * from its trim ring on a ceiling.
 *
 * Traced from Kidde's straight-on face photo (3000 × 3000 px product image).
 * The body outline fits a circle to 0.5 px rms (ellipse axis ratio 1.001),
 * centre (1474.0, 1646.1) px, radius 937.9 px, so the photo is a true
 * elevation rather than a perspective view. Everything below is in
 * millimetres from the face centre, +y toward the stem (the "OFF TWIST ON"
 * edge), with the body at Kidde's 5 in (127 mm): 14.77 px/mm. Positions were
 * measured from the photo (edge fits, profiles and a millimetre grid laid over
 * crops), not eyeballed.
 *
 * Checked against two more views before drawing:
 *  - Kidde's side-profile photo (15.1 px/mm on the same body): cover 22.3 mm
 *    deep, base 13.6 mm, the heat-sensor guard 13.8 mm proud of the face and
 *    the TEST lens 1.2 mm proud. The guard tapers: 30.7 mm long where it
 *    meets the face but 25 mm at its tip, which is why its ends show as
 *    sloped bands from below.
 *  - The data-sheet dimension drawing: it is rotated 90° and simplified, but
 *    its lens and guard positions match this layout, and its trim ring flange
 *    is 752 / 672 = 1.12 × the body. That ring is not in the face photo, so
 *    its 142 mm comes from the drawing. (Kidde quotes "5 in diameter"; the
 *    drawing puts its 5 in dimension on the ring rather than the body. The
 *    drawing here depends only on the ratios.)
 * Kidde's installed and three-quarter photos supplied the rest: the trim
 * ring's rounded outer lip, the guard's ribs wrapping round its sides, and the
 * thermistor's colour.
 *
 * Deliberate departures from the photo:
 *  - The moulding in the photo is turned 0.7° anticlockwise (see REF_ROT).
 *    The drawing is square to the stem, with every centreline feature on the
 *    centreline; only trace mode turns it back to match the photo.
 *  - The thermistor bead is in shadow in the face photo and reads almost
 *    black; it is drawn the orange-red of its glass, as the side and
 *    installed photos show it.
 *  - The loose AC harness in the photo is hidden in the electrical box once
 *    the alarm is mounted, so it is not drawn. Nor is the trim ring's own
 *    moulded warning: from directly below the body hides most of it.
 *  - The photo's studio light from the left is kept as the room light (the
 *    panel's bevel is bright on the left, dark on the right, and the guard
 *    casts its shadow to the right), but its grey cast is not: the plastic is
 *    drawn white.
 */
export const KIDDE_REF = { w: 3000, h: 3000 };
const REF_CX = 1474.0;
const REF_CY = 1646.1;
const REF_PX_PER_MM = 937.9 / 63.5;
/**
 * The moulding in that photo is turned 0.7° anticlockwise and sits 0.31 mm
 * left of the outline's centre (a line fitted through the lenses, TEST
 * WEEKLY, the panel and the stem drifts from -0.9 mm at the top to +0.4 mm at
 * the bottom). The drawing is square to the stem; only trace mode turns it
 * to match the photo.
 */
const REF_ROT = -0.7;
const REF_DX = -0.31;

export const VB: [number, number] = [440, 320];
/** Stage units per millimetre and the face centre on the stage. */
const S = 1.8;
const CX = 258;
const CY = 162;

/** Body radius (5 in), and where the flat face starts rolling over into the rounded edge (shading starts at 903 px). */
const R = 63.5;
const R_FLAT = 61.1;
/** A 0.8 mm lip on the bottom arc: the outline sits at 950 px instead of 938 px between 66.5° and 113.5°. */
const LIP = { r: 64.3, a0: 66.5, a1: 113.5 };
/** Trim ring flange (data-sheet drawing: 1.12 × the body). */
const FLANGE = 71;
/** Keyhole panel: circle and stem measured at the middle of its 1.46 mm bevel (408.3 px and 269.5 px). */
const PANEL = { r: 27.64, half: 18.25, bevel: 1.46 };
/** TEST button: clear domed lens Ø 8.2 mm over a dark-red core Ø 4.6 mm (the red LED sits under it). */
const TEST = { x: 0, y: -46.4 };
/** AC power lens: flush, Ø 8.2 mm, dark-green core Ø 5.2 mm. */
const GREEN = { x: 0, y: -19.9 };
/** Horn grille: four 2.0 mm stadium slots, 3.1 mm apart; the inner two are 12.9 mm long, the outer two 8.6 mm. */
const SLOTS = [
  { x: -42.2, y0: -8.37, y1: 0.23 },
  { x: -39.1, y0: -10.45, y1: 2.4 },
  { x: -36.0, y0: -10.5, y1: 2.36 },
  { x: -32.9, y0: -8.4, y1: 0.2 },
];
/**
 * Heat-sensor guard, from below: footprint 14.4 × 31.3 mm, the tip face
 * inset 2.7 mm at each end (side photo), a 4 mm spine, and two columns of
 * five windows 2.9 mm tall at a 5.0 mm pitch. The ribs wrap round the sides,
 * so the windows run out to the side walls.
 */
const CAGE = { x: 7.2, y0: 5.6, y1: 36.9, tip0: 8.3, tip1: 34.2, tipX: 6.2, spine: 2.0, row0: 10.35, pitch: 5.0, rowH: 2.9 };
/** Glass-bead thermistor seen through the second window, leads running toward the stem. */
const BEAD = { x: -3.1, y: 17.4 };

/** Face text, measured on an unwrapped strip of the photo (angles clockwise from +x, screen coordinates, with the photo's 0.7° turn taken out). */
const RING_BASE = 55.6;
const RING_CAP = 3.05;
const PUSH_BASE = 51.45;
const PUSH_CAP = 2.15;
const TWIST_BASE = 59.2;

const sans = "Helvetica, Arial, 'Liberation Sans', sans-serif";
const narrow = "'Arial Narrow', 'Helvetica Neue Condensed', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif";
const rounded = "'Arial Rounded MT Bold', 'Helvetica Rounded', 'Nunito', Arial, sans-serif";

const rad = (deg: number) => (deg * Math.PI) / 180;
const pt = (r: number, deg: number) => `${(r * Math.cos(rad(deg))).toFixed(3)} ${(r * Math.sin(rad(deg))).toFixed(3)}`;
/** Arc path at radius r from a0 to a1 (degrees); clockwise when a1 > a0. */
function arc(r: number, a0: number, a1: number): string {
  const cw = a1 > a0 ? 1 : 0;
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${pt(r, a0)} A${r} ${r} 0 ${large} ${cw} ${pt(r, a1)}`;
}

/** The face outline, including the bottom lip. */
function facePath(): string {
  const { r: lr, a0, a1 } = LIP;
  // Short radial steps where the lip starts and ends.
  return `M${pt(R, a1)} A${R} ${R} 0 1 1 ${pt(R, a0)} L${pt(lr, a0 + 0.6)} A${lr} ${lr} 0 0 1 ${pt(lr, a1 - 0.6)} Z`;
}

/** Keyhole panel outline: up the left side of the stem, round the circle, down the right side. Open at the rim. */
function panelPath(): string {
  const { r, half } = PANEL;
  const yNeck = Math.sqrt(r * r - half * half);
  const yRim = Math.sqrt((R - 0.6) ** 2 - half * half);
  return `M${-half} ${yRim.toFixed(3)} V${yNeck.toFixed(3)} A${r} ${r} 0 1 1 ${half} ${yNeck.toFixed(3)} V${yRim.toFixed(3)}`;
}

/** Text on an arc, embossed: a soft shadow below-right, a highlight above-left, then the face colour. */
function arcText(
  uid: string,
  key: string,
  text: string,
  o: { r: number; a0: number; a1: number; cap: number; font: string; weight: number; spacing?: number },
  pal: Palette,
): SVGTemplateResult {
  const pid = `${uid}-tp-${key}`;
  const r = o.r;
  // Arc length the text is fitted to (measured span in the photo).
  const len = (Math.abs(o.a1 - o.a0) * Math.PI * r) / 180;
  const size = o.cap / 0.716;
  const body = (dx: number, dy: number, fill: string, op: number) => svg`<text transform=${`translate(${dx} ${dy})`}
      font-family=${o.font} font-weight=${o.weight} font-size=${size.toFixed(3)} fill=${fill} fill-opacity=${op}>
      <textPath href=${`#${pid}`} textLength=${len.toFixed(2)} lengthAdjust="spacingAndGlyphs">${text}</textPath></text>`;
  return svg`<path id=${pid} d=${arc(r, o.a0, o.a1)} fill="none" />
    ${body(0.13, 0.13, pal.embossShadow, pal.embossShadowOp)}
    ${body(-0.09, -0.09, '#ffffff', pal.embossLightOp)}
    ${body(0, 0, pal.emboss, 1)}`;
}

/** A thin arrow along an arc, with its head at `head` (one of the two ends). */
function arcArrow(r: number, a0: number, a1: number, head: number, pal: Palette): SVGTemplateResult {
  const dir = head === a0 ? -1 : 1;
  const tipA = head;
  const backA = head - dir * ((1.5 / r) * (180 / Math.PI));
  const shaft = head === a0 ? arc(r, backA, a1) : arc(r, a0, backA);
  const tip = pt(r, tipA);
  const b1 = pt(r + 0.75, backA);
  const b2 = pt(r - 0.75, backA);
  const line = (dx: number, dy: number, c: string, op: number) => svg`<g transform=${`translate(${dx} ${dy})`} opacity=${op}>
      <path d=${shaft} fill="none" stroke=${c} stroke-width="0.42" />
      <path d=${`M${tip} L${b1} L${b2} Z`} fill=${c} />
    </g>`;
  return svg`${line(0.12, 0.12, pal.embossShadow, pal.embossShadowOp)}${line(-0.08, -0.08, '#ffffff', pal.embossLightOp)}${line(0, 0, pal.emboss, 1)}`;
}

interface Palette {
  face0: string;
  face1: string;
  face2: string;
  emboss: string;
  embossShadow: string;
  embossShadowOp: number;
  embossLightOp: number;
  cage: string;
  cageSlope: string;
  flange: string;
  shadowOp: number;
  bloom: number;
}

function palette(dark: boolean): Palette {
  // White ABS. In a dark theme the same plastic is drawn as it looks in a dim room: a little greyer, LEDs bloom more.
  return dark
    ? {
        face0: '#ecece8',
        face1: '#dfdfda',
        face2: '#cbcbc5',
        emboss: '#e4e4df',
        embossShadow: '#000000',
        embossShadowOp: 0.3,
        embossLightOp: 0.55,
        cage: '#f2f2ef',
        cageSlope: '#d6d6d0',
        flange: '#d9d9d4',
        shadowOp: 0.55,
        bloom: 1,
      }
    : {
        face0: '#f8f8f5',
        face1: '#efefeb',
        face2: '#dededa',
        emboss: '#f2f2ee',
        embossShadow: '#000000',
        embossShadowOp: 0.22,
        embossLightOp: 0.95,
        cage: '#fcfcfa',
        cageSlope: '#e3e3de',
        flange: '#ebebe7',
        shadowOp: 0.26,
        bloom: 0.62,
      };
}

function horn(uid: string): SVGTemplateResult {
  return svg`${SLOTS.map(({ x, y0, y1 }) => {
    const w = 2.0;
    return svg`<g>
      <rect x=${x - w / 2 - 0.12} y=${y0 - 0.12} width=${w + 0.24} height=${y1 - y0 + 0.24} rx=${w / 2 + 0.12} fill="#000" opacity="0.08" />
      <rect x=${x - w / 2} y=${y0} width=${w} height=${y1 - y0} rx=${w / 2} fill="#2b2521" />
      <rect x=${x - w / 2} y=${y0} width=${w} height=${y1 - y0} rx=${w / 2} fill=${`url(#${uid}-slot)`} />
      <path d=${`M${x + w / 2 - 0.05} ${y0 + 1} V${y1 - 1}`} stroke="#fff" stroke-opacity="0.55" stroke-width="0.22" />
    </g>`;
  })}`;
}

function cage(uid: string, pal: Palette): SVGTemplateResult {
  const url = (n: string) => `url(#${uid}-${n})`;
  const { x: X, y0, y1, tip0, tip1, tipX, spine, row0, pitch, rowH } = CAGE;
  const rows = [0, 1, 2, 3, 4].map((k) => row0 + k * pitch);
  const leadOp = 0.95;
  return svg`
    <!-- soft shadow the guard throws across the face, away from the light -->
    <rect x=${-X + 2.6} y=${y0 + 1.4} width=${2 * X} height=${y1 - y0} rx="1.2" fill="#000" opacity=${pal.shadowOp * 0.55} filter=${url('soft')} />
    <!-- footprint: the dark line where the guard stands on the face -->
    <rect x=${-X - 0.15} y=${y0 - 0.15} width=${2 * X + 0.3} height=${y1 - y0 + 0.3} rx="0.9" fill="#3b3e3b" opacity="0.75" />
    <!-- looking down into the guard: dark round the walls, the circuit board's grey-green further in -->
    <rect x=${-X} y=${y0} width=${2 * X} height=${y1 - y0} rx="0.8" fill="#1d2319" />
    ${rows.map(
      (wy) => svg`<rect x=${-X + 0.2} y=${wy} width=${X - spine - 0.2} height=${rowH} fill=${url('winL')} />
        <rect x=${spine} y=${wy} width=${X - spine - 0.2} height=${rowH} fill=${url('winR')} />`,
    )}
    <!-- thermistor: orange-red glass bead on two white leads, seen through the second and third windows -->
    <g clip-path=${url('winClip')}>
      <path d=${`M${BEAD.x - 0.25} ${BEAD.y + 0.8} C${BEAD.x - 0.45} ${BEAD.y + 3.5} ${BEAD.x - 0.9} ${BEAD.y + 5} ${BEAD.x - 0.55} ${BEAD.y + 7.5}`}
        fill="none" stroke="#efeeea" stroke-opacity=${leadOp} stroke-width="0.5" />
      <path d=${`M${BEAD.x + 0.25} ${BEAD.y + 0.8} C${BEAD.x + 0.5} ${BEAD.y + 3.2} ${BEAD.x + 0.1} ${BEAD.y + 5.2} ${BEAD.x + 0.45} ${BEAD.y + 7.5}`}
        fill="none" stroke="#e2e1dc" stroke-opacity=${leadOp} stroke-width="0.5" />
      <ellipse cx=${BEAD.x} cy=${BEAD.y} rx="0.78" ry="1.2" fill=${url('bead')} />
      <ellipse cx=${BEAD.x - 0.25} cy=${BEAD.y - 0.45} rx="0.22" ry="0.32" fill="#fff" opacity="0.7" />
    </g>
    <!-- the tip: a ladder of bars on a central spine, with sloped ends -->
    <path d=${`M${-X} ${y0 + 0.8} Q${-X} ${y0} ${-X + 0.8} ${y0} H${X - 0.8} Q${X} ${y0} ${X} ${y0 + 0.8} V${tip0} H${-X} Z`} fill=${url('slopeTop')} />
    <path d=${`M${-X} ${tip1} H${X} V${y1 - 0.8} Q${X} ${y1} ${X - 0.8} ${y1} H${-X + 0.8} Q${-X} ${y1} ${-X} ${y1 - 0.8} Z`} fill=${url('slopeBot')} />
    <!-- slots through the sloped ends -->
    <rect x="-2.9" y=${y0 + 0.4} width="5.7" height=${tip0 - y0 - 0.3} rx="0.35" fill="#262826" />
    <rect x="-2.6" y=${y0 + 1.6} width="5.1" height=${tip0 - y0 - 1.5} rx="0.25" fill="#7d8580" opacity="0.6" />
    <rect x="-2.7" y=${tip1 + 0.8} width="5.3" height=${y1 - tip1 - 1.1} rx="0.35" fill="#262826" />
    <rect x="-2.4" y=${tip1 + 0.8} width="4.7" height="0.9" rx="0.25" fill="#9aa19c" opacity="0.55" />
    <rect x=${-spine} y=${tip0} width=${2 * spine} height=${tip1 - tip0} fill=${url('tip')} />
    ${[0, 1, 2, 3, 4, 5].map((k) => {
      const top = k === 0 ? tip0 : rows[k - 1] + rowH;
      const bot = k === 5 ? tip1 : rows[k];
      return svg`<rect x=${-tipX} y=${top} width=${2 * tipX} height=${bot - top} fill=${url('tip')} />
        <rect x=${-X} y=${top + 0.25} width=${X - tipX} height=${Math.max(0, bot - top - 0.5)} fill=${pal.cageSlope} />
        <rect x=${tipX} y=${top + 0.25} width=${X - tipX} height=${Math.max(0, bot - top - 0.5)} fill=${pal.cageSlope} opacity="0.8" />
        <rect x=${-tipX} y=${bot - 0.32} width=${2 * tipX} height="0.32" fill="#000" opacity="0.1" />`;
    })}
    <!-- light catching the left edge of the spine and the bars -->
    <path d=${`M${-spine + 0.15} ${tip0} V${tip1}`} stroke="#fff" stroke-width="0.3" />
    <path d=${`M${spine - 0.1} ${tip0} V${tip1}`} stroke="#000" stroke-opacity="0.08" stroke-width="0.3" />
    <path d=${`M${-X + 0.1} ${y0 + 0.8} V${y1 - 0.8}`} stroke="#fff" stroke-opacity="0.65" stroke-width="0.25" />
  `;
}

function lensTest(uid: string, pal: Palette, v: KiddeView): SVGTemplateResult {
  const url = (n: string) => `url(#${uid}-${n})`;
  const { x, y } = TEST;
  return svg`<g transform=${`translate(${x} ${y})`}>
    <!-- the button stands 1.2 mm proud: a small shadow below-right -->
    <circle cx="0.35" cy="0.4" r="4.25" fill="#000" opacity=${pal.shadowOp * 0.45} filter=${url('soft2')} />
    <circle r="4.12" fill="#5f5b57" />
    <circle r="3.92" fill=${url('dome')} />
    <circle r="3.45" fill="none" stroke="#4a4744" stroke-opacity="0.65" stroke-width="0.16" />
    <circle r="2.75" fill=${url('redCore')} />
    <!-- red LED under the lens -->
    ${v.red === 'off'
      ? nothing
      : svg`<g class=${`kd-led kd-red ${v.red}`} opacity=${v.red === 'rapid' ? 1 : 0} style=${v.red === 'standby' ? `animation-duration:${v.period.toFixed(1)}s;animation-delay:${(-v.phase).toFixed(2)}s` : ''}>
          <circle r=${v.trace ? 0 : 9.5} fill=${url('redBloom')} opacity=${pal.bloom} />
          <circle r="2.6" fill=${url('redOn')} />
        </g>`}
    <!-- glints on the clear dome -->
    <path d="M-2.9 -1.6 A3.3 3.3 0 0 1 -0.6 -3.3" fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="0.55" stroke-linecap="round" />
    <ellipse cx="-1.1" cy="-1.5" rx="0.55" ry="0.35" fill="#fff" opacity="0.55" transform="rotate(-35 -1.1 -1.5)" />
    <path d="M1.4 3.2 A3.5 3.5 0 0 0 3.2 1.4" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="0.3" stroke-linecap="round" />
    ${v.cueTest && !v.trace
      ? svg`<circle class="kd-cue" r="6.2" fill="none" style="stroke: var(--aa-accent, #43a047)" stroke-width="0.7" />`
      : nothing}
  </g>`;
}

function lensGreen(uid: string, pal: Palette, v: KiddeView): SVGTemplateResult {
  const url = (n: string) => `url(#${uid}-${n})`;
  const { x, y } = GREEN;
  return svg`<g transform=${`translate(${x} ${y})`}>
    <circle r="4.12" fill="#55524f" />
    <circle r="3.92" fill=${url('flushLens')} />
    <circle r="2.95" fill="none" stroke="#b9bbb9" stroke-opacity="0.55" stroke-width="0.22" />
    <circle r="2.7" fill=${url('greenCore')} />
    ${v.ac
      ? svg`<g class="kd-led kd-green">
          <circle r=${v.trace ? 0 : 8.5} fill=${url('greenBloom')} opacity=${pal.bloom} />
          <circle r="2.65" fill=${url('greenOn')} />
        </g>`
      : nothing}
    <path d="M-2.6 -2.2 A3.4 3.4 0 0 1 -0.4 -3.35" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="0.4" stroke-linecap="round" />
  </g>`;
}

function faceText(uid: string, pal: Palette): SVGTemplateResult {
  const thin = { font: sans, weight: 400 };
  const bold = { font: narrow, weight: 700 };
  return svg`
    ${arcText(uid, 'paint', 'DO NOT PAINT', { r: RING_BASE, a0: 178.2, a1: 209.6, cap: 3.0, ...thin }, pal)}
    ${arcText(uid, 'imp', 'IMPORTANT:', { r: RING_BASE, a0: 211.4, a1: 234.3, cap: RING_CAP, ...thin }, pal)}
    ${arcText(
      uid,
      'see',
      'SEE OWNER’S MANUAL FOR COMPLETE OPERATING INSTRUCTIONS, ADDITIONAL MARKINGS ON BACK, DISCONNECT POWER.',
      { r: RING_BASE, a0: 239.8, a1: 416.1, cap: RING_CAP, ...bold },
      pal,
    )}
    ${arcText(uid, 'hush', 'PUSH TO HUSH', { r: PUSH_BASE, a0: 236.4, a1: 260.0, cap: PUSH_CAP, ...bold }, pal)}
    ${arcText(uid, 'hold', 'PUSH AND HOLD TO TEST', { r: PUSH_BASE, a0: 277.8, a1: 317.8, cap: PUSH_CAP, ...bold }, pal)}
    <!-- read from below, these run anticlockwise with their tops toward the centre -->
    ${arcText(uid, 'off', 'OFF', { r: TWIST_BASE, a0: 163.6, a1: 156.1, cap: 3.0, ...thin }, pal)}
    ${arcText(uid, 'twist', 'TWIST', { r: TWIST_BASE, a0: 152.8, a1: 141.1, cap: 3.0, ...thin }, pal)}
    ${arcText(uid, 'on', 'ON', { r: TWIST_BASE, a0: 137.5, a1: 131.4, cap: 3.0, ...thin }, pal)}
    ${arcArrow(TWIST_BASE - 1.5, 165.7, 172.1, 172.1, pal)}
    ${arcArrow(TWIST_BASE - 1.5, 123.6, 130.0, 123.6, pal)}
    <!-- TEST WEEKLY, straight, under the button -->
    ${[
      [0.12, 0.12, pal.embossShadow, pal.embossShadowOp],
      [-0.08, -0.08, '#ffffff', pal.embossLightOp],
      [0, 0, pal.emboss, 1],
    ].map(
      ([dx, dy, c, op]) => svg`<text x=${Number(dx)} y=${-38.24 + Number(dy)} text-anchor="middle" font-family=${rounded} font-weight="700"
        font-size=${(2.03 / 0.716).toFixed(3)} textLength="19.1" lengthAdjust="spacingAndGlyphs" fill=${String(c)} fill-opacity=${Number(op)}>TEST WEEKLY</text>`,
    )}`;
}

/**
 * The ceiling jet: when a fire heats a room, a thin layer of hot gas spreads
 * out along the ceiling from above the fire, and that is what reaches a heat
 * alarm. Seen from below it is a faint, moving, warm-grey haze, drawn here as
 * soft layers drifting across from a source off to the left. A real jet runs
 * at about 0.5 m/s, which would cross this 24 cm patch of ceiling in half a
 * second and read as flicker, so it is slowed down; its strength follows the
 * temperature.
 */
const HAZE = [
  { cx: 70, cy: 70, rx: 190, ry: 92, dur: 9.5, delay: 0 },
  { cx: 250, cy: 250, rx: 220, ry: 105, dur: 11, delay: -3.1 },
  { cx: 380, cy: 120, rx: 170, ry: 80, dur: 8.2, delay: -5.6 },
  { cx: 150, cy: 190, rx: 240, ry: 120, dur: 12.5, delay: -8.4 },
  { cx: 320, cy: 30, rx: 200, ry: 70, dur: 10.2, delay: -1.7 },
  { cx: 20, cy: 290, rx: 200, ry: 80, dur: 9, delay: -6.9 },
];

function haze(uid: string, heat: number): SVGTemplateResult {
  return svg`<g class="kd-haze" opacity=${Math.min(1, heat).toFixed(3)} style="transition: opacity 3s ease">
    ${HAZE.map(
      (p) => svg`<ellipse class="kd-puff" cx=${p.cx} cy=${p.cy} rx=${p.rx} ry=${p.ry} fill=${`url(#${uid}-haze)`}
        style=${`--a:${-320 - p.cx}px;--b:${VB[0] + 320 - p.cx}px;animation-duration:${p.dur}s;animation-delay:${p.delay}s`} />`,
    )}
  </g>`;
}

export function renderKidde(v: KiddeView, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const pal = palette(v.dark);
  const face = facePath();

  const unit = svg`
    <!-- FACE -->
    <path d=${face} fill=${url('face')} />
    <!-- the rounded edge: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${face} fill="none" stroke=${url('rim')} stroke-width="2.4" transform="scale(0.9811)" />
    <path d=${face} fill="none" stroke="#000" stroke-opacity="0.22" stroke-width="0.35" />
    <circle r=${R_FLAT + 0.2} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="0.3" />
    <!-- keyhole panel: very slightly raised, its 1.5 mm bevel lit on the left -->
    <path d=${panelPath()} fill="none" stroke=${url('bevel')} stroke-width=${PANEL.bevel} />
    ${faceText(uid, pal)}
    ${horn(uid)}
    ${lensGreen(uid, pal, v)}
    ${lensTest(uid, pal, v)}
    ${cage(uid, pal)}
  `;

  const defs = svg`
    <defs>
      <radialGradient id=${id('face')} gradientUnits="userSpaceOnUse" cx="-22" cy="-26" r="98">
        <stop offset="0" stop-color=${pal.face0} />
        <stop offset="0.62" stop-color=${pal.face1} />
        <stop offset="1" stop-color=${pal.face2} />
      </radialGradient>
      <linearGradient id=${id('rim')} gradientUnits="userSpaceOnUse" x1="-48" y1="-48" x2="48" y2="48">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="0.42" stop-color="#ffffff" stop-opacity="0.35" />
        <stop offset="0.6" stop-color="#000000" stop-opacity="0.04" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id=${id('bevel')} gradientUnits="userSpaceOnUse" x1="-29" y1="-6" x2="29" y2="6">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="0.3" stop-color="#ffffff" stop-opacity="0.7" />
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.05" />
        <stop offset="0.68" stop-color="#000000" stop-opacity="0.07" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.13" />
      </linearGradient>
      <radialGradient id=${id('flange')} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${FLANGE}>
        <stop offset="0.88" stop-color="#9c9c97" />
        <stop offset="0.915" stop-color=${pal.flange} stop-opacity="1" />
        <stop offset="0.965" stop-color=${pal.flange} />
        <stop offset="0.99" stop-color="#ffffff" />
        <stop offset="1" stop-color="#c9c9c3" />
      </radialGradient>
      <linearGradient id=${id('lip')} gradientUnits="userSpaceOnUse" x1="-52" y1="-52" x2="52" y2="52">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.9" />
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.15" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.18" />
      </linearGradient>
      <radialGradient id=${id('bodyShadow')} gradientUnits="userSpaceOnUse" cx="2.6" cy="3.4" r="69">
        <stop offset="0.86" stop-color="#000" stop-opacity=${pal.shadowOp * 1.1} />
        <stop offset="0.93" stop-color="#000" stop-opacity=${pal.shadowOp * 0.35} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('ceiling')} gradientUnits="userSpaceOnUse" cx="3" cy="5" r="96">
        <stop offset="0.66" stop-color="#000" stop-opacity=${pal.shadowOp * 0.6} />
        <stop offset="0.8" stop-color="#000" stop-opacity=${pal.shadowOp * 0.18} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <linearGradient id=${id('slopeTop')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${pal.cageSlope} />
        <stop offset="1" stop-color=${pal.cage} />
      </linearGradient>
      <linearGradient id=${id('slopeBot')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${pal.cage} />
        <stop offset="1" stop-color="#c8c9c4" />
      </linearGradient>
      <linearGradient id=${id('tip')} gradientUnits="userSpaceOnUse" x1=${-CAGE.x} y1="0" x2=${CAGE.x} y2="0">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.6" stop-color=${pal.cage} />
        <stop offset="1" stop-color=${pal.cageSlope} />
      </linearGradient>
      <linearGradient id=${id('winL')} gradientUnits="userSpaceOnUse" x1=${-CAGE.x} y1="0" x2=${-CAGE.spine} y2="0">
        <stop offset="0" stop-color="#121710" />
        <stop offset="0.24" stop-color="#1f271d" />
        <stop offset="0.36" stop-color="#5f6c65" />
        <stop offset="1" stop-color="#8e9b95" />
      </linearGradient>
      <linearGradient id=${id('winR')} gradientUnits="userSpaceOnUse" x1=${CAGE.spine} y1="0" x2=${CAGE.x} y2="0">
        <stop offset="0" stop-color="#9aa6a1" />
        <stop offset="0.66" stop-color="#7e8b85" />
        <stop offset="0.76" stop-color="#26301f" />
        <stop offset="1" stop-color="#141a12" />
      </linearGradient>
      <radialGradient id=${id('bead')} cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stop-color="#e8875f" />
        <stop offset="0.45" stop-color="#bf5238" />
        <stop offset="1" stop-color="#6d2414" />
      </radialGradient>
      <clipPath id=${id('winClip')}>
        ${[0, 1, 2, 3, 4].map((k) => svg`<rect x=${-CAGE.x} y=${CAGE.row0 + k * CAGE.pitch} width=${2 * CAGE.x} height=${CAGE.rowH} />`)}
      </clipPath>
      <linearGradient id=${id('slot')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.45" />
        <stop offset="0.35" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#6b5f55" stop-opacity="0.35" />
      </linearGradient>
      <radialGradient id=${id('dome')} cx="0.36" cy="0.32" r="0.75">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.45" stop-color="#e3e6e4" />
        <stop offset="0.8" stop-color="#a6aba8" />
        <stop offset="1" stop-color="#6c706d" />
      </radialGradient>
      <radialGradient id=${id('flushLens')} cx="0.4" cy="0.36" r="0.72">
        <stop offset="0" stop-color="#8d928f" />
        <stop offset="0.7" stop-color="#5d625f" />
        <stop offset="1" stop-color="#3f4341" />
      </radialGradient>
      <radialGradient id=${id('redCore')} cx="0.45" cy="0.42" r="0.6">
        <stop offset="0" stop-color="#5e1c22" />
        <stop offset="0.65" stop-color="#3a1317" />
        <stop offset="1" stop-color="#4a3a3b" />
      </radialGradient>
      <radialGradient id=${id('redOn')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fff1e6" />
        <stop offset="0.22" stop-color="#ff6a4a" />
        <stop offset="0.65" stop-color="#ff2414" />
        <stop offset="1" stop-color="#d0140c" stop-opacity="0.85" />
      </radialGradient>
      <radialGradient id=${id('redBloom')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ff3a26" stop-opacity="0.75" />
        <stop offset="0.3" stop-color="#ff2a18" stop-opacity="0.28" />
        <stop offset="0.65" stop-color="#ff2010" stop-opacity="0.07" />
        <stop offset="1" stop-color="#ff2010" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('greenCore')} cx="0.45" cy="0.42" r="0.6">
        <stop offset="0" stop-color="#0f2e19" />
        <stop offset="1" stop-color="#03130a" />
      </radialGradient>
      <radialGradient id=${id('greenOn')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#f6ffd8" />
        <stop offset="0.3" stop-color="#d4ea62" />
        <stop offset="0.75" stop-color="#a6d23e" />
        <stop offset="1" stop-color="#7fae2c" stop-opacity="0.9" />
      </radialGradient>
      <radialGradient id=${id('greenBloom')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#c2e852" stop-opacity="0.6" />
        <stop offset="0.35" stop-color="#b5e04a" stop-opacity="0.2" />
        <stop offset="1" stop-color="#b5e04a" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('haze')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${v.dark ? '#ffb27a' : '#c98a5e'} stop-opacity=${v.dark ? 0.2 : 0.17} />
        <stop offset="0.45" stop-color=${v.dark ? '#ffa266' : '#c4835a'} stop-opacity=${v.dark ? 0.1 : 0.085} />
        <stop offset="1" stop-color=${v.dark ? '#ff9a5c' : '#c07e56'} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('warm')} gradientUnits="userSpaceOnUse" cx=${CX - 120} cy=${CY} r="330">
        <stop offset="0" stop-color="#ff9a52" stop-opacity="0.22" />
        <stop offset="1" stop-color="#ff9a52" stop-opacity="0" />
      </radialGradient>
      <filter id=${id('soft')} x="-30%" y="-20%" width="160%" height="140%"><feGaussianBlur stdDeviation="1.3" /></filter>
      <filter id=${id('soft2')} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.35" /></filter>
    </defs>`;

  if (v.trace) {
    return html`<svg viewBox=${`0 0 ${KIDDE_REF.w} ${KIDDE_REF.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm">
      ${defs}
      <g transform=${`translate(${REF_CX} ${REF_CY}) scale(${REF_PX_PER_MM}) rotate(${REF_ROT}) translate(${REF_DX} 0)`}>${unit}</g>
    </svg>`;
  }

  return html`<svg viewBox=${`0 0 ${VB[0]} ${VB[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label=${t('Kidde HD135F heat alarm on the ceiling')}>
    ${defs}
    <!-- warm cast over the ceiling while hot gas flows along it -->
    <rect x="0" y="0" width=${VB[0]} height=${VB[1]} fill=${url('warm')} opacity=${Math.min(1, v.heat).toFixed(3)}
      style="transition: opacity 2.5s ease" />
    <g transform=${`translate(${CX} ${CY}) scale(${S})`}>
      <!-- light the unit blocks from the ceiling around it -->
      <circle cx="3" cy="5" r="96" fill=${url('ceiling')} />
      <!-- TRIM RING flange at the ceiling, in the shade of the body near its edge -->
      <circle r=${FLANGE} fill=${url('flange')} />
      <circle r=${FLANGE - 0.75} fill="none" stroke=${url('lip')} stroke-width="1.3" />
      <circle r=${FLANGE} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.3" />
      <circle r="69" fill=${url('bodyShadow')} />
      ${unit}
    </g>
    ${v.heat > 0.01 ? haze(uid, v.heat) : nothing}
  </svg>`;
}

/** LED cadences from the user guide; the horn indicator in the overlay uses temporal-3. */
export const kiddeStageStyles = `
  .kd-red { opacity: 0; }
  .kd-red.rapid { opacity: 1; animation: kd-rapid 1s linear infinite; }
  .kd-red.standby { animation: kd-standby 35s linear infinite; }
  .kd-red.off { opacity: 0; animation: none; }
  /* About one flash a second: on ~0.18 s, off with the brief decay of the diffuser. */
  @keyframes kd-rapid { 0%, 17% { opacity: 1; } 22%, 100% { opacity: 0; } }
  /* One short flash (about 0.12 s) every 30–40 s; the card sets each unit's own period. */
  @keyframes kd-standby { 0%, 0.35% { opacity: 1; } 0.6%, 100% { opacity: 0; } }
  .kd-cue { animation: kd-cue 2.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  .kd-puff { animation: kd-drift 10s linear infinite; }
  @keyframes kd-drift {
    from { transform: translate(var(--a), 0); }
    50% { transform: translate(calc((var(--a) + var(--b)) / 2), 6px); }
    to { transform: translate(var(--b), 0); }
  }
  @keyframes kd-cue { 0%, 100% { opacity: 0.25; } 50% { opacity: 0.85; } }
`;
