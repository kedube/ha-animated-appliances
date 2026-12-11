/*
 * The lock renderer, carried over from Door Lock Card (github.com/kedube/ha-door-lock-card).
 *
 * A lock is not a picture here. Every part is a signed-distance shape with an
 * edge profile, which gives each pixel a height; the surface that results is
 * lit by a small studio rig. That is what makes bevels catch the light, keeps
 * reflections in place while a thumbturn rotates beneath them, and lets any
 * finish render at any size without image files.
 */
import { msg } from '../../i18n';

/* ------------------------------------------------------------------ */
/* Catalog: finishes and lock types                                    */
/* ------------------------------------------------------------------ */

/**
 * How a finish answers light, in linear values. `f0` is the mirror
 * reflectance (the metal's colour); `alb` is the diffuse colour and marks a
 * painted or coated finish; `brush` is how strongly a brushed grain smears
 * highlights; `coat` is a thin glossy top coat; `wear` is the metal showing
 * through on the edges.
 */
export interface FinishSpec {
  label?: string;
  alb?: number[];
  f0: number[];
  rough: number;
  brush?: number;
  grain?: number;
  coat?: number;
  wear?: number[];
  torch?: number;
}

// The labels are the editor's words (msg: it translates them where it shows them).
export const FINISHES: Record<string, FinishSpec> = {
  matte_black: { label: msg('Matte black'), alb: [0.019, 0.0193, 0.0205], f0: [0.04, 0.04, 0.043], rough: 0.46, grain: 0.05, coat: 0.006 },
  satin_nickel: { label: msg('Satin nickel'), f0: [0.64, 0.6, 0.53], rough: 0.4, brush: 0.75, grain: 0.1 },
  satin_chrome: { label: msg('Satin chrome'), f0: [0.6, 0.62, 0.65], rough: 0.34, brush: 0.75, grain: 0.09 },
  bright_chrome: { label: msg('Bright chrome'), f0: [0.8, 0.81, 0.83], rough: 0.05 },
  aged_bronze: { label: msg('Aged bronze'), f0: [0.07, 0.042, 0.028], rough: 0.42, brush: 0.2, grain: 0.07, wear: [0.42, 0.21, 0.09], coat: 0.012 },
  polished_brass: { label: msg('Polished brass'), f0: [0.93, 0.7, 0.3], rough: 0.06 },
  satin_brass: { label: msg('Satin brass'), f0: [0.8, 0.62, 0.32], rough: 0.4, brush: 0.75, grain: 0.1 },
  black_stainless: { label: msg('Black stainless'), f0: [0.115, 0.115, 0.125], rough: 0.3, brush: 0.85, grain: 0.1 },
  white: { label: msg('White'), alb: [0.6, 0.6, 0.59], f0: [0.045, 0.045, 0.045], rough: 0.3, coat: 0.05 },
};

export type LockType = 'level_lock_pro' | 'level_lock_plus' | 'schlage_encode_plus' | 'deadbolt';
export type LockView = 'exterior' | 'interior';

/** The lock types with a model of their own. */
type DrawnType = Exclude<LockType, 'level_lock_plus'>;

/** The model a lock type is drawn as: the Level Lock+ looks the same as the Lock Pro, so it is drawn as one. */
export function drawnAs(type: LockType): DrawnType {
  return type === 'level_lock_plus' ? 'level_lock_pro' : type;
}

export interface LockTypeInfo {
  label: string;
  styles: Record<string, string>;
  finish: string;
  view: LockView;
}

// Product names stay as they are; the editor translates the rest (msg) where it shows them.
const LEVEL: LockTypeInfo = {
  label: 'Level Lock Pro',
  styles: { round: msg('Round') },
  finish: 'matte_black',
  view: 'interior',
};

export const LOCK_TYPES: Record<LockType, LockTypeInfo> = {
  level_lock_pro: LEVEL,
  level_lock_plus: { ...LEVEL, label: 'Level Lock+' },
  schlage_encode_plus: {
    label: 'Schlage Encode Plus',
    styles: { century: msg('Century (modern)'), camelot: msg('Camelot (traditional)') },
    finish: 'matte_black',
    view: 'exterior',
  },
  deadbolt: {
    label: msg('Generic deadbolt'),
    styles: { round: msg('Round rose'), square: msg('Square rose') },
    finish: 'satin_nickel',
    view: 'interior',
  },
};

const TYPE_ALIASES: Record<string, LockType> = {
  level: 'level_lock_pro',
  level_lock: 'level_lock_pro',
  level_pro: 'level_lock_pro',
  level_plus: 'level_lock_plus',
  schlage: 'schlage_encode_plus',
  schlage_encode: 'schlage_encode_plus',
  encode: 'schlage_encode_plus',
  encode_plus: 'schlage_encode_plus',
  generic: 'deadbolt',
};

export function normalizeType(t: unknown): LockType | null {
  // "Level Lock+" → level_lock_plus
  const key = String(t || '')
    .toLowerCase()
    .replace(/\+/g, '_plus')
    .replace(/[\s_-]+/g, '_');
  if (key in LOCK_TYPES) return key as LockType;
  return TYPE_ALIASES[key] || null;
}

/* ------------------------------------------------------------------ */
/* Lock renderer                                                       */
/* ------------------------------------------------------------------ */

export const ART = 220; // the art box is ART × ART units with the lock at its centre
export const HALF = ART / 2;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v: number) => {
  v = v < 0 ? 0 : v > 1 ? 1 : v;
  return v * v * (3 - 2 * v);
};

/* ----- shapes: signed distance, negative inside ----- */

type Sdf = (x: number, y: number) => number;
type Point = [number, number];

const sdCircle = (x: number, y: number, r: number) => Math.sqrt(x * x + y * y) - r;

const sdBox = (x: number, y: number, hw: number, hh: number, r: number) => {
  const qx = Math.abs(x) - hw + r;
  const qy = Math.abs(y) - hh + r;
  const ox = qx > 0 ? qx : 0;
  const oy = qy > 0 ? qy : 0;
  return Math.sqrt(ox * ox + oy * oy) + Math.min(Math.max(qx, qy), 0) - r;
};

// Stadium standing on end: a segment from (0,-half) to (0,half), grown by r.
const sdCapsule = (x: number, y: number, half: number, r: number) => {
  const dy = y - (y < -half ? -half : y > half ? half : y);
  return Math.sqrt(x * x + dy * dy) - r;
};

/**
 * Signed distance to an outline that is symmetric left to right. `half`
 * lists its right-hand side from the top centre to the bottom centre;
 * `soft` grows the shape, which rounds its corners.
 */
function sdOutline(half: Point[], soft: number): Sdf {
  const n = half.length;
  const X = Float64Array.from(half, (p) => p[0]);
  const Y = Float64Array.from(half, (p) => p[1]);
  return (x, y) => {
    x = Math.abs(x);
    let best = 1e9;
    let inside = false;
    for (let i = 1; i < n; i++) {
      const xj = X[i - 1];
      const yj = Y[i - 1];
      const xi = X[i];
      const yi = Y[i];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
      const ex = xi - xj;
      const ey = yi - yj;
      const wx = x - xj;
      const wy = y - yj;
      const len = ex * ex + ey * ey;
      const t = len > 0 ? clamp01((wx * ex + wy * ey) / len) : 0;
      const dx = wx - ex * t;
      const dy = wy - ey * t;
      const q = dx * dx + dy * dy;
      if (q < best) best = q;
    }
    return (inside ? -1 : 1) * Math.sqrt(best) - soft;
  };
}

