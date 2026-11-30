/**
 * Points, cameras and projection for the cards drawn as 3D models (the Zooz
 * valve actuator, the Tesla Wall Connector). Units are millimetres in the
 * model and stage units (the card's viewBox, or a reference photo's pixels)
 * on screen.
 */
export type V3 = [number, number, number];

/**
 * A pinhole camera. Stage points are in the stage's own units (viewBox for
 * the card, pixels for a reference photo). `focal` 0 means orthographic,
 * with `scale` stage units per mm.
 */
export interface Camera {
  eye: V3;
  right: V3;
  up: V3;
  back: V3;
  focal: number;
  scale: number;
  cx: number;
  cy: number;
}

const DEG = Math.PI / 180;
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/**
 * Camera looking at `target` from `azimuth` degrees round from the front
 * (negative = from the left) and `elevation` degrees up, `distance` mm away
 * (Infinity = orthographic). `scale` is stage units per mm at the target;
 * `at` is where the target lands on stage. `roll` tilts the image (degrees).
 */
export function makeCamera(o: {
  target: V3;
  azimuth: number;
  elevation: number;
  distance: number;
  scale: number;
  at: [number, number];
  roll?: number;
}): Camera {
  const az = o.azimuth * DEG;
  const el = o.elevation * DEG;
  const back: V3 = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)];
  let right: V3 = [Math.cos(az), 0, -Math.sin(az)];
  let up = cross(back, right);
  if (o.roll) {
    const r = o.roll * DEG;
    const c = Math.cos(r);
    const s = Math.sin(r);
    const r2: V3 = [right[0] * c + up[0] * s, right[1] * c + up[1] * s, right[2] * c + up[2] * s];
    up = [up[0] * c - right[0] * s, up[1] * c - right[1] * s, up[2] * c - right[2] * s];
    right = r2;
  }
  const ortho = !Number.isFinite(o.distance);
  const d = ortho ? 1200 : o.distance;
  return {
    eye: [o.target[0] + back[0] * d, o.target[1] + back[1] * d, o.target[2] + back[2] * d],
    right,
    up,
    back,
    focal: ortho ? 0 : o.scale * o.distance,
    scale: o.scale,
    cx: o.at[0],
    cy: o.at[1],
  };
}

/** Stage position of a model point, and its depth along the view (mm). */
export function project(cam: Camera, p: V3): [number, number, number] {
  const v = sub(p, cam.eye);
  const xc = dot(v, cam.right);
  const yc = dot(v, cam.up);
  const zc = -dot(v, cam.back);
  if (cam.focal > 0) return [cam.cx + (cam.focal * xc) / zc, cam.cy - (cam.focal * yc) / zc, zc];
  return [cam.cx + cam.scale * xc, cam.cy - cam.scale * yc, zc];
}

/** Stage units per mm at a model point (perspective shrinks with distance). */
export function scaleAt(cam: Camera, p: V3): number {
  if (cam.focal <= 0) return cam.scale;
  const zc = -dot(sub(p, cam.eye), cam.back);
  return cam.focal / zc;
}

// ---- GLSL from model data ----------------------------------------------------------------------------

