import { makeCamera, type Camera, type V3 } from '../../shared/space';

/**
 * The two Sonos speakers as 3D models in millimetres: x to the right (as you
 * face the speaker), y up, z toward you. The origin is on the tabletop under
 * the middle of the speaker.
 *
 * Every number here is used twice: by the shader that ray-marches the scene
 * (gl.ts) and by the overlays drawn over it (the lights and the sound), which
 * use project() to land on the same pixels.
 *
 * Sources: Sonos's specifications (One: 161.45 × 119.7 × 119.7 mm; Era 300:
 * 185 × 260 × 160 mm, its height and depth swapped back) and its product
 * renders, measured in pixels: the One's front, top, bottom and back, the Era
 * 300's front, side, top, back and bottom. See SONOS_REFS for how close the
 * models come to them.
 */
export type { V3 };

export type SpeakerKind = 'one' | 'era300';

/**
 * The Sonos One (and One SL): a box with rounded corners in plan (a
 * superellipse, |x|³ + |z|³), a flat top with a nearly sharp edge, and a base
 * that rolls in under it. A solid band runs round the top with the wordmark at
 * the front; the grille wraps round everything under it, down to a seam above
 * the base, with a solid strip down the back. The top is the touch panel.
 */
export const ONE = {
  /** Half the width and depth. */
  half: 119.7 / 2,
  /** The plan's superellipse exponent (the top photo: 3.05 near the corners, 2.8 mid-side). */
  n: 3,
  h: 161.45,
  /** The top edge's radius: nearly sharp. */
  topR: 1,
  /** The base: under a seam this high, the sides roll in to the flat base, this far in. */
  baseH: 8,
  baseIn: 13.3,
  /** The solid band round the top (to the seam), and the grille's slots: the first row's centre below the top, the last one's above the table. */
  band: 16.1,
  slotsTop: 19.5,
  slotsBottom: 12,
  /** The grille's slots: horizontal, in rows (pitch along a row, rows apart, slot size); every other row shifted half a pitch. */
  hole: { px: 2.66, py: 1.33, w: 1.8, h: 0.54 },
  /** The back's unperforated strip down the middle (half its width). */
  backStrip: 21.45,
  /** SONOS on the front band (centre height, width, cap height). */
  logo: { y: 161.45 - 7.9, w: 26, h: 5 },
  /** The touch panel (z negative is toward the back). */
  top: {
    /** The ring of dots (0.8 mm): radius, how many a full circle would have (one every 6°), and the gaps at 3 and 9 o'clock (degrees each side of the x axis). */
    ring: { r: 36.5, n: 60, gap: 24, dot: 0.4 },
    /** The status light: a short bar behind play/pause. */
    led: { z: -14.8, w: 6.6, h: 1.05 },
    /** The microphone's light (the ring's dot at 12 o'clock) and its icon behind it. */
    micLed: { z: -36.5, r: 0.65 },
    mic: { z: -45.8 },
    /** Play/pause at the centre (its width); volume down and up left and right (2 × 2 dots, this far apart). */
    play: { w: 4.8 },
    vol: { x: 36.7, d: 2 },
  },
} as const;

/**
 * The Sonos Era 300: an hourglass lying on its side, 260 mm wide and 185 mm
 * tall at its ends. (Sonos's spec sheets swap its height and depth, giving
 * 160 × 260 × 185 mm: a Sonos employee confirmed the swap on Sonos's
 * community forum, and every render agrees.) Its cross-section is a
 * superellipse with a different exponent across and down,
 * |x/a|^3.4 + |y/b|^1.9 = 1: rounder at the sides and flatter on top than an
 * ellipse, the "race track" reviewers see. Measured on Sonos's end-on render,
 * that's within 0.22 mm rms of the outline. The section narrows in straight
 * lines from the flat back to a waist 100 mm in front of it, then flares to
 * the front rim 60 mm on. The front face, the grille, bulges 10 mm.
 *
 * The rear part is perforated, apart from the back plate and a strip down the
 * middle of the underside. A smooth band runs from the waist to the front,
 * with the touch controls on top. It stands on two rubber bars.
 */
