import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { t } from '../../i18n';

/** Dyson Pure Cool Tower (TP04, product type 438). */
export type DysonFinish = 'white_silver' | 'iron_blue' | 'black_nickel';

export interface DysonView {
  on: boolean;
  auto: boolean;
  speed: number; // 1..10
  night: boolean;
  /** Main LCD metric. */
  lcdValue: string;
  lcdUnit: string;
  lcdLabel: string;
  /** Air-quality colour for the LCD level bar. */
  aqColor: string;
  /** 0..1 position on the level bar. */
  aqLevel: number;
  dark: boolean;
  finish: DysonFinish;
  /** Render in reference-image space for alignment checks. */
  trace?: boolean;
}

/*
 * Geometry is taken from Dyson's own straight-on product render of the TP04
 * (800×1200, tower axis at x=399, loop top y=137, foot bottom y=990) and drawn
 * in that pixel space; the stage transform fits it into the card.
 *
 * The loop is modelled as a solid ring with depth: a front rim, a back rim
 * (smaller, as it is farther from the camera), the outer side surface between
 * them and the inner "tunnel" seen through the aperture. Rotating the tower
 * re-projects all of it, so oscillation looks like a real object turning.
 */
export const DYSON_REF = { w: 800, h: 1200 };
export const VB: [number, number] = [400, 520];
const S = 0.565;
const AX = 399; // tower axis (reference px)
const TX = 262 - AX * S;
const TY = 501 - 990 * S;
const vx = (x: number) => TX + x * S;
const vy = (y: number) => TY + y * S;

const OUT = { w: 82, top: 137, bot: 727 }; // loop outline
const HOLE = { w: 52.5, top: 161, bot: 700 }; // aperture at the front face
const DEPTH = 104; // loop depth, front to back (~0.6 of the base diameter)
const CAM = { d: 1280, y: 302 }; // camera distance and eye height
const CRADLE = { yc: 645, r: 82.5 }; // the cone is cut to cradle the loop's lower curve
const CONE = { top: 680, bot: 758, r0: 73.5, r1: 87 };
const BASE = { r: 87, top: 758, perfTop: 771, perfBot: 942, footTop: 950, bot: 990 };
const LCD_AT = { y: 748, r: 85.5 };
const SLOT = { x: 77.5, top: 227, bot: 635 };
/** Ribs that interrupt the air slots (they get closer together lower down). */
const RIBS = [250, 274.5, 291, 297, 319, 340, 358, 378, 397, 414, 429, 446, 461, 475, 489, 499, 514, 526, 537, 548, 558, 566, 577, 586, 594, 603, 610, 618, 625];

/** Stage-space landmarks for the card's particle effects. */
export const CX = vx(AX);
export const R = BASE.r * S;
export const LOOP = {
  top: vy(OUT.top),
  outerHalfW: OUT.w * S,
  inner: { halfW: HOLE.w * S, top: vy(HOLE.top), bottom: vy(HOLE.bot) },
};
export const SHROUD = { top: vy(BASE.perfTop), bottom: vy(BASE.perfBot) };

type Stops = Array<[number, string]>;
interface Finish {
  face: string;
  faceHi: string;
  edge: string;
  lip: string;
  slot: string;
  /** Outer side surface: back edge, crown, front edge. */
  side: [string, string, string];
  tunnel: [string, string, string];
  cone: Stops;
  metal: Stops;
  holes: string;
  foot: Stops;
}

