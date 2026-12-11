import { makeCamera, type Camera, type V3 } from '../../shared/space';

/**
 * The GE GFW650SSNWW front-load washer and GFD65GSSNWW gas dryer as 3D models
 * in millimetres: x to the right (as you face them), y up from the floor, z
 * toward you. x = 0 is the middle of the cabinet; z = 0 is 28 in in front of
 * its back, about where the sides meet the front panel.
 *
 * Sources: GE's product pictures of each (front square on, the door open, the
 * console close up, the drum), GE Appliances' CAD for both models (the 3D DWG
 * from the product pages: a mesh of each part, from which the depths below
 * were read, by cutting it through the door's middle, down the middle and
 * across the console), and their spec sheets (28 × 39¾ × 32 in, 54½ in deep
 * with the door open). Where they disagree the pictures win: the CAD's
 * cabinet stands 31 mm taller than the machine GE photographed and its
 * console is 12 mm taller (GE's dimension drawing agrees with the pictures),
 * so the front's layout (heights, the door's rings, the console's fittings)
 * is measured on GE's front pictures (2400 × 2500, 2.544 px a millimetre:
 * the cabinet's 28 in is 1809 px), the depths taken from the CAD. The drums,
 * the gaskets and what's round the door opening aren't in the CAD; they're
 * measured from the pictures of the doors open (64.2 px an inch). GE's
 * geometry and pictures are measurements only: none of them ships.
 *
 * The CAD's inches map here as x_mm = (x − 14)·25.4, y_mm = z·25.4 and
 * z_mm = (−y − 28)·25.4 (the CAD's y runs from the back, 0, to the front,
 * negative).
 */
export type { V3 };
export type Kind = 'washer' | 'dryer';

export const IN = 25.4;

/** The cabinet, shared by both: the front panel, the console above it and the top. */
export const CAB = {
  /** Half the front panel's width (28 in), and the side panels' (set in 4 mm behind its returns). */
  hw: 355.6,
  sideHw: 351.6,
  /**
   * Below `taperY` the cabinet narrows toward the floor, `taper` mm a side at
   * the bottom (GE's pictures: 1809 px across down to 600 mm up, 1774 px at the
   * feet).
   */
  taperY: 600,
  taper: 7,
  /** Its feet are 0.3 in tall: the cabinet's bottom edge. */
  bottom: 7.62,
  /** The top of the console and the lid (GE's pictures: 978 mm on its feet; the spec's 39¾ in is with them screwed out). */
  top: 978.4,
  /** Where the front panel meets the console. */
  waist: 871.3,
  /** The back (the CAD's y = 0). */
  back: -711.2,
  /**
   * The front panel bulges: out most (92 mm) a third of the way up, 20 mm less
   * at its top and bottom (a parabola over ±430 mm about 435 mm up), and back
   * toward its sides by `sideK` mm at x = ±330 (2.5 mm through the middle of
   * its height, 11 mm at the very top and bottom), into rounded vertical edges
   * of radius `edgeR`. Fitted to the CAD's front surface down the middle, 1 in
   * from each side and across at 5 in and 37½ in (within 2 mm).
   */
  front: { z: 92, ky: 20, yc: 435, ys: 430, sideMid: 2.5, sideEnds: 8.5, edgeR: 23 },
  /**
   * The dryer's front is 1.14 in (29 mm) behind the washer's, all the way up
   * (the CAD: the same shapes, 1.13–1.16 in shallower; its back is the same).
   */
  dryerShift: -29,
} as const;

/** Half the cabinet's width at height y (the front panel's; the sides are `hw − sideHw` in from it). */
export function halfWidth(y: number): number {
  return CAB.hw - CAB.taper * Math.max(0, Math.min(1, (CAB.taperY - y) / CAB.taperY));
}

