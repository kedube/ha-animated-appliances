import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { LED, makeCamera, project, puckSilhouette, type Camera } from './model';
import { puckImageNow, stageImages, type Raster } from './raster';
import { puddleDefs, puddleLayers, type PuddleSpec } from '../../shared/puddle';
import { t } from '../../i18n';

/**
 * Aqara water leak sensor lying on a wooden floor, seen from a modest height.
 *
 * Nothing here is traced from a single angled photo. The puck is a measured
 * 3D solid (model.ts), and every view of it is a projection of that solid,
 * ray cast under one room's lighting (raster.ts):
 *  - Side profile: traced from the vector side drawing in the T1 manual
 *    (page 4, FCC ID 2AKIT-AS014), stroke centres at 26.1 px/mm. It gives
 *    the 15.02 mm crown, the flat top (0.44 mm down at r = 11), the shoulder
 *    turning vertical at r = 25, the 3.2 mm skirt, the cap edge 2.2 mm above
 *    the floor, the inset foot (Ø38.4 at the floor, concave fillet out to
 *    Ø44.8) and the probe heads at its ends, 0.3 mm clear of the floor. The
 *    SJCGQ11LM manual drawing matches.
 *  - Top: Aqara's straight-down render, for the drop icon (6.84 × 10.96 mm,
 *    with a cut-out of the same shape at 0.476 scale whose tip is 1.65 mm
 *    below the outer tip).
 *  - Checked with scripts/trace.mjs (`--state='{"trace":"side"|"top"|"3q"}'`)
 *    against both of those and against a third, independent view: Aqara's
 *    3/4 product render. A camera fitted to that render's silhouette (42° up,
 *    820 mm away) puts the model's outline within 1 px of it, RMS 3 px
 *    including the drop.
 *
 * Deliberate departures:
 *  - The drop's grey comes from real photos (about 45 % of the shell's
 *    brightness). The renders wash it out to about 77 %.
 *  - The renders place the drop 0.55 mm toward its round end; the manual's
 *    top drawing centres it. It is centred here.
 *  - The dome's outline is smoothed by up to 0.06 mm. The traced points
 *    carry a pixel of noise that would otherwise ripple the reflections.
 *
 * Stage camera: 32° above the floor, 380 mm away with a long lens, so the
 * near rim is about 12 % larger than the far rim, as in a close-up photo.
 * That is lower than Aqara's 42° render but still shows the crown and its
 * icon, and it leaves a good area of floor in front of the puck for the
 * water. The foot and probes are modelled but, as on the real thing, the
 * skirt hides them from this height.
 *
 * Water: the floor is ray cast twice, dry and under a 1.5 mm film. The wet
 * image is darker, richer wood under a Fresnel mirror of the room, the
 * window behind and the puck itself. The shared Puddle reveals it through an
 * outline that spreads and dries. Drops falling from a nut 25 cm up cross
 * the stage in about one frame, so each is a single motion-blurred streak.
 */
export const VB: [number, number] = [400, 300];

/** Water film depth (mm): the sensor trips once 0.5 mm bridges its probes. */
export const WATER = 1.5;

export const STAGE_CAM: Camera = makeCamera({ elevation: 32, distance: 380, target: [0, 0, 0], at: [200, 200], scale: 3.9 });

/** Stage point of a floor point (x, z in mm) at height y. */
export function onFloor(x: number, z: number, y = 0): [number, number] {
  const p = project(STAGE_CAM, [x, y, z]);
  return [p[0], p[1]];
}

/**
 * The drip lands behind the puck and to its right (mm). Under a kitchen sink
 * that is where a weeping trap or supply nut sits, and on screen it keeps the
 * falling drops clear of both the puck and the readout.
 */
export const DRIP: [number, number] = [38, -36];
/** Height the drops fall from (mm): a supply-line nut about 25 cm above the cabinet floor. */
export const DRIP_HEIGHT = 250;

/**
 * The spill in floor coordinates (mm). It starts where the drops land and
 * spreads toward and around the puck. With this seed the outline never comes
 * closer to its centre than 0.81 of rx, so at full size the water surrounds
 * the puck with at least 22 mm to spare. Spreading is time-lapsed (about 2 s
 * to reach the puck, 12 s to settle): the card only learns of a leak once the
 * water is already at the probes.
 */
export const PUDDLE: PuddleSpec = {
  cx: 6,
  cy: -6,
  rx: 63,
  squash: 1,
  seed: 2.3,
  spread: 12,
  dry: 10,
  recede: 6,
  from: DRIP,
  project: (x, z) => onFloor(x, z, 0.4),
};

/** Local floor scale at a floor point: stage units per mm across, and depth / width of a small circle. */
export function floorScale(x: number, z: number): { scale: number; squash: number } {
  const a = onFloor(x - 1, z);
  const b = onFloor(x + 1, z);
  const c = onFloor(x, z - 1);
  const d = onFloor(x, z + 1);
  const sx = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2;
  const sz = Math.hypot(d[0] - c[0], d[1] - c[1]) / 2;
  return { scale: sx, squash: sz / sx };
}

/** Stage path of the puck's outline (for keeping ripples off it). */
export const SILHOUETTE = (() => {
  const pts = puckSilhouette(STAGE_CAM, 0.3);
  return `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(' L')}Z`;
})();

