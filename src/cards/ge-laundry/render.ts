import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { t } from '../../i18n';
import { project, type Camera, type V3 } from '../../shared/space';
import { displaySvg, displayStyles, type DisplayView } from './display';
import { CAB, CONSOLE, KNOB_CYCLES, PRINT, STAGE_CAMS, VB, WELL_PARTS, consolePoint, consoleZ, frontZ, type Kind } from './model';

export { VB };

/**
 * The stage: four canvases the 3D layers are drawn into (the room, the drum
 * and what's in it, the cabinet, the door: stage.ts), and over them what's
 * printed on the machine and what lights up on it, drawn onto the model's
 * surfaces in perspective: the cycle names round the knob and their lines,
 * the knob's pointer, the blue POWER STEAM arc, the badges, the power and
 * start pads' marks, the display (display.ts), the washer's SmartDispense
 * drawer label and its 10-year warranty badge. All measured on GE's front
 * pictures; the trace page lays them over those pictures to check.
 */
export interface LaundryView {
  kind: Kind;
  dark: boolean;
  display: DisplayView;
  /** The cycle the knob points at (index into KNOB_CYCLES). */
  knob: number;
  /** The console's print: dark on the white machine, white on the coloured ones (finish.ts). */
  print?: 'dark' | 'light';
  /** The power pad lit (the machine's awake); the start pad lit, or blinking (paused). */
  power: boolean;
  start: 'off' | 'on' | 'blink';
  /** What the picture shows, for screen readers. */
  label: string;
}

const f2 = (n: number) => n.toFixed(2);
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const norm = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/**
 * An SVG transform that lays a flat drawing (mm, x right and y down) on the
 * model at o, its x along u and its y along v: the projection's local linear
 * map there. A surface seen from behind, or all but edge on, shows nothing.
 */
function on(cam: Camera, o: V3, u: V3, v: V3): string {
  const [ox, oy] = project(cam, o);
  const [ux, uy] = project(cam, add(o, u));
  const [vx, vy] = project(cam, add(o, v));
  const [a, b, c, d] = [ux - ox, uy - oy, vx - ox, vy - oy];
  if (a * d - b * c < 0.05 * Math.hypot(a, b) * Math.hypot(c, d)) return 'scale(0)';
  return `matrix(${f2(a)} ${f2(b)} ${f2(c)} ${f2(d)} ${f2(ox)} ${f2(oy)})`;
}

const TILT = Math.atan(CONSOLE.tan);
/** Down the console's face, and up it. */
const DOWN_FACE: V3 = [0, -Math.cos(TILT), Math.sin(TILT)];
const UP_FACE: V3 = [0, Math.cos(TILT), -Math.sin(TILT)];

/** The console's face at (x, y as seen square on), `out` mm proud of it: a point and its axes. */
function facePoint(kind: Kind, x: number, y: number, out = 0.1): { o: V3; u: V3; v: V3 } {
  const dzdx = (-2 * CONSOLE.sag * x) / (CAB.hw * CAB.hw);
  const p = consolePoint(kind, x, y, out);
  return { o: [p[0], p[1], consoleZ(kind, x, y) + out * Math.cos(TILT)], u: norm([1, 0, dzdx]), v: DOWN_FACE };
}

const onFace = (cam: Camera, kind: Kind, x: number, y: number, out = 0.1) => {
  const f = facePoint(kind, x, y, out);
  return on(cam, f.o, f.u, f.v);
};

/** Stage units a millimetre at a point (for stroke widths and blurs drawn in stage units). */
function unitsPerMm(cam: Camera, p: V3): number {
  const a = project(cam, p);
  const b = project(cam, add(p, [1, 0, 0]));
  return Math.hypot(b[0] - a[0], b[1] - a[1]);
}

const pathOf = (cam: Camera, pts: V3[]) =>
  pts
    .map((p, i) => {
      const [x, y] = project(cam, p);
      return `${i ? 'L' : 'M'}${f2(x)} ${f2(y)}`;
    })
    .join('');

const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif";

