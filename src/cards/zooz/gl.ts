import { DRIP_AT, FLOOR_Y, FORK_LIFT, HOUSING, LEVER, PIPE_R, PROBE, PROBE_AXES, VALVE, WALL_Z, BUTTON, probePoint, type Camera, type V3 } from './model';

/**
 * The scene is ray-marched on the GPU: one signed-distance model of the
 * Titan, the ball valve, the copper line, the cables and the leak probe,
 * lit by a small room (soft key light, ceiling, walls and floor bounce) with
 * soft shadows, ambient occlusion and environment reflections. The turning
 * parts (drive sleeve, fork, stem, lever) are the same solids rotated about
 * the stem, so every lever angle is a true view of one 3D object.
 *
 * Every card shares one WebGL context on a detached canvas; a frame is drawn
 * there and copied into the card's own 2D canvas, so any number of cards stay
 * within the browser's context limit.
 */

const f = (n: number): string => {
  const s = n.toFixed(4).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3 = (p: readonly number[]) => `vec3(${f(p[0])}, ${f(p[1])}, ${f(p[2])})`;

/**
 * Smooth path through control points, as straight pieces for the tube below. The curve is a
 * centripetal Catmull-Rom spline, which neither overshoots nor kinks where the points are unevenly
 * spaced. It is sampled finely (never below minY, so a cable easing onto the floor rests on it),
 * then a corner is kept only once the curve has turned maxTurn degrees since the last one: many
 * short pieces round a bend, one long piece along a straight run.
 */
function smoothPath(ctrl: V3[], minY = -Infinity, maxTurn = 3): V3[] {
  const n = ctrl.length;
  const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const lerp = (a: V3, b: V3, ta: number, tb: number, t: number): V3 => {
    const k = (t - ta) / (tb - ta);
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  };
  const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
  // beyond each end, a point mirrored through it, so the ends leave along their first span
  const at = (i: number): V3 => {
    if (i < 0) return sub(ctrl[0], sub(ctrl[1], ctrl[0]));
    if (i >= n) return sub(ctrl[n - 1], sub(ctrl[n - 2], ctrl[n - 1]));
    return ctrl[i];
  };
  const dense: V3[] = [];
  for (let i = 0; i < n - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const t0 = 0;
    const t1 = t0 + Math.sqrt(len(sub(p1, p0)));
    const t2 = t1 + Math.sqrt(len(sub(p2, p1)));
    const t3 = t2 + Math.sqrt(len(sub(p3, p2)));
    const steps = Math.max(8, Math.ceil(len(sub(p2, p1)) / 0.4));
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
  const dir = (a: V3, b: V3): V3 => {
    const d = sub(b, a);
    const l = len(d) || 1;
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
 */
function tube(name: string, pts: V3[], r: number): string {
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

// The Titan's lead leaves the back of the left leg, runs back and left behind the left clamp, sags
// onto the floor beside it and runs off along the floor.
const POWER_R = 2.3;
const POWER = smoothPath(
  [
    [-47, 58, -23],
    [-49, 53, -29.5],
    [-58, 44, -32],
    [-71, 26, -32],
    [-78, -6, -30],
    [-81, -44, -26],
    [-82.5, FLOOR_Y + 14, -20.5],
    [-84.5, FLOOR_Y + 6.5, -14.5],
    [-87.5, FLOOR_Y + 3.4, -10],
    [-92, FLOOR_Y + POWER_R + 0.25, -6],
    [-98, FLOOR_Y + POWER_R + 0.02, -2.5],
    [-120, FLOOR_Y + POWER_R, 2],
    [-200, FLOOR_Y + POWER_R, 8],
    [-340, FLOOR_Y + POWER_R, 11],
    [-560, FLOOR_Y + POWER_R, 12],
  ],
  FLOOR_Y + POWER_R,
);
// The probe's lead: straight out of the strain relief at its peak, sagging gently onto the floor over
// the next 25 mm (heights of its centre above the floor below), then running off to the left across
// the floor in front of the valve in one long, gentle curve.
const PROBE_R = 1.1;
const PROBE_LEAD = smoothPath([
  ...[
    [3.2, 4.0],
    [6, 3.95],
    [10, 3.6],
    [14, 2.95],
    [18, 2.2],
    [22, 1.6],
    [26, 1.25],
    [30, 1.1],
  ].map(([v, y]) => probePoint(0, PROBE.h + v, y - PROBE.d / 2)),
  [PROBE.x - 61, FLOOR_Y + PROBE_R, PROBE.z - 4.5],
  [PROBE.x - 84, FLOOR_Y + PROBE_R, PROBE.z - 2],
  [PROBE.x - 118, FLOOR_Y + PROBE_R, PROBE.z + 3],
  [PROBE.x - 184, FLOOR_Y + PROBE_R, PROBE.z + 9],
  [PROBE.x - 334, FLOOR_Y + PROBE_R, PROBE.z + 15],
  [-640, FLOOR_Y + PROBE_R, PROBE.z + 16],
], FLOOR_Y + PROBE_R);
/** Bounding box (centre, half extents) of the probe lying on the floor, ears and strain relief included. */
const PROBE_BOUND = (() => {
  const lo = [Infinity, Infinity, Infinity];
  const hi = [-Infinity, -Infinity, -Infinity];
  for (const u of [-PROBE.w / 2 - 3, PROBE.w / 2 + 3]) {
    for (const v of [-1, PROBE.h + 4.5]) {
      for (const w of [-PROBE.d / 2 - 0.5, PROBE.d / 2 + 1]) {
        const q = probePoint(u, v, w);
        for (let i = 0; i < 3; i++) (lo[i] = Math.min(lo[i], q[i])), (hi[i] = Math.max(hi[i], q[i]));
      }
    }
  }
  return { c: lo.map((l, i) => (l + hi[i]) / 2), h: lo.map((l, i) => (hi[i] - l) / 2) };
})();
const { along: PROBE_ALONG, across: PROBE_ACROSS, mid: PROBE_MID } = PROBE_AXES;
/** Slope of the probe's faces above the V across them, toward the peak (mm in per mm along). */
const BEVEL = 0.22;

const H = HOUSING;
const V = VALVE;
const L = LEVER;
const riser = (() => {
  const [au, ay] = L.riser.a;
  const [bu, by] = L.riser.b;
  const len = Math.hypot(bu - au, by - ay);
  return { cu: (au + bu) / 2, cy: (ay + by) / 2, ca: (bu - au) / len, sa: (by - ay) / len, hl: len / 2 };
})();

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uOrigin;
uniform vec2 uStep;
uniform float uH;
uniform vec3 uEye;
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uBack;
uniform float uFocal;
uniform float uScale;
uniform vec2 uCenter;
uniform float uAngle;
uniform float uFrost;
uniform float uWet;
uniform float uDark;
uniform float uLayer;
uniform float uWater;
uniform vec3 uTint;
uniform float uBare;

#define M_COPPER 1.0
#define M_BRASS 2.0
#define M_SOLDER 3.0
#define M_STEEL 4.0
#define M_GRIP 5.0
#define M_WHITE 6.0
#define M_CLAMP 7.0
#define M_PAD 8.0
#define M_KNOB 9.0
#define M_STAINLESS 10.0
#define M_DELRIN 11.0
#define M_CABLE 12.0
#define M_LEAD 13.0
#define M_PROBE 14.0
#define M_CONTACT 15.0

// front faces of the legs (z, mm): the right one sits well back so the open handle swings past it
#define LEG_ZF_L 15.0
#define LEG_ZF_R -10.5
// radius of each leg's outer front edge
#define LEG_R_L 12.0
#define LEG_R_R 6.0

float gC;
float gS;

// ---- noise ---------------------------------------------------------------------------------------
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 u = fract(p);
  u = u * u * (3.0 - 2.0 * u);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}
float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 u = fract(p);
  u = u * u * (3.0 - 2.0 * u);
  float a = mix(mix(hash13(i), hash13(i + vec3(1.0, 0.0, 0.0)), u.x), mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), u.x), u.y);
  float b = mix(mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), u.x), mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), u.x), u.y);
  return mix(a, b, u.z);
}
float fbm2(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.4);
    a *= 0.5;
  }
  return s;
}

