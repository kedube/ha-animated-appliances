import { makeCamera, smoothPath, type Camera, type V3 } from '../../shared/space';

/**
 * The Tesla Universal Wall Connector on a garage wall, as one 3D model in
 * millimetres: x to the right (as you face it), y up, z out of the wall
 * toward you. The origin is on the wall, level with the middle of the
 * faceplate.
 *
 * Every number here is used twice: by the shader that ray-marches the scene
 * (gl.ts) and by the overlays drawn over it (the light bar), which use
 * project() to land on the same pixels.
 *
 * Sources (Tesla's Universal Wall Connector datasheet of 2023-09-28 and its
 * installation manual):
 *  - Size 13.6 × 6.1 × 5.9 in (345.4 × 154.9 × 149.9 mm), part numbers
 *    1734412-02-x (24 ft cable) and 1734412-03-x (13.1 ft), up to 48 A.
 *  - The faceplate's outline: the manual's straight-on render (600 × 1102 px,
 *    2.98 px/mm across and 2.95 px/mm down once scaled to the datasheet's
 *    size), fitted with the curves below: they cover 99.5 % of the same
 *    pixels, the edge 0.4 mm off on average.
 *  - Depth: the datasheet's side view (0.91 px/mm): the front's curve down the
 *    middle, where the white faceplate meets the dark body on the side, the
 *    body's scooped top and its sloping underside, and where the cable leaves.
 *  - The crease across the face, the light bar's slot and its five LED
 *    positions, and the TESLA wordmark: the straight-on render and the
 *    manual's light-bar drawings.
 *  - The dock on the right side and the handle: the manual's three-quarter
 *    renders and side view, and Tesla's side-on studio photos.
 */
export type { V3 };

/** Half the faceplate's height: its outline runs from y = -HT to +HT. */
export const HT = 345.4 / 2;

/**
 * The faceplate's outline seen from the front. Its half-width w(y) is a
 * quartic in y; the top is a shallow arch, the bottom a soft V; the corners
 * are rounded where those meet.
 */
export const OUTLINE = {
  w: [77.0377, 0.0378772, -0.000761503, -9.68379e-7, 6.10956e-9],
  /** top: y = HT - ct x² */
  ct: 0.00134897,
  /** bottom: y = -HT + cb1 (√(x² + e²) - e) + cb2 x² */
  cb1: 0.233351,
  cb2: 0.000482195,
  e: 7.84395,
  rt: 12.98,
  rb: 13.02,
};

/** Half-width of the faceplate at height y. */
export function halfWidth(y: number): number {
  const w = OUTLINE.w;
  return w[0] + y * (w[1] + y * (w[2] + y * (w[3] + y * w[4])));
}

/** How far the front stands off the wall down its middle, as a quartic in y/100 (lowest power first). */
export const FRONT = [149.6066, -0.8511, -8.9439, -0.5739, 0.1796];
/** Where the faceplate's sides meet the dark body (z), as a quartic in y/100: the faceplate wraps further back toward the bottom. */
export const BACK = [134.886, 9.8642, -14.6397, -1.5155, 1.1696];

export function frontZ(y: number): number {
  const t = y / 100;
  return FRONT[0] + t * (FRONT[1] + t * (FRONT[2] + t * (FRONT[3] + t * FRONT[4])));
}

/**
 * The face is a crowned shell: flat across the middle and rolling back toward
 * its edges, where it meets the body. Below and right of a crease (the light
 * bar runs down its straight part) the face turns back toward the right side.
 */
export const CREASE = {
  /** x of the crease at height y: 1.5 + slope · softplus(y - y0) */
  x0: 1.5,
  slope: 0.53,
  y0: -32,
  soft: 8,
  /** share of the facet's fall taken at once from the crease (the rest bends in toward the edge) */
  fold: 0.65,
};