/**
 * The print's colours: on the white machine GE's near-black, the lines' gray
 * and GE's blue; on the coloured ones white, the lines a little grayer
 * (GE's pictures), the blue lighter. Dimmer at night, as the console is.
 */
function inks(dark: boolean, print: 'dark' | 'light' = 'dark') {
  if (print === 'light')
    return dark
      ? { text: '#a9acb0', sub: '#94979b', line: '#7f8287', blue: '#3a6c9c', badge: '#8f9296', white: '#1b1c1e' }
      : { text: '#eceef0', sub: '#d3d6d9', line: '#c4c7cb', blue: '#4f97de', badge: '#d0d3d6', white: '#2b2d31' };
  return dark
    ? { text: '#1b1c1e', sub: '#2a2b2e', line: '#55585d', blue: '#2f5f92', badge: '#4d5054', white: '#c6c9cd' }
    : { text: '#232427', sub: '#55575b', line: '#8e9196', blue: '#3c86d0', badge: '#7c8086', white: '#f4f6f8' };
}

// ---- the knob's cycles -------------------------------------------------------------------------------

function cycles(v: LaundryView, cam: Camera): SVGTemplateResult {
  const kind = v.kind;
  const K = CONSOLE.knob;
  const ink = inks(v.dark, v.print);
  const list = KNOB_CYCLES[kind];
  const k = unitsPerMm(cam, consolePoint(kind, K.x, K.y));
  // where a line at height y (seen) meets the skirt (an ellipse, seen: the face leans back)
  const skirt = (dy: number) => (K.skirtR + 0.5) * Math.sqrt(Math.max(0, 1 - (dy / ((K.skirtR + 0.5) * Math.cos(TILT))) ** 2));
  const out: SVGTemplateResult[] = [];
  list.forEach((c, i) => {
    const left = i < 6;
    const row = PRINT.rows[i % 6];
    const dy = row - K.y;
    const two = !!c.sub;
    const ty = two ? row + PRINT.up : row;
    // the name, squeezed or spread to GE's width
    const x0 = left ? PRINT.left : PRINT.right - c.w;
    out.push(svg`<g transform=${onFace(cam, kind, x0, ty)}>
      <text y="1.8" font-size="5" font-weight="600" textLength=${c.w} lengthAdjust="spacingAndGlyphs" fill=${ink.text}>${c.name}</text>
    </g>`);
    if (c.sub && c.sw) {
      const sx = left ? PRINT.left : PRINT.right - c.sw;
      out.push(svg`<g transform=${onFace(cam, kind, sx, row + PRINT.down)}>
        <text y="1.4" font-size="3.8" font-weight="400" textLength=${c.sw} lengthAdjust="spacingAndGlyphs" fill=${ink.sub}>${c.sub}</text>
      </g>`);
    }
    // its line, from the name to the skirt
    const xs = K.x + (left ? -1 : 1) * skirt(dy);
    const xe = left ? PRINT.left + c.w + 2.4 : PRINT.right - c.w - 2.4;
    const p0 = facePoint(kind, xe, row, 0.05).o;
    const p1 = facePoint(kind, xs, row, 0.05).o;
    out.push(svg`<path d=${pathOf(cam, [p0, p1])} stroke=${ink.line} stroke-width=${f2(0.55 * k)} fill="none" />`);
  });
  // POWER STEAM: the arc round the cycles that steam, and its name
  const S = PRINT.steam[kind];
  const base = consolePoint(kind, K.x, K.y, 0.05);
  const pts: V3[] = [];
  for (let a = S.from; a <= S.to + 0.01; a += 3) {
    const r = (a * Math.PI) / 180;
    pts.push(add(add(base, [1, 0, 0], S.r * Math.cos(r)), UP_FACE, S.r * Math.sin(r)));
  }
  out.push(svg`<path d=${pathOf(cam, pts)} stroke=${ink.blue} stroke-width=${f2(1.1 * k)} fill="none" stroke-linecap="round" />`);
  out.push(svg`<g transform=${onFace(cam, kind, S.x - S.w / 2, S.y)}>
    <text y="1.4" font-size="3.9" textLength=${S.w} lengthAdjust="spacingAndGlyphs" fill=${ink.blue}><tspan font-weight="700">POWER</tspan><tspan font-weight="400">STEAM</tspan></text>
  </g>`);
  return svg`<g font-family=${FONT}>${out}</g>`;
}

