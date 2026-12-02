import { CAMERA_GLSL, GlScene, type Region } from '../../shared/gl-scene';
import { f, type Camera } from '../../shared/space';
import {
  APERTURE,
  BELT,
  CAP,
  CASE,
  DECK,
  DISPLAY,
  FOOT,
  KNOB,
  LIFT,
  PIVOT,
  RAIL,
  REAR_BLOCK,
  REAR_GUARD,
  REAR_OVAL,
  SIDE,
  SPEAKER,
  VENTS,
  WRENCH,
  liftPose,
} from './model';

/**
 * The walking pad, ray-marched on the GPU and lit like a product shot: a
 * large soft box above and behind it to the left, a broad fill from the
 * front, a pale studio ceiling and floor. Soft shadows and ambient occlusion
 * throughout; the rails' anodised tops and the display glass mirror the
 * studio.
 *
 * Two layers: the floor (only the pad's shadow, as alpha, so the card's own
 * background shows through) and the pad itself. The belt is drawn plain:
 * its grain, seam and marks are painted over it every frame as it runs
 * (stage.ts), so nothing in this picture has to move.
 */

/** Box centre and half-size from two corners. */
const box = (a: number[], b: number[]) => {
  const c = a.map((v, i) => (v + b[i]) / 2);
  const h = a.map((v, i) => Math.abs(b[i] - v) / 2);
  return `vec3(${c.map(f).join(', ')}), vec3(${h.map(f).join(', ')})`;
};

