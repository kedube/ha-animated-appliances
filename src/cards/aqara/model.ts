/**
 * The Aqara water leak sensor (SJCGQ11LM; the T1 SJCGQ12LM and E1 SJCGQ13LM
 * use the same shell) as a measured 3D solid, and the cameras that look at it.
 *
 * Units are millimetres. World axes: x to the right, y up, z toward the
 * viewer. The puck stands on the floor (y = 0), centred on the y axis, with
 * the tip of its water-drop icon pointing away from the viewer (−z). That puts
 * the two probes at 9 and 3 o'clock (±x), as in Aqara's manual drawings.
 *
 * Sources (all measured, see render.ts for the full list):
 *  - Side profile: the vector side drawing on page 4 of the T1 manual (FCC ID
 *    2AKIT-AS014), rendered at 26.1 px/mm. The SJCGQ11LM manual drawing matches.
 *  - Top: Aqara's straight-down product render (27.2 px/mm) for the drop icon.
 *  - Underside photos (FCC 2AKIT-SJCGQ11LM, lesterchan.net) for the foot,
 *    probes and the two-tone bottom.
 *  - FCC internal photo of the PCB (LUMI LM16-WL R1.6) for the LED position.
 */
export type V3 = [number, number, number];

export const PUCK = {
  /** Full radius: 50 mm across (Aqara spec pages, both manuals). */
  r: 25,
  /** Crown above the floor: 15.02 mm on the drawing (spec: 15 mm). */
  height: 15.02,
  /** Where the dome meets the vertical skirt. */
  rimTop: 5.36,
  /** Lower edge of the glossy top shell (the skirt is 3.2 mm tall). */
  capBottom: 2.2,
  /** The white lip of the top shell seen on the underside (underside photos: ~1.5 mm). */
  lipInner: 23.5,
  /** Foot (grey bottom shell): Ø38.4 at the floor, a short wall, then a concave fillet out to the cap. */
  footR: 19.2,
  footWallR: 19.95,
  footWallTop: 1.3,
  footFilletR: 22.4,
  /** Probe heads: Ø4.2 at 36.6 mm centres, recessed 0.3 mm above the floor (side drawing, underside photos). */
  probeX: 18.3,
  probeR: 2.1,
  probeBottom: 0.3,
  probeTop: 1.7,
};

/**
 * The dome, as (radius, drop below the crown) pairs traced from the side
 * drawing (stroke centre, both sides agree to 0.02 mm). Flat crown (0.44 mm
 * down at r = 11), then a pebble-like shoulder that turns vertical at r = 25,
 * 9.66 mm below the crown.
 */
const DOME_KNOTS: Array<[number, number]> = [
  [0, 0], [4, 0.04], [8, 0.21], [11, 0.44], [14, 0.84], [16.6, 1.34], [18.5, 1.88], [19.61, 2.3], [20.57, 2.76],
  [21.36, 3.22], [22.01, 3.68], [22.56, 4.14], [23.02, 4.6], [23.41, 5.06], [23.74, 5.52], [24.01, 5.98],
  [24.24, 6.44], [24.44, 6.9], [24.6, 7.36], [24.72, 7.82], [24.82, 8.28], [24.89, 8.74], [24.95, 9.2], [25, 9.66],
];

// ---- the dome profile -------------------------------------------------------------------------

type P2 = [number, number];

/** Centripetal Catmull-Rom between p1 and p2. */
function catmull(p0: P2, p1: P2, p2: P2, p3: P2, t: number): P2 {
  const tj = (ti: number, a: P2, b: P2) => ti + Math.sqrt(Math.max(1e-9, Math.hypot(b[0] - a[0], b[1] - a[1])));
  const t0 = 0;
  const t1 = tj(t0, p0, p1);
  const t2 = tj(t1, p1, p2);
  const t3 = tj(t2, p2, p3);
  const tt = t1 + (t2 - t1) * t;
  const lerp = (a: P2, b: P2, ta: number, tb: number): P2 => [
    ((tb - tt) * a[0] + (tt - ta) * b[0]) / (tb - ta),
    ((tb - tt) * a[1] + (tt - ta) * b[1]) / (tb - ta),
  ];
  const a1 = lerp(p0, p1, t0, t1);
  const a2 = lerp(p1, p2, t1, t2);
  const a3 = lerp(p2, p3, t2, t3);
  const b1 = lerp(a1, a2, t0, t2);
  const b2 = lerp(a2, a3, t1, t3);
  return lerp(b1, b2, t1, t2);
}

/**
 * A smooth profile through the knots. The traced points carry about a pixel
 * of noise, which would ripple the reflections, so the tangent angle is
 * smoothed along the arc (σ = 0.7 mm) and the curve re-integrated. Every
 * traced point stays within 0.06 mm of the result.
 */