export const ERA = {
  /** The cross-section's exponents, across and down. */
  p: 3.4,
  q: 1.9,
  /** z of the back, the waist and the front rim. */
  zs: [-85, 15.3, 75] as const,
  /** Half-widths and half-heights there (the waist is 94 % as wide and 90.5 % as tall as the ends). */
  a: [130, 122.4, 130] as const,
  b: [92.4, 83.7, 92.4] as const,
  /** How far the front grille bulges past its rim (in profile 1 − s², s from its middle out). */
  dome: 9.95,
  /** The back's and the front rim's edges. */
  rimR: 1,
  /** Height of the cross-section's middle: the feet hold the ends 4 mm up. */
  cy: 4 + 92.4,
  /** The two rubber bars underneath: length, width, and their z. */
  feet: { w: 84.6, d: 8.9, z: [-70.4, 60.8] as const },
  /** The rear shell's holes: a square grid (pitch, hole radius). */
  hole: { p: 1.4, r: 0.4 },
  /** The front grille's holes: in rings following its rim, staggered (pitch along a ring, rings apart, hole radius, the first ring in from the rim). */
  faceHole: { p: 1.35, ring: 1.3, r: 0.42, first: 3.7 },
  /** The smooth strip down the middle of the underside (half its width). */
  bottomStrip: 45,
  /** The status light: on the grille's centreline, 8 mm under its top edge (height, radius). */
  led: { y: 4 + 92.4 * 2 - 8, r: 0.5 },
  /** SONOS, raised, reading down the grille from 13 mm under its top edge (centre height, length, cap height). */
  logo: { y: 4 + 92.4 * 2 - 13 - 17, len: 34, h: 7 },
  /** The touch controls on the band's top (z, toward the front): measured on Sonos's top render through its fitted camera. */
  top: {
    /** The voice light (the middle) between two pinholes, probably microphones. */
    dots: { z: 19, x: 20.1 },
    /** The voice button (a speech bubble). */
    voice: { z: 26 },
    /** The volume slider: a groove across (half-length, half-width), − near its left end and + near its right. */
    slider: { z: 45.3, hl: 43, hw: 4.9, marks: 38.2 },
    /** Previous, play/pause, next. */
    transport: { z: 62.8, x: 36 },
    /** Two more pinholes, in front of those. */
    dots2: { z: 69.6, x: 20.1 },
  },
} as const;

/** The half-sizes of the Era 300's cross-section at z. */
export function eraSection(z: number): [number, number] {
  const [z0, z1, z2] = ERA.zs;
  const i = z <= z1 ? 0 : 1;
  const t = i === 0 ? (z - z0) / (z1 - z0) : (z - z1) / (z2 - z1);
  const k = Math.max(0, Math.min(1, t));
  return [ERA.a[i] + (ERA.a[i + 1] - ERA.a[i]) * k, ERA.b[i] + (ERA.b[i + 1] - ERA.b[i]) * k];
}

/** Height of the Era 300's top surface above x at z. */
export function eraTopY(x: number, z: number): number {
  const [a, b] = eraSection(z);
  return ERA.cy + b * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(x) / a), ERA.p)), 1 / ERA.q);
}

// ---- cameras -------------------------------------------------------------------------------------

/** Stage viewBox of the card. */
export const VB: [number, number] = [400, 300];

/**
 * The card's cameras: a little from the left and above, as Sonos photographs
 * them, the speaker to the right of the stage to leave the left for what's
 * playing. From here the One's touch panel and its lights show, and the Era
 * 300's front face with its light and, from a little higher, the controls and
 * the voice light on its band.
 */
export const STAGE_CAMS: Record<SpeakerKind, Camera> = {
  one: makeCamera({ target: [0, 78, 0], azimuth: -24, elevation: 16, distance: 1500, scale: 1.18, at: [282, 150] }),
  era300: makeCamera({ target: [0, 94, 0], azimuth: -28, elevation: 24, distance: 1800, scale: 0.7, at: [278, 162] }),
};

