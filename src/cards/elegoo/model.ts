import { makeCamera, project, type Camera, type V3 } from '../../shared/space';

/**
 * The ELEGOO Saturn 4 Ultra 16K resin printer, in millimetres.
 *
 * Axes: x to the right as you face the printer, y up from the floor, z
 * toward you; the origin is on the floor under the middle of the printer.
 *
 * Sources:
 *  - ELEGOO's specifications: 327.4 × 329.2 × 548 mm, a 211.68 × 118.37 ×
 *    220 mm build volume (a 10" 16K mono LCD, 15120 × 6230 px), the heated
 *    vat (30 °C) and tilting release, the AI camera.
 *  - ELEGOO's straight-on product picture (1024 × 1024 px, the store's
 *    first image), measured at 1.81 px/mm on the front: the outline, the
 *    base's panels, the black spine and the chevron of facets under them,
 *    the screen and the logo, the smoked cover's visor and its printing,
 *    and what shows through it (the Z axis, the platform, the vat and its
 *    knobs, the camera); see S4U_REFS.
 *  - ELEGOO's three-quarter pictures, from either side: the front's right
 *    part (the screen's) is square to the sides, its left part (the logo's)
 *    turns back toward the left, the same on the base and the cover (seen
 *    from the right it is foreshortened more than the rest, from the left
 *    less); between them the spine, a recessed black channel with a bevel
 *    and a step on its left. The base's bottom is cut back in a chevron of
 *    facets; the cover's front top is cut off by a visor that leans back
 *    from a V across the front; the vat, the platform and its four posts.
 */
export const BODY = {
  /** Half width and half depth, height. */
  hw: 163.7,
  hd: 164.6,
  h: 548,
  /** The rubber feet's height (the base's skirt reaches a little lower, between them: see BASE.y0). */
  foot: 11.5,
};

/** The front face's z (its right part, square to the sides). */
export const FRONT = BODY.hd;

/** The front's left part turns back from x (where the bevel starts) toward the left, by this angle (degrees). */
export const LEFT = { x: -56.6, angle: 20 };
/** How far behind FRONT the left part is at x (0 right of LEFT.x). */
export const leftSetback = (x: number) => Math.max(0, LEFT.x - x) * Math.tan((LEFT.angle * Math.PI) / 180);

/**
 * The base: from y0 (its black skirt's foot, a little lower than the feet's
 * tops) up to y1, where the cover sits; its front top edge is bevelled `lip`
 * mm, a dark seam under it.
 */
export const BASE = { y0: 5, y1: 182, lip: 7.5, seam: 174 };
/**
 * The base's sides step in near the floor: from this height (about where
 * the chevron's top edge meets the corners) they lean in by `tilt` degrees,
 * as the front picture's silhouette does at both bottom corners.
 */
export const SIDE_FOOT = { y: 25, tilt: 22 };

/** The feet (x, z of their centres; radius): the front ones nearly flush with the front, as on the front picture. */
export const FEET = { x: 120, z: 150, r: 12 };

/**
 * The black spine up the front of the base and the cover (x0–x1, recessed
 * `depth`), the bevel that leads into it from the left (from `bevel` to
 * `step`, `stepDepth` deep at its end) and the flat step between them.
 */
export const SPINE = { x0: -29.6, x1: -7.5, depth: 9, bevel: -56.6, step: -38.4, stepDepth: 7 };

/** A line across the base's front, as two points (x, y) seen straight on. */
export type Line2 = [[number, number], [number, number]];

/**
 * The chevron under the base's panels, as measured on the front picture: the
 * left panel ends on L1, a band slopes back under it to L2 and a black skirt
 * below, down to the base's bottom; right of the spine the panel ends on R1,
 * a shallow wedge to R2, the band to R3, the skirt below. The spine's channel
 * ends on a slant (GROOVE_FOOT) from the band's corner up to the right panel's.
 * (Each facet leans back more than the one above it. The skirt's foot shows
 * on the front picture about as low as the feet's tops: see BASE.y0.)
 */
export const CHEVRON = {
  L1: [[-163.7, 24.4], [-29.6, 64.8]] as Line2,
  L2: [[-163.7, 11.0], [-29.6, 49.2]] as Line2,
  R1: [[-7.5, 86.4], [163.7, 25.3]] as Line2,
  R2: [[-29.6, 62.6], [163.7, 22.0]] as Line2,
  R3: [[-29.6, 48.5], [163.7, 9.8]] as Line2,
  /** How far the wedge and the band lean back from upright (degrees). */
  tilt: { wedge: 18, band: 45 },
  /**
   * The skirt runs from the band's lower edge down to the base's bottom edge,
   * which is straight across the whole width this far behind the front (mm):
   * on the front picture it is level at 991 px from one side to the other,
   * under the left part too.
   */
  footSetback: 63,
};
export const GROOVE_FOOT: Line2 = [[-29.6, 63.0], [-7.5, 86.4]];