/** How far forward the front panel is at (x, y), for one machine. Mirrors frontZ() in gl.ts. */
export function frontZ(kind: Kind, x: number, y: number): number {
  const F = CAB.front;
  const t = (y - F.yc) / F.ys;
  const ends = smooth(250, 0, y) + smooth(700, CAB.waist, y);
  const side = F.sideMid + F.sideEnds * ends;
  const u = x / 330;
  return F.z - F.ky * t * t - side * u * u + (kind === 'dryer' ? CAB.dryerShift : 0);
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * The console across the top: its face leans back 14.6° (the CAD: 72.4 mm
 * forward at its bottom edge, 27.7 mm back 4.2 in higher; GE's picture from
 * the side agrees), and curves back 15 mm toward its sides; its top front
 * edge rounds over into the lid (radius `topR`), which runs back from
 * z = −25.4. A groove runs along where it meets the front panel. Its fittings
 * are placed by where they show on GE's front pictures (x, and y as seen
 * square on); their sizes are along the face.
 */
export const CONSOLE = {
  y0: CAB.waist,
  y1: CAB.top,
  /** Its face at the bottom edge, in the middle. */
  z0: 72.4,
  tan: (72.4 - 44.7) / (997.7 - 891),
  sag: 15,
  topR: 13,
  sideR: 18,
  lidZ: -25.4,
  /** The seam between its left section (the drawer, the logo) and the rest. */
  seamX: -141.7,
  /**
   * The cycle knob: a broad black skirt rising round it, the chrome knob
   * standing 42 mm off the face, its dark brushed face dished a little inside
   * the chrome lip (GE's front picture: the skirt 103 mm across, the knob 73,
   * its face 67). Square to the face, so tilted with it.
   */
  knob: { x: -0.6, y: 926.5, skirtR: 51.5, r: 36.4, faceR: 33.4, h: 42 },
  /** The display: black glass in a gray bezel, flush, its corners rounded (189 × 84 mm as seen square on). */
  display: { x: 213.3, y: 926.5, w: 189.3, h: 86, r: 6 },
  /** The power and start/pause pads: a chrome-rimmed dark pill, power above, start below. */
  pill: { x: -121.2, y: 926.5, w: 27.5, h: 49.6, innerW: 20.3, innerH: 42.4 },
  /** The GE monogram: a chrome ring round a gray medallion, 32 mm across. */
  logo: { x: -301.7, y: 952, r: 16 },
  /** The washer's SmartDispense drawer (its front, and the scoop along its top), as seen square on. */
  drawer: { x0: -310.3, x1: -180.6, y0: 887.2, y1: 923.3, scoop: 12 },
} as const;

/** How far forward the console's face is at (x, y). Mirrors consoleZ() in gl.ts. */
export function consoleZ(kind: Kind, x: number, y: number): number {
  const u = x / CAB.hw;
  return CONSOLE.z0 - (y - CONSOLE.y0) * CONSOLE.tan - CONSOLE.sag * u * u + (kind === 'dryer' ? CAB.dryerShift : 0);
}

/** A point on the console's face, `out` mm in front of it (square to it). */
export function consolePoint(kind: Kind, x: number, y: number, out = 0): V3 {
  const c = Math.cos(Math.atan(CONSOLE.tan));
  const s = Math.sin(Math.atan(CONSOLE.tan));
  return [x, y + out * s, consoleZ(kind, x, y) + out * c];
}

/**
 * The door: a chrome ring (the dryer's inside a dark rim), a domed glass cover
 * over the rest, under it a black band and (the washer's) the UltraFresh vent
 * ring, its slots round the top, and inside, the glass bowl: a tube `bowlR` by
 * `bowlRy` about a middle `bowlY` above the door's, from its mouth at
 * `bowlMouthZ` back into the drum to `bowlZ` at that middle, its end tilted so
 * that it's `bowlTilt` shallower at the top and deeper at the bottom (the
 * washer's clear, about as wide as the window; the dryer's a smoked cup,
 * smaller and set high, flaring at its mouth out to the window's lip). From
 * behind, a dark gray liner, its latch on the free edge (the CAD, matched to
 * GE's pictures of the doors open and shut). Hinged on the washer's left
 * and the dryer's right, about a vertical axis at (hingeX, hingeZ); it opens
 * to `open` degrees. The hinge is hidden, so its axis and the angles are
 * fitted to GE's pictures of the doors open (the chrome ring's outline, row
 * by row, through the cameras fitted to those pictures: within 4 mm rms on
 * the washer and 5 on the dryer); on both it lies about 35 mm in front of
 * the ring's face. The radii are measured on GE's front pictures (each band's edges at
 * the top, bottom and sides agree within 1 mm about one centre); the depths
 * are the CAD's.
 */
