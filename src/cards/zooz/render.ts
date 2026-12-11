import { html, svg } from 'lit';
import type { TemplateResult } from 'lit';
import { t } from '../../i18n';
import { puddleDefs, puddleLayers, type PuddleSpec } from '../../shared/puddle';
import { BUTTON, DRIP_AT, FLOOR_Y, PROBE, PUDDLE_C, STAGE_CAM, VB, probePoint, project, scaleAt, topAt, type V3 } from './model';

export { VB };

/**
 * Zooz Titan ZAC36 clamped on a ¾″ copper line over a brass ball valve, in
 * front of a wall, with its wired leak probe on the floor below.
 *
 * The picture is a 3D model ray-marched on the GPU (gl.ts), so every view and
 * every lever angle is a true projection of one set of solids rather than a
 * drawing traced from a single photo. The model (model.ts) was built from:
 *  - Zooz's straight-on LR product shot on black: the outline of the housing,
 *    seam, legs, arch, collar, sleeve, fork, clamps and knobs, row by row;
 *  - Zooz's underside shot: the plan of the housing, clamps and jaws;
 *  - Zooz's three-quarter LR shot: the depth of the legs and clamps;
 *  - Zooz's install video and support photos: the pipe, the valve, the lever,
 *    and how far back the right leg sits for the handle to swing past it.
 * Each check is repeatable with scripts/trace.mjs (`--device=zooz
 * --state='{"trace":"lr"|"semi"|"video"|"bottom","bare":true}'`), which lays
 * the model over the photo through a camera fitted to it (see ZOOZ_REFS).
 * The model's silhouette matches the straight-on shot to about 93 %
 * (intersection over union) and the three-quarter shot to about 91 %; most of
 * what is left is the knobs, which turn on their screws from one photo to the
 * next. It also lines up with the install-video frame.
 *
 * Details from the photos:
 *  - The knobs are flat paddles standing straight out from the clamps,
 *    flaring from the hub to a broad end that is round all the way across
 *    (Zooz's parts and underside shots). The jaws hinge on opposite sides, so
 *    the left screw points a little up and the right one a little down. On
 *    the stage both paddles stand upright.
 *  - The legs are straight, their flat fronts running up into the underside of
 *    the housing; the left one's outer front edge is well rounded.
 *  - The fork is a U round the foot of the drive sleeve, rounded behind, its
 *    prongs either side of the handle with a short tooth at each tip. The
 *    sleeve is sprung: installed, the fork rides on the handle about 7 mm
 *    higher than it hangs in the product shots.
 *  - The valve is a ¾″ two-piece sweat valve sized from Zooz's install video
 *    and outdoor photo: about 80 mm end to end, the cast body 35 mm across.
 *  - The probe lies flat on the floor, face up: a flat white tab with a
 *    mounting ear at each shoulder, its lead leaving through a strain relief
 *    at the peak, and two metal pins between its feet (Zooz's accessories
 *    shot, and a photo of it on its edge).
 *
 * Deliberate departures:
 *  - The pipe runs 80 mm above the floor, lower than most mains, so the probe
 *    and any puddle stay in frame.
 *  - The leak comes from the valve's downstream solder joint (the left-hand
 *    cup, with the supply coming in from the right), so it stops when the
 *    Titan closes the valve. Nothing in Zooz's material leaks.
 *  - There is no coupling on the line: the pipe runs straight through.
 *
 * Layers, back to front: the room (wall and floor, with the device's shadows)
 * and, inside the puddle's outline, the same floor under water mirroring the
 * valve; the puddle's edge; the device, cables and probe; then the status
 * LED's glow and the bead of water at the joint.
 */

/** What the status LED under the touch button is doing (Zooz / Ubitech LED table). */
export type LedMode = 'off' | 'idle' | 'opening' | 'closing' | 'alarm';

export interface ZoozView {
  led: LedMode;
  /** LED brightness, 0..1 (setting 66; 0 turns the LED off). */
  ledLevel: number;
  dark: boolean;
}

const P = (p: V3) => project(STAGE_CAM, p);

// ---- anchors for the overlays (stage units) --------------------------------------------------------

/** Stage units per real millimetre at the leaking joint. */
export const STAGE_PER_MM = scaleAt(STAGE_CAM, DRIP_AT);

const dripP = P(DRIP_AT);
const landP = P([DRIP_AT[0], FLOOR_Y + 0.4, DRIP_AT[2]]);
/** Where drops leave the joint, and the floor they land on (stage units). */
export const DRIP = { x: dripP[0], y: dripP[1], floor: landP[1], landX: landP[0] };

