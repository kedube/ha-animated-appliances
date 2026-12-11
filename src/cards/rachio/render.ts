import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { keyed } from 'lit/directives/keyed.js';
import { t } from '../../i18n';
import { project, type Camera, type V3 } from '../../shared/space';
import { FRONT_Z, R3, STAGE_CAM, VB, zoneX } from './model';

export { VB };

/**
 * What the controller's light bar shows, after Rachio's light codes:
 *  - idle: blue, breathing slowly;
 *  - running: a bright light pulsing over the running zone's number, the
 *    rest of the bar dark;
 *  - paused: a blue light bouncing from end to end;
 *  - rain: a rain delay: drops of light splashing out from random spots;
 *  - standby: solid dim blue (the controller's hibernating);
 *  - offline: the first section solid white, the second blinking amber (it's
 *    lost its Wi-Fi and is trying to reconnect);
 *  - select: a small light on the zone chosen with the button's next and
 *    previous, before it starts;
 *  - none: dark (Home Assistant can't say what it's doing).
 * `flash` counts the commands it's taken: each new one flashes the whole bar
 * once, as the controller does when the app sends it one.
 */
export type BarLight = 'none' | 'idle' | 'running' | 'paused' | 'rain' | 'standby' | 'offline' | 'select';

export interface ControllerView {
  dark: boolean;
  /** The faceplate: 8 or 16 zone numbers under the bar. */
  zones: 8 | 16;
  light: BarLight;
  /** The zone the light marks (running, select). */
  zone?: number;
  flash?: number;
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

/** A point on the front (x, y), just proud of it, and its axes; the lower half is set back. */
const front = (cam: Camera, x: number, y: number) => {
  const lower = y < R3.bar.y + R3.bar.h / 2;
  return on(cam, [x, y, FRONT_Z + 0.05 - (lower ? R3.bar.step : 0)], RIGHT, DOWN);
};

// ---- the light bar --------------------------------------------------------------------------------

const BAR = R3.bar;

/**
 * The slot's opening on the front, projected point by point (the bar is long
 * enough for perspective to bend a single transform off it), as a path; grown
 * by `grow` mm all round.
 */
function barOutline(cam: Camera, grow = 0): string {
  const r = BAR.h / 2 + grow;
  const x1 = BAR.half - BAR.h / 2;
  const pts: V3[] = [];
  const N = 24;
  for (let i = 0; i <= N; i++) pts.push([-x1 + (2 * x1 * i) / N, BAR.y + r, FRONT_Z]);
  for (let i = 1; i < 8; i++) {
    const a = Math.PI / 2 - (Math.PI * i) / 8;
    pts.push([x1 + r * Math.cos(a), BAR.y + r * Math.sin(a), FRONT_Z]);
  }
  for (let i = N; i >= 0; i--) pts.push([-x1 + (2 * x1 * i) / N, BAR.y - r, FRONT_Z]);
  for (let i = 1; i < 8; i++) {
    const a = -Math.PI / 2 - (Math.PI * i) / 8;
    pts.push([-x1 + r * Math.cos(a), BAR.y + r * Math.sin(a), FRONT_Z]);
  }
  return pts.map((p, i) => `${i ? 'L' : 'M'}${f2(project(cam, p)[0])} ${f2(project(cam, p)[1])}`).join('') + 'Z';
}

/** The light's colours: the bar's blue, a brighter blue, the white-hot middle of a pulse, the warning amber. */
const LIT = { blue: '#06a6e0', hi: '#3fcaf7', core: '#f2fbff', amber: '#ffa31a', white: '#f6f8fa' };

function barLight(v: ControllerView, cam: Camera, id: (n: string) => string): SVGTemplateResult {
  const clip = `url(#${id('slot')})`;
  const local = on(cam, [0, BAR.y, FRONT_Z], RIGHT, DOWN);
  const glow = `url(#${id('glow')})`;
  const zx = v.zone !== undefined ? zoneX(Math.max(1, Math.min(v.zones, v.zone)), v.zones) : 0;
  // the light's glow on the faceplate: plain at night, faint by day
  const halo = v.dark ? 0.55 : 0.12;
  // a band of light the bar's length (in its own mm), for a colour and opacity
  const band = (fill: string, opacity: number, cls = '') =>
    svg`<rect class=${cls} x=${-BAR.half} y=${-BAR.h} width=${BAR.half * 2} height=${BAR.h * 2} fill=${fill === LIT.blue ? `url(#${id('blue')})` : fill} opacity=${opacity} />`;
  // a soft spot of light at x, w mm across
  const spot = (x: number, w: number, fill: string, cls = '', opacity = 1) =>
    svg`<ellipse class=${cls} cx=${f2(x)} cy="0" rx=${f2(w / 2)} ry=${BAR.h} fill=${fill} opacity=${opacity} filter=${glow} />`;
  let inner: SVGTemplateResult;
  let outer = svg``;
  switch (v.light) {
    case 'idle':
      inner = band(LIT.blue, 0.85, 'rc-breathe');
      outer = svg`<path class="rc-breathe" d=${barOutline(cam, 1.2)} fill=${LIT.hi} opacity=${halo} filter=${`url(#${id('halo')})`} />`;
      break;
    case 'running':
      // the light spreads a little along the diffuser either side of the zone, and beats there
      inner = svg`<g class="rc-beat">${spot(zx, 34, LIT.blue, '', 0.55)}${spot(zx, 18, LIT.hi)}${spot(zx, 7, LIT.core)}</g>`;
      // at night the pulse lights the faceplate round it; by day it's lost in the daylight
      outer = v.dark
        ? svg`<g transform=${local}><ellipse class="rc-beat" cx=${f2(zx)} cy="0" rx="16" ry="5" fill=${LIT.hi} opacity=${halo}
            filter=${`url(#${id('halo-mm')})`} /></g>`
        : svg``;
      break;
    case 'paused':
      inner = svg`${band(LIT.blue, 0.25)}<g class="rc-bounce">${spot(0, 30, LIT.hi)}${spot(0, 10, LIT.core, '', 0.8)}</g>`;
      break;
    case 'rain':
      inner = svg`${band(LIT.blue, 0.18)}
        ${[-62, 18, 71, -21].map((x, i) => svg`<g class=${`rc-splash rc-s${i}`} style=${`transform-origin:${x}px 0px`}>${spot(x, 12, LIT.hi)}</g>`)}`;
      break;
    case 'standby':
      inner = band(LIT.blue, 0.38);
      break;
    case 'offline': {
      const third = (BAR.half * 2) / 3;
      inner = svg`<rect x=${-BAR.half} y=${-BAR.h} width=${f2(third)} height=${BAR.h * 2} fill=${LIT.white} opacity="0.95" />
        <rect class="rc-blink" x=${f2(-BAR.half + third)} y=${-BAR.h} width=${f2(third)} height=${BAR.h * 2} fill=${LIT.amber} />`;
      break;
    }
    case 'select':
      inner = svg`${band(LIT.blue, 0.2)}${spot(zx, 12, LIT.hi, 'rc-pulse')}`;
      break;
    default:
      inner = svg``;
  }
  const flash =
    v.flash !== undefined && v.light !== 'offline' && v.light !== 'none'
      ? keyed(v.flash, svg`<rect class="rc-flash" x=${-BAR.half} y=${-BAR.h} width=${BAR.half * 2} height=${BAR.h * 2} fill=${LIT.hi} opacity="0" />`)
      : svg``;
  return svg`${outer}<g clip-path=${clip}><g transform=${local}>${inner}${flash}</g></g>`;
}

// ---- printing ---------------------------------------------------------------------------------------

/**
 * The logo raised on the button's dish: a stem with a hook to the right at
 * its top, an arm to the left and a lower one to the right (in mm from the
 * button's middle, y down; measured on Rachio's square-on picture).
 */
const LOGO =
  'M-2.46 17.4V-3H-8V-6.8H-2.46Q-2.46 -10.3 1.2 -10.3H4.7V-7.3H2.3Q1.36 -7.3 1.36 -6.3V-0.7H8.4V2.5H1.36V17.4Z';

/** The icons round the button, 1 across: stop, previous, next, start or pause. */
const ICONS = {
  stop: 'M-0.42 -0.42H0.42V0.42H-0.42Z',
  prev: 'M-0.5 -0.45V0.45M0.45 -0.45L-0.3 0L0.45 0.45Z',
  next: 'M0.5 -0.45V0.45M-0.45 -0.45L0.3 0L-0.45 0.45Z',
  play: 'M-0.75 -0.45L-0.05 0L-0.75 0.45ZM0.2 -0.45V0.45M0.55 -0.45V0.45',
};

function printing(v: ControllerView, cam: Camera, id: (n: string) => string): SVGTemplateResult {
  const Bt = R3.button;
  const I = R3.icons;
  const N = R3.numbers;
  // the faceplate's print: debossed, a shade darker than the white, and darker still at night
  const ink = v.dark ? '#36393e' : '#b3b7bc';
  const shade = v.dark ? '#000' : '#7c8087';
  const hiLite = v.dark ? '#5b5f66' : '#ffffff';
  const icon = (d: string, x: number, y: number) =>
    svg`<g transform=${front(cam, Bt.x + x, Bt.y + y)}><g transform=${`scale(${I.size})`}>
      <path d=${d} fill=${ink} stroke=${ink} stroke-width="0.14" stroke-linejoin="round" opacity="0.8" />
    </g></g>`;
  const nums = Array.from({ length: v.zones }, (_, i) => i + 1).map(
    (n) => svg`<g transform=${front(cam, zoneX(n, v.zones), N.y)}>
      <text y=${f2(N.h / 2)} text-anchor="middle" font-size=${f2(N.h / 0.72)} font-weight="300" fill=${ink}
        font-family="'Helvetica Neue', Helvetica, Arial, sans-serif">${n}</text>
    </g>`,
  );
  // the logo: its edges lit from up to the left (a highlight there, a shade down to the right)
  return svg`<g>
    ${icon(ICONS.stop, 0, I.top)}${icon(ICONS.prev, -I.side, 0)}${icon(ICONS.next, I.side, 0)}${icon(ICONS.play, 0, -I.bottom)}
    ${nums}
    <g transform=${front(cam, Bt.x, Bt.y)}>
      <mask id=${id('lsh')} maskUnits="userSpaceOnUse" x="-12" y="-14" width="24" height="34">
        <path d=${LOGO} fill="#fff" transform="translate(0.32 0.38)" />
        <path d=${LOGO} fill="#000" />
      </mask>
      <mask id=${id('lhi')} maskUnits="userSpaceOnUse" x="-12" y="-14" width="24" height="34">
        <path d=${LOGO} fill="#fff" transform="translate(-0.22 -0.26)" />
        <path d=${LOGO} fill="#000" />
      </mask>
      <rect x="-12" y="-14" width="24" height="34" fill=${shade} opacity=${v.dark ? 0.5 : 0.32} mask=${`url(#${id('lsh')})`} />
      <rect x="-12" y="-14" width="24" height="34" fill=${hiLite} opacity=${v.dark ? 0.35 : 0.9} mask=${`url(#${id('lhi')})`} />
    </g>
  </g>`;
}

/** What the light bar shows, for a screen reader. */
function barLabel(v: ControllerView): string {
  const zone = v.zone;
  switch (v.light) {
    case 'idle':
      return t('Rachio 3, idle');
    case 'running':
      return zone !== undefined ? t('Rachio 3, watering zone {zone}', { zone }) : t('Rachio 3, watering zone');
    case 'paused':
      return t('Rachio 3, paused');
    case 'rain':
      return t('Rachio 3, rain delay on');
    case 'standby':
      return t('Rachio 3, in standby');
    case 'offline':
      return t('Rachio 3, offline');
    case 'select':
      return zone !== undefined ? t('Rachio 3, zone {zone} selected', { zone }) : t('Rachio 3, zone selected');
    default:
      return t('Rachio 3, its light off');
  }
}

/**
 * The stage: the garage's canvas, the controller's canvas, and over it what's
 * printed on the front and the light bar. `at` draws the overlay for another
 * camera and size (the trace page, laying it over Rachio's pictures).
 */
export function renderController(v: ControllerView, uid: string, webgl = true, at?: { cam: Camera; size: [number, number] }): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const cam = at?.cam ?? STAGE_CAM;
  const size = at?.size ?? VB;
  const vb = `0 0 ${size[0]} ${size[1]}`;
  // stage units a millimetre, on the front: the outline's halo is blurred in stage units (the bar's
  // own spots and glows are drawn in millimetres, and blurred in them)
  const k = Math.hypot(...([0, 1].map((i) => project(cam, [1, 0, FRONT_Z])[i] - project(cam, [0, 0, FRONT_Z])[i]) as [number, number]));
  return html`<canvas class="rc-back"></canvas>
    <canvas class="rc-obj"></canvas>
    <svg class="rc-top" viewBox=${vb} preserveAspectRatio="xMidYMid meet" role="img" aria-label=${barLabel(v)}>
      <defs>
        <clipPath id=${id('slot')}><path d=${barOutline(cam)} /></clipPath>
        <linearGradient id=${id('blue')} gradientUnits="userSpaceOnUse" x1=${-R3.bar.half} y1="0" x2=${R3.bar.half} y2="0">
          <stop offset="0" stop-color="#0889bd" /><stop offset="0.5" stop-color="#08bdf0" /><stop offset="1" stop-color="#0889bd" />
        </linearGradient>
        <filter id=${id('glow')} x="-60%" y="-100%" width="220%" height="300%"><feGaussianBlur stdDeviation="1.4" /></filter>
        <filter id=${id('halo-mm')} x="-60%" y="-160%" width="220%" height="420%"><feGaussianBlur stdDeviation="4.5" /></filter>
        <filter id=${id('halo')} x="-10%" y="-500%" width="120%" height="1100%"><feGaussianBlur stdDeviation=${f2(Math.max(1, 4.5 * k))} /></filter>
      </defs>
      ${webgl ? printing(v, cam, id) : svg``}
      ${barLight(v, cam, id)}
      ${webgl
        ? svg``
        : svg`<text x=${size[0] * 0.7} y=${size[1] / 2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">${t('3D view needs WebGL')}</text>`}
    </svg>`;
}

/** The light codes' timing. */
export const controllerStageStyles = `
  .rc-breathe { animation: rc-breathe 4.2s ease-in-out infinite; }
  @keyframes rc-breathe {
    0%, 100% { opacity: 0.22; }
    50% { opacity: 0.9; }
  }
  .rc-beat { animation: rc-beat 1.6s ease-in-out infinite; }
  @keyframes rc-beat {
    0%, 100% { opacity: 0.18; }
    50% { opacity: 1; }
  }
  .rc-pulse { animation: rc-pulse 1.5s ease-in-out infinite; }
  @keyframes rc-pulse {
    0%, 100% { opacity: 0.55; }
    50% { opacity: 1; }
  }
  .rc-bounce { animation: rc-bounce 2.6s ease-in-out infinite alternate; }
  @keyframes rc-bounce {
    from { transform: translateX(-${(BAR.half - 8).toFixed(0)}px); }
    to { transform: translateX(${(BAR.half - 8).toFixed(0)}px); }
  }
  .rc-splash { animation: rc-splash 2.4s ease-out infinite backwards; }
  .rc-s1 { animation-delay: 0.6s; }
  .rc-s2 { animation-delay: 1.2s; }
  .rc-s3 { animation-delay: 1.8s; }
  @keyframes rc-splash {
    0% { opacity: 0; transform: scaleX(0.3); }
    12% { opacity: 1; }
    100% { opacity: 0; transform: scaleX(4.5); }
  }
  .rc-blink { animation: rc-blink 1s steps(1, end) infinite; }
  @keyframes rc-blink {
    50% { opacity: 0.08; }
  }
  .rc-flash { animation: rc-flash 0.9s ease-out 1; }
  @keyframes rc-flash {
    0% { opacity: 0; }
    25% { opacity: 1; }
    100% { opacity: 0; }
  }
`;