export interface DoorSpec {
  x: number;
  y: number;
  /** The door's outer edge (the dryer's dark rim; the washer's chrome ring is its edge). */
  rimR: number;
  /** The chrome ring: outer radius, its width, its front and back. */
  ringR: number;
  ringW: number;
  ringZ: number;
  ringBackZ: number;
  /** The domed cover: radius, at its rim and at its middle. */
  domeR: number;
  domeRimZ: number;
  domeZ: number;
  /**
   * The vent ring under the cover (washer): its inner and outer radii, the arc
   * its slots cover (degrees either side of the top) and how many there'd be in
   * a whole turn.
   */
  ventR: number;
  ventOuter: number;
  ventArc: number;
  slots: number;
  /** The glass bowl. */
  bowlMouthZ: number;
  bowlR: number;
  bowlRy: number;
  bowlY: number;
  bowlZ: number;
  bowlTilt: number;
  /** The shell behind: back to here. */
  shellZ: number;
  /**
   * The liner (the shell seen from behind, with the door open): its middle stands back to `shellZ` out to
   * `plugR`, then it steps to `stepZ` out to `stepR`, then to the ring's back at the edge (the CAD).
   */
  plugR: number;
  stepR: number;
  stepZ: number;
  /** The opening through it, round the bowl: a circle `linerR` about `linerY` above the door's middle. */
  linerR: number;
  linerY: number;
  /**
   * The dryer's glass lip: its cup flares forward from the mouth to a circle `lipR` about `lipY`, at `lipZ`,
   * where the dark face round the window takes over (0 on the washer, whose tube is as wide as its window).
   */
  lipR: number;
  lipY: number;
  lipZ: number;
  hingeX: number;
  hingeZ: number;
  /** +1: hinged on the left, swinging out to the left; −1 on the right. */
  side: 1 | -1;
  open: number;
}

export const DOOR: Record<Kind, DoorSpec> = {
  washer: {
    x: 0,
    y: 530.8,
    rimR: 326.3,
    ringR: 326.3,
    ringW: 12.3,
    ringZ: 109,
    ringBackZ: 75.9,
    domeR: 314,
    domeRimZ: 93.7,
    domeZ: 139.7,
    ventR: 264,
    ventOuter: 291,
    ventArc: 93,
    slots: 180,
    bowlMouthZ: 52.1,
    bowlR: 272,
    bowlRy: 272,
    bowlY: 0,
    bowlZ: -10,
    bowlTilt: 10,
    shellZ: 52,
    plugR: 300,
    stepR: 313,
    stepZ: 63.3,
    linerR: 258,
    linerY: 0,
    lipR: 0,
    lipY: 0,
    lipZ: 0,
    hingeX: -313,
    hingeZ: 144,
    side: 1,
    open: 93.5,
  },
  dryer: {
    x: -0.9,
    y: 530.2,
    rimR: 327.4,
    ringR: 314.5,
    ringW: 6,
    ringZ: 80,
    ringBackZ: 49.3,
    domeR: 308.6,
    domeRimZ: 64,
    domeZ: 100.6,
    ventR: 0,
    ventOuter: 0,
    ventArc: 0,
    slots: 0,
    bowlMouthZ: 22.9,
    bowlR: 203,
    bowlRy: 185,
    bowlY: 44,
    bowlZ: -4,
    bowlTilt: 6,
    shellZ: 22.8,
    plugR: 299,
    stepR: 310,
    stepZ: 33,
    linerR: 241,
    linerY: 11,
    lipR: 226,
    lipY: 8,
    lipZ: 43,
    hingeX: 289,
    hingeZ: 115,
    side: -1,
    open: 99.3,
  },
};