/** The knob's pointer: a white mark on its chrome lip, turned to the cycle picked. */
function pointer(v: LaundryView, cam: Camera): SVGTemplateResult {
  const K = CONSOLE.knob;
  const c = KNOB_CYCLES[v.kind][v.knob] ?? KNOB_CYCLES[v.kind][0];
  const a = (c.angle * Math.PI) / 180;
  const top = consolePoint(v.kind, K.x, K.y, K.h - 0.2);
  const radial = norm(add([Math.cos(a), 0, 0], UP_FACE, Math.sin(a)));
  const across = norm(add([-Math.sin(a), 0, 0], UP_FACE, Math.cos(a)));
  const p = add(top, radial, K.r - 2.0);
  return svg`<g transform=${on(cam, p, radial, across)}>
    <rect x="-1.7" y="-0.8" width="3.4" height="1.6" rx="0.8" fill=${v.dark ? '#c9ccd0' : '#fbfcfd'} />
  </g>`;
}

// ---- the left section: logo, badges, pads --------------------------------------------------------------

function badges(v: LaundryView, cam: Camera, id: (n: string) => string): SVGTemplateResult {
  const kind = v.kind;
  const ink = inks(v.dark, v.print);
  const B = PRINT.badges[kind];
  const at = (p: [number, number]) => onFace(cam, kind, p[0], p[1]);
  const steam = svg`<g transform=${at(B.steam)}>
    <rect x="-8" y="-4.9" width="16" height="9.8" rx="0.8" fill="none" stroke=${ink.badge} stroke-width="0.45" />
    <text y="-0.6" font-size="3.4" font-weight="700" text-anchor="middle" fill=${ink.badge} textLength="13" lengthAdjust="spacingAndGlyphs">POWER</text>
    <text y="3.3" font-size="3.2" font-weight="400" text-anchor="middle" fill=${ink.badge} textLength="12" lengthAdjust="spacingAndGlyphs">STEAM</text>
  </g>`;
  const second =
    kind === 'washer'
      ? svg`<g transform=${at(B.quiet)}>
          <rect x="-10" y="-5.2" width="20" height="10.4" rx="0.8" fill="none" stroke=${ink.badge} stroke-width="0.45" />
          <rect x="-10" y="-5.2" width="20" height="3.6" rx="0.8" fill=${ink.badge} />
          <text y="-2.2" font-size="3" font-weight="700" text-anchor="middle" fill=${ink.white}>dBT™</text>
          <text y="1.1" font-size="2.6" text-anchor="middle" fill=${ink.badge} textLength="9" lengthAdjust="spacingAndGlyphs">QUIET</text>
          <text y="4.1" font-size="2.6" text-anchor="middle" fill=${ink.badge} textLength="15" lengthAdjust="spacingAndGlyphs">CONTROL</text>
        </g>`
      : svg`<g transform=${at(B.quiet)}>
          <text y="-0.6" font-size="5.2" font-weight="700" font-style="italic" text-anchor="middle" fill=${ink.badge}>he</text>
          <ellipse cx="0" cy="-2.2" rx="4.6" ry="3.4" fill="none" stroke=${ink.badge} stroke-width="0.4" />
          <text y="4" font-size="3" font-style="italic" text-anchor="middle" fill=${ink.badge} textLength="17" lengthAdjust="spacingAndGlyphs">SensorDry™</text>
        </g>`;
  const wifi = svg`<g transform=${at(B.wifi)}>
    <path d="M-3.4 -2.2A5 5 0 0 1 3.4 -2.2M-2.2 -0.9A3.2 3.2 0 0 1 2.2 -0.9" stroke=${ink.text} stroke-width="0.75" fill="none" stroke-linecap="round" />
    <circle cx="0" cy="0.4" r="0.7" fill=${ink.text} />
    <text y="4.6" font-size="3.1" font-weight="700" text-anchor="middle" fill=${ink.text} textLength="10.5" lengthAdjust="spacingAndGlyphs">SMART</text>
  </g>`;
  const energy = svg`<g transform=${at(B.energy)}>
    <rect x="-7" y="-6.1" width="14" height="12.2" fill="none" stroke=${ink.badge} stroke-width="0.4" />
    <path d="M-5 0.6Q-2 -3.4 1.6 -1.6Q4 -0.4 5.4 -3.6" stroke=${ink.badge} stroke-width="0.45" fill="none" />
    <path d="M3.4 -4.2l0.45 1 1.1 0.1-0.85 0.7 0.3 1.05-0.95-0.6-0.95 0.6 0.3-1.05-0.85-0.7 1.1-0.1z" fill=${ink.badge} />
    <line x1="-7" y1="2.6" x2="7" y2="2.6" stroke=${ink.badge} stroke-width="0.35" />
    <text y="5" font-size="1.9" font-weight="700" text-anchor="middle" fill=${ink.badge} textLength="11" lengthAdjust="spacingAndGlyphs">ENERGY STAR</text>
  </g>`;
  const dispense =
    kind === 'washer'
      ? svg`<g transform=${at(B.dispense)}>
          <text y="1.8" font-size="5.1" text-anchor="middle" fill=${ink.blue} textLength="44.8" lengthAdjust="spacingAndGlyphs"><tspan font-weight="700">SMART</tspan><tspan font-weight="400"> DISPENSE</tspan></text>
        </g>`
      : svg``;
  // the GE monogram on the medallion, script letters in the chrome ring
  const LG = CONSOLE.logo;
  const logo = svg`<g transform=${onFace(cam, kind, LG.x, LG.y, 3.2)}>
    <text y="3.6" font-size="12" font-style="italic" text-anchor="middle" fill=${v.dark ? '#8b8f95' : '#d9dce0'} stroke=${v.dark ? '#2c2e31' : '#5e6267'} stroke-width="0.3"
      font-family="'Snell Roundhand', 'Brush Script MT', 'Segoe Script', cursive">GE</text>
  </g>`;
  // the power and start pads' marks, white on the pill; lit behind when they're on
  const P = CONSOLE.pill;
  const k = unitsPerMm(cam, consolePoint(kind, P.x, P.y));
  const glow = `url(#${id('padglow')})`;
  const power = svg`<path d="M-1.9 -2.1A2.9 2.9 0 1 0 1.9 -2.1M0 -3.4V-0.4" stroke="#fff" stroke-width="0.75" fill="none" stroke-linecap="round" />`;
  const play = svg`<path d="M-3.1 -2.2L0.1 0L-3.1 2.2Z" fill="#fff" /><rect x="1.0" y="-2.2" width="0.9" height="4.4" fill="#fff" /><rect x="2.6" y="-2.2" width="0.9" height="4.4" fill="#fff" />`;
  const pads = svg`
    <g transform=${onFace(cam, kind, P.x, P.y + PRINT.pads, 0.6)}>
      ${v.power ? svg`<g filter=${glow} opacity="0.9">${power}</g>` : svg``}
      <g opacity=${v.power ? 1 : v.dark ? 0.45 : 0.7}>${power}</g>
    </g>
    <g transform=${onFace(cam, kind, P.x, P.y, 0.6)}>
      <line x1=${-P.innerW / 2 + 1.5} x2=${P.innerW / 2 - 1.5} y1="0" y2="0" stroke="#55595e" stroke-width="0.4" />
    </g>
    <g transform=${onFace(cam, kind, P.x, P.y - PRINT.pads, 0.6)}>
      ${v.start !== 'off' ? svg`<g class=${v.start === 'blink' ? 'ge-blink' : ''} filter=${glow} opacity="0.9">${play}</g>` : svg``}
      <g opacity=${v.start !== 'off' ? 1 : v.dark ? 0.45 : 0.7}>${play}</g>
    </g>`;
  return svg`<g font-family=${FONT}>
    <defs><filter id=${id('padglow')} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation=${f2(Math.max(0.6, 1.1 / Math.max(k, 0.01)) * 0.6)} /></filter></defs>
    ${steam}${second}${wifi}${energy}${dispense}${logo}${pads}
  </g>`;
}

