import { makeCamera, project, type Camera, type V3 } from '../../shared/space';

/**
 * The VitalWalk Apollo 11 Vibe (TM12GY) walking pad, in millimetres.
 *
 * Axes: x runs forward (the front, where the motor sits, is +x), y up from
 * the floor, z across toward the walker's right. The model is the deck "at
 * rest" (0 % incline); the incline tilts the whole deck about the rear feet
 * (see deckPose), and the lift bar under the front swings down to hold it.
 *
 * Sources:
 *  - VitalWalk's listing: 41.6 × 20.2 × 7.1 in (1057 × 513 × 180 mm), a
 *    16 × 39.5 in running belt, 0–15 % incline in 15 levels.
 *  - VitalWalk's product renders (the brand store's seven product images and
 *    the banner set): the frame's layout and every part's place on it, read
 *    from the upright storage render (seen face-on, so the plan of the deck)
 *    and the high rear-quarter render beside a desk.
 *  - The Apollo 11 Max manual (TM11GY, the Vibe's larger sibling) for the
 *    lift bar's travel, the display's contents and the parts' names.
 *
 * The frame, as those renders show it: two satin anodised rails either side
 * of the belt, each over an open "ladder" side (a slot with two posts, then a
 * lower member carrying the Apollo 11 - Vibe lettering); square rear corner
 * blocks with an orange oval on their outer faces and a round floor
 * stabiliser under each; at the front, a motor case with a corner cap on
 * each side (the right one carries the LED display, both have a round
 * aperture and a black knob on the outside), a long orange speaker bar along
 * each side with a magnetic wrench clipped into it, and vents below.
 */
export const DECK = {
  /** Rear and front ends. */
  x0: -528.5,
  x1: 528.5,
  /** Outer side faces of the frame (the speaker bars and knobs stand proud of them). */
  side: 244,
};

/** The running belt: its flat top between the rollers, and the rollers it wraps round. */
export const BELT = {
  /** The flat top runs from the rear roller to the front one. */
  x0: -494,
  x1: 468,
  halfW: 203,
  top: 127,
  /** Front roller (in the motor case) and rear roller (under its guard): centre x, y and radius of the belt round them. */
  front: { x: 468, y: 97, r: 30 },
  rear: { x: -494, y: 108, r: 19 },
};

/** The foot rails either side of the belt: top face and the extrusion's depth. */
export const RAIL = { x0: -458, x1: 412, zi: 207, zo: 244, top: 132, bot: 118, r: 3.5 };

/** The open side under each rail: a slot, then the lower member (lettered), with two posts between. */
export const SIDE = { slotTop: 118, slotBot: 93, memberBot: 61, zi: 234, zo: 244, x0: -458, x1: 252, posts: [-244, -32], postHalf: 8 };

/** Square rear corner blocks, the rails' ends: they stop a little below the lower member, clear of the floor. */
export const REAR_BLOCK = { x0: -528.5, x1: -458, zi: 204, zo: 244, top: 133, bot: 54, r: 9 };

/** The orange badge on each rear block's outer face: a rounded square (half-sizes, corner radius) with a small hole. */
export const REAR_OVAL = { x: -492, y: 100, rx: 26, ry: 23, cr: 12, hole: 3.2, proud: 4 };

/** The cross bar between the rear blocks, under the rear roller (the belt's wrap round the roller shows above it). */
export const REAR_GUARD = { x0: -522, x1: -508, top: 89, bot: 76, r: 4 };

/** The motor case: its lower body (full width), its side walls under the caps, and the front wall ahead of the roller. */
export const CASE = { x0: 252, x1: 528.5, bot: 16, body: 66, sideTop: 118, wallX: 503, wallTop: 116 };

/** The front corner caps: the display sits in the right one's top. */
export const CAP = { x0: 410, x1: 528.5, zi: 196, zo: 247, top: 174, bot: 58, r: 11 };

/** The round aperture in each cap's top (toward its rear end) and the display window on the right one. */
export const APERTURE = { x: 428, z: 236, r: 3.2 };
export const DISPLAY = { x0: 438, x1: 514, z0: 205, z1: 240, r: 3 };

/** The black knob on each cap's outer face. */
export const KNOB = { x: 469, y: 118, r: 15, len: 17 };

/** The orange speaker bar along each side (a stadium shape), the magnetic wrench clipped into it, and its grille. */
export const SPEAKER = { x0: 214, x1: 466, y0: 70, y1: 122, proud: 12, grille: { x0: 352, x1: 446, y0: 84, y1: 108, pitch: 4.2, r: 0.95 } };
export const WRENCH = { x0: 254, x1: 346, y: 96, r: 9, proud: 5 };

/** Vents in the motor case's sides, under the speaker bar. */
export const VENTS = { x0: 362, x1: 500, y0: 24, y1: 52, pitch: 9, w: 3.4 };

/** Floor stabilisers under the rear: a disc on the floor and a threaded stem up to the lower member. */
export const FOOT = { x: -415, z: 226, r: 30, disc: 10, stemR: 7.5, top: 61 };

/**
 * The lift bar: a U-shaped frame hinged under the motor case (one arm each
 * side), a cross tube and a wheel on each end. Folded at 0 %, it lies under
 * the motor case with its wheels in line with the front (nothing stands out
 * ahead of the pad); as the motor lifts the front, the arms swing down and the
 * wheels end up under the front, as in the manual's Level 0 / Level 20
 * drawings and VitalWalk's 15 % renders.
 */