// Where two shapes overlap, with the corner between them rounded by r.
const both = (d1: number, d2: number, r: number) => {
  const u = d1 + r;
  const v = d2 + r;
  return Math.min(Math.max(u, v), 0) + Math.sqrt((u > 0 ? u * u : 0) + (v > 0 ? v * v : 0)) - r;
};

/* ----- edge profiles: height at distance d from the outline ----- */
// Both rise over `w` units to height `t`. Outside the shape the surface
// falls away steeply, so the silhouette picks up grazing light.

const bevel = (d: number, w: number, t: number) => (d >= 0 ? -3 * d : d <= -w ? t : (-d / w) * t);

const fillet = (d: number, w: number, t: number) => {
  if (d >= 0) return -3 * d;
  if (d <= -w) return t;
  const u = 1 + d / w;
  return t * Math.sqrt(1 - u * u);
};

// Height on the bevel between two nested outlines: `lo` at the outer one,
// `hi` on and inside the inner one. Corners come out mitred, like a frame.
const loft = (dOuter: number, dInner: number, lo: number, hi: number) => {
  if (dInner <= 0) return hi;
  const t = -dOuter / (dInner - dOuter);
  return lo + (hi - lo) * (t + 0.28 * t * (1 - t)); // a touch convex, so a reflection travels across it
};

/* ----- noise, for brushed grain ----- */

const hash2 = (ix: number, iy: number) => {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

const vnoise = (x: number, y: number) => {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
};

// u runs across the brush lines, v along them. Result is -1..1.
const streak = (u: number, v: number) => (vnoise(u * 2.3, v * 0.045) * 0.6 + vnoise(u * 0.8 + 17.3, v * 0.02 + 5.1) * 0.4) * 2 - 1;
const speckle = (x: number, y: number) => vnoise(x * 2.9, y * 2.9) * 2 - 1;

/* ----- materials ----- */

const toLinear = (v: number) => {
  v /= 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
};

interface Material {
  ar: number;
  ag: number;
  ab: number;
  fr: number;
  fg: number;
  fb: number;
  r2: number;
  ihw: number;
  fmax: number;
  k: number;
  iat2: number;
  iab2: number;
  grain: number;
  coat: number;
  wear: number;
  wr: number;
  wg: number;
  wb: number;
  pe: number;
  pk: number;
  pr: number;
  pg: number;
  pb: number;
}

function material(o: FinishSpec): Material {
  const rough = o.rough;
  const f0 = o.f0;
  const alb = o.alb || [0, 0, 0];
  const peak = Math.max(f0[0], f0[1], f0[2], 0.001);
  const metal = !o.alb;
  return {
    ar: alb[0],
    ag: alb[1],
    ab: alb[2],
    fr: f0[0],
    fg: f0[1],
    fb: f0[2],
    r2: rough * rough * 0.9,
    ihw: 0.5 / (0.2 + rough * 0.85), // how sharp the ceiling/floor line reflects
    fmax: 1 - rough * 0.75,
    k: o.brush || 0,
    iat2: 1 / Math.pow(0.07 + rough * 0.14, 2),
    iab2: 1 / (0.62 * 0.62),
    grain: o.grain || 0,
    coat: o.coat || 0,
    wear: o.wear ? 1 : 0,
    wr: o.wear ? o.wear[0] : 0,
    wg: o.wear ? o.wear[1] : 0,
    wb: o.wear ? o.wear[2] : 0,
    // response to the pointer "torch"
    pe: rough < 0.12 ? 6 : rough < 0.37 ? 4 : 3,
    pk: o.torch !== undefined ? o.torch : rough < 0.12 ? 0.9 : metal ? 0.55 : 0.3,
    pr: metal ? f0[0] / peak : 1,
    pg: metal ? f0[1] / peak : 1,
    pb: metal ? f0[2] / peak : 1,
  };
}

type MatName = 'body' | 'trim' | 'glass' | 'gloss' | 'cover' | 'screen';
const MAT_ID: Record<MatName, number> = { body: 1, trim: 2, glass: 3, gloss: 4, cover: 5, screen: 6 };
const PIT = 0.004; // the dark inside of a keyway
const BRASS = [0.3, 0.17, 0.045]; // the first pin, seen at the foot of the keyway

export type Materials = Record<MatName, Material> & { list: Array<Material | null> };

export function materialsFor(fin: FinishSpec): Materials {
  const body = material(fin);
  const trim = material({ ...fin, rough: fin.rough * 0.88 });
  const glass = material({ alb: [0.003, 0.0032, 0.004], f0: [0.026, 0.028, 0.033], rough: 0.05, torch: 0.34 });
  const gloss = material({ alb: [0.006, 0.006, 0.007], f0: [0.05, 0.051, 0.055], rough: 0.14, torch: 0.5 });
  // Schlage's black battery cover and the face of its touchscreen.
  const cover = material({ alb: [0.019, 0.0193, 0.0205], f0: [0.04, 0.04, 0.043], rough: 0.46, grain: 0.05, coat: 0.006 });
  const screen = material({ alb: [0.0042, 0.0044, 0.005], f0: [0.02, 0.021, 0.024], rough: 0.24, torch: 0.3 });
  return { body, trim, glass, gloss, cover, screen, list: [null, body, trim, glass, gloss, cover, screen] };
}

export const customFinish = (rgb: number[]): FinishSpec => {
  const c = rgb.map(toLinear);
  return { f0: c.map((v) => v * 0.86 + 0.035), rough: 0.36, brush: 0.6, grain: 0.08 };
};

/* ----- lighting ----- */

const unit = (x: number, y: number, z: number): [number, number, number] => {
  const l = Math.hypot(x, y, z);
  return [x / l, y / l, z / l];
};

// x right, y down, z towards the viewer.
const RIG = [
  { at: [-0.52, -0.64, 0.57], c: [4.3, 4.25, 4.15], size: 0.045, diff: 0.62, aniso: 0.5 }, // key softbox, upper left
  { at: [0.88, -0.1, 0.46], c: [1.3, 1.42, 1.6], size: 0.02, diff: 0.18, aniso: 0.6 }, // cool strip, right
  { at: [0.05, -0.93, 0.36], c: [2.3, 2.3, 2.35], size: 0.07, diff: 0.12, aniso: 0.3 }, // overhead softbox
  { at: [-0.2, 0.86, 0.47], c: [0.26, 0.25, 0.25], size: 0.2, diff: 0.08, aniso: 0.3 }, // bounce from below
].map((l) => {
  const d = unit(l.at[0], l.at[1], l.at[2]);
  const h = unit(d[0], d[1], d[2] + 1);
  return { x: d[0], y: d[1], z: d[2], hx: h[0], hy: h[1], hz: h[2], r: l.c[0], g: l.c[1], b: l.c[2], size: l.size, diff: l.diff, aniso: l.aniso };
});
const SKY = [0.3, 0.31, 0.33];
const FLOOR = [0.04, 0.04, 0.041];
const AMBIENT = 0.1;
const PERSP = 0.2 / HALF;
const SHADOW_X = 0.32; // shadow offset per unit of height
const SHADOW_Y = 0.55;
const TORCH_H = 58;

// shade() leaves its result (linear light) here.
let SR = 0;
let SG = 0;
let SB = 0;

function shade(m: Material, nx: number, ny: number, nz: number, x: number, y: number, tx: number, ty: number): void {
  // A flat face would reflect one colour. A little tilt that grows with
  // distance from the centre stands in for perspective and nearby lights.
  nx += x * PERSP;
  ny += y * PERSP;
  const il = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
  nx *= il;
  ny *= il;
  nz *= il;
  const rx = 2 * nz * nx;
  const ry = 2 * nz * ny;
  const rz = 2 * nz * nz - 1;

  // The room: a dim studio, lighter overhead than underfoot. Grazing
  // reflections see the wall the lock is mounted on, which is dimmer still.
  let t = 0.5 - ry * m.ihw;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  t = t * t * (3 - 2 * t);
  const wall = rz >= 0 ? 1 : 0.3 + 0.7 * smooth(1 + rz * 1.1);
  let er = (FLOOR[0] + (SKY[0] - FLOOR[0]) * t) * wall;
  let eg = (FLOOR[1] + (SKY[1] - FLOOR[1]) * t) * wall;
  let eb = (FLOOR[2] + (SKY[2] - FLOOR[2]) * t) * wall;
  let dr = AMBIENT;
  let dg = AMBIENT;
  let db = AMBIENT;
  const coat = m.coat;
  let cr = 0;
  let cg = 0;
  let cb = 0;

  // Brushed metal smears highlights across the brush lines.
  const k = tx !== 0 || ty !== 0 ? m.k : 0;
  let Tx = 0;
  let Ty = 0;
  let Tz = 0;
  let Bx = 0;
  let By = 0;
  let Bz = 0;
  if (k > 0) {
    const tn = tx * nx + ty * ny;
    Tx = tx - nx * tn;
    Ty = ty - ny * tn;
    Tz = -nz * tn;
    const tl = 1 / Math.sqrt(Tx * Tx + Ty * Ty + Tz * Tz);
    Tx *= tl;
    Ty *= tl;
    Tz *= tl;
    Bx = ny * Tz - nz * Ty;
    By = nz * Tx - nx * Tz;
    Bz = nx * Ty - ny * Tx;
  }

  for (let i = 0; i < RIG.length; i++) {
    const L = RIG[i];
    const w = L.size + m.r2;
    let s = Math.exp((rx * L.x + ry * L.y + rz * L.z - 1) / w) * Math.sqrt(L.size / w);
    if (k > 0) {
      const nh = nx * L.hx + ny * L.hy + nz * L.hz;
      if (nh > 0.05) {
        const th = Tx * L.hx + Ty * L.hy + Tz * L.hz;
        const bh = Bx * L.hx + By * L.hy + Bz * L.hz;
        s += (Math.exp(-(th * th * m.iat2 + bh * bh * m.iab2) / (nh * nh)) * L.aniso - s) * k;
      } else {
        s *= 1 - k;
      }
    }
    er += L.r * s;
    eg += L.g * s;
    eb += L.b * s;
    if (coat > 0) {
      // The clear top coat reflects the softbox sharply, whatever lies under it.
      const c = Math.exp((rx * L.x + ry * L.y + rz * L.z - 1) / (L.size + 0.02)) * coat;
      cr += L.r * c;
      cg += L.g * c;
      cb += L.b * c;
    }
    const nl = nx * L.x + ny * L.y + nz * L.z;
    if (nl > 0) {
      dr += L.r * nl * L.diff;
      dg += L.g * nl * L.diff;
      db += L.b * nl * L.diff;
    }
  }

  let f = 1 - nz;
  f = f * f * f * f * f * m.fmax;
  let fr = m.fr;
  let fg = m.fg;
  let fb = m.fb;
  if (m.wear) {
    // Aged finishes rub through to bare metal on the edges.
    let w = (1 - nz) * 2.4;
    w = w > 1 ? 1 : w;
    w *= w;
    fr += (m.wr - fr) * w;
    fg += (m.wg - fg) * w;
    fb += (m.wb - fb) * w;
  }
  SR = m.ar * dr + (fr + (1 - fr) * f) * er + cr;
  SG = m.ag * dg + (fg + (1 - fg) * f) * eg + cg;
  SB = m.ab * db + (fb + (1 - fb) * f) * eb + cb;
}

/** The pointer "torch": a small light held over (x, y) with strength k. */
export interface Torch {
  x: number;
  y: number;
  k: number;
  goalX: number;
  goalY: number;
  goal: number;
}

// Extra highlight from a small light held over (L.x, L.y): 0..1.
function glint(m: Material, nx: number, ny: number, nz: number, x: number, y: number, L: Torch): number {
  const dx = L.x - x;
  const dy = L.y - y;
  const il = 1 / Math.sqrt(dx * dx + dy * dy + TORCH_H * TORCH_H);
  const lz = TORCH_H * il;
  let c = 2 * nz * ((nx * dx + ny * dy) * il + nz * lz) - lz;
  if (c <= 0) return 0;
  for (let i = m.pe; i > 0; i--) c *= c;
  return c * lz * m.pk * L.k;
}

// Linear light → display value. Indexed by the square root so the dark
// end, where matte black lives, keeps its precision.
const TONE = (() => {
  const t = new Float32Array(4097);
  for (let i = 0; i <= 4096; i++) {
    let v = Math.pow(i / 2048, 2);
    if (v > 0.6) v = 0.6 + 0.4 * (1 - Math.exp(-(v - 0.6) / 0.4)); // soft shoulder
    t[i] = 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);
  }
  return t;
})();
const tone = (v: number) => TONE[v <= 0 ? 0 : v >= 4 ? 4096 : (Math.sqrt(v) * 2048) | 0];

