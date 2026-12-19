import { CAMERA_GLSL, GlScene, type Region } from '../../shared/gl-scene';
import { f, type Camera, type V3 } from '../../shared/space';
import {
  BACK_GROOVES,
  BACKPANEL,
  BASE,
  BODY,
  CAMERA,
  CHEVRON,
  COVER,
  FEET,
  FILM_Y,
  FRONT,
  GROOVE_FOOT,
  HEAD,
  KNOB,
  LATCH,
  LEFT,
  PLATE,
  SCREEN,
  SIDE_FOOT,
  SPINE,
  VAT,
  ZAXIS,
  lineY,
  type Line2,
} from './model';

/**
 * The Saturn 4 Ultra 16K, ray-marched on the GPU, in layers the stage stacks:
 *
 *  - the floor: only the printer's shadow, as alpha;
 *  - the inside, as seen through the cover's front: the Z axis, the vat and
 *    its knobs, the camera, the deck they stand on, and the cover's other
 *    walls from inside (smoked: the room shows through them);
 *  - the platform alone (the plate, its posts and head, the arm and the
 *    carriage on the Z axis, and the print hanging under it), drawn at one
 *    height and slid up and down every frame;
 *  - the vat's front again, over the platform when it dips into the vat;
 *  - the body: the base, its feet and screen, and the cover's front sheet
 *    (smoked, so all of the above shows through it), lit like a product shot.
 */

const v = (x: number, y: number, z: number) => `vec3(${f(x)}, ${f(y)}, ${f(z)})`;

// ---- the front's planes, worked out here ------------------------------------------------------------

/** A plane: its outward normal and offset (inside where dot(n, p) - d <= 0). */
type Plane = [number, number, number, number];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const plane = (n: V3, p: V3): Plane => [n[0], n[1], n[2], dot(n, p)];
/** Where a plane is, at x and y (its z). */
const zOn = (q: Plane, x: number, y: number) => (q[3] - q[0] * x - q[1] * y) / q[2];

/**
 * A facet under an edge: the plane through the edge (a line in space) that
 * leans back `tilt` degrees from upright about it, facing out and down.
 */
function facet(a: V3, b: V3, tilt: number): Plane {
  const d = unit(sub(b, a));
  let h = unit([-d[2], 0, d[0]]);
  if (h[2] < 0) h = [-h[0], -h[1], -h[2]];
  let w = unit(cross(d, h));
  if (w[1] > 0) w = [-w[0], -w[1], -w[2]];
  const t = (tilt * Math.PI) / 180;
  return plane(unit([h[0] * Math.cos(t) + w[0] * Math.sin(t), h[1] * Math.cos(t) + w[1] * Math.sin(t), h[2] * Math.cos(t) + w[2] * Math.sin(t)]), a);
}


const ANG = (LEFT.angle * Math.PI) / 180;
/** The front's left part. */
const PANEL_L = plane([-Math.sin(ANG), 0, Math.cos(ANG)], [LEFT.x, 0, FRONT]);
/** The bevel into the spine: from LEFT.x on the front to the step, `stepDepth` back. */
const BEVEL = plane(unit([SPINE.stepDepth, 0, SPINE.step - SPINE.bevel]), [SPINE.bevel, 0, FRONT]);

/** An edge seen on the front picture (a line in x, y), put on a plane. */
const onPlane = (l: Line2, q: Plane, x0 = l[0][0], x1 = l[1][0]): [V3, V3] => [
  [x0, lineY(l, x0), zOn(q, x0, lineY(l, x0))],
  [x1, lineY(l, x1), zOn(q, x1, lineY(l, x1))],
];
const FRONT_PL: Plane = [0, 0, 1, FRONT];
// left of the spine the band and the underside follow the face above them (see chevronLeft())
const TAN = (deg: number) => Math.tan((deg * Math.PI) / 180);
/** How steep chevronLeft()'s band and underside get across x (their gradients' largest length), to keep them distance bounds. */
const CHEV_L = (() => {
  const s1 = (CHEVRON.L1[1][1] - CHEVRON.L1[0][1]) / (CHEVRON.L1[1][0] - CHEVRON.L1[0][0]);
  const s2 = (CHEVRON.L2[1][1] - CHEVRON.L2[0][1]) / (CHEVRON.L2[1][0] - CHEVRON.L2[0][0]);
  const tb = TAN(CHEVRON.tilt.band);
  // the face's slope in z per mm of x: the panel, the bevel, the step
  const zs = [Math.tan(ANG), -SPINE.stepDepth / (SPINE.step - SPINE.bevel), 0];
  const band = Math.max(...zs.map((z) => Math.hypot(s1 * tb - z, tb, 1)));
  return { tb, band, s1, s2 };
})();
// right of it: the wedge under the panel, then the band, then the underside
const R1 = onPlane(CHEVRON.R1, FRONT_PL);
const WEDGE_R = facet(R1[0], R1[1], CHEVRON.tilt.wedge);
const R2 = onPlane(CHEVRON.R2, WEDGE_R);
const BAND_R = facet(R2[0], R2[1], CHEVRON.tilt.band);
const R3 = onPlane(CHEVRON.R3, BAND_R);
/** R3's depth, as a line in x: its z at x = 0 and per mm of x. */
const R3_Z = { at0: R3[0][2] - (R3[0][0] * (R3[1][2] - R3[0][2])) / (R3[1][0] - R3[0][0]), slope: (R3[1][2] - R3[0][2]) / (R3[1][0] - R3[0][0]) };
/** The spine's channel ends on this slant, near the bottom: its plane (upright), facing down. */
const GROOVE: Plane = (() => {
  const s = (GROOVE_FOOT[1][1] - GROOVE_FOOT[0][1]) / (GROOVE_FOOT[1][0] - GROOVE_FOOT[0][0]);
  return plane(unit([s, -1, 0]), [GROOVE_FOOT[0][0], GROOVE_FOOT[0][1], 0]);
})();
/** The touchscreen's foot, along the panel's edge: facing down. */
const SCREEN_FOOT: Plane = (() => {
  const [[x0, y0], [x1, y1]] = SCREEN.foot;
  return plane(unit([(y1 - y0) / (x1 - x0), -1, 0]), [x0, y0, 0]);
})();
/** The visor's V on the front (see visorAt()): its apex, the slopes of its arms up to the top corners. */
const [VL, VR, VA] = [COVER.visor.left, COVER.visor.right, COVER.visor.apex];
const V_SLOPE_R = (VR[1] - VA[1]) / (VR[0] - VA[0]);
const V_SLOPE_L = (VL[1] - VA[1]) / (VA[0] - VL[0]);
/** How far the visor rises per mm it goes back, and the scale that keeps its distance a bound. */
const V_LEAN = 1 / Math.tan((COVER.visor.tilt * Math.PI) / 180);
const V_NORM = 1 / Math.hypot(1, V_LEAN, Math.max(V_SLOPE_L, V_SLOPE_R) + Math.tan(ANG) * V_LEAN);

const p4 = (q: Plane) => `vec4(${q.map(f).join(', ')})`;
/** A line across the front picture (see Line2), as GLSL: its height at p.x. */
const lineGlsl = (l: Line2) => `(${f(l[0][1])} + (p.x - ${f(l[0][0])}) * ${f((l[1][1] - l[0][1]) / (l[1][0] - l[0][0]))})`;

/** Where the cover's own box starts, below the base's top (only its walls above the base are ever drawn). */
const COVER_FLOOR = 150;
/**
 * The V under which the studio's light shows in the cover's front (see
 * veil()): from the spine's right edge (x, y) up to the top corners, as on the
 * front picture (its arms reach 735 px at 60 px, 205 px at 60 px).
 */
const VEIL_V = { apex: [-8, 459], slopeR: (525.4 - 459) / (147 + 8), slopeL: (525 - 459) / (146 - 8) };

/** The vat's front, nearer than anything on the platform: drawn again over it. */
const NEAR_Z = PLATE.z + PLATE.hd + 4;

