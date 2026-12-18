import { html, svg, nothing } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { project, type Camera, type V3 } from '../../shared/space';
import { GLASS, NA, POWER_AT, STAGE_CAM, VB, Z_FRONT, onGlass } from './model';
import type { Finish } from './gl';
import { t } from '../../i18n';

export { VB };
export type { Finish };

/**
 * What the player's display shows, as the card works it out from Home
 * Assistant: up to three lines (the top and bottom small, the middle one
 * large), or the time line (where the track is, play or pause, time left)
 * in place of the bottom one.
 */
export interface DisplayView {
  lines: [string, string, string];
  time?: { at: string; left: string; play: 'play' | 'pause' | 'stop' };
}

/**
 * The player as the card draws it: its finish, whether it's on (the display
 * lit, the power light dark, as Marantz has it) and what's on the display.
 */
export interface PlayerView {
  dark: boolean;
  finish: Finish;
  /** on: the display lit; off: nothing lit (Home Assistant can't reach it). */
  power: 'on' | 'off';
  display?: DisplayView;
}

const f2 = (n: number) => n.toFixed(2);
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];

/**
 * An SVG transform that lays a flat drawing (in mm, x right and y down) on the
 * model at o, its x along u and its y along v: the projection's local linear
 * map there, exact at o and good for a few millimetres round it. A surface
 * seen from behind, or all but edge on, shows nothing.
 */
function on(cam: Camera, o: V3, u: V3, v: V3): string {
  const [ox, oy] = project(cam, o);
  const [ux, uy] = project(cam, add(o, u));
  const [vx, vy] = project(cam, add(o, v));
  const [a, b, c, d] = [ux - ox, uy - oy, vx - ox, vy - oy];
  if (a * d - b * c < 0.05 * Math.hypot(a, b) * Math.hypot(c, d)) return 'scale(0)';
  return `matrix(${f2(a)} ${f2(b)} ${f2(c)} ${f2(d)} ${f2(ox)} ${f2(oy)})`;
}

const RIGHT: V3 = [1, 0, 0];
const DOWN: V3 = [0, -1, 0];
const GLASS_DOWN: V3 = [-GLASS.up[0], -GLASS.up[1], -GLASS.up[2]];

/** A point on the front panel (x, y), just proud of it (or of something standing `z` mm off it). */
const panel = (cam: Camera, x: number, y: number, z = 0) => on(cam, [x, y, Z_FRONT + z + 0.05], RIGHT, DOWN);

const SANS = `'Helvetica Neue', Helvetica, Arial, sans-serif`;
/** The display's font: a fixed pitch, drawn condensed as the player's is. */
const MONO = `'DejaVu Sans Mono', Menlo, Consolas, 'Liberation Mono', monospace`;

// ---- printing ------------------------------------------------------------------------------------------

/**
 * Marantz's star: four long points and, between them, four thin ones nearly as long (on Marantz's
 * photo 3.0 mm to the long ones' 3.4), `r` to the long points' tips.
 */
function star(r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8 - Math.PI / 2;
    const k = i % 4 === 0 ? r : i % 2 === 0 ? r * 0.88 : r * 0.2;
    pts.push(`${f2(Math.cos(a) * k)} ${f2(Math.sin(a) * k)}`);
  }
  return `M${pts.join('L')}Z`;
}

/** A label in capitals, centred on (0, 0), cap height `h` mm, tracked out a little. */
const label = (text: string, h: number, fill: string, track = 0.12) =>
  svg`<text x="0" y=${f2(h / 2)} font-family=${SANS} font-size=${f2(h / 0.72)} letter-spacing=${f2(h * track)} text-anchor="middle" fill=${fill}>${text}</text>`;

/**
 * The panel's printing, in Marantz's wide capitals: `w` mm wide as measured on
 * Marantz's photo (a narrow system font is stretched to it), centred `x` mm right.
 */
const wide = (text: string, h: number, w: number, fill: string, x = 0) =>
  svg`<text x=${f2(x)} y=${f2(h / 2)} font-family=${SANS} font-size=${f2(h / 0.72)} font-weight="500" textLength=${f2(w)}
    lengthAdjust="spacingAndGlyphs" text-anchor="middle" fill=${fill}>${text}</text>`;

