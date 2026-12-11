import { html, svg } from 'lit';
import type { TemplateResult } from 'lit';
import { t } from '../../i18n';
import { project, type V3 } from '../../shared/space';
import { LIGHT, STAGE_CAM, VB, frontZ } from './model';

export { VB };

/**
 * The light bar, as Tesla's installation manual describes it ("Light Codes"):
 * seven LEDs behind a slot down the face, at five positions, all five green,
 * the top one also red and the middle one also blue.
 *  - standby: "Top green solid" (standby, waiting to plug in)
 *  - charging: "Every green streaming" (charging in progress)
 *  - waiting: "Blue solid" (connected, ready, but the car isn't asking for charge)
 *  - connecting: blue "breathing" (establishing communications with the vehicle)
 *  - fault: red (solid for an internal fault; other faults blink a code)
 *  - startup: "every LED (seven total)" for up to five seconds after power-up
 *  - off: no lights (or Home Assistant can't see it)
 * (Its other codes, the Wi-Fi set-up pulse and the breaker size, have no state in Home Assistant.)
 */
export type LightMode = 'off' | 'standby' | 'charging' | 'waiting' | 'connecting' | 'fault' | 'startup';

export interface WcView {
  light: LightMode;
  dark: boolean;
}

const P = (p: V3) => project(STAGE_CAM, p);
const f2 = (n: number) => n.toFixed(2);

/** Each LED position on the face, in stage units: centre, the slot's direction there, and stage units per mm. */
const LEDS = LIGHT.leds.map((y) => {
  const at = (yy: number) => P([LIGHT.x, yy, frontZ(yy) + 0.4]);
  const c = at(y);
  const a = at(y + 5);
  const b = at(y - 5);
  const len = Math.hypot(a[0] - b[0], a[1] - b[1]);
  return { x: c[0], y: c[1], angle: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, perMm: len / 10 };
});

/** Diffused LED colours: the hot core and the glow round it. */
const RGB = {
  g: ['#eafff0', '#3cff8a'],
  b: ['#e8f0ff', '#4d7dff'],
  r: ['#ffe9e4', '#ff3d2e'],
} as const;

/** Which LEDs a mode lights: position (0 = top) and colour. */
function lit(mode: LightMode): Array<[number, keyof typeof RGB]> {
  switch (mode) {
    case 'standby':
      return [[0, 'g']];
    case 'charging':
      return [0, 1, 2, 3, 4].map((i) => [i, 'g']);
    case 'waiting':
    case 'connecting':
      return [[2, 'b']];
    case 'fault':
      return [[0, 'r']];
    case 'startup':
      return [[0, 'r'], [1, 'g'], [2, 'b'], [3, 'g'], [4, 'g']];
    default:
      return [];
  }
}

export function renderWallConnector(v: WcView, uid: string, webgl: boolean): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const vb = `0 0 ${VB[0]} ${VB[1]}`;
  const leds = lit(v.light);
  const k = v.dark ? 1 : 0.7;
  return html`<canvas class="wc-back"></canvas>
    <canvas class="wc-obj"></canvas>
    <canvas class="wc-prev" style="opacity:0"></canvas>
    <svg class="wc-top ${v.dark ? 'wc-dark' : ''}" viewBox=${vb} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label=${t('Tesla Universal Wall Connector on a garage wall')}>
      <defs>
        ${(Object.keys(RGB) as Array<keyof typeof RGB>).map(
          (c) => svg`<radialGradient id=${id(`glow-${c}`)} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${RGB[c][1]} stop-opacity=${(0.85 * k).toFixed(2)} />
              <stop offset="0.35" stop-color=${RGB[c][1]} stop-opacity=${(0.32 * k).toFixed(2)} />
              <stop offset="1" stop-color=${RGB[c][1]} stop-opacity="0" />
            </radialGradient>`,
        )}
      </defs>
      <g class="wc-bar wc-${v.light}">
        ${leds.map(([i, c]) => {
          const L = LEDS[i];
          const half = (i === 0 ? 7 : 5) * L.perMm;
          return svg`<g class="wc-led" style=${`--wc-i:${i}`} transform=${`translate(${f2(L.x)} ${f2(L.y)}) rotate(${f2(L.angle)})`}>
            <ellipse rx=${f2(half * 2.6)} ry=${f2(7.5 * L.perMm)} fill=${url(`glow-${c}`)} />
            <line x1=${f2(-half)} x2=${f2(half)} stroke=${RGB[c][1]} stroke-width=${f2(2.2 * L.perMm)} stroke-linecap="round" opacity="0.9" />
            <line x1=${f2(-half * 0.92)} x2=${f2(half * 0.92)} stroke=${RGB[c][0]} stroke-width=${f2(0.9 * L.perMm)} stroke-linecap="round" />
          </g>`;
        })}
      </g>
      ${webgl
        ? svg``
        : svg`<text x=${VB[0] / 2} y=${VB[1] / 2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">${t('3D view needs WebGL')}</text>`}
    </svg>`;
}

/** Light bar timing: Tesla gives none, so these are slow enough to read. */
export const wcStageStyles = `
  /* Drawn over the glass as it is (not screened): on the white face the LED tints it, as in photos. */
  /* Charging streams upward: each green brightens in turn from the bottom (position 4) to the top (0). */
  .wc-charging .wc-led { animation: wc-stream 1.8s linear infinite; animation-delay: calc((var(--wc-i) + 1) * -0.36s); }
  .wc-connecting .wc-led { animation: wc-breathe 3s ease-in-out infinite; }
  @keyframes wc-stream { 0%, 100% { opacity: 0.35; } 20% { opacity: 1; } 55% { opacity: 0.35; } }
  @keyframes wc-breathe { 0%, 100% { opacity: 0.15; } 50% { opacity: 1; } }
`;