/** A ray marcher over one of the scene's maps: returns (t, material), material 0 for a miss. */
const marcher = (name: string, map: string, steps: number) => `
vec2 ${name}(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  float t = tmin;
  vec2 h = vec2(1e5, 0.0);
  for (int i = 0; i < ${steps}; i++) {
    vec3 p = ro + rd * t;
    h = ${map}(p);
    float eps = max(0.02, pix * t);
    if (abs(h.x) < eps && h.y > 0.0) return vec2(t, h.y);
    t += h.x > 0.0 ? max(h.x * 0.9, eps * 0.5) : h.x * 0.9;
    if (t > tmax) return vec2(-1.0, 0.0);
  }
  return h.x < 2.0 && h.x > -0.5 && h.y > 0.0 ? vec2(t, h.y) : vec2(-1.0, 0.0);
}
vec3 ${name}N(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * ${map}(p + k.xyy * e).x + k.yyx * ${map}(p + k.yyx * e).x + k.yxy * ${map}(p + k.yxy * e).x + k.xxx * ${map}(p + k.xxx * e).x);
}
float ${name}AO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 0.8 + 6.0 * float(i);
    float d = ${map}(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.7;
  }
  return clamp(1.0 - 0.035 * occ, 0.0, 1.0);
}
float ${name}Shadow(vec3 ro, vec3 rd, float tmax, float k) {
  float res = 1.0;
  float t = 1.0;
  for (int i = 0; i < 96; i++) {
    float h = ${map}(ro + rd * t).x;
    res = min(res, k * h / t);
    if (res < 0.002) return 0.0;
    t += clamp(h, 0.5, 9.0);
    if (t > tmax) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}
`;