let scratchH = new Float32Array(0);
let scratchD = new Float32Array(0);
const scratch = (n: number) => {
  if (scratchH.length < n) {
    scratchH = new Float32Array(n);
    scratchD = new Float32Array(n);
  }
};

/* ----- the parts a lock is made of ----- */

/** Brushed in circles around a point (r: 1), or in one direction (r: 0). */
interface Brush {
  r: number;
  x: number;
  y: number;
}

/** A part that stays still. `box` bounds its shape; `z` is how far its face stands off the door. */
interface Layer {
  box: number[];
  sdf: Sdf;
  mat: MatName;
  z: number;
  brush?: Brush;
  h: (x: number, y: number, d: number) => number;
  occ?: (x: number, y: number, d: number) => number;
  glare?: (x: number, y: number) => number;
}

/** The part that turns: a thumbturn or a key plug, drawn upright about (cx, cy). */
interface Turn {
  cx: number;
  cy: number;
  lift: number;
  rad: number;
  mat: MatName;
  brush?: Brush;
  sdf: Sdf;
  h: (x: number, y: number, d: number) => number;
  occ?: (x: number, y: number, d: number, ux: number, uy: number) => number;
  ink?: (x: number, y: number, s: number) => number;
  pin?: ((x: number, y: number, s: number) => number) | null;
}

export interface LockModel {
  layers: Layer[];
  outline?: Sdf;
  turn: Turn;
  /** Half size of the status glow on the wall, in art units. */
  halo: [number, number];
  /** SVG markup of the status ring around the lock. */
  ring: string;
  /** SVG markup drawn over the lock: the keypad legend, a status dot. */
  fx: string;
}