/** Floor perspective near the drip: depth / width of a small circle on the floor. */
export const FLOOR_SQUASH = (() => {
  const a = P([DRIP_AT[0] - 5, FLOOR_Y, DRIP_AT[2]]);
  const b = P([DRIP_AT[0] + 5, FLOOR_Y, DRIP_AT[2]]);
  const c = P([DRIP_AT[0], FLOOR_Y, DRIP_AT[2] - 5]);
  const d = P([DRIP_AT[0], FLOOR_Y, DRIP_AT[2] + 5]);
  return Math.hypot(d[0] - c[0], d[1] - c[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]);
})();

/** Stage point of a floor point (x, z in mm). */
export function onFloor(x: number, z: number, y = 0.3): [number, number] {
  const p = P([x, FLOOR_Y + y, z]);
  return [p[0], p[1]];
}

/**
 * The spill, in floor millimetres: it starts where the drops land under the
 * joint and runs toward and round the probe. Its back edge stays clear of the
 * wall.
 */
export const PUDDLE: PuddleSpec = {
  cx: PUDDLE_C[0],
  cy: PUDDLE_C[1],
  rx: 58,
  squash: 1,
  seed: 3,
  spread: 12,
  dry: 10,
  recede: 4,
  from: [DRIP_AT[0], DRIP_AT[2]],
  project: (x, z) => onFloor(x, z),
};

/**
 * The probe's outline on stage, as a closed path for cutting it out of the puddle's (ripples stay off
 * it): the convex hull of its plan, ears and strain relief included, top and bottom, wound the
 * opposite way to the puddle's outline so it makes a hole.
 */
