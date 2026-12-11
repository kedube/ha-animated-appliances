import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { mdiMicrosoftXbox } from '../../shared/icons';
import { project, type Camera, type V3 } from '../../shared/space';
import { STAGE_CAM, VB, XSX } from './model';
import { t } from '../../i18n';

export { VB };

/**
 * The console as the card draws it. Its power button (the Xbox logo) is lit
 * white while it's on, and off in standby or when it's off; it pulses while
 * it's starting up. (The console has no other lights: the controller's
 * pairing button blinks only while pairing, nothing Home Assistant reports.)
 */
export interface ConsoleView {
  dark: boolean;
  power: 'off' | 'on' | 'starting';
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

// ---- the console's surfaces ----------------------------------------------------------------------

const RIGHT: V3 = [1, 0, 0];
const DOWN: V3 = [0, -1, 0];
const UP: V3 = [0, 1, 0];
const FRONT: V3 = [0, 0, 1];

/** A point on the front (x, y), just proud of it, and its axes. */
const front = (cam: Camera, x: number, y: number) => on(cam, [x, y, XSX.half + 0.05], RIGHT, DOWN);

// ---- printing --------------------------------------------------------------------------------------

/** The Xbox logo (the sphere and its X), 1 across, centred. */
const logo = (fill: string) =>
  svg`<path d=${mdiMicrosoftXbox} fill=${fill} stroke="none" transform="scale(0.05) translate(-12 -12)" />`;

/**
 * XBOX as the console's side has it: the sphere, then the letters, cap height
 * 1, starting at x = 0 and centred on y = 0 (letters measured on Microsoft's
 * renders of the left side).
 */
function wordmark(): SVGTemplateResult {
  const stem = 0.16;
  const w = { X: 0.92, B: 0.74, O: 1.0 };
  const gap = 0.2;
  const parts: SVGTemplateResult[] = [];
  let x = 1.18 + 0.38;
  for (const c of 'XBOX') {
    const lw = w[c as keyof typeof w];
    const L = (k: number) => f2(x + lw * k);
    if (c === 'X') parts.push(svg`<path d=${`M${L(0.04)} -0.5L${L(0.96)} 0.5M${L(0.96)} -0.5L${L(0.04)} 0.5`} />`);
    else if (c === 'O') parts.push(svg`<circle cx=${L(0.5)} cy="0" r=${f2(0.5 - stem / 2)} />`);
    else
      parts.push(
        svg`<path d=${`M${L(0.1)} -0.42V0.42H${L(0.62)}C${L(0.98)} 0.42 ${L(0.98)} -0.04 ${L(0.6)} -0.04H${L(0.1)}M${L(0.1)} -0.42H${L(0.55)}C${L(0.88)} -0.42 ${L(0.88)} -0.04 ${L(0.55)} -0.04`} />`,
      );
    x += lw + gap;
  }
  return svg`<g fill="none" stroke-width=${stem} stroke-linejoin="round">
    <g transform="translate(0.59 0) scale(1.18)" stroke="none">${logo('currentColor')}</g>
    ${parts}
  </g>`;
}

/** The pairing button's mark: a dot and two arcs fanning out above it. */
const pairMark = svg`<g fill="none" stroke-width="0.35" stroke-linecap="round">
  <circle r="0.35" stroke="none" fill="currentColor" />
  <path d="M-1.1 -0.9A1.5 1.5 0 0 1 1.1 -0.9M-1.9 -1.6A2.6 2.6 0 0 1 1.9 -1.6" />
</g>`;

// ---- the lights' colours -------------------------------------------------------------------------------

const LIT = { core: '#ffffff', glow: '#eef6ff' };

/** Everything on the console's front and side, and its light, for a view. */
function surface(v: ConsoleView, cam: Camera): { ink: SVGTemplateResult; light: string } {
  const P = XSX.power;
  const E = XSX.eject;
  const S = XSX.slot;
  const Q = XSX.pair;
  const U = XSX.usb;
  const M = XSX.mark;
  // the room's light: the print and the edges of things catch less of it at night
  const ink = v.dark ? '#3a3a3f' : '#77777c';
  const rim = v.dark ? '#202023' : '#3b3b3f';
  const hole = '#050506';
  const logoOff = v.dark ? '#26262a' : '#4a4a4f';
  const side = on(cam, [-XSX.half - 0.05, M.y0, M.z], UP, FRONT);
  return {
    ink: svg`<g>
      <g transform=${front(cam, P.x, P.y)}>
        <circle r=${P.r} fill="#101012" stroke=${rim} stroke-width="0.3" />
        <g transform=${`scale(${f2(P.r * 2 * 0.92)})`}>${logo(logoOff)}</g>
      </g>
      <g transform=${front(cam, E.x, E.y)}><circle r=${E.r} fill="#0c0c0e" stroke=${rim} stroke-width="0.35" /></g>
      <g transform=${front(cam, S.x, (S.top + S.bottom) / 2)}>
        <rect x=${f2(-S.bevel / 2)} y=${f2(-(S.top - S.bottom) / 2)} width=${S.bevel} height=${f2(S.top - S.bottom)} rx=${f2(S.bevel / 2)}
          fill="#0f0f11" stroke=${rim} stroke-width="0.3" />
        <rect x=${f2(-S.w / 2)} y=${f2(-(S.top - S.bottom) / 2 + 1.6)} width=${S.w} height=${f2(S.top - S.bottom - 1.6)} rx=${f2(S.w / 2)} fill=${hole} />
      </g>
      <g transform=${front(cam, Q.x, Q.y)}><circle r=${Q.r} fill="#0c0c0e" stroke=${rim} stroke-width="0.35" /></g>
      <g transform=${front(cam, Q.x, Q.y + Q.r + 3.2)} color=${ink} stroke=${ink}>${pairMark}</g>
      <g transform=${front(cam, U.x, U.y)}>
        <rect x=${f2(-U.w / 2)} y=${f2(-U.h / 2)} width=${U.w} height=${U.h} rx="0.5" fill=${hole} stroke=${rim} stroke-width="0.3" />
        <rect x=${f2(-U.w / 2 + 0.7)} y=${f2(-U.h / 2 + 1.2)} width="1.5" height=${f2(U.h - 2.4)} fill="#1b1b1e" />
      </g>
      <g transform=${side}><g transform=${`scale(${M.h})`} color=${ink} stroke=${ink}>${wordmark()}</g></g>
    </g>`,
    light: front(cam, P.x, P.y),
  };
}

/**
 * The stage: the room's canvas, the console's canvas, and over it what's on
 * the console's front and side and its light. `at` draws the overlay for
 * another camera and size (the trace page, laying it over Microsoft's
 * pictures).
 */
export function renderConsole(v: ConsoleView, uid: string, webgl = true, at?: { cam: Camera; size: [number, number] }): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const cam = at?.cam ?? STAGE_CAM;
  const size = at?.size ?? VB;
  const vb = `0 0 ${size[0]} ${size[1]}`;
  const { ink, light } = surface(v, cam);
  const s = XSX.power.r * 2 * 0.92;
  return html`<canvas class="xb-back"></canvas>
    <canvas class="xb-obj"></canvas>
    <svg class="xb-top" viewBox=${vb} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label=${v.power === 'off' ? t('Xbox Series X, off') : v.power === 'starting' ? t('Xbox Series X, starting up') : t('Xbox Series X, on')}>
      <defs>
        <filter id=${id('bloom')} x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="1.1" /></filter>
        <filter id=${id('halo')} x="-300%" y="-300%" width="700%" height="700%"><feGaussianBlur stdDeviation="3.2" /></filter>
      </defs>
      ${webgl ? ink : svg``}
      ${v.power === 'off'
        ? svg``
        : svg`<g class=${`xb-light ${v.power === 'starting' ? 'xb-starting' : ''}`} transform=${light}>
            <circle r=${XSX.power.r * 2.2} fill=${LIT.glow} opacity=${v.dark ? 0.32 : 0.18} filter=${`url(#${id('halo')})`} />
            <g transform=${`scale(${f2(s)})`}>
              <g opacity="0.7" filter=${`url(#${id('bloom')})`}>${logo(LIT.glow)}</g>
              ${logo(LIT.core)}
            </g>
          </g>`}
      ${webgl
        ? svg``
        : svg`<text x=${size[0] * 0.72} y=${size[1] / 2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">${t('3D view needs WebGL')}</text>`}
    </svg>`;
}

/** The light's timing: a slow pulse while it starts up. */
export const consoleStageStyles = `
  .xb-starting { animation: xb-pulse 1.6s ease-in-out infinite; }
  @keyframes xb-pulse {
    0%, 100% { opacity: 0.35; }
    50% { opacity: 1; }
  }
`;