/** Everything that doesn't move, rendered once per size and finish. */
export interface LockBase {
  px: number;
  rgba: Uint8ClampedArray;
  nrm: Int8Array;
  mid: Uint8Array;
}

// Everything that doesn't move, plus the shadow the lock casts on the wall.
export function renderBase(model: LockModel, mats: Materials, px: number): LockBase {
  const N = px * px;
  const s = px / ART;
  const inv = ART / px;
  const acc = new Float32Array(N * 3);
  const cov = new Float32Array(N);
  const nrm = new Int8Array(N * 3);
  const mid = new Uint8Array(N);
  const layers = model.layers;

  // Front to back, so pixels hidden under another part are never shaded.
  for (let li = layers.length - 1; li >= 0; li--) {
    const L = layers[li];
    const m = mats[L.mat];
    const id = MAT_ID[L.mat];
    const br = L.brush;
    const x0 = Math.max(1, Math.floor((L.box[0] + HALF) * s) - 1);
    const y0 = Math.max(1, Math.floor((L.box[1] + HALF) * s) - 1);
    const x1 = Math.min(px - 2, Math.ceil((L.box[2] + HALF) * s) + 1);
    const y1 = Math.min(px - 2, Math.ceil((L.box[3] + HALF) * s) + 1);
    const w = x1 - x0 + 3;
    const h = y1 - y0 + 3;
    scratch(w * h);
    const H = scratchH;
    const D = scratchD;
    for (let j = 0, q = 0; j < h; j++) {
      const y = (y0 - 1 + j + 0.5) * inv - HALF;
      for (let i = 0; i < w; i++, q++) {
        const x = (x0 - 1 + i + 0.5) * inv - HALF;
        const d = L.sdf(x, y);
        D[q] = d;
        H[q] = L.h(x, y, d);
      }
    }
    for (let j = 1; j < h - 1; j++) {
      const py = y0 - 1 + j;
      const y = (py + 0.5) * inv - HALF;
      for (let i = 1; i < w - 1; i++) {
        const q = j * w + i;
        const d = D[q];
        let a = 0.5 - d * s;
        if (a <= 0) continue;
        if (a > 1) a = 1;
        const p = py * px + x0 - 1 + i;
        const rem = 1 - cov[p];
        if (rem < 0.004) continue;
        const x = (x0 - 1 + i + 0.5) * inv - HALF;

        let nx = (H[q - 1] - H[q + 1]) * 0.5 * s;
        let ny = (H[q - w] - H[q + w]) * 0.5 * s;
        const nl = 1 / Math.sqrt(nx * nx + ny * ny + 1);
        nx *= nl;
        ny *= nl;

        // Parts standing above this one shade it and darken the join.
        let occ = L.occ ? L.occ(x, y, d) : 1;
        for (let u = li + 1; u < layers.length; u++) {
          const U = layers[u];
          const lift = U.z - L.z;
          if (lift <= 0) continue;
          const far = lift * 1.2 + 5;
          if (x < U.box[0] - far || x > U.box[2] + far || y < U.box[1] - far || y > U.box[3] + far) continue;
          const pen = 0.6 + lift * 0.5;
          occ *= 1 - 0.5 * smooth(0.5 - U.sdf(x - SHADOW_X * lift, y - SHADOW_Y * lift) / (2 * pen));
          const dc = U.sdf(x, y);
          if (dc > 0) occ *= 1 - 0.34 * Math.exp(-dc / (0.6 + lift * 0.2));
        }

        let tx = 0;
        let ty = 0;
        let grain = 0;
        if (br) {
          if (br.r) {
            const bx = x - br.x;
            const by = y - br.y;
            const rr = Math.sqrt(bx * bx + by * by) + 1e-6;
            tx = -by / rr;
            ty = bx / rr;
            if (m.grain) grain = m.k ? streak(rr, (bx * 13 + by * 7) / rr) : speckle(x, y);
          } else {
            tx = br.x;
            ty = br.y;
            if (m.grain) grain = m.k ? streak(x * ty - y * tx, x * tx + y * ty) : speckle(x, y);
          }
        } else if (m.grain) {
          grain = speckle(x, y);
        }

        shade(m, nx, ny, nl, x, y, tx, ty);
        if (L.glare) {
          const glare = L.glare(x, y);
          SR += glare;
          SG += glare;
          SB += glare * 1.05;
        }
        const g = occ * (1 + grain * m.grain);
        const wgt = rem * a;
        acc[p * 3] += SR * g * wgt;
        acc[p * 3 + 1] += SG * g * wgt;
        acc[p * 3 + 2] += SB * g * wgt;
        cov[p] += wgt;
        if (!mid[p] && a > 0.5) {
          mid[p] = id;
          nrm[p * 3] = nx * 127;
          nrm[p * 3 + 1] = ny * 127;
          nrm[p * 3 + 2] = nl * 127;
        }
      }
    }
  }

  const rgba = new Uint8ClampedArray(N * 4);
  const outline = model.outline || layers[0].sdf;
  for (let py = 0, p = 0; py < px; py++) {
    const y = (py + 0.5) * inv - HALF;
    for (let pxi = 0; pxi < px; pxi++, p++) {
      const a = cov[p];
      let A = a;
      if (a < 0.996) {
        const x = (pxi + 0.5) * inv - HALF;
        const far = 0.3 * smooth(0.5 - outline(x - 2.5, y - 5.5) / 22);
        const near = 0.34 * smooth(0.5 - outline(x - 0.7, y - 1.5) / 4.4);
        A = a + (1 - a) * (far + near - far * near);
      }
      if (A < 0.003) continue;
      const o = p * 4;
      const dither = hash2(pxi, py) - 0.5;
      rgba[o] = tone(acc[p * 3] / A) + dither;
      rgba[o + 1] = tone(acc[p * 3 + 1] / A) + dither;
      rgba[o + 2] = tone(acc[p * 3 + 2] / A) + dither;
      rgba[o + 3] = A * 255;
    }
  }
  return { px, rgba, nrm, mid };
}