/** The touchscreen: a black glass panel on the right panel, its foot cut along R1; the display in it. */
export const SCREEN = { x0: 79, x1: 148, y1: 169.6, foot: [[79, 64], [148, 39.2]] as Line2, r: 5, proud: 1.2, display: { x0: 84.5, x1: 143.5, y0: 67, y1: 163.5 } };

/** The ELEGOO mark on the left panel: its frame, and the slogan beside it. */
export const LOGO = { x0: -151.1, x1: -117.1, y0: 42, y1: 167.7 };

// ---- the cover ------------------------------------------------------------------------------------------

/**
 * The smoked cover, from the base up, the same plan as the base: walls
 * `wall` thick, its top's side edges chamfered `chamfer`, its front top cut
 * off by the visor (it leans back from a V across the front, its apex on the
 * spine's step), the pivots it lifts on, one on each side.
 */
export const COVER = {
  y0: BASE.y1,
  wall: 3,
  chamfer: 13,
  /**
   * The visor's V on the front picture (x, y): its top left and right
   * corners, and its apex on the spine's step; how far the visor leans back
   * from the front's faces along it (degrees from upright).
   */
  visor: { left: [-143.1, 543] as [number, number], right: [145.6, 542] as [number, number], apex: [-33, 495] as [number, number], tilt: 45 },
  grip: { y: 409, z: 60, r: 17, out: 3.5 },
};

// ---- inside --------------------------------------------------------------------------------------------

/** The release film the print stands on (the vat's floor) and the LCD under it. */
export const FILM_Y = 189.5;

/** The resin vat: outer half sizes, centre z, its floor and rim, wall thickness; resin depth in it. */
export const VAT = { hw: 141, hd: 86, z: 8, y0: 186.5, y1: 233, wall: 4, flange: 5, resin: 26, r: 10 };
/** The knurled knobs that clamp the vat: centre x (±), radius, from y0 to y1, on posts down to the flange. */
export const KNOB = { x: 145.7, r: 11.5, y0: 239.5, y1: 250.5, post: 3.6 };

/** The build plate: half sizes, thickness, centre z (over the LCD). */
export const PLATE = { hw: 114, hd: 64, t: 6.6, z: 8 };
/**
 * The platform's head over the plate: posts (x, z; radius), the gap from the
 * plate's top to the cap and the cap's size (measured on the front picture:
 * the posts' centres at 300, 369, 563 and 632 px, the cap 262–677 px wide).
 */
export const HEAD = {
  posts: [[-96, 28], [-57, -28], [57, -28], [96, 28]] as Array<[number, number]>,
  postR: 3.4,
  gap: 28,
  cap: { hwTop: 120, hwBottom: 116, h: 23, hd: 30 },
  /** The arm from the cap back to the carriage on the Z axis. */
  arm: { hw: 20, h: 16 },
};
/** The build height (mm the plate rises above the film). */
export const BUILD_H = 220;
/** The plate's lift between layers (mm), and where it rests when nothing prints (above the film). */
export const LIFT = 5;
export const PLATE_HOME = 152;

/** The plate's underside, for a height above the film. */
export const plateY = (h: number) => FILM_Y + h;

/**
 * The Z axis at the back: a black tower (half width), two rails on it and the
 * lead screw between them, up to `top`; the rails' bolts (the top one's
 * height, the step between them); the carriage the arm hangs from. Measured
 * on the front picture: the rails 407–429 and 509–531 px, the screw
 * 461–473 px, their tops at 81 px.
 */
export const ZAXIS = {
  z: -138,
  rails: [-31, 31],
  railHw: 6.7,
  screw: { x: -1.5, r: 4.2 },
  top: 535,
  towerHw: 38,
  bolts: { y: 503.7, step: 61 },
  carriage: { hw: 40, h: 62, y: 30 },
};

/** The panel on the back wall at the left: the ring pressed into it (centre, radius) and its four screws (x ± dx, at two heights). */
export const BACKPANEL = { x0: -152, x1: -56.6, y0: 228, y1: 330, z: -150, ring: { x: -110, y: 280.5, r: 33.5 }, screws: { x: -110, dx: 33.4, y: [242.2, 309.3] } };

/** The AI camera, low at the front right, looking in: its body, the lens, the box above it with its window. */
export const CAMERA = {
  /** Its dark housing, and the satin plate on the housing's front (the lens sits left of the plate's middle). */
  body: { x0: 103, x1: 132, y0: 233, y1: 272, z0: 118, z1: 150 },
  face: { x0: 106.5, x1: 124, y0: 236.5, y1: 269.5 },
  /** The lens: a dark barrel (r) standing out of the plate, two bright rings in it (radii), the glass inside them. */
  lens: { x: 113.5, y: 252.5, r: 9.4, rings: [6.5, 5.1], glass: 4.6 },
  box: { x0: 118.8, x1: 140.9, y0: 272.6, y1: 311, z0: 124, z1: 150 },
  window: { x0: 127.5, x1: 134.5, y0: 283.3, y1: 301 },
};

/**
 * The cover's latches, inside its side walls near the front (one each
 * side, mirrored): a black block `w` wide against the wall, a slot down its
 * middle; on the front picture at 178–200 px and 742–765 px, 228–305 px.
 */
