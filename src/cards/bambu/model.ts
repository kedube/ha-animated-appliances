import { makeCamera, project, type Camera, type V3 } from '../../shared/space';

/**
 * The Bambu Lab X1-Carbon, its AMS on top and a spool on the external
 * holder at its left side, in millimetres.
 *
 * Axes: x to the right as you face the printer, y up from the floor, z
 * toward you; the origin is on the floor under the middle of the printer.
 *
 * Sources:
 *  - Bambu Lab's X1 series specifications: 389 × 389 × 457 mm, a
 *    256 × 256 × 256 mm build volume, a 5" 1280 × 720 touchscreen; the AMS
 *    wiki's drawing: 368 × 283 × 224 mm, the lid's dome and how it opens.
 *  - Bambu Lab's straight-on product image of the X1-Carbon (its store's
 *    navigation picture): the front frame, the door and its glass, the
 *    screen, the handle and what shows through the glass, measured at
 *    1.39 px/mm on the front (see X1C_REFS).
 *  - Bambu Lab's renders of the X1-Carbon with the AMS on top, the wiki's
 *    photos of the AMS from the front, the toolhead (gray housing, round fan,
 *    black ducts, the micro lidar beside it), the chamber light, the build
 *    plate and the back panel.
 *  - A photo of an X1-Carbon with its spool on a holder at its left side, a
 *    camera fitted to the printer's front and top (3 px rms over 1920 px):
 *    how high and how far back the spool hangs (see EXT); and a photo of a
 *    spool holder's slotted arm for the arm's shape.
 */
export const BODY = {
  /** Half width and half depth, height, and the corner radius seen from above. */
  hw: 194.5,
  hd: 194.5,
  h: 457,
  r: 30,
  /** The rubber feet: the body stands on them, this far above the floor. */
  foot: 4,
};

/** The front face's z. */
export const FRONT = BODY.hd;

/** The door opening in the front frame (the glass door fills it). */
export const OPENING = { x0: -161, x1: 161, y0: 38, y1: 395.5, r: 5, depth: 12 };

/**
 * The glass door: tinted glass with a black ceramic border ("frit") all round,
 * hinged on the left (four black screw heads at its corners), the handle on
 * its right edge. Drawn flat (stage.ts), set back this far into the opening.
 */
export const DOOR = { inset: 3, frit: 13, hinges: [[-140, 387.6], [-115.2, 387.6], [-140, 45.3], [-115.2, 45.3]] as Array<[number, number]>, hingeR: 4.6 };

/** The door handle: a light gray pill with Bambu Lab on it, on the door's right edge and over the frame. */
export const HANDLE = { x: 148.5, y: 231.5, w: 44, h: 15, proud: 9 };

/**
 * The touchscreen on the front's top left: the unit's outline (it stands above the top), how far its bottom
 * stands off the frame, its thickness and backward tilt (degrees), corner radius and the bezel round the display.
 */
export const SCREEN = { x0: -143.6, x1: -16.4, y0: 409, y1: 481, proud: 5, thick: 12, tilt: 6, r: 7, bezel: 4.5 };

/** The filament inlet on top (a white coupler), near the front. */
export const COUPLER = { x: -0.5, z: 160, r: 16, h: 11 };

/** The Bambu Lab X1-Carbon lettering on the frame above the door. */
export const LOGO = { x0: 51, x1: 143.5, y0: 439.8, y1: 447 };

// ---- inside -----------------------------------------------------------------------------------------

/** The chamber behind the door: its walls (the opening is a little narrower than it). */
export const CHAMBER = { x: 170, y0: 32, y1: 402, z0: -170 };

/** Where the nozzle's tip is: the plate's top meets it at the first layer. */
export const NOZZLE_Y = 312;

/** The build plate (textured PEI, a white strip at the front) on the heated bed. */
export const PLATE = { half: 128.5, t: 1.2, tab: 13 };
/** The plate's top while nothing is printing, as in Bambu Lab's pictures (it drops as a print grows). */
export const BED_IDLE = 160;
/** The build height: the plate goes no lower than this under the nozzle. */
export const BUILD_H = 256;

/** The three lead screws that lift the bed: front left, front right and back middle (x, z). */
export const SCREWS: Array<[number, number]> = [[-150, 118], [150, 118], [0, -150]];

/** The X axis across the top of the chamber: two carbon rods, the belts, and the carriages they ride at each end. */
export const GANTRY = { rods: [359, 386], belts: [372, 395], z: 0, half: 166 };

/** The toolhead (drawn on its own, so it can run along the gantry): its gray housing, the black ducts under it, the lidar beside them. */
export const HEAD = {
  hw: 35,
  y0: 343,
  y1: 404,
  z0: -25,
  z1: 32,
  fan: { y: 371, r: 15 },
  duct: { hw: 24, y0: 318 },
  lidar: { x0: 33, x1: 49, y0: 322, y1: 341 },
};
/** How far the toolhead travels either way (the plate's half width). */
export const HEAD_TRAVEL = 128;