// The rotating part (thumbturn or key plug) and its shadow, drawn over
// `under` into `dst`. Returns the rectangle it touched.
export function paintTurn(
  dst: Uint8ClampedArray,
  under: Uint8ClampedArray,
  base: LockBase,
  model: LockModel,
  mats: Materials,
  angle: number,
  torch: Torch | null,
): [number, number, number, number] {
  const T = model.turn;
  const px = base.px;
  const s = px / ART;
  const inv = ART / px;
  const m = mats[T.mat];
  const br = T.brush;
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  const ox = SHADOW_X * T.lift;
  const oy = SHADOW_Y * T.lift;
  // The direction shadows fall, per unit of height, in the part's own frame.
  const ux = SHADOW_X * ca + SHADOW_Y * sa;
  const uy = SHADOW_Y * ca - SHADOW_X * sa;
  const pen = 0.6 + T.lift * 0.5;
  const reach = T.rad + 2;
  const x0 = Math.max(1, Math.floor((T.cx - reach + HALF) * s));
  const y0 = Math.max(1, Math.floor((T.cy - reach + HALF) * s));
  const x1 = Math.min(px - 2, Math.ceil((T.cx + reach + ox + pen + HALF) * s));
  const y1 = Math.min(px - 2, Math.ceil((T.cy + reach + oy + pen + HALF) * s));
  const w = x1 - x0 + 3;
  const h = y1 - y0 + 3;
  scratch(w * h);
  const H = scratchH;
  const D = scratchD;
  for (let j = 0, q = 0; j < h; j++) {
    const y = (y0 - 1 + j + 0.5) * inv - HALF - T.cy;
    for (let i = 0; i < w; i++, q++) {
      const x = (x0 - 1 + i + 0.5) * inv - HALF - T.cx;
      const lx = x * ca + y * sa;
      const ly = y * ca - x * sa;
      const d = T.sdf(lx, ly);
      D[q] = d;
      H[q] = T.h(lx, ly, d);
    }
  }
  for (let j = 1; j < h - 1; j++) {
    const py = y0 - 1 + j;
    const y = (py + 0.5) * inv - HALF - T.cy;
    for (let i = 1; i < w - 1; i++) {
      const q = j * w + i;
      const pxi = x0 - 1 + i;
      const o = (py * px + pxi) * 4;
      const x = (pxi + 0.5) * inv - HALF - T.cx;
      const d = D[q];
      let r = under[o];
      let g = under[o + 1];
      let b = under[o + 2];
      let alpha = under[o + 3];

      if (T.lift > 0 && alpha > 0 && d > -1) {
        const sx = x - ox;
        const sy = y - oy;
        let f = 1 - 0.36 * smooth(0.5 - T.sdf(sx * ca + sy * sa, sy * ca - sx * sa) / (2 * pen));
        if (d > 0) f *= 1 - 0.2 * Math.exp(-d / 1.5);
        r *= f;
        g *= f;
        b *= f;
      }

      let a = 0.5 - d * s;
      if (a > 0) {
        if (a > 1) a = 1;
        const lx = x * ca + y * sa;
        const ly = y * ca - x * sa;
        let nx = (H[q - 1] - H[q + 1]) * 0.5 * s;
        let ny = (H[q - w] - H[q + w]) * 0.5 * s;
        const nl = 1 / Math.sqrt(nx * nx + ny * ny + 1);
        nx *= nl;
        ny *= nl;

        let tx = 0;
        let ty = 0;
        let grain = 0;
        if (br) {
          if (br.r) {
            const rr = Math.sqrt(x * x + y * y) + 1e-6;
            tx = -y / rr;
            ty = x / rr;
            if (m.grain) grain = m.k ? streak(rr, (lx * 13 + ly * 7) / rr) : speckle(lx, ly);
          } else {
            tx = br.x * ca - br.y * sa;
            ty = br.x * sa + br.y * ca;
            if (m.grain) grain = m.k ? streak(lx * br.y - ly * br.x, lx * br.x + ly * br.y) : speckle(lx, ly);
          }
        } else if (m.grain) {
          grain = speckle(lx, ly);
        }

        shade(m, nx, ny, nl, x + T.cx, y + T.cy, tx, ty);
        const gain = (T.occ ? T.occ(lx, ly, d, ux, uy) : 1) * (1 + grain * m.grain);
        let cr = SR * gain;
        let cg = SG * gain;
        let cb = SB * gain;
        if (T.ink) {
          const ink = T.ink(lx, ly, s);
          cr += (PIT - cr) * ink;
          cg += (PIT - cg) * ink;
          cb += (PIT - cb) * ink;
        }
        if (T.pin) {
          const pin = T.pin(lx, ly, s);
          cr += (BRASS[0] - cr) * pin;
          cg += (BRASS[1] - cg) * pin;
          cb += (BRASS[2] - cb) * pin;
        }
        cr = tone(cr);
        cg = tone(cg);
        cb = tone(cb);
        if (torch) {
          const t = glint(m, nx, ny, nl, x + T.cx, y + T.cy, torch);
          if (t > 0) {
            cr += (255 - cr) * Math.min(1, t * m.pr);
            cg += (255 - cg) * Math.min(1, t * m.pg);
            cb += (255 - cb) * Math.min(1, t * m.pb);
          }
        }
        r += (cr - r) * a;
        g += (cg - g) * a;
        b += (cb - b) * a;
        if (a * 255 > alpha) alpha = a * 255;
      }
      dst[o] = r;
      dst[o + 1] = g;
      dst[o + 2] = b;
      dst[o + 3] = alpha;
    }
  }
  return [x0, y0, x1 - x0 + 1, y1 - y0 + 1];
}

// The base picture with the pointer torch playing over it.
export function applyTorch(dst: Uint8ClampedArray, base: LockBase, mats: Materials, torch: Torch): void {
  const { px, rgba, nrm, mid } = base;
  const inv = ART / px;
  const list = mats.list;
  dst.set(rgba);
  for (let py = 0, p = 0; py < px; py++) {
    const y = (py + 0.5) * inv - HALF;
    for (let pxi = 0; pxi < px; pxi++, p++) {
      const id = mid[p];
      if (!id) continue;
      const m = list[id]!;
      const t = glint(m, nrm[p * 3] / 127, nrm[p * 3 + 1] / 127, nrm[p * 3 + 2] / 127, (pxi + 0.5) * inv - HALF, y, torch);
      if (t <= 0.004) continue;
      const o = p * 4;
      dst[o] += (255 - dst[o]) * Math.min(1, t * m.pr);
      dst[o + 1] += (255 - dst[o + 1]) * Math.min(1, t * m.pg);
      dst[o + 2] += (255 - dst[o + 2]) * Math.min(1, t * m.pb);
    }
  }
}

/* ----- the locks ----- */
// Shapes and proportions are measured off the manufacturers' product
// photos, in units where the art box is 220 across. Layers are listed back
// to front; `z` is how far a part's face stands off the door, which sets
// the shadow it casts on the parts behind it.

const disc = (cx: number, cy: number, r: number) => ({ box: [cx - r, cy - r, cx + r, cy + r], sdf: (x: number, y: number) => sdCircle(x - cx, y - cy, r) });
const annulus = (rIn: number, rOut: number) => ({
  box: [-rOut, -rOut, rOut, rOut],
  sdf: (x: number, y: number) => {
    const r = Math.sqrt(x * x + y * y);
    return Math.max(r - rOut, rIn - r);
  },
});
const slab = (cx: number, cy: number, hw: number, hh: number, r: number) => ({
  box: [cx - hw, cy - hh, cx + hw, cy + hh],
  sdf: (x: number, y: number) => sdBox(x - cx, y - cy, hw, hh, r),
});
const spun = (x: number, y: number): Brush => ({ r: 1, x, y }); // brushed in circles around a point
const BRUSH_DOWN: Brush = { r: 0, x: 0, y: 1 }; // brushed top to bottom

// Half outline of a four-sided plate that may taper: top centre → bottom centre.
const taper = (top: number, wTop: number, bottom: number, wBottom: number, r: number): Point[] => [
  [0, top + r],
  [wTop - r, top + r],
  [wBottom - r, bottom - r],
  [0, bottom - r],
];

// Points along an ellipse, for building outlines (angles run clockwise from
// three o'clock, because y points down).
const QUARTER = Math.PI / 2;
const arcPoints = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): Point[] =>
  Array.from({ length: n + 1 }, (_v, i) => {
    const t = a0 + ((a1 - a0) * i) / n;
    return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)] as Point;
  });
// A half outline has to start and end exactly on the centre line.
const onAxis = (pts: Point[]): Point[] => {
  pts[0][0] = 0;
  pts[pts.length - 1][0] = 0;
  return pts;
};

