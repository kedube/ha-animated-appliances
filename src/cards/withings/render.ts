import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { COLS, DOT_H, DOT_W, ROWS } from './lcd';
import { t } from '../../i18n';

/** Withings Body+ (WBS05), seen straight down. */
export type ScaleFinish = 'black' | 'white';

export interface ScaleView {
  finish: ScaleFinish;
  dark: boolean;
  /** 'render' draws the LCD white-on-black, as Withings' product renders do (trace checks). */
  lcdStyle?: 'lcd' | 'render';
  /** Render in reference-image space for alignment checks. */
  trace?: boolean;
}

/*
 * A true plan view of the 325 × 325 mm tempered-glass top, drawn in
 * millimetres. Every position comes from the measured table in the research
 * report: Withings' own straight top-down product-sheet render of the black
 * Body+ (1247 × 1123 px, glass at x 141–1108, y 146–1103, about 0.337 mm/px),
 * cross-checked against Best Buy's top-down render of the white model and the
 * outline drawing on p.10 of the 2021 Quick Installation Guide.
 *
 *  - glass 325 × 325, corner radius 15 (measured 14.5–16);
 *  - matte vertical strip 4.3 wide on the centre line, edge to edge, passing
 *    behind the display window and under the logo (4.4 black, 4.2 white);
 *  - matte horizontal band 20 tall (y 152.5–172.5), edge to edge (19.5 black,
 *    20.4 white);
 *  - brushed ("spun") stainless disc Ø 46.5 at the centre;
 *  - display window 66.5 × 44 at y 16.3–60.3 (15.8 on the black render, 16.8
 *    on the white), corner radius 2, with the 61 × 41 mm LCD centred in it;
 *  - lowercase "withings" logotype 27.5 wide, baseline 16.7 above the bottom edge.
 *
 * Deliberate departures from the reference:
 *  - The render's studio lighting paints the black glass a fairly light blue-grey.
 *    The real top is near-black glass, so the same vertical gradient is used
 *    about 20 % darker, with a restrained sheen and the polished bevel hairline
 *    (seen as a light line in every photo) to make it read as glass.
 *  - Features are centred on x = 162.5 (the true centre line); the render's are
 *    0.3–0.5 mm left of it, which is within its edge anti-aliasing.
 *  - Withings' renders use lowercase "withings"; 2021-era units print
 *    "WITHINGS". The current lowercase logotype is drawn, in a geometric sans
 *    stretched to its measured width, since the real typeface isn't available.
 *  - The render's disc has a three-lobed spun-metal highlight; that pattern is
 *    kept. The side view shows the disc standing slightly proud of the glass,
 *    so it gets a small contact shadow; the render has none.
 *  - The render is lit white-on-black; the real LCD is white dots on a blue LED
 *    backlight (Tom's Guide top-down photo, TechRadar close-up). Its lit area
 *    measured 62.8 × 42.5 mm in the photo, consistent with the 61 × 41 mm spec
 *    used here, centred in the window.
 *  - A floor shadow is added under the glass; the render is cut out.
 */
export const WITHINGS_REF = { w: 1247, h: 1123 };
export const VB: [number, number] = [560, 400];

const SIZE = 325;
const CORNER = 15;
const C = SIZE / 2;
const STRIP = { w: 4.3 };
const BAND = { y: 152.5, h: 20 };
const DISC = { r: 46.5 / 2 };
const WIN = { x: C - 66.5 / 2, y: 16.3, w: 66.5, h: 44, r: 2 };
export const LCD_AT = { x: C - 61 / 2, y: WIN.y + (WIN.h - 41) / 2 };
const LOGO = { y: 308.3, w: 27.5, size: 7.0 };

/** Stage placement: the scale 360 units square on the right, room for the readout on the left. */
const K = 360 / SIZE;
const SX = VB[0] - 360 - 16;
const SY = 20;

interface Look {
  glass: Array<[number, string]>;
  strip: [string, number];
  window: string;
  logo: string;
  rim: string;
  hairline: [string, string];
  sheen: number;
}