export function creaseX(y: number): number {
  const s = y - CREASE.y0;
  return CREASE.x0 + (CREASE.slope * (s + Math.sqrt(s * s + CREASE.soft * CREASE.soft))) / 2;
}

/**
 * The faceplates Tesla sells: the white glass one the Wall Connector comes
 * with, and its colour-matched glass faceplates in four of Tesla's paints
 * (Tesla lists them for the Gen 3, whose front is the same). Base colour
 * (linear RGB, sampled from Tesla's product renders) and how metallic the
 * paint is (flake that catches the light, darker as the face turns away).
 */
export type Faceplate = 'white' | 'midnight_silver' | 'deep_blue' | 'red' | 'black';
export const FACEPLATES: Record<Faceplate, { name: string; rgb: V3; metal: number }> = {
  white: { name: 'White glass', rgb: [0.87, 0.875, 0.885], metal: 0 },
  midnight_silver: { name: 'Midnight Silver Metallic', rgb: [0.06, 0.06, 0.072], metal: 0.7 },
  deep_blue: { name: 'Deep Blue Metallic', rgb: [0.005, 0.034, 0.17], metal: 0.6 },
  red: { name: 'Red Multi-Coat', rgb: [0.43, 0.009, 0.016], metal: 0.15 },
  black: { name: 'Solid Black', rgb: [0.017, 0.017, 0.02], metal: 0 },
};

/** A faceplate from the card's config: its key, or Tesla's name for the colour ("Deep Blue Metallic"). */
export function faceplateFrom(v: unknown): Faceplate {
  const k = String(v ?? '').toLowerCase().replace(/[^a-z]+/g, '');
  if (!k) return 'white';
  for (const [key, f] of Object.entries(FACEPLATES) as Array<[Faceplate, { name: string }]>) {
    if (k === key.replace(/_/g, '') || k === f.name.toLowerCase().replace(/[^a-z]+/g, '')) return key;
  }
  if (/silver|grey|gray/.test(k)) return 'midnight_silver';
  if (/blue/.test(k)) return 'deep_blue';
  if (/red/.test(k)) return 'red';
  if (/black/.test(k)) return 'black';
  return 'white';
}

/** The faceplate's thickness, and the radius of its glassy rim. */
export const SHELL = { t: 4.5, rim: 2.4 };

/**
 * The dark body behind the faceplate: its sides are flat at ±halfW (or inside
 * the faceplate's outline where that is narrower); its top is scooped in a
 * quarter ellipse from the wall up to the back of the faceplate's top lip (the
 * cable wraps over it); its underside slopes down toward the front.
 */
export const BODY = {
  halfW: 62,
  /** inset from the faceplate's outline */
  inset: 2.5,
  /** top: an ellipse centred on the wall at (z 0, y sy) with radii (sa in z, sb in y) */
  sy: 140.4,
  sa: 108,
  sb: 56.5,
  /** underside: y = bot0 + botK · z */
  bot0: -145.26,
  botK: -0.1903,
};

/**
 * The dock in the body's right side: an egg-shaped opening, wider below its
 * middle (Tesla's side-on studio photos), going 70 mm in. Centre (y, z), radii
 * (y, z) and how much wider the bottom is than the top.
 */
export const DOCK = { y: -77, z: 60, ry: 46, rz: 27.5, egg: 0.16, depth: 70 };

/** The J1772 adapter's NACS socket where it shows in the dock once a Tesla has taken the handle: centred across the opening, low in it (Tesla's studio photo). */
export const ADAPTER_SOCKET = { y: -92, z: 60 };
/** The adapter's release button, on its face at the top of the opening, above the handle (Tesla's renders). */
export const ADAPTER_BUTTON = { y: -50, z: 60 };

/** The light bar: a slot down the crease, and its five LED positions (centre y), top to bottom. */
export const LIGHT = { x: 1, top: -42.9, bottom: -136.1, w: 1.5, leds: [-50.2, -71.5, -91.4, -111.3, -131.1] };

