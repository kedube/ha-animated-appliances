import { html, nothing, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { t } from '../../i18n';

/** The colours the light ring shows. */
export type RingColor = 'blue' | 'green' | 'yellow' | 'red' | 'white';
/** How it shows them: off, a steady glow (as in Google's photos), or pulsing, the only pattern Google describes. */
export type RingPattern = 'off' | 'glow' | 'pulse';

export interface RingLook {
  color: RingColor;
  pattern: RingPattern;
  /** One pulse or one turn, in seconds. */
  period?: number;
  /** 0..1 brightness (the Pathlight's low / medium / high). */
  level?: number;
}

/** View model for the Nest Protect drawing. */
export interface NestView {
  ring: RingLook;
  /**
   * Wired Protects' green power light, above the button: steady on line
   * power, one blink a minute on the backup batteries. Absent on battery
   * Protects.
   */
  power?: 'on' | 'battery';
  /** 0..1 smoke layer drifting along the ceiling. */
  smoke: number;
  /** 0..1 warm haze (heat). */
  heat: number;
  dark: boolean;
  /** Render in reference-photo pixel space for alignment checks (scripts/trace.mjs). */
  trace?: boolean;
}

/*
 * A true elevation of the Nest Protect (2nd gen) face, seen from directly
 * below as it hangs on the ceiling.
 *
 * Traced from Google's straight-on product image (2400 × 2400 px). Its
 * outline fits a rounded square with circular corners to 0.9 px rms (a
 * superellipse fits three times worse): 1052.4 px across, corner radius
 * 266 px. At Google's 134.6 mm that is 7.819 px/mm, so the face is 134.6 mm
 * square with 34.0 mm corners. Everything below is in millimetres from the
 * face centre, +y toward the gap in the printed text ring.
 *
 * The grille, measured hole by hole (1,697 holes found in the photo):
 *  - concentric rings 2.00 mm apart, the first at r = 32.59 mm, each with
 *    exactly 80 holes (4.5° apart); every other ring is turned half a step,
 *    which makes the spiral arms the eye picks out;
 *  - the holes grow outward, from Ø 1.42 mm on the first ring to Ø 2.34 mm
 *    in the corners (0.020 mm wider per mm of radius);
 *  - the rings run on into the corners; along the rim the last hole on each
 *    ray is pulled in to a line 1.8 mm from the edge and made smaller (see
 *    HOLES).
 * The centre button is Ø 54.0 mm. Around it the light ring's lens runs from
 * r = 27.2 to 30.4 mm, brightest at its inner edge, with the bilingual
 * warning printed on its outer part (cap height 1.13 mm, baseline at
 * r = 29.24 mm), starting 3.9° right of the top and ending 3.8° left of it.
 * The "nest" wordmark on the button is 28.4 mm wide with a 10.3 mm
 * x-height, its baseline 5.05 mm below the centre; it stands slightly proud.
 *
 * In the photo the grille sits 0.31 mm left of and 0.09 mm above the
 * outline's centre and is turned 0.07°; the drawing centres it, and only
 * trace mode moves it back.
 */
export const NEST_REF = { w: 2400, h: 2400 };
const REF_CX = 1197.19;
const REF_CY = 1199.45;
const REF_PX_PER_MM = 7.819;
const REF_GRILLE = { dx: -0.31, dy: -0.09, rot: 0.067 };

export const VB: [number, number] = [440, 320];
/** Stage units per millimetre and the face centre on the stage. */
const S = 1.62;
const CX = 300;
const CY = 160;

/** Half the face (134.6 mm square) and its corner radius. */
const HALF = 67.3;
const CORNER = 34.0;
const BUTTON_R = 27.0;
const LENS = { r0: 27.18, r1: 30.37 };
const TEXT = { baseline: 29.24, cap: 1.13, a0: -86.1, a1: 266.2 };
const GRILLE = { r0: 32.587, pitch: 2.0008, perRing: 80, d0: 1.42, grow: 0.01996, margin: 0.91, edgeLine: 1.8, clear: 0.45, dMin: 1.25 };

const WARNING =
  'SMOKE AND CARBON MONOXIDE ALARM. PUSH ONCE TO HUSH. TWICE TO TEST. AVERTISSEUR DE FUMÉE ET MONOXYDE DE CARBONE. APPUYER UNE FOIS : SILENCE. DEUX FOIS : TEST.';

/** Signed distance to the face outline (negative inside). */
function faceDist(x: number, y: number): number {
  const s = HALF - CORNER;
  const qx = Math.abs(x) - s;
  const qy = Math.abs(y) - s;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - CORNER;
}

/** The face outline as a path: a 134.6 mm square with 34 mm corners. */
function facePath(inset = 0): string {
  const h = HALF - inset;
  const r = CORNER - inset;
  const s = h - r;
  return `M${-s} ${-h} H${s} A${r} ${r} 0 0 1 ${h} ${-s} V${s} A${r} ${r} 0 0 1 ${s} ${h} H${-s} A${r} ${r} 0 0 1 ${-h} ${s} V${-s} A${r} ${r} 0 0 1 ${-s} ${-h} Z`;
}

/** A circle as path data, to 0.01 mm (the grille is two paths of 1,683 circles each). */
const circle = (x: number, y: number, r: number) => {
  const f = (v: number) => String(Math.round(v * 100) / 100);
  return `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0`;
};

interface Hole {
  x: number;
  y: number;
  r: number;
}

/**
 * Every hole in the grille (built once). Holes that don't fit on their ring
 * near the rim are pulled in along their ray to 1.8 mm from the edge and
 * shrunk to keep 0.91 mm from the edge and 0.45 mm from their neighbours (or
 * left out below Ø 1.25 mm); one per ray. With the photo's grille centre this
 * gives 1,683 holes, of which 1,682 sit on a hole found in the photo (within
 * 0.6 mm), sized to 0.04 mm on average.
 */
const HOLES: Hole[] = (() => {
  const out: Hole[] = [];
  const pulled = new Set<number>();
  for (let k = 0; ; k++) {
    const R = GRILLE.r0 + k * GRILLE.pitch;
    if (R > HALF * Math.SQRT2 + 2) break;
    const phase = k % 2 === 0 ? 2.25 : 0;
    const dNom = GRILLE.d0 + (R - GRILLE.r0) * GRILLE.grow;
    for (let i = 0; i < GRILLE.perRing; i++) {
      const deg = phase + i * 4.5;
      const ray = Math.round(deg * 100);
      if (pulled.has(ray)) continue;
      const a = (deg * Math.PI) / 180;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      if (-faceDist(R * cos, R * sin) >= GRILLE.margin + dNom / 2) {
        out.push({ x: R * cos, y: R * sin, r: dNom / 2 });
        continue;
      }
      // The outermost hole on this ray: slide it in to the edge line, then size it to fit.
      pulled.add(ray);
      let lo = R - 8;
      let hi = R;
      for (let n = 0; n < 32; n++) {
        const mid = (lo + hi) / 2;
        if (-faceDist(mid * cos, mid * sin) > GRILLE.edgeLine) lo = mid;
        else hi = mid;
      }
      const x = lo * cos;
      const y = lo * sin;
      let d = Math.min(dNom, 2 * (GRILLE.edgeLine - GRILLE.margin));
      for (let j = Math.max(0, out.length - 400); j < out.length; j++) {
        const h = out[j];
        d = Math.min(d, 2 * (Math.hypot(h.x - x, h.y - y) - h.r - GRILLE.clear));
      }
      if (d >= GRILLE.dMin) out.push({ x, y, r: d / 2 });
    }
  }
  return out;
})();

/** The holes as two paths: the dark bore, and the mesh behind it (lit from the upper left). */
const GRILLE_PATHS = (() => {
  const bore: string[] = [];
  const mesh: string[] = [];
  for (const h of HOLES) {
    bore.push(circle(h.x, h.y, h.r));
    // The mesh shows through the hole, its upper-left edge shaded by the wall of the hole.
    const m = h.r * 0.74;
    const off = h.r * 0.17;
    mesh.push(circle(h.x + off, h.y + off, m));
  }
  return { bore: bore.join(''), mesh: mesh.join('') };
})();

export const HOLE_COUNT = HOLES.length;

/**
 * Ring colours: the lens's core, its glow, and the light it throws. The glow
 * colours are sampled from Google's photos of the ring lit in each colour
 * (blue #38dcf3, green #70d64b, yellow #ffcd00, red #ff0500).
 */
const RING_RGB: Record<RingColor, { core: string; glow: string; spill: string }> = {
  blue: { core: '#7ff6ff', glow: '#38dcf3', spill: '56, 205, 245' },
  green: { core: '#b4f58e', glow: '#70d64b', spill: '112, 214, 75' },
  yellow: { core: '#ffe45c', glow: '#ffcd00', spill: '255, 205, 0' },
  red: { core: '#ff5a3e', glow: '#ff1a08', spill: '255, 30, 10' },
  white: { core: '#ffffff', glow: '#f4f8ff', spill: '255, 252, 245' },
};

interface Palette {
  face0: string;
  face1: string;
  face2: string;
  button0: string;
  button1: string;
  lens: string;
  ink: string;
  bore: string;
  /** The wordmark: whiter than the button around it. */
  mark: string;
  mesh0: string;
  mesh1: string;
  shadowOp: number;
  bloom: number;
}

function palette(dark: boolean): Palette {
  // White polycarbonate. In a dark theme it is drawn as it looks in a dim room: a little greyer, and the ring blooms more.
  return dark
    ? {
        face0: '#ededeb',
        face1: '#e0e0dd',
        face2: '#c9c9c5',
        button0: '#dddddb',
        button1: '#c9c9c6',
        lens: '#d3d6d7',
        ink: '#8f9395',
        bore: '#38393b',
        mark: '#f3f3f1',
        mesh0: '#909193',
        mesh1: '#737476',
        shadowOp: 0.55,
        bloom: 1,
      }
    : {
        face0: '#f7f7f5',
        face1: '#eaeae7',
        face2: '#d9d9d5',
        button0: '#e1e1df',
        button1: '#d4d4d1',
        lens: '#e3e5e6',
        ink: '#9a9ea0',
        bore: '#4b4c4e',
        mark: '#fbfbfa',
        mesh0: '#a3a4a6',
        mesh1: '#88898b',
        shadowOp: 0.26,
        bloom: 0.7,
      };
}

const rad = (deg: number) => (deg * Math.PI) / 180;
const pt = (r: number, deg: number) => `${(r * Math.cos(rad(deg))).toFixed(3)} ${(r * Math.sin(rad(deg))).toFixed(3)}`;

/** Arc path at radius r from a0 to a1 (degrees, clockwise when a1 > a0). */
function arc(r: number, a0: number, a1: number): string {
  const sweep = a1 - a0;
  if (Math.abs(sweep) <= 180) return `M${pt(r, a0)} A${r} ${r} 0 0 ${sweep > 0 ? 1 : 0} ${pt(r, a1)}`;
  const mid = a0 + sweep / 2;
  return `M${pt(r, a0)} A${r} ${r} 0 0 ${sweep > 0 ? 1 : 0} ${pt(r, mid)} A${r} ${r} 0 0 ${sweep > 0 ? 1 : 0} ${pt(r, a1)}`;
}

const annulus = (r0: number, r1: number) => `${circle(0, 0, r1)}${circle(0, 0, r0)}`;

const condensed = "'Helvetica Neue Condensed', 'Arial Narrow', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif";

function warningText(uid: string, pal: Palette): SVGTemplateResult {
  const pid = `${uid}-np-warn`;
  const len = (rad(TEXT.a1 - TEXT.a0) * TEXT.baseline).toFixed(2);
  return svg`<path id=${pid} d=${arc(TEXT.baseline, TEXT.a0, TEXT.a1)} fill="none" />
    <text font-family=${condensed} font-size=${(TEXT.cap / 0.716).toFixed(3)} font-weight="400" fill=${pal.ink} fill-opacity="0.92">
      <textPath href=${`#${pid}`} textLength=${len} lengthAdjust="spacingAndGlyphs">${WARNING}</textPath>
    </text>`;
}

/**
 * The "nest" wordmark on the button, built from strokes measured on Google's
 * 8000 px straight-on photo: 2.05 mm strokes with square ends, the n's arch
 * and the e's bowl round, the e running into the n and the s, the s's top
 * running on into the t's crossbar, the t's foot turning right at the
 * baseline. Raised a little: lit edges up and left, a fine shadow down and right.
 */
const WORDMARK_PATH =
  'M-13.375 5.1V-0.87A3.25 3.25 0 0 1-6.875-0.87V5.1' +
  'M2.95-0.5H-4.3' +
  'M2.83-0.86A4.11 4.11 0 1 0 0.93 3.47' +
  'M13.95-4.15H6C4.75-4.15 3.95-3.35 3.95-2.15C3.95-0.75 5-0.25 6.3 0.2C7.75 0.7 8.25 1.5 8.25 2.55C8.25 3.6 7.45 4.05 6.2 4.05H3.3C2.35 4.05 1.55 3.8 0.85 3.25' +
  'M11.4-7.4V2.45A1.6 1.6 0 0 0 13 4.05H13.95';
const WORDMARK_STROKE = 2.05;

function wordmark(pal: Palette): SVGTemplateResult {
  const t = (dx: number, dy: number, stroke: string, op: number, extra = 0) =>
    svg`<path d=${WORDMARK_PATH} transform=${dx || dy ? `translate(${dx} ${dy})` : ''} fill="none" stroke=${stroke}
      stroke-opacity=${op} stroke-width=${WORDMARK_STROKE + extra} stroke-linejoin="round" />`;
  return svg`<g class="np-mark">
    ${t(0.16, 0.2, '#000000', 0.1, 0.25)}
    ${t(-0.1, -0.12, '#ffffff', 0.95, 0.2)}
    ${t(0, 0, '#a9aaa7', 0.55, 0.22)}
    ${t(0, 0, pal.mark, 1)}
  </g>`;
}

/** The light ring: the lens and the light in it, coloured and animated per state. */
function ring(uid: string, pal: Palette, v: NestView): SVGTemplateResult {
  const url = (n: string) => `url(#${uid}-${n})`;
  const look = v.ring;
  const lit = look.pattern !== 'off';
  const c = RING_RGB[look.color];
  return svg`
    <!-- the lens: frosted, slightly greyer than the face -->
    <path d=${annulus(LENS.r0, LENS.r1)} fill-rule="evenodd" fill=${url('lens')} />
    ${lit
      ? lightGroup(
          look,
          svg`<!-- light thrown on the face and the button around the lens -->
          <circle r=${(LENS.r0 + LENS.r1) / 2} fill="none" stroke=${`rgba(${c.spill}, ${(0.4 * pal.bloom).toFixed(2)})`}
            stroke-width=${v.trace ? 0 : 4} filter=${url('bloom')} />
          <!-- the lit lens, brightest at its inner edge -->
          <path d=${annulus(LENS.r0, LENS.r1)} fill-rule="evenodd" fill=${url(`lit-${look.color}`)} />
          <circle r=${LENS.r0 + 0.3} fill="none" stroke=${c.core} stroke-width="0.6" stroke-opacity="0.9" />`,
        )
      : nothing}
    ${warningText(uid, pal)}
    ${powerLight(uid, v)}
  `;
}

/**
 * Wrap lit parts so they follow the ring: its brightness on the outer group,
 * the pulse on the inner one, so the animation doesn't override the brightness.
 */
function lightGroup(look: RingLook, body: SVGTemplateResult, level = look.level ?? 1): SVGTemplateResult {
  return svg`<g opacity=${level.toFixed(2)}><g class=${`np-ring ${look.pattern}`} style=${`--np-period:${look.period ?? 2}s`}>${body}</g></g>`;
}

/**
 * The power light of a wired Protect: a pinhole at 12 o'clock in the gap of
 * the printed ring ("Green light on top of the Nest button", back label).
 */
function powerLight(uid: string, v: NestView): SVGTemplateResult {
  if (!v.power) return svg``;
  const url = (n: string) => `url(#${uid}-${n})`;
  const y = -(TEXT.baseline + 0.5);
  return svg`<g transform=${`translate(0 ${y})`}>
    <circle r="0.62" fill="#7d8a80" fill-opacity="0.55" />
    <g class=${`np-power ${v.power}`}>
      <circle r=${v.trace ? 0 : 2.4} fill=${url('power-bloom')} />
      <circle r="0.55" fill="#b9f78a" />
    </g>
  </g>`;
}

function grille(uid: string, pal: Palette): SVGTemplateResult {
  const url = (n: string) => `url(#${uid}-${n})`;
  return svg`
    <path d=${GRILLE_PATHS.bore} fill=${pal.bore} />
    <path d=${GRILLE_PATHS.mesh} fill=${url('mesh')} />`;
}

/**
 * Smoke along the ceiling: a ceiling jet seen from below, drawn as soft,
 * slowly drifting layers whose density follows the alarm level. Fire smoke
 * runs along a ceiling at about 0.3–1 m/s, which would cross this 25 cm patch
 * in a fraction of a second, so it is slowed down.
 */
const HAZE = [
  { cx: 60, cy: 80, rx: 200, ry: 95, dur: 10.5, delay: 0 },
  { cx: 260, cy: 240, rx: 230, ry: 110, dur: 12, delay: -3.4 },
  { cx: 380, cy: 110, rx: 180, ry: 85, dur: 9.2, delay: -5.9 },
  { cx: 150, cy: 180, rx: 250, ry: 125, dur: 13.5, delay: -8.1 },
  { cx: 320, cy: 30, rx: 210, ry: 75, dur: 11.2, delay: -1.2 },
  { cx: 30, cy: 290, rx: 210, ry: 85, dur: 10, delay: -7.3 },
];

function haze(uid: string, amount: number, fill: string): SVGTemplateResult {
  return svg`<g class="np-haze" opacity=${Math.min(1, amount).toFixed(3)} style="transition: opacity 3s ease">
    ${HAZE.map(
      (p) => svg`<ellipse class="np-puff" cx=${p.cx} cy=${p.cy} rx=${p.rx} ry=${p.ry} fill=${`url(#${uid}-${fill})`}
        style=${`--a:${-320 - p.cx}px;--b:${VB[0] + 320 - p.cx}px;animation-duration:${p.dur}s;animation-delay:${p.delay}s`} />`,
    )}
  </g>`;
}

export function renderNest(v: NestView, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const pal = palette(v.dark);
  const lit = v.ring.pattern !== 'off';
  const c = RING_RGB[v.ring.color];

  // The button, the lens and the grille are concentric; in the reference photo they sit a little off the outline's centre.
  const inner = v.trace ? `translate(${REF_GRILLE.dx} ${REF_GRILLE.dy}) rotate(${REF_GRILLE.rot})` : '';
  const unit = svg`
    <!-- FACE: matte white, lit from the upper left -->
    <path d=${facePath()} fill=${url('face-fill')} />
    <g clip-path=${url('face')}><g transform=${inner}>${grille(uid, pal)}</g></g>
    <!-- the rounded rim: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${facePath(0.45)} fill="none" stroke=${url('rim')} stroke-width="0.9" />
    <path d=${facePath()} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="0.3" />
    <g transform=${inner}>
      <!-- the flat band between the lens and the first ring of holes -->
      <circle r=${LENS.r1 + 0.9} fill="none" stroke=${pal.face0} stroke-width="1.8" stroke-opacity="0.6" />
      ${ring(uid, pal, v)}
      <!-- the button: Ø 54 mm, gently domed, a hairline gap to the lens -->
      <circle r=${BUTTON_R + 0.18} fill="#8d9092" fill-opacity="0.55" />
      <circle cx="0.3" cy="0.4" r=${BUTTON_R} fill="#000" fill-opacity=${(pal.shadowOp * 0.25).toFixed(3)} filter=${url('soft')} />
      <circle r=${BUTTON_R} fill=${url('button')} />
      <circle r=${BUTTON_R - 0.35} fill="none" stroke=${url('button-edge')} stroke-width="0.7" />
      ${lit ? lightGroup(v.ring, svg`<circle r=${BUTTON_R} fill=${url(`edge-${v.ring.color}`)} />`) : nothing}
      ${wordmark(pal)}
    </g>
  `;

  const litGradients = (Object.keys(RING_RGB) as RingColor[]).map((k) => {
    const rgb = RING_RGB[k];
    return svg`<radialGradient id=${id(`lit-${k}`)} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${LENS.r1}>
        <stop offset=${(LENS.r0 / LENS.r1).toFixed(4)} stop-color=${rgb.core} />
        <stop offset=${((LENS.r0 + 0.45) / LENS.r1).toFixed(4)} stop-color=${rgb.glow} />
        <stop offset=${((LENS.r0 + 1.6) / LENS.r1).toFixed(4)} stop-color=${rgb.glow} stop-opacity="0.95" />
        <stop offset=${((LENS.r0 + 2.6) / LENS.r1).toFixed(4)} stop-color=${rgb.glow} stop-opacity="0.6" />
        <stop offset="1" stop-color=${rgb.glow} stop-opacity="0.2" />
      </radialGradient>
      <radialGradient id=${id(`edge-${k}`)} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${BUTTON_R}>
        <stop offset="0.93" stop-color=${rgb.glow} stop-opacity="0" />
        <stop offset="0.985" stop-color=${rgb.glow} stop-opacity="0.2" />
        <stop offset="1" stop-color=${rgb.core} stop-opacity="0.5" />
      </radialGradient>`;
  });

  const defs = svg`
    <defs>
      <clipPath id=${id('face')}><path d=${facePath(0.2)} /></clipPath>
      <radialGradient id=${id('face-fill')} gradientUnits="userSpaceOnUse" cx="-26" cy="-30" r="118">
        <stop offset="0" stop-color=${pal.face0} />
        <stop offset="0.6" stop-color=${pal.face1} />
        <stop offset="1" stop-color=${pal.face2} />
      </radialGradient>
      <linearGradient id=${id('rim')} gradientUnits="userSpaceOnUse" x1="-60" y1="-60" x2="60" y2="60">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="0.45" stop-color="#ffffff" stop-opacity="0.3" />
        <stop offset="0.62" stop-color="#000000" stop-opacity="0.04" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.08" />
      </linearGradient>
      <radialGradient id=${id('mesh')} gradientUnits="userSpaceOnUse" cx="-20" cy="-24" r="110">
        <stop offset="0" stop-color=${pal.mesh0} />
        <stop offset="1" stop-color=${pal.mesh1} />
      </radialGradient>
      <radialGradient id=${id('lens')} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${LENS.r1}>
        <stop offset=${(LENS.r0 / LENS.r1).toFixed(4)} stop-color="#c3c7c9" />
        <stop offset=${((LENS.r0 + 0.8) / LENS.r1).toFixed(4)} stop-color=${pal.lens} />
        <stop offset="1" stop-color=${pal.face0} />
      </radialGradient>
      <radialGradient id=${id('button')} gradientUnits="userSpaceOnUse" cx="-9" cy="-11" r="42">
        <stop offset="0" stop-color=${pal.button0} />
        <stop offset="0.7" stop-color=${pal.button1} />
        <stop offset="1" stop-color=${pal.button1} />
      </radialGradient>
      <linearGradient id=${id('button-edge')} gradientUnits="userSpaceOnUse" x1="-24" y1="-24" x2="24" y2="24">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.9" />
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.15" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.12" />
      </linearGradient>
      ${litGradients}
      <radialGradient id=${id('ceiling')} gradientUnits="userSpaceOnUse" cx="3" cy="5" r="112">
        <stop offset="0.62" stop-color="#000" stop-opacity=${(pal.shadowOp * 0.6).toFixed(3)} />
        <stop offset="0.8" stop-color="#000" stop-opacity=${(pal.shadowOp * 0.18).toFixed(3)} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('cast')} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="150">
        <stop offset="0.3" stop-color=${`rgb(${c.spill})`} stop-opacity="0.32" />
        <stop offset="0.6" stop-color=${`rgb(${c.spill})`} stop-opacity="0.1" />
        <stop offset="1" stop-color=${`rgb(${c.spill})`} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('smoke')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${v.dark ? '#b9b6b2' : '#77736e'} stop-opacity=${v.dark ? 0.32 : 0.26} />
        <stop offset="0.5" stop-color=${v.dark ? '#a9a6a2' : '#7d7974'} stop-opacity=${v.dark ? 0.15 : 0.13} />
        <stop offset="1" stop-color=${v.dark ? '#a9a6a2' : '#7d7974'} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('heat')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${v.dark ? '#ffb27a' : '#c98a5e'} stop-opacity=${v.dark ? 0.2 : 0.17} />
        <stop offset="0.45" stop-color=${v.dark ? '#ffa266' : '#c4835a'} stop-opacity=${v.dark ? 0.1 : 0.085} />
        <stop offset="1" stop-color=${v.dark ? '#ff9a5c' : '#c07e56'} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('power-bloom')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#a6f06a" stop-opacity="0.75" />
        <stop offset="0.4" stop-color="#8fe256" stop-opacity="0.22" />
        <stop offset="1" stop-color="#8fe256" stop-opacity="0" />
      </radialGradient>
      <filter id=${id('bloom')} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.2" /></filter>
      <filter id=${id('soft')} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="0.6" /></filter>
      <filter id=${id('shadow')} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>`;

  if (v.trace) {
    return html`<svg viewBox=${`0 0 ${NEST_REF.w} ${NEST_REF.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nest Protect">
      ${defs}
      <g transform=${`translate(${REF_CX} ${REF_CY}) scale(${REF_PX_PER_MM})`}>${unit}</g>
    </svg>`;
  }

  return html`<svg viewBox=${`0 0 ${VB[0]} ${VB[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label=${t('Nest Protect on the ceiling')}>
    ${defs}
    <g transform=${`translate(${CX} ${CY}) scale(${S})`}>
      <!-- the device blocks some of the room's light from the ceiling around it -->
      <rect x=${-HALF - 40} y=${-HALF - 40} width=${2 * HALF + 80} height=${2 * HALF + 80} fill=${url('ceiling')} />
      <path d=${facePath()} transform="translate(2.6 3.6)" fill="#000" fill-opacity=${(pal.shadowOp * 0.9).toFixed(3)} filter=${url('shadow')} />
      <!-- the light ring lights the ceiling around the Protect -->
      ${lit ? lightGroup(v.ring, svg`<circle r="150" fill=${url('cast')} />`, (v.ring.level ?? 1) * pal.bloom) : nothing}
      ${unit}
    </g>
    ${v.heat > 0.01 ? haze(uid, v.heat, 'heat') : nothing}
    ${v.smoke > 0.01 ? haze(uid, v.smoke, 'smoke') : nothing}
  </svg>`;
}

/**
 * The ring pulses (Google gives no speed; the card uses about two seconds),
 * the wired power light blinks once a minute on its backup batteries, and
 * smoke drifts along the ceiling.
 */
export const nestStageStyles = `
  .np-ring.pulse { animation: np-pulse var(--np-period, 2s) ease-in-out infinite; }
  @keyframes np-pulse { 0%, 100% { opacity: 0.22; } 50% { opacity: 1; } }
  .np-power.battery { animation: np-minute 60s linear infinite; }
  @keyframes np-minute { 0%, 0.5% { opacity: 1; } 0.9%, 100% { opacity: 0; } }
  .np-puff { animation: np-drift 11s linear infinite; }
  @keyframes np-drift {
    from { transform: translate(var(--a), 0); }
    50% { transform: translate(calc((var(--a) + var(--b)) / 2), 6px); }
    to { transform: translate(var(--b), 0); }
  }
`;