/** The chamber light: an LED bar under the top, at the front left. */
export const LED = { x0: -150, x1: -60, y: 393, z: 158 };

// ---- the AMS --------------------------------------------------------------------------------------------

/**
 * The AMS on top of the printer, centred on it: a base of smoked plastic
 * (four feeders inside, seen through its front), the lid's flat rim and its
 * clear dome over the four spools. Spool slots' x, the spools' size (Bambu
 * Lab's 1 kg spool: 200 mm across, 67.5 mm wide, filament wound from the
 * hub out to 94 mm).
 */
export const AMS = {
  hw: 184,
  hd: 141.5,
  y0: BODY.h,
  base: 112,
  rim: 6,
  r: 22,
  wall: 3,
  dome: 106,
  slots: [-123, -41, 41, 123],
  spool: { r: 100, hw: 33.75, hub: 38, full: 94, flange: 2.5 },
};
/** Height of the AMS's top (the dome's crown). */
export const AMS_TOP = AMS.y0 + AMS.base + AMS.rim + AMS.dome;
/** The spools' axle height in the AMS. */
export const AMS_AXLE = AMS.y0 + AMS.base + 5;

/**
 * The external spool, on a holder at the printer's left side (where it shows
 * from the front; behind the printer, where Bambu Lab mounts it, it hides):
 * edge-on, its axis across, as the spools in the AMS. Its height and depth
 * from the photo: the spool's top 70 mm under the printer's top, 285 mm back
 * from the front. Its inner flange hangs EXT_GAP off the side panel, nearer
 * than the photo's 83 mm, which drawn straight on leaves the spool standing
 * apart from the printer: this near, the spool sits close beside it with a
 * little of the arm showing between them.
 */
const EXT_GAP = 35;
export const EXT = { x: -BODY.hw - EXT_GAP - AMS.spool.hw, y: 287, z: -90 };

/**
 * The holder: a black arm standing out of a mount on the side panel, a slot
 * along it and its tip turned up, the spool hung on it by its hub (the hole's
 * top on the arm's top). Half its height and thickness, where its tip is, and
 * the mount's thickness, half height and half depth.
 */
export const EXT_ARM = {
  top: EXT.y + AMS.spool.hub - 5,
  hh: 9,
  ht: 4,
  tip: EXT.x - AMS.spool.hw - 16,
  /** How far the tip stands up above the arm. */
  lip: 9,
  mount: { t: 14, hh: 26, hd: 24 },
};

/** Filament radius on a spool for what's left of it (0–1). */
export const filamentR = (left: number) => AMS.spool.hub + 2 + (AMS.spool.full - AMS.spool.hub - 2) * Math.max(0, Math.min(1, left));

// ---- the card's stage -----------------------------------------------------------------------------------

/** Stage (viewBox) size: the printer on the right, room on the left for the readout. */
export const VB: [number, number] = [600, 460];

/** The camera's distance (mm): far enough that the front reads as a product drawing, near enough to see a little inside. */
const DIST = 3200;

/** How far down the stage the readout over its top left reaches at most (stage units, with room to spare). */
const READOUT_FOOT = 168;

/**
 * The card's camera: straight in front of the printer, level, looking at it
 * from a little below the top of the chamber, so the plate's top and the
 * print show and the frame stays square. Scaled to fit the printer (and the
 * AMS, when there is one) into the right of the stage; the spool at its side
 * reaches into the readout's column, so it stays below the readout.
 */
function fitCam(withAms: boolean): Camera {
  const eyeY = withAms ? 400 : 370;
  const unit = makeCamera({ target: [0, eyeY, 0], azimuth: 0, elevation: 0, distance: DIST, scale: 1, at: [0, 0] });
  const bounds = (pts: V3[]) => {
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
    return { u0, u1, v0, v1 };
  };
  const pts: V3[] = [];
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) pts.push([x, y, z]);
  };
  box(-BODY.hw, BODY.hw, 0, BODY.h, -BODY.hd, BODY.hd);
  box(SCREEN.x0, SCREEN.x1, SCREEN.y0, SCREEN.y1, FRONT, FRONT + SCREEN.thick);
  if (withAms) box(-AMS.hw, AMS.hw, AMS.y0, AMS_TOP, -AMS.hd, AMS.hd);
  const P = bounds(pts);
  // the spool on its holder: both flanges all round, and the arm's tip
  const sp: V3[] = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    for (const x of [EXT.x - AMS.spool.hw, EXT.x + AMS.spool.hw]) sp.push([x, EXT.y + AMS.spool.r * Math.sin(a), EXT.z + AMS.spool.r * Math.cos(a)]);
  }
  for (const y of [EXT_ARM.top - 2 * EXT_ARM.hh, EXT_ARM.top + EXT_ARM.lip]) for (const z of [EXT.z - EXT_ARM.ht, EXT.z + EXT_ARM.ht]) sp.push([EXT_ARM.tip, y, z]);
  const S = bounds(sp);
  // the room the printer gets: right of the readout, with a margin above and room for its shadow below
  const right = VB[0] - 30;
  const bottom = VB[1] - 12;
  const top = withAms ? 14 : 30;
  const s = Math.min(
    (bottom - top) / (P.v1 - P.v0),
    (right - VB[0] * 0.44) / (P.u1 - P.u0),
    (right - 12) / (P.u1 - S.u0),
    (bottom - READOUT_FOOT) / (P.v1 - S.v0),
  );
  return makeCamera({ target: [0, eyeY, 0], azimuth: 0, elevation: 0, distance: DIST, scale: s, at: [right - s * P.u1, bottom - s * P.v1] });
}