// Colours sampled from Dyson's renders of each finish.
const FINISHES: Record<DysonFinish, Finish> = {
  white_silver: {
    face: '#f3f6f9',
    faceHi: '#ffffff',
    edge: '#cbd0d4',
    lip: '#c9ced4',
    slot: '#2b2f35',
    side: ['#b3b9c0', '#eef1f4', '#d3d8dd'],
    tunnel: ['#868b92', '#cfd3d8', '#f0f2f5'],
    cone: [
      [0, '#dcdcde'],
      [0.05, '#b4b2b6'],
      [0.13, '#555256'],
      [0.22, '#29272a'],
      [0.33, '#333134'],
      [0.43, '#7a7a7d'],
      [0.51, '#b3b4b6'],
      [0.58, '#c6c7c8'],
      [0.66, '#8c8b8e'],
      [0.75, '#3c3a3d'],
      [0.85, '#242125'],
      [0.93, '#4d4a4c'],
      [0.98, '#a9a6a9'],
      [1, '#c3c0c4'],
    ],
    metal: [
      [0, '#a9b0b8'],
      [0.06, '#c3c9d0'],
      [0.16, '#7f878f'],
      [0.34, '#e3e8f0'],
      [0.47, '#ffffff'],
      [0.6, '#c6cdd4'],
      [0.84, '#81888f'],
      [0.95, '#b9c0c7'],
      [1, '#a1a8af'],
    ],
    holes: '#07090c',
    foot: [
      [0, '#dfe2e7'],
      [0.08, '#cdd1d9'],
      [0.3, '#ececf2'],
      [0.46, '#ffffff'],
      [0.62, '#fbfcfe'],
      [0.8, '#dfe1e6'],
      [0.92, '#c9ccd4'],
      [1, '#dadde2'],
    ],
  },
  iron_blue: {
    face: '#a2a5ae',
    faceHi: '#c4c6ce',
    edge: '#7b7f86',
    lip: '#5c6067',
    slot: '#24272c',
    side: ['#6c7078', '#b9bcc4', '#8f939b'],
    tunnel: ['#55585e', '#8d9199', '#b8bbc3'],
    cone: [
      [0, '#cac9cc'],
      [0.06, '#aca9ac'],
      [0.14, '#46424a'],
      [0.2, '#5a5b5f'],
      [0.28, '#d0d1d4'],
      [0.36, '#76797e'],
      [0.5, '#afafb8'],
      [0.64, '#9b9ca5'],
      [0.76, '#4a4d51'],
      [0.84, '#585c5e'],
      [0.9, '#3b3d40'],
      [0.96, '#858284'],
      [1, '#c9c7ca'],
    ],
    metal: [
      [0, '#0479c4'],
      [0.06, '#0a8ad6'],
      [0.16, '#2d4482'],
      [0.34, '#0a8fe0'],
      [0.47, '#22bcff'],
      [0.6, '#0878c9'],
      [0.84, '#2a4786'],
      [0.95, '#0a86d2'],
      [1, '#0470b8'],
    ],
    holes: '#0b0e18',
    foot: [
      [0, '#a6a7ae'],
      [0.08, '#5d5f67'],
      [0.18, '#3b3d42'],
      [0.35, '#595a63'],
      [0.5, '#9b9ea9'],
      [0.6, '#b2b5bf'],
      [0.75, '#91949e'],
      [0.86, '#4d4e56'],
      [0.94, '#3b3d42'],
      [1, '#6e7079'],
    ],
  },
  black_nickel: {
    face: '#555a61',
    faceHi: '#8d939c',
    edge: '#3e4248',
    lip: '#2a2d31',
    slot: '#141518',
    side: ['#26292d', '#5f636a', '#3f4349'],
    tunnel: ['#1f2124', '#3b3f44', '#5d6268'],
    cone: [
      [0, '#cac9cc'],
      [0.06, '#abaaad'],
      [0.14, '#4a4147'],
      [0.2, '#2b2d30'],
      [0.28, '#b9bdc3'],
      [0.36, '#484d53'],
      [0.5, '#727984'],
      [0.64, '#5a5e66'],
      [0.76, '#1f1f24'],
      [0.84, '#2f2f33'],
      [0.9, '#141517'],
      [0.96, '#878084'],
      [1, '#c9c7ca'],
    ],
    metal: [
      [0, '#cfcccf'],
      [0.06, '#a9a5a8'],
      [0.16, '#565153'],
      [0.34, '#a9a7aa'],
      [0.47, '#e2e0e2'],
      [0.6, '#7a777a'],
      [0.84, '#5b5759'],
      [0.95, '#c4c0c3'],
      [1, '#aeaaad'],
    ],
    holes: '#000000',
    foot: [
      [0, '#939499'],
      [0.08, '#474448'],
      [0.18, '#222023'],
      [0.35, '#3a3b40'],
      [0.5, '#6a6f78'],
      [0.6, '#7b7e88'],
      [0.75, '#61656c'],
      [0.86, '#333237'],
      [0.94, '#201d1f'],
      [1, '#5d5c60'],
    ],
  },
};