const LOOKS: Record<ScaleFinish, Look> = {
  black: {
    // The render's gradient (#66768d → #272d3b) about a fifth darker.
    glass: [
      [0, '#55627a'],
      [0.42, '#4b5668'],
      [0.6, '#3f4858'],
      [0.8, '#2f3542'],
      [1, '#1d212a'],
    ],
    strip: ['#000', 0.55],
    window: '#0b0c0e',
    logo: '#7f848d',
    rim: '#14171b',
    hairline: ['rgba(235,240,246,0.85)', 'rgba(200,208,218,0.35)'],
    sheen: 1,
  },
  white: {
    glass: [
      [0, '#f0f1f3'],
      [0.5, '#eaebed'],
      [1, '#dfe0e3'],
    ],
    strip: ['#fff', 0.5],
    window: '#060606',
    logo: '#9d9d9d',
    rim: '#b4b8bd',
    hairline: ['rgba(255,255,255,0.95)', 'rgba(255,255,255,0.6)'],
    sheen: 0.55,
  },
};

const glassPath = (inset = 0) => {
  const r = CORNER - inset;
  const a = inset;
  const b = SIZE - inset;
  return `M${a + r} ${a}H${b - r}A${r} ${r} 0 0 1 ${b} ${a + r}V${b - r}A${r} ${r} 0 0 1 ${b - r} ${b}H${a + r}A${r} ${r} 0 0 1 ${a} ${b - r}V${a + r}A${r} ${r} 0 0 1 ${a + r} ${a}Z`;
};

/**
 * The spun disc: brightness around the centre follows a three-lobed cosine,
 * peaks at 15°, 135° and 255° (measured on the render, 114–217 grey levels),
 * drawn as thin overlapping wedges.
 */
function wedges(): Array<[string, string]> {
  const out: Array<[string, string]> = [];
  const n = 120;
  const r = DISC.r + 0.2;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = ((i + 1.6) / n) * Math.PI * 2;
    const mid = (a0 + a1) / 2;
    const l = 166 + 50 * Math.cos(3 * (mid - (15 * Math.PI) / 180)) + 6 * Math.cos(mid - 0.9);
    const g = Math.round(Math.max(0, Math.min(255, l)));
    const d = `M${C} ${C}L${(C + r * Math.cos(a0)).toFixed(2)} ${(C + r * Math.sin(a0)).toFixed(2)}A${r} ${r} 0 0 1 ${(C + r * Math.cos(a1)).toFixed(2)} ${(C + r * Math.sin(a1)).toFixed(2)}Z`;
    out.push([d, `rgb(${g},${g},${Math.max(0, g - 3)})`]);
  }
  return out;
}
const WEDGES = wedges();

/** Fine concentric turning marks, deterministic so the disc never shimmers between renders. */
const RINGS = Array.from({ length: 46 }, (_, i) => {
  const r = 1.2 + i * 0.48;
  const s = Math.sin(i * 12.9898) * 43758.5453;
  const n = s - Math.floor(s);
  return { r, light: n > 0.5, o: 0.03 + n * 0.05 };
});

function disc(id: (n: string) => string): SVGTemplateResult {
  const url = (n: string) => `url(#${id(n)})`;
  return svg`
    <!-- the disc stands a little proud of the glass -->
    <circle cx=${C + 0.5} cy=${C + 1.3} r=${DISC.r + 0.4} fill="#000" opacity="0.45" filter=${url('discShadow')} />
    <g clip-path=${url('discClip')}>
      ${WEDGES.map(([d, c]) => svg`<path d=${d} fill=${c} />`)}
      ${RINGS.map((g) => svg`<circle cx=${C} cy=${C} r=${g.r} fill="none" stroke=${g.light ? '#fff' : '#000'} stroke-opacity=${g.o.toFixed(3)} stroke-width="0.22" />`)}
      <circle cx=${C} cy=${C} r=${DISC.r} fill=${url('discDome')} />
    </g>
    <!-- turned edge: dark where it faces away from the light, bright where it catches it -->
    <circle cx=${C} cy=${C} r=${DISC.r - 0.3} fill="none" stroke=${url('discRim')} stroke-width="0.7" />
    <circle cx=${C} cy=${C} r=${DISC.r - 0.05} fill="none" stroke="#2a2d31" stroke-opacity="0.55" stroke-width="0.18" />`;
}