/** The power symbol, `r` its radius. */
const powerMark = (r: number, ink: string) =>
  svg`<g fill="none" stroke=${ink} stroke-width=${f2(r * 0.24)} stroke-linecap="round">
    <path d=${`M${f2(-r * 0.62)} ${f2(-r * 0.72)}A${f2(r)} ${f2(r)} 0 1 0 ${f2(r * 0.62)} ${f2(-r * 0.72)}`} />
    <path d=${`M0 ${f2(-r * 1.15)}V${f2(-r * 0.15)}`} />
  </g>`;

/** The USB mark (a trident), `s` mm across. */
const usbMark = (s: number, ink: string) =>
  svg`<g transform=${`scale(${f2(s / 10)})`} fill="none" stroke=${ink} stroke-width="0.9" stroke-linecap="round">
    <path d="M-5 0H5M-2 0L0 -2.4H2.2M0 0L1.2 2.2H3" />
    <circle cx="-5" cy="0" r="1.1" fill=${ink} stroke="none" />
    <path d="M5 0L3.6 -1.1V1.1Z" fill=${ink} stroke="none" />
    <rect x="2.2" y="-3.2" width="1.6" height="1.6" fill=${ink} stroke="none" />
    <circle cx="3.6" cy="2.2" r="0.8" fill=${ink} stroke="none" />
  </g>`;

/** A filled triangle pointing along angle `a` (radians, 0 = right), `s` mm long. */
const tri = (a: number, s: number, ink: string) => {
  const c = Math.cos(a);
  const d = Math.sin(a);
  const p = (x: number, y: number) => `${f2(x * c - y * d)} ${f2(x * d + y * c)}`;
  return svg`<path d=${`M${p(s * 0.5, 0)}L${p(-s * 0.5, -s * 0.55)}L${p(-s * 0.5, s * 0.55)}Z`} fill=${ink} />`;
};

/** Skip marks: two triangles and a bar (dir 1 = next, -1 = previous), `s` mm long. */
const skip = (dir: number, s: number, ink: string) =>
  svg`<g transform=${`scale(${dir} 1)`}>
    <g transform=${`translate(${f2(-s * 0.3)} 0)`}>${tri(0, s * 0.55, ink)}</g>
    <g transform=${`translate(${f2(s * 0.18)} 0)`}>${tri(0, s * 0.55, ink)}</g>
    <rect x=${f2(s * 0.45)} y=${f2(-s * 0.3)} width=${f2(s * 0.12)} height=${f2(s * 0.6)} fill=${ink} />
  </g>`;

/**
 * The two labels printed on the display's glass, a wide face in pale grey: `name` over OFF, `name`'s
 * baseline at `y` (mm), as wide as `w`.
 */
const glassLabel = (cam: Camera, x: number, y: number, name: string, w: number, dark: boolean) =>
  svg`<g transform=${on(cam, onGlass(x, y), RIGHT, GLASS_DOWN)}>
    <text font-family=${SANS} font-size="2.35" text-anchor="middle" fill=${dark ? '#8f9298' : '#c9ccd2'}>
      <tspan x="0" y="0" textLength=${w} lengthAdjust="spacingAndGlyphs">${name}</tspan>
      <tspan x="0" y="2.05" textLength="5.1" lengthAdjust="spacingAndGlyphs">OFF</tspan>
    </text>
  </g>`;

