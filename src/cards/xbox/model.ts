import { makeCamera, type Camera, type V3 } from '../../shared/space';

/**
 * The Xbox Series X as a 3D model in millimetres: x to the right (as you face
 * its front), y up, z toward you. The origin is on the tabletop under the
 * middle of the console.
 *
 * Every number here is used twice: by the shader that ray-marches the scene
 * (gl.ts) and by the overlay drawn over it (the power button's light, the
 * front's details and the wordmark), which uses project() to land on the same
 * pixels.
 *
 * Sources: Microsoft's dimensions (151 × 151 × 301 mm), its CAD drawing of the
 * console (an exact orthographic view, 30° round and 30° down, measured in its
 * own units), and its product renders and photos, measured in pixels: the
 * studio view from the front left, the top, the top's vent from above at an
 * angle, and the underside. See XBOX_REFS for how close the model comes to them.
 */
export type { V3 };

export const XSX = {
  /** Half the width and depth. */
  half: 151 / 2,
  /** Height to the top's rim, the foot included. */
  h: 301,
  /** The body's vertical edges' and its top and bottom edges' radius. */
  edgeR: 1,
  /**
   * The foot: a disc under the middle that holds the body this high (radius,
   * height, its edge's radius). Fitted to where its rim shows under the front's
   * bottom edge in the CAD drawing: from 29 mm left of the middle to 21 mm right,
   * 3 mm below the edge at most (both within 0.6 mm).
   */
  foot: { r: 72.8, h: 4.8, edge: 0.8 },
  /**
   * The top: 12 × 12 round holes (how many each way, their pitch and radius) in
   * a shallow dish, deepest in the middle (depth there, and the radius its
   * profile (1 − (ρ/R)²)² reaches zero at, ρ the distance from the middle
   * measured on a squarish superellipse of this exponent), with a flat rim. Under
   * the holes the vent's walls run down this far to the fan; the middle ones'
   * are green, out to `green` mm from the middle, fading by `greenFade`.
   */
  vent: { n: 12, pitch: 12.15, r: 5.55, dish: 7, dishR: 100, p: 2.5, wall: 14, wallTop: 3.4, green: 20, greenFade: 58 },
  /** On the front (x, y: from the middle, and from the table). The power button, with the Xbox logo, lit while the console's on. */
  power: { x: -58.3, y: 279.8, r: 11.9 / 2 },
  /** The disc drive's eject button and its slot, which runs from under it down to the bottom (the opening, and the bevel round it). */
  eject: { x: -58.7, y: 159.4, r: 3 },
  slot: { x: -58.5, top: 148.6, bottom: 5.1, w: 2.4, bevel: 6.4 },
  /** The controller pairing button, with its mark over it, and the USB port under it (an upright opening). */
  pair: { x: 63.1, y: 39, r: 6.1 / 2 },
  usb: { x: 62.3, y: 22, w: 4.6, h: 12.2 },
  /** The XBOX wordmark on the left side, reading up from its sphere, near the back: its middle (z), where it starts and ends (y), and its letters' height. */
  mark: { z: -60, y0: 18, y1: 43, h: 4.2 },
} as const;

/** The heights of the body's bottom (on the foot) and of the top's rim. */
export const BODY_Y0 = XSX.foot.h;
export const BODY_Y1 = XSX.h;

/** How far the top's dish dips under its rim above (x, z). */
export function dishDepth(x: number, z: number): number {
  const V = XSX.vent;
  const ax = Math.abs(x);
  const az = Math.abs(z);
  const rho = Math.pow(Math.pow(ax, V.p) + Math.pow(az, V.p), 1 / V.p);
  const u = Math.min(1, rho / V.dishR);
  const d = V.dish * (1 - u * u) * (1 - u * u);
  // the rim: the dish rises to it over the last 3 mm
  const m = Math.max(ax, az);
  const t = Math.max(0, Math.min(1, (XSX.half - m) / 3.1));
  return d * t * t * (3 - 2 * t);
}

// ---- cameras -------------------------------------------------------------------------------------

/** Stage viewBox of the card. */
export const VB: [number, number] = [400, 300];

/**
 * The card's camera: from the front left and above, the console to the right
 * of the stage to leave the left for what's playing. From here the front shows
 * with its power button, the left side with its wordmark, and the top's vent,
 * from high enough (27°) to see down to the green in the middle holes, which
 * a lower camera misses (Microsoft's studio shot, from 13°, shows none).
 */
export const STAGE_CAM: Camera = makeCamera({ target: [0, 150, 0], azimuth: -34, elevation: 27, distance: 2100, scale: 0.63, at: [288, 152] });

/** The tabletop's front edge (z) and the wall behind (z). */
export const TABLE_FRONT = 175;
export const WALL_Z = -260;

/**
 * Microsoft's pictures of the console and the cameras that reproduce them, for
 * scripts/trace.mjs, with how well the model's outline matches the console's
 * in each (the pixels both cover, as a share of those either covers):
 *
 *  - studio: the studio photo from the front left (1920 × 1080), exactly 45°
 *    round and 13° above. Its controller stands in front of the console's
 *    bottom, so only the top 620 rows are compared: 99.99 % at half size,
 *    with the logo, the eject button and the front's corner within 4 px
 *    (2 mm) of the photo's. (The outline alone also
 *    fits a camera 32° round, at 98.67 %, with them 45 px off.)
 *  - top3q: the render of the top from above at an angle (its left half,
 *    960 × 1080), which shows the vent's holes: 99.70 %, the logo and the
 *    front's corner within 1.6 mm.
 *  - cad: the dimensions drawing on xbox.com (an SVG of lines from CAD), drawn
 *    here at twice its size. Its view is exactly orthographic, 30° round from
 *    the front and 30° down, 2.2725 units a millimetre, the top's front left
 *    corner at (262.0, 257.5); the model's details were measured on it. The
 *    outline matches 98.71 %, less than it is, as the drawing's lines have
 *    width.
 */
export const XBOX_REFS: Record<string, { w: number; h: number; cam: Camera }> = {
  studio: {
    w: 1920,
    h: 1080,
    cam: makeCamera({ target: [0, 150, 0], azimuth: -45, elevation: 13.15, roll: 0, distance: 5892, scale: 1.9495, at: [960.03, 551.52] }),
  },
  top3q: {
    w: 960,
    h: 1080,
    cam: makeCamera({ target: [0, 150, 0], azimuth: -44.49, elevation: 33.46, roll: -0.26, distance: 4667, scale: 3.4908, at: [573.75, 989.08] }),
  },
  cad: {
    w: 1332,
    h: 1692,
    cam: makeCamera({ target: [-XSX.half, XSX.h, XSX.half], azimuth: -30, elevation: 30, distance: Infinity, scale: 2.2725 * 2, at: [262.0 * 2, 257.5 * 2] }),
  },
};