const FRAG = () => `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${CAMERA_GLSL}
uniform float uDark;
uniform float uLayer;
uniform vec2 uTilt;   // cos, sin of the deck's tilt
uniform vec2 uHinge;  // the lift bar's hinge (x, y), in the room
uniform vec2 uWheel;  // its wheels' centre (x, y), in the room

#define M_BELT 1.0
#define M_RAIL 2.0
#define M_FRAME 3.0
#define M_ORANGE 4.0
#define M_BLACK 5.0
#define M_CASE 6.0
#define M_CAP 7.0
#define M_STEEL 8.0
#define M_WRENCH 9.0

const vec2 PIVOT = vec2(${f(PIVOT[0])}, ${f(PIVOT[1])});

// ---- noise -----------------------------------------------------------------------------------------
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 u = fract(p);
  u = u * u * (3.0 - 2.0 * u);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}

// ---- distance primitives ---------------------------------------------------------------------------
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}
/** A box between two corners (given as centre, half-size) with every edge rounded to r. */
float rbox(vec3 p, vec3 c, vec3 h, float r) {
  return sdBox(p - c, h - r) - r;
}
float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
float sdSeg2(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}
float sdSeg(vec3 p, vec3 a, vec3 b) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}
/** Ellipse, approximate distance (exact on the curve). */
float sdEll(vec2 p, vec2 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 1e-5);
}
/** The hull of two circles (the belt round its two rollers), seen from the side: Quílez's uneven capsule. */
float sdHull(vec2 p, vec2 pa, float ra, vec2 pb, float rb) {
  p -= pa;
  pb -= pa;
  float h = dot(pb, pb);
  vec2 q = vec2(dot(p, vec2(pb.y, -pb.x)), dot(p, pb)) / h;
  q.x = abs(q.x);
  float b = ra - rb;
  vec2 c = vec2(sqrt(h - b * b), b);
  float k = c.x * q.y - c.y * q.x;
  float m = dot(c, q);
  float n = dot(q, q);
  if (k < 0.0) return sqrt(h * n) - ra;
  if (k > c.x) return sqrt(h * (n + 1.0 - 2.0 * q.y)) - rb;
  return m - ra;
}
/** A 2D profile pushed out along z between z0 and z1, its edges rounded to r. */
float extrude(float d2, float z, float z0, float z1, float r) {
  vec2 w = vec2(d2 + r, abs(z - (z0 + z1) * 0.5) - (z1 - z0) * 0.5 + r);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - r;
}
vec2 opU(vec2 a, vec2 b) {
  return a.x < b.x ? a : b;
}

// ---- the deck --------------------------------------------------------------------------------------
/** A point in the room, in the deck's own frame (undoing the tilt about the rear feet). */
vec3 toDeck(vec3 p) {
  vec2 q = p.xy - PIVOT;
  return vec3(PIVOT + vec2(q.x * uTilt.x + q.y * uTilt.y, -q.x * uTilt.y + q.y * uTilt.x), p.z);
}

float sdBelt(vec3 q) {
  float d2 = sdHull(q.xy, vec2(${f(BELT.rear.x)}, ${f(BELT.rear.y)}), ${f(BELT.rear.r)}, vec2(${f(BELT.front.x)}, ${f(BELT.front.y)}), ${f(BELT.front.r)});
  return extrude(d2, q.z, ${f(-BELT.halfW)}, ${f(BELT.halfW)}, 1.2);
}

/** Everything on one side (z ≥ 0; the other side is its mirror), in deck space with |z|. */
vec2 mapSide(vec3 a) {
  vec2 res = vec2(1e5, 0.0);
  // the foot rail: a flat-topped extrusion, its edges eased; an inner lip down beside the belt
  res = opU(res, vec2(rbox(a, ${box([RAIL.x0, RAIL.bot, RAIL.zi], [RAIL.x1, RAIL.top, RAIL.zo])}, ${f(RAIL.r)}), M_RAIL));
  res = opU(res, vec2(rbox(a, ${box([RAIL.x0, 100, RAIL.zi - 3], [RAIL.x1, RAIL.top - 2, RAIL.zi + 5])}, 1.5), M_FRAME));
  // the lower member, the posts between it and the rail
  res = opU(res, vec2(rbox(a, ${box([SIDE.x0, SIDE.memberBot, SIDE.zi], [SIDE.x1, SIDE.slotBot, SIDE.zo])}, 2.0), M_FRAME));
${SIDE.posts.map((x) => `  res = opU(res, vec2(rbox(a, ${box([x - SIDE.postHalf, SIDE.slotBot - 2, SIDE.zi], [x + SIDE.postHalf, SIDE.slotTop + 2, SIDE.zo - 1.5])}, 1.5), M_FRAME));`).join('\n')}
  // the rear corner block and its orange oval
  res = opU(res, vec2(rbox(a, ${box([REAR_BLOCK.x0, REAR_BLOCK.bot, REAR_BLOCK.zi], [REAR_BLOCK.x1, REAR_BLOCK.top, REAR_BLOCK.zo])}, ${f(REAR_BLOCK.r)}), M_FRAME));
  float ov = sdBox2(a.xy - vec2(${f(REAR_OVAL.x)}, ${f(REAR_OVAL.y)}), vec2(${f(REAR_OVAL.rx - REAR_OVAL.cr)}, ${f(REAR_OVAL.ry - REAR_OVAL.cr)})) - ${f(REAR_OVAL.cr)};
  float ovh = length(a.xy - vec2(${f(REAR_OVAL.x)}, ${f(REAR_OVAL.y)})) - ${f(REAR_OVAL.hole)};
  res = opU(res, vec2(max(extrude(ov, a.z, ${f(REAR_BLOCK.zo - 3)}, ${f(REAR_BLOCK.zo + REAR_OVAL.proud)}, 2.2), -ovh), M_ORANGE));
  // the floor stabiliser: a rubber disc and a threaded stem
  vec2 fr = a.xz - vec2(${f(FOOT.x)}, ${f(FOOT.z)});
  float disc = extrude(length(fr) - ${f(FOOT.r)}, a.y, 0.0, ${f(FOOT.disc)}, 2.5);
  res = opU(res, vec2(disc, M_BLACK));
  float stem = max(length(fr) - ${f(FOOT.stemR)}, abs(a.y - ${f((FOOT.disc + FOOT.top) / 2)}) - ${f((FOOT.top - FOOT.disc) / 2)});
  res = opU(res, vec2(stem, M_STEEL));
  // the motor case's side wall, and the corner cap over it
  res = opU(res, vec2(rbox(a, ${box([CASE.x0, CASE.bot, RAIL.zi], [CASE.x1, CASE.sideTop, DECK.side])}, 6.0), M_CASE));
  res = opU(res, vec2(rbox(a, ${box([CAP.x0, CAP.bot, CAP.zi], [CAP.x1, CAP.top, CAP.zo])}, ${f(CAP.r)}), M_CAP));
  // the knob on the cap's outer face
  float kn = length(a.xy - vec2(${f(KNOB.x)}, ${f(KNOB.y)})) - ${f(KNOB.r)};
  res = opU(res, vec2(extrude(kn, a.z, ${f(CAP.zo - 2)}, ${f(CAP.zo + KNOB.len)}, 4.5), M_BLACK));
  // the speaker bar, gently domed, and the wrench clipped into it
  float sp = sdSeg2(a.xy, vec2(${f(SPEAKER.x0 + (SPEAKER.y1 - SPEAKER.y0) / 2)}, ${f((SPEAKER.y0 + SPEAKER.y1) / 2)}), vec2(${f(SPEAKER.x1 - (SPEAKER.y1 - SPEAKER.y0) / 2)}, ${f((SPEAKER.y0 + SPEAKER.y1) / 2)})) - ${f((SPEAKER.y1 - SPEAKER.y0) / 2)};
  float dome = 2.0 * clamp(-sp / 14.0, 0.0, 1.0);
  res = opU(res, vec2(extrude(sp, a.z, ${f(DECK.side - 2)}, ${f(DECK.side + SPEAKER.proud)} + dome, 3.5), M_ORANGE));
  float wr = sdSeg2(a.xy, vec2(${f(WRENCH.x0 + WRENCH.r)}, ${f(WRENCH.y)}), vec2(${f(WRENCH.x1 - WRENCH.r)}, ${f(WRENCH.y)})) - ${f(WRENCH.r)};
  res = opU(res, vec2(extrude(wr, a.z, ${f(DECK.side + SPEAKER.proud)}, ${f(DECK.side + SPEAKER.proud + 2 + WRENCH.proud)}, 2.6), M_WRENCH));
  return res;
}

/**
 * The deck, in its own frame. Away from the sides, the distance to the box round them stands in for
 * them once it is over thr (mm): a true lower bound, so marching stays safe. Anything that reads
 * distances rather than hits (occlusion, soft shadows) must sample nearer than thr, or it sees the
 * switch: the floor's occlusion, which looks up to 164 mm, asks for 170.
 */
vec2 mapDeck(vec3 q, float thr) {
  vec3 a = vec3(q.x, q.y, abs(q.z));
  vec2 res = vec2(sdBelt(q), M_BELT);
  // each side only near it: away from the box round everything of a side, that box's distance stands
  // in (a true lower bound, so the soft shadows don't see a wall where there is none)
  float toSide = sdBox(a - vec3(0.0, 90.0, ${f((CAP.zi - 4 + DECK.side + KNOB.len + 4) / 2)}), vec3(${f(DECK.x1 + 4)}, 90.0, ${f((DECK.side + KNOB.len + 4 - CAP.zi + 4) / 2)}));
  if (toSide < thr) res = opU(res, mapSide(a));
  else res.x = min(res.x, toSide);
  // the guard over the rear roller, between the rear blocks
  res = opU(res, vec2(rbox(q, ${box([REAR_GUARD.x0, REAR_GUARD.bot, -REAR_BLOCK.zi - 2], [REAR_GUARD.x1, REAR_GUARD.top, REAR_BLOCK.zi + 2])}, ${f(REAR_GUARD.r)}), M_FRAME));
  // the motor case: its body under the front roller and the front wall ahead of it
  res = opU(res, vec2(rbox(q, ${box([CASE.x0, CASE.bot, -DECK.side], [CASE.x1, CASE.body, DECK.side])}, 8.0), M_CASE));
  res = opU(res, vec2(rbox(q, ${box([CASE.wallX, CASE.bot, -CAP.zi - 4], [CASE.x1, CASE.wallTop, CAP.zi + 4])}, 9.0), M_CASE));
  return res;
}

/** The lift bar, in the room: two arms from the hinge to the wheels, the cross tube and the wheels. */
vec2 mapLift(vec3 p) {
  float bb = sdBox(p - vec3((uHinge.x + uWheel.x) * 0.5, (uHinge.y + uWheel.y) * 0.5, 0.0), vec3(abs(uWheel.x - uHinge.x) * 0.5 + 40.0, abs(uWheel.y - uHinge.y) * 0.5 + 40.0, ${f(LIFT.wheelZ + LIFT.wheelW + 6)}));
  if (bb > 170.0) return vec2(bb, 0.0);
  float az = abs(p.z);
  float arm = sdSeg(vec3(p.xy, az), vec3(uHinge, ${f(LIFT.armHalf)}), vec3(uWheel, ${f(LIFT.armHalf)})) - 8.0;
  float tube = max(length(p.xy - uWheel) - ${f(LIFT.tubeR)}, az - ${f(LIFT.wheelZ)});
  float wheel = extrude(length(p.xy - uWheel) - ${f(LIFT.wheelR)}, az, ${f(LIFT.wheelZ)}, ${f(LIFT.wheelZ + LIFT.wheelW)}, 4.0);
  return vec2(min(min(arm, tube), wheel), M_BLACK);
}

vec2 mapObjT(vec3 p, float thr) {
  vec3 q = toDeck(p);
  // Far from the deck, its bounding box's distance stands in; far enough that the floor's occlusion
  // and the soft shadows (which read distances, not just hits) never see the switch.
  float bb = sdBox(q - vec3(0.0, 95.0, 0.0), vec3(${f(DECK.x1 + 8)}, 100.0, ${f(DECK.side + KNOB.len + 8)}));
  vec2 res = bb > 170.0 ? vec2(bb, 0.0) : mapDeck(q, thr);
  return opU(res, mapLift(p));
}

/** The scene: what the rays and the parts' own occlusion and shadows see (they look no further than 30 mm). */
vec2 mapObj(vec3 p) {
  return mapObjT(p, 30.0);
}

vec3 calcNormal(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * mapObj(p + k.xyy * e).x + k.yyx * mapObj(p + k.yyx * e).x + k.yxy * mapObj(p + k.yxy * e).x + k.xxx * mapObj(p + k.xxx * e).x);
}

/** Ray march; returns (t, material), material 0 for a miss. */
vec2 march(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  float t = tmin;
  vec2 h = vec2(1e5, 0.0);
  for (int i = 0; i < 180; i++) {
    vec3 p = ro + rd * t;
    h = mapObj(p);
    float eps = max(0.03, pix * t);
    if (abs(h.x) < eps && h.y > 0.0) return vec2(t, h.y);
    t += h.x > 0.0 ? max(h.x * 0.85, eps * 0.5) : h.x * 0.9;
    if (t > tmax) return vec2(-1.0, 0.0);
  }
  return h.x < 3.0 && h.x > -0.5 && h.y > 0.0 ? vec2(t, h.y) : vec2(-1.0, 0.0);
}

float softShadow(vec3 ro, vec3 rd, float k) {
  float res = 1.0;
  float t = 0.6;
  for (int i = 0; i < 96; i++) {
    float h = mapObj(ro + rd * t).x;
    res = min(res, k * h / t);
    if (res < 0.002) return 0.0;
    t += clamp(h, 0.5, 40.0);
    if (t > 900.0) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 0.8 + 7.0 * float(i);
    float d = mapObj(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.7;
  }
  return clamp(1.0 - 0.03 * occ, 0.0, 1.0);
}

// ---- the studio ------------------------------------------------------------------------------------
// A large soft box up and behind to the left (its shadow falls forward and toward the viewer), a broad
// fill from the front right, a pale ceiling.
const vec3 KEY = vec3(${f(-0.42 / 1.0)}, 0.84, -0.36);
vec3 keyDir() {
  return normalize(KEY);
}
vec3 keyCol() {
  return vec3(2.45, 2.42, 2.36);
}
const float KEY_COS = 0.955;
vec3 fillDir() {
  return normalize(vec3(0.55, 0.5, 0.67));
}
vec3 fillCol() {
  return vec3(0.42, 0.43, 0.45);
}
/** Light arriving from direction d (the studio seen in a reflection); rough blurs it. */
vec3 envRad(vec3 d, float rough) {
  float y = d.y;
  vec3 ceilC = vec3(0.86, 0.87, 0.9);
  vec3 wall = vec3(0.36, 0.36, 0.37);
  vec3 flr = vec3(0.16, 0.155, 0.15);
  float sky = smoothstep(0.15 - 0.3 * rough, 0.8 + 0.1 * rough, y);
  float gnd = smoothstep(0.05 + 0.2 * rough, -0.15 - 0.3 * rough, y);
  vec3 c = mix(mix(wall, ceilC, sky), flr, gnd);
  // the soft box: a bright rectangle up to the left and behind
  float kc = dot(d, keyDir());
  float w = 0.02 + 0.35 * rough * rough;
  c += keyCol() * smoothstep(KEY_COS - w * 1.2, KEY_COS + 0.006, kc) * (1.0 / (1.0 + 30.0 * rough * rough)) * 5.0;
  c += fillCol() * smoothstep(0.75 - 0.3 * rough, 0.96, dot(d, fillDir())) * 2.0;
  return c;
}
vec3 irradiance(vec3 n, float ao, float sh) {
  vec3 ceilC = vec3(0.74, 0.75, 0.77);
  vec3 grnd = vec3(0.17, 0.165, 0.16);
  float up = 0.5 + 0.5 * n.y;
  vec3 e = (ceilC * up + grnd * (1.0 - up)) * ao;
  e += keyCol() * max((dot(n, keyDir()) + 0.05) / 1.05, 0.0) * sh;
  e += fillCol() * max(dot(n, fillDir()), 0.0) * (0.5 + 0.5 * ao);
  return e;
}
/** GGX highlight from the key light (an area light: roughness widened by its size). */
vec3 keySpec(vec3 n, vec3 v, float rough, vec3 F0) {
  vec3 l = keyDir();
  vec3 hv = normalize(l + v);
  float nl = max(dot(n, l), 0.0);
  float nv = max(dot(n, v), 1e-3);
  float nh = max(dot(n, hv), 0.0);
  float a = max(rough * rough, 0.012) + 0.04;
  float a2 = a * a;
  float dd = nh * nh * (a2 - 1.0) + 1.0;
  float D = a2 / (3.14159 * dd * dd);
  float kk = a * 0.5;
  float G = (nl / (nl * (1.0 - kk) + kk)) * (nv / (nv * (1.0 - kk) + kk));
  vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - dot(hv, v), 0.0, 1.0), 5.0);
  return F * (D * G / (4.0 * nv + 1e-3));
}

struct Mat {
  vec3 alb;
  vec3 f0;
  float rough;
  float metal;
};

/** Anti-aliased "inside" for a signed distance d (mm) and a pixel's footprint aa (mm). */
float inside(float d, float aa) {
  return 1.0 - smoothstep(-aa, aa, d);
}

vec3 shadeObj(vec3 p, vec3 n, vec3 rd, float m, float pix) {
  vec3 v = -rd;
  vec3 q = toDeck(p);
  // the normal in the deck's frame (to know which face of a part this is)
  vec3 nq = vec3(n.x * uTilt.x + n.y * uTilt.y, -n.x * uTilt.y + n.y * uTilt.x, n.z);
  float aa = max(0.15, pix * length(p - uEye) * 1.2);
  if (pix <= 0.0) aa = max(0.15, uStep.x / uScale * 0.9);
  Mat mt;
  mt.alb = vec3(0.05);
  mt.f0 = vec3(0.04);
  mt.rough = 0.45;
  mt.metal = 0.0;
  float aoK = 1.0;
  if (m == M_BELT) {
    // black PVC belt, matte with a soft sheen (its grain is painted over it as it runs)
    mt.alb = vec3(0.026, 0.027, 0.029);
    mt.rough = 0.72;
    mt.f0 = vec3(0.026);
  } else if (m == M_RAIL) {
    // anodised aluminium, dark grey and satin, finely brushed along its length
    mt.metal = 1.0;
    float brush = vnoise(vec2(q.x * 0.02, q.z * 2.6)) * 0.6 + vnoise(vec2(q.x * 0.004, q.z * 7.0)) * 0.4;
    mt.f0 = vec3(0.085, 0.088, 0.094) * (0.92 + 0.12 * brush);
    mt.alb = mt.f0;
    mt.rough = 0.36 + 0.06 * brush;
  } else if (m == M_FRAME || m == M_CASE || m == M_CAP) {
    // gunmetal: a satin metallic coat on the frame, moulded plastic on the case and caps
    mt.alb = vec3(0.05, 0.052, 0.056);
    mt.rough = m == M_FRAME ? 0.4 : 0.48;
    mt.f0 = m == M_FRAME ? vec3(0.075) : vec3(0.045);
    mt.alb *= 0.95 + 0.08 * vnoise(q.xz * 0.6 + q.y * 0.3);
    if (m == M_CASE && nq.z > 0.7 && abs(q.z) > ${f(DECK.side - 3)}) {
      // vents in the case's sides, under the speaker bar
      float vx = mod(q.x - ${f(VENTS.x0)}, ${f(VENTS.pitch)}) - ${f(VENTS.pitch / 2)};
      float vent = max(sdBox2(vec2(vx, q.y - ${f((VENTS.y0 + VENTS.y1) / 2)}), vec2(${f(VENTS.w / 2)}, ${f((VENTS.y1 - VENTS.y0) / 2)})) - 1.2, max(${f(VENTS.x0)} - q.x, q.x - ${f(VENTS.x1)}));
      float vi = inside(vent, aa);
      mt.alb = mix(mt.alb, vec3(0.006), vi);
      aoK *= 1.0 - 0.6 * vi;
    }
    if (m == M_CAP && nq.y > 0.8) {
      // on top: the round aperture, and on the right cap the display window, flush dark glass
      float ap = length(vec2(q.x - ${f(APERTURE.x)}, abs(q.z) - ${f(APERTURE.z)})) - ${f(APERTURE.r)};
      float ai = inside(ap, aa);
      mt.alb = mix(mt.alb, vec3(0.004), ai);
      aoK *= 1.0 - 0.7 * ai;
      if (q.z > 0.0) {
        float dw = sdBox2(vec2(q.x - ${f((DISPLAY.x0 + DISPLAY.x1) / 2)}, q.z - ${f((DISPLAY.z0 + DISPLAY.z1) / 2)}), vec2(${f((DISPLAY.x1 - DISPLAY.x0) / 2 - DISPLAY.r)}, ${f((DISPLAY.z1 - DISPLAY.z0) / 2 - DISPLAY.r)})) - ${f(DISPLAY.r)};
        float gi = inside(dw, aa);
        mt.alb = mix(mt.alb, vec3(0.006, 0.0062, 0.007), gi);
        mt.rough = mix(mt.rough, 0.07, gi);
        mt.f0 = mix(mt.f0, vec3(0.045), gi);
        // the glass's edge, a hairline of light
        mt.alb += vec3(0.05) * (1.0 - smoothstep(0.0, 0.5 + aa, abs(dw + 0.3)));
      }
    }
  } else if (m == M_ORANGE) {
    // VitalWalk's orange: satin moulded plastic
    mt.alb = vec3(0.86, 0.185, 0.018);
    mt.rough = 0.42;
    if (nq.z > 0.5 && abs(q.z) > ${f(DECK.side + 2)} && q.x > ${f(SPEAKER.x0)}) {
      // the speaker grille: rows of small holes, staggered
      vec2 g = vec2(q.x - ${f(SPEAKER.grille.x0)}, q.y - ${f(SPEAKER.grille.y0)});
      float row = floor(g.y / ${f(SPEAKER.grille.pitch * 0.866)} + 0.5);
      vec2 c = vec2(g.x + mod(row, 2.0) * ${f(SPEAKER.grille.pitch / 2)}, g.y);
      vec2 cell = vec2(mod(c.x, ${f(SPEAKER.grille.pitch)}) - ${f(SPEAKER.grille.pitch / 2)}, c.y - row * ${f(SPEAKER.grille.pitch * 0.866)});
      float hole = length(cell) - ${f(SPEAKER.grille.r)};
      float field = sdBox2(vec2(q.x - ${f((SPEAKER.grille.x0 + SPEAKER.grille.x1) / 2)}, q.y - ${f((SPEAKER.grille.y0 + SPEAKER.grille.y1) / 2)}), vec2(${f((SPEAKER.grille.x1 - SPEAKER.grille.x0) / 2)}, ${f((SPEAKER.grille.y1 - SPEAKER.grille.y0) / 2)}));
      // too fine to resolve: the holes average out to a darker orange
      float fine = smoothstep(0.35, 0.9, aa);
      float hi = mix(inside(hole, aa * 0.8), 0.18, fine) * inside(field, aa);
      mt.alb = mix(mt.alb, vec3(0.012, 0.006, 0.003), hi);
      aoK *= 1.0 - 0.4 * hi;
    }
  } else if (m == M_BLACK) {
    mt.alb = vec3(0.022, 0.022, 0.024);
    mt.rough = 0.38;
  } else if (m == M_WRENCH) {
    // the magnetic wrench: black, a little glossier
    mt.alb = vec3(0.018, 0.018, 0.02);
    mt.rough = 0.28;
  } else if (m == M_STEEL) {
    // the stabiliser's stem: blackened steel
    mt.metal = 1.0;
    mt.f0 = vec3(0.1, 0.1, 0.105);
    mt.alb = mt.f0;
    mt.rough = 0.36;
    // the thread
    mt.f0 *= 0.85 + 0.15 * step(0.5, fract(q.y * 0.55));
  }

  float ao = calcAO(p, n) * aoK;
  vec3 l = keyDir();
  float sh = dot(n, l) > -0.1 ? softShadow(p + n * 0.6, l, 10.0) : 0.0;
  vec3 r = reflect(rd, n);
  float nv = max(dot(n, v), 1e-3);
  vec3 F0 = mt.f0;
  vec3 F = F0 + (max(vec3(1.0 - mt.rough), F0) - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
  vec3 E = irradiance(n, ao, sh);
  vec3 col = mt.metal > 0.5 ? vec3(0.0) : mt.alb / 3.14159 * E * (1.0 - F);
  col += F * envRad(r, mt.rough) * clamp(ao * 1.2, 0.0, 1.0) * (0.3 + 0.7 * (1.0 - mt.rough));
  col += keySpec(n, v, mt.rough, F0) * keyCol() * max(dot(n, l), 0.0) * sh;
  return col;
}

/** The floor: only the pad's shadow and the darkening under it, as alpha. */
float floorShade(vec3 ro, vec3 rd) {
  if (rd.y >= 0.0) return 0.0;
  float t = -ro.y / rd.y;
  vec3 p = ro + rd * t;
  vec3 n = vec3(0.0, 1.0, 0.0);
  float sh = softShadow(p + n * 0.5, keyDir(), 6.0);
  // occlusion from above: what hangs over this point of the floor, near and far
  float occ = 0.0;
  for (int i = 0; i < 6; i++) {
    float hh = 4.0 + 12.0 * float(i) + 4.0 * float(i) * float(i);
    float d = mapObjT(p + n * hh, 170.0).x;
    occ += clamp((hh - d) / hh, 0.0, 1.0) * (1.0 - 0.1 * float(i));
  }
  occ = clamp(occ / 4.2, 0.0, 1.0);
  return clamp(0.5 * (1.0 - sh) + 0.55 * occ, 0.0, 1.0);
}

vec3 tonemap(vec3 x) {
  x *= uDark > 0.5 ? 1.12 : 1.3;
  vec3 c = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}

void main() {
  vec3 ro;
  vec3 rd;
  float pix;
  rayFor(gl_FragCoord.xy, ro, rd, pix);
  if (uLayer < 0.5) {
    float a = floorShade(ro, rd) * (uDark > 0.5 ? 0.85 : 0.62);
    gl_FragColor = vec4(0.0, 0.0, 0.0, a);
    return;
  }
  vec2 h = march(ro, rd, 1.0, 9000.0, pix);
  if (h.y <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec3 p = ro + rd * h.x;
  vec3 n = calcNormal(p, max(0.03, pix * h.x * 0.5));
  vec3 c = tonemap(shadeObj(p, n, rd, h.y, pix));
  if (uLayer > 1.5) c = mix(c, vec3(1.0, 0.45, 0.35), 0.35);
  gl_FragColor = vec4(c, 1.0);
}
`;

