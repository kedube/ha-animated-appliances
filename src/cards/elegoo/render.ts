import { html, svg, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { SCREEN, VAT, VB, frontFrame, leftFrame, screenFrame, stageAt, type Frame2 } from './model';
import { scaleAt, type Camera } from '../../shared/space';
import { t } from '../../i18n';

export { VB };

/** What the touchscreen shows (undefined: it's dark). */
export interface ScreenView {
  mode: 'home' | 'printing' | 'preparing' | 'paused' | 'done' | 'stopped';
  /** Progress, 0–100. */
  pct?: number;
  /** "523/1600" */
  layer?: string;
  /** "1h23m" */
  left?: string;
  file?: string;
  /** What it's doing before the first layer ("Heating"). */
  stage?: string;
  /** The print's thumbnail (the cover image), if Home Assistant has one. */
  cover?: string;
  /** The resin's colour, for the thumbnail when there's no cover image. */
  resin: string;
  /** The status bar's temperature ("30°C"). */
  temp?: string;
}

export interface ResinView {
  cam: Camera;
  dark: boolean;
  screen?: ScreenView;
  /** The drawing's size, when it isn't the stage's (the reference overlays in demo/trace.ts). */
  size?: [number, number];
}

const f2 = (n: number) => n.toFixed(3);
/** An SVG transform putting a face's own millimetres onto the stage. */
export const matrixOf = (f: Frame2) => `matrix(${f2(f.u[0])} ${f2(f.u[1])} ${f2(f.v[0])} ${f2(f.v[1])} ${f2(f.o[0])} ${f2(f.o[1])})`;

const FONT = `'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`;

/**
 * What's printed on the printer was traced on ELEGOO's straight-on picture
 * (S4U_REFS.front), in its own pixels: 1.81 px per mm, x = 0 at px 469.5,
 * the floor at px 1011. This puts those pixels on a face's frame (whose u
 * counts from x = xc).
 */
const inPx = (f: Frame2, xc: number) => `${matrixOf(f)} scale(${f2(1 / 1.81)}) translate(${f2(-(469.5 + 1.81 * xc))} -1011)`;

type Pt = [number, number];
const pts = (p: Pt[]) => p.map(([x, y]) => `${x},${y}`).join(' ');

/** Hatching: stripes rising to the right (`slope` px down per px right, negative), clipped to a polygon. */
function hatch(id: string, clip: Pt[], x0: number, x1: number, top: number, bottom: number, period: number, thick: number, slope: number) {
  const d: string[] = [];
  const dy = slope * (x1 - x0);
  for (let y = top; y < bottom + period - dy; y += period) d.push(`M${x0} ${y.toFixed(2)}L${x1} ${(y + dy).toFixed(2)}V${(y + dy + thick).toFixed(2)}L${x0} ${(y + thick).toFixed(2)}Z`);
  return svg`<clipPath id=${id}><polygon points=${pts(clip)} /></clipPath><path d=${d.join('')} clip-path=${`url(#${id})`} />`;
}

/** The lines, arrows and hatching printed in white on the cover's front, left of the spine (on its turned-back part). */
const coverLeft = (uid: string) => svg`
  <circle cx="211" cy="88.5" r="2.9" />
  <path class="ln" d="M211 88.5L330 176L352.6 198.5V345L323.4 373.5V598.5L352.7 628V648" />
  <polygon points="322.4,397 328.6,404 328.6,561 322.4,568" />
  <circle cx="352.7" cy="648.5" r="2.9" />
  <polygon points="347,177.4 358,177.4 353.6,186.6" />
  ${hatch(`${uid}-hl`, [[320, 195], [343.3, 195], [348.7, 200.7], [348.7, 326], [322, 363], [320, 363]], 319, 350, 185.25, 363, 19, 5.6, -0.75)}`;

/** The same right of the spine: the long line, the bar, "16K", the arrow and the hatching. */
const coverRight = (uid: string) => svg`
  <circle cx="734" cy="76.5" r="3.1" />
  <path class="ln" d="M734 76.5L504 186L480.3 216.5V326.7L505.2 351V465L479.6 490.5V648" />
  <circle cx="479.6" cy="650.3" r="2.9" />
  <polygon points="510,166 527,155 531,155 531,216 510,216" />
  <polygon points="471,193.4 481,193.4 474.6,202.6" />
  <path d="M491 218H529V228.5H491Z
    M491 234H529V240H491Z M491 234H499.5V263H491Z M506.5 234H514.5V263H506.5Z M520 234H529V263H520Z M491 254H514.5V263H491Z
    M491 270H529V275.5H491Z M512 275.5L521 275.5L530 289V297.5H524Z M503 275.5L512 275.5L497.5 299H490V294.5Z" />
  ${hatch(`${uid}-hr`, [[485, 489], [511, 463], [513.3, 463], [513.3, 641.7], [485, 641.7]], 484, 514, 476.4, 642, 19.1, 6, -0.8)}`;

/** ELEGOO's mark on the base's left part: the white frame, its hatched edge, the name and the slogan on the frame's white side. */
const logo = (uid: string) => svg`
  <g class="frame">
    <polygon points="197,707 257,707 257,895 245,895 245,712.5 203,712.5 203,736 197,736" />
    <polygon points="196,926.5 242,895 257,895 257,897.5 211,929 201,935 196,935" />
    ${hatch(`${uid}-hg`, [[196, 738], [204, 738], [204, 905], [196, 912]], 195, 205, 741, 912, 17.6, 4.2, -1.45)}
  </g>
  <text class="name" transform="translate(209.5 728) rotate(90)" font-size="41" font-weight="700" textLength="165" lengthAdjust="spacingAndGlyphs">ELEGOO</text>
  <text class="slogan" transform="translate(248.2 729) rotate(90)" font-size="8.2" font-weight="600" textLength="163" lengthAdjust="spacingAndGlyphs">Create The Future · Innovation At Your Fingertips</text>`;

// ---- the touchscreen ------------------------------------------------------------------------------------

/** The display, in its own mm: x right, y down from its top left corner. */
const DW = SCREEN.display.x1 - SCREEN.display.x0;
const DH = SCREEN.display.y1 - SCREEN.display.y0;
const GREEN = '#3fbf5a';

function clip(s: string, n: number): string {
  return s.length > n ? `${s.slice(0, n - 1)}…` : s;
}

/** The status bar: a thermometer and the temperature, the Wi-Fi mark. */
const statusBar = (s: ScreenView) => svg`
  <rect x="5" y="5.6" width="1.6" height="3.4" rx="0.7" fill=${GREEN} />
  <circle cx="5.8" cy="9.3" r="1.1" fill=${GREEN} />
  ${s.temp ? svg`<text x="8.6" y="9.6" font-size="2.7" fill="#e6e7e9">${s.temp}</text>` : nothing}
  <path d="M50.4 9.6 l1.6 -1.7 a2.4 2.4 0 0 0 -3.2 0 z M47.6 6.9 a4.2 4.2 0 0 1 4.8 0" fill="#c9ccd1" stroke="#c9ccd1" stroke-width="0.35" />
  <rect x="43" y="7" width="3" height="2.4" rx="0.5" fill="none" stroke="#c9ccd1" stroke-width="0.4" />`;

/** A tile on the home screen, its icon and its name. */
function tile(x: number, y: number, label: string, icon: TemplateResult) {
  return svg`<rect x=${x} y=${y} width="26.6" height="37.4" rx="2" fill="#26282b" stroke="#34373b" stroke-width="0.25" />
    <g transform=${`translate(${x + 13.3} ${y + 15.5})`}>${icon}</g>
    <text x=${x + 13.3} y=${y + 29.3} font-size="2.6" fill="#e9eaec" text-anchor="middle">${label}</text>`;
}

const ICON_PRINT = svg`<g fill="none" stroke="#9ea3a9" stroke-width="0.5">
    <rect x="-6" y="-4.6" width="12" height="3.6" rx="0.6" />
    <path d="M-4.2 -4.6 v-1.6 h8.4 v1.6 M-8 3.2 h16 M-6.6 3.2 v-1.8 M6.6 3.2 v-1.8 M-3.5 3.2 v-1.2 M0 3.2 v-1.2 M3.5 3.2 v-1.2" />
  </g>`;
const ICON_TOOL = svg`<g transform="rotate(45)">
    <rect x="-1" y="-8" width="2" height="12" rx="0.6" fill="#d9dce0" />
    <rect x="-1.5" y="1.5" width="3" height="6.5" rx="1" fill=${GREEN} />
  </g>
  <g transform="rotate(-45)">
    <rect x="-1" y="-5" width="2" height="12.5" rx="0.6" fill="#d9dce0" />
    <path d="M-3 -5.5 a3 3 0 1 1 6 0 l-1.4 0.2 v-2.2 h-3.2 v2.2 z" fill="#d9dce0" />
  </g>`;
const ICON_GEAR = svg`<circle r="4.4" fill="none" stroke="#c6c9cd" stroke-width="2.6" stroke-dasharray="1.7 1.75" />
  <circle r="3.6" fill="#c6c9cd" /><circle r="1.6" fill="#26282b" />`;
const ICON_INFO = svg`<rect x="-6" y="-4.4" width="12" height="2.6" rx="1.3" fill="none" stroke="#9ea3a9" stroke-width="0.45" />
  <circle cx="-4.4" cy="-3.1" r="2" fill="#d9dce0" />
  <rect x="-6" y="1.8" width="12" height="2.6" rx="1.3" fill=${GREEN} />
  <circle cx="4.4" cy="3.1" r="2" fill="#f2f3f4" />`;

const home = (s: ScreenView) => svg`${statusBar(s)}
  ${tile(2, 16, 'Print', ICON_PRINT)}${tile(30.9, 16, 'Tool', ICON_TOOL)}
  ${tile(2, 55.8, 'Settings', ICON_GEAR)}${tile(30.9, 55.8, 'Device info', ICON_INFO)}`;

/** A resin print, upside down as it hangs from the plate, in the resin's colour (when there's no cover image). */
function thumb(color: string, x: number, y: number, w: number, h: number) {
  const cx = x + w / 2;
  const top = y + h * 0.16;
  const bot = y + h * 0.86;
  return svg`<rect x=${x} y=${y} width=${w} height=${h} rx="2" fill="#26282b" />
    <rect x=${cx - w * 0.3} y=${top - 1.6} width=${w * 0.6} height="1.6" rx="0.4" fill="#8d9298" />
    <path d=${`M ${cx - w * 0.13} ${top} L ${cx + w * 0.13} ${top} C ${cx + w * 0.2} ${top + h * 0.25}, ${cx + w * 0.06} ${bot - h * 0.2}, ${cx + w * 0.11} ${bot} L ${cx - w * 0.11} ${bot} C ${cx - w * 0.06} ${bot - h * 0.2}, ${cx - w * 0.2} ${top + h * 0.25}, ${cx - w * 0.13} ${top} Z`}
      fill=${color} opacity="0.92" />`;
}

/** The job's screen: the thumbnail, the file, how far it's got, the controls. */
function job(s: ScreenView, uid: string) {
  const pct = Math.max(0, Math.min(100, s.mode === 'done' ? 100 : (s.pct ?? 0)));
  const accent = s.mode === 'paused' ? '#f2a33a' : s.mode === 'stopped' ? '#e5484d' : GREEN;
  const big =
    s.mode === 'preparing' ? 'Preparing' : s.mode === 'done' ? 'Completed' : s.mode === 'stopped' ? 'Stopped' : s.mode === 'paused' ? 'Paused' : `${Math.round(pct)}%`;
  const bigSize = s.mode === 'printing' ? 8 : 5.2;
  const ty = 14;
  const th = 30;
  return svg`${statusBar(s)}
    ${s.cover
      ? svg`<rect x="2" y=${ty} width=${DW - 4} height=${th} rx="2" fill="#26282b" />
          <clipPath id=${`${uid}-thumb`}><rect x="2" y=${ty} width=${DW - 4} height=${th} rx="2" /></clipPath>
          <image href=${s.cover} x="2" y=${ty} width=${DW - 4} height=${th} preserveAspectRatio="xMidYMid meet" clip-path=${`url(#${uid}-thumb)`} />`
      : thumb(s.resin, 2, ty, DW - 4, th)}
    ${s.file ? svg`<text x="3" y="50" font-size="2.6" fill="#c9ccd1">${clip(s.file, 26)}</text>` : nothing}
    <text x="3" y="60" font-size=${bigSize} font-weight="600" fill=${s.mode === 'printing' ? '#fff' : accent}>${big}</text>
    ${s.left && (s.mode === 'printing' || s.mode === 'paused') ? svg`<text x=${DW - 3} y="60" font-size="2.8" fill="#c9ccd1" text-anchor="end">${s.left}</text>` : nothing}
    <rect x="3" y="63" width=${DW - 6} height="1.8" rx="0.9" fill="#33373c" />
    <rect x="3" y="63" width=${((DW - 6) * pct) / 100} height="1.8" rx="0.9" fill=${accent} />
    <text x="3" y="70" font-size="2.6" fill="#9aa0a8">${s.mode === 'preparing' ? s.stage ?? 'Getting ready' : s.layer ? `Layer ${s.layer}` : ''}</text>
    ${s.mode === 'printing' || s.mode === 'paused' || s.mode === 'preparing'
      ? svg`<rect x="2" y="76" width="26.6" height="16.4" rx="2" fill="#26282b" />
          <rect x="30.9" y="76" width="26.6" height="16.4" rx="2" fill="#26282b" />
          ${s.mode === 'paused'
            ? svg`<path d="M13.3 81 l4.6 3.2 l-4.6 3.2 z" fill="#e9eaec" />`
            : svg`<rect x="12.6" y="81" width="1.5" height="6.4" fill="#e9eaec" /><rect x="16" y="81" width="1.5" height="6.4" fill="#e9eaec" />`}
          <rect x="41.8" y="81.8" width="4.8" height="4.8" rx="0.5" fill="#e5484d" />`
      : svg`<rect x="2" y="76" width=${DW - 4} height="16.4" rx="2" fill="#26282b" />
          <text x=${DW / 2} y="85.6" font-size="2.8" fill="#e9eaec" text-anchor="middle">Back to home</text>`}`;
}

function screenUi(s: ScreenView, uid: string) {
  return svg`<g class="el-ui">
    <rect x="0" y="0" width=${DW} height=${DH} rx="0.6" fill="#0b0c0e" />
    ${s.mode === 'home' ? home(s) : job(s, uid)}
  </g>`;
}

/**
 * The studio's softbox in the screen's glass, as on ELEGOO's front picture:
 * a pale band over its left third, almost nothing on its right.
 */
function glare(uid: string) {
  return svg`<defs>
      <linearGradient id=${`${uid}-glare`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity="0.1" />
        <stop offset="0.15" stop-color="#fff" stop-opacity="0.16" />
        <stop offset="0.35" stop-color="#fff" stop-opacity="0.13" />
        <stop offset="0.48" stop-color="#fff" stop-opacity="0.05" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.01" />
      </linearGradient>
    </defs>
    <rect class="el-glare" x="0" y="0" width=${DW} height=${DH} rx="0.6" fill=${`url(#${uid}-glare)`} />`;
}

/** The ∞ ELEGOO puts at the glass's foot. */
const glassMark = svg`<path class="el-mark" d="M58.4 121.4 c-1.1 -1.35 -2.8 -1.35 -2.8 0 s1.7 1.35 2.8 0 s2.8 -1.35 2.8 0 s-1.7 1.35 -2.8 0 z" fill="none" stroke-width="0.55" />`;

/** The UV light, while a layer is exposed: up from the vat over its rim, softly (its opacity is set every frame). */
function uvGlow(cam: Camera, uid: string, size: [number, number]) {
  const rim = stageAt(cam, [0, VAT.y1, VAT.z + VAT.hd]);
  const k = scaleAt(cam, [0, VAT.y1, VAT.z]);
  return svg`<svg class="el-glow" viewBox=${`0 0 ${size[0]} ${size[1]}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id=${`${uid}-uv`}>
        <stop offset="0" stop-color="#b07cff" stop-opacity="0.95" />
        <stop offset="0.45" stop-color="#7d4dff" stop-opacity="0.5" />
        <stop offset="1" stop-color="#5a2cff" stop-opacity="0" />
      </radialGradient>
      <clipPath id=${`${uid}-rim`}><rect x="0" y="0" width=${size[0]} height=${rim[1]} /></clipPath>
    </defs>
    <ellipse cx=${rim[0]} cy=${rim[1]} rx=${(VAT.hw + 14) * k} ry=${78 * k} fill=${`url(#${uid}-uv)`} clip-path=${`url(#${uid}-rim)`} />
  </svg>`;
}

/**
 * The stage: the floor, the inside, the platform, the vat's front, the UV
 * light and the printer (canvases), and over them in SVG what's printed on
 * the printer and what its screen shows, each on its face of the 3D model.
 */
export function renderPrinter(v: ResinView, uid: string, webgl: boolean): TemplateResult {
  const [W, H] = v.size ?? VB;
  const cam = v.cam;
  return html`<canvas class="el-floor"></canvas>
    <canvas class="el-inside"></canvas>
    <canvas class="el-plate"></canvas>
    <canvas class="el-near"></canvas>
    ${webgl ? uvGlow(cam, uid, [W, H]) : nothing}
    <canvas class="el-obj"></canvas>
    <svg class="el-top ${v.dark ? 'el-dark' : ''}" viewBox=${`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label=${t('ELEGOO Saturn 4 Ultra 16K resin 3D printer')} font-family=${FONT}>
      ${webgl
        ? svg`
          <g class="el-print" transform=${inPx(leftFrame(cam, -100, 0.4), -100)}>${coverLeft(uid)}</g>
          <g class="el-print" transform=${inPx(frontFrame(cam, 0.4), 0)}>${coverRight(uid)}</g>
          <g class="el-logo" transform=${inPx(leftFrame(cam, -134, 0.3), -134)}>${logo(uid)}</g>
          <g class="el-screen" transform=${matrixOf(screenFrame(cam))}>
            ${v.screen ? screenUi(v.screen, uid) : nothing}
            ${glare(uid)}
            ${glassMark}
          </g>`
        : svg`<text x=${W / 2} y=${H / 2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">${t('3D view needs WebGL')}</text>`}
    </svg>`;
}

/** What's printed on the printer: white on the cover, the logo's frame white and its name black. */
export const printerStageStyles = `
  .el-print { fill: #fff; opacity: 0.93; }
  .el-print .ln { fill: none; stroke: #fff; stroke-width: 2.4; stroke-linejoin: miter; }
  .el-logo .frame { fill: #f4f5f6; }
  .el-logo .name { fill: #121314; }
  .el-logo .slogan { fill: #1b1c1e; }
  .el-mark { stroke: #c9ccd1; opacity: 0.85; }
  .el-glare { pointer-events: none; }
  .el-dark .el-glare { opacity: 0.5; }
  .el-glow { mix-blend-mode: screen; opacity: 0; pointer-events: none; }
`;
