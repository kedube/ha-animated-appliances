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
 * ring, its slots round the top, and inside, the glass bowl, clear on both: a
 * tube `bowlR` by `bowlRy` about a middle `bowlY` above the door's, from its
 * mouth at `bowlMouthZ` back into the drum to `bowlZ` at that middle, its end
 * shallower at the top and up to `bowlTilt` deeper at the bottom (the
 * washer's in an S, WASHER_DOOR; the dryer's slanted, with a dark open-ended
 * cup inside it, DRYER_DOOR). From behind, a dark gray liner, its latch on the
 * free edge. Hinged on the washer's left and the dryer's right, about a
 * vertical axis at (hingeX, hingeZ); it opens to `open` degrees. The hinge is
 * hidden, so its axis and the angles are fitted to GE's pictures of the doors
 * open (the edges of the ring, the liner, the shell and the bowl, through
 * cameras fitted to those pictures). That stands the washer's open door 59½ in
 * deep and the dryer's 58½, where the spec sheets say 54½. The radii are
 * measured on GE's front pictures (each band's edges at the top, bottom and
 * sides agree within 1 mm about one centre); the depths are the CAD's, the
 * backs of the doors, their bowls and the washer's ring and cover from the
 * pictures open.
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
  /** The liner behind: back to about here (its middle's flat face on the dryer; the hump's crest on the washer). */
  shellZ: number;
  /**
   * The dryer's window: its cup flares forward to a circle `lipR` about `lipY`, at `lipZ`, where the dark
   * face round it takes over (0 on the washer, whose bowl's mouth is its window). GE's front picture.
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
    ringZ: 107,
    ringBackZ: 88,
    domeR: 314,
    domeRimZ: 93.7,
    domeZ: 135,
    ventR: 264,
    ventOuter: 291,
    ventArc: 93,
    slots: 180,
    bowlMouthZ: 62,
    bowlR: 205,
    bowlRy: 205,
    bowlY: 8,
    bowlZ: -15.5,
    bowlTilt: 37,
    shellZ: 52,
    lipR: 0,
    lipY: 0,
    lipZ: 0,
    hingeX: -335.9,
    hingeZ: 134.6,
    side: 1,
    open: 92,
  },
  dryer: {
    x: -0.9,
    y: 530.2,
    rimR: 327.4,
    ringR: 314.5,
    ringW: 6,
    ringZ: 81,
    ringBackZ: 66,
    domeR: 308.6,
    domeRimZ: 64,
    domeZ: 100.6,
    ventR: 0,
    ventOuter: 0,
    ventArc: 0,
    slots: 0,
    bowlMouthZ: 29,
    bowlR: 226.7,
    bowlRy: 241.4,
    bowlY: 12.7,
    bowlZ: -26.4,
    bowlTilt: 33,
    shellZ: 27,
    lipR: 218.2,
    lipY: 12.8,
    lipZ: 43,
    hingeX: 330,
    hingeZ: 118,
    side: -1,
    open: 96.3,
  },
};

/**
 * The rest of the dryer's door, from behind. Its liner's flat middle (`plugR`,
 * centred `plugY` above the door's) slopes out to a seam (`stepR`, `stepZ`,
 * centred `seamY`). From there a dark matte shell stands `neckR` round up to
 * `neckZ`, then (the corner hollowed, `hollow`) flares straight out to
 * (`shellR`, `shellZ`), where the rim begins: a chrome bevel facing back, from
 * there out to the door's edge at `bevelZ`, then the gunmetal wall round the
 * edge up to `frontZ`.
 *
 * The liner is flat, but the door's face (the cover, the ring, the rim and the
 * shell's edge) is bent as the front panel is, `bend` times as much: 11 mm
 * further back at the top than in the middle, 3 at the bottom. The depths are
 * the middle's. The CAD's ring is flat, but GE's picture of the door open
 * can't be fitted with a flat one (a face leaning back a little, with the
 * liner set 2 degrees to it, fits as well as this).
 *
 * Inside the glass bowl is a cup of the same dark plastic, open at the back:
 * the window is looked through it, and it hides the lip and the lint filter.
 * Its opening, at `z` (deeper by `tilt` a mm down), is a rounded box `rx` either
 * side, `up` above and `down` below `y` (a superellipse of power `n`); it widens
 * by `taper` to `mouthZ`, then flares out to the window's edge (DoorSpec.lipR).
 *
 * The liner, the shell, the rim and the bowl are from GE's picture of the door
 * open: their edges traced, and the camera, the door's pose and these radii and
 * depths fitted to them and to the cabinet together (the liner's edge 0.6 px
 * rms, its seam 2.6, the rim's and the shell's 3 to 5, the bowl's 3; 2.9 px
 * is 1 mm). The cup's opening is from GE's front picture.
 */
