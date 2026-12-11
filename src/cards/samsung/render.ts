import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { t } from '../../i18n';

/** Samsung S95B QD-OLED (2022): LaserSlim panel on the Space Carbon blade stand. */
export interface TvView {
  on: boolean;
  booting: boolean;
  /** What the screen shows. */
  scene: Scene;
  volume?: number; // 0..1
  muted: boolean;
  showVolume: boolean;
  banner?: string; // input/source banner
  camera: boolean;
  /** Screen size class. The stand and camera are the same physical size on both, so they scale against the panel. */
  size: TvSize;
  dark: boolean;
  /** Draw over the reference photo's pixel space (scripts/trace.mjs). */
  trace?: boolean;
}

export type TvSize = 55 | 65;

export interface Scene {
  kind: 'art' | 'app' | 'live';
  title?: string;
  subtitle?: string;
  bg: [string, string];
  accent: string;
  image?: string;
  /** Colours for the wall glow behind the TV (app screens; the wallpaper lights the wall itself). */
  glow: [string, string];
}

/**
 * Traced from Samsung's straight-on product photo of the 55" S95B (1920 × 1280 px, the "front Gray"
 * gallery image: images.samsung.com/is/image/samsung/p6pim/latin_en/qn55s95bafxza/gallery/
 * latin-en-oled-s95b-qn55s95bafxza-534235771?$ORIGIN_PNG$). In that photo the panel's outer edge
 * spans x 85–1834.5 and y 75.5–1078.5. Sizes are from Samsung's spec sheets (stand 14.3 in wide on
 * both sizes; Slim Fit Cam head 18 mm across).
 */
export const TV_REF = { w: 1920, h: 1280 };
const REF_PANEL = { x: 85, y: 75.5, w: 1749.5 };

export const VB: [number, number] = [600, 396];
const CX = 300;
const L = 30;
const R = 570;
const T = 26;
/** Outline is 1.745 : 1 (48.2 × 27.7 in on the 55"). */
const B = 335.6;
/** Bezels: 3.1 top, 3.6 at the sides and a 6.2 bottom strip. */
export const SCREEN = { x: 33.6, y: 29.1, w: 532.8, h: 300.3 };
const MID = SCREEN.y + SCREEN.h / 2;
/** Panel width in mm. The stand (14.3 in wide) and the Slim Fit Cam don't change with size. */
const PANEL_MM: Record<TvSize, number> = { 55: 1224.3, 65: 1444.3 };
const sans = "'Samsung Sharp Sans', 'SamsungOne', 'Helvetica Neue', Helvetica, Arial, sans-serif";

/** Slow-moving fluid colour fields, like the S95B launch artwork: [cx, cy, rx, ry] as fractions of the screen. */
const BLOBS: Array<[number, number, number, number, string, string]> = [
  [0.22, 0.62, 0.55, 0.62, 'a', 'b1'],
  [0.62, 0.32, 0.5, 0.58, 'b', 'b2'],
  [0.82, 0.78, 0.42, 0.5, 'c', 'b3'],
  [0.42, 0.18, 0.36, 0.4, 'd', 'b4'],
  [0.6, 0.72, 0.3, 0.36, 'e', 'b5'],
];