// ---- distance primitives -------------------------------------------------------------------------
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}
float sdRBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}
float sdRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
/** Rounded cylinder: radial distance pr, axial coordinate py, radius r, half length h, edge radius e. */
float sdCyl(float pr, float py, float r, float h, float e) {
  vec2 d = vec2(pr - r + e, abs(py) - h + e);
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - e;
}
float sdSeg(vec3 p, vec3 a, vec3 b) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}
float sdSeg2(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}
/** Hexagon in 2D, r = apothem (half the size across flats). */
float sdHex(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}
/** 2D box with its own radius per corner: r = (+x+y, +x-y, -x+y, -x-y). */
float sdRBox4(vec2 p, vec2 b, vec4 r) {
  r.xy = (p.x > 0.0) ? r.xy : r.zw;
  r.x = (p.y > 0.0) ? r.x : r.y;
  vec2 q = abs(p) - b + r.x;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r.x;
}
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
float rinter(float a, float b, float r) {
  vec2 u = max(vec2(r + a, r + b), vec2(0.0));
  return min(-r, max(a, b)) + length(u);
}
vec2 opU(vec2 a, vec2 b) {
  return a.x < b.x ? a : b;
}

// ---- the valve (fixed parts) ---------------------------------------------------------------------
vec2 mapValve(vec3 p) {
  float r = length(p.yz);
  float ax = abs(p.x);
  // cast body: barrel, a short taper into the left cup, the hex end piece of the two-piece body on the right
  float barrel = sdCyl(r, p.x - ${f((V.barrelX[0] + V.barrelX[1]) / 2)}, ${f(V.barrelR)}, ${f((V.barrelX[1] - V.barrelX[0]) / 2)}, 3.0);
  float taper = max(r - mix(${f(V.barrelR - 1.5)}, ${f(V.cupR)}, clamp((${f(V.barrelX[0])} - p.x) / ${f(V.taperX[1] - V.taperX[0])}, 0.0, 1.0)), abs(p.x - ${f((V.taperX[0] + V.taperX[1]) / 2)}) - ${f((V.taperX[1] - V.taperX[0]) / 2 + 0.6)});
  float ring = max(sdHex(p.yz, ${f(V.ringApothem)}) - 0.6, abs(p.x - ${f((V.ringX[0] + V.ringX[1]) / 2)}) - ${f((V.ringX[1] - V.ringX[0]) / 2)});
  // sweat cups, with a small bead at each mouth
  float cupL = sdCyl(r, p.x - ${f((V.taperX[0] - V.cupEnd) / 2)}, ${f(V.cupR)}, ${f((V.cupEnd + V.taperX[0]) / 2)}, 1.0);
  float cupR = sdCyl(r, p.x - ${f((V.ringX[1] + V.cupEnd) / 2)}, ${f(V.cupR)}, ${f((V.cupEnd - V.ringX[1]) / 2)}, 1.0);
  float body = smin(barrel, min(taper, cupL), 2.0);
  body = min(body, min(ring, cupR));
  // stem neck and hex packing nut
  float boss = sdCyl(length(p.xz), p.y - ${f(V.bossTop - 6)}, ${f(V.bossR)}, 6.0, 1.4);
  body = smin(body, boss, 3.0);
  float nut = max(sdHex(p.xz, ${f(V.nutApothem)}) - 0.4, abs(p.y - ${f((V.bossTop + V.nutTop) / 2)}) - ${f((V.nutTop - V.bossTop) / 2)});
  body = min(body, nut);
  // drain cap on the front, low on the barrel
  vec2 dc = p.xy - vec2(${f(V.drain.x)}, ${f(V.drain.y)});
  float cap = sdCyl(length(dc), p.z - ${f(V.drain.z - 5)}, ${f(V.drain.r)}, 5.0, 0.9);
  body = smin(body, cap, 1.4);
  vec2 res = vec2(body, M_BRASS);
  // solder fillets where the pipe enters the cups
  float solder = length(vec2(r - ${f(PIPE_R + 0.3)}, ax - ${f(V.cupEnd + 0.15)})) - 1.0;
  res = opU(res, vec2(solder, M_SOLDER));
  return res;
}

// ---- the turning parts, in the stem's frame (q.z along the handle) -------------------------------
vec3 toRotor(vec3 p) {
  return vec3(gC * p.x - gS * p.z, p.y, gS * p.x + gC * p.z);
}
vec2 mapRotor(vec3 p) {
  vec3 q = toRotor(p);
  float pr = length(q.xz);
  // drive sleeve, from the top of the fork up into the collar
  float sleeveBot = uBare > 0.5 ? 36.0 : ${f(36 + FORK_LIFT)};
  float sleeve = sdCyl(pr, q.y - 0.5 * (sleeveBot + 57.1), 12.6, 0.5 * (57.1 - sleeveBot), 0.9);
  // fork (grey Delrin, as on the LR): a U round the foot of the sleeve, rounded behind and open in
  // front, its two prongs reaching forward either side of the handle with a short tooth at each tip
  // (the underside, straight-on and parts shots). Installed, it rides on the handle FORK_LIFT higher
  // than it hangs in the product shots, which are rendered with uBare.
  vec3 qf0 = q - vec3(0.0, uBare > 0.5 ? 0.0 : ${f(FORK_LIFT)}, 0.0);
  float plan = min(length(qf0.xz - vec2(0.0, 2.5)) - 16.5, sdRBox4(vec2(qf0.x, qf0.z - 12.0), vec2(16.5, 9.5), vec4(3.0, 0.0, 3.0, 0.0)));
  vec2 fe = vec2(plan + 1.0, abs(qf0.y - 28.25) - 6.75);
  float fork = min(max(fe.x, fe.y), 0.0) + length(max(fe, 0.0)) - 1.0;
  float teeth = sdRBox(vec3(abs(qf0.x) - 13.35, qf0.y - 19.5, qf0.z - 18.25), vec3(3.15, 4.5, 3.25), 0.7);
  fork = smin(fork, teeth, 1.0);
  // the slot the handle sits in, open in front and underneath
  float slot = max(sdRBox4(vec2(qf0.x, qf0.z - 21.0), vec2(8.2, 30.0), vec4(0.0, 5.0, 0.0, 5.0)), qf0.y - 31.0);
  fork = max(fork, -slot);
  fork = smin(fork, sleeve, 2.5);
  vec2 res = vec2(fork, M_DELRIN);
  // lever: flat end on the stem, riser, dipped grip
  float flatEnd = sdRBox(q - vec3(0.0, ${f((L.flat.y0 + L.flat.y1) / 2)}, ${f((L.flat.u0 + L.flat.u1) / 2)}), vec3(${f(L.flat.w)}, ${f((L.flat.y1 - L.flat.y0) / 2)}, ${f((L.flat.u1 - L.flat.u0) / 2)}), 0.8);
  vec2 rl = vec2(q.z - ${f(riser.cu)}, q.y - ${f(riser.cy)});
  rl = vec2(${f(riser.ca)} * rl.x + ${f(riser.sa)} * rl.y, -${f(riser.sa)} * rl.x + ${f(riser.ca)} * rl.y);
  float ris = sdRBox(vec3(q.x, rl.y, rl.x), vec3(${f(L.riser.w)}, ${f(L.riser.t)}, ${f(riser.hl + 1.2)}), 0.6);
  float metal = min(flatEnd, ris);
  float stem = sdCyl(pr, q.y - ${f((V.nutTop + L.flat.y0) / 2)}, 3.6, ${f((L.flat.y0 - V.nutTop) / 2 + 0.4)}, 0.3);
  float lnut = max(sdHex(q.xz, 5.0) - 0.3, abs(q.y - ${f(L.flat.y1 + 1.75)}) - 1.75);
  metal = min(metal, min(stem, lnut));
  if (uBare > 0.5) return res;
  res = opU(res, vec2(metal, M_STEEL));
  float gl2 = sdRect(vec2(q.x, q.z - ${f((L.grip.u0 + L.grip.u1) / 2)}), vec2(${f(L.grip.w)}, ${f((L.grip.u1 - L.grip.u0) / 2)}), 5.0);
  vec2 gw = vec2(gl2 + 2.4, abs(q.y - ${f(L.grip.y)}) - ${f(L.grip.t)} + 2.4);
  float grip = min(max(gw.x, gw.y), 0.0) + length(max(gw, 0.0)) - 2.4;
  res = opU(res, vec2(grip, M_GRIP));
  return res;
}