function buildDome(): { rs: Float64Array; hs: Float64Array; phis: Float64Array } {
  const H = PUCK.height;
  const pts: P2[] = DOME_KNOTS.map(([r, d]) => [r, H - d]);
  // Ghost points: mirrored across the axis (level crown), straight down at the rim (vertical skirt).
  const P: P2[] = [[-pts[1][0], pts[1][1]], ...pts, [PUCK.r, pts[pts.length - 1][1] - 0.46]];
  const dense: P2[] = [];
  for (let i = 1; i < P.length - 2; i++) for (let k = 0; k < 40; k++) dense.push(catmull(P[i - 1], P[i], P[i + 1], P[i + 2], k / 40));
  dense.push(pts[pts.length - 1]);
  const S = [0];
  for (let i = 1; i < dense.length; i++) S.push(S[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  const L = S[S.length - 1];
  const N = 400;
  const ds = L / N;
  // Tangent angle (0 = level, π/2 = vertical) resampled on a uniform arc length.
  const phi = new Float64Array(N + 1);
  let j = 0;
  for (let k = 0; k <= N; k++) {
    const s = k * ds;
    while (j < S.length - 2 && S[j + 1] < s) j++;
    const a = dense[Math.max(0, j - 1)];
    const b = dense[Math.min(dense.length - 1, j + 1)];
    phi[k] = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
  }
  phi[0] = 0;
  phi[N] = Math.PI / 2;
  const sigma = 0.7;
  const kw = Math.ceil((3 * sigma) / ds);
  const smooth = new Float64Array(N + 1);
  for (let i = 0; i <= N; i++) {
    let acc = 0;
    let wsum = 0;
    for (let o = -kw; o <= kw; o++) {
      const m = i + o;
      // Odd reflection about both ends keeps the crown level and the rim vertical.
      const v = m < 0 ? -phi[-m] : m > N ? Math.PI - phi[2 * N - m] : phi[m];
      const w = Math.exp(-0.5 * ((o * ds) / sigma) ** 2);
      acc += w * v;
      wsum += w;
    }
    smooth[i] = acc / wsum;
  }
  const rs = new Float64Array(N + 1);
  const drops = new Float64Array(N + 1);
  for (let i = 0; i < N; i++) {
    const a = (smooth[i] + smooth[i + 1]) / 2;
    rs[i + 1] = rs[i] + Math.cos(a) * ds;
    drops[i + 1] = drops[i] + Math.sin(a) * ds;
  }
  const sr = PUCK.r / rs[N];
  const sd = (PUCK.height - PUCK.rimTop) / drops[N];
  const hs = new Float64Array(N + 1);
  for (let i = 0; i <= N; i++) {
    rs[i] *= sr;
    hs[i] = PUCK.height - drops[i] * sd;
  }
  return { rs, hs, phis: smooth };
}

const DOME = buildDome();

/** Uniform lookup in radius for the ray tracer: height and tangent angle of the dome. */
const LUT_N = 4000;
const LUT_H = new Float64Array(LUT_N + 1);
const LUT_PHI = new Float64Array(LUT_N + 1);
(() => {
  let j = 0;
  for (let k = 0; k <= LUT_N; k++) {
    const r = (k / LUT_N) * PUCK.r;
    while (j < DOME.rs.length - 2 && DOME.rs[j + 1] < r) j++;
    const r0 = DOME.rs[j];
    const r1 = DOME.rs[j + 1];
    const t = r1 > r0 ? Math.min(1, Math.max(0, (r - r0) / (r1 - r0))) : 0;
    LUT_H[k] = DOME.hs[j] + (DOME.hs[j + 1] - DOME.hs[j]) * t;
    LUT_PHI[k] = DOME.phis[j] + (DOME.phis[j + 1] - DOME.phis[j]) * t;
  }
  LUT_H[LUT_N] = PUCK.rimTop;
  LUT_PHI[LUT_N] = Math.PI / 2;
})();

/** Height of the top shell above the floor at radius ρ (ρ ≤ 25). */
export function domeHeight(rho: number): number {
  const f = (Math.min(PUCK.r, Math.max(0, rho)) / PUCK.r) * LUT_N;
  const i = Math.min(LUT_N - 1, f | 0);
  const t = f - i;
  return LUT_H[i] + (LUT_H[i + 1] - LUT_H[i]) * t;
}

/** Tangent angle of the dome at radius ρ: 0 on the crown, π/2 where it turns into the skirt. */
export function domeSlope(rho: number): number {
  const f = (Math.min(PUCK.r, Math.max(0, rho)) / PUCK.r) * LUT_N;
  const i = Math.min(LUT_N - 1, f | 0);
  const t = f - i;
  return LUT_PHI[i] + (LUT_PHI[i + 1] - LUT_PHI[i]) * t;
}

/** The dome's outline as dense (radius, height) points, crown to rim. */
export function domeProfile(step = 4): P2[] {
  const out: P2[] = [];
  for (let i = 0; i < DOME.rs.length; i += step) out.push([DOME.rs[i], DOME.hs[i]]);
  out.push([PUCK.r, PUCK.rimTop]);
  return out;
}

/**
 * Lower surface of the solid: the foot's flat bottom, its short wall, the
 * concave fillet out to the cap and the cap's flat underside.
 */
export function underHeight(rho: number): number {
  const P = PUCK;
  if (rho <= P.footR) return 0;
  if (rho <= P.footWallR) return ((rho - P.footR) / (P.footWallR - P.footR)) * 0.5;
  if (rho <= P.footWallR + 0.05) return 0.5 + ((rho - P.footWallR) / 0.05) * (P.footWallTop - 0.5);
  if (rho < P.footFilletR) {
    const u = (P.footFilletR - rho) / (P.footFilletR - P.footWallR - 0.05);
    return P.footWallTop + (P.capBottom - P.footWallTop) * Math.sqrt(Math.max(0, 1 - u * u));
  }
  return P.capBottom;
}

/** Slope dy/dρ of the lower surface (for normals). */
export function underSlope(rho: number): number {
  const e = 0.01;
  return (underHeight(rho + e) - underHeight(rho - e)) / (2 * e);
}

// ---- the water-drop icon ------------------------------------------------------------------------

/**
 * The drop, traced from Aqara's top-down render (27.2 px/mm): 6.84 mm wide,
 * 10.96 mm tall, its outline given as half-widths from tip (0) to bottom (1),
 * as fractions of its height. Convex sides, round bottom. Centred on the
 * crown (as in the manual's top drawing), tip away from the viewer.
 */
const DROP_W: number[] = [
  0, 0.0235, 0.0453, 0.0671, 0.0872, 0.1091, 0.1275, 0.146, 0.1644, 0.1829, 0.1997, 0.2164, 0.2315, 0.2466, 0.2601,
  0.2718, 0.2836, 0.2936, 0.302, 0.3087, 0.3104, 0.3104, 0.3087, 0.302, 0.2919, 0.2785, 0.2584, 0.2349, 0.198, 0.1409, 0,
];
export const DROP = {
  height: 10.96,
  /** The cut-out is the same shape at 0.476 scale, its tip 1.65 mm below the outer tip. */
  cutScale: 0.476,
  cutDrop: 1.65,
  /** Tip position along z (the icon is centred on the crown). */
  tipZ: -5.48,
};

/**
 * Closed outline of the drop in floor-plan coordinates (x, z), as a polygon.
 * The tapering part follows the traced half-widths; the round end is the
 * superellipse (exponent 2.15) that fits them, centred at the widest point.
 */
function dropPolygon(scale: number, tipZ: number): P2[] {
  const n = DROP_W.length - 1;
  const H = DROP.height * scale;
  const sc = 0.688; // widest point, as a fraction of the height from the tip
  const R = 0.3104; // half-width there, same units
  const right: P2[] = [];
  for (let i = 0; i / n < sc; i++) right.push([DROP_W[i] * H, tipZ + (i / n) * H]);
  const p = 2.15;
  for (let k = 0; k <= 24; k++) {
    const a = (k / 24) * (Math.PI / 2);
    const w = R * Math.pow(Math.cos(a), 2 / p);
    const t = Math.pow(Math.sin(a), 2 / p);
    right.push([w * H, tipZ + (sc + t * (1 - sc)) * H]);
  }
  const left = right.slice(1, -1).reverse().map(([x, z]) => [-x, z] as P2);
  return [...right, ...left];
}

export const DROP_OUTER = dropPolygon(1, DROP.tipZ);
export const DROP_CUT = dropPolygon(DROP.cutScale, DROP.tipZ + DROP.cutDrop);

/** Signed distance (mm, negative inside) from (x, z) to a polygon outline. */
export function polyDistance(poly: P2[], x: number, z: number): number {
  let d = Infinity;
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    const ex = xj - xi;
    const ez = zj - zi;
    const t = Math.max(0, Math.min(1, ((x - xi) * ex + (z - zi) * ez) / (ex * ex + ez * ez)));
    const dx = x - (xi + ex * t);
    const dz = z - (zi + ez * t);
    d = Math.min(d, dx * dx + dz * dz);
  }
  return (inside ? -1 : 1) * Math.sqrt(d);
}

/**
 * The blue status LED on the PCB sits 6.8 mm from the button at the centre,
 * toward the drop's round end (FCC internal photo); the T1 manual's callout
 * points just below the drop. It shines through the white shell.
 */
export const LED: V3 = [0, domeHeight(6.8), 6.8];

// ---- cameras -------------------------------------------------------------------------------------

export interface Camera {
  /** Eye position (perspective) or a point on the view axis far behind (orthographic). */
  o: V3;
  right: V3;
  up: V3;
  fwd: V3;
  /** Perspective focal length in output units; 0 for an orthographic camera. */
  focal: number;
  /** Output units per mm at the target. */
  scale: number;
  /** Where the target lands in output coordinates. */
  cx: number;
  cy: number;
}

export interface CameraSpec {
  /** Degrees above the floor (0 = side elevation, 90 = straight down). */
  elevation: number;
  /** Eye-to-target distance in mm; Infinity for an orthographic view. */
  distance: number;
  target: V3;
  /** Output coordinates of the target. */
  at: [number, number];
  /** Output units per mm at the target. */
  scale: number;
}

export function makeCamera(s: CameraSpec): Camera {
  const e = (s.elevation * Math.PI) / 180;
  const fwd: V3 = [0, -Math.sin(e), -Math.cos(e)];
  const up: V3 = [0, Math.cos(e), -Math.sin(e)];
  const right: V3 = [1, 0, 0];
  const persp = Number.isFinite(s.distance);
  const back = persp ? s.distance : 5000;
  const o: V3 = [s.target[0] - fwd[0] * back, s.target[1] - fwd[1] * back, s.target[2] - fwd[2] * back];
  return { o, right, up, fwd, focal: persp ? s.scale * s.distance : 0, scale: s.scale, cx: s.at[0], cy: s.at[1] };
}

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** World point → output coordinates and depth along the view axis. */
export function project(c: Camera, p: V3): [number, number, number] {
  const d: V3 = [p[0] - c.o[0], p[1] - c.o[1], p[2] - c.o[2]];
  const z = dot(d, c.fwd);
  const x = dot(d, c.right);
  const y = dot(d, c.up);
  if (c.focal) return [c.cx + (c.focal * x) / z, c.cy - (c.focal * y) / z, z];
  return [c.cx + c.scale * x, c.cy - c.scale * y, z];
}

/** The eye ray through an output point (origin, unit direction). */
export function eyeRay(c: Camera, sx: number, sy: number): { o: V3; d: V3 } {
  if (c.focal) {
    const a = (sx - c.cx) / c.focal;
    const b = -(sy - c.cy) / c.focal;
    const d: V3 = [c.fwd[0] + a * c.right[0] + b * c.up[0], c.fwd[1] + a * c.right[1] + b * c.up[1], c.fwd[2] + a * c.right[2] + b * c.up[2]];
    const n = Math.hypot(d[0], d[1], d[2]);
    return { o: c.o, d: [d[0] / n, d[1] / n, d[2] / n] };
  }
  const a = (sx - c.cx) / c.scale;
  const b = -(sy - c.cy) / c.scale;
  return {
    o: [c.o[0] + a * c.right[0] + b * c.up[0], c.o[1] + a * c.right[1] + b * c.up[1], c.o[2] + a * c.right[2] + b * c.up[2]],
    d: c.fwd,
  };
}

/** Output-space bounding box of the puck (or of its mirror image below a water surface at y = mirror). */
export function puckBounds(c: Camera, mirror?: number): { x: number; y: number; w: number; h: number } {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  const rings: P2[] = [...domeProfile(8), [PUCK.r, PUCK.capBottom], [PUCK.footR, 0]];
  for (const [r, h] of rings) {
    const y = mirror === undefined ? h : 2 * mirror - h;
    for (let k = 0; k < 96; k++) {
      const a = (k / 96) * Math.PI * 2;
      const [sx, sy] = project(c, [r * Math.cos(a), y, r * Math.sin(a)]);
      x0 = Math.min(x0, sx);
      y0 = Math.min(y0, sy);
      x1 = Math.max(x1, sx);
      y1 = Math.max(y1, sy);
    }
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/**
 * The puck's silhouette as a closed polygon in output coordinates (the convex
 * hull of its projected rims: the solid is convex, so this is exact up to the
 * sampling).
 */
export function puckSilhouette(c: Camera, pad = 0): P2[] {
  const pts: P2[] = [];
  for (const [r, h] of [...domeProfile(10), [PUCK.r, PUCK.capBottom] as P2]) {
    for (let k = 0; k < 120; k++) {
      const a = (k / 120) * Math.PI * 2;
      const p = project(c, [(r + pad) * Math.cos(a), h, (r + pad) * Math.sin(a)]);
      pts.push([p[0], p[1]]);
    }
  }
  return hull(pts);
}

function hull(points: P2[]): P2[] {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: P2[] = [];
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
    lower.push(q);
  }
  const upper: P2[] = [];
  for (let i = p.length - 1; i >= 0; i--) {
    const q = p[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
    upper.push(q);
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)];
}