/** Everything printed on the front, and the shapes of the lights, for a view. */
function printing(v: PlayerView, cam: Camera): SVGTemplateResult {
  const black = v.finish === 'black';
  // the print: dark on silver-gold, light on black; dimmer in the night's lamp light
  const ink = black ? (v.dark ? '#8e8e92' : '#d9d9dc') : v.dark ? '#26231f' : '#3a3631';
  // the logo's chrome: its face catches the room's light (the lamp's, at night), its sides are dark
  const badge = black
    ? { face: v.dark ? '#a29d96' : '#e9e9eb', rim: '#050506' }
    : { face: v.dark ? '#b9b1a4' : '#f5f3ef', rim: v.dark ? '#211e1a' : '#4a463f' };
  const ringInk = black ? (v.dark ? '#9a9aa0' : '#e2e2e6') : v.dark ? '#2c2a28' : '#45423e';
  const R = NA.ring;
  const glyph = R.proud + 0.05;
  const ringGlyphs = (cx: number, marks: Array<[number, SVGTemplateResult]>) =>
    marks.map(([a, g]) => {
      const r = (R.button + R.gap + R.r - 1.2) / 2 + 0.3;
      // `a` turns as on the screen (y down), the panel's y runs up
      return svg`<g transform=${panel(cam, cx + Math.cos(a) * r, R.y - Math.sin(a) * r, glyph)}>${g}</g>`;
    });
  const s = 2.1;
  const up = -Math.PI / 2;
  const L = NA.level;
  // the scale round LEVEL, as Marantz's photo has it: 11 dots 7.6 mm out, every 30° from lower left (−) over
  // the top to lower right (+), the two ends larger
  const levelDots = Array.from({ length: 11 }, (_, i) => {
    const a = ((240 - i * 30) * Math.PI) / 180;
    return svg`<circle cx=${f2(Math.cos(a) * 7.58)} cy=${f2(-Math.sin(a) * 7.58)} r=${i === 0 || i === 10 ? 0.38 : 0.2} fill=${ink} />`;
  });
  return svg`<g class="na-print">
    <g transform=${panel(cam, 0, 98.3)} font-family="'Rockwell Extra Bold', Rockwell, 'Bookman Old Style', Georgia, serif"
      font-weight="900" font-size="8.4" text-anchor="middle" stroke-linejoin="round">
      <!-- a raised chrome badge: its dark sides, more of them below and to the left, under the bright letters -->
      <text x="0" y="2.75" textLength="47.8" lengthAdjust="spacingAndGlyphs" fill=${badge.rim} stroke=${badge.rim} stroke-width="0.9"
        transform="translate(-0.12 0.22) scale(1 0.92)">marantz</text>
      <text x="0" y="2.75" textLength="47.8" lengthAdjust="spacingAndGlyphs" fill=${badge.face} stroke=${badge.rim} stroke-width="0.3"
        paint-order="stroke" transform="scale(1 0.92)">marantz</text>
    </g>
    <g transform=${panel(cam, 0, 92.9)}>
      <text x="0" y="0.65" font-family=${SANS} font-size="1.85" font-weight="500" textLength="50.8" lengthAdjust="spacing" text-anchor="middle" fill=${ink}>NETWORK AUDIO PLAYER  NA6006</text>
    </g>
    <g transform=${panel(cam, 0, 86.5)}><path d=${star(3.4)} fill=${ink} /></g>
    <g transform=${panel(cam, NA.back.x, 51.6)}>${wide('BACK', 1.35, 7.7, ink)}</g>
    <g transform=${panel(cam, NA.input.x, 51.6)}>${wide('INPUT', 1.35, 8.0, ink)}</g>
    <g transform=${panel(cam, NA.usb.x, 39.9)}>${usbMark(3.6, ink)}</g>
    <g transform=${panel(cam, NA.usb.x, 24.2)}>
      ${wide('5V/1A', 1.3, 8.4, ink, -3.1)}
      <path d="M2.4 -0.45H7M2.4 0.55H3.6M4.1 0.55H5.3M5.8 0.55H7" stroke=${ink} stroke-width="0.25" />
    </g>
    <g transform=${panel(cam, NA.phones.x, 41.4)}>${wide('PHONES', 1.35, 11.8, ink)}</g>
    <g transform=${panel(cam, L.x, 41.4)}>${wide('LEVEL', 1.35, 8.9, ink)}</g>
    <g transform=${panel(cam, L.x, L.y)}>
      ${levelDots}
      <path d="M-6.18 6.56H-5.18M5.31 6.5H6.41M5.86 5.95V7.05" stroke=${ink} stroke-width="0.28" />
    </g>
    ${ringGlyphs(-R.x, [
      [up, tri(up, s, ringInk)],
      [Math.PI / 2, tri(Math.PI / 2, s, ringInk)],
      [Math.PI, tri(Math.PI, s, ringInk)],
      [0, tri(0, s, ringInk)],
    ])}
    <g transform=${panel(cam, -R.x, R.y, R.proud + 0.55)}>${label('ENTER', 0.95, ringInk, 0.06)}</g>
    ${ringGlyphs(R.x, [
      [up, svg`<path d="M-0.75 -0.95H-0.25V0.95H-0.75ZM0.25 -0.95H0.75V0.95H0.25Z" fill=${ringInk} />`],
      [Math.PI / 2, svg`<rect x="-0.85" y="-0.85" width="1.7" height="1.7" fill=${ringInk} />`],
      [Math.PI, skip(-1, 2.6, ringInk)],
      [0, skip(1, 2.6, ringInk)],
    ])}
    <g transform=${panel(cam, R.x, R.y, R.proud + 0.55)}>${tri(0, 2.3, ringInk)}</g>
    <g transform=${on(cam, add(POWER_AT.p, [0, 11.7, 0]), POWER_AT.t, DOWN)}>${powerMark(1.45, ink)}</g>
    <g transform=${on(cam, add(POWER_AT.p, [0, NA.powerLed.y - NA.power.y, 0]), POWER_AT.t, DOWN)}>
      <circle r=${NA.powerLed.r + 0.25} fill=${black ? '#050505' : '#8d867a'} opacity="0.6" />
      <circle r=${NA.powerLed.r} fill="#1a0f0e" />
    </g>
    ${glassLabel(cam, -50.4, 63.5, 'DISPLAY', 10.7, v.dark)}
    ${glassLabel(cam, -50.4, 54.4, 'DIG.OUT', 10.8, v.dark)}
  </g>`;
}