/** The TESLA wordmark: letter centres, size and stroke (mm). */
export const WORDMARK = { y: 90.4, x: [-33.96, -16.56, 0, 16.9, 33.63], w: 7.7, h: 7.1, stroke: 1.45 };

/** The cable: 13.4 mm across (InsideEVs measured it), leaving the body's underside. */
export const CABLE_R = 6.7;

export const CABLE_EXIT: V3 = [0, BODY.bot0 + BODY.botK * 108, 108];

/** Garage floor and wall: Tesla recommends about 45 in (1.15 m) from the floor to the bottom of the unit. */
export const WALL_Z = 0;
export const FLOOR_Y = -HT - 1143;

// ---- the handle and the cable ------------------------------------------------------------------

const unit = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
};

/**
 * The handle, docked: rigid, like the real one. It runs straight out of the
 * dock, then bends down toward its tail, 40 mm deep at the dock and slimming
 * to 34 mm; past the seam its end rounds over a shoulder into the boot, the
 * strain relief, a short straight cone that ends a little wider than the
 * cable. Its top carries a glossy black panel with the button and the
 * wordmark. The nose is out of sight in the J1772 adapter, which fills the dock.
 *
 * Posed by fitting its outline to two of Tesla's renders at once (the
 * installation manual's cover, and its figure of the handle coming out of the
 * dock), each through a camera fitted to the wordmark and the light bar's
 * slot, with the edges where it leaves the dock and the button pinned to where
 * those renders show them; then its tail, bend and boot fitted to the outlines
 * the two renders trace against white (5 px apart on average).
 *
 * Coordinates along the handle: s, the distance along its centre line from
 * where it leaves the side of the unit (negative inside the dock); up, toward
 * its top (the outside of the bend); and across.
 */
export const HANDLE = (() => {
  const add = (p: V3, v: V3, k: number): V3 => [p[0] + v[0] * k, p[1] + v[1] * k, p[2] + v[2] * k];
  // where the centre line leaves the side of the unit, its direction there, and toward the bend
  const p0: V3 = [BODY.halfW, -97.7, 50];
  const t0 = unit([0.8345, -0.545, -0.0815]);
  const toward: V3 = [-0.5511, -0.8256, -0.1212];
  const tn = toward[0] * t0[0] + toward[1] * t0[1] + toward[2] * t0[2];
  const n0 = unit(add(toward, t0, -tn));
  const b: V3 = [t0[1] * n0[2] - t0[2] * n0[1], t0[2] * n0[0] - t0[0] * n0[2], t0[0] * n0[1] - t0[1] * n0[0]];
  /** Straight for the first 48.8 mm out of the dock, then one bend (106 mm radius) to the seam. */
  const bendAt = 48.8;
  const k = 0.0094;
  /** From the dock's opening to the seam at the tail, the shoulder past it, and the boot (mm). */
  const body = 95.4;
  const shoulder = 5;
  const boot = 25.5;
  /** Half the body's depth, top to bottom, at the dock and at the seam (its width is 0.95 of that). */
  const r0 = 20.1;
  const r1 = 17;
  /** How far the shoulder steps in (of the body's size), and the boot's radius at its end. */
  const shoulderIn = 0.847;
  const bootEnd = 10.2;
  type Frame = { p: V3; t: V3; n: V3 };
  const start: Frame = { p: p0, t: t0, n: n0 };
  const bend: Frame = { p: add(p0, t0, bendAt), t: t0, n: n0 };
  const arc = (s: number): Frame => {
    const a = k * s;
    const c = Math.cos(a);
    const sn = Math.sin(a);
    return {
      p: add(add(bend.p, bend.t, sn / k), bend.n, (1 - c) / k),
      t: unit(add([bend.t[0] * c, bend.t[1] * c, bend.t[2] * c], bend.n, sn)),
      n: unit(add([bend.n[0] * c, bend.n[1] * c, bend.n[2] * c], bend.t, -sn)),
    };
  };
  const seam = arc(body - bendAt);
  /** The centre line's frame at s: straight from the nose to the bend, the bend, then straight down the boot. */
  const at = (s: number): Frame => {
    if (s <= bendAt) return { p: add(p0, t0, s), t: t0, n: n0 };
    if (s <= body) return arc(s - bendAt);
    return { p: add(seam.p, seam.t, s - body), t: seam.t, n: seam.n };
  };
  return { p0, t: t0, n: n0, b, k, bendAt, start, bend, seam, body, shoulder, boot, end: body + shoulder + boot, r0, r1, shoulderIn, bootEnd, at };
})();

