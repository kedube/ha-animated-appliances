import { makeCamera, smoothPath, type Camera, type V3 } from '../../shared/space';

/**
 * The Rachio 3 smart sprinkler controller as a 3D model in millimetres: x to
 * the right (as you face it), y up, z out of the wall toward you. The origin
 * is on the wall, behind the middle of the controller.
 *
 * Every number here is used twice: by the shader that ray-marches the scene
 * (gl.ts) and by the overlay drawn over it (the light bar, the zone numbers,
 * the icons round the button and the logo on it), which uses project() to
 * land on the same pixels.
 *
 * Sources: Rachio's dimensions (9.1 × 5.5 × 1.4 in: 231 × 140 × 35.6 mm) and
 * its product pictures, measured in pixels: the 8-zone model's front, square
 * on (3.93 px a millimetre), the 16-zone model's front (with a phone over its
 * right end, 7.02 px a millimetre), the 16-zone model from the front left and
 * above, which shows the back's colour and how deep each part is, and a photo
 * of one being wired with its faceplate off. See RACHIO_REFS for how close the
 * model comes to them.
 *
 * The depth is the picture from the front left's, not the 1.4 in Rachio
 * gives: that picture is the only one that shows the sides, and with the
 * camera, the depth, the seam's and the front edge's all fitted to it (the
 * outline at the top, left, right and bottom, the seam's line along the top
 * and the left, the line where the sides meet the front, and the bar's ends,
 * the button and zones 1 and 16: 77 points), 27.7 mm fits it to 2.4 px rms;
 * held at 35.6 mm the best is 4.6 px, the front's features off by up to 22 px
 * (5 mm). If the controller is 1.4 in deep, the rest is out of sight behind.
 */
export type { V3 };

export const R3 = {
  /** Width, height and depth (to the faceplate's front). */
  w: 231,
  h: 140,
  d: 27.7,
  /**
   * The corners, seen from the front: squarer than round arcs, a superellipse
   * of this exponent and radius (fitted to the square-on picture's top
   * corners: 0.32 mm rms, where the best round arc is off by 0.59 mm).
   */
  r: 27,
  squircle: 2.4,
  /**
   * From the back: the housing (navy, from the wall to here, its back edge
   * rounded to `backEdge`), then a dark seam set in by `inset` (as far as
   * `seam`), then the white faceplate, its front edge rounded to `edge` (all
   * fitted to the picture from the front left: the seam's middle 16.0 mm out,
   * the front edge all but sharp).
   */
  housing: 14.8,
  backEdge: 1.5,
  seam: 17.2,
  inset: 1.1,
  edge: 1.2,
  /**
   * The button: its middle (x, y), its radius out to the dark gap round it
   * (that wide), a flat rim this wide and inside it a shallow dish this deep,
   * the logo raised on it.
   */
  button: { x: -51.7, y: 35.4, r: 20.1, gap: 0.7, rim: 2.3, dish: 1.5 },
  /**
   * The light bar: a slot across the front under the faceplate's upper half,
   * its middle at y, from -half to +half, this tall and deep. Past its ends
   * the faceplate's two halves meet in a hairline crease out to the sides,
   * the lower half set back by `step`.
   */
  bar: { y: -1.3, half: 99.6, h: 3.1, depth: 2.6, step: 0.5 },
  /**
   * The icons round the button (stop above, previous and next to the sides,
   * start or pause below): how far from its middle, and their size.
   */
  icons: { top: 24.6, side: 24.8, bottom: 24.2, size: 2.8 },
  /**
   * The zone numbers under the bar: their middle (y) and height, and where
   * zone 1 sits and the pitch, on the 8-zone faceplate (centred under the
   * bar) and on the 16-zone one (over its terminals).
   */
  numbers: { y: -6.45, h: 2.9, z8: { x0: -26.9, pitch: 7.68 }, z16: { x0: -73.7, pitch: 7.51 } },
} as const;

/** The faceplate's front (z), and the lower half's, set back from it. */
export const FRONT_Z = R3.d;

/**
 * The cables: the zone wires' cable (a grey jacket) and the power adapter's
 * thin black cord, both out through the opening in the middle of the bottom
 * and down the wall, out of sight below.
 */
const BOTTOM = -R3.h / 2;
export const CABLE = {
  zone: {
    r: 3.6,
    pts: smoothPath([
      [-4, BOTTOM + 14, 9],
      [-4, BOTTOM - 4, 6.5],
      [-3, BOTTOM - 60, 4.2],
      [-1, BOTTOM - 180, 3.8],
      [0, BOTTOM - 420, 3.8],
    ]),
  },
  power: {
    r: 1.7,
    pts: smoothPath([
      [6, BOTTOM + 14, 13],
      [7, BOTTOM - 3, 11],
      [14, BOTTOM - 40, 10],
      [32, BOTTOM - 120, 14],
      [44, BOTTOM - 260, 20],
      [48, BOTTOM - 420, 22],
    ]),
  },
};

/** Where zone n's number sits on the front (x), for a faceplate of 8 or 16 zones. */
export function zoneX(n: number, zones: 8 | 16): number {
  const z = zones === 16 ? R3.numbers.z16 : R3.numbers.z8;
  return z.x0 + (n - 1) * z.pitch;
}

// ---- cameras -------------------------------------------------------------------------------------

/** Stage viewBox of the card. */
export const VB: [number, number] = [400, 300];

/**
 * The card's camera: from the front left and a little above, as you'd come up
 * to it in the garage, the controller to the right of the stage to leave the
 * left for what's watering. From here the front shows with its button and
 * light bar, and the left side with the navy housing, the seam and the
 * faceplate's white edge.
 */
export const STAGE_CAM: Camera = makeCamera({ target: [0, -8, 18], azimuth: -26, elevation: 12, distance: 1400, scale: 0.93, at: [284, 142] });

/** The garage: the wall the controller hangs on (z) and the floor (y), well below. */
export const WALL_Z = 0;
export const FLOOR_Y = -1350;

/**
 * Rachio's pictures of the controller and the cameras that reproduce them, for
 * scripts/trace.mjs, with how well the model's outline matches the
 * controller's in each (the pixels both cover, as a share of those either
 * covers, compared at half size) and how far its features land from the
 * picture's:
 *
 *  - front: the 8-zone model square on (1000 × 1000): 99.89 %, over the top
 *    700 rows (below them its bottom edge fades into the white backdrop and
 *    its shadow). The button 0.3 px off, the bar's ends 1.6 px (0.4 mm), the
 *    numbers 1 and 8 2.5 and 1.0 px (their ink's middle; 0.63 mm at most).
 *  - quarter: the 16-zone model from the front left and above (1000 × 1000):
 *    99.52 %. The bar's right end 1.4 px off, the number 1 3.0 px, the bar's
 *    left end 5.0 px (1.0 mm), the button 7.7 px and the number 16 9.4 px (1.5
 *    and 1.9 mm); the outline a little past the picture's round the corners.
 */
export const RACHIO_REFS: Record<string, { w: number; h: number; cam: Camera }> = {
  front: {
    w: 1000,
    h: 1000,
    cam: makeCamera({ target: [0, 0, FRONT_Z], azimuth: 0.167, elevation: 0.219, roll: -0.256, distance: 7138, scale: 3.927, at: [500.33, 485.11] }),
  },
  quarter: {
    w: 1000,
    h: 1000,
    cam: makeCamera({ target: [0, 0, 18], azimuth: -41.389, elevation: 22.614, roll: -9.256, distance: 1366, scale: 4.948, at: [544.63, 486.79] }),
  },
};