const CAMS = new Map<boolean, Camera>();
/** The stage camera, with or without the AMS on top. */
export function stageCam(withAms: boolean): Camera {
  let c = CAMS.get(withAms);
  if (!c) CAMS.set(withAms, (c = fitCam(withAms)));
  return c;
}

/**
 * An AMS drawn on its own, for the units that stand beside the printer (two
 * or more can't all sit on it): straight in front, level with the middle of
 * its base, filling a picture of this size (with room under it for its shadow).
 */
export const AMS_VB: [number, number] = [400, 256];

let AMS_CAM: Camera | undefined;
export function amsCam(): Camera {
  if (AMS_CAM) return AMS_CAM;
  const target: V3 = [0, AMS.y0 + AMS.base / 2, 0];
  const unit = makeCamera({ target, azimuth: 0, elevation: 0, distance: DIST, scale: 1, at: [0, 0] });
  let u0 = Infinity;
  let u1 = -Infinity;
  let v0 = Infinity;
  let v1 = -Infinity;
  for (const x of [-AMS.hw, AMS.hw])
    for (const y of [AMS.y0, AMS_TOP])
      for (const z of [-AMS.hd, AMS.hd]) {
        const [u, v] = project(unit, [x, y, z]);
        u0 = Math.min(u0, u);
        u1 = Math.max(u1, u);
        v0 = Math.min(v0, v);
        v1 = Math.max(v1, v);
      }
  const s = Math.min((AMS_VB[0] - 16) / (u1 - u0), (AMS_VB[1] - 22) / (v1 - v0));
  AMS_CAM = makeCamera({ target, azimuth: 0, elevation: 0, distance: DIST, scale: s, at: [AMS_VB[0] / 2 - (s * (u0 + u1)) / 2, AMS_VB[1] - 14 - s * v1] });
  return AMS_CAM;
}

/** Where a slot's feeder is, on the AMS's front (to mark the one feeding the printer). */
export const amsSlotPoint = (i: number): V3 => [AMS.slots[i] + 8, AMS.y0 + 86, 126];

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

/** The screen's face, tilted back: u to the right, v down its face (mm), from its top left corner. */
export function screenFrame(cam: Camera): Frame2 {
  const t = (SCREEN.tilt * Math.PI) / 180;
  // the unit leans back about its bottom edge: up its face is (0, cos t, -sin t), out of it (0, sin t, cos t)
  const len = SCREEN.y1 - SCREEN.y0;
  const zf = FRONT + SCREEN.proud;
  const top: V3 = [SCREEN.x0, SCREEN.y0 + len * Math.cos(t) + SCREEN.thick * Math.sin(t), zf - len * Math.sin(t) + SCREEN.thick * Math.cos(t)];
  return faceFrame(cam, top, [1, 0, 0], [0, -Math.cos(t), Math.sin(t)]);
}

/** The front frame's face (z = FRONT): u right, v down (mm), from the model's origin line. */
export const frontFrame = (cam: Camera) => faceFrame(cam, [0, 0, FRONT + 0.2], [1, 0, 0], [0, -1, 0]);

/** The AMS base's front face: u right, v down (mm), from the model's origin line. */
export const amsFrontFrame = (cam: Camera) => faceFrame(cam, [0, 0, AMS.hd + 0.2], [1, 0, 0], [0, -1, 0]);

// ---- reference cameras (dev: demo/trace.ts) ------------------------------------------------------

/** Cameras fitted to Bambu Lab's product images, for laying the model over them (image size and camera). */
export const X1C_REFS: Record<string, { w: number; h: number; cam: Camera }> = {
  /**
   * The store's straight-on picture, enlarged three times (960 × 960 px). Fitted to the frame's edges and
   * the screen's sides (0.7 px rms); the eye 300 mm up, which puts the plate's top (its printed label
   * shows) and the nozzle, fan and toolhead where the picture has them.
   */
  front: {
    w: 960,
    h: 960,
    cam: makeCamera({ target: [0, 300, 0], azimuth: 0, elevation: 0, distance: 3000, scale: 1.29843, at: [475.26, 401.25] }),
  },
};