/**
 * The cable out of the boot: it starts a little inside it (so the two join without a seam) and
 * runs on in the boot's direction, nearly straight.
 */
const handleCable = (() => {
  const q = HANDLE.at(HANDLE.end - 8);
  let p = q.p;
  let t = q.t;
  const out: V3[] = [p];
  // (it sags toward straight down by 0.07 % a millimetre: nearly straight, as the cover render shows
  // it for the 18 cm below the boot, 5 px rms)
  for (let i = 1; p[1] > -640; i++) {
    t = unit([t[0] * (1 - 0.0007), t[1] * (1 - 0.0007) - 0.0007, t[2] * (1 - 0.0007)]);
    p = [p[0] + t[0], p[1] + t[1], p[2] + t[2]];
    if (i % 25 === 0) out.push(p);
  }
  out.push(p);
  return out;
})();

/**
 * Cable runs, as smooth paths. With the handle docked, the cable drops
 * from its exit under the unit and hangs from the handle's tail, as in
 * Tesla's product renders; plugged in, it runs from the exit down to the car.
 */
export const CABLE_DOCKED: V3[][] = [
  smoothPath([CABLE_EXIT, [0, -260, 110], [-2, -420, 108], [-6, -640, 104]]),
  smoothPath(handleCable),
];

export const CABLE_PLUGGED: V3[][] = [
  smoothPath([CABLE_EXIT, [0, -220, 112], [6, -330, 130], [30, -470, 190], [80, -620, 300], [150, -760, 470]]),
];

// ---- cameras -------------------------------------------------------------------------------------

/** Stage viewBox of the card. */
export const VB: [number, number] = [440, 360];

/**
 * The card's camera: straight at the face, at the unit's height, as in Tesla's
 * product renders, a little to the right of the stage to leave the left for
 * the readout. From here the handle curves down from behind the faceplate's
 * right edge.
 */
export const STAGE_CAM: Camera = makeCamera({ target: [55, -75, 75], azimuth: 0, elevation: 2, distance: 2200, scale: 0.62, at: [300, 170] });

/**
 * Reference images for scripts/trace.mjs and the cameras that reproduce them.
 * Silhouettes (the model without its cable, against the render's):
 *  - front: the manual's straight-on render, 600 × 1102 px, orthographic
 *    (2.98 px/mm across, 2.95 down; one scale here): 98.9 % the same pixels,
 *    handle out of the dock as in the render.
 *  - cover: the manual's cover render, 1872 × 1500 px, three-quarter from the
 *    front right with the handle docked. The camera was fitted to the five
 *    letters of the wordmark and the ends of the light bar's slot (0.6 px rms);
 *    through it the unit and handle cover 95.0 % the same pixels.
 */
export const WC_REFS: Record<string, { w: number; h: number; cam: Camera }> = {
  front: { w: 600, h: 1102, cam: makeCamera({ target: [0, 0, 0], azimuth: 0, elevation: 0, distance: Infinity, scale: 2.966, at: [316, 548.5] }) },
  cover: { w: 1872, h: 1500, cam: makeCamera({ target: [0, -20, 75], azimuth: 35.01, elevation: -1.32, roll: 0.1, distance: 790, scale: 1.908, at: [913.2, 423.4] }) },
};