// ---- housing, legs and collar --------------------------------------------------------------------
/** Plan of the housing: a superellipse, squarer behind (where the legs come down) than in front. */
float sdPlan(vec2 q) {
  vec2 ab = vec2(${f(H.a)}, ${f(H.b)});
  float n = q.y < 0.0 ? 3.4 : ${f(H.n)};
  vec2 u = max(abs(q) / ab, vec2(1e-4));
  vec2 un = pow(u, vec2(n));
  float s = un.x + un.y;
  float fr = pow(s, 1.0 / n);
  vec2 g = pow(u, vec2(n - 1.0)) / ab * pow(s, 1.0 / n - 1.0);
  return (fr - 1.0) / max(length(g), 1e-3);
}
/** Piecewise-linear profile through (y0, a0), (y1, a1), (y2, a2). */
float pw3(float y, vec2 k0, vec2 k1, vec2 k2) {
  return y < k1.x ? mix(k0.y, k1.y, clamp((y - k0.x) / (k1.x - k0.x), 0.0, 1.0)) : mix(k1.y, k2.y, clamp((y - k1.x) / (k2.x - k1.x), 0.0, 1.0));
}
/**
 * A leg: outer and inner faces as measured on the straight-on LR shot, front and back faces from the
 * fitted three-quarter shot. Its front face is flat all the way up and meets the underside of the
 * housing in a small fillet, with no bulge.
 */
float sdLeg(vec3 p, float xo, float xi, float zf, float zb, vec4 rc) {
  float d2 = sdRBox4(vec2(p.x - 0.5 * (xo + xi), p.z - 0.5 * (zf + zb)), vec2(0.5 * abs(xo - xi), 0.5 * (zf - zb)), rc);
  return max(d2 * 0.85, max(33.0 - p.y, p.y - 76.0));
}
/** Elliptical round between a plan outline (dp) and a height plane (dy): rx across, ry up or down. */
float capRound(float dp, float dy, float rx, float ry) {
  vec2 w = vec2(dp + rx, dy * (rx / ry) + rx);
  return (min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - rx) * min(1.0, ry / rx);
}
float mapHousing(vec3 p) {
  vec2 q = vec2(p.x, p.z - ${f(H.zc)});
  float dp = sdPlan(q);
  float top = ${f(H.crown)} - ${f(H.domeX)} * (q.x / 60.0) * (q.x / 60.0) - ${f(H.domeZ)} * (q.y / 29.0) * (q.y / 29.0);
  // the underside is about 3 mm higher at the right end of the arch than the left (LR shot)
  float bot = ${f(H.bottom)} + 0.6 + 1.5 * clamp(p.x / 30.0, -1.0, 1.0);
  float body = max(capRound(dp, p.y - top, 13.0, 18.0), capRound(dp, bot - p.y, 16.0, 15.0));
  float yl = p.y;
  float legL = sdLeg(p, pw3(yl, vec2(35.0, -64.3), vec2(55.0, -68.5), vec2(66.0, -70.3)), pw3(yl, vec2(35.0, -40.1), vec2(55.0, -38.3), vec2(64.0, -35.0)), LEG_ZF_L, -21.0, vec4(4.0, 4.0, LEG_R_L, 4.0));
  float legR = sdLeg(p, pw3(yl, vec2(35.0, 61.2), vec2(55.0, 62.6), vec2(66.0, 64.1)), pw3(yl, vec2(35.0, 41.9), vec2(55.0, 40.4), vec2(64.0, 37.5)), LEG_ZF_R, -21.0, vec4(LEG_R_R, 4.0, 4.0, 4.0));
  // The legs never reach outside the housing's outline, and their fillet fades out toward it, so the
  // case runs down into them flush, with no lip at the seam (the fillet stays in the arch's corners).
  float legs = max(min(legL, legR), dp - 0.2);
  body = smin(body, legs, 0.2 + 4.8 * smoothstep(1.0, 7.0, -dp));
  float collar = sdCyl(length(p.xz), p.y - 62.5, 15.8, 5.4, 1.1);
  return smin(body, collar, 2.0);
}

// ---- clamps --------------------------------------------------------------------------------------
/** Side profile (y, z) of a clamp: a C round the pipe, open underneath. */
float clampProfile(vec3 p, float ybot) {
  // top block under the leg, and the jaw: a band round the pipe whose front stays flat for the knob
  float block = sdRBox4(vec2(p.z - 0.5, p.y - 22.0), vec2(24.0, 11.5), vec4(4.0, 2.0, 4.0, 2.0));
  float band = length(p.yz - vec2(-1.0, 1.0)) - 23.6;
  float front = sdRBox4(vec2(p.z - 16.5, p.y - 0.5 * (24.0 + ybot)), vec2(8.0, 0.5 * (24.0 - ybot)), vec4(3.0, 9.0, 3.0, 4.0));
  float outer = smin(smin(block, band, 4.0), front, 3.0);
  float bore = length(p.yz) - 14.6;
  // the jaws part underneath, the gap a little behind centre
  float slot = sdRect(vec2(p.z + 1.5, p.y + 24.0), vec2(7.5, 20.0), 2.5);
  return max(outer, -min(bore, slot));
}
vec2 mapClamp(vec3 p, float right) {
  float xa;
  float xb;
  float ybot;
  if (right > 0.5) {
    xa = 44.2 + 1.3 * smoothstep(-8.0, -18.0, p.y) - 6.9 * smoothstep(12.0, 27.0, p.y);
    xb = 64.8 - 2.7 * smoothstep(-8.0, -18.0, p.y) + 4.3 * smoothstep(9.0, 21.0, p.y);
    ybot = -18.0;
  } else {
    xa = -64.6 + 2.3 * smoothstep(-8.0, -19.5, p.y) - 4.2 * smoothstep(8.0, 22.0, p.y);
    xb = -41.1 - 2.8 * smoothstep(-8.0, -19.0, p.y) + 5.7 * smoothstep(14.0, 25.0, p.y);
    ybot = -20.0;
  }
  float dx = max(xa - p.x, p.x - xb);
  float body = rinter(clampProfile(p, ybot), dx, 1.6);
  vec2 res = vec2(body, M_CLAMP);
  // ribbed rubber liner inside the C
  float liner = abs(length(p.yz) - 12.85) - 1.75;
  float slot = sdRect(vec2(p.z - 1.0, p.y + 22.0), vec2(8.0, 18.0), 2.0);
  liner = max(max(liner, dx + 1.2), -slot);
  res = opU(res, vec2(liner, M_PAD));
  return res;
}