/**
 * Behind the door: the white door well narrowing from the panel (its rim
 * 335 mm out, a thin ring of it showing round the door on GE's pictures) to the
 * gasket (`wellR` at the front, `gasketR` at the back, `wellZ` deep), the
 * gasket (the washer's blue Microban bellows, the dryer's gray felt seal) and
 * the drum: `lipR` its opening, `r` its radius from `frontZ` back to `backZ`.
 * Measured from GE's pictures of the doors open (the gasket's inner edge
 * 16.1 in across on the washer, the seal 18.1 in on the dryer) and its drum
 * sizes (the washer's 4.8 cu ft, the dryer's 7.8). The dryer's opening isn't
 * round, so its well narrows from the round funnel to DRYER_OPENING's shape
 * on the floor, and the opening and the drum sit `up` above the door's
 * middle; its `lipR` is still the circle the drum's light comes in through.
 */
export interface WellSpec {
  wellR: number;
  gasketR: number;
  gasketW: number;
  wellZ: number;
  lipR: number;
  up: number;
  r: number;
  frontZ: number;
  backZ: number;
}

export const WELL: Record<Kind, WellSpec> = {
  washer: { wellR: 335, gasketR: 232, gasketW: 27, wellZ: -22, lipR: 205, up: 0, r: 292, frontZ: -70, backZ: -440 },
  dryer: { wellR: 335, gasketR: 238, gasketW: 10, wellZ: -40, lipR: 230, up: 30, r: 330, frontZ: -60, backZ: -620 },
};

/**
 * The dryer's opening, from GE's picture of the door open (mm from the door's
 * middle, on the well's floor). It isn't round: the white well ends on a
 * circle 245.3 mm round centred 31 mm above the middle, cut off below by an
 * arc 372 mm round that dips 178.8 mm under it, where the lint filter sits,
 * the two corners only a little rounded (`round`, the blend's width).
 * Inside that edge runs the gray lip, `lip` wide, the felt seal on its inner
 * edge; the opening is what's inside the lip, cut off flat at `flat`, and
 * between that and the lip at the bottom is the lint filter's grille with its
 * label.
 */
export const DRYER_OPENING = {
  well: { cy: 31, r: 245.3, foot: -178.8, footR: 372, round: 16 },
  lip: 18,
  flat: -147,
  label: { w: 124, h: 11, y: -154 },
} as const;

/**
 * The washer's latch panel right of the opening and its vent slot above it;
 * the dryer's strike panel on the left and its door switch above. From the
 * pictures of the doors open.
 */
export const WELL_PARTS = {
  latch: { x0: 238, x1: 276, y0: 410, y1: 660, r: 18 },
  vent: { r0: 250, r1: 288, arc: 36 },
  strike: { x0: -318, x1: -262, y0: 402, y1: 668, r: 26 },
  plunger: { w: 26, h: 16 },
  /** The washer's access door, bottom right, and the warranty badge (GE's front picture). */
  access: { x0: 37.9, x1: 168.9, y0: 7.6, y1: 93.3 },
  badge: { x0: 268.3, x1: 308.8, y0: 796.4, y1: 838.8 },
} as const;

// ---- the room and the cameras ----------------------------------------------------------------------

/** The floor (y) and the wall behind (z): a hand's width behind the cabinet for its hoses and vent. */
export const FLOOR_Y = 0;
export const WALL_Z = CAB.back - 110;

/** Stage viewBox of the card. */
export const VB: [number, number] = [400, 300];

/**
 * The cards' cameras: square on, a little above the console, far off and long
 * lensed like GE's pictures, so the sides hardly show. The washer stands at
 * the right of its stage and the dryer at the left of its (its door swings
 * open to the right), as the pair stand in a laundry room: two cards side by
 * side put the machines next to each other, the readouts either side.
 */