export const LIFT = { pivot: [324, 40] as [number, number], arm: 180, armHalf: 190, tubeR: 10, wheelR: 24, wheelW: 20, wheelZ: 214 };

/** The pivot the deck tilts about: the rear stabilisers' contact with the floor. */
export const PIVOT: [number, number] = [FOOT.x, 0];

/** Incline range VitalWalk lists (0–15 %, 15 levels). */
export const MAX_INCLINE = 15;

/** Deck tilt in radians for an incline in percent (rise over run). */
export const tiltFor = (pct: number) => Math.atan(Math.max(0, Math.min(25, pct)) / 100);

/** A deck-local point at a tilt (radians), in the room. */
export function deckToWorld(p: V3, tilt: number): V3 {
  const c = Math.cos(tilt);
  const s = Math.sin(tilt);
  const x = p[0] - PIVOT[0];
  const y = p[1] - PIVOT[1];
  return [PIVOT[0] + x * c - y * s, PIVOT[1] + x * s + y * c, p[2]];
}

/**
 * Where the lift bar is at a tilt: the arms' hinge (in the room) and the
 * wheels' centre, the arm holding the wheels on the floor.
 */
export function liftPose(tilt: number): { hinge: [number, number]; wheel: [number, number] } {
  const h = deckToWorld([LIFT.pivot[0], LIFT.pivot[1], 0], tilt);
  const drop = Math.max(-LIFT.arm, Math.min(LIFT.arm, LIFT.wheelR - h[1]));
  const ang = Math.asin(drop / LIFT.arm);
  return { hinge: [h[0], h[1]], wheel: [h[0] + LIFT.arm * Math.cos(ang), h[1] + LIFT.arm * Math.sin(ang)] };
}

// ---- the card's stage ---------------------------------------------------------------------------

/** Stage (viewBox) size: the walking pad across the lower part, room above it for the readout. */
export const VB: [number, number] = [600, 400];

/**
 * The card's camera: looking down at the pad from its right side, 56° above
 * the floor, front to the right. Orthographic, like a product drawing, so the
 * belt and the display map onto the stage exactly (see beltFrame).
 */
export const STAGE_CAM: Camera = makeCamera({ target: [8, 60, 0], azimuth: 0, elevation: 56, distance: Infinity, scale: 0.488, at: [303, 255] });

/** Stage point of a deck-local point at a tilt. */
export const stageAt = (cam: Camera, p: V3, tilt: number) => project(cam, deckToWorld(p, tilt));

/**
 * An affine frame on stage for a flat face of the deck: the stage position of
 * the origin and of a step of 1 mm along each of two deck-local directions.
 * (Exact: the camera is orthographic.)
 */
export interface Frame2 {
  o: [number, number];
  u: [number, number];
  v: [number, number];
}

export function faceFrame(cam: Camera, origin: V3, du: V3, dv: V3, tilt: number): Frame2 {
  const o = stageAt(cam, origin, tilt);
  const a = stageAt(cam, [origin[0] + du[0], origin[1] + du[1], origin[2] + du[2]], tilt);
  const b = stageAt(cam, [origin[0] + dv[0], origin[1] + dv[1], origin[2] + dv[2]], tilt);
  return { o: [o[0], o[1]], u: [a[0] - o[0], a[1] - o[1]], v: [b[0] - o[0], b[1] - o[1]] };
}

/** The belt's top: u along the deck (mm, +x forward), v across it (mm, +z to the right), from the deck's centre line. */
export const beltFrame = (cam: Camera, tilt: number) => faceFrame(cam, [0, BELT.top, 0], [1, 0, 0], [0, 0, 1], tilt);

/** The right cap's top, for the display: u along the deck, v across, from the display window's rear inner corner. */
export const displayFrame = (cam: Camera, tilt: number) =>
  faceFrame(cam, [DISPLAY.x0, CAP.top, DISPLAY.z0], [1, 0, 0], [0, 0, 1], tilt);

/** The right lower member's outer face, for the lettering: u along the deck, v down, from its rear top corner. */
export const letterFrame = (cam: Camera, tilt: number) => faceFrame(cam, [SIDE.x0, SIDE.slotBot, SIDE.zo + 0.2], [1, 0, 0], [0, -1, 0], tilt);

/** The belt's length all the way round (both flat runs and both wraps), for its seam and marks. */
export const BELT_LOOP = 2 * (BELT.x1 - BELT.x0) + Math.PI * (BELT.front.r + BELT.rear.r);

// ---- reference cameras (dev: demo/trace.ts) ------------------------------------------------------

/** Cameras fitted to VitalWalk's product images, for laying the model over them (image size and camera). */
export const VW_REFS: Record<string, { w: number; h: number; cam: Camera }> = {
  /** VitalWalk's photo of the pad beside a desk (2000 × 2000 px), from high behind its right rear corner: fitted to eight points, rms 11 px. */
  desk: {
    w: 2000,
    h: 2000,
    cam: makeCamera({ target: [0, 90, 0], azimuth: -49.98, elevation: 14.26, distance: 1857.5, scale: 1.044, at: [1220.4, 1647.6], roll: -3.76 }),
  },
};