// ---- knobs: flat paddles standing straight out from the clamps -----------------------------------
// The same part on both clamps: a short hub on the clamp screw and a flat paddle you grip to turn it,
// a rounded triangle widening from the hub to a broad, rounded end (the parts and underside shots). The clamps' jaws hinge on opposite sides, so the left screw points a little up and
// the right one a little down (tilt, radians); psi turns the paddle about its screw (0 lies flat, as in
// the product shots; a quarter turn stands it upright).
/** A cone with round ends in 2D: circle r1 at the origin, circle r2 at (0, h), joined by tangents. */
float sdUnevenCapsule(vec2 p, float r1, float r2, float h) {
  p.x = abs(p.x);
  float b = (r1 - r2) / h;
  float a = sqrt(1.0 - b * b);
  float k = dot(p, vec2(-b, a));
  if (k < 0.0) return length(p) - r1;
  if (k > a * h) return length(p - vec2(0.0, h)) - r2;
  return dot(p, vec2(a, b)) - r1;
}
vec2 mapKnob(vec3 p, vec2 at, float tilt, float psi) {
  vec3 o = vec3(at, 24.3);
  vec3 a = vec3(0.0, sin(tilt), cos(tilt));
  vec3 v0 = vec3(0.0, cos(tilt), -sin(tilt));
  vec3 w = cos(psi) * vec3(1.0, 0.0, 0.0) + sin(psi) * v0;
  vec3 n = cos(psi) * v0 - sin(psi) * vec3(1.0, 0.0, 0.0);
  vec3 d = p - o;
  float la = dot(d, a);
  float lw = dot(d, w);
  float ln = dot(d, n);
  float rr = length(vec2(lw, ln));
  // straight sides flaring from the hub to a broad end that is round all the way across: a cone with
  // round ends, stretched half as wide again, so the end is a gentle arc rolling into well-rounded
  // corners, 25 mm across (squeezing x makes this a lower bound on the distance, as marching needs)
  float d2 = sdUnevenCapsule(vec2(lw / 1.5, la - 9.0), 3.0, 8.33, 12.67);
  float th = 3.4 - 0.03 * clamp(la - 10.0, 0.0, 20.0);
  vec2 ww = vec2(d2 + 2.4, abs(ln) - th + 2.4);
  float paddle = min(max(ww.x, ww.y), 0.0) + length(max(ww, 0.0)) - 2.4;
  float hub = sdCyl(rr, la - 9.0, 4.8, 4.6, 1.4);
  vec2 res = vec2(smin(paddle, hub, 2.6), M_KNOB);
  float screw = sdCyl(rr, la - 1.5, 2.4, 5.5, 0.3);
  return opU(res, vec2(screw, M_STAINLESS));
}

// ---- cables and the leak probe -----------------------------------------------------------------------
${tube('powerCable', POWER, POWER_R)}
${tube('probeLead', PROBE_LEAD, PROBE_R)}
/**
 * The leak probe, lying flat. In its own frame x runs across its face, y along it from the feet to the
 * peak and z out of its face, which looks up.
 */
vec2 mapProbe(vec3 p) {
  vec3 q0 = p - vec3(${f(PROBE.x)}, ${f(FLOOR_Y + PROBE.d / 2)}, ${f(PROBE.z)});
  vec3 q = vec3(dot(q0.xz, vec2(${f(PROBE_ACROSS[0])}, ${f(PROBE_ACROSS[1])})), dot(q0.xz, vec2(${f(PROBE_ALONG[0])}, ${f(PROBE_ALONG[1])})) + ${f(PROBE_MID)}, q0.y);
  float ux = abs(q.x);
  float wz = abs(q.z);
  // outline of the tab: square sides, a low roof up to the peak, two feet with a notch between them
  float outline = max(max(ux - ${f(PROBE.w / 2)}, (q.y + 0.54 * ux - ${f(PROBE.h)}) * 0.88), -q.y);
  outline = max(outline, -max(ux - 7.5, (q.y + 0.47 * ux - 6.0) * 0.905));
  // its faces: flat below a shallow V across them, bevelled back above it toward the peak
  float faces = max(wz - ${f(PROBE.d / 2)}, (wz + ${f(BEVEL)} * q.y - ${f(BEVEL * 0.35)} * ux - ${f(PROBE.d / 2 + BEVEL * 17.7)}) * ${f(1 / Math.hypot(1, BEVEL, BEVEL * 0.35))});
  float d = rinter(outline, faces, 0.8);
  // a mounting ear at each shoulder: a short tube through the tab
  vec2 ec = vec2(ux - 11.0, q.y - 22.0);
  d = smin(d, sdCyl(length(ec), q.z, 4.0, ${f(PROBE.d / 2)}, 0.7), 1.2);
  d = max(d, 1.8 - length(ec));
  // strain relief at the peak, with a ring round its top
  float rr = length(q.xz);
  d = smin(d, sdCyl(rr, q.y - ${f(PROBE.h + 0.8)}, 2.3, 2.6, 0.5), 1.0);
  d = min(d, sdCyl(rr, q.y - ${f(PROBE.h + 2.6)}, 2.8, 0.45, 0.3));
  vec2 res = vec2(d, M_PROBE);
  // the two pins: metal strips showing in a window on the face, and their ends in the notch between the feet
  float strips = sdRBox(vec3(ux - 1.8, q.y - 10.5, q.z - ${f(PROBE.d / 2 - 0.1)}), vec3(0.75, 3.6, 0.4), 0.2);
  float pins = sdRBox(vec3(ux - 1.8, q.y - 3.3, q.z), vec3(0.7, 2.6, 0.45), 0.2);
  return opU(res, vec2(min(strips, pins), M_CONTACT));
}

vec2 mapObj(vec3 p) {
  vec2 res = vec2(max(length(p.yz) - ${f(PIPE_R)}, abs(p.x) - 900.0), M_COPPER);
  if (uBare > 0.5) res.x = 1e5;
  if (uBare < 0.5 && sdBox(p - vec3(0.0, 5.0, 3.0), vec3(42.0, 24.0, 26.0)) < res.x) res = opU(res, mapValve(p));
  float br = max(length(p.xz) - 104.0, abs(p.y - 37.0) - 23.5);
  if (br < res.x) res = opU(res, mapRotor(p));
  if (sdBox(p - vec3(0.0, 70.0, 5.0), vec3(72.0, 38.0, 32.0)) < res.x) res = opU(res, vec2(mapHousing(p), M_WHITE));
  if (sdBox(p - vec3(-50.85, 6.75, 1.75), vec3(17.0, 27.0, 25.5)) < res.x) res = opU(res, mapClamp(p, 0.0));
  if (sdBox(p - vec3(53.2, 7.75, 1.75), vec3(16.5, 26.0, 25.5)) < res.x) res = opU(res, mapClamp(p, 1.0));
  // Knobs upright on the stage; lying flat, as in the LR product shot, for checks.
  float psi = uBare > 0.5 ? 0.0 : 1.5708;
  if (sdBox(p - vec3(-53.5, 18.0, 40.0), vec3(14.0, 20.0, 20.0)) < res.x) res = opU(res, mapKnob(p, vec2(-53.5, 11.0), 0.38, psi));
  if (sdBox(p - vec3(54.6, 0.0, 40.0), vec3(14.0, 17.0, 20.0)) < res.x) res = opU(res, mapKnob(p, vec2(54.6, 11.4), -0.47, psi));
  if (uBare > 0.5) return res;
  if (powerCableBox(p) < res.x) res = opU(res, vec2(powerCable(p), M_CABLE));
  if (probeLeadBox(p) < res.x) res = opU(res, vec2(probeLead(p), M_LEAD));
  if (sdBox(p - ${v3(PROBE_BOUND.c)}, ${v3(PROBE_BOUND.h)}) < res.x) res = opU(res, mapProbe(p));
  return res;
}