export const LATCH = { w: 12, y0: 388, y1: 432, z0: 122, z1: 150, slot: { hw: 2.6, y0: 393, y1: 427 } };

/**
 * The cover's back wall, seen through it: a moulding with vertical grooves
 * at these distances either side of the middle (mm; on the front picture,
 * thin dark lines at 238, 279, 309, 353 px and 586, 629, 657, 699 px).
 */
export const BACK_GROOVES = [71, 98, 115, 141];

// ---- the card's stage -----------------------------------------------------------------------------------

/** Stage (viewBox) size: the printer on the right, room on the left for the readout. */
export const VB: [number, number] = [600, 460];

/** The camera's distance (mm): far enough that the front reads as a product drawing. */
const DIST = 3200;
/** The eye's height: a little above the vat, so the resin's surface shows. */
const EYE_Y = 330;

/** The card's camera: straight in front, level, fitted into the stage's right. */
function fitCam(): Camera {
  const pts: V3[] = [];
  for (const x of [-BODY.hw - COVER.grip.out, BODY.hw + COVER.grip.out]) for (const y of [0, BODY.h]) for (const z of [-BODY.hd, BODY.hd]) pts.push([x, y, z]);
  const unit = makeCamera({ target: [0, EYE_Y, 0], azimuth: 0, elevation: 0, distance: DIST, scale: 1, at: [0, 0] });
  let u0 = Infinity;
  let u1 = -Infinity;
  let v0 = Infinity;
  let v1 = -Infinity;
  for (const p of pts) {
    const [u, v] = project(unit, p);
    u0 = Math.min(u0, u);
    u1 = Math.max(u1, u);
    v0 = Math.min(v0, v);
    v1 = Math.max(v1, v);
  }
  const right = VB[0] - 34;
  const bottom = VB[1] - 12;
  const top = 12;
  const s = Math.min((bottom - top) / (v1 - v0), (right - VB[0] * 0.44) / (u1 - u0));
  return makeCamera({ target: [0, EYE_Y, 0], azimuth: 0, elevation: 0, distance: DIST, scale: s, at: [right - s * u1, bottom - s * v1] });
}

let CAM: Camera | undefined;
/** The stage camera. */
export function stageCam(): Camera {
  return (CAM ??= fitCam());
}

/** Stage position of a model point. */
export const stageAt = (cam: Camera, p: V3): [number, number] => {
  const s = project(cam, p);
  return [s[0], s[1]];
};

/** An affine frame on stage for a face: the stage position of its origin and of a step of 1 mm along two directions. */
export interface Frame2 {
  o: [number, number];
  u: [number, number];
  v: [number, number];
}

export function faceFrame(cam: Camera, origin: V3, du: V3, dv: V3): Frame2 {
  const o = stageAt(cam, origin);
  const a = stageAt(cam, [origin[0] + du[0], origin[1] + du[1], origin[2] + du[2]]);
  const b = stageAt(cam, [origin[0] + dv[0], origin[1] + dv[1], origin[2] + dv[2]]);
  return { o, u: [a[0] - o[0], a[1] - o[1]], v: [b[0] - o[0], b[1] - o[1]] };
}

/** The front face (z = FRONT): u right, v down (mm), from the model's origin line. */
export const frontFrame = (cam: Camera, dz = 0.2) => faceFrame(cam, [0, 0, FRONT + dz], [1, 0, 0], [0, -1, 0]);

/**
 * The front's left part, turned back: u per mm of x as seen from the front
 * (so along the face it's a little longer), v down, from x = xc on the
 * model's origin line (put xc near what's drawn: the frame is the
 * perspective's tangent there).
 */
export const leftFrame = (cam: Camera, xc: number, dz = 0.3) =>
  faceFrame(cam, [xc, 0, FRONT - leftSetback(xc) + dz], [1, 0, Math.tan((LEFT.angle * Math.PI) / 180)], [0, -1, 0]);

/** The touchscreen's display: its own mm, x right and y down from its top left corner. */
export const screenFrame = (cam: Camera) => faceFrame(cam, [SCREEN.display.x0, SCREEN.display.y1, FRONT + SCREEN.proud + 0.15], [1, 0, 0], [0, -1, 0]);

/** y of a line at x (extrapolated beyond its ends). */
export const lineY = (l: Line2, x: number) => l[0][1] + ((l[1][1] - l[0][1]) * (x - l[0][0])) / (l[1][0] - l[0][0]);

// ---- reference cameras (dev: demo/trace.ts) ------------------------------------------------------

/** Cameras fitted to ELEGOO's product images, for laying the model over them (image size and camera). */
export const S4U_REFS: Record<string, { w: number; h: number; cam: Camera }> = {
  /** The store's straight-on picture (1024 × 1024 px). */
  front: {
    w: 1024,
    h: 1024,
    // 1.81 px per mm on the front face (where it was measured), the floor at px 1011
    cam: makeCamera({ target: [0, 300, FRONT], azimuth: 0, elevation: 0, distance: 3000, scale: 1.81, at: [469.5, 1011 - 300 * 1.81] }),
  },
};