export const DRYER_DOOR = {
  plugR: 271,
  plugY: 6,
  stepR: 289,
  stepZ: 36.8,
  seamY: -1,
  neckR: 291,
  neckZ: 53,
  hollow: 8,
  shellR: 323.6,
  shellZ: 66,
  bevelZ: 71.2,
  frontZ: 79.7,
  bend: 0.6,
  cup: { y: 31, rx: 188.6, up: 196, down: 152.5, n: 2.25, z: -6, tilt: 0.06, mouthZ: 31, taper: 8 },
  /**
   * The bowl is shallower below its middle (DoorSpec.bowlY) than above it:
   * `down`, against DoorSpec.bowlRy; its outline, like the cup's, is a
   * superellipse (`n`), narrowing by `draft` a mm toward its end, whose corner
   * is rounded (`corner`). All to the middle of the glass, which is 5 mm thick.
   */
  bowl: { down: 174.9, n: 2.16, draft: 0.15, corner: 14 },
  /** The screws round the liner's middle. */
  screws: [
    [-105, 245],
    [-220, 148],
    [-245, 76],
    [-256, 17],
    [-246, -92],
    [-192, -155],
    [-80, -230],
    [100, -224],
  ],
} as const;

/**
 * The rest of the washer's door, from behind (GE's picture of the door open,
 * its edges read through the camera and the door's pose fitted to it). Depths
 * are in the flat door; the whole of it is then curved back by `bend` (the
 * three powers of the height above its middle over 300 mm): 8 mm at the top,
 * 5 forward at the bottom.
 *
 * The chrome ring slopes in from the door's edge, at `edgeZ`, to `frontR` at
 * its front. The dark liner starts at its back edge and rises (toward the
 * drum) in a broad hump to the bowl's mouth, a circle `mouthR` about `mouthY`:
 * `hump` is its profile, its depth at each radius `r` at the top and at the
 * bottom, where it's 23 mm lower. On the free edge it's built out into the
 * latch's housing: a wall `wallR` round, standing back to `wallZ`, fading into
 * the hump between the heights `top` and `bottom`; behind it a shelf, `shelfR`
 * round, and the hump's edge. Two lugs, flush with the wall, stand back to
 * `lugZ` either side of the latch. `seams` are the ends of the edge's separate
 * section there.
 *
 * The bowl is clear, a round cup flaring at its mouth (by `flare` over a depth
 * of about `flareZ`) and narrowing by `draft`, its end an S from a shallow top
 * to a deep bottom: DoorSpec.bowlZ in the middle, falling by `fall` a mm (level
 * above `level`), and shallower by `rise` across `riseY`. `bowlR` is its outer
 * face. Through its side the door's dark inside shows, above the height
 * `mirror` gives for a depth (a parabola's three terms).
 */
export const WASHER_DOOR = {
  bend: [0.57, 1.54, 6.21],
  ring: { edgeZ: 96, frontR: 314.8 },
  hump: { r: [222, 250, 273, 302, 325], top: [41, 49.5, 67, 80.5, 88], bottom: [64.5, 73.5, 81.5, 83.5, 88] },
  mouthR: 214,
  mouthY: 4,
  wallR: 300,
  wallZ: 58,
  top: [95, 270],
  bottom: [-105, -165],
  shelfR: 262,
  shelfZ: 47.5,
  lugs: [26.4, -39.5],
  lugH: 10.6,
  lugR: 290,
  lugZ: 45.3,
  seams: [77.7, -89.6],
  bowl: { baseZ: 51, baseTilt: -0.046, flare: 12, flareZ: 14, draft: 0.1, fall: [0.2, 0.21], level: 120, rise: 18.5, riseY: [-5, 122], corner: 16, t: 6, mirror: [-72.5, 1.15, 0.0075] },
  /**
   * The latch on the housing: a steel plate of two layers lying on the shelf between the lugs (`y0` to `y1`), a
   * domed screw at each end, and the hook standing back from it, flat on top, to a tip at `tipZ`, its lower edge
   * cut away from `cutZ` on.
   */
  latch: { x: 290, w: 19, y0: -31.2, y1: 17.8, z0: 51.9, z1: 57, screws: [13.1, -24.7], screwR: 5.2, hookW: 12, hookY0: -12.5, hookY1: 0, cutZ: 37.2, tipZ: 25.5 },
} as const;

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
 * The washer's vent slot over its opening; the dryer's door switch above. From
 * the pictures of the doors open.
 */