function lcd(v: ScaleView, id: (n: string) => string): SVGTemplateResult {
  const url = (n: string) => `url(#${id(n)})`;
  const render = v.lcdStyle === 'render';
  const ink = render ? '#ffffff' : '#eef5ff';
  return svg`
    <g class="lcd" transform=${`translate(${LCD_AT.x} ${LCD_AT.y}) scale(${DOT_W} ${DOT_H})`}>
      <!-- the panel itself, dark without its backlight -->
      <rect width=${COLS} height=${ROWS} fill=${render ? '#0d0d0d' : '#0e1014'} />
      <g class="lcd-bl" opacity="0">
        ${render ? null : svg`<rect width=${COLS} height=${ROWS} fill=${url('backlight')} />`}
        <g filter=${render ? 'none' : url('glow')}>
          <path class="lcd-l1" d="" fill=${ink} fill-opacity="0.18" />
          <path class="lcd-l2" d="" fill=${ink} fill-opacity="0.45" />
          <path class="lcd-l3" d="" fill=${ink} fill-opacity="0.72" />
          <path class="lcd-l4" d="" fill=${ink} />
        </g>
        ${render ? null : svg`<rect class="lcd-grid" width=${COLS} height=${ROWS} fill=${url('grid')} opacity="0" />`}
      </g>
    </g>`;
}