// Half outline of a Camelot plate: an arch between two shoulders at the
// top, straight sides, and a shallower arc between shoulders at the bottom.
function camelotHalf(a: number, top: number, shoulderTop: number, wTop: number, shoulderBottom: number, bottom: number, wBottom: number): Point[] {
  const f = 3.2; // the concave corner where an arch meets its shoulder
  return onAxis([
    ...arcPoints(0, shoulderTop - f, wTop, shoulderTop - f - top, -QUARTER, 0, 16),
    ...arcPoints(wTop + f, shoulderTop - f, f, f, Math.PI, QUARTER, 4),
    [a, shoulderTop],
    [a, shoulderBottom],
    ...arcPoints(wBottom + f, shoulderBottom + f, f, f, -QUARTER, -Math.PI, 4),
    ...arcPoints(0, shoulderBottom + f, wBottom, bottom - shoulderBottom - f, 0, QUARTER, 16),
  ]);
}

// Half outline of a panel that is arched on top and bowed along the bottom,
// and may taper between the two.
const archedHalf = (wTop: number, top: number, shoulderTop: number, wBottom: number, shoulderBottom: number, bottom: number): Point[] =>
  onAxis([...arcPoints(0, shoulderTop, wTop, shoulderTop - top, -QUARTER, 0, 14), ...arcPoints(0, shoulderBottom, wBottom, bottom - shoulderBottom, 0, QUARTER, 14)]);

const outlinePath = (half: Point[]) => {
  const f = (v: number) => +v.toFixed(2);
  const right = half.map((p) => `${f(p[0])} ${f(p[1])}`);
  const left = half
    .slice(1, -1)
    .reverse()
    .map((p) => `${f(-p[0])} ${f(p[1])}`);
  return `<path d="M ${right.concat(left).join(' L ')} Z"/>`;
};

// Key plug: sits flush in its cylinder with a hairline gap around it.
// `pin` shows the brass of the first pin at the foot of the keyway.
const plug = (cx: number, cy: number, r: number, pin?: boolean): Turn => ({
  cx,
  cy,
  lift: 0,
  rad: r,
  mat: 'body',
  brush: spun(0, 0),
  sdf: (x, y) => sdCircle(x, y, r),
  h: (x, y, d) => fillet(d, 1.1, 0.7) + 1.6 * (1 - (x * x + y * y) / (r * r)),
  occ: (_x, _y, d) => 1 - 0.72 * smooth((d + 1) / 0.8),
  ink: (x, y, s) => {
    let d = sdBox(x, y + 0.1 * r, 0.085 * r, 0.42 * r, 0.04 * r);
    d = Math.min(d, sdCircle(x, y - 0.3 * r, 0.2 * r));
    d = Math.min(d, sdBox(x + 0.13 * r, y - 0.1 * r, 0.1 * r, 0.085 * r, 0.04 * r));
    return clamp01(0.5 - d * s);
  },
  pin: pin ? (x, y, s) => clamp01(0.5 - sdBox(x, y - 0.66 * r, 0.15 * r, 0.13 * r, 0.03 * r) * s) : null,
});

// Generic thumbturn: a pill standing `lift` above its seat. Drawn upright.
const paddle = (cx: number, cy: number, half: number, r: number, lift: number): Turn => ({
  cx,
  cy,
  lift,
  rad: half + r,
  mat: 'trim',
  brush: BRUSH_DOWN,
  sdf: (x, y) => sdCapsule(x, y, half, r),
  h: (_x, _y, d) => fillet(d, r * 0.5, r * 0.42),
});

// Level's thumbturn: a round knob with a raised grip bar across the middle
// and a finger scoop either side of it. Drawn with the bar upright.
const gripKnob = (r: number): Turn => {
  const bar = 0.14 * r; // half the width of the grip
  const rim = 2.2; // the knob's edge stands a little proud of the scoops
  const scoop = (x: number, d: number) => both(d + rim, bar - Math.abs(x), 6); // negative inside a scoop
  return {
    cx: 0,
    cy: 0,
    lift: 8,
    rad: r,
    mat: 'body',
    brush: BRUSH_DOWN,
    sdf: (x, y) => sdCircle(x, y, r),
    h: (x, _y, d) => {
      if (d >= 0) return -3 * d;
      const ax = Math.abs(x);
      const edge = fillet(d, 1.6, 1.4);
      const sc = scoop(x, d);
      if (sc < 0) {
        // Scoop: a floor that falls away from the bar, curving up at its edges.
        const wall = sc > -2.6 ? 2.4 * (1 - Math.sqrt(1 - Math.pow(1 + sc / 2.6, 2))) : 0;
        return edge + wall - 0.44 * (ax - bar);
      }
      // Bar: rounded across its width, running out to the rim at both ends.
      const rise = ax < bar ? fillet(ax - bar, bar * 0.8, 7.5) * smooth(-d / 7) : 0;
      return edge + 2.4 + rise;
    },
    // The bar shades the scoop on its far side and the corners where they meet.
    occ: (x, _y, d, ux) => {
      const sc = scoop(x, d);
      if (sc >= 0) return 1;
      // The light is low and to one side, so the bar's shadow reaches well across.
      const reach = smooth(1 - (Math.abs(x) - bar) / (75 * Math.abs(ux) + 1));
      // The near side also picks up light bounced off the bar.
      const lit = x * ux > 0 ? 1 - 0.5 * reach : 1 + 0.3 * Math.min(1, Math.abs(ux) * 3) * reach;
      return lit * (1 - 0.3 * Math.exp(sc / 2));
    },
  };
};

// Schlage's thumbturn: a tapered lever, narrow end up, standing on a low
// foot of the same shape that turns with it.
const lever = (cx: number, cy: number): Turn => {
  const foot = sdOutline(taper(-36.5, 10.4, 36, 13.8, 2), 2);
  const grip = sdOutline(taper(-33, 7.9, 32, 11, 1.4), 1.4);
  return {
    cx,
    cy,
    lift: 6,
    rad: 39,
    mat: 'trim',
    brush: BRUSH_DOWN,
    sdf: foot,
    h: (x, y, d) => {
      if (d >= 0) return -3 * d;
      const g = grip(x, y);
      if (g >= 0) return fillet(d, 1.5, 1.3);
      // Bevelled sides and a gently crowned top face that leans to the light.
      return 1.3 + bevel(g, 3.6, 7) + (1.3 * (1 - (x * x) / 121) - 0.07 * x - 0.03 * y) * smooth(-g / 3.6);
    },
  };
};