const FRAG = () => `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${CAMERA_GLSL}
uniform float uDark;
uniform float uLayer;   // 0 floor, 1 inside, 2 platform, 3 the vat's front, 4 body, 5 body tinted (trace)
uniform float uPlateY;  // the plate's underside (mm above the floor)
uniform vec3 uPrint;    // printed height, the print's full height, 1 when there's a print on the plate
uniform vec3 uResin;    // the resin's colour (linear)

// ---- materials ---------------------------------------------------------------------------------------
#define M_BASE 1.0
#define M_FOOT 2.0
#define M_SCREEN 3.0
#define M_GRIP 4.0
#define M_SMOKE 5.0
#define M_WALL 10.0
#define M_DECK 11.0
#define M_VAT 12.0
#define M_KNOB 13.0
#define M_RAIL 14.0
#define M_SCREW 15.0
#define M_BLACK 16.0
#define M_PANEL 17.0
#define M_CAM 18.0
#define M_LENS 19.0
#define M_CAMBOX 20.0
#define M_LATCH 21.0
#define M_PLATE 30.0
#define M_POST 31.0
#define M_CAP 32.0
#define M_PRINT 33.0

/** Fine detail (the lead screw's thread) only where it's seen: shadows and occlusion go without. */
bool gFine = true;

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
float rbox(vec3 p, vec3 c, vec3 h, float r) {
  return sdBox(p - c, h - r) - r;
}
float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
float sdRRect(vec2 p, vec2 b, float r) {
  return sdBox2(p, b - r) - r;
}
/** A 2D profile pushed out along an axis between a0 and a1, its edges rounded to r. */
float extrude(float d2, float a, float a0, float a1, float r) {
  vec2 w = vec2(d2 + r, abs(a - (a0 + a1) * 0.5) - (a1 - a0) * 0.5 + r);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - r;
}
float sdHex(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}
vec2 opU(vec2 a, vec2 b) {
  return a.x < b.x ? a : b;
}
float pl(vec3 p, vec4 q) {
  return dot(p, q.xyz) - q.w;
}
float inside(float d, float aa) {
  return 1.0 - smoothstep(-aa, aa, d);
}

// ---- the front: two parts and the spine between them -----------------------------------------------
const float X0 = ${f(SPINE.x0)};
const float X1 = ${f(SPINE.x1)};
const float FRONT = ${f(FRONT)};

/** The front's surfaces, as solid (negative inside): square on the right, turned back on the left. */
float frontR(vec3 p) {
  return p.z - FRONT;
}
float frontL(vec3 p) {
  return max(p.z - FRONT, pl(p, ${p4(PANEL_L)}));
}
/** The visor's V on the front, as on the front picture: its height at x. */
float visorLine(float x) {
  return x > ${f(VA[0])} ? ${f(VA[1])} + (x - ${f(VA[0])}) * ${f(V_SLOPE_R)} : ${f(VA[1])} + (${f(VA[0])} - x) * ${f(V_SLOPE_L)};
}
/**
 * How far above the visor a point is (positive: cut away). It meets the
 * front's two faces along the V exactly, and leans back from there; over the
 * spine it's whole (the recesses stop at the V).
 */
float visorAt(vec3 p) {
  float zf = FRONT - max(0.0, ${f(LEFT.x)} - p.x) * ${f(Math.tan(ANG))};
  return (p.y - visorLine(p.x) - (zf - p.z) * ${f(V_LEAN)}) * ${f(V_NORM)};
}
/**
 * The recess left of the channel, to cut away: the bevel, then the step
 * (under the visor's V). It's what's in front of both the bevel's plane and
 * the step's (the bevel is the shallower left of the step, the step right of
 * it): one convex piece, so no seam where they meet.
 */
float cutLeft(vec3 p) {
  return max(max(-pl(p, ${p4(BEVEL)}), ${f(FRONT - SPINE.stepDepth)} - p.z), p.y - visorLine(p.x));
}
/** The spine's channel, to cut away (on the base it ends on a slant near the bottom; on the cover, at the visor's V). */
float cutChannel(vec3 p, bool foot) {
  float c = max(max(max(X0 - p.x, p.x - X1), ${f(FRONT - SPINE.depth)} - p.z), p.y - visorLine(p.x));
  return foot ? max(c, pl(p, ${p4(GROOVE)})) : c;
}
/** The left part's face at x (its z): the panel turned back, the bevel into the spine, the step. */
float zLeft(float x) {
  return FRONT - max(0.0, ${f(LEFT.x)} - x) * ${f(Math.tan(ANG))} - clamp(x - ${f(SPINE.bevel)}, 0.0, ${f(SPINE.step - SPINE.bevel)}) * ${f(SPINE.stepDepth / (SPINE.step - SPINE.bevel))};
}
/** zLeft()'s slope (z per mm of x). */
float zLeftSlope(float x) {
  return x < ${f(LEFT.x)} ? ${f(Math.tan(ANG))} : x < ${f(SPINE.step)} ? ${f(-SPINE.stepDepth / (SPINE.step - SPINE.bevel))} : 0.0;
}
/**
 * The skirt, from the band's lower edge (its height lt and depth zt at p.x,
 * their slopes per mm of x dl and dz) straight down to the base's bottom
 * edge, level across the width: as a cut (positive), not scaled, and its
 * gradient's length. (Above lt it is the band's own form, p.z - zt + (lt -
 * p.y) * slope, with its slope: the same value on the edge, so the two join
 * without a jump.)
 */
vec2 skirt(vec3 p, float lt, float zt, float dl, float dz) {
  float h = max(lt - ${f(BASE.y0)}, 1.0);
  float k = (zt - ${f(FRONT - CHEVRON.footSetback)}) / h;
  float dk = (dz * h - (zt - ${f(FRONT - CHEVRON.footSetback)}) * dl) / (h * h);
  float gx = -dz + dl * k + (lt - p.y) * dk;
  return vec2(p.z - zt + (lt - p.y) * k, sqrt(gx * gx + k * k + 1.0));
}
/**
 * The chevron under the left part, to cut away (positive): the band leans
 * back from L1 on whichever face is above it (the panel, the bevel or the
 * step), so its top edge runs straight to the spine as on the front picture
 * and meets the right part's band there; under L2, the skirt.
 */
float chevronLeft(vec3 p) {
  float zf = zLeft(p.x);
  float l1 = ${lineGlsl(CHEVRON.L1)};
  float l2 = ${lineGlsl(CHEVRON.L2)};
  vec2 sk = skirt(p, l2, zf - (l1 - l2) * ${f(CHEV_L.tb)}, ${f(CHEV_L.s2)}, zLeftSlope(p.x) - ${f((CHEV_L.s1 - CHEV_L.s2) * CHEV_L.tb)});
  float band = p.z - zf + (l1 - p.y) * ${f(CHEV_L.tb)};
  return (p.y >= l2 ? band : sk.x) / max(sk.y, ${f(CHEV_L.band)});
}
/** The chevron under the right part, to cut away: the wedge, the band, under R3 the skirt. */
float chevronRight(vec3 p) {
  float l3 = ${lineGlsl(CHEVRON.R3)};
  vec2 sk = skirt(p, l3, ${f(R3_Z.at0)} + p.x * ${f(R3_Z.slope)}, ${f((CHEVRON.R3[1][1] - CHEVRON.R3[0][1]) / (CHEVRON.R3[1][0] - CHEVRON.R3[0][0]))}, ${f(R3_Z.slope)});
  // (the band's plane, in the skirt's form: its z-normal scales it)
  float band = pl(p, ${p4(BAND_R)}) / ${f(BAND_R[2])};
  float low = (p.y >= l3 ? band : sk.x) / max(sk.y, ${f(1 / BAND_R[2])});
  return max(pl(p, ${p4(WEDGE_R)}), low);
}
/** A solid with this front, split at the channel's left edge. */
float withFront(float box, vec3 p, bool base) {
  float l = max(max(box, frontL(p)), -cutLeft(p));
  float r = max(max(box, frontR(p)), -cutChannel(p, base));
  if (base) {
    l = max(l, chevronLeft(p));
    r = max(r, chevronRight(p));
  }
  return min(max(l, p.x - X0), max(r, X0 - p.x));
}

// ---- the body ----------------------------------------------------------------------------------------
float sdBase(vec3 p) {
  float box = rbox(p, ${v(0, (BASE.y0 + BASE.y1) / 2, 0)}, ${v(BODY.hw, (BASE.y1 - BASE.y0) / 2, BODY.hd)}, 2.0);
  // (its lip, the seam under it and the crevice under the cover are shading: see shadeBody)
  // its sides lean in near the floor
  float side = (abs(p.x) - ${f(BODY.hw)} + max(0.0, ${f(SIDE_FOOT.y)} - p.y) * ${f(Math.tan((SIDE_FOOT.tilt * Math.PI) / 180))}) * ${f(Math.cos((SIDE_FOOT.tilt * Math.PI) / 180))};
  return withFront(max(box, side), p, true);
}

/** The cover as a solid (its walls are the outer 3 mm of it). */
float sdCoverSolid(vec3 p) {
  float box = sdBox(p - ${v(0, (COVER_FLOOR + BODY.h) / 2, 0)}, ${v(BODY.hw, (BODY.h - COVER_FLOOR) / 2, BODY.hd)});
  float d = withFront(box, p, false);
  d = max(d, (abs(p.x) - ${f(BODY.hw - COVER.chamfer)} + p.y - ${f(BODY.h)}) * 0.7071);
  return max(d, visorAt(p));
}
/**
 * The same solid for points inside it: each side of the spine's left edge
 * with its own front. (sdCoverSolid's union of the two sides keeps every
 * point near the split within a few mm of "the surface", so its walls' inner
 * face would vanish there.)
 */
float sdCoverIn(vec3 p) {
  float box = sdBox(p - ${v(0, (COVER_FLOOR + BODY.h) / 2, 0)}, ${v(BODY.hw, (BODY.h - COVER_FLOOR) / 2, BODY.hd)});
  float d = p.x < X0 ? max(max(box, frontL(p)), -cutLeft(p)) : max(max(box, frontR(p)), -cutChannel(p, false));
  d = max(d, (abs(p.x) - ${f(BODY.hw - COVER.chamfer)} + p.y - ${f(BODY.h)}) * 0.7071);
  return max(d, visorAt(p));
}
/** The cover's walls, open at the bottom where it stands on the base. */
float sdCover(vec3 p) {
  return max(abs(sdCoverSolid(p) + ${f(COVER.wall / 2)}) - ${f(COVER.wall / 2)}, ${f(BASE.y1 - 1)} - p.y);
}

float sdScreen(vec3 p) {
  vec2 c = vec2(${f((SCREEN.x0 + SCREEN.x1) / 2)}, ${f((SCREEN.foot[1][1] - 4 + SCREEN.y1) / 2)});
  float d2 = sdRRect(p.xy - c, vec2(${f((SCREEN.x1 - SCREEN.x0) / 2)}, ${f((SCREEN.y1 - SCREEN.foot[1][1] + 4) / 2)}), ${f(SCREEN.r)});
  d2 = max(d2, pl(vec3(p.xy, 0.0), ${p4(SCREEN_FOOT)}));
  return extrude(d2, p.z, FRONT - 1.0, FRONT + ${f(SCREEN.proud)}, 0.6);
}

vec2 mapBody(vec3 p) {
  float bb = sdBox(p - ${v(0, BODY.h / 2, 0)}, ${v(BODY.hw + 8, BODY.h / 2 + 4, BODY.hd + 6)});
  if (bb > 10.0) return vec2(bb, 0.0);
  vec2 res = vec2(1e5, 0.0);
  if (p.y < ${f(BASE.y1 + 6)}) {
    res = vec2(sdBase(p), M_BASE);
    vec3 ft = vec3(abs(p.x) - ${f(FEET.x)}, p.y, abs(p.z) - ${f(FEET.z)});
    // (their tops go up into the base, out of sight: on the front picture they show only below its bottom edge)
    res = opU(res, vec2(extrude(length(ft.xz) - ${f(FEET.r)}, ft.y, 0.0, ${f(BODY.foot)}, 1.5), M_FOOT));
    res = opU(res, vec2(sdScreen(p), M_SCREEN));
  }
  if (p.y > ${f(BASE.y1 - 8)}) {
    res = opU(res, vec2(sdCover(p), M_SMOKE));
    // the pivots the cover lifts on, one each side
    float gp = extrude(length(p.yz - vec2(${f(COVER.grip.y)}, ${f(COVER.grip.z)})) - ${f(COVER.grip.r)}, abs(p.x), ${f(BODY.hw - 2)}, ${f(BODY.hw + COVER.grip.out)}, 1.5);
    res = opU(res, vec2(gp, M_GRIP));
  }
  return res;
}

/** Where a ray gets inside the cover (past its front's wall), or -1 if it misses the cover or goes into the base. */
float coverEntry(vec3 ro, vec3 rd) {
  float t = 1.0;
  bool hit = false;
  for (int i = 0; i < 90; i++) {
    float d = sdCoverSolid(ro + rd * t);
    if (d < 0.05) {
      hit = true;
      break;
    }
    t += d;
    if (t > 9000.0) break;
  }
  if (!hit || (ro + rd * t).y < ${f(BASE.y1 - 0.5)}) return -1.0;
  // (well past it: start any nearer the wall's inner face and the far
  // walls' distance there is within a pixel's, a hit)
  for (int i = 0; i < 16; i++) {
    float d = sdCoverIn(ro + rd * t) + ${f(COVER.wall + 1.5)};
    if (d < 0.0) break;
    t += max(d, 0.4);
  }
  return t;
}

// ---- inside --------------------------------------------------------------------------------------------
/** What stands inside the cover (not the cover itself: it lets the room's light in). */
vec2 mapInner(vec3 p) {
  // the deck: the base's top under the cover, the LCD's frame round the vat
  vec2 res = vec2(sdBox(p - ${v(0, BASE.y1 - 6, 0)}, ${v(BODY.hw - 3, 6, BODY.hd - 3)}), M_DECK);
  // the vat: its walls, the release film for a floor, a flange round its top
  vec3 q = p - ${v(0, 0, VAT.z)};
  float vb = sdBox(q - ${v(0, (VAT.y0 + VAT.y1) / 2, 0)}, ${v(VAT.hw + VAT.flange + 2, (VAT.y1 - VAT.y0) / 2 + 2, VAT.hd + VAT.flange + 2)});
  if (vb < 6.0) {
    float inner = extrude(sdRRect(q.xz, ${`vec2(${f(VAT.hw - VAT.wall)}, ${f(VAT.hd - VAT.wall)})`}, ${f(VAT.r - VAT.wall)}), q.y, ${f(FILM_Y)}, ${f(VAT.y1 + 20)}, 0.5);
    float vat = max(extrude(sdRRect(q.xz, ${`vec2(${f(VAT.hw)}, ${f(VAT.hd)})`}, ${f(VAT.r)}), q.y, ${f(VAT.y0)}, ${f(VAT.y1)}, 1.2), -inner);
    float fl = max(extrude(sdRRect(q.xz, ${`vec2(${f(VAT.hw + VAT.flange)}, ${f(VAT.hd + VAT.flange)})`}, ${f(VAT.r + VAT.flange)}), q.y, ${f(VAT.y1 - 3)}, ${f(VAT.y1)}, 0.8), -inner);
    res = opU(res, vec2(min(vat, fl), M_VAT));
  } else res.x = min(res.x, vb);
  // the knurled knobs that hold it down, on their posts
  vec3 kq = vec3(abs(p.x) - ${f(KNOB.x)}, p.y, p.z - ${f(VAT.z)});
  float ka = atan(kq.z, kq.x);
  float knurl = ${f(KNOB.r)} - 0.7 * smoothstep(0.2, 0.8, 0.5 + 0.5 * cos(ka * 22.0));
  res = opU(res, vec2(extrude(length(kq.xz) - knurl, kq.y, ${f(KNOB.y0)}, ${f(KNOB.y1)}, 1.2) * 0.6, M_KNOB));
  res = opU(res, vec2(extrude(length(kq.xz) - ${f(KNOB.post)}, kq.y, ${f(VAT.y1 - 1)}, ${f(KNOB.y0 + 1)}, 0.5), M_RAIL));
  // the Z axis at the back: the black tower, two rails on it, the lead screw between them
  float zt = sdBox(p - ${v(0, (BASE.y1 + ZAXIS.top) / 2, ZAXIS.z - 12)}, ${v(ZAXIS.towerHw + 6, (ZAXIS.top - BASE.y1) / 2 + 6, 22)});
  if (zt < 4.0) {
    res = opU(res, vec2(rbox(p, ${v(0, (BASE.y1 + ZAXIS.top + 2) / 2, ZAXIS.z - 14)}, ${v(ZAXIS.towerHw, (ZAXIS.top + 2 - BASE.y1) / 2, 6)}, 1.5), M_BLACK));
${ZAXIS.rails.map((x) => `    res = opU(res, vec2(rbox(p, ${v(x, (BASE.y1 + ZAXIS.top) / 2, ZAXIS.z - 4)}, ${v(ZAXIS.railHw, (ZAXIS.top - BASE.y1) / 2, 5)}, 1.0), M_RAIL));`).join('\n')}
    vec2 sc = p.xz - vec2(${f(ZAXIS.screw.x)}, ${f(ZAXIS.z + 4)});
    float thread = ${f(ZAXIS.screw.r)} - (gFine ? 0.55 * (0.5 + 0.5 * sin(p.y * 3.1416)) : 0.275);
    res = opU(res, vec2(max(length(sc) - thread, abs(p.y - ${f((BASE.y1 + ZAXIS.top + 2) / 2)}) - ${f((ZAXIS.top + 2 - BASE.y1) / 2)}) * 0.5, M_SCREW));
  } else res.x = min(res.x, zt);
  // the panel on the back wall, at the left: a thin plate (on the front picture its edges don't show, only the ring and the screws)
  res = opU(res, vec2(rbox(p, ${v((BACKPANEL.x0 + BACKPANEL.x1) / 2, (BACKPANEL.y0 + BACKPANEL.y1) / 2, BACKPANEL.z - 0.6)}, ${v((BACKPANEL.x1 - BACKPANEL.x0) / 2, (BACKPANEL.y1 - BACKPANEL.y0) / 2, 0.6)}, 0.5), M_PANEL));
  // the AI camera, low at the front right, and the box above it
  res = opU(res, vec2(rbox(p, ${v((CAMERA.body.x0 + CAMERA.body.x1) / 2, (CAMERA.body.y0 + CAMERA.body.y1) / 2, (CAMERA.body.z0 + CAMERA.body.z1) / 2)}, ${v((CAMERA.body.x1 - CAMERA.body.x0) / 2, (CAMERA.body.y1 - CAMERA.body.y0) / 2, (CAMERA.body.z1 - CAMERA.body.z0) / 2)}, 2.5), M_CAM));
  res = opU(res, vec2(extrude(length(p.xy - vec2(${f(CAMERA.lens.x)}, ${f(CAMERA.lens.y)})) - ${f(CAMERA.lens.r)}, p.z, ${f(CAMERA.body.z1 - 2)}, ${f(CAMERA.body.z1 + 3.5)}, 1.2), M_LENS));
  res = opU(res, vec2(rbox(p, ${v((CAMERA.box.x0 + CAMERA.box.x1) / 2, (CAMERA.box.y0 + CAMERA.box.y1) / 2, (CAMERA.box.z0 + CAMERA.box.z1) / 2)}, ${v((CAMERA.box.x1 - CAMERA.box.x0) / 2, (CAMERA.box.y1 - CAMERA.box.y0) / 2, (CAMERA.box.z1 - CAMERA.box.z0) / 2)}, 2.0), M_CAMBOX));
  // the cover's latches, against its side walls near the front
  res = opU(res, vec2(rbox(vec3(abs(p.x), p.y, p.z), ${v(BODY.hw - COVER.wall - LATCH.w / 2, (LATCH.y0 + LATCH.y1) / 2, (LATCH.z0 + LATCH.z1) / 2)}, ${v(LATCH.w / 2, (LATCH.y1 - LATCH.y0) / 2, (LATCH.z1 - LATCH.z0) / 2)}, 2.0), M_LATCH));
  return res;
}

/** The above, and the cover's walls seen from inside. */
vec2 mapIn(vec3 p) {
  return opU(vec2(-(sdCoverIn(p) + ${f(COVER.wall)}), M_WALL), mapInner(p));
}

/** Only what's nearer than the platform (the vat's front, the camera), to draw over it. */
vec2 mapNear(vec3 p) {
  vec2 r = mapInner(p);
  return vec2(max(r.x, ${f(NEAR_Z)} - p.z), r.y);
}

// ---- the platform ----------------------------------------------------------------------------------
/** The print, hanging upside down under the plate: a raft, its supports, then the model. */
float sdPrint(vec3 p) {
  float h = uPrint.x;
  if (uPrint.z < 0.5 || h <= 0.05) return 1e5;
  vec3 q = p - vec3(0.0, uPlateY, ${f(PLATE.z)});
  float s = -q.y;
  float H = max(uPrint.y, 12.0);
  float bb = sdBox(q - vec3(0.0, -h * 0.5, 0.0), vec3(48.0, h * 0.5 + 1.0, 34.0));
  if (bb > 6.0) return bb;
  // the raft, then the supports under it, then the model
  float raft = max(sdRRect(q.xz, vec2(44.0, 30.0), 6.0), abs(s - 0.9) - 0.9);
  vec2 g = mod(q.xz + vec2(6.0), 12.0) - 6.0;
  float sup = max(max(length(g) - 0.9, sdRRect(q.xz, vec2(34.0, 22.0), 4.0)), abs(s - 5.0) - 3.4);
  // a vase, upside down: its foot on the supports, its lip at the film
  float t = clamp((s - 8.0) / max(H - 8.0, 1.0), 0.0, 1.0);
  float a = t * 1.3;
  vec2 xz = vec2(cos(a) * q.x - sin(a) * q.z, sin(a) * q.x + cos(a) * q.z);
  float r = mix(14.0, 26.0, smoothstep(0.0, 0.45, t)) - 11.0 * smoothstep(0.55, 0.88, t) + 6.0 * smoothstep(0.88, 1.0, t);
  float vase = max((sdHex(xz, r - 3.0) - 3.0) * 0.85, abs(s - (8.0 + H) * 0.5) - (H - 8.0) * 0.5);
  float d = min(min(raft, sup), vase);
  return max(d, s - h);
}

vec2 mapPlate(vec3 p) {
  vec3 q = p - vec3(0.0, uPlateY, 0.0);
  float bb = sdBox(q - vec3(0.0, 40.0, -60.0), vec3(126.0, 110.0, 150.0));
  if (bb > 10.0) return vec2(bb, 0.0);
  // the plate
  vec2 res = vec2(rbox(q, ${v(0, PLATE.t / 2, PLATE.z)}, ${v(PLATE.hw, PLATE.t / 2, PLATE.hd)}, 1.2), M_PLATE);
  // its four posts up to the head
${HEAD.posts.map(([x, z]) => `  res = opU(res, vec2(max(length(q.xz - vec2(${f(x)}, ${f(z)})) - ${f(HEAD.postR)}, abs(q.y - ${f(PLATE.t + HEAD.gap / 2)}) - ${f(HEAD.gap / 2)}), M_POST));`).join('\n')}
  // the head: wider at its top than its foot
  float hy = q.y - ${f(PLATE.t + HEAD.gap)};
  float hw = mix(${f(HEAD.cap.hwBottom)}, ${f(HEAD.cap.hwTop)}, clamp(hy / ${f(HEAD.cap.h)}, 0.0, 1.0));
  float cap = max(max(abs(q.x) - hw, abs(hy - ${f(HEAD.cap.h / 2)}) - ${f(HEAD.cap.h / 2)}), abs(q.z) - ${f(HEAD.cap.hd)});
  res = opU(res, vec2(cap * 0.95, M_CAP));
  // the arm back to the carriage on the Z axis
  res = opU(res, vec2(rbox(q, ${v(0, PLATE.t + HEAD.gap + HEAD.cap.h / 2, (-HEAD.cap.hd + ZAXIS.z + 8) / 2)}, ${v(HEAD.arm.hw, HEAD.arm.h / 2, (HEAD.cap.hd + ZAXIS.z + 8) / -2 + 1)}, 2.0), M_CAP));
  res = opU(res, vec2(rbox(q, ${v(0, PLATE.t + ZAXIS.carriage.y + ZAXIS.carriage.h / 2, ZAXIS.z + 4)}, ${v(ZAXIS.carriage.hw, ZAXIS.carriage.h / 2, 8)}, 2.0), M_BLACK));
  res = opU(res, vec2(sdPrint(p), M_PRINT));
  return res;
}

${marcher('mBody', 'mapBody', 200)}
${marcher('mIn', 'mapIn', 160)}
${marcher('mInr', 'mapInner', 100)}
${marcher('mNear', 'mapNear', 100)}
${marcher('mPl', 'mapPlate', 140)}

// ---- the studio --------------------------------------------------------------------------------------
vec3 keyDir() {
  return normalize(vec3(-0.5, 0.62, 0.6));
}
vec3 keyCol() {
  return vec3(2.3, 2.28, 2.22);
}
const float KEY_COS = 0.95;
vec3 fillDir() {
  return normalize(vec3(0.75, 0.25, 0.6));
}
vec3 fillCol() {
  return vec3(0.5, 0.51, 0.53);
}
vec3 envRad(vec3 d, float rough) {
  float y = d.y;
  vec3 ceilC = vec3(0.9, 0.91, 0.93);
  vec3 wall = vec3(0.45, 0.455, 0.465) * (0.55 + 0.45 * smoothstep(-0.6, 0.6, d.z));
  vec3 flr = vec3(0.2, 0.195, 0.19);
  float sky = smoothstep(0.1 - 0.3 * rough, 0.75 + 0.1 * rough, y);
  float gnd = smoothstep(0.0 + 0.2 * rough, -0.2 - 0.3 * rough, y);
  vec3 c = mix(mix(wall, ceilC, sky), flr, gnd);
  float az = abs(atan(d.x, d.z));
  c += vec3(0.62) * smoothstep(0.3 + 0.25 * rough, 0.0, abs(az - 1.2)) * smoothstep(0.75, 0.35, abs(y - 0.05));
  float kc = dot(d, keyDir());
  float w = 0.02 + 0.35 * rough * rough;
  c += keyCol() * smoothstep(KEY_COS - w * 1.2, KEY_COS + 0.006, kc) * (1.0 / (1.0 + 30.0 * rough * rough)) * 4.0;
  c += fillCol() * smoothstep(0.78 - 0.3 * rough, 0.97, dot(d, fillDir())) * 0.8;
  return c;
}
vec3 irradiance(vec3 n, float ao, float sh) {
  vec3 ceilC = vec3(0.74, 0.75, 0.77);
  vec3 grnd = vec3(0.2, 0.195, 0.19);
  float up = 0.5 + 0.5 * n.y;
  vec3 e = (ceilC * up + grnd * (1.0 - up)) * ao;
  e += keyCol() * max((dot(n, keyDir()) + 0.05) / 1.05, 0.0) * sh;
  e += fillCol() * max(dot(n, fillDir()), 0.0) * (0.5 + 0.5 * ao);
  return e;
}
vec3 ggx(vec3 n, vec3 v, vec3 l, float rough, vec3 F0) {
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

Mat matDefault() {
  Mat mt;
  mt.alb = vec3(0.05);
  mt.f0 = vec3(0.04);
  mt.rough = 0.45;
  mt.metal = 0.0;
  return mt;
}

/**
 * Shade an opaque point of the body (outside, in the studio): its light
 * (linear) and a factor for it once tonemapped (the lip, the seam and the
 * crevice, which ELEGOO's front picture shows that much darker than the face
 * around them). pix is about half a pixel there, in mm.
 */
vec4 shadeBody(vec3 p, vec3 n, vec3 rd, float m, float pix) {
  vec3 vv = -rd;
  Mat mt = matDefault();
  float gain = 1.0;
  float band = 1.0;
  if (m == M_BASE) {
    // bead-blasted, dark gray aluminium; the spine's channel black and glossy
    bool spine = p.x > X0 - 0.3 && p.x < X1 + 0.3 && p.z < FRONT - 0.4 && pl(p, ${p4(GROOVE)}) < 0.5;
    // the black skirt under the chevron's band (the same plastic as the spine)
    float skirtTop = p.x < X0 ? ${lineGlsl(CHEVRON.L2)} : ${lineGlsl(CHEVRON.R3)};
    spine = spine || (p.y < skirtTop - 0.3 && n.y < 0.5);
    if (!spine && n.z > 0.9 && n.y > -0.2) {
      // the softboxes it mirrors, as measured on that picture: brightest
      // beside the spine, fading out toward the right; on the left part,
      // brighter toward the spine
      float u = clamp(1.0 - (p.x - X1) / 137.5, 0.0, 1.0);
      float t = clamp((p.x + 154.0) / 91.0, 0.0, 1.0);
      gain = p.x > X1 ? 0.14 + 3.85 * pow(u, 1.8) + 0.13 * smoothstep(70.0, 115.0, p.x) * (1.0 - smoothstep(125.0, 160.0, p.x))
        : p.x < ${f(LEFT.x)} ? 0.37 + 2.43 * pow(t, 2.7)
        : p.x < ${f(SPINE.step)} ? 0.85 : 2.4;
      gain = mix(1.0, gain, uDark > 0.5 ? 0.7 : 1.0);
    }
    if (!spine && n.z > 0.3) {
      // the lip (it mirrors the dim ceiling, not the softboxes), the seam under it, the crevice under the cover
      float aa = max(pix, 0.2);
      float lip = smoothstep(${f(BASE.y1 - BASE.lip)} - aa, ${f(BASE.y1 - BASE.lip)} + aa, p.y);
      float seam = 1.0 - smoothstep(0.5 - aa, 0.5 + aa, abs(p.y - ${f(BASE.seam)}));
      // (the top edge's rounding faces up into the cover's foot: in its shadow)
      float crev = max(smoothstep(${f(BASE.y1 - 0.8)} - aa, ${f(BASE.y1 - 0.8)} + aa, p.y), smoothstep(0.15, 0.4, n.y));
      band = mix(1.0, 0.68, lip) * mix(1.0, 0.4, seam) * mix(1.0, 0.59, crev);
    }
    // the chevron's band, facing the floor: a little darker on the front picture than the floor's light makes it
    if (!spine && n.y < -0.5 && n.y > -0.85) band = 0.8;
    if (spine) {
      mt.alb = vec3(0.012, 0.012, 0.014);
      mt.rough = 0.18;
      mt.f0 = vec3(0.05);
    } else {
      mt.metal = 1.0;
      mt.f0 = vec3(0.4, 0.405, 0.42) * (0.96 + 0.04 * vnoise(p.xy * 1.3));
      mt.alb = mt.f0;
      mt.rough = 0.42;
    }
  } else if (m == M_FOOT) {
    // black rubber, in the base's shade: on the front picture no lighter than
    // the skirt above, their tops out of sight
    mt.alb = vec3(0.016);
    mt.rough = 0.7;
    gain = 0.5;
    band = mix(1.0, 0.4, smoothstep(0.05, 0.5, n.y));
  } else if (m == M_GRIP) {
    mt.alb = vec3(0.03);
    mt.rough = 0.6;
  } else if (m == M_SCREEN) {
    mt.alb = vec3(0.008, 0.009, 0.011);
    mt.rough = 0.06;
    mt.f0 = vec3(0.05);
  }
  float ao = mBodyAO(p, n);
  vec3 l = keyDir();
  float sh = dot(n, l) > -0.1 ? mBodyShadow(p + n * 0.6, l, 900.0, 10.0) : 0.0;
  vec3 r = reflect(rd, n);
  float nv = max(dot(n, vv), 1e-3);
  vec3 F0 = mt.f0;
  vec3 F = F0 + (max(vec3(1.0 - mt.rough), F0) - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
  vec3 E = irradiance(n, ao, sh);
  vec3 col = mt.metal > 0.5 ? vec3(0.0) : mt.alb / 3.14159 * E * (1.0 - F);
  col += F * envRad(r, mt.rough) * clamp(ao * 1.2, 0.0, 1.0) * (0.3 + 0.7 * (1.0 - mt.rough)) * gain;
  col += ggx(n, vv, l, mt.rough, F0) * keyCol() * max(dot(n, l), 0.0) * sh;
  return vec4(col, band);
}

/** The smoked cover's own light (its reflection and haze) and how much it lets through. */
vec4 shadeSmoke(vec3 p, vec3 n, vec3 rd, float T0) {
  vec3 vv = -rd;
  if (dot(n, vv) < 0.0) n = -n;
  float nv = abs(dot(n, vv));
  float f0 = 0.045;
  float rough = 0.12;
  float F = f0 + (1.0 - f0) * pow(1.0 - nv, 5.0);
  vec3 refl = F * envRad(reflect(rd, n), rough);
  refl += F * ggx(n, vv, keyDir(), rough, vec3(f0)) * keyCol() * max(dot(n, keyDir()), 0.0);
  float T = pow(T0, 1.0 / max(nv, 0.25)) * (1.0 - F);
  refl += vec3(0.035, 0.036, 0.04) * irradiance(n, 1.0, 1.0) / 3.14159 * (1.0 - T);
  return vec4(refl, T);
}

/**
 * How much of the studio's light the cover's front mirrors, as a pale veil
 * (0–1), as on ELEGOO's front picture: a tall softbox in its right part, from
 * the spine fading out toward the right, under a V from the spine's edge up
 * to the top corners; a weaker one in its left part, toward the spine; a
 * band just under the visor's V, toward the middle; a little on the visor.
 */
float veil(vec3 p, vec3 n, bool strip) {
  if (strip || n.z < 0.3) return 0.0;
  // the visor (its left part lighter toward the top, as on the front picture),
  // and a bright line along its crease, just under the V
  float dv = visorLine(p.x) - p.y;
  float crease = 0.42 * (1.0 - smoothstep(0.5, 1.1, abs(dv - 0.4)));
  if (visorAt(p) > -0.5) return max(crease, 0.08 + 0.17 * smoothstep(-80.0, 0.0, p.x) + 0.16 * (1.0 - smoothstep(-80.0, -25.0, p.x)) * smoothstep(0.25, 0.85, -dv / max(${f(BODY.h)} - visorLine(p.x), 1.0)));
  float vy = p.x > ${f(VEIL_V.apex[0])} ? ${f(VEIL_V.apex[1])} + (p.x - ${f(VEIL_V.apex[0])}) * ${f(VEIL_V.slopeR)} : ${f(VEIL_V.apex[1])} + (${f(VEIL_V.apex[0])} - p.x) * ${f(VEIL_V.slopeL)};
  float below = smoothstep(1.5, -1.5, p.y - vy);
  float l = smoothstep(-135.0, -62.0, p.x);
  // (the step beside the channel catches it too: a bright strip)
  float r = p.x > X1 ? 0.62 * (1.0 - smoothstep(-10.0, 130.0, p.x)) : p.x < ${f(LEFT.x)} ? 0.3 * l * l : p.x > ${f(SPINE.step + 0.3)} && p.x < X0 && n.z > 0.9 ? 0.4 : 0.0;
  // and a band along the visor's V, under it, toward the middle
  float band = smoothstep(-0.5, 1.0, dv) * (1.0 - smoothstep(14.5, 17.0, dv)) * smoothstep(-110.0, -60.0, p.x) * (1.0 - smoothstep(20.0, 70.0, p.x));
  return max(max(r * below, mix(0.3, 0.23, smoothstep(-40.0, -20.0, p.x)) * band), crease);
}

// ---- inside: lit by the room, through the smoke --------------------------------------------------
vec3 shadeIn(vec3 p, vec3 n, vec3 rd, float m, float pix, bool plate) {
  vec3 vv = -rd;
  Mat mt = matDefault();
  if (m == M_DECK || m == M_PANEL || m == M_CAMBOX) {
    mt.alb = m == M_DECK ? vec3(0.06, 0.061, 0.066) : m == M_PANEL ? vec3(0.05, 0.051, 0.055) : vec3(0.035);
    mt.rough = 0.55;
    if (m == M_PANEL && n.z > 0.5) {
      // the ring pressed into it, and its four screws
      vec2 c = p.xy - vec2(${f(BACKPANEL.ring.x)}, ${f(BACKPANEL.ring.y)});
      float aa = max(0.2, pix * length(p - uEye));
      mt.alb *= 1.0 - 0.35 * inside(abs(length(c) - ${f(BACKPANEL.ring.r)}) - 0.8, aa);
      vec2 sq = vec2(abs(p.x - ${f(BACKPANEL.screws.x)}) - ${f(BACKPANEL.screws.dx)}, min(abs(p.y - ${f(BACKPANEL.screws.y[0])}), abs(p.y - ${f(BACKPANEL.screws.y[1])})));
      mt.alb *= 1.0 - 0.6 * inside(abs(length(sq) - 2.6) - 0.9, aa);
    }
    if (m == M_CAMBOX && n.z > 0.5) {
      float aa = max(0.2, pix * length(p - uEye));
      float win = sdBox2(p.xy - vec2(${f((CAMERA.window.x0 + CAMERA.window.x1) / 2)}, ${f((CAMERA.window.y0 + CAMERA.window.y1) / 2)}), vec2(${f((CAMERA.window.x1 - CAMERA.window.x0) / 2)}, ${f((CAMERA.window.y1 - CAMERA.window.y0) / 2)}));
      mt.alb = mix(mt.alb, vec3(0.11, 0.115, 0.125), inside(win, aa));
    }
  } else if (m == M_VAT) {
    // dark gray anodised aluminium
    mt.alb = vec3(0.05, 0.051, 0.055);
    mt.rough = 0.45;
    mt.f0 = vec3(0.05);
  } else if (m == M_KNOB || m == M_CAP) {
    mt.alb = vec3(0.05, 0.051, 0.055);
    mt.rough = 0.45;
  } else if (m == M_BLACK) {
    // the Z axis's tower and the carriage: black anodised
    mt.alb = vec3(0.008, 0.008, 0.009);
    mt.rough = 0.4;
  } else if (m == M_RAIL || m == M_POST) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.9, 0.905, 0.91);
    if (m == M_RAIL && n.z > 0.5 && abs(p.x) < 45.0) {
      // the rails' bolts, in counterbores
      float aa = max(0.2, pix * length(p - uEye));
      vec2 b = vec2(abs(p.x) - ${f(ZAXIS.rails[1])}, mod(p.y - ${f(ZAXIS.bolts.y - ZAXIS.bolts.step / 2)}, ${f(ZAXIS.bolts.step)}) - ${f(ZAXIS.bolts.step / 2)});
      mt.f0 *= 1.0 - 0.75 * inside(abs(length(b) - 2.9) - 0.7, aa) - 0.35 * inside(length(b) - 2.2, aa);
    }
    mt.alb = mt.f0;
    mt.rough = 0.3;
  } else if (m == M_SCREW) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.85, 0.855, 0.86);
    mt.alb = mt.f0;
    mt.rough = 0.35;
  } else if (m == M_CAM) {
    // a dark housing; on its front, a satin metal plate
    float aa = max(0.2, pix * length(p - uEye));
    float plate = n.z > 0.5 ? inside(sdRRect(p.xy - vec2(${f((CAMERA.face.x0 + CAMERA.face.x1) / 2)}, ${f((CAMERA.face.y0 + CAMERA.face.y1) / 2)}), vec2(${f((CAMERA.face.x1 - CAMERA.face.x0) / 2)}, ${f((CAMERA.face.y1 - CAMERA.face.y0) / 2)}), 1.5), aa) : 0.0;
    mt.metal = plate;
    mt.f0 = mix(vec3(0.045), vec3(0.32, 0.323, 0.33), plate);
    mt.alb = mix(vec3(0.03, 0.031, 0.034), mt.f0, plate);
    mt.rough = 0.4;
  } else if (m == M_LENS) {
    // a dark barrel; in it two bright rings round the glass
    float rr = length(p.xy - vec2(${f(CAMERA.lens.x)}, ${f(CAMERA.lens.y)}));
    float aa = max(0.12, pix * length(p - uEye));
    float ring = n.z > 0.5 ? max(inside(abs(rr - ${f(CAMERA.lens.rings[0])}) - 0.45, aa), 0.8 * inside(abs(rr - ${f(CAMERA.lens.rings[1])}) - 0.3, aa)) : 0.0;
    float glass = n.z > 0.5 ? inside(rr - ${f(CAMERA.lens.glass)}, aa) : 0.0;
    mt.metal = ring;
    mt.f0 = mix(vec3(0.05), vec3(0.8), ring);
    mt.alb = mix(mix(vec3(0.02), vec3(0.006), glass), mt.f0, ring);
    mt.rough = mix(mix(0.35, 0.05, glass), 0.25, ring);
  } else if (m == M_LATCH) {
    // black; a slot down its middle shows lighter
    float aa = max(0.2, pix * length(p - uEye));
    float slot = n.z > 0.5 ? inside(sdRRect(vec2(abs(p.x) - ${f(BODY.hw - COVER.wall - LATCH.w / 2)}, p.y - ${f((LATCH.slot.y0 + LATCH.slot.y1) / 2)}), vec2(${f(LATCH.slot.hw)}, ${f((LATCH.slot.y1 - LATCH.slot.y0) / 2)}), 1.5), aa) : 0.0;
    mt.alb = mix(vec3(0.012), vec3(0.11), slot);
    mt.rough = 0.4;
  } else if (m == M_PLATE) {
    // the build plate: anodised aluminium, sandblasted (its edges show
    // little: on the front picture they're barely lighter than what's behind)
    mt.metal = 1.0;
    mt.f0 = vec3(0.45, 0.455, 0.465) * (0.94 + 0.06 * vnoise(p.xz * 1.7)) * (abs(n.y) < 0.7 ? 0.3 : 1.0);
    mt.alb = mt.f0;
    mt.rough = 0.5;
  } else if (m == M_PRINT) {
    // cured resin: satin, its layers a fine ribbing
    mt.alb = uResin * (0.95 + 0.05 * sin(p.y * 20.0));
    mt.rough = 0.32;
    mt.f0 = vec3(0.05);
  }
  gFine = false;
  float ao = plate ? mPlAO(p, n) : mInrAO(p, n);
  // the room's light through the smoked cover: mostly from the front, a little from above
  vec3 lr = normalize(vec3(-0.35, 0.7, 0.8));
  float sh = dot(n, lr) > -0.05 ? (plate ? mPlShadow(p + n * 0.6, lr, 600.0, 8.0) : mInrShadow(p + n * 0.6, lr, 600.0, 8.0)) : 0.0;
  gFine = true;
  vec3 lc = vec3(1.0, 0.995, 0.98);
  vec3 E = lc * max(dot(n, lr), 0.0) * sh + vec3(0.35, 0.354, 0.366) * (0.55 + 0.45 * n.y) * ao;
  vec3 F0 = mt.f0;
  float nv = max(dot(n, vv), 1e-3);
  vec3 F = F0 + (max(vec3(1.0 - mt.rough), F0) - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
  vec3 col = mt.metal > 0.5 ? vec3(0.0) : mt.alb * E * (1.0 - F);
  // metals reflect the bright room in front, through the cover
  vec3 rr = reflect(rd, n);
  // (behind, the dark inside of the cover: little to mirror)
  vec3 room = vec3(1.3, 1.305, 1.33) * (0.04 + 0.96 * smoothstep(-0.3, 0.6, rr.z)) * (0.6 + 0.4 * smoothstep(-0.2, 0.5, rr.y));
  col += F * room * ao * (0.25 + 0.75 * (1.0 - mt.rough));
  col += ggx(n, vv, lr, mt.rough, F0) * lc * max(dot(n, lr), 0.0) * sh;
  return col;
}

// ---- the floor ---------------------------------------------------------------------------------------
float mapOcc(vec3 p) {
  return rbox(p, ${v(0, BODY.h / 2, 0)}, ${v(BODY.hw, BODY.h / 2 - 2, BODY.hd)}, 6.0);
}
float floorShade(vec3 ro, vec3 rd) {
  if (rd.y >= 0.0) return 0.0;
  float t = -ro.y / rd.y;
  vec3 p = ro + rd * t;
  float res = 1.0;
  float tt = 1.0;
  vec3 l = keyDir();
  for (int i = 0; i < 48; i++) {
    float h = mapOcc(p + l * tt);
    res = min(res, 8.0 * h / tt);
    if (res < 0.002) break;
    tt += clamp(h, 1.0, 60.0);
    if (tt > 900.0) break;
  }
  float sh = clamp(res, 0.0, 1.0);
  float occ = 0.0;
  for (int i = 0; i < 5; i++) {
    float hh = 3.0 + 14.0 * float(i) + 4.0 * float(i) * float(i);
    float d = mapOcc(p + vec3(0.0, hh, 0.0));
    occ += clamp((hh - d) / hh, 0.0, 1.0) * (1.0 - 0.12 * float(i));
  }
  occ = clamp(occ / 3.4, 0.0, 1.0);
  float far = sdBox2(p.xz, vec2(${f(BODY.hw)}, ${f(BODY.hd)}));
  return clamp(0.45 * (1.0 - sh) * smoothstep(150.0, 20.0, far) + 0.6 * occ, 0.0, 1.0);
}

vec3 tonemap(vec3 x) {
  x *= uDark > 0.5 ? 1.08 : 1.25;
  vec3 c = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}

void main() {
  vec3 ro;
  vec3 rd;
  float pix;
  rayFor(gl_FragCoord.xy, ro, rd, pix);
  if (uLayer < 0.5) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, floorShade(ro, rd) * (uDark > 0.5 ? 0.8 : 0.55));
    return;
  }
  if (uLayer < 1.5 || (uLayer > 2.5 && uLayer < 3.5)) {
    // what's inside the cover, past its front's wall
    float t0 = coverEntry(ro, rd);
    if (t0 < 0.0) {
      gl_FragColor = vec4(0.0);
      return;
    }
    bool near = uLayer > 2.5;
    vec2 h = near ? mNear(ro, rd, t0, t0 + 900.0, pix) : mIn(ro, rd, t0, t0 + 900.0, pix);
    if (h.y <= 0.0) {
      gl_FragColor = vec4(0.0);
      return;
    }
    vec3 p = ro + rd * h.x;
    vec3 n = mInN(p, max(0.02, pix * h.x * 0.5));
    if (h.y == M_WALL || h.y == M_PANEL) {
      // the cover's far walls, from inside: the dim room behind them, a little lighter higher up
      float g = 0.047 * (0.85 + 0.3 * smoothstep(${f(BASE.y1)}, ${f(BODY.h)}, p.y)) * (uDark > 0.5 ? 0.7 : 1.0);
      if (h.y == M_PANEL) {
        // the panel on the back wall: as dim as the wall, its edges too (on
        // the front picture they don't show), the ring pressed into it and its four screws
        float aa = max(0.2, pix * h.x);
        vec2 c = p.xy - vec2(${f(BACKPANEL.ring.x)}, ${f(BACKPANEL.ring.y)});
        g *= 1.0 - 0.3 * inside(abs(length(c) - ${f(BACKPANEL.ring.r)}) - 0.8, aa);
        vec2 sq = vec2(abs(p.x - ${f(BACKPANEL.screws.x)}) - ${f(BACKPANEL.screws.dx)}, min(abs(p.y - ${f(BACKPANEL.screws.y[0])}), abs(p.y - ${f(BACKPANEL.screws.y[1])})));
        g *= 1.0 - 0.6 * inside(abs(length(sq) - 2.6) - 0.9, aa);
        g *= 1.0 + 1.2 * inside(abs(length(sq) - 4.2) - 0.6, aa);
      } else if (abs(n.x) > 0.7) {
        // seen edge on (the sides, past the front's corners), the smoke is thicker
        g *= 0.3 + 0.7 * smoothstep(0.08, 0.5, abs(dot(n, rd)));
        // the side walls from inside, as on the front picture: lighter midway back, dark toward the back
        g *= mix(mix(0.35, 2.4, smoothstep(-40.0, -10.0, p.z)), 1.35, smoothstep(45.0, 75.0, p.z));
      } else if (n.z > 0.7) {
        // the back wall's moulding: thin dark grooves down it
        float aa = max(0.25, pix * h.x);
        float gr = 0.0;
${BACK_GROOVES.map((x) => `        gr = max(gr, inside(abs(abs(p.x) - ${f(x)}) - 0.5, aa));`).join('\n')}
        g *= 1.0 - 0.6 * gr * (1.0 - smoothstep(520.0, 535.0, p.y));
      } else {
        g *= 0.3 + 0.7 * smoothstep(0.08, 0.5, abs(dot(n, rd)));
      }
      gl_FragColor = vec4(tonemap(vec3(g, g * 1.0, g * 1.05)) * 0.9, 0.9);
      return;
    }
    gl_FragColor = vec4(tonemap(shadeIn(p, n, rd, h.y, pix, false)), 1.0);
    return;
  }
  if (uLayer < 2.5) {
    vec2 h = mPl(ro, rd, 1.0, 9000.0, pix);
    if (h.y <= 0.0) {
      gl_FragColor = vec4(0.0);
      return;
    }
    vec3 p = ro + rd * h.x;
    vec3 n = mPlN(p, max(0.02, pix * h.x * 0.5));
    gl_FragColor = vec4(tonemap(shadeIn(p, n, rd, h.y, pix, true)), 1.0);
    return;
  }
  // the body, and the cover's front sheet over what's inside
  vec2 h = mBody(ro, rd, 1.0, 9000.0, pix);
  if (h.y <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec3 p = ro + rd * h.x;
  vec3 n = mBodyN(p, max(0.02, pix * h.x * 0.5));
  vec3 c;
  float a = 1.0;
  if (h.y == M_SMOKE) {
    // the spine's strip down the cover is darker than the rest
    bool strip = p.x > X0 - 0.3 && p.x < X1 + 0.3 && p.z < FRONT - 0.4 && visorAt(p) < -0.5;
    vec4 s = shadeSmoke(p, n, rd, strip ? 0.32 : 0.66);
    // its own light is faint: on ELEGOO's picture the inside shows through it barely lifted
    s.rgb *= 0.3;
    a = 1.0 - s.a;
    c = tonemap(s.rgb / max(a, 1e-3)) * a;
    // the studio's softboxes, mirrored in it: a pale veil over what shows through
    float rho = veil(p, n, strip) * (uDark > 0.5 ? 0.55 : 1.0);
    c = rho * vec3(uDark > 0.5 ? 0.8 : 1.0) + (1.0 - rho) * c;
    a = rho + (1.0 - rho) * a;
    // its walls seen edge on (the sides' and the top's front edges): a long
    // way through the smoke, nothing shows through. On the front picture a
    // gray outer edge, then black, then a bright line along the wall's inner
    // face (e: how far in from the cover's outer side, top or chamfer)
    float e = min(min(${f(BODY.hw)} - abs(p.x), ${f(BODY.h)} - p.y), (${f(BODY.hw - COVER.chamfer + BODY.h)} - abs(p.x) - p.y) * 0.7071);
    if (e < 4.2 && n.z > 0.2) {
      float ea = max(pix * h.x, 0.15);
      vec3 edge = mix(vec3(uDark > 0.5 ? 0.2 : 0.43), vec3(uDark > 0.5 ? 0.02 : 0.05), smoothstep(1.1 - ea, 1.1 + ea, e));
      edge = mix(edge, vec3(uDark > 0.5 ? 0.42 : 0.8), smoothstep(2.75 - ea, 2.75 + ea, e) * (1.0 - smoothstep(3.75 - ea, 3.75 + ea, e)));
      float k = 1.0 - smoothstep(3.75 - ea, 3.75 + ea, e);
      c = mix(c, edge, k);
      a = mix(a, 1.0, k);
    }
    // where it stands on the base: a dark crevice, as on the front picture
    // (and nothing of the inside shows through its foot: rays there graze the deck)
    float aa = max(pix * h.x, 0.2);
    float foot = 1.0 - smoothstep(${f(BASE.y1 + 0.6)} - aa, ${f(BASE.y1 + 0.6)} + aa, p.y);
    c = mix(c, vec3(uDark > 0.5 ? 0.1 : 0.22), foot);
    a = mix(a, 1.0, foot);
  } else {
    vec4 b = shadeBody(p, n, rd, h.y, pix * h.x);
    c = tonemap(b.rgb) * b.a;
  }
  if (uLayer > 4.5) c = mix(c, vec3(1.0, 0.45, 0.35) * a, 0.35);
  gl_FragColor = vec4(c, a);
}
`;

