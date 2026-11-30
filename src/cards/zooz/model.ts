/**
 * The Titan, its ball valve and the copper line as one 3D model, in
 * millimetres: x to the right along the pipe, y up, z toward the front (the
 * knob side, where the handle points when the valve is closed). The origin is
 * on the pipe axis under the valve stem.
 *
 * Every number here is used twice: by the shader that ray-marches the scene
 * (gl.ts) and by the overlays drawn over it (LED glow, drips, puddle), which
 * use project() to land on the same pixels.
 *
 * Sources (all Zooz material; see render.ts for how each was used):
 *  - straight-on LR product shot on black (front elevation, 3.43 px/mm);
 *  - the underside product shot (plan of the housing and clamps, 4.26 px/mm);
 *  - the back product shot (cable exit);
 *  - the LR and 2021 three-quarter product shots (fitted cameras, below);
 *  - frames of Zooz's install video and Zooz's support photos of a mounted
 *    unit (pipe, valve, lever and how the lever clears the right leg).
 */

import { makeCamera, type Camera, type V3 } from '../../shared/space';

export type { V3 };

/** ¾″ type L copper: 22.22 mm outside diameter. */
export const PIPE_R = 11.11;

/** Floor and wall around the line. */
export const FLOOR_Y = -80;
export const WALL_Z = -62;

/**
 * The ball valve: a ¾″ two-piece sweat valve like the one on Zooz's install
 * video and outdoor photo, about 80 mm end to end, the cast body about 35 mm
 * across, the hex end piece on the right, sweat cups both ends, the stem neck,
 * hex packing nut and a drain cap on the front.
 */
export const VALVE = {
  barrelR: 17.5,
  barrelX: [-20, 14] as const,
  cupR: 14,
  cupEnd: 40,
  ringX: [14, 21] as const,
  ringApothem: 16.6,
  taperX: [-24, -20] as const,
  bossR: 9.5,
  bossTop: 23,
  nutApothem: 9.2,
  nutTop: 27,
  drain: { x: -10, y: -5, r: 6, z: 23 },
};

/**
 * Lever in its own frame (u along the handle, w across it, y up),
 * zinc-plated steel with a dipped grip. The flat end sits on the packing nut
 * inside the Titan's fork; the grip is 1¼″ above the pipe, as Zooz requires.
 */
export const LEVER = {
  flat: { u0: -8, u1: 27, w: 7.2, y0: 27.3, y1: 29.7 },
  riser: { a: [26.5, 28.6] as const, b: [39, 43.6] as const, w: 6.2, t: 1.25 },
  grip: { u0: 38, u1: 101, w: 9, y: 44, t: 2.8 },
};

/**
 * The fork as installed: the drive sleeve is sprung, so on a valve the fork
 * rides on the handle about 7 mm higher than it hangs in the product shots
 * (Zooz's outdoor photo and install video put its prongs ~20 mm above the
 * pipe axis).
 */
export const FORK_LIFT = 7;

/** Status LED under the touch button on the top, at the right end toward the back. */
export const BUTTON = { x: 43, z: -4, r: 8 };
/**
 * The housing: a superellipse in plan (half-length a, half-depth b, exponent
 * n, centred zc in front of the stem), a gently crowned top falling domeX mm
 * toward the ends (at ±60) and domeZ toward the front and back, the seam, and
 * the underside of the bridge.
 */
export const HOUSING = { zc: 0.5, a: 70.3, b: 29.5, n: 3.0, crown: 105.5, domeX: 3.0, domeZ: 1.2, bottom: 66, seam: 81 };
/** Height of the housing's top at a plan point. */
export function topAt(x: number, z: number): number {
  const u = x / 60;
  const v = (z - HOUSING.zc) / 29;
  return HOUSING.crown - HOUSING.domeX * u * u - HOUSING.domeZ * v * v;
}

/**
 * The leak: water weeps from the valve's downstream sweat joint and drips to
 * the floor. The supply comes in from the right, so the left cup is
 * downstream: closing the valve stops it. It also faces the camera.
 */