// The Encode touchscreen legend: outlined numerals, the tap-to-unlock mark
// around the 5, and the home and lock keys either side of the 0.
function keypadFx(col: number, rows: number[]): string {
  const key = (i: number, x: number, y: number, body: string) => `<g class="key" style="--i:${i}" transform="translate(${x} ${y})">${body}</g>`;
  const digit = (n: number, i: number, x: number, y: number) => key(i, x, y, `<text>${n}</text>`);
  const outlined = (d: string, cls = '') => `<path class="rim ${cls}" d="${d}"/><path class="core" d="${d}"/>`;
  const waves =
    '<path class="wave" d="M -8.4 -4.4 A 6.2 6.2 0 0 0 -8.4 4.4 M -11.6 -6.4 A 9 9 0 0 0 -11.6 6.4 M 8.4 -4.4 A 6.2 6.2 0 0 1 8.4 4.4 M 11.6 -6.4 A 9 9 0 0 1 11.6 6.4"/>';
  const home = outlined('M -7.2 0 L 0 -6.4 L 7.2 0 M -5.3 -1.5 V 6 H 5.3 V -1.5');
  const padlock = `<g class="shackle">${outlined('M -3.5 -0.4 V -2.6 A 3.5 3.5 0 0 1 3.5 -2.6 V -0.4', 'state')}</g>${outlined('M -5.8 -0.4 H 5.8 V 6 H -5.8 Z', 'state')}`;
  return `<g class="keys">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => digit(n, i, ((i % 3) - 1) * col, rows[Math.floor(i / 3)])).join('')}
        ${key(4, 0, rows[1], waves)}
        ${key(9, -col, rows[3], home)}
        ${digit(0, 10, 0, rows[3])}
        <g class="padlock">${key(11, col, rows[3], padlock)}</g>
      </g>`;
}

const MODELS: Record<DrawnType, (style: string, view: LockView) => LockModel> = {
  // A sloped bezel around a recessed centre. Outside, the centre is a glossy
  // touch face with the key cylinder set below the middle; inside, it is a
  // round knob with a grip bar.
  level_lock_pro(_style, view) {
    const R = 84;
    const rIn = 0.735 * R;
    const bezel: Layer = {
      ...annulus(rIn, R),
      mat: 'body',
      z: 11,
      brush: spun(0, 0),
      // Rises from the door towards the middle, then rolls over into the recess.
      h: (x, y) => {
        const r = Math.sqrt(x * x + y * y);
        const u = Math.min(1, (R - r) / (R - rIn));
        return fillet(r - R, 3, 2.6) + 11 * Math.sin(u * 1.5708) + fillet(rIn - r, 1.8, 1.8) - 1.8;
      },
    };
    const lip: Layer = {
      ...annulus(0.692 * R, rIn + 0.5),
      mat: 'trim',
      z: 6.3,
      brush: spun(0, 0),
      h: (x, y, d) => fillet(d, 0.9, 0.6) + 0.45 * (Math.sqrt(x * x + y * y) - 0.692 * R),
    };
    const out = { outline: (x: number, y: number) => sdCircle(x, y, R), halo: [R + 24, R + 24] as [number, number], ring: `<circle r="${R + 6}"/>` };

    if (view === 'exterior') {
      const rf = 0.694 * R;
      const seam = 0.355 * R;
      const cy = 0.132 * R;
      const face: Layer = {
        ...disc(0, 0, rf),
        mat: 'glass',
        z: 5.6,
        // The lower segment is a separate piece, parted by a hairline.
        h: (_x, y) => -0.5 * Math.exp(-Math.pow((y - seam) / 0.4, 2)),
        occ: (_x, y) => 1 - 0.6 * Math.exp(-Math.pow((y - seam) / 0.32, 2)),
        // A softbox reflected in the glass: a lit field with one hard edge.
        glare: (x, y) => {
          const lower = y > seam;
          const edge = lower ? (x - 0.3 * rf) * 0.93 + (y - 0.54 * rf) * 0.36 : (x - 0.28 * rf) * 0.93 + (y + rf) * 0.36;
          const fade = 1 - 0.5 * clamp01((y + rf) / (1.9 * rf));
          return (lower ? 0.065 : 0.13) * fade * smooth(-edge / 2.6);
        },
      };
      const collar: Layer = {
        ...disc(0, cy, 0.283 * R),
        mat: 'gloss',
        z: 7.4,
        h: (_x, _y, d) => fillet(d, 2.2, 1.8) - 1.3 * smooth((-d - 2.5) / 1),
      };
      return { ...out, layers: [face, lip, collar, bezel], turn: plug(0, cy, 0.238 * R, true), fx: '' };
    }

    const well: Layer = { ...disc(0, 0, 0.7 * R), mat: 'body', z: 5.6, h: () => 0, occ: () => 0.55 };
    const dot: Layer = { ...disc(0, 0.668 * R, 1.5), mat: 'gloss', z: 5.9, h: (_x, _y, d) => fillet(d, 1.5, 0.8) };
    return {
      ...out,
      layers: [well, dot, lip, bezel],
      turn: gripKnob(0.638 * R),
      fx: `<circle class="led-dot" cy="${(0.668 * R).toFixed(1)}" r="0.75"/>`,
    };
  },

  // Keypad deadbolt. Century is a bevelled slab; Camelot is an arched plate
  // with a raised rim. Inside, a battery cover sits above a tapered lever.
  schlage_encode_plus(style, view) {
    const camelot = style === 'camelot';

    if (view === 'interior') {
      const a = 52;
      const b = 100;
      const seam = 21;
      const half = camelot ? camelotHalf(a, -b, -86, 40.5, 80, b, 45) : null;
      const shape: Sdf = half ? sdOutline(half, 0) : (x, y) => sdBox(x, y, a, b, 2.4);
      // The raised panel below the seam, bevelled down to the edges: broad
      // facets that widen towards the foot of the housing.
      const panel = camelot
        ? sdOutline(onAxis([[0, seam - 4], [52.5, seam - 4], ...arcPoints(0, 75, 41, 9.5, 0, QUARTER, 12)]), 0)
        : sdOutline(taper(seam - 4, 52.5, 86, 46, 2), 2);
      const base: Layer = {
        box: [-a, -b, a, b],
        sdf: shape,
        mat: 'body',
        z: 10,
        brush: BRUSH_DOWN,
        h: (x, y, d) => (d >= 0 ? -3 * d : loft(d, panel(x, y), fillet(d, 1.2, 1), 5)),
      };
      // The battery cover is black whatever the finish.
      const edge = camelot ? (x: number) => seam + 11 * (1 - (x * x) / (a * a)) : () => seam;
      const cover: Layer = {
        box: [-a, -b, a, seam + 12],
        sdf: (x, y) => both(shape(x, y), y - edge(x), 0.5),
        mat: 'cover',
        z: 11.6,
        h: (x, _y, d) => fillet(d, 1.5, 1.3) + (camelot ? 3.4 : 1.2) * (1 - (x * x) / (a * a)),
      };
      return {
        layers: [base, cover],
        outline: shape,
        turn: lever(0, seam),
        halo: [a + 30, b + 12],
        ring: camelot
          ? outlinePath(camelotHalf(a + 6, -b - 6, -92, 44, 86, b + 6, 48.5))
          : `<rect x="${-a - 6}" y="${-b - 6}" width="${a * 2 + 12}" height="${b * 2 + 12}" rx="7"/>`,
        fx: '',
      };
    }

    const a = 57;
    const rows = [-49.8, -31.5, -13.3, 4.9];
    const cy = 57;
    if (camelot) {
      const half = camelotHalf(a, -96, -75.5, 47.5, 68.8, 96, 46);
      const shape = sdOutline(half, 0);
      const screen = sdOutline(archedHalf(43.8, -73.4, -60.8, 43.8, 12.3, 21), 2);
      // The opening the screen sits in, cut deeper along its lower edge.
      const opening = (x: number, y: number) => Math.min(screen(x, y) - 2.4, screen(x, y - 5.6) - 2);
      const plate: Layer = {
        box: [-a, -96, a, 96],
        sdf: shape,
        mat: 'body',
        z: 8,
        brush: BRUSH_DOWN,
        h: (x, y, d) => {
          if (d >= 0) return -3 * d;
          // The edge is a plain bevel that follows the outline and deepens at the foot.
          const u = Math.min(1, -d / (7.5 + 8.5 * smooth((y - 52) / 34)));
          const top = 6 * (u + 0.28 * u * (1 - u));
          const inside = opening(x, y);
          if (inside >= 0) return top;
          const toScreen = Math.max(0, screen(x, y));
          return top - 2 * (1 - toScreen / (toScreen - inside));
        },
      };
      const glass: Layer = {
        box: [-46, -76, 46, 24],
        sdf: screen,
        mat: 'screen',
        z: 8.2,
        h: (_x, _y, d) => fillet(d, 0.8, 0.4),
        occ: (_x, _y, d) => 1 - 0.35 * Math.exp(d / 1.6),
      };
      const collar: Layer = {
        ...disc(0, cy, 12.2),
        mat: 'trim',
        z: 10.6,
        brush: spun(0, cy),
        h: (_x, _y, d) => fillet(d, 2, 1.7) - 1.1 * smooth((-d - 2.1) / 0.9),
      };
      return {
        layers: [plate, glass, collar],
        outline: shape,
        turn: plug(0, cy, 9.6),
        halo: [a + 30, 110],
        ring: outlinePath(camelotHalf(a + 6, -102, -81.5, 50.5, 74.8, 102, 49)),
        fx: keypadFx(29, rows),
      };
    }

    const b = 95;
    // The raised field: a narrow border around the screen that widens into
    // deep bevels towards the foot of the plate.
    const field = sdOutline(
      [
        [0, -85.5],
        [48, -85.5],
        [48, 20.4],
        [42.5, 77.5],
        [0, 77.5],
      ],
      1.5,
    );
    const plate: Layer = {
      ...slab(0, 0, a, b, 2.6),
      mat: 'body',
      z: 8,
      brush: BRUSH_DOWN,
      h: (x, y, d) => (d >= 0 ? -3 * d : loft(d, field(x, y), fillet(d, 1.2, 1), 6)),
    };
    const glass: Layer = {
      ...slab(0, -29.6, 45.5, 50, 2.7),
      mat: 'screen',
      z: 8.3,
      h: (_x, _y, d) => fillet(d, 0.8, 0.4),
      occ: (_x, _y, d) => 1 - 0.3 * Math.exp(d / 1.6),
    };
    const collar: Layer = {
      ...disc(0, cy, 12.5),
      mat: 'gloss',
      z: 9.6,
      h: (_x, _y, d) => fillet(d, 2, 1.6) - 1.1 * smooth((-d - 2.2) / 0.9),
    };
    return {
      layers: [plate, glass, collar],
      turn: plug(0, cy, 9.9),
      halo: [a + 30, b + 14],
      ring: `<rect x="${-a - 6}" y="${-b - 6}" width="${a * 2 + 12}" height="${b * 2 + 12}" rx="7.5"/>`,
      fx: keypadFx(29, rows),
    };
  },

  deadbolt(style, view) {
    const square = style === 'square';
    const S = square ? 64 : 70;
    const body: Layer = square
      ? { ...slab(0, 0, S, S, 13), mat: 'body', z: 9, brush: BRUSH_DOWN, h: (_x, _y, d) => bevel(d, 5.5, 4.4) + 1.5 * smooth((-d - 11) / 2.4) }
      : {
          ...disc(0, 0, S),
          mat: 'body',
          z: 9,
          brush: spun(0, 0),
          h: (x, y, d) => fillet(d, 8.5, 6.5) + 1.8 * smooth((-d - 14) / 2.6) + 1.2 * (1 - (x * x + y * y) / (S * S)),
        };
    const out = {
      halo: [S + 32, S + 32] as [number, number],
      ring: square ? `<rect x="${-S - 7}" y="${-S - 7}" width="${S * 2 + 14}" height="${S * 2 + 14}" rx="20"/>` : `<circle r="${S + 7}"/>`,
      fx: '',
    };
    if (view === 'exterior') {
      const collar: Layer = {
        ...disc(0, 0, 30),
        mat: 'trim',
        z: 13,
        brush: spun(0, 0),
        h: (_x, _y, d) => fillet(d, 8, 5) - 1.2 * smooth((-d - 7.4) / 1.6),
      };
      return { ...out, layers: [body, collar], turn: plug(0, 0, 19) };
    }
    const seat: Layer = { ...disc(0, 0, 20), mat: 'trim', z: 11.2, brush: spun(0, 0), h: (_x, _y, d) => fillet(d, 3.4, 2.4) };
    return { ...out, layers: [body, seat], turn: paddle(0, 0, 22, 11, 9) };
  },
};