export const STAGE_CAMS: Record<Kind, Camera> = {
  washer: makeCamera({ target: [0, 505, 60], azimuth: 0, elevation: 4, distance: 4200, scale: 0.258, at: [289, 152] }),
  dryer: makeCamera({ target: [0, 505, 60], azimuth: 0, elevation: 4, distance: 4200, scale: 0.258, at: [111, 152] }),
};
export const STAGE_CAM: Camera = STAGE_CAMS.washer;

/**
 * GE's front pictures of the machines (2400 × 2500, traced at half size) and
 * the cameras that reproduce them, for scripts/trace.mjs: fitted to each
 * picture's silhouette (99.0% and 99.1% overlap) and its door, knob, logo,
 * pads, display, badge and access door (fitted at a quarter of the
 * pictures' size, 0.64 px a millimetre: 1.0 mm and 0.6 mm off on average,
 * under 2 mm at most). Both are long-lens
 * and square on: 15 m and 9 m off, half a degree up or less.
 */
export const LAUNDRY_REFS: Record<string, { kind: Kind; w: number; h: number; cam: Camera; open?: boolean }> = {
  washer: { kind: 'washer', w: 1200, h: 1250, cam: makeCamera({ target: [0, 505, 60], azimuth: 0, elevation: 0.53, distance: 14700, scale: 1.2743, at: [599.95, 606.35] }) },
  dryer: { kind: 'dryer', w: 1200, h: 1250, cam: makeCamera({ target: [0, 505, 60], azimuth: 0, elevation: 0.23, distance: 9290, scale: 1.2776, at: [599.94, 606.84] }) },
};

/** The drum's middle (its axis runs along z here): the door's, or on the dryer a little above it. */
export function drumAxis(kind: Kind): [number, number] {
  const d = DOOR[kind];
  return [d.x, d.y + WELL[kind].up];
}

// ---- the knob's cycles -------------------------------------------------------------------------------

/**
 * Each cycle printed round the knob: its name as GE prints it, the second line
 * under it, and the angle its line meets the knob (degrees, counterclockwise
 * from the right), measured on GE's picture of each console. The knob's
 * pointer turns to the cycle selected.
 */
export interface KnobCycle {
  name: string;
  sub?: string;
  angle: number;
  /** The integration's cycle names that mean it (lower case). */
  match: string[];
  /** How wide the name (and the line under it) is printed, mm (GE's front pictures). */
  w: number;
  sw?: number;
}

const L = [136, 157, 176, 192, 209, 227];
const R = [44, 23, 4, -12, -29, -47];