/** The washer's 10-year warranty badge, top right of its front: brushed metal, printed dark. */
function warranty(v: LaundryView, cam: Camera): SVGTemplateResult {
  if (v.kind !== 'washer') return svg``;
  const B = WELL_PARTS.badge;
  const x = (B.x0 + B.x1) / 2;
  const y = (B.y0 + B.y1) / 2;
  const dzdx = (frontZ('washer', x + 1, y) - frontZ('washer', x - 1, y)) / 2;
  const dzdy = (frontZ('washer', x, y + 1) - frontZ('washer', x, y - 1)) / 2;
  const o: V3 = [x, y, frontZ('washer', x, y) + 1.2];
  const ink = v.dark ? '#26282b' : '#3a3c40';
  return svg`<g transform=${on(cam, o, norm([1, 0, dzdx]), norm([0, -1, -dzdy]))} font-family=${FONT}>
    <rect x="-16.5" y="-18" width="33" height="36" rx="1.2" fill="none" stroke=${ink} stroke-width="0.35" opacity="0.7" />
    <text x="0.3" y="3.9" font-size="20" font-weight="700" text-anchor="middle" fill=${ink} textLength="24" lengthAdjust="spacingAndGlyphs">10</text>
    <rect x="-9.5" y="-7.9" width="12" height="3.2" fill=${v.dark ? '#8a8d91' : '#c9cbce'} />
    <text x="-3.6" y="-5.1" font-size="3" font-weight="600" text-anchor="middle" fill=${ink} textLength="10" lengthAdjust="spacingAndGlyphs">YEAR</text>
    <line x1="-13.6" x2="14.1" y1="7.6" y2="7.6" stroke=${ink} stroke-width="0.3" />
    <text y="13.1" font-size="3.4" font-weight="600" text-anchor="middle" fill=${ink} textLength="19" lengthAdjust="spacingAndGlyphs">LIMITED</text>
    <text y="17.1" font-size="3.4" font-weight="600" text-anchor="middle" fill=${ink} textLength="24" lengthAdjust="spacingAndGlyphs">WARRANTY</text>
  </g>`;
}