const modelCache = new Map<string, LockModel>();
export function lockModel(type: LockType, style: string, view: LockView): LockModel {
  const drawn = drawnAs(type);
  const key = `${drawn}|${style}|${view}`;
  let model = modelCache.get(key);
  if (!model) {
    model = (MODELS[drawn] || MODELS.deadbolt)(style, view);
    modelCache.set(key, model);
  }
  return model;
}

// Rendered bases are shared between cards that show the same lock.
const baseCache = new Map<string, LockBase>();
export function lockBase(key: string, make: () => LockBase): LockBase {
  let base = baseCache.get(key);
  if (base) baseCache.delete(key);
  else base = make();
  baseCache.set(key, base);
  if (baseCache.size > 16) baseCache.delete(baseCache.keys().next().value!);
  return base;
}

/** Anything the render queue can ask to draw its lock. */
export interface ArtTarget {
  renderArt(): void;
}

// One render per frame at most, so a dashboard full of locks stays smooth.
const renderQueue: ArtTarget[] = [];
let renderFrame = 0;
export function queueRender(card: ArtTarget): void {
  if (!renderQueue.includes(card)) renderQueue.push(card);
  if (!renderFrame) renderFrame = requestAnimationFrame(drainRenders);
}
function drainRenders(): void {
  renderFrame = 0;
  const start = performance.now();
  while (renderQueue.length && performance.now() - start < 8) renderQueue.shift()!.renderArt();
  if (renderQueue.length) renderFrame = requestAnimationFrame(drainRenders);
}

// Rotation of the thumbturn / key plug for each pose, in radians.
const DEG = Math.PI / 180;
export const POSE_ANGLE: Record<string, number> = {
  unlocked: 0,
  locked: 90 * DEG,
  locking: 62 * DEG,
  unlocking: 28 * DEG,
  jammed: 44 * DEG,
  open: -22 * DEG,
  opening: -22 * DEG,
  unknown: 0,
};

export function artMarkup(model: LockModel, showRing: boolean): string {
  const pct = (v: number) => `${((v / ART) * 100).toFixed(1)}%`;
  return `<div class="art" style="--dlc-halo:${pct(model.halo[0])} ${pct(model.halo[1])}">
      <div class="halo"></div>
      <div class="shake">
        <canvas class="lock"></canvas>
        <svg class="fx" viewBox="${-HALF} ${-HALF} ${ART} ${ART}" aria-hidden="true" focusable="false">
          ${model.fx}
          ${showRing ? `<g class="ring">${model.ring}</g>` : ''}
          <g class="burst">${model.ring}</g>
        </svg>
      </div>
    </div>`;
}