export interface SceneState {
  dark: boolean;
  /** The plate's underside (mm above the floor). */
  plateY: number;
  /** Printed height and the print's full height (mm); show the print at all. */
  printH: number;
  printTotal: number;
  print: boolean;
  /** The resin's colour (linear RGB 0–1). */
  resin: [number, number, number];
}

export type Layer = 'floor' | 'inside' | 'plate' | 'near' | 'body' | 'trace';
const LAYER: Record<Layer, number> = { floor: 0, inside: 1, plate: 2, near: 3, body: 4, trace: 5 };

const scene = new GlScene('elegoo', FRAG, ['uDark', 'uLayer', 'uPlateY', 'uPrint', 'uResin'] as const);

export const glAvailable = () => scene.available();
export const onRestore = (cb: () => void) => scene.onRestore(cb);

/** Render part of the stage (see GlScene.draw). Returns false when there is no WebGL. */
export function drawScene(cam: Camera, st: SceneState, layer: Layer, region: Region, density: number, out: CanvasRenderingContext2D, dest: Region, clear = true): boolean {
  return scene.draw(
    cam,
    (gl, u) => {
      gl.uniform1f(u.uDark, st.dark ? 1 : 0);
      gl.uniform1f(u.uLayer, LAYER[layer]);
      gl.uniform1f(u.uPlateY, st.plateY);
      gl.uniform3f(u.uPrint, st.printH, st.printTotal, st.print ? 1 : 0);
      gl.uniform3f(u.uResin, ...st.resin);
    },
    region,
    density,
    out,
    dest,
    clear,
  );
}

/** sRGB hex ("#RRGGBB") to linear RGB 0–1 (the fallback when it isn't one). */
export function linearRgb(hex: string | undefined, fallback: [number, number, number] = [0.5, 0.5, 0.5]): [number, number, number] {
  const m = /^#?([0-9a-f]{6})/i.exec(hex ?? '');
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return [lin((n >> 16) & 255), lin((n >> 8) & 255), lin(n & 255)];
}