vec3 calcNormal(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * mapObj(p + k.xyy * e).x + k.yyx * mapObj(p + k.yyx * e).x + k.yxy * mapObj(p + k.yxy * e).x + k.xxx * mapObj(p + k.xxx * e).x);
}

/** Ray march; returns (t, material), material 0 for a miss. */
vec2 march(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  float t = tmin;
  for (int i = 0; i < 160; i++) {
    vec3 p = ro + rd * t;
    vec2 h = mapObj(p);
    float eps = max(0.02, pix * t);
    if (h.x < eps) return vec2(t, h.y);
    t += h.x * 0.85;
    if (t > tmax) break;
  }
  return vec2(-1.0, 0.0);
}

float softShadow(vec3 ro, vec3 rd, float k) {
  float res = 1.0;
  float t = 0.6;
  float ph = 1e5;
  for (int i = 0; i < 56; i++) {
    float h = mapObj(ro + rd * t).x;
    // The penumbra estimate from two samples only holds while h at most doubles per step; the minimum
    // step below can break that next to an edge, which would read as a hard false shadow.
    float y = h * h / (2.0 * ph);
    if (y >= h) y = 0.0;
    float d = sqrt(max(h * h - y * y, 0.0));
    res = min(res, k * d / max(0.0001, t - y));
    ph = h;
    t += clamp(h, 0.4, 14.0);
    if (res < 0.003 || t > 420.0) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 0.6 + 4.2 * float(i);
    float d = mapObj(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.72;
  }
  return clamp(1.0 - 0.05 * occ, 0.0, 1.0);
}

// ---- the room ------------------------------------------------------------------------------------------
// Light: a soft key from the upper left front (a window), a broad fill from the right, the white
// ceiling above and bounce from the floor. Dark: the same room at night, lit only by a work lamp up to
// the right whose warm pool falls off across the wall, with a dim cool ambient.
vec3 gKeyDir;
float gKeyAtt;
const vec3 LAMP = vec3(300.0, 430.0, 330.0);
const vec3 LAMP_AIM = vec3(0.0, 20.0, 0.0);
/** Point the key light at a shading point (the lamp is a point light with a soft cone). */
void setKey(vec3 p) {
  if (uDark > 0.5) {
    vec3 d = LAMP - p;
    float r = length(d);
    gKeyDir = d / r;
    float c = dot(-gKeyDir, normalize(LAMP_AIM - LAMP));
    float r0 = length(LAMP - LAMP_AIM);
    gKeyAtt = smoothstep(0.86, 0.985, c) * (r0 * r0) / (r * r);
  } else {
    gKeyDir = normalize(vec3(-0.24, 0.77, 0.59));
    gKeyAtt = 1.0;
  }
}
vec3 keyDir() {
  return gKeyDir;
}
vec3 keyCol() {
  return (uDark > 0.5 ? vec3(2.35, 2.12, 1.86) : vec3(2.55, 2.52, 2.45)) * gKeyAtt;
}
const float KEY_COS = 0.9877;
vec3 fillDir() {
  return uDark > 0.5 ? normalize(vec3(-0.7, 0.35, 0.6)) : normalize(vec3(0.85, 0.28, 0.45));
}
vec3 fillCol() {
  return uDark > 0.5 ? vec3(0.1, 0.12, 0.16) : vec3(0.55, 0.56, 0.58);
}

/** Radiance arriving from direction d; rough = how blurred (0 sharp … 1 diffuse). */
vec3 envRad(vec3 d, float rough) {
  float y = d.y;
  vec3 ceilC = uDark > 0.5 ? vec3(0.04, 0.043, 0.055) : vec3(0.95, 0.95, 0.97);
  vec3 wall = uDark > 0.5 ? vec3(0.03, 0.029, 0.03) : vec3(0.46, 0.45, 0.44);
  vec3 flr = uDark > 0.5 ? vec3(0.016, 0.015, 0.014) : vec3(0.2, 0.19, 0.18);
  float sky = smoothstep(0.2 - 0.3 * rough, 0.85 + 0.1 * rough, y);
  float gnd = smoothstep(0.05 + 0.2 * rough, -0.15 - 0.3 * rough, y);
  vec3 c = mix(mix(wall, ceilC, sky), flr, gnd);
  // the key light seen in reflections, widened by roughness
  vec3 kd = keyDir();
  float kc = dot(d, kd);
  float w = 0.012 + 0.35 * rough * rough;
  float blob = smoothstep(KEY_COS - w * 1.2, KEY_COS + 0.004, kc);
  c += keyCol() * blob * (1.0 / (1.0 + 40.0 * rough * rough)) * 9.0;
  // a broad soft box for the fill
  float fc = dot(d, fillDir());
  c += fillCol() * smoothstep(0.7 - 0.3 * rough, 0.95, fc) * 2.2;
  return c;
}

vec3 irradiance(vec3 n, float ao, float sh) {
  vec3 ceilC = uDark > 0.5 ? vec3(0.035, 0.04, 0.052) : vec3(0.78, 0.78, 0.8);
  vec3 grnd = uDark > 0.5 ? vec3(0.018, 0.016, 0.015) : vec3(0.2, 0.19, 0.175);
  float up = 0.5 + 0.5 * n.y;
  vec3 e = (ceilC * up + grnd * (1.0 - up)) * ao;
  float k = (dot(n, keyDir()) + 0.08) / 1.08;
  e += keyCol() * max(k, 0.0) * sh;
  e += fillCol() * max(dot(n, fillDir()), 0.0) * (0.5 + 0.5 * ao);
  return e;
}

// GGX specular from the key light (an area light: roughness widened by its size)
vec3 keySpec(vec3 n, vec3 v, float rough, vec3 F0) {
  vec3 l = keyDir();
  vec3 hv = normalize(l + v);
  float nl = max(dot(n, l), 0.0);
  float nv = max(dot(n, v), 1e-3);
  float nh = max(dot(n, hv), 0.0);
  float a = max(rough * rough, 0.012) + 0.02;
  float a2 = a * a;
  float dd = nh * nh * (a2 - 1.0) + 1.0;
  float D = a2 / (3.14159 * dd * dd);
  float kk = a * 0.5;
  float G = (nl / (nl * (1.0 - kk) + kk)) * (nv / (nv * (1.0 - kk) + kk));
  vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - dot(hv, v), 0.0, 1.0), 5.0);
  return F * (D * G / (4.0 * nv + 1e-3));
}

// ---- printed logo and button on the top ---------------------------------------------------------------
float sdZ(vec2 p) {
  float d = sdSeg2(p, vec2(-2.45, 2.55), vec2(2.35, 2.55));
  d = min(d, sdSeg2(p, vec2(2.35, 2.55), vec2(-2.45, -2.55)));
  d = min(d, sdSeg2(p, vec2(-2.45, -2.55), vec2(2.45, -2.55)));
  return d - 0.58;
}
float sdO(vec2 p) {
  return abs(length(p) - 2.62) - 0.58;
}
float sdLogo(vec2 p) {
  // "zooz", lower case, 6.3 mm tall, read from the front
  return min(min(sdZ(p - vec2(-10.2, 0.0)), sdO(p - vec2(-3.45, 0.0))), min(sdO(p - vec2(3.45, 0.0)), sdZ(p - vec2(10.2, 0.0))));
}

