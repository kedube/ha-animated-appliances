import { html, svg } from 'lit';
import type { TemplateResult } from 'lit';
import { t } from '../../i18n';
import { segText, segWidth } from '../../shared/segments';
import { DISPLAY, STAGE_CAM, VB, displayFrame, letterFrame, type Frame2 } from './model';

export { VB };

/** What the console's readout is showing: VitalWalk's displays scan through these. */
export type DisplayItem = 'speed' | 'time' | 'distance' | 'calories' | 'steps';
export const DISPLAY_ITEMS: DisplayItem[] = ['speed', 'time', 'distance', 'calories', 'steps'];

export interface WalkView {
  /** The digits on the console, or undefined when it is dark (off, or out of reach). */
  digits?: string;
  /** Which reading they are (its indicator lights under them). */
  item?: DisplayItem;
  /** Paused: the digits blink. */
  blink: boolean;
  /** The Bluetooth indicator (a device is connected: Home Assistant). */
  link: boolean;
  dark: boolean;
  /** Deck tilt (radians), for placing the console and the lettering. */
  tilt: number;
}

const f2 = (n: number) => n.toFixed(3);
/** An SVG transform putting a face's own millimetres onto the stage. */
export const matrixOf = (f: Frame2) => `matrix(${f2(f.u[0])} ${f2(f.u[1])} ${f2(f.v[0])} ${f2(f.v[1])} ${f2(f.o[0])} ${f2(f.o[1])})`;

/** The console window, in its own mm: x along the deck from its rear edge, y across it toward the outside. */
const WIN = { w: DISPLAY.x1 - DISPLAY.x0, h: DISPLAY.z1 - DISPLAY.z0 };
/** The digits: cell size (mm) and where they sit. */
const DIG = { w: 6.2, h: 12.5, x: 31, y: 9 };
/** Indicator icons for the readings, under the digits; and the link icon at the window's front end. */
const ICON_Y = 27.5;
const ICON_COLORS: Record<DisplayItem, string> = {
  speed: '#7fc8ff',
  time: '#b79cff',
  distance: '#7fffd0',
  calories: '#ff8fb8',
  steps: '#ffd27f',
};

/**
 * The stage: the floor (shadow) and the walking pad (WebGL), the belt's moving
 * surface (2D, every frame), and over them in SVG the console's digits and the
 * Apollo 11 - Vibe lettering, each on its face of the 3D model.
 */
export function renderWalkingPad(v: WalkView, uid: string, webgl: boolean): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const vb = `0 0 ${VB[0]} ${VB[1]}`;
  const digits = v.digits ?? '';
  const n = segWidth(digits, DIG.w, 0.3);
  const x0 = DIG.x - n / 2;
  return html`<canvas class="vw-back"></canvas>
    <canvas class="vw-obj"></canvas>
    <canvas class="vw-belt"></canvas>
    <svg class="vw-top ${v.dark ? 'vw-dark' : ''}" viewBox=${vb} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label=${t('VitalWalk Apollo 11 Vibe walking pad')}>
      <defs>
        <filter id=${id('led')} x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="0.9" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      ${webgl
        ? svg`<g class="vw-console" transform=${matrixOf(displayFrame(STAGE_CAM, v.tilt))}>
            ${v.digits !== undefined
              ? svg`<g class="vw-digits ${v.blink ? 'blink' : ''}">
                  ${segText(digits, x0, DIG.y, DIG.w, DIG.h, { on: '#f4f8ff', off: 'rgba(255,255,255,0.045)', weight: 0.2, slant: 0.06, glow: id('led') }, 0.3)}
                </g>
                ${(Object.keys(ICON_COLORS) as DisplayItem[]).map((k, i) => {
                  const on = k === v.item;
                  return svg`<circle cx=${(10 + i * 9.5).toFixed(1)} cy=${ICON_Y} r="1.5" fill=${ICON_COLORS[k]} opacity=${on ? 1 : 0.12}
                    filter=${on ? `url(#${id('led')})` : ''} />`;
                })}
                <g class="vw-link ${v.link ? 'on' : ''}" transform=${`translate(${WIN.w - 8} 9)`}>
                  <path d="M-1.6 -2.6 L1.6 0.6 L0 2.2 L0 -2.2 L1.6 -0.6 L-1.6 2.6" fill="none" stroke="#6fb6ff" stroke-width="0.7"
                    stroke-linejoin="round" stroke-linecap="round" />
                </g>`
              : svg``}
          </g>
          <g class="vw-letters" transform=${matrixOf(letterFrame(STAGE_CAM, v.tilt))}>
            <text x="14" y="21.5" font-size="14.5" letter-spacing="0.6" textLength="148" lengthAdjust="spacingAndGlyphs"
              font-family="Futura, 'Century Gothic', 'Avenir Next', 'Segoe UI', Roboto, sans-serif" font-weight="400">Apollo 11 - Vibe</text>
          </g>`
        : svg`<text x=${VB[0] / 2} y=${VB[1] / 2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">${t('3D view needs WebGL')}</text>`}
    </svg>`;
}

/** Re-place the console and the lettering for a tilt, without re-rendering (the deck moves every frame as it tilts). */
export function placeFaces(root: ParentNode, tilt: number): void {
  root.querySelector('.vw-console')?.setAttribute('transform', matrixOf(displayFrame(STAGE_CAM, tilt)));
  root.querySelector('.vw-letters')?.setAttribute('transform', matrixOf(letterFrame(STAGE_CAM, tilt)));
}

/** The lettering is printed light grey on the dark frame; the digits blink while paused. */
export const walkStageStyles = `
  .vw-letters text { fill: #d9dbde; opacity: 0.82; }
  .vw-dark .vw-letters text { opacity: 0.7; }
  .vw-digits.blink { animation: vw-blink 1.2s steps(1, end) infinite; }
  .vw-link { opacity: 0.12; }
  .vw-link.on { opacity: 1; }
  @keyframes vw-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.08; } }
`;