/**
 * The stage. `at` draws the overlay for another camera and size (the trace
 * page, laying it over GE's pictures).
 */
export function renderLaundry(v: LaundryView, uid: string, webgl = true, at?: { cam: Camera; size: [number, number] }): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const cam = at?.cam ?? STAGE_CAMS[v.kind];
  const size = at?.size ?? VB;
  const D = CONSOLE.display;
  const top = svg`<svg class="ge-top" viewBox=${`0 0 ${size[0]} ${size[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label=${v.label}>
    ${webgl
      ? svg`${cycles(v, cam)}${pointer(v, cam)}${badges(v, cam, id)}${warranty(v, cam)}
        <g transform=${onFace(cam, v.kind, D.x, D.y, 0.3)}>${displaySvg(v.display, (n) => id(`m-${n}`))}</g>`
      : svg`<text x=${v.kind === 'washer' ? size[0] * 0.7 : size[0] * 0.3} y=${size[1] / 2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">${t('3D view needs WebGL')}</text>`}
  </svg>`;
  if (at) return html`${top}`;
  return html`<canvas class="ge-back"></canvas>
    <canvas class="ge-drum"></canvas>
    <canvas class="ge-body"></canvas>
    <canvas class="ge-door"></canvas>
    ${top}`;
}

/** The display on its own, larger, for the readout: glass, bezel and all. */
export function renderReplica(view: DisplayView, uid: string): TemplateResult {
  const D = CONSOLE.display;
  const pad = 3.5;
  return html`<svg class="ge-replica" viewBox=${`${-D.w / 2 - pad} ${-D.h / 2 - pad} ${D.w + 2 * pad} ${D.h + 2 * pad}`} aria-hidden="true">
    ${displaySvg(view, (n) => `${uid}-r-${n}`, { glass: true })}
  </svg>`;
}

export const laundryStageStyles = `
  ${displayStyles}
  .ge-top { overflow: visible; }
`;