/** The LED under the shell, on stage. */
export const LED_AT = onFloor(LED[0], LED[2], LED[1]);

export interface AqaraView {
  dark: boolean;
  /** Pixels per stage unit for the rendered images. */
  density: number;
  /** Called when full-resolution images finish drawing in the background. */
  ready?: () => void;
  /** No data from the sensor: mute the scene. */
  muted?: boolean;
  /** Render in a reference image's pixel space for alignment checks. */
  trace?: 'side' | 'top' | '3q';
}

/** Reference images used with scripts/trace.mjs, and the cameras that reproduce them. */
export const AQARA_REFS: Record<'side' | 'top' | '3q', { w: number; h: number; cam: Camera }> = {
  // T1 manual side drawing (2072 × 663): stroke centres at 26.1 px/mm, axis at x = 1050, floor at y = 488.
  side: { w: 2072, h: 663, cam: makeCamera({ elevation: 0, distance: Infinity, target: [0, 0, 0], at: [1050, 488], scale: 26.1 }) },
  // Aqara's top-down render (2000 × 2000): Ø1360 px, centred at (998, 994).
  top: { w: 2000, h: 2000, cam: makeCamera({ elevation: 90, distance: Infinity, target: [0, 0, 0], at: [998, 994], scale: 27.2 }) },
  // Aqara's 3/4 render (1500 × 1500). Camera fitted to its silhouette (left/right extremes, top and
  // bottom edges) and the drop: 42° up, 820 mm away, 19.55 px/mm, RMS error 3 px.
  '3q': { w: 1500, h: 1500, cam: makeCamera({ elevation: 42, distance: 820, target: [0, 0, 0], at: [762, 832], scale: 19.55 }) },
};

function image(r: Raster | undefined, extra = ''): SVGTemplateResult {
  if (!r) return svg``;
  return svg`<image href=${r.url} x=${r.x} y=${r.y} width=${r.w} height=${r.h} preserveAspectRatio="none" class=${extra} />`;
}

export function renderAqara(v: AqaraView, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;

  if (v.trace) {
    const ref = AQARA_REFS[v.trace];
    // Tinted so the outline stands out against the white product in the reference.
    const puck = puckImageNow(ref.cam, v.trace, 1, [1, 0.62, 0.55]);
    return html`<svg viewBox="0 0 ${ref.w} ${ref.h}" width=${ref.w} height=${ref.h} role="img" aria-label="Aqara water leak sensor">
      ${image(puck)}
    </svg>`;
  }

  const dark = v.dark;
  const density = v.density;
  const img = stageImages(STAGE_CAM, 'stage', { dark, density, w: VB[0], h: VB[1], water: WATER, boost: 2.6 }, v.ready ?? (() => {}));
  const glintAt = onFloor(-30, -48, 0);
  const led = LED_AT;
  const ledS = floorScale(LED[0], LED[2]);

  return html`<svg class=${v.muted ? 'aq-muted' : ''} viewBox="0 0 ${VB[0]} ${VB[1]}" preserveAspectRatio="xMidYMid meet" role="img" aria-label=${t('Aqara water leak sensor on the floor')}>
    <defs>
      ${puddleDefs(uid, dark)}
      <radialGradient id=${id('led')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#e9f4ff" stop-opacity="0.95" />
        <stop offset="0.22" stop-color="#5aa9ff" stop-opacity="0.75" />
        <stop offset="0.6" stop-color="#2f7fff" stop-opacity="0.22" />
        <stop offset="1" stop-color="#2f7fff" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${image(img.floor)}
    <g class=${dark ? 'aq-dark' : 'aq-light'}>${puddleLayers(uid, 'aq-water', { x: glintAt[0], y: glintAt[1], rx: 70, ry: 9 }, image(img.wet))}</g>
    ${image(img.puck)}
    <g class="aq-led" opacity="0">
      <ellipse cx=${led[0]} cy=${led[1]} rx=${ledS.scale * 4.2} ry=${ledS.scale * 4.2 * 0.5} fill=${url('led')} />
      <ellipse cx=${led[0]} cy=${led[1]} rx=${ledS.scale * 9} ry=${ledS.scale * 9 * 0.45} fill=${url('led')} opacity="0.45" />
    </g>
  </svg>`;
}

/** Light the LED (0..1). */
export function applyLed(root: ParentNode, level: number): void {
  const g = root.querySelector('.aq-led') as SVGGElement | null;
  if (g) g.setAttribute('opacity', level.toFixed(3));
}

/**
 * The water's own look comes from the wet-floor image; the shared puddle
 * layers add the damp margin and the meniscus, toned down for a thin film on
 * wood.
 */
export const aqaraStageStyles = `
  .aq-water .pd-water { display: none; }
  .aq-water .pd-wet { opacity: 0.3; }
  .aq-water .pd-edge { stroke-opacity: 0.32; stroke-width: 0.45; }
  .aq-water .pd-rim { stroke-opacity: 0.16; stroke-width: 0.6; }
  .aq-water .pd-glint { display: none; }
  .aq-muted { filter: saturate(0.2); opacity: 0.55; transition: opacity 0.6s, filter 0.6s; }
  .aq-dark .aq-water .pd-edge { stroke-opacity: 0.16; }
  .aq-dark .aq-water .pd-rim { stroke-opacity: 0.3; }
`;