/** A number as a GLSL float literal. */
export const f = (n: number): string => {
  const s = n.toFixed(4).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
/** A point as a GLSL vec3 literal. */
export const v3 = (p: readonly number[]) => `vec3(${f(p[0])}, ${f(p[1])}, ${f(p[2])})`;

const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len3 = (a: V3) => Math.hypot(a[0], a[1], a[2]);

/**
 * A centripetal Catmull-Rom spline through control points, which neither overshoots nor kinks
 * where the points are unevenly spaced, sampled finely (every 0.4 mm or so, and never below minY).
 */
function splineDense(ctrl: V3[], minY = -Infinity): V3[] {
  const n = ctrl.length;
  const lerp = (a: V3, b: V3, ta: number, tb: number, t: number): V3 => {
    const k = (t - ta) / (tb - ta);
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  };
  // beyond each end, a point mirrored through it, so the ends leave along their first span
  const at = (i: number): V3 => {
    if (i < 0) return sub3(ctrl[0], sub3(ctrl[1], ctrl[0]));
    if (i >= n) return sub3(ctrl[n - 1], sub3(ctrl[n - 2], ctrl[n - 1]));
    return ctrl[i];
  };
  const dense: V3[] = [];
  for (let i = 0; i < n - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const t0 = 0;
    const t1 = t0 + Math.sqrt(len3(sub3(p1, p0)));
    const t2 = t1 + Math.sqrt(len3(sub3(p2, p1)));
    const t3 = t2 + Math.sqrt(len3(sub3(p3, p2)));
    const steps = Math.max(8, Math.ceil(len3(sub3(p2, p1)) / 0.4));
    for (let k = 0; k < steps; k++) {
      const t = t1 + ((t2 - t1) * k) / steps;
      const a1 = lerp(p0, p1, t0, t1, t);
      const a2 = lerp(p1, p2, t1, t2, t);
      const a3 = lerp(p2, p3, t2, t3, t);
      const q = lerp(lerp(a1, a2, t0, t2, t), lerp(a2, a3, t1, t3, t), t1, t2, t);
      dense.push([q[0], Math.max(q[1], minY), q[2]]);
    }
  }
  dense.push(ctrl[n - 1]);
  return dense;
}

/**
 * Smooth path through control points, as straight pieces for the tube below: the spline above,
 * keeping a corner only once the curve has turned maxTurn degrees since the last one, so there
 * are many short pieces round a bend and one long piece along a straight run.
 */
export function smoothPath(ctrl: V3[], minY = -Infinity, maxTurn = 3): V3[] {
  const dense = splineDense(ctrl, minY);
  const dir = (a: V3, b: V3): V3 => {
    const d = sub3(b, a);
    const l = len3(d) || 1;
    return [d[0] / l, d[1] / l, d[2] / l];
  };
  const cosMax = Math.cos((maxTurn * Math.PI) / 180);
  const out: V3[] = [dense[0]];
  let ref = dir(dense[0], dense[1]);
  for (let i = 1; i < dense.length - 1; i++) {
    const d = dir(dense[i], dense[i + 1]);
    if (d[0] * ref[0] + d[1] * ref[1] + d[2] * ref[2] < cosMax) {
      out.push(dense[i]);
      ref = d;
    }
  }
  out.push(dense[dense.length - 1]);
  return out;
}

/**
 * GLSL for a tube along a path: distance to the nearest piece minus the radius, inside a bounding
 * box. The pieces are tested in short runs, each skipped when its own box is farther than the
 * nearest piece found so far, so a finely curved cable costs little more than a coarse one.
 * Needs sdBox and sdSeg in the shader.
 */
export function tube(name: string, pts: V3[], r: number): string {
  const box = (list: V3[]) => {
    const lo = [Infinity, Infinity, Infinity];
    const hi = [-Infinity, -Infinity, -Infinity];
    for (const p of list) for (let i = 0; i < 3; i++) (lo[i] = Math.min(lo[i], p[i])), (hi[i] = Math.max(hi[i], p[i]));
    return { c: lo.map((l, i) => (l + hi[i]) / 2), h: lo.map((l, i) => (hi[i] - l) / 2) };
  };
  const all = box(pts);
  const runs: string[] = [];
  for (let i = 0; i < pts.length - 1; i += 8) {
    const run = pts.slice(i, Math.min(pts.length, i + 9));
    const b = box(run);
    const segs = run.slice(1).map((p, k) => `    d = min(d, sdSeg(p, ${v3(run[k])}, ${v3(p)}));`).join('\n');
    runs.push(`  if (sdBox(p - ${v3(b.c)}, ${v3(b.h)}) < d) {\n${segs}\n  }`);
  }
  return `float ${name}Box(vec3 p) { return sdBox(p - ${v3(all.c)}, ${v3(all.h.map((h) => h + r + 1))}); }
float ${name}(vec3 p) {
  float d = 1e5;
${runs.join('\n')}
  return d - ${f(r)};
}`;
}