// ---- geometry helpers --------------------------------------------------------

/** Racetrack outline (semicircular ends of radius w) around the tower axis. */
function stadium(w: number, top: number, bot: number): string {
  return `M${AX - w} ${top + w} A${w} ${w} 0 0 1 ${AX + w} ${top + w} V${bot - w} A${w} ${w} 0 0 1 ${AX - w} ${bot - w} Z`;
}

function stadiumPts(w: number, top: number, bot: number, n = 16): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= n; i++) {
    const a = Math.PI + (Math.PI * i) / n;
    pts.push([AX + w * Math.cos(a), top + w + w * Math.sin(a)]);
  }
  for (let i = 0; i <= n; i++) {
    const a = (Math.PI * i) / n;
    pts.push([AX + w * Math.cos(a), bot - w + w * Math.sin(a)]);
  }
  return pts;
}

const OUT_D = stadium(OUT.w, OUT.top, OUT.bot);
const HOLE_D = stadium(HOLE.w, HOLE.top, HOLE.bot);
const RING_FACE_D = `${OUT_D} ${HOLE_D}`;
const OUT_PTS = stadiumPts(OUT.w, OUT.top, OUT.bot);

/** Affine projection of a loop rim at depth z (toward the viewer) when the tower is turned. */
interface Proj {
  a: number;
  k: number;
  e: number;
  f: number;
}
function rim(z: number, c: number, s: number): Proj {
  const k = (CAM.d - DEPTH / 2) / (CAM.d - z * c);
  // The aperture flares toward the front, so its side walls barely show head-on;
  // only the ceiling and floor of the tunnel do. Damp the horizontal scaling.
  const kx = 1 - (1 - k) * 0.35;
  return { a: kx * c, k, e: AX + kx * z * s - kx * c * AX, f: CAM.y * (1 - k) };
}
const mat = (p: Proj) => `matrix(${p.a.toFixed(5)} 0 0 ${p.k.toFixed(5)} ${p.e.toFixed(3)} ${p.f.toFixed(3)})`;
const left = (p: Proj) => p.a * (AX - Math.sign(p.a || 1) * OUT.w) + p.e;
const right = (p: Proj) => p.a * (AX + Math.sign(p.a || 1) * OUT.w) + p.e;

function cross(o: [number, number], a: [number, number], b: [number, number]): number {
  return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
}

/** Silhouette of the whole loop: convex hull of its front and back rims. */
function hullPath(near: Proj, far: Proj): string {
  const pts: Array<[number, number]> = [];
  for (const [x, y] of OUT_PTS) {
    pts.push([near.a * x + near.e, near.k * y + near.f]);
    pts.push([far.a * x + far.e, far.k * y + far.f]);
  }
  pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const lower: Array<[number, number]> = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper: Array<[number, number]> = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  const h = lower.slice(0, -1).concat(upper.slice(0, -1));
  return `M${h.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`;
}

const coneR = (y: number) => CONE.r0 + ((y - CONE.top) * (CONE.r1 - CONE.r0)) / (CONE.bot - CONE.top);

/** Height of the cradle cut at azimuth psi (0 = facing the same way as the loop). */
function cutY(psi: number): number {
  const sp = Math.sin(psi);
  let y = 700;
  for (let i = 0; i < 4; i++) {
    const r = coneR(y);
    y = CRADLE.yc + Math.sqrt(Math.max(0, CRADLE.r * CRADLE.r - r * r * sp * sp));
  }
  return y;
}

/** Visible top edge of the cone for a body turned by th (radians). */
function coneEdge(th: number): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= 28; i++) {
    const phi = -Math.PI / 2 + (Math.PI * i) / 28;
    const y = cutY(phi - th);
    pts.push([AX + coneR(y) * Math.sin(phi), y]);
  }
  return pts;
}