struct Mat {
  vec3 alb;
  vec3 f0;
  float rough;
  float metal;
};

vec3 bumpAlong(vec3 n, vec3 t, float amt) {
  return normalize(n + t * amt);
}

vec3 shadeObj(vec3 p, vec3 n, vec3 rd, float m, float pix) {
  setKey(p);
  vec3 v = -rd;
  Mat mt;
  mt.alb = vec3(0.8);
  mt.f0 = vec3(0.045);
  mt.rough = 0.4;
  mt.metal = 0.0;
  float aoK = 1.0;
  float frostable = 0.0;
  float wetK = 0.0;

  if (m == M_WHITE || m == M_CLAMP || m == M_PROBE) {
    mt.alb = vec3(0.82, 0.825, 0.83);
    mt.f0 = vec3(0.042);
    mt.rough = 0.34;
    if (m == M_WHITE) {
      // seam between the top shell and the lower shell
      float sg = 1.0 - smoothstep(0.18, 0.55, abs(p.y - ${f(H.seam)}));
      mt.alb *= 1.0 - 0.55 * sg * step(abs(n.y), 0.85);
      aoK *= 1.0 - 0.35 * sg;
      if (n.y > 0.8) {
        vec2 lp = vec2(p.x + 41.0, -(p.z + 5.0));
        float lg = sdLogo(lp);
        float cov = 1.0 - smoothstep(-0.25, 0.25, lg);
        mt.alb = mix(mt.alb, vec3(0.42, 0.43, 0.45), cov * 0.85);
        vec2 bp = p.xz - vec2(${f(BUTTON.x)}, ${f(BUTTON.z)});
        float br = length(bp);
        float ring = 1.0 - smoothstep(0.12, 0.45, abs(br - ${f(BUTTON.r)}));
        mt.alb *= 1.0 - 0.16 * ring;
        float inside = 1.0 - smoothstep(${f(BUTTON.r - 0.4)}, ${f(BUTTON.r)}, br);
        mt.alb *= 1.0 - 0.035 * inside;
        float ang = atan(bp.y, bp.x);
        float dots = (1.0 - smoothstep(0.25, 0.6, abs(br - 5.4))) * smoothstep(0.55, 0.85, cos(ang * 12.0));
        mt.alb *= 1.0 - 0.14 * dots;
      }
      if (n.z > 0.45 && p.y > 64.0 && p.y < 80.0) {
        // two keyhole slots and two small holes on the front of the lower shell
        vec2 a = vec2(abs(p.x) - 32.5, p.y - 71.0);
        float kh = min(length(a + vec2(0.0, 1.2)) - 2.4, sdRect(a - vec2(0.0, 1.6), vec2(1.05, 2.8), 1.0));
        float hole = length(vec2(abs(p.x) - 21.0, p.y - 72.0)) - 0.9;
        float cut = 1.0 - smoothstep(-0.2, 0.25, min(kh, hole));
        mt.alb *= 1.0 - 0.6 * cut;
        aoK *= 1.0 - 0.55 * cut;
      }
    } else if (m == M_CLAMP) {
      bool right = p.x > 0.0;
      float xc = right ? 53.8 : -51.85;
      // grey rubber tips under the jaws
      float tipY = right ? -18.0 : -20.0;
      if (p.y < tipY + 6.6 && p.z > 8.0 && abs(p.x - xc) < 7.6) {
        mt.alb = vec3(0.17, 0.172, 0.175);
        mt.rough = 0.62;
      }
      if (n.z > 0.6) {
        float g = 1.0;
        if (right) {
          float vg = min(abs(p.x - 49.6), abs(p.x - 60.9));
          g *= 1.0 - 0.5 * (1.0 - smoothstep(0.15, 0.5, vg)) * step(17.6, p.y);
          g *= 1.0 - 0.45 * (1.0 - smoothstep(0.15, 0.5, abs(p.y - 17.9))) * step(abs(p.x - 55.25), 13.5);
        } else {
          g *= 1.0 - 0.4 * (1.0 - smoothstep(0.15, 0.5, abs(p.y - 25.2)));
        }
        // dark hole round the screw
        vec2 sc = right ? vec2(54.6, 11.4) : vec2(-53.5, 11.0);
        float sr = length(p.xy - sc);
        g *= 1.0 - 0.75 * (1.0 - smoothstep(3.3, 3.9, sr));
        mt.alb *= g;
        aoK *= mix(1.0, g, 0.6);
      }
      if (abs(n.x) > 0.7) {
        // hinge and pivot pins on the sides
        vec2 pa = right ? vec2(25.0, 17.0) : vec2(25.5, 17.0);
        vec2 pb = right ? vec2(4.0, 19.0) : vec2(-2.0, 19.0);
        float pin = min(length(p.yz - pa), length(p.yz - pb)) - 1.9;
        if (pin < 0.0) {
          mt.alb = vec3(0.6);
          mt.f0 = vec3(0.6);
          mt.metal = 1.0;
          mt.rough = 0.25;
        }
      }
    } else {
      mt.alb = vec3(0.77, 0.775, 0.78);
    }
  } else if (m == M_PAD) {
    mt.alb = vec3(0.17, 0.172, 0.175);
    mt.rough = 0.6;
    float ph = atan(p.y, p.z);
    vec3 tng = normalize(vec3(0.0, cos(ph), -sin(ph)));
    n = bumpAlong(n, tng, 0.35 * sin(ph * 46.0));
    aoK *= 0.8 + 0.2 * (0.5 + 0.5 * sin(ph * 46.0 + 1.2));
  } else if (m == M_KNOB) {
    mt.alb = vec3(0.03, 0.043, 0.12);
    mt.rough = 0.42;
  } else if (m == M_DELRIN) {
    mt.alb = vec3(0.37, 0.375, 0.38);
    mt.rough = 0.4;
    vec3 q = toRotor(p);
    if (q.y > 48.6 && length(q.xz) > 11.8) {
      float ang = atan(q.z, q.x);
      vec3 tng = vec3(-sin(ang), 0.0, cos(ang));
      vec3 tw = vec3(gC * tng.x + gS * tng.z, 0.0, -gS * tng.x + gC * tng.z);
      float rib = sin(ang * 28.0);
      n = bumpAlong(n, tw, 0.55 * rib);
      mt.alb *= 0.86 + 0.14 * (0.5 + 0.5 * cos(ang * 28.0));
    }
  } else if (m == M_STEEL) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.56, 0.58, 0.6);
    mt.rough = 0.3;
    frostable = 1.0;
  } else if (m == M_GRIP) {
    mt.alb = vec3(0.012, 0.015, 0.045);
    mt.f0 = vec3(0.05);
    mt.rough = 0.16;
    frostable = 0.2;
  } else if (m == M_STAINLESS || m == M_CONTACT) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.62, 0.62, 0.63);
    mt.rough = 0.2;
  } else if (m == M_BRASS) {
    mt.metal = 1.0;
    float castN = vnoise3(p * 1.7) * 0.6 + vnoise3(p * 5.3) * 0.4;
    float big = vnoise3(p * 0.12 + 3.0);
    mt.f0 = vec3(0.6, 0.47, 0.27) * (0.74 + 0.2 * big) * (0.86 + 0.14 * castN);
    mt.rough = 0.42 + 0.16 * castN;
    float machined = step(${f(V.ringX[1])}, abs(p.x)) + step(${f(V.bossTop)}, p.y);
    mt.rough = mix(mt.rough, 0.24, clamp(machined, 0.0, 1.0));
    n = normalize(n + 0.06 * (vec3(vnoise3(p * 4.0), vnoise3(p * 4.0 + 7.0), vnoise3(p * 4.0 + 13.0)) - 0.5));
    frostable = 1.0;
    wetK = 1.0;
  } else if (m == M_COPPER) {
    mt.metal = 1.0;
    float ox = fbm2(vec2(p.x * 0.018, atan(p.y, p.z) * 0.9));
    float streak = vnoise(vec2(p.x * 0.004, atan(p.y, p.z) * 9.0));
    float nearJoint = 1.0 - smoothstep(${f(V.cupEnd + 1.0)}, ${f(V.cupEnd + 9.0)}, abs(p.x));
    float tarnish = clamp(0.25 + 0.65 * ox + 0.5 * nearJoint, 0.0, 1.0);
    mt.f0 = mix(vec3(0.9, 0.6, 0.47), vec3(0.5, 0.29, 0.2), tarnish) * (0.92 + 0.1 * streak);
    mt.rough = 0.26 + 0.2 * tarnish;
    frostable = 1.0;
    wetK = 1.0;
  } else if (m == M_SOLDER) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.55, 0.55, 0.54);
    mt.rough = 0.42;
    frostable = 1.0;
    wetK = 1.0;
  } else if (m == M_CABLE) {
    mt.alb = vec3(0.6, 0.61, 0.63);
    mt.rough = 0.38;
  } else if (m == M_LEAD) {
    mt.alb = vec3(0.76, 0.765, 0.77);
    mt.rough = 0.36;
  }

  // Water weeping from the downstream joint: a dark glossy film on its underside.
  if (wetK > 0.0 && uWet > 0.0) {
    float dj = length(vec2(p.x - ${f(DRIP_AT[0])}, max(p.y - ${f(DRIP_AT[1] + 3)}, 0.0)));
    float film = uWet * (1.0 - smoothstep(3.0, 9.0, dj)) * smoothstep(0.3, -0.5, n.y);
    mt.f0 *= 1.0 - 0.45 * film;
    mt.rough = mix(mt.rough, 0.05, film);
  }

  // Frost on the cold metal: patchy rime, heaviest on the upper surfaces, a faint dull film elsewhere.
  float fr = 0.0;
  if (frostable > 0.0 && uFrost > 0.0) {
    float patch = vnoise3(p * 0.28 + 11.0);
    float grain = vnoise3(p * 1.6) * 0.6 + vnoise3(p * 6.0) * 0.4;
    float cover = smoothstep(-0.45, 0.85, n.y) * 0.78 + 0.42 * patch + 0.28 * grain - 0.22;
    fr = uFrost * frostable * smoothstep(0.22, 0.72, cover);
    mt.f0 = mix(mt.f0, vec3(0.45), 0.25 * uFrost * frostable);
    mt.rough = mix(mt.rough, 0.6, 0.4 * uFrost * frostable);
    mt.alb = mix(mt.alb, vec3(0.86, 0.9, 0.94), fr);
    mt.metal = mix(mt.metal, 0.0, fr);
    mt.rough = mix(mt.rough, 0.8, fr);
  }

  float ao = calcAO(p, n) * aoK;
  vec3 l = keyDir();
  float sh = dot(n, l) > -0.1 && gKeyAtt > 0.001 ? softShadow(p + n * 0.25, l, uDark > 0.5 ? 14.0 : 9.0) : 0.0;
  vec3 r = reflect(rd, n);
  float nv = max(dot(n, v), 1e-3);
  vec3 F0 = mix(mt.f0, mt.alb, 0.0);
  vec3 col;
  if (mt.metal > 0.5) {
    vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
    float specOcc = clamp(ao * 1.15, 0.0, 1.0);
    // reflections of the room; below the horizon they pick up the occlusion of the nearby parts
    col = F * envRad(r, mt.rough) * specOcc * mix(0.55, 1.0, sh * 0.5 + 0.5 * step(0.0, r.y));
    col += keySpec(n, v, mt.rough, F0) * keyCol() * max(dot(n, l), 0.0) * sh;
    // a little diffuse from oxide and dirt
    col += F0 * 0.07 * irradiance(n, ao, sh) / 3.14159;
  } else {
    vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
    vec3 E = irradiance(n, ao, sh);
    // soft plastics scatter a little light past the terminator
    col = mt.alb / 3.14159 * E * (1.0 - F);
    col += F * envRad(r, mt.rough) * clamp(ao * 1.2, 0.0, 1.0) * (0.35 + 0.65 * (1.0 - mt.rough));
    col += keySpec(n, v, mt.rough, F0) * keyCol() * max(dot(n, l), 0.0) * sh;
  }
  if (fr > 0.0) {
    // ice crystals catch the light
    vec3 cell = floor(p * 3.2);
    float spark = step(0.985, hash13(cell)) * fr;
    col += spark * keyCol() * 0.7 * pow(max(dot(reflect(-l, n), v), 0.0), 3.0);
  }
  return col;
}