export interface SceneState {
  /** Deck tilt in radians (0 = flat). */
  tilt: number;
  dark: boolean;
}

export type Layer = 'floor' | 'objects' | 'trace';

const scene = new GlScene('vitalwalk', FRAG, ['uDark', 'uLayer', 'uTilt', 'uHinge', 'uWheel'] as const);

export const glAvailable = () => scene.available();
export const onRestore = (cb: () => void) => scene.onRestore(cb);

/** Render part of the stage (see GlScene.draw). Returns false when there is no WebGL. */
export function drawScene(cam: Camera, st: SceneState, layer: Layer, region: Region, density: number, out: CanvasRenderingContext2D, dest: Region, clear = true): boolean {
  const lift = liftPose(st.tilt);
  return scene.draw(
    cam,
    (gl, u) => {
      gl.uniform1f(u.uDark, st.dark ? 1 : 0);
      gl.uniform1f(u.uLayer, layer === 'floor' ? 0 : layer === 'objects' ? 1 : 2);
      gl.uniform2f(u.uTilt, Math.cos(st.tilt), Math.sin(st.tilt));
      gl.uniform2f(u.uHinge, lift.hinge[0], lift.hinge[1]);
      gl.uniform2f(u.uWheel, lift.wheel[0], lift.wheel[1]);
    },
    region,
    density,
    out,
    dest,
    clear,
  );
}