export const WELL_PARTS = {
  vent: { r0: 250, r1: 288, arc: 36 },
  plunger: { w: 26, h: 16 },
  /** The washer's access door, bottom right, and the warranty badge (GE's front picture). */
  access: { x0: 37.9, x1: 168.9, y0: 7.6, y1: 93.3 },
  badge: { x0: 268.3, x1: 308.8, y0: 796.4, y1: 838.8 },
} as const;

/**
 * The washer's latch panel, right of the opening: a cover let into the well's
 * wall, a fine seam round it (GE's picture of the door open; mm from the
 * door's middle). Its outer edge is an arc of radius `r` about `cy`; its ends
 * slope up and down `slope` degrees from its inner edge, `end` mm off the
 * middle along their square; its inner edge, at `x` at the height `bowY`, bows
 * in by `bow` mm 100 mm above and below that. On it are a screw near each end and, in its middle, a raised
 * plate with two screws and the black slot the door's hook goes into.
 */
export const WASHER_STRIKE = {
  cy: 4.5,
  r: 314.8,
  slope: 18,
  end: 52.6,
  x: 242.7,
  bowY: 12,
  bow: 4.2,
  corner: 19,
  inner: 10,
  recess: 2,
  lip: 2,
  seam: 0.5,
  screws: [
    [277.5, 103],
    [275.5, -101],
  ],
  plate: { x: 279.6, y: 0.6, w: 33, h: 91.5, r: 4, out: 2.5 },
  plateScrews: { x: 279.6, y: [31.8, -29.6] },
  slot: { x: 280, y: 0.9, w: 29, h: 23.6, r: 4.5 },
} as const;

/**
 * The dryer's latch panel, left of the opening: a cover let into the well's
 * wall and following it, a fine seam round it (GE's picture of the door open,
 * through a camera fitted to its console, its cabinet and the open door's
 * edge, 3 px rms, 1.2 mm; mm from the door's middle). Its outer edge runs
 * along the rim, an arc of radius `r` about `cy` above the middle; its ends
 * lie on the radii `half` degrees above and below level; its inner edge is
 * upright at `x`. `corner` rounds the outer corners, `inner` the inner ones.
 * Fitted to 130 points along the seam (0.5 mm rms), but for `x`: GE's is at
 * −246.6, and 2 mm further out here, to leave a strip of white between it and
 * the gray lip, whose edge GE's has a few mm further in than this model's.
 * It lies `recess` mm under the wall, in a bevel `lip` wide, wider (`foot`)
 * round its bottom end. On it are two screws and, between them, the strike
 * the door's catch closes on.
 */
export const DRYER_STRIKE = {
  cy: 4.2,
  r: 314,
  half: 27.3,
  x: -248.6,
  corner: 15,
  inner: 11,
  recess: 2.5,
  lip: 2.5,
  foot: 8,
  /** Half the seam's width. */
  seam: 0.6,
  screws: { x: -270.6, y: [21, -14.8], r: 6.4, head: 5.4 },
  slot: { x: -262.5, y: 2.2, w: 14.2, h: 10.6 },
} as const;

/**
 * The dryer's catch, on the slope round the edge of the door's liner: a small
 * steel latch let into it (`y`, `z`: its middle; `w` long up the slope), and in
 * front of it two covers flush with the slope, from `coverZ` to the seam and
 * `inner` to `outer` mm above and below `coverY`. `seams` are the ends of the
 * shell's section there. Heights from the door's middle, from GE's picture of
 * the door open.
 */
export const DRYER_CATCH = { y: -6.5, z: 28.9, w: 7.5, h: 12, coverY: -7.5, coverZ: 30.7, inner: 34.6, outer: 58.7, seams: [99, -113] } as const;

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