function blobs(uid: string): SVGTemplateResult[] {
  const { x, y, w, h } = SCREEN;
  return BLOBS.map(
    ([cx, cy, rx, ry, g, cls]) => svg`<ellipse class=${`blob ${cls}`} cx=${x + w * cx} cy=${y + h * cy} rx=${w * rx} ry=${h * ry}
      fill=${`url(#${uid}-${g})`} style="mix-blend-mode:screen" />`,
  );
}

function aurora(uid: string): SVGTemplateResult {
  const { x, y, w, h } = SCREEN;
  return svg`<g class="aurora">
    <rect x=${x} y=${y} width=${w} height=${h} fill="#06121f" />
    ${blobs(uid)}
    <path class="ribbon" d=${`M${x - 20} ${y + h * 0.78} C${x + w * 0.25} ${y + h * 0.45} ${x + w * 0.55} ${y + h * 1.0} ${x + w + 20} ${y + h * 0.42}`}
      fill="none" stroke="#e8fbff" stroke-opacity="0.55" stroke-width="1.4" />
    <path class="ribbon r2" d=${`M${x - 20} ${y + h * 0.66} C${x + w * 0.3} ${y + h * 0.35} ${x + w * 0.6} ${y + h * 0.92} ${x + w + 20} ${y + h * 0.3}`}
      fill="none" stroke="#bff6ff" stroke-opacity="0.35" stroke-width="0.9" />
  </g>`;
}

/**
 * Light the screen throws on the wall behind it. For the wallpaper it's an enlarged copy of the same
 * drifting colour fields (same classes, so the same CSS animation clock), so each edge of the wall takes
 * the colour of the picture next to it and changes with it. App screens are still, so their glow is too.
 */
function wallGlow(v: TvView, uid: string): SVGTemplateResult {
  const url = (n: string) => `url(#${uid}-${n})`;
  const opacity = v.on ? (v.dark ? 0.62 : 0.3) : 0;
  const content =
    v.scene.kind === 'app'
      ? svg`<rect width=${VB[0]} height=${VB[1]} fill=${url('wall')} />`
      : svg`<g transform=${`translate(${CX} ${MID}) scale(1.14 1.24) translate(${-CX} ${-MID})`}>${blobs(uid)}</g>`;
  return svg`<g mask=${url('fade-x')}><g mask=${url('fade-y')}>
    <g class="wall-glow" opacity=${opacity} style="transition: opacity 1.2s ease">${content}</g>
  </g></g>`;
}

function appSplash(s: Scene, uid: string): SVGTemplateResult {
  const { x, y, w, h } = SCREEN;
  return svg`<g>
    <rect x=${x} y=${y} width=${w} height=${h} fill=${`url(#${uid}-appbg)`} />
    <rect x=${x} y=${y} width=${w} height=${h} fill=${`url(#${uid}-vignette)`} />
    ${s.image
      ? svg`<image href=${s.image} x=${x + w / 2 - 70} y=${y + h / 2 - 52} width="140" height="80" preserveAspectRatio="xMidYMid meet" />`
      : svg`<text x=${x + w / 2} y=${y + h / 2 + 4} text-anchor="middle" font-family=${sans} font-weight="800" font-size="40"
          letter-spacing="1" fill=${s.accent}>${s.title ?? ''}</text>`}
    ${s.subtitle
      ? svg`<text x=${x + w / 2} y=${y + h / 2 + 34} text-anchor="middle" font-family=${sans} font-size="13" fill="#fff" fill-opacity="0.75">${s.subtitle}</text>`
      : null}
  </g>`;
}

function lowerThird(s: Scene): SVGTemplateResult | null {
  if (s.kind !== 'live' || !s.title) return null;
  const { x, y, h } = SCREEN;
  return svg`<g>
    <rect x=${x + 24} y=${y + h - 58} width=${Math.min(320, 16 + s.title.length * 9.5)} height="38" rx="6" fill="#000" fill-opacity="0.55" />
    <text x=${x + 38} y=${y + h - 34} font-family=${sans} font-weight="700" font-size="15" fill="#fff">${s.title}</text>
    ${s.subtitle ? svg`<text x=${x + 38} y=${y + h - 22} font-family=${sans} font-size="9" fill="#fff" fill-opacity="0.75">${s.subtitle}</text>` : null}
  </g>`;
}

function volumeOsd(v: TvView): SVGTemplateResult | null {
  if (!v.showVolume || v.volume === undefined) return null;
  const { x, y, w, h } = SCREEN;
  const pct = Math.round(v.volume * 100);
  const bw = 150;
  const ox = x + w / 2 - 110;
  const oy = y + h - 46;
  return svg`<g class="osd">
    <rect x=${ox} y=${oy} width="220" height="28" rx="14" fill="#16181c" fill-opacity="0.86" />
    <path d=${`M${ox + 14} ${oy + 11} h4 l5 -4 v14 l-5 -4 h-4 z`} fill="#fff" />
    ${v.muted
      ? svg`<path d=${`M${ox + 27} ${oy + 10} l7 8 m0 -8 l-7 8`} stroke="#fff" stroke-width="1.6" />`
      : svg`<path d=${`M${ox + 27} ${oy + 10} q3 4 0 8`} fill="none" stroke="#fff" stroke-width="1.4" />`}
    <rect x=${ox + 42} y=${oy + 12.5} width=${bw} height="3" rx="1.5" fill="#fff" fill-opacity="0.25" />
    <rect x=${ox + 42} y=${oy + 12.5} width=${(bw * pct) / 100} height="3" rx="1.5" fill="#fff" />
    <text x=${ox + 204} y=${oy + 18} text-anchor="end" font-family=${sans} font-size="11" font-weight="700" fill="#fff">${v.muted ? '0' : pct}</text>
  </g>`;
}

/**
 * Space Carbon blade stand, in 55" drawing units with the origin at the panel's bottom centre.
 * The ribbed neck has chamfered lower corners; the flat foot plate's top face recedes under the
 * TV, so from the front it reads as a trapezoid above a thin rounded lip.
 */
function stand(k: number, uid: string): SVGTemplateResult {
  const url = (n: string) => `url(#${uid}-${n})`;
  const top = 'M-75.3 12 H75.3 V17 L81.1 33.2 Q81.6 34.8 80 34.8 H-80 Q-81.6 34.8 -81.1 33.2 L-75.3 17 Z';
  const neck = 'M-75.2 0 H75.2 V12.7 L48 15.6 H-48 L-75.2 12.7 Z';
  return svg`<g transform=${`translate(${CX} ${B}) scale(${k})`}>
    <ellipse cx="0" cy="39.2" rx="100" ry="4.4" fill=${url('shadow')} />
    <path d=${top} fill=${url('foot')} />
    <path d=${top} fill=${url('foot-sheen')} />
    <path d=${top} fill=${url('foot-shade')} />
    <path d="M-81.6 35.1 H81.6 C81.6 37.6 79.8 38.7 76 38.7 H-76 C-79.8 38.7 -81.6 37.6 -81.6 35.1 Z" fill=${url('lip')} />
    <path d="M-80.4 35.1 H80.4" stroke="#97969a" stroke-width="0.55" />
    <path d=${neck} fill=${url('ribs')} />
    <path d=${neck} fill=${url('neck-shade')} />
    <path d="M-75.2 12.7 L-48 15.6 H48 L75.2 12.7" fill="none" stroke="#000" stroke-opacity="0.55" stroke-width="0.6" />
    <!-- sensor housing just under the bottom edge -->
    <rect x="-19.8" y="-0.3" width="39.6" height="1.5" rx="0.7" fill="#0a0a0c" />
    <rect x="-6.5" y="0.15" width="13" height="0.6" rx="0.3" fill="#5a5c61" opacity="0.75" />
  </g>`;
}

/** Slim Fit Cam (S95BD): only its round head (18 mm) on a short neck shows above the top edge. */
function camera(k: number, uid: string): SVGTemplateResult {
  const r = 4.06 * k;
  const cy = T - 4.85 * k;
  return svg`<g>
    <rect x=${CX - 2.98 * k} y=${cy} width=${5.96 * k} height=${T - cy + 0.4} fill="#121315" />
    <circle cx=${CX} cy=${cy} r=${r} fill=${`url(#${uid}-cam)`} stroke="#3b3d42" stroke-width=${0.22 * k} />
    <circle cx=${CX} cy=${cy - 0.2 * k} r=${2.45 * k} fill="#17181b" stroke="#4a4d53" stroke-width=${0.3 * k} />
    <circle cx=${CX} cy=${cy - 0.2 * k} r=${1.5 * k} fill="#0b0b0d" />
    <circle cx=${CX} cy=${cy - 0.2 * k} r=${0.95 * k} fill=${`url(#${uid}-lens)`} />
    <circle cx=${CX - 0.32 * k} cy=${cy - 0.55 * k} r=${0.26 * k} fill="#fff" fill-opacity="0.55" />
    <circle cx=${CX} cy=${cy + 3.05 * k} r=${0.34 * k} fill="#2a2c30" />
  </g>`;
}

/** SAMSUNG badge hanging below the bottom bezel, 96 mm in from the right edge. */
function badge(k: number, uid: string): SVGTemplateResult {
  const w = 11.3 * k;
  const x = R - 41.9 * k - w;
  return svg`<g>
    <rect x=${x} y=${B - 0.8} width=${w} height=${0.8 + 1.25 * k} rx=${0.75 * k} fill=${`url(#${uid}-badge)`} />
    <text x=${x + w / 2} y=${B + 0.85 * k} text-anchor="middle" font-family=${sans} font-weight="800" font-size=${1.05 * k}
      letter-spacing=${0.08 * k} fill="#17181b">SAMSUNG</text>
  </g>`;
}

export function renderTv(v: TvView, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const s = v.scene;
  const { x, y, w, h } = SCREEN;
  const k = PANEL_MM[55] / PANEL_MM[v.size];
  const px = (R - L) / REF_PANEL.w;
  const viewBox = v.trace
    ? `${L - REF_PANEL.x * px} ${T - REF_PANEL.y * px} ${TV_REF.w * px} ${TV_REF.h * px}`
    : `0 0 ${VB[0]} ${VB[1]}`;
  return html`<svg viewBox=${viewBox} preserveAspectRatio="xMidYMid meet" role="img"
    class=${v.on ? 'tv-on' : 'tv-off'} aria-label=${t('Samsung S95B OLED TV')}>
    <defs>
      <radialGradient id=${id('a')}><stop offset="0" stop-color="#ff2d9b" stop-opacity="0.95" /><stop offset="1" stop-color="#ff2d9b" stop-opacity="0" /></radialGradient>
      <radialGradient id=${id('b')}><stop offset="0" stop-color="#00e5ff" stop-opacity="0.95" /><stop offset="1" stop-color="#00e5ff" stop-opacity="0" /></radialGradient>
      <radialGradient id=${id('c')}><stop offset="0" stop-color="#9dff2f" stop-opacity="0.85" /><stop offset="1" stop-color="#9dff2f" stop-opacity="0" /></radialGradient>
      <radialGradient id=${id('d')}><stop offset="0" stop-color="#3b5bff" stop-opacity="0.9" /><stop offset="1" stop-color="#3b5bff" stop-opacity="0" /></radialGradient>
      <radialGradient id=${id('e')}><stop offset="0" stop-color="#ffcf3a" stop-opacity="0.7" /><stop offset="1" stop-color="#ffcf3a" stop-opacity="0" /></radialGradient>
      <linearGradient id=${id('appbg')} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color=${s.bg[0]} /><stop offset="1" stop-color=${s.bg[1]} />
      </linearGradient>
      <radialGradient id=${id('vignette')} cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.55" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity="0.55" />
      </radialGradient>
      <linearGradient id=${id('glass')} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.11" />
        <stop offset="0.32" stop-color="#fff" stop-opacity="0.03" />
        <stop offset="0.33" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${id('offscreen')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#16181c" /><stop offset="1" stop-color="#050607" />
      </linearGradient>
      <linearGradient id=${id('edge')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#a3a7ac" /><stop offset="0.5" stop-color="#74787d" /><stop offset="1" stop-color="#8f9398" />
      </linearGradient>
      <!-- stand: dark ribbed neck, satin graphite foot -->
      <pattern id=${id('ribs')} width="8" height="16" patternUnits="userSpaceOnUse">
        <rect width="8" height="16" fill="#141417" />
        <rect x="0" width="0.55" height="16" fill="#2c2c30" />
        <rect x="1.55" width="0.4" height="16" fill="#232326" />
        <rect x="3.3" width="0.65" height="16" fill="#2f2f33" />
        <rect x="4.95" width="0.35" height="16" fill="#202023" />
        <rect x="6.35" width="0.5" height="16" fill="#29292d" />
      </pattern>
      <linearGradient id=${id('neck-shade')} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.06" />
        <stop offset="0.45" stop-color="#000" stop-opacity="0.32" />
        <stop offset="1" stop-color="#000" stop-opacity="0.05" />
      </linearGradient>
      <linearGradient id=${id('foot')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#151417" /><stop offset="0.35" stop-color="#2e2d31" /><stop offset="1" stop-color="#666569" />
      </linearGradient>
      <linearGradient id=${id('foot-sheen')} x1="0" x2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.13" />
        <stop offset="0.25" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.75" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.1" />
      </linearGradient>
      <!-- the TV's shadow on the plate, under the neck -->
      <radialGradient id=${id('foot-shade')} cx="0.5" cy="0" r="0.62">
        <stop offset="0" stop-color="#000" stop-opacity="0.3" /><stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <linearGradient id=${id('lip')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#47464a" /><stop offset="0.35" stop-color="#323135" /><stop offset="1" stop-color="#121214" />
      </linearGradient>
      <linearGradient id=${id('badge')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#b9bcc0" /><stop offset="1" stop-color="#7d8085" />
      </linearGradient>
      <radialGradient id=${id('cam')} cx="0.45" cy="0.4" r="0.6">
        <stop offset="0" stop-color="#26272b" /><stop offset="0.8" stop-color="#0e0f11" /><stop offset="1" stop-color="#1d1e21" />
      </radialGradient>
      <radialGradient id=${id('lens')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#2a1420" /><stop offset="0.55" stop-color="#151218" /><stop offset="0.82" stop-color="#6e6447" /><stop offset="1" stop-color="#2b2a26" />
      </radialGradient>
      <!-- a still app screen lights the wall evenly in its colours (the masks fade it out) -->
      <radialGradient id=${id('wall')} cx="0.5" cy="0.45" r="0.62">
        <stop offset="0.6" stop-color=${s.glow[0]} stop-opacity="0.75" />
        <stop offset="1" stop-color=${s.glow[1]} stop-opacity="0.55" />
      </radialGradient>
      <radialGradient id=${id('shadow')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${v.dark ? 0.7 : 0.35} /><stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <!-- the wall glow fades out before the edge of the drawing -->
      <linearGradient id=${id('fx')} x1="0" x2=${VB[0]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${L / VB[0]} stop-color="#fff" />
        <stop offset=${R / VB[0]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <linearGradient id=${id('fy')} x1="0" x2="0" y1="0" y2=${VB[1]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${T / VB[1]} stop-color="#fff" />
        <stop offset=${B / VB[1]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <mask id=${id('fade-x')} maskUnits="userSpaceOnUse" x="0" y="0" width=${VB[0]} height=${VB[1]}>
        <rect width=${VB[0]} height=${VB[1]} fill=${url('fx')} />
      </mask>
      <mask id=${id('fade-y')} maskUnits="userSpaceOnUse" x="0" y="0" width=${VB[0]} height=${VB[1]}>
        <rect width=${VB[0]} height=${VB[1]} fill=${url('fy')} />
      </mask>
      <clipPath id=${id('screen')}><rect x=${x} y=${y} width=${w} height=${h} /></clipPath>
    </defs>

    ${v.trace ? null : wallGlow(v, uid)}
    ${stand(k, uid)}

    <!-- panel: black bezel inside a thin silver edge, with a deeper bottom strip -->
    <rect x=${L} y=${T} width=${R - L} height=${B - T} rx="1.4" fill="#0b0b0d" />
    <path d=${`M${x} ${y + h + 1.7} H${x + w}`} stroke="#1f1f22" stroke-width="0.45" />
    <rect x=${L + 0.45} y=${T + 0.45} width=${R - L - 0.9} height=${B - T - 0.9} rx="1.1" fill="none" stroke=${url('edge')}
      stroke-width="0.9" opacity=${v.dark ? 0.75 : 1} />
    <path d=${`M${L + 3} ${T + 0.4} H${R - 3}`} stroke="#fff" stroke-opacity=${v.dark ? 0.18 : 0.45} stroke-width="0.5" />
    ${badge(k, uid)}
    ${v.camera ? camera(k, uid) : null}

    <g clip-path=${url('screen')}>
      <rect x=${x} y=${y} width=${w} height=${h} fill=${url('offscreen')} />
      <g class=${`content ${v.on ? 'is-on' : 'is-off'} ${v.booting ? 'booting' : ''}`}>
        ${s.kind === 'app' ? appSplash(s, uid) : aurora(uid)}
        ${lowerThird(s)}
        ${v.banner
          ? svg`<g class="banner">
              <rect x=${x + 22} y=${y + 20} width=${Math.max(90, 24 + v.banner.length * 8)} height="30" rx="15" fill="#16181c" fill-opacity="0.82" />
              <text x=${x + 37} y=${y + 39.5} font-family=${sans} font-weight="700" font-size="13" fill="#fff">${v.banner}</text>
            </g>`
          : null}
        ${volumeOsd(v)}
      </g>
      <!-- glossy anti-glare film catching the room light -->
      <rect x=${x} y=${y} width=${w} height=${h} fill=${url('glass')} opacity=${v.on ? 0.35 : 1} />
    </g>
  </svg>`;
}

export const tvStageStyles = `
  .content { transition: opacity .45s ease; transform-origin: ${CX}px ${MID}px; }
  .content.is-off { opacity: 0; }
  .content.is-on { opacity: 1; }
  .content.booting { animation: aa-boot 1.1s cubic-bezier(.2,.7,.2,1); }
  @keyframes aa-boot {
    0% { opacity: 0; transform: scale(1.035); filter: brightness(2.2) saturate(0); }
    35% { opacity: 1; filter: brightness(1.4) saturate(.6); }
    100% { opacity: 1; transform: scale(1); filter: none; }
  }
  .blob { transform-box: fill-box; transform-origin: center; }
  .b1 { animation: aa-drift1 26s ease-in-out infinite alternate; }
  .b2 { animation: aa-drift2 31s ease-in-out infinite alternate; }
  .b3 { animation: aa-drift3 23s ease-in-out infinite alternate; }
  .b4 { animation: aa-drift4 35s ease-in-out infinite alternate; }
  .b5 { animation: aa-drift2 19s ease-in-out infinite alternate-reverse; }
  @keyframes aa-drift1 { to { transform: translate(90px, -30px) scale(1.15); } }
  @keyframes aa-drift2 { to { transform: translate(-110px, 40px) scale(0.9); } }
  @keyframes aa-drift3 { to { transform: translate(-60px, -70px) scale(1.2); } }
  @keyframes aa-drift4 { to { transform: translate(70px, 60px) scale(1.1); } }
  .ribbon { animation: aa-ribbon 14s ease-in-out infinite alternate; }
  .ribbon.r2 { animation-duration: 18s; }
  @keyframes aa-ribbon { to { transform: translateY(-26px); } }
  /* nothing to see while the panel is dark: hold the wallpaper (screen and wall copies stay in step) */
  .tv-off .blob, .tv-off .ribbon { animation-play-state: paused; }
  .banner, .osd { animation: aa-pop .25s ease-out; }
  @keyframes aa-pop { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
`;