export const DRIP_AT: V3 = [-36.4, -PIPE_R - 0.9, 0];
/**
 * Wired leak probe lying flat on the floor under the valve, face up: a flat
 * white tab w across, h long to the peak of its low roof and d thick, with a
 * mounting ear at each shoulder, the lead leaving through a strain relief at
 * the peak, a foot at each corner of the other end and two metal pins between
 * the feet (Zooz's accessories shot, and a photo of the probe on its edge).
 * Its peak points heading degrees round from +x toward +z: to the left, the
 * way its lead runs off across the floor.
 */
export const PROBE = { x: 4, z: 18, w: 26, h: 31, d: 8, heading: 188 };
/** Distance along the probe from its feet to its middle, which sits at (x, z). */
const PROBE_MID = 16;
/** Directions in the floor of the probe's peak (along) and of its local x (across), as (x, z). */
export const PROBE_AXES = (() => {
  const a = (PROBE.heading * Math.PI) / 180;
  const along: [number, number] = [Math.cos(a), Math.sin(a)];
  return { along, across: [-along[1], along[0]] as [number, number], mid: PROBE_MID };
})();
/**
 * World point of a point in the probe's own frame: u across its face, v along
 * it from the feet toward the peak, w out of its face (up, the tab lying flat).
 */
export function probePoint(u: number, v: number, w: number): V3 {
  const { along, across } = PROBE_AXES;
  const s = v - PROBE_MID;
  return [PROBE.x + across[0] * u + along[0] * s, FLOOR_Y + PROBE.d / 2 + w, PROBE.z + across[1] * u + along[1] * s];
}
/** Where the water collects on the floor (x, z). */
export const PUDDLE_C: [number, number] = [-8, 12];

// ---- cameras -------------------------------------------------------------------------------------

export { makeCamera, project, scaleAt, type Camera } from '../../shared/space';

/** Stage viewBox of the card. */
export const VB: [number, number] = [400, 360];

/**
 * The card's camera: a three-quarter view from the front right and a little
 * above, close enough for a natural amount of perspective. From here the
 * closed handle points to the left, toward the viewer, and swings round to
 * the right along the pipe as the valve opens.
 */
export const STAGE_CAM = makeCamera({ target: [0, 12, 0], azimuth: 32, elevation: 24, distance: 700, scale: 1.28, at: [252, 210] });

/**
 * Reference images for scripts/trace.mjs and the cameras that reproduce them.
 * The straight-on and three-quarter shots' cameras were fitted by maximising
 * how much of the model's silhouette overlaps the product's; the video frame
 * was lined up by eye. The underside shot is a close-up whose perspective is
 * unknown: its camera is only approximate, and that photo puts the housing
 * and knobs a few millimetres further forward than the other three views do.
 */
export const ZOOZ_REFS: Record<string, { w: number; h: number; cam: Camera }> = {
  // Zooz's straight-on LR product shot on black (1067 px).
  lr: { w: 1067, h: 1067, cam: makeCamera({ target: [0, 0, 0], azimuth: 0.8, elevation: 1.7, distance: 1500, scale: 3.38, at: [541.5, 425.9], roll: -0.4 }) },
  // Frame 175.0 s of Zooz's install video (valve closed): a level view from about 12° up.
  video: { w: 1280, h: 720, cam: makeCamera({ target: [0, 0, 0], azimuth: 0, elevation: 12, distance: 900, scale: 3.71, at: [655, 518] }) },
  // Zooz's LR three-quarter product shot (1000 px).
  semi: { w: 1000, h: 1000, cam: makeCamera({ target: [0, 40, 0], azimuth: 31.7, elevation: 24.2, distance: 1500, scale: 5.73, at: [517.5, 473.9], roll: -3.4 }) },
  // The underside product shot (667 px): straight up from below, front at the bottom.
  bottom: { w: 667, h: 667, cam: makeCamera({ target: [0, 0, 0], azimuth: 180, elevation: -90, distance: Infinity, scale: 4.26, at: [334, 300] }) },
  // Straight down from above (no reference; for checking the top).
  top: { w: 1000, h: 640, cam: makeCamera({ target: [0, 0, 0], azimuth: 0, elevation: 90, distance: Infinity, scale: 6, at: [500, 330] }) },
};