export const PROBE_OUTLINE = (() => {
  const plan = [
    [13, 0],
    [15.5, 18],
    [15.5, 26],
    [3, PROBE.h + 4],
  ];
  const pts: [number, number][] = [];
  for (const [u, v] of plan) {
    for (const side of [-1, 1]) {
      for (const w of [-PROBE.d / 2, PROBE.d / 2]) {
        const p = P(probePoint(side * u, v, w));
        pts.push([p[0], p[1]]);
      }
    }
  }
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const turn = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const chain = (list: [number, number][]) => {
    const out: [number, number][] = [];
    for (const p of list) {
      while (out.length >= 2 && turn(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    return out.slice(0, -1);
  };
  const hull = [...chain(pts), ...chain([...pts].reverse())];
  let area = 0;
  hull.forEach((a, i) => {
    const b = hull[(i + 1) % hull.length];
    area += a[0] * b[1] - b[0] * a[1];
  });
  if (area > 0) hull.reverse();
  return `M${hull.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(' L')}Z`;
})();

/** The touch button's disc on the top, as an affine map of the unit circle (for the LED's glow). */
const LED_DISC = (() => {
  const c: V3 = [BUTTON.x, topAt(BUTTON.x, BUTTON.z) + 0.2, BUTTON.z];
  const o = P(c);
  const r = 6.2;
  const ax = P([c[0] + r, topAt(c[0] + r, c[2]) + 0.2, c[2]]);
  const az = P([c[0], topAt(c[0], c[2] + r) + 0.2, c[2] + r]);
  return { cx: o[0], cy: o[1], a: [ax[0] - o[0], ax[1] - o[1]], b: [az[0] - o[0], az[1] - o[1]] };
})();

const f2 = (n: number) => n.toFixed(3);
const discMatrix = (k: number) =>
  `matrix(${f2(LED_DISC.a[0] * k)} ${f2(LED_DISC.a[1] * k)} ${f2(LED_DISC.b[0] * k)} ${f2(LED_DISC.b[1] * k)} ${f2(LED_DISC.cx)} ${f2(LED_DISC.cy)})`;

const LED_RGB: Record<Exclude<LedMode, 'off'>, [string, string]> = {
  idle: ['#eafff0', '#3ddc7a'],
  opening: ['#eafff0', '#3ddc7a'],
  closing: ['#fff8de', '#ffc23d'],
  alarm: ['#ffe9e6', '#ff3b30'],
};

/** Glint of the window on the water (stage units). */
const glintAt = onFloor(PUDDLE_C[0] - 8, PUDDLE_C[1] - 30);

export function renderZooz(v: ZoozView, uid: string, webgl: boolean): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const led = v.led === 'off' || v.ledLevel <= 0 ? undefined : LED_RGB[v.led];
  const k = Math.max(0.25, v.ledLevel);
  const vb = `0 0 ${VB[0]} ${VB[1]}`;
  return html`<canvas class="vz-back"></canvas>
    <svg class="vz-mid ${v.dark ? 'vz-dark' : ''}" viewBox=${vb} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>${puddleDefs(uid, v.dark)}</defs>
      ${puddleLayers(uid, 'vz-pd', { x: glintAt[0], y: glintAt[1], rx: 26, ry: 26 * FLOOR_SQUASH })}
    </svg>
    <canvas class="vz-obj"></canvas>
    <svg class="vz-top" viewBox=${vb} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label=${t('Zooz Titan valve actuator clamped over a ball valve on a copper water line')}>
      <defs>
        ${led
          ? svg`<radialGradient id=${id('led')} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${led[0]} stop-opacity="1" />
              <stop offset="0.35" stop-color=${led[1]} stop-opacity="0.9" />
              <stop offset="1" stop-color=${led[1]} stop-opacity="0" />
            </radialGradient>
            <radialGradient id=${id('halo')} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${led[1]} stop-opacity=${v.dark ? 0.55 : 0.4} />
              <stop offset="0.5" stop-color=${led[1]} stop-opacity=${v.dark ? 0.16 : 0.1} />
              <stop offset="1" stop-color=${led[1]} stop-opacity="0" />
            </radialGradient>
            <radialGradient id=${id('core')} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${led[1]} stop-opacity="0.95" />
              <stop offset="0.55" stop-color=${led[1]} stop-opacity="0.75" />
              <stop offset="1" stop-color=${led[1]} stop-opacity="0" />
            </radialGradient>`
          : svg``}
        <radialGradient id=${id('bead')} cx="0.36" cy="0.3" r="0.78">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
          <stop offset="0.16" stop-color="#ffffff" stop-opacity="0.7" />
          <stop offset="0.32" stop-color="#dce8f3" stop-opacity="0.22" />
          <stop offset="0.78" stop-color="#9db2c6" stop-opacity="0.24" />
          <stop offset="1" stop-color="#3e5468" stop-opacity="0.7" />
        </radialGradient>
      </defs>
      ${led
        ? svg`<g class="vz-led ${v.led}" style=${`--vz-led:${(0.35 + 0.65 * k).toFixed(3)}`}>
            <circle r="1" transform=${discMatrix(2.6)} fill=${url('halo')} />
            <circle r="1" transform=${discMatrix(0.95)} fill=${url('core')} />
            <circle class="vz-led-hot" r="1" transform=${discMatrix(0.7)} fill=${url('led')} />
          </g>`
        : svg``}
      <ellipse class="vz-bead" cx=${DRIP.x} cy=${DRIP.y} rx="0" ry="0" fill=${url('bead')} />
      ${webgl
        ? svg``
        : svg`<text x=${VB[0] / 2} y=${VB[1] / 2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">${t('3D view needs WebGL')}</text>`}
    </svg>`;
}

export const zoozStageStyles = `
  .vz-pd .pd-water, .vz-pd .pd-glint { display: none; }
  .vz-pd .pd-wet { opacity: 0.35; }
  .vz-pd .pd-edge { stroke-opacity: 0.4; stroke-width: 0.5; }
  .vz-pd .pd-rim { stroke-opacity: 0.22; stroke-width: 0.6; }
  .vz-dark .vz-pd .pd-edge { stroke-opacity: 0.18; }
  .vz-led { opacity: var(--vz-led, 1); }
  .vz-led-hot { mix-blend-mode: screen; }
  .vz-led.idle { animation: vz-led-slow 3s linear infinite; opacity: 0; }
  .vz-led.opening, .vz-led.closing { animation: vz-led-beat 1.6s ease-in-out infinite; }
  .vz-led.alarm { animation: vz-led-fast 0.5s steps(1, end) infinite; }
  @keyframes vz-led-slow { 0%, 88% { opacity: 0; } 90%, 95% { opacity: var(--vz-led, 1); } 98%, 100% { opacity: 0; } }
  @keyframes vz-led-beat { 0%, 100% { opacity: calc(var(--vz-led, 1) * 0.08); } 50% { opacity: var(--vz-led, 1); } }
  @keyframes vz-led-fast { 0% { opacity: var(--vz-led, 1); } 50% { opacity: calc(var(--vz-led, 1) * 0.04); } }
`;