export function renderScale(v: ScaleView, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const look = LOOKS[v.finish] ?? LOOKS.black;
  const glass = glassPath();
  const shadowA = v.dark ? 0.62 : 0.34;

  const scale = svg`
    ${v.trace
      ? null
      : svg`
        <!-- floor shadow: a wide soft one and a tight contact line under the bevel -->
        <path d=${glassPath(-1)} transform="translate(0 7)" fill="#000" opacity=${shadowA} filter=${url('shadowWide')} />
        <path d=${glass} transform="translate(0 1.6)" fill="#000" opacity=${shadowA + 0.1} filter=${url('shadowTight')} />`}

    <!-- tempered glass -->
    <path d=${glass} fill=${url('glass')} />
    <path d=${glass} fill=${url('falloff')} />
    <g clip-path=${url('glassClip')}>
      <!-- matte strips printed under the glass -->
      <rect x=${C - STRIP.w / 2} y="0" width=${STRIP.w} height=${SIZE} fill=${look.strip[0]} opacity=${look.strip[1]} />
      <rect x="0" y=${BAND.y} width=${SIZE} height=${BAND.h} fill=${look.strip[0]} opacity=${look.strip[1]} />
    </g>

    <!-- display window -->
    <rect x=${WIN.x} y=${WIN.y} width=${WIN.w} height=${WIN.h} rx=${WIN.r} fill=${look.window} />
    ${lcd(v, id)}

    <!-- logotype, printed over the strip -->
    <text x=${C} y=${LOGO.y} text-anchor="middle" textLength=${LOGO.w} lengthAdjust="spacingAndGlyphs"
      font-family="'Montserrat','Avenir Next','Avenir','Century Gothic','Helvetica Neue',Arial,sans-serif"
      font-size=${LOGO.size} font-weight="400" fill=${look.logo}>withings</text>

    ${disc(id)}

    <!-- the glass surface: a restrained sheen over everything under it -->
    <path d=${glass} fill=${url('sheen')} opacity=${look.sheen} />
    <!-- polished bevel: a dark outer rim and a light hairline just inside it -->
    <path d=${glassPath(0.35)} fill="none" stroke=${look.rim} stroke-width="0.7" />
    <path d=${glassPath(1.05)} fill="none" stroke=${url('hairline')} stroke-width="0.55" />`;

  const traceT = `translate(141 146) scale(${967.5 / SIZE} ${957.5 / SIZE})`;
  return html`<svg viewBox=${v.trace ? `0 0 ${WITHINGS_REF.w} ${WITHINGS_REF.h}` : `0 0 ${VB[0]} ${VB[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label=${t('Withings Body+ scale, seen from above')}>
    <defs>
      <linearGradient id=${id('glass')} x1="0" x2="0" y1="0" y2="1">
        ${look.glass.map(([o, c]) => svg`<stop offset=${o} stop-color=${c} />`)}
      </linearGradient>
      <!-- slightly darker towards the sides, as under a broad overhead light -->
      <radialGradient id=${id('falloff')} cx="0.5" cy="0.3" r="0.85">
        <stop offset="0.55" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity=${v.finish === 'white' ? 0.05 : 0.18} />
      </radialGradient>
      <linearGradient id=${id('sheen')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.12" />
        <stop offset="0.22" stop-color="#fff" stop-opacity="0.05" />
        <stop offset="0.3" stop-color="#fff" stop-opacity="0.02" />
        <stop offset="0.34" stop-color="#fff" stop-opacity="0.06" />
        <stop offset="0.4" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${id('hairline')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color=${look.hairline[0]} />
        <stop offset="1" stop-color=${look.hairline[1]} />
      </linearGradient>
      <radialGradient id=${id('discDome')} cx="0.42" cy="0.38" r="0.7">
        <stop offset="0" stop-color="#fff" stop-opacity="0.1" />
        <stop offset="0.7" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity="0.08" />
      </radialGradient>
      <linearGradient id=${id('discRim')} x1="0.15" y1="0.1" x2="0.85" y2="0.9">
        <stop offset="0" stop-color="#7d8186" />
        <stop offset="0.5" stop-color="#b9bdc2" />
        <stop offset="1" stop-color="#f2f4f6" />
      </linearGradient>
      <!-- LED edge-lit backlight: a little brighter below centre, indigo towards the edges -->
      <radialGradient id=${id('backlight')} cx="0.5" cy="0.62" r="0.78">
        <stop offset="0" stop-color="#4f74e4" />
        <stop offset="0.65" stop-color="#4463d4" />
        <stop offset="1" stop-color="#3a4cb2" />
      </radialGradient>
      <!-- the gaps between dots, visible once the dots are big enough to resolve -->
      <pattern id=${id('grid')} width="1" height="1" patternUnits="userSpaceOnUse">
        <rect width="1" height="0.13" fill="#17206a" fill-opacity="0.55" />
        <rect width="0.13" height="1" fill="#17206a" fill-opacity="0.55" />
      </pattern>
      <filter id=${id('glow')} x="-10%" y="-20%" width="120%" height="140%">
        <feGaussianBlur stdDeviation="0.45 0.35" result="b" />
        <feComponentTransfer in="b" result="bb"><feFuncA type="linear" slope="0.8" /></feComponentTransfer>
        <feMerge><feMergeNode in="bb" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id=${id('shadowWide')} x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="7" /></filter>
      <filter id=${id('shadowTight')} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.6" /></filter>
      <filter id=${id('discShadow')} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.9" /></filter>
      <clipPath id=${id('glassClip')}><path d=${glass} /></clipPath>
      <clipPath id=${id('discClip')}><circle cx=${C} cy=${C} r=${DISC.r} /></clipPath>
    </defs>
    <g transform=${v.trace ? traceT : `translate(${SX} ${SY}) scale(${K})`}>${scale}</g>
  </svg>`;
}

export interface LcdPaint {
  /** Backlight level 0..1. */
  backlight: number;
  /** Lit-pixel paths for the four brightness steps (dim → full). */
  paths: [string, string, string, string];
  /** Opacity of the dot-gap grid (0 when the dots are too small to resolve). */
  grid: number;
}

/** Push one LCD frame into the drawing without re-rendering the template. */
export function applyLcd(root: ParentNode, p: LcdPaint): void {
  const q = (s: string) => root.querySelector(s);
  q('.lcd-bl')?.setAttribute('opacity', p.backlight.toFixed(3));
  q('.lcd-grid')?.setAttribute('opacity', p.grid.toFixed(2));
  p.paths.forEach((d, i) => q(`.lcd-l${i + 1}`)?.setAttribute('d', d));
}

/** Device pixels per LCD dot (width), for deciding whether the dot grid can be resolved. */
export function dotPixels(root: ParentNode): number {
  const el = root.querySelector('.stage > svg');
  if (!el) return 0;
  const w = el.getBoundingClientRect().width;
  const dpr = typeof devicePixelRatio === 'number' ? devicePixelRatio : 1;
  return (w / VB[0]) * K * DOT_W * dpr;
}