// ---- the display -----------------------------------------------------------------------------------------

/** The display's text area on the glass (x from its middle, width) and its lines' baselines and sizes (mm). */
export const DISPLAY = {
  x: 3.0,
  w: 85.6,
  /**
   * [baseline y, font size, horizontal squeeze, characters across, thinning] for the top, middle and
   * bottom lines. The display's strokes are finer than a monospace font's (0.4 mm on the small lines
   * and 0.75 mm on the big one, in Marantz's photo): `thinning` is a stroke in the glass's black
   * that pares that much off each glyph.
   */
  lines: [
    [60.2, 6.2, 0.78, 29, 0.16],
    [51.2, 9.4, 0.74, 20, 0.34],
    [45.0, 6.2, 0.78, 29, 0.16],
  ] as Array<[number, number, number, number, number]>,
};

/** The glass's black, for paring the display's glyphs. */
const GLASS_BLACK = '#060708';

/** A line of the display at its baseline, centred, scrolling (marquee) when it's too long to fit. */
function displayLine(cam: Camera, text: string, i: number, id: string): SVGTemplateResult {
  const [y, size, squeeze, cols, thin] = DISPLAY.lines[i];
  const pitch = size * 0.6 * squeeze;
  const tr = on(cam, onGlass(DISPLAY.x, y), RIGHT, GLASS_DOWN);
  if (text.length <= cols) {
    return svg`<g transform=${tr} stroke-width=${thin}><text x="0" y="0" font-family=${MONO} font-size=${f2(size)} text-anchor="middle"
      transform=${`scale(${squeeze} 1)`}>${text}</text></g>`;
  }
  // too long: it runs across from the right, the way the player scrolls a long title
  const run = (text.length + 4) * pitch;
  const secs = Math.max(6, (text.length + 4) * 0.32);
  const half = DISPLAY.w / 2;
  return svg`<g transform=${tr} stroke-width=${thin}>
    <clipPath id=${`${id}-l${i}`}><rect x=${f2(-half)} y=${f2(-size)} width=${f2(DISPLAY.w)} height=${f2(size * 1.4)} /></clipPath>
    <g clip-path=${`url(#${id}-l${i})`}>
      <g class="na-scroll" style=${`--na-run: ${f2(-run)}px; animation-duration: ${f2(secs)}s`}>
        <text x=${f2(-half / squeeze)} y="0" font-family=${MONO} font-size=${f2(size)} transform=${`scale(${squeeze} 1)`}
          class="na-pre">${text}    ${text}</text>
      </g>
    </g>
  </g>`;
}

/** The bottom line as the player shows a track: where it is, play or pause, and the time left. */
function timeLine(cam: Camera, tl: NonNullable<DisplayView['time']>): SVGTemplateResult {
  const [y, size, squeeze, , thin] = DISPLAY.lines[2];
  const half = DISPLAY.w / 2;
  const at = on(cam, onGlass(DISPLAY.x - half, y), RIGHT, GLASS_DOWN);
  const left = on(cam, onGlass(DISPLAY.x + half, y), RIGHT, GLASS_DOWN);
  // the play mark sits between the times, level with their middle
  const mid = on(cam, onGlass(DISPLAY.x + 0.1, y + 2.25), RIGHT, GLASS_DOWN);
  const w = tl.at.length * size * 0.6 * squeeze;
  const icon =
    tl.play === 'play'
      ? svg`<path d="M-1.5 -1.6L1.9 0L-1.5 1.6Z" />`
      : tl.play === 'pause'
        ? svg`<path d="M-1.4 -1.6H-0.45V1.6H-1.4ZM0.45 -1.6H1.4V1.6H0.45Z" />`
        : svg`<rect x="-1.4" y="-1.4" width="2.8" height="2.8" />`;
  // a station or an input has no times: only the mark
  return svg`${tl.at
      ? svg`<g transform=${at}>
          <text x="0" y="0" font-family=${MONO} font-size=${f2(size)} stroke-width=${thin} transform=${`scale(${squeeze} 1)`}>${tl.at}</text>
          <rect x="0" y="0.95" width=${f2(w)} height="0.36" />
        </g>`
      : nothing}
    <g transform=${mid}>${icon}</g>
    ${tl.left
      ? svg`<g transform=${left}><text x="0" y="0" font-family=${MONO} font-size=${f2(size)} stroke-width=${thin} text-anchor="end" transform=${`scale(${squeeze} 1)`}>${tl.left}</text></g>`
      : nothing}`;
}

/**
 * The stage: the room's canvas, the player's canvas, and over it what's
 * printed on it, the display and the lights. `at` draws the overlay for
 * another camera and size (the trace page, laying it over Marantz's photos).
 */
export function renderPlayer(v: PlayerView, uid: string, webgl = true, at?: { cam: Camera; size: [number, number] }): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const cam = at?.cam ?? STAGE_CAM;
  const size = at?.size ?? VB;
  const vb = `0 0 ${size[0]} ${size[1]}`;
  const d = v.power === 'on' ? v.display : undefined;
  const lit = v.dark ? '#f3f5f8' : '#f6f7f9';
  const lines = d
    ? svg`${d.lines.map((l, i) => (l && !(i === 2 && d.time) ? displayLine(cam, l, i, id('d')) : svg``))}${d.time ? timeLine(cam, d.time) : svg``}`
    : svg``;
  const aria = v.power === 'off' ? t('Marantz NA6006, off') : d?.lines[1] ? t('Marantz NA6006: {text}', { text: d.lines[1] }) : t('Marantz NA6006, on');
  return html`<canvas class="na-back"></canvas>
    <canvas class="na-obj"></canvas>
    <svg class="na-top" viewBox=${vb} preserveAspectRatio="xMidYMid meet" role="img" aria-label=${aria}>
      <defs>
        <filter id=${id('glow')} x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="0.9" /></filter>
      </defs>
      ${webgl ? printing(v, cam) : nothing}
      ${d
        ? svg`<g class="na-display" fill=${lit} stroke=${GLASS_BLACK} stroke-width="0">
            <g opacity=${v.dark ? 0.55 : 0.35} filter=${`url(#${id('glow')})`}>${lines}</g>
            <g>${lines}</g>
          </g>`
        : nothing}
      ${webgl
        ? nothing
        : svg`<text x=${size[0] * 0.6} y=${size[1] / 2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">${t('3D view needs WebGL')}</text>`}
    </svg>`;
}

/** A long line's scrolling. */
export const marantzStageStyles = `
  .na-scroll { animation: na-marquee linear infinite; }
  .na-pre { white-space: pre; }
  @keyframes na-marquee {
    0%, 12% { transform: translateX(0); }
    100% { transform: translateX(var(--na-run)); }
  }
`;