/** The tabletop's front edge (z) and the wall behind (z). */
export const TABLE_FRONT = 175;
export const WALL_Z = -260;

/**
 * Sonos's product renders and the cameras that reproduce them, for
 * scripts/trace.mjs. Each camera was fitted to the render's silhouette (its
 * alpha); through it the model and the render cover this share of the same
 * pixels (intersection over union):
 *
 *  - one-front: sonos-one_white_front_level.png, 1628 × 2268, a level camera
 *    814 mm from the front: 99.28 %. The wordmark, the band's seam and the
 *    grille's first row land within 2 px (0.15 mm).
 *  - one-top: sonos-one_white_top_down.png, 4000 × 3999, straight down: 99.31 %.
 *  - one-3q: sonos-one_white_3q_front-left_high.png, 1514 × 2232: 98.15 %.
 *  - era-front: era300-black-front-straight-on.png, 1800 × 1800, level: 99.74 %.
 *  - era-side: era300-black-side-profile-front-faces-right.png, 1280 × 1280: 99.56 %
 *    (the raised SONOS letters stand proud of the grille's dome; the model's don't).
 *  - era-top: era300-black-top-down-front-at-bottom.png, 1880 × 1880, 1.3 m
 *    above: 99.74 %. The touch controls were measured through this camera.
 *  - era-back: era300-black-back-straight-on-ports.png, 1880 × 1880: 99.53 %.
 *  - era-3q: era300-black-3q-front-left-from-above.png, 1800 × 1800: 98.89 %.
 */
export const SONOS_REFS: Record<string, { w: number; h: number; kind: SpeakerKind; cam: Camera }> = {
  'one-front': {
    w: 1628,
    h: 2268,
    kind: 'one',
    cam: makeCamera({ target: [0, 80.7, 0], azimuth: 0.18, elevation: 0, roll: -0.05, distance: 873.5, scale: 12.406, at: [815.41, 1116.35] }),
  },
  'one-top': {
    w: 4000,
    h: 3999,
    kind: 'one',
    cam: makeCamera({ target: [0, ONE.h, 0], azimuth: -0.31, elevation: 89.5, roll: 0.39, distance: Infinity, scale: 32.906, at: [2000.24, 1978.71] }),
  },
  'one-3q': {
    w: 1514,
    h: 2232,
    kind: 'one',
    cam: makeCamera({ target: [0, 80.7, 0], azimuth: -42.93, elevation: 37.08, roll: 0.39, distance: 5772, scale: 10.183, at: [755.4, 1107.77] }),
  },
  'era-front': {
    w: 1800,
    h: 1800,
    kind: 'era300',
    cam: makeCamera({ target: [0, 96.4, 0], azimuth: 1.91, elevation: 1.27, roll: -0.07, distance: 2052.6, scale: 6.67, at: [915.13, 876.3] }),
  },
  'era-side': {
    w: 1280,
    h: 1280,
    kind: 'era300',
    cam: makeCamera({ target: [0, 96.4, 0], azimuth: -91.07, elevation: 3.36, roll: -0.53, distance: 3073.5, scale: 6.64, at: [641.78, 627.71] }),
  },
  'era-top': {
    w: 1880,
    h: 1880,
    kind: 'era300',
    cam: makeCamera({ target: [0, 188.8, 0], azimuth: 0.47, elevation: 89.5, roll: -0.48, distance: 1297.3, scale: 7.658, at: [940.17, 953.47] }),
  },
  'era-back': {
    w: 1880,
    h: 1880,
    kind: 'era300',
    cam: makeCamera({ target: [0, 96.4, 0], azimuth: 181.76, elevation: 0.93, roll: 0.15, distance: 1855.1, scale: 6.887, at: [957.58, 923.54] }),
  },
  'era-3q': {
    w: 1800,
    h: 1800,
    kind: 'era300',
    cam: makeCamera({ target: [0, 96.4, 0], azimuth: -44.36, elevation: 35.9, roll: -0.17, distance: 4984.7, scale: 6.162, at: [928.35, 905.57] }),
  },
};
