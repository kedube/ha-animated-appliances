import { makeCamera, type Camera, type V3 } from '../../shared/space';

/**
 * The Marantz NA6006 network audio player as a 3D model in millimetres: x to
 * the right (as you face its front), y up, z toward you. The origin is on the
 * tabletop under the middle of the body.
 *
 * Every number here is used twice: by the shader that ray-marches the scene
 * (gl.ts) and by the overlay drawn over it (the printing, the display and the
 * lights, render.ts), which uses project() to land on the same pixels.
 *
 * Sources: the dimensions drawing in Marantz's manual (440 wide, 91 tall on
 * 15 mm feet, 329 deep; front, top and side views, measured at 2.18 px a mm)
 * for the body, the curve of the side cheeks in plan and the feet; Marantz's
 * straight-on studio photo of the silver-gold player (2000 × 602, 4.39 px a mm
 * across the front panel) for where everything on the front is; and photos of
 * the player from closer for the shapes of the display window, the controls
 * and the feet. See NA_REFS for how close the model comes to Marantz's photos.
 */
export type { V3 };

/** The front of the panel and of the case behind the front (z). */
export const Z_FRONT = 164.5;
export const Z_CASE = Z_FRONT - 28.9;
export const Z_REAR = Z_FRONT - 329;

export const NA = {
  /** Half the width. */
  half: 220,
  /** The body's bottom (on its feet) and top. */
  y0: 15,
  y1: 106,
  /**
   * The front: a brushed aluminium panel across the middle (half its width),
   * between two cheeks of satin aluminium that curve forward in plan from the
   * case's corners (cheekZ) to the panel. Next to the panel each cheek steps
   * back `notch` mm over its last `notchW` mm.
   */
  panelHalf: 125,
  notch: 3.4,
  notchW: 12,
  /** The cheeks' and the case's edges' radius; the cheeks' top front edge is rounder. */
  edgeR: 1.2,
  cheekTopR: 3,
  /**
   * The feet: turned aluminium discs (radius, height) under a dark collar, at
   * x = ±170 and these z (45 mm from the back and 59 from the front).
   */
  foot: { x: 170, r: 28, h: 12.4, collar: 22, zs: [Z_REAR + 44.5, Z_FRONT - 59] as const },
  /**
   * The display window, a pocket in the panel (x, then y from its bottom to
   * its top): its floor is a polished chamfer (`sill` mm tall), over which the
   * black glass leans back, its bottom edge `out` mm proud of the panel and
   * its top `back` mm inside, under the pocket's dark top.
   */
  window: { half: 68.2, y0: 28.5, y1: 80.7, sill: 3.7, glass0: 32.4, glass1: 78.2, out: 2.2, back: 2.0, depth: 7 },
  /**
   * The two control rings (the cursor keys round ENTER on the left; play,
   * pause, stop and skip round play on the right): turned aluminium, their
   * centre, outer radius, the groove round them, the centre button's radius
   * and the gap round it. They stand `proud` mm off the panel.
   */
  ring: { x: 93.6, y: 70.1, r: 14.8, groove: 0.8, button: 6.5, gap: 0.45, proud: 2.6 },
  /** BACK and INPUT: small round buttons (x, y, radius) in a bezel. */
  back: { x: -104.4, y: 45.9, r: 2.3, bezel: 3.4 },
  input: { x: -83.5, y: 45.9, r: 2.3, bezel: 3.4 },
  /**
   * The USB port: the panel's opening (w × h at the face round its centre, its corners rounded r) and the
   * plated shell in it, `inW` × `inH` inside, its front edge flared out to the opening's edge. The black
   * tongue fills the shell's top half, from its centre up `tongue` mm, and is set `tongueIn` mm back.
   */
  usb: { x: -93.6, y: 31.38, w: 13.7, h: 6.0, r: 0.9, inW: 12.7, inH: 5.0, tongue: 1.7, tongueIn: 1.3 },
  /**
   * The headphone socket: the panel's hole (radius `hole`), a black rubber grommet in it, and in that the
   * socket's chromed tube, its lip rounded, from the plug's hole (`r`, a 6.35 mm plug) out to `tube`.
   */
  phones: { x: 79.27, y: 31.54, r: 3.25, tube: 4.95, hole: 5.53 },
  /**
   * The LEVEL knob (the headphones' volume): the panel's hole, its edge a polished bevel from `hole` at the
   * face to a well (radius `well`) `bevel` mm in; the well `deep` mm deep, its floor black; a domed, chromed
   * flange on the floor (radius `flange`, its top `flangeIn` mm behind the face); and the knob on it,
   * radius `r`, its bead-blasted face `h` mm out from the panel.
   */
  level: { x: 108.07, y: 31.63, r: 3.0, hole: 6.57, well: 5.7, bevel: 0.5, deep: 2.0, flange: 4.75, flangeIn: 0.6, h: 5.5 },
  /** The power button on the left cheek: its bevelled ring and the button; the power light above it. */
  power: { x: -151.2, y: 32.1, r: 7.1, ring: 9.9 },
  powerLed: { x: -151.2, y: 47.4, r: 0.7 },
} as const;