function conePaths(th: number): { body: string; edge: string } {
  const e = coneEdge(th);
  const edge = `M${e.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}`;
  const body = `${edge}L${AX + CONE.r1} ${CONE.bot + 1}Q${AX} ${CONE.bot + 5} ${AX - CONE.r1} ${CONE.bot + 1}Z`;
  return { body, edge };
}

const REST_CONE = conePaths(0);

// ---- parts ------------------------------------------------------------------

const stops = (list: Stops) => list.map(([o, c]) => svg`<stop offset=${o} stop-color=${c} />`);

function lcd(v: DysonView, glass: string): SVGTemplateResult {
  const lit = v.on;
  const bright = v.night ? 0.45 : 1;
  const big = v.lcdValue.length > 3 ? 8.2 : 10.5;
  return svg`
    <circle r="16.9" fill="#9aa0a7" />
    <circle r="16.2" fill="#0b0c0e" />
    <circle r="16.2" fill=${`url(#${glass})`} opacity="0.5" />
    <g opacity=${lit ? bright : 0} style="transition: opacity .6s">
      <!-- level bar -->
      <rect x="-11.5" y="-6.5" width="1.4" height="12" rx="0.7" fill="#2a2e34" />
      <rect x="-11.5" y=${5.5 - 12 * v.aqLevel} width="1.4" height=${12 * v.aqLevel} rx="0.7" fill=${v.aqColor} />
      <path d="M-12.4 6.6 l1.3 1.1 l1.3 -1.1" fill="none" stroke=${v.aqColor} stroke-width="0.6" />
      <!-- mode line -->
      <g fill="#f2f5f8" font-family="Helvetica, Arial, sans-serif">
        ${v.auto
          ? svg`<text x="-3.8" y="-7.6" font-size="3.6" font-weight="600" letter-spacing="0.1">AUTO</text>
              <path d="M-7.6 -9.6 q1 -1.2 2 0 t2 0" fill="none" stroke="#f2f5f8" stroke-width="0.5" />`
          : svg`<g>${Array.from({ length: 10 }, (_, i) => svg`<rect x=${-6 + i * 1.3} y=${-7.4 - (i + 1) * 0.35} width="0.8" height=${(i + 1) * 0.35 + 0.5}
              fill=${i < v.speed ? '#f2f5f8' : '#3a3f46'} />`)}</g>`}
        <text x="3" y="4.4" font-size=${big} font-weight="300" text-anchor="end">${v.lcdValue}</text>
        <text x="4" y="-0.6" font-size="2.6">${v.lcdUnit}</text>
        <text x="-3.8" y="9.6" font-size="2.5" letter-spacing="0.1" fill="#b8c0c8">${v.lcdLabel}</text>
      </g>
    </g>`;
}

/** Micro-perforated filter shroud: columns of holes, foreshortened around the cylinder. */
function perforations(color: string): SVGTemplateResult {
  const pitch = 4.2;
  const n = Math.floor(((Math.PI / 2) * BASE.r) / pitch);
  const cols: SVGTemplateResult[] = [];
  for (let j = -n; j <= n; j++) {
    const phi = (j * pitch) / BASE.r;
    const sx = Math.cos(phi);
    if (sx < 0.1) continue;
    const x = AX + BASE.r * Math.sin(phi);
    cols.push(svg`<line x1=${x.toFixed(2)} y1=${BASE.perfTop} x2=${x.toFixed(2)} y2=${BASE.perfBot}
      stroke-dashoffset=${j % 2 ? 1.82 : 0} opacity=${(0.45 + 0.55 * sx).toFixed(2)}
      transform=${`translate(${x.toFixed(2)} 0) scale(${sx.toFixed(3)} 1) translate(${(-x).toFixed(2)} 0)`} />`);
  }
  return svg`<g stroke=${color} stroke-width="2.75" stroke-linecap="round" stroke-dasharray="0 3.64">${cols}</g>`;
}

export function renderDyson(v: DysonView, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const f = FINISHES[v.finish] ?? FINISHES.white_silver;
  const ribs = RIBS.map((y) => `M${AX - SLOT.x - 1.7} ${y}h3.4M${AX + SLOT.x - 1.7} ${y}h3.4`).join('');

  const tower = svg`
    <ellipse cx=${AX} cy="993" rx="128" ry="11" fill=${url('shadow')} />

    <!-- LOOP -->
    <g mask=${url('see')}>
      <path class="l-hull" d=${OUT_D} fill=${url('side')} stroke="#000" stroke-opacity="0.1" stroke-width="1" />
      <line class="l-seam-l" x1="0" y1="0" x2="0" y2="0" stroke=${f.slot} stroke-width="1.8" opacity="0" />
      <line class="l-seam-r" x1="0" y1="0" x2="0" y2="0" stroke=${f.slot} stroke-width="1.8" opacity="0" />
      <path class="l-tunnel" d=${HOLE_D} fill=${url('tunnel')} />
      <!-- back lip of the aperture, seen through the front one -->
      <g clip-path=${url('nh')}><path class="l-far-edge" d=${HOLE_D} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="1.4" /></g>
      <g class="l-near">
        <path d=${RING_FACE_D} fill-rule="evenodd" fill=${f.face} />
        <!-- rounded rim: soft grey outer band, bright crown, grey lip rolling into the aperture -->
        <path d=${stadium(OUT.w - 4.5, OUT.top + 4.5, OUT.bot - 4.5)} fill="none" stroke=${f.edge} stroke-width="9" opacity="0.75" />
        <path d=${stadium(OUT.w - 1, OUT.top + 1, OUT.bot - 1)} fill="none" stroke=${f.edge} stroke-width="2" />
        <path d=${stadium(OUT.w - 15, OUT.top + 13, OUT.bot - 15)} fill="none" stroke=${f.faceHi} stroke-width="9" opacity="0.9" />
        <path d=${stadium(HOLE.w + 3.6, HOLE.top - 3.6, HOLE.bot + 3.6)} fill="none" stroke=${f.lip} stroke-width="7.2" />
        <path d=${stadium(HOLE.w + 0.7, HOLE.top - 0.7, HOLE.bot + 0.7)} fill="none" stroke="#fff" stroke-width="1.4" opacity="0.6" />
        <!-- air slots along the outer edge, broken by internal ribs -->
        <path d=${`M${AX - SLOT.x} ${SLOT.top}V${SLOT.bot}M${AX + SLOT.x} ${SLOT.top}V${SLOT.bot}`} stroke=${f.slot} stroke-width="2.3" />
        <path d=${ribs} stroke=${f.edge} stroke-width="1.6" />
        <path class="l-turn" d=${RING_FACE_D} fill-rule="evenodd" fill="#000" opacity="0" />
      </g>
    </g>

    <!-- CRADLE: polished cone, cut to hold the loop -->
    <path class="cone" d=${REST_CONE.body} fill=${url('cone')} />
    <path class="cone-shade" d=${REST_CONE.body} fill=${url('coneV')} />
    <path class="cone-edge" d=${REST_CONE.edge} fill="none" stroke="#141416" stroke-opacity="0.55" stroke-width="1.6" />
    <g class="lcd" transform=${`translate(${AX} ${LCD_AT.y})`}>${lcd(v, id('glass'))}</g>

    <!-- FILTER SHROUD: solid lip, micro-perforated band, solid lip -->
    <path d=${`M${AX - BASE.r} ${BASE.top}Q${AX} ${BASE.top + 4} ${AX + BASE.r} ${BASE.top}V950H${AX - BASE.r}Z`} fill=${url('metal')} />
    ${perforations(f.holes)}
    <path d=${`M${AX - BASE.r} ${BASE.top}Q${AX} ${BASE.top + 4} ${AX + BASE.r} ${BASE.top}`} fill="none" stroke="#121315" stroke-opacity="0.7" stroke-width="1.8" />
    <path d=${`M${AX - BASE.r} ${BASE.top + 2.4}Q${AX} ${BASE.top + 6.4} ${AX + BASE.r} ${BASE.top + 2.4}`} fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="1.2" />
    <path d=${`M${AX - BASE.r} ${BASE.perfTop - 2}Q${AX} ${BASE.perfTop + 2} ${AX + BASE.r} ${BASE.perfTop - 2}`} fill="none" stroke="#000" stroke-opacity="0.12" stroke-width="1" />

    <!-- FOOT: solid band at the bottom, no vents -->
    <path d=${`M${AX - 88} ${BASE.footTop - 1}Q${AX} ${BASE.footTop + 5} ${AX + 88} ${BASE.footTop - 1}V978Q${AX + 88} 988 ${AX + 76} 989Q${AX} 994 ${AX - 76} 989Q${AX - 88} 988 ${AX - 88} 978Z`}
      fill=${url('foot')} />
    <path d=${`M${AX - 88} ${BASE.footTop - 2.5}Q${AX} ${BASE.footTop + 3.5} ${AX + 88} ${BASE.footTop - 2.5}`} fill="none" stroke="#15171a" stroke-opacity="0.85" stroke-width="2.4" />
    <path d=${`M${AX - 88} ${BASE.footTop + 0.8}Q${AX} ${BASE.footTop + 6.8} ${AX + 88} ${BASE.footTop + 0.8}`} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1.2" />
    <path d=${`M${AX - 88} 957Q${AX} 963 ${AX + 88} 957`} fill="none" stroke="#000" stroke-opacity="0.16" stroke-width="1" />
  `;

  return html`<svg viewBox=${v.trace ? `0 0 ${DYSON_REF.w} ${DYSON_REF.h}` : `0 0 ${VB[0]} ${VB[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label=${t('Dyson Pure Cool tower fan')}>
    <defs>
      <!-- spans the visible outer side surface; endpoints are moved every frame -->
      <linearGradient id=${id('side')} class="g-side" gradientUnits="userSpaceOnUse" x1=${AX - OUT.w} x2=${AX + OUT.w} y1="0" y2="0">
        <stop offset="0" stop-color=${f.side[0]} />
        <stop offset="0.42" stop-color=${f.side[1]} />
        <stop offset="0.75" stop-color=${f.side[1]} />
        <stop offset="1" stop-color=${f.side[2]} />
      </linearGradient>
      <linearGradient id=${id('tunnel')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${f.tunnel[0]} />
        <stop offset="0.025" stop-color=${f.tunnel[0]} />
        <stop offset="0.06" stop-color=${f.tunnel[1]} />
        <stop offset="0.55" stop-color=${f.tunnel[1]} />
        <stop offset="0.93" stop-color=${f.tunnel[2]} />
        <stop offset="1" stop-color=${f.tunnel[2]} />
      </linearGradient>
      <linearGradient id=${id('cone')} gradientUnits="userSpaceOnUse" x1=${AX - BASE.r} x2=${AX + BASE.r} y1="0" y2="0">
        ${stops(f.cone)}
      </linearGradient>
      <linearGradient id=${id('coneV')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.3" />
        <stop offset="0.35" stop-color="#000" stop-opacity="0" />
        <stop offset="0.85" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id=${id('metal')} gradientUnits="userSpaceOnUse" x1=${AX - BASE.r} x2=${AX + BASE.r} y1="0" y2="0">
        ${stops(f.metal)}
      </linearGradient>
      <linearGradient id=${id('foot')} gradientUnits="userSpaceOnUse" x1=${AX - 88} x2=${AX + 88} y1="0" y2="0">
        ${stops(f.foot)}
      </linearGradient>
      <radialGradient id=${id('glass')} cx="0.35" cy="0.25" r="0.8">
        <stop offset="0" stop-color="#fff" stop-opacity="0.35" />
        <stop offset="0.4" stop-color="#fff" stop-opacity="0.04" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('shadow')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${v.dark ? 0.6 : 0.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <clipPath id=${id('fh')}><path class="c-far-hole" d=${HOLE_D} /></clipPath>
      <clipPath id=${id('nh')}><path class="c-near-hole" d=${HOLE_D} /></clipPath>
      <!-- what can be seen straight through the loop: inside both the front and back apertures -->
      <mask id=${id('see')} maskUnits="userSpaceOnUse" x="-400" y="-400" width="1600" height="2000">
        <rect x="-400" y="-400" width="1600" height="2000" fill="#fff" />
        <g clip-path=${url('fh')}><path class="m-near-hole" d=${HOLE_D} fill="#000" /></g>
      </mask>
    </defs>
    ${v.trace ? tower : svg`<g transform=${`translate(${TX.toFixed(3)} ${TY.toFixed(3)}) scale(${S})`}>${tower}</g>`}
  </svg>`;
}

/** Per-frame pose of the rotating body (oscillation). */
export function applyPose(root: ParentNode, deg: number): void {
  const th = (deg * Math.PI) / 180;
  const c = Math.cos(th);
  const s = Math.sin(th);
  const zn = (c >= 0 ? 1 : -1) * (DEPTH / 2);
  const near = rim(zn, c, s);
  const far = rim(-zn, c, s);
  const nm = mat(near);
  const fm = mat(far);
  const q = (sel: string) => root.querySelector(sel);
  for (const sel of ['.l-near', '.l-tunnel', '.m-near-hole', '.c-near-hole']) q(sel)?.setAttribute('transform', nm);
  for (const sel of ['.c-far-hole', '.l-far-edge']) q(sel)?.setAttribute('transform', fm);
  q('.l-hull')?.setAttribute('d', hullPath(near, far));
  q('.l-turn')?.setAttribute('opacity', (0.22 * Math.abs(s)).toFixed(3));

  // The slot seam shows on whichever outer side surface faces the camera.
  const k0 = (near.k + far.k) / 2;
  const f0 = (near.f + far.f) / 2;
  const seam = (cls: string, a: number, b: number) => {
    const el = q(cls);
    if (!el) return;
    const vis = Math.max(0, Math.min(1, (Math.abs(a - b) - 2) / 10));
    el.setAttribute('x1', ((a + b) / 2).toFixed(2));
    el.setAttribute('x2', ((a + b) / 2).toFixed(2));
    el.setAttribute('y1', (k0 * SLOT.top + f0).toFixed(2));
    el.setAttribute('y2', (k0 * SLOT.bot + f0).toFixed(2));
    el.setAttribute('opacity', (0.85 * vis).toFixed(3));
  };
  const nl = left(near);
  const fl = left(far);
  const nr = right(near);
  const fr = right(far);
  seam('.l-seam-l', fl < nl ? fl : nl, nl);
  seam('.l-seam-r', fr > nr ? fr : nr, nr);
  const grad = q('.g-side');
  if (grad) {
    const [x1, x2] = nl - fl >= fr - nr ? [fl, nl] : [fr, nr];
    grad.setAttribute('x1', x1.toFixed(2));
    grad.setAttribute('x2', (Math.abs(x2 - x1) < 1 ? x1 + 1 : x2).toFixed(2));
  }

  const cone = conePaths(th);
  q('.cone')?.setAttribute('d', cone.body);
  q('.cone-shade')?.setAttribute('d', cone.body);
  q('.cone-edge')?.setAttribute('d', cone.edge);

  const lcdEl = q('.lcd');
  if (lcdEl) {
    const x = AX + LCD_AT.r * s;
    lcdEl.setAttribute('transform', `translate(${x.toFixed(2)} ${LCD_AT.y}) scale(${Math.max(0.02, c).toFixed(4)} 1)`);
    lcdEl.setAttribute('opacity', c > 0.15 ? Math.min(1, (c - 0.15) * 4).toFixed(3) : '0');
  }
}

/** Where the air slots are (stage space) for a body turned by deg, for the airflow effect. */
export function airSlots(deg: number): Array<{ x: number; top: number; bottom: number }> {
  const th = (deg * Math.PI) / 180;
  const c = Math.cos(th);
  const near = rim((c >= 0 ? 1 : -1) * (DEPTH / 2), c, Math.sin(th));
  return [-1, 1].map((side) => ({
    x: vx(near.a * (AX + side * SLOT.x) + near.e),
    top: vy(near.k * SLOT.top + near.f),
    bottom: vy(near.k * SLOT.bot + near.f),
  }));
}