export const KNOB_CYCLES: Record<Kind, KnobCycle[]> = {
  washer: [
    { name: 'NORMAL', angle: L[0], w: 23.8, match: ['normal', 'normal or mixed load', 'mixed'] },
    { name: 'WHITES', angle: L[1], w: 21.3, match: ['whites'] },
    { name: 'TOWELS', angle: L[2], w: 22.0, match: ['towels', 'towels or sheets'] },
    { name: 'BULKY', sub: 'Bedding', angle: L[3], w: 17.9, sw: 16.6, match: ['bulky', 'bulky items', 'bedding', 'bulky or bedding', 'comforter'] },
    { name: 'SANITIZE', sub: '+ Allergen', angle: L[4], w: 25.5, sw: 19.6, match: ['sanitize', 'sanitize allergen', 'sanitize with oxi', 'allergen'] },
    { name: 'POWER CLEAN', angle: L[5], w: 38.8, match: ['power clean', 'heavy duty', 'deep clean'] },
    { name: 'QUICK WASH', angle: R[0], w: 34.6, match: ['quick wash', 'quick', 'speed wash', 'express'] },
    { name: 'DELICATES', angle: R[1], w: 29.7, match: ['delicates', 'delicate', 'hand wash'] },
    { name: 'COLD WASH', angle: R[2], w: 32.4, match: ['cold wash', 'cold', 'colors', 'darks'] },
    { name: 'ACTIVE WEAR', angle: R[3], w: 36.4, match: ['active wear', 'activewear', 'active', 'sports'] },
    { name: 'RINSE & SPIN', angle: R[4], w: 35.7, match: ['rinse and spin', 'rinse & spin', 'rinse spin', 'drain and spin', 'spin only'] },
    { name: 'SELF CLEAN', angle: R[5], w: 32.1, match: ['self clean', 'basket clean', 'tub clean', 'clean washer'] },
  ],
  dryer: [
    { name: 'MIXED LOADS', angle: L[0], w: 37.8, match: ['mixed', 'mixed loads', 'normal', 'normal or mixed load', 'auto dry'] },
    { name: 'COTTONS', angle: L[1], w: 26.8, match: ['cottons', 'cotton', 'heavy duty'] },
    { name: 'TOWELS', angle: L[2], w: 22.1, match: ['towels', 'towels or sheets'] },
    { name: 'BULKY', sub: 'Bedding', angle: L[3], w: 18.0, sw: 16.7, match: ['bulky', 'bulky items', 'bedding', 'bulky or bedding', 'comforter'] },
    { name: 'SANITIZE', angle: L[4], w: 24.9, match: ['sanitize', 'steam sanitize'] },
    { name: 'ACTIVE WEAR', angle: L[5], w: 37.5, match: ['active wear', 'activewear', 'active', 'sports'] },
    { name: 'QUICK DRY', angle: R[0], w: 30.5, match: ['quick dry', 'quick', 'speed dry', 'express'] },
    { name: 'DELICATES', angle: R[1], w: 30.8, match: ['delicates', 'delicate'] },
    { name: 'PERM PRESS', angle: R[2], w: 35.2, match: ['perm press', 'permanent press', 'casuals', 'easy care'] },
    { name: 'TIMED DRY', angle: R[3], w: 29.8, match: ['timed dry', 'timed', 'time dry', 'air fluff'] },
    { name: 'REFRESH', sub: 'Small Loads', angle: R[4], w: 24.8, sw: 21.0, match: ['steam refresh', 'refresh'] },
    { name: 'DEWRINKLE', sub: 'Large Loads', angle: R[5], w: 32.4, sw: 22.9, match: ['dewrinkle', 'steam dewrinkle', 'wrinkle', 'steam'] },
  ],
};

/**
 * The console's print, measured on GE's front pictures (x, and y as seen
 * square on, in mm): the cycles' names in two columns (the left's starting at
 * `left`, the right's ending at `right`), each on a gray line running to the
 * knob's skirt (`rows`: the lines' heights, 14.7 mm apart); the blue POWER
 * STEAM arc round the cycles that steam (the washer's left side, the dryer's
 * two steam cycles) and its name; the badges on the left section.
 */
export const PRINT = {
  left: -93.7,
  right: 100.5,
  rows: [2.5, 1.5, 0.5, -0.5, -1.5, -2.5].map((k) => CONSOLE.knob.y + 14.7 * k),
  /** A two-line name: the name above its line, the second line under it. */
  up: 1.5,
  down: -3.2,
  /** The arc (degrees, counterclockwise from the right) and its radius; its name's middle and width. */
  steam: {
    washer: { from: 131, to: 229, r: 54, x: -40.2, y: 884.9, w: 29.5 },
    dryer: { from: -56, to: -20, r: 54, x: 39.4, y: 884.2, w: 29.5 },
  },
  badges: {
    washer: { steam: [-226.1, 937.0], quiet: [-204.7, 937.0], wifi: [-185.5, 937.0], energy: [-157.6, 892.2], dispense: [-245.0, 892.8] },
    dryer: { steam: [-224.1, 937.9], quiet: [-203.2, 937.9], wifi: [-184.3, 937.9], energy: [-157.5, 890.0], dispense: [0, 0] },
  } as Record<Kind, Record<string, [number, number]>>,
  /** The power and start pads' marks, above and below the pill's middle. */
  pads: 10.4,
} as const;