/**
 * How far in front of the case (mm) a cheek's front is at |x| = ax: an arc
 * fitted to the drawing's plan view (within 0.25 mm), flat for the last few
 * millimetres before the notch, which steps back to the panel.
 */
export function cheekFront(ax: number): number {
  const C = NA;
  if (ax < C.panelHalf) return Z_FRONT - Z_CASE;
  const apex = 141.7;
  if (ax < C.panelHalf + C.notchW) {
    // the notch: flat beside the panel, then a cove back up to the cheek's front
    const c = C.panelHalf + C.notchW - C.notch;
    if (ax <= c) return 28.2 - C.notch;
    const d = ax - c;
    return 28.2 - Math.sqrt(Math.max(0, C.notch * C.notch - d * d));
  }
  if (ax < apex) return 28.2;
  const u = (ax - apex) / 78;
  return 28.2 - 24.85 * u * u + 4.32 * u * u * u;
}

/** A point on a cheek's front at (x, y) and the outward normal there (x right). */
export function onCheek(x: number, y: number): { p: V3; n: V3 } {
  const ax = Math.abs(x);
  const e = 0.5;
  const dz = (cheekFront(ax + e) - cheekFront(ax - e)) / (2 * e);
  const s = Math.sign(x) || 1;
  const n: V3 = [-dz * s, 0, 1];
  const l = Math.hypot(n[0], n[2]);
  return { p: [x, y, Z_CASE + cheekFront(ax)], n: [n[0] / l, 0, n[2] / l] };
}

/** The power button's centre on the left cheek, the cheek's normal there and the tangent across it (to the right). */
export const POWER_AT = (() => {
  const { p, n } = onCheek(NA.power.x, NA.power.y);
  const t: V3 = [n[2], 0, -n[0]];
  return { p, n, t };
})();

/**
 * The display's glass, which leans back: its bottom front edge (o), the
 * direction up it, its normal and its length up the slope.
 */
export const GLASS = (() => {
  const W = NA.window;
  const dy = W.glass1 - W.glass0;
  const dz = -W.back - W.out;
  const len = Math.hypot(dy, dz);
  const up: V3 = [0, dy / len, dz / len];
  const n: V3 = [0, -up[2], up[1]];
  const o: V3 = [0, W.glass0, Z_FRONT + W.out];
  return { o, up, n, len };
})();

/** The point on the glass's front at height y (and x), with its offset off it along the normal. */
export function onGlass(x: number, y: number, off = 0.05): V3 {
  const s = (y - GLASS.o[1]) / GLASS.up[1];
  return [x, y + GLASS.n[1] * off, GLASS.o[2] + GLASS.up[2] * s + GLASS.n[2] * off];
}

// ---- cameras -------------------------------------------------------------------------------------

/** Stage viewBox of the card. */
export const VB: [number, number] = [400, 300];

/**
 * The card's camera: straight on, 1.76 m from the front and 5.6° above, where
 * Marantz's studio photo was taken (NA_REFS.front, the camera the model was
 * fitted to, levelled and centred). The player is across the lower half of
 * the stage (x 18–382, y 169–269 of 400 × 300), so the wall above it is free
 * for what's playing: the whole front, the top a narrow band.
 */
export const STAGE_CAM: Camera = makeCamera({ target: [0, 60, Z_FRONT], azimuth: 0, elevation: 5.6, distance: 1760, scale: 0.8252, at: [200, 223.48] });

/** The tabletop's front edge (z) and the wall behind (z). */
export const TABLE_FRONT = 400;
export const WALL_Z = -300;

/**
 * Marantz's pictures of the player and the cameras that reproduce them, for
 * scripts/trace.mjs, with how well the model matches them.
 */
export const NA_REFS: Record<string, { w: number; h: number; cam: Camera }> = {
  // Marantz's straight-on studio photo (2000 × 602, 4.39 px/mm at the panel), silver-gold, taken from
  // 1.76 m and 5.6° above. The camera is fitted to 18 points on the front (the rings, BACK and INPUT and
  // their buttons, the USB socket and 5V/1A, PHONES and LEVEL and their sockets, the window's corners, the
  // logo, its line and star, the panel's bottom edge) and the top's two back corners: the front's land
  // 0.13 mm from the photo's on average (rms 0.7 px), none more than 0.35 mm, the back corners within
  // 2.3 px. (The USB socket, PHONES and LEVEL are where rectangles and circles fitted to their edges in
  // the photo put them, to 0.05 mm; their insides follow closer photos.) The model covers the same pixels as the player's body (its top and front) to 98.2 %, its
  // feet reach the same row ±1 px; the top's sides lie within about 1 mm. The window's opening measures
  // 135.0 × 47.8 mm to the photo's 135.9 × 47.8 (its dark part), the display's three lines, the logo and
  // the labels land within 3 px (0.7 mm) of the photo's and are as wide to 2 px, the display's strokes
  // 0.4–0.7 mm to its 0.4–0.75.
  front: {
    w: 2000,
    h: 602,
    cam: makeCamera({ target: [0, 60, Z_FRONT], azimuth: 0.143, elevation: 5.591, roll: 0.062, distance: 1757.8, scale: 4.394, at: [1003.9, 330.68] }),
  },
};