// ---- floor and wall -------------------------------------------------------------------------------------
vec3 floorAlbedo(vec2 xz) {
  float m1 = fbm2(xz * 0.006);
  float m2 = vnoise(xz * 0.05);
  float speck = vnoise(xz * 0.9);
  float s2 = step(0.86, hash12(floor(xz * 1.3)));
  vec3 base = uDark > 0.5 ? vec3(0.16, 0.155, 0.148) : vec3(0.33, 0.32, 0.305);
  return base * (0.84 + 0.22 * m1 + 0.06 * m2 + 0.05 * speck - 0.07 * s2);
}
vec3 wallAlbedo(vec2 xy) {
  float m = fbm2(xy * 0.004);
  float peel = vnoise(xy * 0.7);
  vec3 base = uDark > 0.5 ? vec3(0.2, 0.2, 0.205) : vec3(0.67, 0.645, 0.605);
  return base * (0.93 + 0.08 * m + 0.02 * peel);
}

vec3 shadeBackdrop(vec3 ro, vec3 rd, float pix, out float isFloor) {
  float tF = rd.y < 0.0 ? (${f(FLOOR_Y)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${f(WALL_Z)} - ro.z) / rd.z : 1e9;
  isFloor = 0.0;
  if (tF > 1e8 && tW > 1e8) return envRad(rd, 0.3);
  float t = min(tF, tW);
  vec3 p = ro + rd * t;
  vec3 n;
  vec3 alb;
  if (tF < tW) {
    n = vec3(0.0, 1.0, 0.0);
    alb = floorAlbedo(p.xz);
    isFloor = 1.0;
  } else {
    n = vec3(0.0, 0.0, 1.0);
    alb = wallAlbedo(p.xy);
  }
  setKey(p);
  // the corner where wall meets floor gathers less light
  float corner = isFloor > 0.5 ? p.z - ${f(WALL_Z)} : p.y - ${f(FLOOR_Y)};
  float cao = 0.55 + 0.45 * smoothstep(0.0, 90.0, corner);
  float ao = calcAO(p, n) * cao;
  vec3 l = keyDir();
  float sh = gKeyAtt > 0.001 ? softShadow(p + n * 0.3, l, uDark > 0.5 ? 12.0 : 7.0) : 0.0;
  vec3 E = irradiance(n, ao, sh);
  vec3 col = alb / 3.14159 * E;
  if (isFloor > 0.5) {
    float nv = max(-rd.y, 1e-3);
    vec3 r = reflect(rd, n);
    if (uWater > 0.5) {
      // under a film of water: darker, richer concrete and a clear mirror of the room and the valve
      col = alb * alb * 1.15 / 3.14159 * E;
      float Fw = 0.02 + 0.98 * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
      vec3 rc;
      vec2 h = march(p + r * 0.6, r, 0.0, 420.0, pix);
      if (h.y > 0.0) {
        vec3 hp = p + r * (h.x + 0.6);
        vec3 hn = calcNormal(hp, 0.05);
        rc = shadeObj(hp, hn, r, h.y, pix);
      } else {
        float tw2 = r.z < 0.0 ? (${f(WALL_Z)} - p.z) / r.z : 1e9;
        if (tw2 < 1e8) {
          vec3 wp = p + r * tw2;
          setKey(wp);
          rc = wallAlbedo(wp.xy) / 3.14159 * irradiance(vec3(0.0, 0.0, 1.0), 1.0, 1.0);
        } else rc = envRad(r, 0.0);
      }
      float Fb = min(0.7, Fw * (h.y > 0.0 ? 4.0 : 3.0));
      col = col * (1.0 - Fb) + rc * Fb;
    } else {
      // sealed concrete: a soft sheen at grazing angles
      float Fs = 0.03 + 0.97 * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
      col += Fs * 0.35 * envRad(r, 0.6) * ao;
    }
  }
  return col;
}

vec3 tonemap(vec3 x) {
  x *= uDark > 0.5 ? 1.2 : 1.38;
  vec3 c = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}

void main() {
  vec2 s = vec2(uOrigin.x + gl_FragCoord.x * uStep.x, uOrigin.y + (uH - gl_FragCoord.y) * uStep.y);
  gC = cos(uAngle);
  gS = sin(uAngle);
  vec2 d = vec2(s.x - uCenter.x, uCenter.y - s.y);
  vec3 ro;
  vec3 rd;
  float pix;
  if (uFocal > 0.0) {
    ro = uEye;
    rd = normalize(uRight * d.x + uUp * d.y - uBack * uFocal);
    pix = 0.6 * uStep.x / uFocal;
  } else {
    ro = uEye + (uRight * d.x + uUp * d.y) / uScale;
    rd = -uBack;
    pix = 0.0;
  }
  if (uLayer < 0.5) {
    float isFloor;
    vec3 c = shadeBackdrop(ro, rd, pix, isFloor);
    gl_FragColor = vec4(tonemap(c), 1.0);
    return;
  }
  float tmax = 2500.0;
  vec2 h = march(ro, rd, 1.0, tmax, pix);
  if (h.y <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec3 p = ro + rd * h.x;
  vec3 n = calcNormal(p, max(0.012, pix * h.x * 0.5));
  vec3 c = shadeObj(p, n, rd, h.y, pix);
  vec3 o = tonemap(c);
  if (uLayer > 1.5) o = mix(o, uTint, 0.35);
  gl_FragColor = vec4(o, 1.0);
}
`;

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

// ---- renderer -------------------------------------------------------------------------------------------

export interface SceneState {
  /** Lever angle, degrees: 0 closed (across the pipe) … 90 open (along it). */
  angle: number;
  /** Frost on the metal, 0..1. */
  frost: number;
  /** Water film on the leaking joint, 0..1. */
  wet: number;
  dark: boolean;
  /** The actuator alone, off the pipe (checks against Zooz's product shots). */
  bare?: boolean;
}

export type Layer = 'backdrop' | 'water' | 'objects' | 'trace';

const UNIFORMS = [
  'uOrigin', 'uStep', 'uH', 'uEye', 'uRight', 'uUp', 'uBack', 'uFocal', 'uScale', 'uCenter',
  'uAngle', 'uFrost', 'uWet', 'uDark', 'uLayer', 'uWater', 'uTint', 'uBare',
] as const;

interface Ctx {
  gl: WebGLRenderingContext;
  canvas: HTMLCanvasElement;
  prog: WebGLProgram;
  u: Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;
}

let ctx: Ctx | undefined;
let broken = false;
const listeners = new Set<() => void>();

/** Called when the shared context comes back after a loss (cards redraw). */
export function onRestore(cb: () => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function compile(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS) && !gl.isContextLost()) {
    const log = gl.getShaderInfoLog(sh);
    throw new Error(`zooz shader: ${log}`);
  }
  return sh;
}

function setup(canvas: HTMLCanvasElement): Ctx | undefined {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false,
    powerPreference: 'default',
  }) as WebGLRenderingContext | null;
  if (!gl) return undefined;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.bindAttribLocation(prog, 0, 'aPos');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(`zooz shader link: ${gl.getProgramInfoLog(prog)}`);
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const u = {} as Ctx['u'];
  for (const name of UNIFORMS) u[name] = gl.getUniformLocation(prog, name);
  return { gl, canvas, prog, u };
}

function context(): Ctx | undefined {
  if (ctx || broken) return ctx;
  if (typeof document === 'undefined') return undefined;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  try {
    ctx = setup(canvas);
  } catch (e) {
    console.warn(e);
    ctx = undefined;
  }
  if (!ctx) {
    broken = true;
    return undefined;
  }
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    ctx = undefined;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    try {
      ctx = setup(canvas);
    } catch {
      ctx = undefined;
    }
    if (ctx) for (const cb of listeners) cb();
  });
  return ctx;
}

/** Whether 3D rendering is available on this device. */
export function glAvailable(): boolean {
  return !!context();
}

/**
 * Render part of the stage. `region` is in stage units; `density` is
 * rendered pixels per stage unit. The result is drawn into `out` at
 * (dx, dy, dw, dh) in its pixels (scaled down there when supersampling).
 * Returns false when there is no WebGL.
 */
export function drawScene(
  cam: Camera,
  st: SceneState,
  layer: Layer,
  region: { x: number; y: number; w: number; h: number },
  density: number,
  out: CanvasRenderingContext2D,
  dest: { x: number; y: number; w: number; h: number },
  tint: V3 = [1, 0.55, 0.45],
  clear = true,
): boolean {
  const c = context();
  if (!c) return false;
  const { gl, canvas, u } = c;
  if (gl.isContextLost()) return false;
  const W = Math.max(1, Math.round(region.w * density));
  const Hh = Math.max(1, Math.round(region.h * density));
  if (canvas.width < W || canvas.height < Hh) {
    canvas.width = Math.max(canvas.width, W);
    canvas.height = Math.max(canvas.height, Hh);
  }
  gl.viewport(0, 0, W, Hh);
  gl.disable(gl.SCISSOR_TEST);
  gl.uniform2f(u.uOrigin, region.x, region.y);
  gl.uniform2f(u.uStep, region.w / W, region.h / Hh);
  gl.uniform1f(u.uH, Hh);
  gl.uniform3fv(u.uEye, cam.eye);
  gl.uniform3fv(u.uRight, cam.right);
  gl.uniform3fv(u.uUp, cam.up);
  gl.uniform3fv(u.uBack, cam.back);
  gl.uniform1f(u.uFocal, cam.focal);
  gl.uniform1f(u.uScale, cam.scale);
  gl.uniform2f(u.uCenter, cam.cx, cam.cy);
  gl.uniform1f(u.uAngle, (st.angle * Math.PI) / 180);
  gl.uniform1f(u.uFrost, st.frost);
  gl.uniform1f(u.uWet, st.wet);
  gl.uniform1f(u.uDark, st.dark ? 1 : 0);
  gl.uniform1f(u.uLayer, layer === 'backdrop' || layer === 'water' ? 0 : layer === 'objects' ? 1 : 2);
  gl.uniform1f(u.uWater, layer === 'water' ? 1 : 0);
  gl.uniform3fv(u.uTint, tint);
  gl.uniform1f(u.uBare, st.bare ? 1 : 0);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  out.save();
  out.imageSmoothingEnabled = true;
  out.imageSmoothingQuality = 'high';
  if (clear) out.clearRect(dest.x, dest.y, dest.w, dest.h);
  out.drawImage(canvas, 0, canvas.height - Hh, W, Hh, dest.x, dest.y, dest.w, dest.h);
  out.restore();
  return true;
}
