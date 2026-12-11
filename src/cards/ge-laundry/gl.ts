import { CAMERA_GLSL, GlScene, type Region } from '../../shared/gl-scene';
import { f, type Camera } from '../../shared/space';
import { NOISE_GLSL, SDF_GLSL } from '../../shared/room-glsl';
import { FINISHES, type Finish } from './finish';
import { CAB, CONSOLE, DOOR, DRYER_OPENING, FLOOR_Y, WALL_Z, WELL, WELL_PARTS, type Kind } from './model';

/**
 * The scene, ray-marched on the GPU: a GE front-load washer or dryer standing
 * in a laundry room, drawn as layers the stage stacks (stage.ts):
 *
 *  - backdrop: the wall and the tiled floor, with the cabinet's shadow;
 *  - body: the cabinet, its console and the door well round the opening
 *    (on the dryer a gray lip, the lint filter's grille across its foot):
 *    everything that never moves. Through the opening it's clear, for the
 *    drum below to show;
 *  - drum: what's inside, drawn every frame while it turns: the washer's
 *    stainless drum, its three lifters carried in across the back as broad
 *    arms to a domed hub; the dryer's drum with its three slate gray baffles,
 *    and behind them the still back with its rib, the air inlet's grille and
 *    a fitting; the clothes (each a folded sheet of cloth or a bundled
 *    garment, where tumble.ts puts it); and in the washer the water, its
 *    surface and the suds;
 *  - door: the door, closed or swung open on its hinge, its chrome ring and
 *    shell opaque, its glass (the domed cover and the bowl behind it) only
 *    as opaque as its reflections and tint, so the drum shows through it.
 *    From behind, open: the dark liner, stepped back to where the bowl
 *    stands out of it (the washer's clear tube, the dryer's smoked cup,
 *    flared at its mouth), the latch (the washer's hook on a steel plate,
 *    the dryer's catch between two tabs), the seams, screws and vent slots;
 *    the glass reflects the machine's front, as it would standing open.
 *
 * What's printed or lit on the console and the door (the cycle names, the
 * knob's pointer, the display, the logos) is drawn over the picture
 * (render.ts).
 */

/** Garments the drum can hold at once (each takes four uniforms). */
export const MAX_GARMENTS = 12;

/**
 * The lifters along the drum's wall (mm): how far they stand in from it, and their half-width where they meet
 * it. GE's baffles in the dryer stand 88 mm; the card's are drawn 160 mm, so that seen square on they show past
 * the opening's lip, which hides GE's.
 */
export const LIFTER: Record<Kind, { h: number; w: number }> = {
  washer: { h: 58, w: 62 },
  dryer: { h: 160, w: 60 },
};

/**
 * The centre line of the rib down the dryer's back (mm from the door's middle): from the top (a) down to a
 * bend (b), on down to its rounded end (c), the bend rounded to a radius of `bend` (GE's picture of the door
 * open, rectified onto the back).
 */
const RIB = { a: [-58, 300], b: [-91.3, 205], c: [1.9, -145], bend: 100 } as const;

/** The rib's centre line as GLSL constants: its ends, where the bend's arc leaves each straight, the arc's centre and radius. */
function ribGlsl(): string {
  type V2 = readonly [number, number];
  const [[ax, ay], [bx, by], [cx, cy]] = [RIB.a, RIB.b, RIB.c];
  const unit = (x: number, y: number): V2 => [x / Math.hypot(x, y), y / Math.hypot(x, y)];
  const [ux, uy] = unit(bx - cx, by - cy); // up the lower straight
  const [vx, vy] = unit(ax - bx, ay - by); // up the upper one
  const t = RIB.bend * Math.tan(Math.acos(ux * vx + uy * vy) / 2);
  const t1: V2 = [bx - ux * t, by - uy * t];
  const t2: V2 = [bx + vx * t, by + vy * t];
  // the arc's centre, inside the turn (going up, it turns right)
  const o: V2 = [t1[0] + uy * RIB.bend, t1[1] - ux * RIB.bend];
  const v2 = (p: V2) => `vec2(${f(p[0])}, ${f(p[1])})`;
  return `const vec2 RIB_A = ${v2(RIB.a)};
const vec2 RIB_C = ${v2(RIB.c)};
const vec2 RIB_T1 = ${v2(t1)};
const vec2 RIB_T2 = ${v2(t2)};
const vec2 RIB_O = ${v2(o)};
const float RIB_R = ${f(RIB.bend)};`;
}

function frag(kind: Kind): string {
  const W = kind === 'washer';
  const D = DOOR[kind];
  const WL = WELL[kind];
  const C = CONSOLE;
  const K = C.knob;
  const DP = C.display;
  const P = C.pill;
  const LG = C.logo;
  const DR = C.drawer;
  const WP = WELL_PARTS;
  const DO = DRYER_OPENING;
  const shift = W ? 0 : CAB.dryerShift;
  // The door well's rim, where the funnel meets the front panel.
  const rimZ = 88 + shift;
  return `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${CAMERA_GLSL}
uniform float uDark;
uniform float uLayer;
uniform float uDoor;
// the finish (finish.ts): the paint's colour (linear), how much of the room it reflects, and the washer's
// drawer front (its own colour, w 1, or the console's, w 0)
uniform vec3 uPaint;
uniform float uGloss;
uniform vec4 uDrawer;
uniform float uAng;
uniform vec4 uWater;
uniform vec4 uMisc;
uniform float uTime;
uniform float uN;
uniform vec4 uG[${MAX_GARMENTS}];
uniform vec4 uQ[${MAX_GARMENTS}];
uniform vec4 uR[${MAX_GARMENTS}];
uniform vec4 uC[${MAX_GARMENTS}];

#define M_PAINT 1.0
#define M_CONSOLE 2.0
#define M_CHROME 3.0
#define M_BLACK 4.0
#define M_DARK 5.0
#define M_KNOB 6.0
#define M_GASKET 7.0
#define M_WELL 8.0
#define M_VENT 9.0
#define M_SLOT 10.0
#define M_BADGE 11.0
#define M_THROAT 12.0
#define M_PANEL 13.0
#define M_RIM 14.0
#define M_LOGO 15.0
#define M_SKIRT 16.0
#define M_DRAWER 17.0
#define M_LIP 18.0
#define M_GLASS 20.0
#define M_STEEL 21.0
#define M_DRUM 30.0
#define M_BACK 31.0
#define M_BAFFLE 32.0
#define M_CLOTH 40.0

${NOISE_GLSL}

${SDF_GLSL}
vec2 opU(vec2 a, vec2 b) {
  return a.x < b.x ? a : b;
}
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise3(vec3 x) {
  vec3 i = floor(x);
  vec3 u = fract(x);
  u = u * u * (3.0 - 2.0 * u);
  float a = mix(mix(hash13(i), hash13(i + vec3(1.0, 0.0, 0.0)), u.x), mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), u.x), u.y);
  float b = mix(mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), u.x), mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), u.x), u.y);
  return mix(a, b, u.z);
}
mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, s, -s, c);
}
vec3 qrot(vec4 q, vec3 v) {
  return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
}
float sdEll(vec3 p, vec3 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 1e-4);
}
float sdRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

// ---- the laundry room's light -----------------------------------------------------------------------
// By day a soft window up to the left and in front, a broad fill, the ceiling and the floor's bounce; at
// night the ceiling light in front, above the machines.
vec3 gKeyDir;
float gKeyAtt;
const vec3 LAMP = vec3(260.0, 2400.0, 1100.0);
void setKey(vec3 p) {
  if (uDark > 0.5) {
    vec3 d = LAMP - p;
    float r = length(d);
    gKeyDir = d / r;
    float r0 = length(LAMP - vec3(0.0, 600.0, 0.0));
    gKeyAtt = (r0 * r0) / (r * r);
  } else {
    gKeyDir = normalize(vec3(-0.42, 0.62, 0.66));
    gKeyAtt = 1.0;
  }
}
vec3 keyCol() {
  return (uDark > 0.5 ? vec3(2.15, 1.88, 1.52) : vec3(2.4, 2.38, 2.32)) * gKeyAtt;
}
vec3 fillDir() {
  return uDark > 0.5 ? normalize(vec3(-0.6, 0.25, 0.76)) : normalize(vec3(0.75, 0.25, 0.6));
}
vec3 fillCol() {
  return uDark > 0.5 ? vec3(0.045, 0.05, 0.065) : vec3(0.47, 0.48, 0.5);
}
/** Light arriving from direction d (the room in a reflection); rough blurs it. */
vec3 envRad(vec3 d, float rough) {
  vec3 ceilC = uDark > 0.5 ? vec3(0.05, 0.048, 0.05) : vec3(0.95, 0.95, 0.96);
  vec3 wall = uDark > 0.5 ? vec3(0.03, 0.028, 0.027) : vec3(0.52, 0.51, 0.5);
  vec3 flr = uDark > 0.5 ? vec3(0.02, 0.018, 0.016) : vec3(0.22, 0.21, 0.2);
  float sky = smoothstep(0.2 - 0.3 * rough, 0.85 + 0.1 * rough, d.y);
  float gnd = smoothstep(0.05 + 0.2 * rough, -0.15 - 0.3 * rough, d.y);
  // the room's furniture breaks up the walls in a sharp reflection (chrome shows it), and the ceiling's light fixture
  float az = atan(d.x, d.z);
  float band = 0.6 + 0.4 * smoothstep(-0.25, 0.25, sin(az * 3.0 + 0.7)) * smoothstep(-0.3, 0.1, sin(az * 7.0 - 1.1) + 0.6);
  wall *= mix(1.0, band, (1.0 - rough) * smoothstep(0.5, -0.1, d.y));
  vec3 c = mix(mix(wall, ceilC, sky), flr, gnd);
  if (uDark < 0.5) c += vec3(1.5, 1.48, 1.44) * smoothstep(0.84, 0.9, d.y) * smoothstep(0.38, 0.26, abs(d.x)) * (1.0 - rough);
  float w = 0.012 + 0.35 * rough * rough;
  c += keyCol() * smoothstep(0.982 - w * 1.2, 0.986, dot(d, gKeyDir)) * (1.0 / (1.0 + 40.0 * rough * rough)) * 6.0;
  c += fillCol() * smoothstep(0.7 - 0.3 * rough, 0.95, dot(d, fillDir())) * 1.5;
  return c;
}
vec3 irradiance(vec3 n, float ao, float sh) {
  vec3 ceilC = uDark > 0.5 ? vec3(0.04, 0.04, 0.05) : vec3(0.74, 0.74, 0.76);
  vec3 grnd = uDark > 0.5 ? vec3(0.02, 0.018, 0.016) : vec3(0.32, 0.31, 0.3);
  float up = 0.5 + 0.5 * n.y;
  vec3 e = (ceilC * up + grnd * (1.0 - up)) * ao;
  e += keyCol() * max((dot(n, gKeyDir) + 0.06) / 1.06, 0.0) * sh;
  e += fillCol() * max(dot(n, fillDir()), 0.0) * (0.5 + 0.5 * ao);
  return e;
}
/** GGX highlight from the key light. */
vec3 keySpec(vec3 n, vec3 v, float rough, vec3 F0) {
  vec3 l = gKeyDir;
  vec3 hv = normalize(l + v);
  float nl = max(dot(n, l), 0.0);
  float nv = max(dot(n, v), 1e-3);
  float nh = max(dot(n, hv), 0.0);
  float a = max(rough * rough, 0.02) + 0.03;
  float a2 = a * a;
  float dd = nh * nh * (a2 - 1.0) + 1.0;
  float Dn = a2 / (3.14159 * dd * dd);
  float kk = a * 0.5;
  float G = (nl / (nl * (1.0 - kk) + kk)) * (nv / (nv * (1.0 - kk) + kk));
  vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - dot(hv, v), 0.0, 1.0), 5.0);
  return F * (Dn * G / (4.0 * nv + 1e-3)) * nl;
}
vec3 tonemap(vec3 x) {
  x *= uDark > 0.5 ? 1.25 : 1.22;
  vec3 c = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}

// ---- the cabinet --------------------------------------------------------------------------------------
const float HW = ${f(CAB.hw)};
const float SHW = ${f(CAB.sideHw)};
const float TAPERY = ${f(CAB.taperY)};
const float TAPER = ${f(CAB.taper)};
const float YB = ${f(CAB.bottom)};
const float YT = ${f(CAB.top)};
const float YW = ${f(CAB.waist)};
const float ZB = ${f(CAB.back)};
const float SHIFT = ${f(shift)};
const vec2 DXY = vec2(${f(D.x)}, ${f(D.y)});
const float WELLR = ${f(WL.wellR)};
const float GASKR = ${f(WL.gasketR)};
const float WELLZ = ${f(WL.wellZ)};
const float LIPR = ${f(WL.lipR)};
// the drum's axis: the door's middle, or on the dryer a little above it, as its opening is (model.ts WELL)
const vec2 DRUM_C = vec2(${f(D.x)}, ${f(D.y + WL.up)});
const float DRUMR = ${f(WL.r)};
const float DFZ = ${f(WL.frontZ)};
const float DBZ = ${f(WL.backZ)};
const float RIMZ = ${f(rimZ)};
const float CTAN = ${f(C.tan)};
const float CCOS = ${f(Math.cos(Math.atan(C.tan)))};
const float CSIN = ${f(Math.sin(Math.atan(C.tan)))};

/** How much narrower the cabinet is at height y than its full width (model.ts halfWidth), a side. */
float taperAt(float y) {
  return TAPER * clamp((TAPERY - y) / TAPERY, 0.0, 1.0);
}
/** How far forward the front panel is (model.ts frontZ). */
float frontZ(vec2 xy) {
  float t = (xy.y - ${f(CAB.front.yc)}) / ${f(CAB.front.ys)};
  float ends = 1.0 - smoothstep(0.0, 250.0, xy.y) + smoothstep(700.0, YW, xy.y);
  float u = xy.x / 330.0;
  return ${f(CAB.front.z)} - ${f(CAB.front.ky)} * t * t - (${f(CAB.front.sideMid)} + ${f(CAB.front.sideEnds)} * ends) * u * u + SHIFT;
}
/** How far forward the console's face is (model.ts consoleZ). */
float consoleZ(vec2 xy) {
  float u = xy.x / HW;
  return ${f(C.z0)} - (xy.y - YW) * CTAN - ${f(C.sag)} * u * u + SHIFT;
}
/** A point in the console's frame: x across, y up its face, z out of it (0 on the face). */
vec3 consoleLocal(vec3 p, vec2 at) {
  vec3 o = vec3(at, consoleZ(at));
  vec3 d = p - o;
  return vec3(d.x, d.y * CCOS - d.z * CSIN, d.y * CSIN + d.z * CCOS);
}

/** The door well's funnel: its radius at depth z (from the gasket out to the rim and on). */
float wellRadius(float z) {
  return GASKR + (WELLR - GASKR) * (z - WELLZ) / (RIMZ - WELLZ);
}
${
  W
    ? ''
    : `// The dryer's opening (model.ts DRYER_OPENING): the white well's edge, two circles crossed, the lower one
// (its foot) where the lint filter sits; the gray lip inside it; the opening cut off flat over the filter.
const vec2 WELL_C = vec2(0.0, ${f(DO.well.cy)});
const float WELL_E = ${f(DO.well.r)};
const vec2 FOOT_C = vec2(0.0, ${f(DO.well.foot + DO.well.footR)});
const float FOOT_R = ${f(DO.well.footR)};
const float LIP_W = ${f(DO.lip)};
/** How far q (from the door's middle) is outside the white well's edge. */
float wellEdge(vec2 q) {
  return smax(length(q - WELL_C) - WELL_E, length(q - FOOT_C) - FOOT_R, ${f(DO.well.round)});
}
/** How far q is outside the opening. */
float openEdge(vec2 q) {
  return smax(wellEdge(q) + LIP_W, ${f(DO.flat)} - q.y, 12.0);
}
`
}
/** The cabinet and everything fixed to it; .y the material. */
vec2 mapBody(vec3 p) {
  // the box behind the front: sides, lid and back
  float tp = taperAt(p.y);
  float box = sdBox(p - vec3(0.0, (YB + YT) * 0.5, (ZB + 8.0) * 0.5), vec3(SHW - 6.0 - tp, (YT - YB) * 0.5 - 6.0, (8.0 - ZB) * 0.5 - 6.0)) - 6.0;
  // the front panel, out to its bulge, its vertical edges rounded
  float dx = abs(p.x) - HW + tp;
  float fp = rinter(dx, (p.z - frontZ(p.xy)) * 0.97, ${f(CAB.front.edgeR)});
  fp = rinter(fp, YB - p.y, 8.0);
  fp = max(fp, p.y - YW - 1.0);
  fp = max(fp, -30.0 - p.z);
  // the console: its leaning face, the top edge rolled over into the lid
  float cz = (p.z - consoleZ(p.xy)) * CCOS;
  float co = rinter(dx, cz, ${f(C.sideR)});
  co = rinter(co, p.y - YT, ${f(C.topR)});
  co = max(co, YW - 1.0 - p.y);
  co = max(co, ${f(C.lidZ)} - 5.0 - p.z);
  float d = min(box, min(fp, co));
  // the groove where they meet
  vec2 g = vec2(p.y - YW, p.z - frontZ(vec2(p.x, YW)));
  d = max(d, 1.6 - length(g));
  // the seam between the console's left section and the rest
  if (p.y > YW + 6.0) d = max(d, 0.9 - length(vec2(p.x - ${f(C.seamX)}, p.z - consoleZ(p.xy))));
  vec2 res = vec2(d, p.y > YW ? M_CONSOLE : M_PAINT);

  // the door well: a funnel into the front, its rim rounded, and the opening through to the drum
  vec2 dq = p.xy - DXY;
  float rho = length(dq);
${
  W
    ? `  float wr = rho - wellRadius(p.z);
  float hollow = max(wr * 0.85, WELLZ - p.z);
  float hole = rho - LIPR;`
    : `  // the dryer's narrows from its round rim to the white well's edge, which isn't round: the gray lip and the
  // lint filter's grille lie flat inside it, and the opening is cut through them
  // (from the edge on the floor to the round funnel at the rim, and past the rim the funnel as it was)
  float wr = rho - wellRadius(p.z) + (1.0 - clamp((p.z - WELLZ) / (RIMZ - WELLZ), 0.0, 1.0)) * (wellEdge(dq) - rho + GASKR);
  float hollow = max(wr * 0.62, WELLZ - p.z);
  float hole = openEdge(dq);`
}
  res.x = smax(res.x, -hollow, 7.0);
  res.x = max(res.x, -max(hole, p.z - WELLZ - 2.0));
  if (res.x < 0.5 && wr < 6.0 && p.y < YW) res.y = M_WELL;
${W ? '' : `  if (res.y == M_WELL && p.z < WELLZ + 1.0 && wellEdge(dq) < 0.5) res.y = M_LIP;
`}  if (hole < 3.0 && p.z < WELLZ + 3.0) res.y = M_THROAT;
${
  W
    ? `  // the blue gasket: a fat ring round the opening, its boot running back to the drum
  res = opU(res, vec2(length(vec2(rho - ${f(WL.gasketR - WL.gasketW / 2)}, p.z - WELLZ - 2.0)) - ${f(WL.gasketW / 2)}, M_GASKET));
  // the latch panel right of the opening, raised off the well
  vec2 lq = p.xy - vec2(${f((WP.latch.x0 + WP.latch.x1) / 2)}, ${f((WP.latch.y0 + WP.latch.y1) / 2)});
  float latch = max(sdRect(lq, vec2(${f((WP.latch.x1 - WP.latch.x0) / 2)}, ${f((WP.latch.y1 - WP.latch.y0) / 2)}), ${f(WP.latch.r)}), p.z - 22.0);
  latch = max(latch, WELLZ - p.z);
  res = opU(res, vec2(latch - 1.5, M_PANEL));
  // the UltraFresh vent's slot over the opening: a dark curved recess in the well
  float va = abs(atan(dq.x, dq.y));
  float vent = max(abs(rho - ${f((WP.vent.r0 + WP.vent.r1) / 2)}) - ${f((WP.vent.r1 - WP.vent.r0) / 2)}, (va - ${f((WP.vent.arc * Math.PI) / 180)}) * rho);
  float wz = WELLZ + (rho - GASKR) / (WELLR - GASKR) * (RIMZ - WELLZ);
  res.x = max(res.x, -max(vent, wz - 10.0 - p.z));
  if (vent < 1.5 && res.x < 1.0 && p.y < YW && p.z < wz + 2.0) res.y = M_SLOT;
  // the warranty badge, and the access door's outline down at the bottom right
  vec2 bq = p.xy - vec2(${f((WP.badge.x0 + WP.badge.x1) / 2)}, ${f((WP.badge.y0 + WP.badge.y1) / 2)});
  float badge = max(sdRect(bq, vec2(${f((WP.badge.x1 - WP.badge.x0) / 2)}, ${f((WP.badge.y1 - WP.badge.y0) / 2)}), 4.0), p.z - frontZ(p.xy) - 1.2);
  res = opU(res, vec2(max(badge, frontZ(p.xy) - 3.0 - p.z), M_BADGE));
  vec2 aq = p.xy - vec2(${f((WP.access.x0 + WP.access.x1) / 2)}, ${f((WP.access.y0 + WP.access.y1) / 2)});
  float acc = abs(sdRect(aq, vec2(${f((WP.access.x1 - WP.access.x0) / 2)}, ${f((WP.access.y1 - WP.access.y0) / 2)}), 6.0));
  res.x = max(res.x, 0.8 - length(vec2(acc, p.z - frontZ(p.xy))));`
    : `  // the gray felt seal round the opening, and the label on the lint filter's grille
  res = opU(res, vec2(length(vec2(hole + 0.5, p.z - WELLZ - 1.0)) - 2.0, M_GASKET));
  res = opU(res, vec2(max(sdRect(dq - vec2(0.0, ${f(DO.label.y)}), vec2(${f(DO.label.w / 2)}, ${f(DO.label.h / 2)}), 3.0), p.z - WELLZ - 1.2), M_LIP));
  // the strike panel left of the opening, raised off the well
  vec2 sq = p.xy - vec2(${f((WP.strike.x0 + WP.strike.x1) / 2)}, ${f((WP.strike.y0 + WP.strike.y1) / 2)});
  float strike = max(sdRect(sq, vec2(${f((WP.strike.x1 - WP.strike.x0) / 2)}, ${f((WP.strike.y1 - WP.strike.y0) / 2)}), ${f(WP.strike.r)}), p.z - ${f(rimZ - 10)});
  strike = max(strike, WELLZ - p.z);
  res = opU(res, vec2(strike - 1.5, M_PANEL));
  // the door switch at the top of the well
  vec2 sw = p.xy - DXY - vec2(0.0, ${f(WL.wellR - 22)});
  float plunger = max(sdRect(sw, vec2(${f(WP.plunger.w / 2)}, ${f(WP.plunger.h / 2)}), 4.0), p.z - ${f(rimZ - 30)});
  plunger = max(plunger, WELLZ - p.z);
  res = opU(res, vec2(plunger, M_PANEL));`
}
  // the feet
  vec3 fq = vec3(abs(p.x) - ${f(CAB.hw - 70)}, p.y - 4.0, p.z + 40.0 - SHIFT);
  res = opU(res, vec2(length(max(abs(fq) - vec3(16.0, 3.8, 16.0), 0.0)) - 2.0, M_DARK));
  return res;
}

/** The console's fittings: the knob, the display, the pads, the logo${W ? ', the drawer' : ''}; .y the material. */
vec2 mapConsole(vec3 p) {
  vec2 res = vec2(1e5, 0.0);
  // the knob: its black skirt rising round it, the chrome knob standing off the face
  vec3 k = consoleLocal(p, vec2(${f(K.x)}, ${f(K.y)}));
  float kr = length(k.xy);
  float skirtTop = mix(4.5, 0.6, clamp((kr - ${f(K.r)}) / ${f(K.skirtR - K.r)}, 0.0, 1.0));
  res = opU(res, vec2(max(kr - ${f(K.skirtR)}, (k.z - skirtTop) * 0.9), M_SKIRT));
  float body = sdRect(vec2(kr - ${f(K.r / 2)}, k.z - ${f(K.h / 2)}), vec2(${f(K.r / 2)}, ${f(K.h / 2)}), 3.0);
  // its face dished a little inside the chrome lip
  float dish = length(vec2(kr, k.z - ${f(K.h + 160)})) - 162.2;
  body = max(body, -max(dish, kr - ${f(K.faceR)}));
  res = opU(res, vec2(body, kr < ${f(K.faceR)} && k.z > ${f(K.h - 6)} ? M_KNOB : M_CHROME));
  // the display: black glass in a silver bezel, flush with the face and following its curve (19 cm
  // across, the face falls away 10 mm from its left end to its right)
  vec3 dsp = consoleLocal(p, vec2(${f(DP.x)}, ${f(DP.y)}));
  float fz = (p.z - consoleZ(p.xy)) * CCOS;
  float bez = max(sdRect(dsp.xy, vec2(${f(DP.w / 2 + 2.8)}, ${f(DP.h / 2 + 2.8)}), ${f(DP.r + 2.8)}), abs(fz - 0.4) - 1.0);
  res = opU(res, vec2(bez, M_PANEL));
  float dd = max(sdRect(dsp.xy, vec2(${f(DP.w / 2)}, ${f(DP.h / 2)}), ${f(DP.r)}), abs(fz - 0.6) - 1.0);
  res = opU(res, vec2(dd, M_BLACK));
  // the pads: a chrome-rimmed black pill
  vec3 pl = consoleLocal(p, vec2(${f(P.x)}, ${f(P.y)}));
  float rim = max(sdRect(pl.xy, vec2(${f(P.w / 2)}, ${f(P.h / 2)}), ${f(P.w / 2)}), abs(pl.z - 1.0) - 2.6);
  float face = sdRect(pl.xy, vec2(${f(P.innerW / 2)}, ${f(P.innerH / 2)}), ${f(P.innerW / 2 - 2)});
  rim = max(rim, -max(face, 2.4 - pl.z));
  res = opU(res, vec2(rim, M_CHROME));
  res = opU(res, vec2(max(face, abs(pl.z - 1.0) - 1.6), M_BLACK));
  // the GE monogram's medallion: gray, domed a little, in a chrome ring
  vec3 lg = consoleLocal(p, vec2(${f(LG.x)}, ${f(LG.y)}));
  float lr = length(lg.xy);
  res = opU(res, vec2(length(vec2(lr - ${f(LG.r - 1.6)}, fz - 0.4)) - 1.8, M_CHROME));
  res = opU(res, vec2(max(lr - ${f(LG.r - 2.8)}, fz - 1.4 + lr * lr * ${f(1.0 / ((LG.r - 2.8) * (LG.r - 2.8)))}), M_LOGO));
  return res;
}

${W ? `const vec2 DRAWER_HB = vec2(${f((DR.x1 - DR.x0) / 2)}, ${f((DR.y1 - DR.y0) / 2 / Math.cos(Math.atan(C.tan)))});
/** The drawer's front as seen on the console's face: negative inside its outline. */
float drawerFront(vec3 p) {
  return sdRect(consoleLocal(p, vec2(${f((DR.x0 + DR.x1) / 2)}, ${f((DR.y0 + DR.y1) / 2)})).xy, DRAWER_HB, 9.0);
}
/** The drawer's outline and the finger pull along its top, cut into the console (its face's own curve followed). */
float drawerCut(vec3 p) {
  vec3 dw = consoleLocal(p, vec2(${f((DR.x0 + DR.x1) / 2)}, ${f((DR.y0 + DR.y1) / 2)}));
  float fz = (p.z - consoleZ(p.xy)) * CCOS;
  vec2 hb = DRAWER_HB;
  float outline = 1.1 - length(vec2(abs(sdRect(dw.xy, hb, 9.0)), fz));
  // the pull: a long scoop under the top edge, deepest in the middle
  float sc = length(vec2(dw.y - hb.y + 7.0, fz - 7.5)) - 10.0;
  sc = max(sc, sdRect(dw.xy, hb - vec2(6.0, 1.2), 8.0));
  return max(outline, -sc);
}` : ''}

vec2 mapFixed(vec3 p) {
  vec2 res = mapBody(p);
  if (p.y > YW - 10.0) {
${W ? '    res.x = max(res.x, drawerCut(p));\n    if (res.y == M_CONSOLE && drawerFront(p) < 0.0) res.y = M_DRAWER;\n' : ''}    res = opU(res, mapConsole(p));
  }
  return res;
}

// ---- the door -------------------------------------------------------------------------------------------
const float RIM_R = ${f(D.rimR)};
const float RING_R = ${f(D.ringR)};
const float RING_W = ${f(D.ringW)};
const float RING_Z = ${f(D.ringZ)};
const float RING_BZ = ${f(D.ringBackZ)};
const float DOME_R = ${f(D.domeR)};
const float DOME_RIMZ = ${f(D.domeRimZ)};
const float DOME_Z = ${f(D.domeZ)};
/** The dome's sphere: its radius, from its sag. */
const float DOME_S = ${f((D.domeR * D.domeR + (D.domeZ - D.domeRimZ) ** 2) / (2 * (D.domeZ - D.domeRimZ)))};
const float BOWL_MZ = ${f(D.bowlMouthZ)};
const vec2 BOWL_E = vec2(${f(D.bowlR)}, ${f(D.bowlRy)});
const float BOWL_Y = ${f(D.bowlY)};
const float BOWL_Z = ${f(D.bowlZ)};
const float BOWL_T = ${f(D.bowlTilt)};
const float SHELL_Z = ${f(D.shellZ)};
const float PLUG_R = ${f(D.plugR)};
const float STEP_R = ${f(D.stepR)};
const float STEP_Z = ${f(D.stepZ)};
// the opening through the liner, round the bowl (the CAD): on the washer behind the vent ring; on the dryer set a
// little high, round its cup
const float LINER_R = ${f(D.linerR)};
const float LINER_Y = ${f(D.linerY)};
// the dryer's glass lip, where the cup's flare meets the dark face (the CAD)
const float LIP_R = ${f(D.lipR)};
const float LIP_Y = ${f(D.lipY)};
const float LIP_Z = ${f(D.lipZ)};
// the cover's glass lies in front of this, the bowl's behind
const float GLASS_Z = ${W ? 'BOWL_MZ' : 'LIP_Z'} + 4.0;
const float VENT_R = ${f(D.ventR)};
const float VENT_O = ${f(D.ventOuter)};
const vec2 HINGE = vec2(${f(D.hingeX)}, ${f(D.hingeZ)});
const float SIDE = ${f(D.side)};

/** A world point in the closed door's frame (the door swung back shut), relative to its middle. */
vec3 doorLocal(vec3 p) {
  vec2 h = p.xz - HINGE;
  h = rot(-SIDE * uDoor) * h;
  vec3 q = vec3(h.x + HINGE.x, p.y, h.y + HINGE.y);
  return vec3(q.xy - DXY, q.z);
}
/** The same for a direction. */
vec3 doorDir(vec3 d) {
  vec2 h = rot(-SIDE * uDoor) * d.xz;
  return vec3(h.x, d.y, h.y);
}

float domeZ(float rho) {
  return DOME_Z - DOME_S + sqrt(max(DOME_S * DOME_S - rho * rho, 0.0));
}

/** The door's opaque parts, in its frame; .y the material. */
vec2 mapDoorSolid(vec3 q) {
  float rho = length(q.xy);
  // the chrome ring: a rounded band round the edge (the washer's edge; the dryer's inside its dark rim)
  vec2 res = vec2(sdRect(vec2(rho - RING_R + RING_W * 0.5, q.z - (RING_Z + RING_BZ) * 0.5), vec2(RING_W * 0.5, (RING_Z - RING_BZ) * 0.5), ${f(Math.min(D.ringW * 0.5, 6) - 0.05)}), M_CHROME);
  // the liner behind, dark gray, from round the bowl out under the ring: its middle stands furthest back, then it
  // steps twice to the ring's back at the edge (the CAD)
  float lt = RING_BZ + 6.0;
  float lb = RING_BZ ${W ? '- 0.5' : '+ 0.5'};
  float lr = ${W ? 'RIM_R - 1.0' : 'RING_R'};
${
  W
    ? `  float liner = sdRect(vec2(rho - (LINER_R + lr) * 0.5, q.z - (lb + lt) * 0.5), vec2((lr - LINER_R) * 0.5, (lt - lb) * 0.5), 3.0);
  liner = min(liner, sdRect(vec2(rho - (LINER_R + STEP_R) * 0.5, q.z - (STEP_Z + lt) * 0.5), vec2((STEP_R - LINER_R) * 0.5, (lt - STEP_Z) * 0.5), 3.0));
  float plug = sdRect(vec2(rho - (LINER_R + PLUG_R) * 0.5, q.z - (SHELL_Z + lt) * 0.5), vec2((PLUG_R - LINER_R) * 0.5, (lt - SHELL_Z) * 0.5), 3.0);
  // the washer's middle filled up under the vent ring, so that nothing shows between them from behind
  plug = min(plug, max(sdRect(vec2(rho - (LINER_R + PLUG_R) * 0.5, q.z - 80.0), vec2((PLUG_R - LINER_R) * 0.5, 30.0), 3.0), q.z - domeZ(rho) + 10.5));
`
    : `  float open = LINER_R - length(q.xy - vec2(0.0, LINER_Y));
  float liner = max(sdRect(vec2(rho - lr * 0.5, q.z - (lb + lt) * 0.5), vec2(lr * 0.5 + 1.0, (lt - lb) * 0.5), 3.0), open);
  liner = min(liner, max(sdRect(vec2(rho - STEP_R * 0.5, q.z - (STEP_Z + lt) * 0.5), vec2(STEP_R * 0.5 + 1.0, (lt - STEP_Z) * 0.5), 3.0), open));
  float plug = max(sdRect(vec2(rho - PLUG_R * 0.5, q.z - (SHELL_Z + lt) * 0.5), vec2(PLUG_R * 0.5 + 1.0, (lt - SHELL_Z) * 0.5), 3.0), open);
`
}
${
  W
    ? `  // the latch, on the free edge (GE's picture of the door open): a notch in the liner's middle, and on the notch's
  // wall facing the edge a steel plate, two screws in it, from which the hook stands back, its tip chamfered
  plug = max(plug, -sdRect(q.xy - vec2(305.0, -13.0), vec2(26.0, 39.0), 4.0));
  res = opU(res, vec2(min(liner, plug), M_DARK));
  float plate = sdBox(q - vec3(280.0, -14.5, 57.5), vec3(1.0, 24.7, 4.7)) - 0.8;
  float hook = sdBox(q - vec3(281.0, -14.0, 40.0), vec3(1.6, 6.0, 12.0)) - 0.4;
  hook = max(hook, (10.0 - (q.z - 28.0) - (q.y + 20.0)) * 0.7071);
  float screws = length(vec3(q.x - 281.0, abs(q.y + 14.5) - 15.5, q.z - 57.5)) - 2.6;
  res = opU(res, vec2(min(min(plate, hook), screws), M_STEEL));
  // under the cover: a black band (its rim a chrome bead), and inside it the vent ring
  float vz = domeZ(rho) - 7.0;
  res = opU(res, vec2(sdRect(vec2(rho - (VENT_O + DOME_R) * 0.5, q.z - vz - 1.0), vec2((DOME_R - VENT_O) * 0.5, 3.0), 1.5), M_BLACK));
  res = opU(res, vec2(sdRect(vec2(rho - (VENT_R + VENT_O) * 0.5, q.z - vz), vec2((VENT_O - VENT_R) * 0.5, 3.0), 1.5), M_VENT));
  // the hinge: an arm off the left of the ring
  res = opU(res, vec2(sdBox(q - vec3(-298.0, 0.0, 34.0), vec3(12.0, 80.0, 16.0)) - 3.0, M_DARK));`
    : `  res = opU(res, vec2(min(liner, plug), M_DARK));
  // the catch, on the free edge (GE's picture of the door open): two tabs standing back off the liner's step, and
  // between them a small steel catch
  res = opU(res, vec2(sdBox(vec3(q.x + 303.0, abs(q.y + 14.5) - 45.5, q.z - 26.0), vec3(6.0, 13.0, 7.0)) - 1.0, M_DARK));
  res = opU(res, vec2(sdBox(q - vec3(-301.0, -12.0, 27.0), vec3(3.5, 5.5, 5.5)) - 0.6, M_STEEL));
  // the dark rim round the chrome ring, the door's edge
  res = opU(res, vec2(sdRect(vec2(rho - (RING_R + RIM_R) * 0.5, q.z - (RING_Z - 5.0 + RING_BZ) * 0.5), vec2((RIM_R - RING_R) * 0.5, (RING_Z - 5.0 - RING_BZ) * 0.5), 5.0), M_RIM));
  // the dark face inside the ring, under the cover, from the glass's lip out (the CAD; flush, as GE's picture of
  // the door shut shows it)
  float face = sdRect(vec2(rho - DOME_R * 0.5, q.z - (LIP_Z + DOME_RIMZ) * 0.5), vec2(DOME_R * 0.5 + 1.0, (DOME_RIMZ - LIP_Z) * 0.5), 2.0);
  res = opU(res, vec2(max(face, LIP_R - length(q.xy - vec2(0.0, LIP_Y))), M_DARK));
  // the hinge: an arm off the right of the ring
  res = opU(res, vec2(sdBox(q - vec3(290.0, 0.0, 30.0), vec3(10.0, 80.0, 14.0)) - 3.0, M_DARK));`
}
  return res;
}

/** The door's glass, in its frame: the domed cover and the bowl, each a thin shell. */
float mapDoorGlass(vec3 q) {
  float rho = length(q.xy);
  float dome = max(abs(length(q - vec3(0.0, 0.0, DOME_Z - DOME_S)) - DOME_S + 1.5) - 1.5, rho - DOME_R);
  // the bowl: a tube (across its wall, er; elliptical, a scaled circle), its end a plane tilted deeper at the
  // bottom, the corner between them rounded
  vec2 ep = vec2(q.x, q.y - BOWL_Y);
  float er = (length(ep / BOWL_E) - 1.0) * min(BOWL_E.x, BOWL_E.y);
  vec2 w = vec2(er, BOWL_Z + BOWL_T * ep.y / BOWL_E.y - q.z) + 22.0;
  float bowl = min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - 22.0;
  bowl = max(abs(bowl) - 2.5, q.z - BOWL_MZ${W ? ' - 2.5' : ''});
${
  W
    ? ''
    : `  // the dryer's cup flares from its mouth forward to the lip, under the dark face (the CAD): in each half plane
  // about the mouth's middle, straight from the mouth's edge to the lip's
  float mr = length(ep);
  vec2 u = ep / max(mr, 1e-3);
  vec2 lc = vec2(0.0, LIP_Y - BOWL_Y);
  float ul = dot(u, lc);
  float r0 = 1.0 / length(u / BOWL_E);
  float r1 = ul + sqrt(ul * ul - dot(lc, lc) + (LIP_R + 3.0) * (LIP_R + 3.0));
  vec2 pa = vec2(mr - r0, q.z - BOWL_MZ);
  vec2 ba = vec2(r1 - r0, LIP_Z - BOWL_MZ);
  bowl = min(bowl, (length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0)) - 2.5) * 0.9);
`
}  return min(dome, bowl);
}

// ---- marching -------------------------------------------------------------------------------------------
vec3 calcNormalFixed(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * mapFixed(p + k.xyy * e).x + k.yyx * mapFixed(p + k.yyx * e).x + k.yxy * mapFixed(p + k.yxy * e).x + k.xxx * mapFixed(p + k.xxx * e).x);
}

/** Ray march the fixed parts; returns (t, material), material 0 for a miss. */
vec2 marchFixed(vec3 ro, vec3 rd, float pix) {
  vec3 bmin = vec3(-HW - 4.0, 0.0, ZB - 4.0);
  vec3 bmax = vec3(HW + 4.0, YT + 4.0, 150.0);
  vec3 inv = 1.0 / rd;
  vec3 t0 = (bmin - ro) * inv;
  vec3 t1 = (bmax - ro) * inv;
  vec3 tlo = min(t0, t1);
  vec3 thi = max(t0, t1);
  float tin = max(max(tlo.x, tlo.y), tlo.z);
  float tout = min(min(thi.x, thi.y), thi.z);
  if (tout < max(tin, 0.0)) return vec2(-1.0, 0.0);
  float t = max(0.0, tin);
  vec2 h = vec2(1e5, 0.0);
  for (int i = 0; i < 220; i++) {
    vec3 p = ro + rd * t;
    // gone into the drum: its own layer draws what's there
    if (p.z < DFZ - 2.0 && ${W ? 'length(p.xy - DXY) - LIPR' : 'openEdge(p.xy - DXY)'} < -1.0) return vec2(-1.0, 0.0);
    h = mapFixed(p);
    float eps = max(0.02, pix * t);
    if (abs(h.x) < eps) return vec2(t, h.y);
    t += h.x > 0.0 ? max(h.x * 0.85, eps * 0.5) : h.x * 0.9;
    if (t > tout + 1.0) return vec2(-1.0, 0.0);
  }
  return h.x < 2.0 && h.x > -0.5 ? vec2(t, h.y) : vec2(-1.0, 0.0);
}

/** For shadows and occlusion: the cabinet as a box with the door's disc. */
float mapShadow(vec3 p) {
  // the cabinet as two boxes, each inside the surface it stands for: the front panel's and the console's
  float lower = sdBox(p - vec3(0.0, (YB + YW) * 0.5, (ZB + 60.0 + SHIFT) * 0.5), vec3(HW - 18.0, (YW - YB) * 0.5 - 12.0, (60.0 + SHIFT - ZB) * 0.5 - 10.0)) - 10.0;
  float upper = sdBox(p - vec3(0.0, (YW + YT) * 0.5, (ZB + 18.0 + SHIFT) * 0.5), vec3(HW - 18.0, (YT - YW) * 0.5 - 10.0, (18.0 + SHIFT - ZB) * 0.5 - 10.0)) - 10.0;
  float cab = min(lower, upper);
  vec3 q = doorLocal(p);
  float door = sdRect(vec2(length(q.xy) - RIM_R * 0.5, q.z - (DOME_Z + SHELL_Z) * 0.5), vec2(RIM_R * 0.5, (DOME_Z - SHELL_Z) * 0.5), 12.0);
  return min(cab, door);
}

float softShadow(vec3 ro, vec3 rd, float k) {
  float res = 1.0;
  float t = 1.0;
  for (int i = 0; i < 64; i++) {
    float h = mapShadow(ro + rd * t);
    res = min(res, k * h / t);
    if (res < 0.002) return 0.0;
    t += clamp(h, 2.0, 120.0);
    if (t > 3000.0) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 2.0 + 9.0 * float(i);
    float d = mapFixed(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.7;
  }
  return clamp(1.0 - 0.022 * occ, 0.0, 1.0);
}

/** Light on a surface point: diffuse, the key's highlight and the room's reflection (both scaled by gloss). */
vec3 lit(vec3 p, vec3 n, vec3 rd, vec3 alb, float rough, float metal, float ao, float sh, float gloss) {
  vec3 F0 = mix(vec3(0.04), alb, metal);
  vec3 col = (1.0 - metal) * alb / 3.14159 * irradiance(n, ao, sh);
  col += keySpec(n, -rd, rough, F0) * keyCol() * sh * gloss;
  float nv = max(dot(n, -rd), 1e-3);
  vec3 Fr = F0 + (1.0 - F0) * pow(1.0 - nv, 5.0) * (1.0 - rough);
  col += Fr * envRad(reflect(rd, n), rough) * mix(0.55, 1.0, ao) * (metal > 0.5 ? 1.0 : 0.6) * gloss;
  return col;
}

/** The console's and the door well's colours against the panel's (the white machine's: 0.88 and 0.84 to the panel's 0.86). */
const vec3 CONSOLE_TINT = vec3(0.88, 0.885, 0.89) / vec3(0.86, 0.865, 0.87);
const vec3 WELL_TINT = vec3(0.84, 0.845, 0.85) / vec3(0.86, 0.865, 0.87);

/**
 * How much of the room's light gets in behind the door (into the drum, onto the well): with the door shut only
 * what comes through its glass, ${W ? 'about a third' : 'about a quarter'}; open, all of it. GE's pictures of the doors shut show the drum
 * darker still; this much keeps the load in view.
 */
float behindDoor() {
  return mix(${W ? '0.379' : '0.277'}, 1.0, smoothstep(0.0, 0.5, uDoor));
}

vec3 shadeFixed(vec3 p, vec3 n, vec3 rd, float m) {
  setKey(p);
  float ao = calcAO(p, n);
  float sh = gKeyAtt > 0.001 ? softShadow(p + n * 1.0, gKeyDir, uDark > 0.5 ? 10.0 : 7.0) : 0.0;
  // the paint (the finish): the front panel, the sides and the top
  vec3 alb = uPaint;
  float rough = 0.28;
  float metal = 0.0;
  if (m == M_CONSOLE || m == M_DRAWER) {
    // the console: on the white machine a shade whiter than the panel, and less glossy
    alb = uPaint * CONSOLE_TINT;
    rough = 0.34;
    // the washer's drawer: on the coloured machines a glossy smoked plastic, darker than the paint
    if (m == M_DRAWER && uDrawer.w > 0.5) {
      alb = uDrawer.rgb;
      rough = 0.2;
      metal = 0.0;
    }
  } else if (m == M_CHROME) {
    alb = vec3(0.9, 0.91, 0.93);
    rough = 0.1;
    metal = 1.0;
  } else if (m == M_BLACK) {
    alb = vec3(0.018, 0.019, 0.021);
    rough = 0.12;
  } else if (m == M_DARK) {
    alb = vec3(0.07, 0.072, 0.078);
    rough = 0.4;
  } else if (m == M_KNOB) {
    // dark brushed metal, turned in rings
    vec3 kl = consoleLocal(p, vec2(${f(K.x)}, ${f(K.y)}));
    float rr = length(kl.xy);
    float ka = atan(kl.y, kl.x);
    // brushed round and round: the sheen gathers in a cross, as on GE's knob
    alb = vec3(0.055, 0.056, 0.06) * (0.92 + 0.16 * vnoise(vec2(rr * 0.6, 0.5))) * (0.75 + 0.6 * pow(abs(sin(ka * 2.0 + 0.8)), 3.0));
    rough = 0.42;
    metal = 1.0;
  } else if (m == M_SKIRT) {
    alb = vec3(0.03, 0.031, 0.033);
    rough = 0.38;
  } else if (m == M_LOGO) {
    alb = vec3(0.3, 0.305, 0.31);
    rough = 0.25;
    metal = 0.8;
  } else if (m == M_GASKET) {
${W ? '    alb = vec3(0.16, 0.36, 0.66);\n    rough = 0.55;' : '    alb = vec3(0.16, 0.162, 0.165);\n    rough = 0.8;'}
  } else if (m == M_PANEL && p.y > YW) {
    // the display's bezel: satin silver
    alb = vec3(0.72, 0.725, 0.73);
    rough = 0.3;
    metal = 0.6;
  } else if (m == M_WELL || m == M_PANEL) {
    // the door well and the panels in it: the paint, a shade darker and rougher (on the white machine, white plastic)
    alb = uPaint * WELL_TINT;
    rough = 0.42;
  } else if (m == M_SLOT) {
    // the vent's slats
    vec2 dq = p.xy - DXY;
    float a = atan(dq.x, dq.y);
    float slat = smoothstep(0.35, 0.65, abs(fract(a * 52.0) - 0.5) * 2.0);
    alb = mix(vec3(0.02), vec3(0.09, 0.09, 0.095), slat);
    rough = 0.6;
${
  W
    ? ''
    : `  } else if (m == M_LIP) {
    // the gray lip round the opening, shadowed in the crease along the white well's edge; at the bottom, inside
    // the lip, the lint filter's grille, ribbed along it, with its label in the middle (GE's picture of the door open)
    vec2 lq = p.xy - DXY;
    float we = wellEdge(lq);
    alb = vec3(0.38, 0.384, 0.39) * mix(1.0, 0.6, smoothstep(-5.0, -1.0, we));
    rough = 0.55;
    if (we + LIP_W < 0.5) {
      float rib = abs(fract((length(lq - FOOT_C) - FOOT_R) / 2.8) - 0.5) * 2.0;
      alb = vec3(0.26, 0.262, 0.266) * mix(0.75, 1.1, smoothstep(0.3, 0.7, rib));
      if (p.z > WELLZ + 0.6) alb = vec3(0.3, 0.302, 0.306);
      rough = 0.6;
    }
`
}  } else if (m == M_THROAT) {
${W ? '    alb = vec3(0.12, 0.3, 0.58);\n    rough = 0.6;' : '    alb = vec3(0.33, 0.335, 0.34);\n    rough = 0.5;\n    metal = 0.6;'}
  } else if (m == M_BADGE) {
    alb = vec3(0.7, 0.71, 0.73);
    rough = 0.3;
    metal = 0.7;
  }
  // how much of the room the painted parts reflect (the finish's; everything else, all of it)
  float gloss = m == M_PAINT || m == M_CONSOLE || m == M_DRAWER || m == M_WELL || (m == M_PANEL && p.y < YW) ? uGloss : 1.0;
  // inside the opening the room's light gives out
  vec2 dq = p.xy - DXY;
  if (${W ? 'length(dq) - GASKR' : 'wellEdge(dq)'} < 20.0 && p.z < WELLZ + 20.0) ao *= 0.35 + 0.65 * smoothstep(DFZ, WELLZ + 10.0, p.z);
  // behind the shut door (the well, ${W ? 'the gasket' : 'the lip, the lint filter'}) only what light comes in through its glass: as dark as GE's
  // pictures show it, darker than the drum is drawn (behindDoor's, twice over)
  float bd = behindDoor();
  return lit(p, n, rd, alb, rough, metal, ao, sh, gloss) * mix(bd * bd, 1.0, smoothstep(RIM_R - 40.0, RIM_R - 5.0, length(dq)));
}

// ---- the drum and the clothes -------------------------------------------------------------------------
${
  W
    ? `// The lifters, a third of a turn apart along the wall, and on the back the three broad arms that carry
// them in to the hub, a dome in the middle (GE's picture of the door open, rectified onto the back). Between
// the arms the back curves up toward the wall in rounded pockets, a ring of holes in two rows round them.
const float LIFT_H = ${f(LIFTER.washer.h)};
const float LIFT_W = ${f(LIFTER.washer.w)};
const float ARM_H = 34.0;
const float HUB_R = 70.0;
const float HUB_H = 50.0;
// how much of the room's light, bounced round the drum, lights its inside evenly (the dull steel, a little)
const float DRUM_FILL = 0.06;`
    : `// The baffles, a third of a turn apart: hollow slate gray plastic, straight along the drum, a rounded
// trapezoid in section whose top waves gently side to side, the ends sloped (GE's pictures of the part). GE's
// stand 88 mm, about 100 mm wide at the wall and 36 at the top; these are drawn taller (LIFTER), about 115 mm
// wide at the wall and 38 at the top, so they show past the lip.
const float BAF_H = ${f(LIFTER.dryer.h)};
const float BAF_B = ${f(LIFTER.dryer.w)};
const float BAF_T = 19.0;
const float BAF_Z0 = ${f(WL.backZ + 15)};
const float BAF_Z1 = ${f(WL.frontZ - 60)};
// The back stands still while the drum turns (GE's picture of the door open, rectified onto it): a panel on
// the left stands a little proud, its rounded edge an arc; a dark rib runs down the panel's right side from
// the top, bending once in a broad curve, to a rounded end below the middle; the air inlet's perforated
// grille is up to the right, tilted 16 degrees; and a small ringed fitting sits right of the middle.
const vec2 ARC_C = vec2(3.3, 85.4);
const float ARC_R = 247.8;
${ribGlsl()}
const float RIB_H = 16.0;
const vec2 FIT_C = vec2(27.0, -10.5);
const vec2 GRILLE_C = vec2(134.75, 115.45);
const vec2 GRILLE_HB = vec2(86.25, 124.55);
// how much of the room's light, bounced round the drum, lights its inside evenly (the light gray, much)
const float DRUM_FILL = 0.3;`
}

/** Distance from p to the segment ab. */
float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0));
}
/** A trapezoid, half-widths r1 at its foot and r2 at its top, half-height he (signed distance). */
float sdTrapezoid(vec2 p, float r1, float r2, float he) {
  vec2 k1 = vec2(r2, he);
  vec2 k2 = vec2(r2 - r1, 2.0 * he);
  p.x = abs(p.x);
  vec2 ca = vec2(p.x - min(p.x, p.y < 0.0 ? r1 : r2), abs(p.y) - he);
  vec2 cb = p - k1 + k2 * clamp(dot(k1 - p, k2) / dot(k2, k2), 0.0, 1.0);
  float s = cb.x < 0.0 && ca.y < 0.0 ? -1.0 : 1.0;
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}
${
  W
    ? `
/** How much the back's arms stand out: all of it until the drum turns fast enough to smear them. */
float armK() {
  return 1.0 - smoothstep(0.15, 1.2, uMisc.w);
}

/** How far the back rises at radius r, curving up round its rim toward the wall. */
float backRise(float r) {
  float k = smoothstep(170.0, DRUMR, r);
  return 40.0 * k * k;
}

/** The drum's wall, back and lifters: q in its turning frame (x, y about the axis; z as the world's). */
vec2 mapDrumShell(vec3 q, vec3 d0) {
  float r = length(q.xy);
  // the wall, narrowing in a short cone to the lip at the front
  float k = 1.0 - smoothstep(DFZ - 55.0, DFZ, q.z);
  float wall = (mix(LIPR + 6.0, DRUMR, k) - r) * 0.6;
  // the nearest lifter's spoke: along it and across it
  float a2 = mod(atan(q.y, q.x) + 1.0472, 2.0944) - 1.0472;
  vec2 lp = r * vec2(cos(a2), sin(a2));
  // the back, curving up round its rim toward the wall
  float back = (q.z - DBZ - backRise(r)) * 0.75;
  // the arms: flat-topped ridges with steep sides, a little wider outward, blended into the back
  float ah = max(ARM_H * armK(), 2.0);
  float arm = sdTrapezoid(vec2(lp.y, q.z - DBZ - ah * 0.5 + 5.0), 46.0 + 0.03 * lp.x, 17.0 + 0.08 * lp.x, ah * 0.5 + 5.0) - 7.0;
  back = smin(back, arm, 16.0);
  // the hub
  back = smin(back, length(q - vec3(0.0, 0.0, DBZ - HUB_R + HUB_H)) - HUB_R, 16.0);
  vec2 res = wall < back ? vec2(wall, M_DRUM) : vec2(back, M_BACK);
  // the lifters along the wall
  vec2 lq = vec2(lp.x - DRUMR, lp.y);
  float l0 = length(lq / vec2(LIFT_H, LIFT_W));
  float l1 = length(lq / vec2(LIFT_H * LIFT_H, LIFT_W * LIFT_W));
  float lift = max(l0 * (l0 - 1.0) / max(l1, 1e-4), max(q.z - DFZ + 52.0, DBZ + 2.0 - q.z));
  return opU(res, vec2(lift, M_DRUM));
}`
    : `

/** A baffle, h above the wall, s across it, z along the drum. */
float baffle(float h, float s, float z) {
  // the top waves side to side, a whole wave along its length
  s -= 7.0 * sin((z - (BAF_Z0 + BAF_Z1) * 0.5) * 6.28318 / (BAF_Z1 - BAF_Z0)) * clamp(h / BAF_H, 0.0, 1.0);
  // its foot sunk a little into the wall, its edges rounded
  float d = sdTrapezoid(vec2(s, h - (BAF_H - 10.0) * 0.5), BAF_B - 6.0, BAF_T - 6.0, (BAF_H + 10.0) * 0.5 - 6.0) - 6.0;
  // the ends slope back from the wall at 65 degrees
  return max(d, (max(z - BAF_Z1, BAF_Z0 - z) + 0.4663 * h) * 0.9063);
}

/** How far round the panel's arc p is, from its centre (radians, 0 to the right, counterclockwise). */
float arcAngle(vec2 p) {
  return mod(atan(p.y - ARC_C.y, p.x - ARC_C.x), 6.28318);
}

/** Distance from b to the rib's centre line: its two straights and, where b lies square off it, the bend's arc. */
float ribD(vec2 b) {
  float d = min(sdSeg(b, RIB_A, RIB_T2), sdSeg(b, RIB_T1, RIB_C));
  if (dot(b - RIB_T1, RIB_T1 - RIB_C) > 0.0 && dot(b - RIB_T2, RIB_A - RIB_T2) < 0.0) d = min(d, abs(length(b - RIB_O) - RIB_R));
  return d;
}

/** The rib's half-width at height y: broad above the middle, narrowing below it. */
float ribW(float y) {
  return mix(25.5, 34.0, smoothstep(-50.0, 90.0, y));
}

/** Along the panel's arc, a radians round it: 1 on its rounded edge (from the top left down round to the rib's end), else 0. */
float arcEdge(float a) {
  return smoothstep(1.6, 1.9, a) * (1.0 - smoothstep(4.45, 4.7, a));
}

/** How much lower the back is at p (a radians round the arc, ed out from it): outside the arc, fading out beyond the rib's end. */
float backDrop(float a, float ed) {
  return smoothstep(-3.0, 4.0, ed) * smoothstep(1.6, 1.9, a) * (1.0 - smoothstep(4.55, 5.1, a));
}

/** The drum's wall and baffles (q in its turning frame: x, y about the axis; z as the world's), and the still back (d0). */
vec2 mapDrumShell(vec3 q, vec3 d0) {
  float r = length(q.xy);
  // the wall, narrowing in a short cone to the lip at the front
  float k = 1.0 - smoothstep(DFZ - 55.0, DFZ, q.z);
  vec2 res = vec2((mix(LIPR + 6.0, DRUMR, k) - r) * 0.6, M_DRUM);
  // the baffles
  float a2 = mod(atan(q.y, q.x) + 1.0472, 2.0944) - 1.0472;
  res = opU(res, vec2(baffle(DRUMR - r * cos(a2), r * sin(a2), q.z), M_BAFFLE));
  // the back (measured from the door's middle): the panel's edge a rounded bead along the arc, the back beyond it a little lower
  vec2 b = d0.xy + DRUM_C - DXY;
  float aa = arcAngle(b);
  float ed = length(b - ARC_C) - ARC_R;
  float back = (d0.z - DBZ + 7.0 * backDrop(aa, ed) - 3.0 * exp(-ed * ed / 9.0) * arcEdge(aa)) * 0.7;
  // the rib, flat-topped, its shoulders rounded
  float rib = sdRect(vec2(ribD(b), d0.z - DBZ), vec2(ribW(b.y), RIB_H), 14.0);
  // the fitting
  float fit = length(vec2(length(b - FIT_C) - 8.5, d0.z - DBZ)) - 3.0;
  return opU(res, vec2(min(back, min(rib, fit)), M_BACK));
}`
}

/** A garment (centre and bound g, orientation gq, radii and crumple gr, seed s) at point x (the drum's still frame): a sheet of cloth folded on itself, or a bundle. */
float garment(vec3 x, vec4 g, vec4 gq, vec4 gr, float s) {
  float b = length(x - g.xyz) - g.w;
  if (b > 12.0) return b;
  vec3 l = qrot(vec4(-gq.xyz, gq.w), x - g.xyz);
  vec3 r = gr.xyz;
  float amp = gr.w;
  float d;
  if (fract(s) < 0.55) {
    // a sheet: a cloth a few layers thick, waved and creased, its outline an ellipse
    vec2 u = l.xy / r.xy;
    float fold = sin(l.x * 0.03 + s * 7.1) * cos(l.y * 0.026 + s * 3.7) * 0.6 + (vnoise3(vec3(l.xy * 0.014, s * 9.0)) - 0.5) * 1.6;
    float dz = abs(l.z - fold * amp) - r.z;
    float edge = (length(u) - 1.0) * min(r.x, r.y);
    d = max(dz * 0.52, edge);
  } else {
    // a bundle: rolled up, lumpy, creased
    float n = vnoise3(l * 0.02 + s * 13.0) - 0.5;
    float crease = 1.0 - abs(vnoise3(l * 0.045 + s * 5.0) * 2.0 - 1.0);
    d = (sdEll(l, r) + amp * (n * 1.4 - crease * 0.35)) * 0.6;
  }
  return max(d, b);
}

/** The clothes pressed round the wall while the drum spins: a layer whose thickness follows where each garment was. */
float ringThickness(vec3 q, float blur) {
  float a = atan(q.y, q.x);
  float th = 0.0;
  for (int i = 0; i < ${MAX_GARMENTS}; i++) {
    if (float(i) >= uN) break;
    vec4 g = uG[i];
    float ga = atan(g.y, g.x);
    float da = mod(a - ga + 3.14159, 6.28318) - 3.14159;
    float spread = uR[i].x / DRUMR + blur * 0.5;
    float w = exp(-da * da / (spread * spread)) * min(1.0, uR[i].x / DRUMR / spread);
    float wz = exp(-pow((q.z - g.z) / (uR[i].y + 30.0), 2.0));
    th += w * wz * (uR[i].z * 3.5 + 19.0);
  }
  // a full load stands a hand's width off the wall, into the opening's view
  return min(th, 128.0);
}

/** Everything in the drum; .y the material, garments as M_CLOTH + i. */
vec2 mapDrum(vec3 p) {
  vec3 d0 = vec3(p.xy - DRUM_C, p.z);
  vec3 q = vec3(rot(-uAng) * d0.xy, d0.z);
  vec2 res = mapDrumShell(q, d0);
  if (uMisc.w > 0.35) {
    // spinning: the clothes in a ring round the wall, turning with the drum
    float r = length(q.xy);
    float th = ringThickness(q, uMisc.w);
    float ring = (DRUMR - th) - r;
    ring = max(ring, max(q.z - DFZ + 40.0, DBZ + 4.0 - q.z));
    res = opU(res, vec2(ring * 0.8, M_CLOTH + 15.0));
    return res;
  }
  for (int i = 0; i < ${MAX_GARMENTS}; i++) {
    if (float(i) >= uN) break;
    float g = garment(d0, uG[i], uQ[i], uR[i], uC[i].w);
    if (g < res.x) res = vec2(g, M_CLOTH + float(i));
  }
  return res;
}

vec3 calcNormalDrum(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * mapDrum(p + k.xyy * e).x + k.yyx * mapDrum(p + k.yyx * e).x + k.yxy * mapDrum(p + k.yxy * e).x + k.xxx * mapDrum(p + k.xxx * e).x);
}

/** The ring's colour at q: each garment's, weighted as its thickness was, averaged over the blur. */
vec3 ringColour(vec3 q, float blur) {
  float a = atan(q.y, q.x);
  vec3 c = vec3(0.0);
  float wsum = 1e-4;
  for (int i = 0; i < ${MAX_GARMENTS}; i++) {
    if (float(i) >= uN) break;
    vec4 g = uG[i];
    float da = mod(a - atan(g.y, g.x) + 3.14159, 6.28318) - 3.14159;
    float spread = uR[i].x / DRUMR + blur * 0.5;
    float w = exp(-da * da / (spread * spread)) * exp(-pow((q.z - g.z) / (uR[i].y + 30.0), 2.0)) + 0.002;
    c += uC[i].rgb * w;
    wsum += w;
  }
  return c / wsum;
}

/** The room's light coming in through the opening (dimmer through the closed door: behindDoor). */
vec3 drumRoom() {
  return (uDark > 0.5 ? vec3(0.34, 0.3, 0.25) : vec3(0.9, 0.9, 0.9)) * behindDoor();
}

/** The light inside the drum: the room's through the door, and the drum light at the top of the opening. */
vec3 drumLight(vec3 p, vec3 n, vec3 rd, vec3 alb, float rough, float metal, float ao) {
  vec3 o = vec3(DRUM_C, DFZ + 30.0);
  vec3 toO = o - p;
  float dist = length(toO);
  vec3 l = toO / dist;
  // the opening as a disc of the room's light
  vec3 room = drumRoom();
  float ff = LIPR * LIPR / (LIPR * LIPR + dist * dist);
  vec3 F0 = mix(vec3(0.04), alb, metal);
  vec3 col = (1.0 - metal) * alb * room * ff * (0.25 + 0.75 * max(dot(n, l), 0.0)) * ao;
  // the drum light: up in the opening's top, shining down and back
  vec3 lamp = vec3(DRUM_C + vec2(0.0, LIPR - 20.0), DFZ + 10.0);
  vec3 lv = lamp - p;
  float ld = length(lv);
  lv /= ld;
  float spot = smoothstep(0.2, 0.75, dot(-lv, normalize(vec3(0.0, -0.55, -0.83))));
  vec3 lampC = vec3(1.0, 0.97, 0.92) * uMisc.z * 2.4 * spot * (260.0 * 260.0) / (ld * ld + 260.0 * 260.0);
  float nl = max(dot(n, lv), 0.0);
  col += (1.0 - metal) * alb / 3.14159 * lampC * nl * 3.14159 * ao;
  vec3 hv = normalize(lv - rd);
  float a = max(rough * rough, 0.03);
  float nh = max(dot(n, hv), 0.0);
  float dd = nh * nh * (a * a - 1.0) + 1.0;
  col += F0 * lampC * nl * (a * a / (3.14159 * dd * dd)) * 0.25;
  // the steel reflects the bright opening
  vec3 rf = reflect(rd, n);
  float toward = smoothstep(0.55, 0.95, dot(rf, l)) * ff * 3.0;
  col += F0 * room * toward * (1.0 - rough) * ao;
  // light bouncing round inside the drum
  col += alb * (room * 0.05 + vec3(1.0, 0.97, 0.92) * uMisc.z * 0.05) * ao;
  return col;
}

vec3 shadeDrum(vec3 p, vec3 n, vec3 rd, float m) {
  vec3 d0 = vec3(p.xy - DRUM_C, p.z);
  vec3 q = vec3(rot(-uAng) * d0.xy, d0.z);
  float ao = 1.0;
  for (int i = 1; i <= 2; i++) {
    float hh = 14.0 * float(i);
    ao -= (hh - mapDrum(p + n * hh).x) / hh * 0.28;
  }
  ao = clamp(ao, 0.15, 1.0);
  float occ = ao;
  // deeper in, less of the opening's light reaches
  ao *= 0.55 + 0.45 * smoothstep(DBZ, DFZ, p.z);
  if (m >= M_CLOTH) {
    vec3 alb;
    if (m > M_CLOTH + 14.5) {
      alb = ringColour(q, uMisc.w);
      // smeared round by the spin: streaks that follow the turn (the same all the way round)
      float rr = length(q.xy);
      alb *= 0.78 + 0.32 * vnoise3(vec3(rr * 0.11, q.z * 0.045, 3.1)) + 0.12 * vnoise3(vec3(rr * 0.45, q.z * 0.12, 7.7));
    } else {
      float idx = m - M_CLOTH;
      alb = vec3(0.5);
      for (int i = 0; i < ${MAX_GARMENTS}; i++) {
        if (abs(float(i) - idx) < 0.5) alb = uC[i].rgb;
      }
      // the cloth's mottle (its weave is finer than a pixel)
      alb *= 0.92 + 0.1 * vnoise3(p * 0.12) + 0.06 * vnoise3(p * 0.035);
    }
    alb *= mix(1.0, 0.55, uMisc.x);
    vec3 col = drumLight(p, n, rd, alb, 0.85, 0.0, ao);
    // the soft sheen of cloth at a glancing angle
    float nv = clamp(1.0 - dot(n, -rd), 0.0, 1.0);
    col += alb * pow(nv, 3.0) * 0.18 * ao;
    // wet cloth glistens
    col += uMisc.x * 0.08 * pow(max(dot(reflect(rd, n), normalize(vec3(0.0, 0.3, 1.0))), 0.0), 18.0);
    return col;
  }
${
  W
    ? `  // stainless steel, brushed: the wall perforated in patches between the lifters, the back in a ring of
  // two rows round its rim, in the pockets between the arms
  vec3 alb = vec3(0.4, 0.405, 0.415);
  float rough = 0.32;
  float metal = 0.85;
  float a = atan(q.y, q.x);
  float a2 = mod(a + 1.0472, 2.0944) - 1.0472;
  float r = length(q.xy);
  if (m == M_BACK && q.z - DBZ - backRise(r) < 3.0) {
    // the pockets darken a little into their corners at the arms' feet
    float k = mix(0.75, 1.0, smoothstep(0.0, 60.0, r * abs(sin(a2)) - 53.0 - 0.03 * r * abs(cos(a2))));
    ao *= k;
    occ *= k;
  }
  if (m == M_DRUM) {
    if (r > DRUMR - 6.0) {
      vec2 cell = fract(vec2(a * DRUMR / 15.0, q.z / 15.0)) - 0.5;
      float hole = smoothstep(2.6, 1.6, length(cell) * 15.0) * smoothstep(0.42, 0.6, abs(a2));
      alb *= 1.0 - 0.85 * hole;
    }
  } else if (r > 210.0 && r < 238.0) {
    float rr = r < 224.0 ? 218.0 : 230.0;
    float pitch = 6.28318 / floor(6.28318 * rr / 15.0 + 0.5);
    float u = (fract(a / pitch + (rr > 224.0 ? 0.5 : 0.0)) - 0.5) * pitch * rr;
    float hole = smoothstep(3.4, 2.4, length(vec2(u, r - rr))) * smoothstep(0.4, 0.5, abs(a2)) * armK();
    alb *= 1.0 - 0.9 * hole;
  }`
    : `  if (m == M_BAFFLE) {
    // slate gray plastic (GE's pictures of the part), a soft sheen
    return drumLight(p, n, rd, vec3(0.15, 0.153, 0.16), 0.45, 0.0, ao) + vec3(0.15, 0.153, 0.16) * drumRoom() * DRUM_FILL * occ;
  }
  // the drum aluminized steel, matte and unperforated; the still back a light gray
  vec3 alb = vec3(0.55, 0.555, 0.56);
  float rough = 0.5;
  float metal = 0.55;
  if (m == M_BACK) {
    vec2 b = d0.xy + DRUM_C - DXY;
    alb = vec3(0.62, 0.625, 0.63);
    rough = 0.45;
    metal = 0.3;
    // beyond the panel's arc the back lies in its shade; the panel's rolled edge catches the light
    float aa = arcAngle(b);
    float ed = length(b - ARC_C) - ARC_R;
    alb *= (1.0 - 0.35 * backDrop(aa, ed)) * (1.0 + 0.45 * exp(-ed * ed / 6.0) * arcEdge(aa));
    // the rib, dark
    if (ribD(b) < ribW(b.y) + 1.0 && d0.z > DBZ + 1.0) alb = vec3(0.16, 0.162, 0.165);
    // the grille: a perforated plate seen through an opening with rounded corners, its holes in staggered
    // columns (7.9 mm apart, 9.9 mm down each)
    vec2 g = rot(-0.27925) * b;
    float frame = sdRect(g - GRILLE_C, GRILLE_HB, 20.0);
    if (frame < 0.0) {
      float col = floor((g.x - 7.84) / 7.93 + 0.5);
      float w0 = 0.46 + mod(col, 2.0) * 4.955;
      vec2 hc = vec2(7.84 + col * 7.93, w0 + floor((g.y - w0) / 9.91 + 0.5) * 9.91);
      float hole = smoothstep(4.3, 3.5, length(g - hc)) * step(sdRect(hc - GRILLE_C, GRILLE_HB - 14.8, 5.2), 0.5);
      alb = mix(vec3(0.55, 0.555, 0.56), vec3(0.02), hole);
      // the dark gap round the opening's edge
      alb *= 1.0 - 0.85 * smoothstep(-3.2, -1.8, frame);
    }
    // the fitting's dark ring
    float fr = length(b - FIT_C);
    if (fr > 6.0 && fr < 11.5) alb = vec3(0.06);
  }`
}
  // and the light the opening lets in, bounced round the drum's walls, fills it evenly
  return drumLight(p, n, rd, alb, rough, metal, ao) + alb * drumRoom() * DRUM_FILL * occ;
}

/** March into the drum from where the ray crosses its lip; returns (t, material). */
vec2 marchDrum(vec3 ro, vec3 rd, float tStart, float pix) {
  float t = tStart;
  vec2 h = vec2(1e5, 0.0);
  for (int i = 0; i < 110; i++) {
    vec3 p = ro + rd * t;
    h = mapDrum(p);
    float eps = max(0.3, pix * t);
    if (h.x < eps) return vec2(t, h.y);
    t += max(h.x * 0.9, eps * 0.5);
    if (p.z < DBZ - 40.0) break;
  }
  return vec2(t, h.y);
}

vec4 renderDrum(vec3 ro, vec3 rd, float pix) {
  // where the ray crosses the lip's plane, and whether that's inside the opening
  if (rd.z >= 0.0) return vec4(0.0);
  float tl = (DFZ + 2.0 - ro.z) / rd.z;
  vec3 pl = ro + rd * tl;
  if (length(pl.xy - DRUM_C) > LIPR + 10.0) return vec4(0.0);
  vec2 h = marchDrum(ro, rd, tl, pix);
  vec3 p = ro + rd * h.x;
  float fp = max(pix * h.x, 0.05);
  vec3 n = calcNormalDrum(p, max(0.25, fp * 0.6));
  vec3 col = shadeDrum(p, n, rd, h.y);
${
  W
    ? `  // the water: a pool in the bottom of the drum, its surface sloshing, suds on it
  if (uWater.x > -900.0) {
    float lvl = DXY.y + uWater.x;
    float tHit = h.x;
    float ys0 = lvl + uWater.y * (pl.x - DXY.x);
    float tIn = tl;
    float under0 = pl.y < ys0 ? 1.0 : 0.0;
    float tSurf = 1e9;
    if (under0 < 0.5 && rd.y < 0.0) {
      // the plane's crossing (the slope's), refined against the waves
      float tt = tl;
      for (int k = 0; k < 4; k++) {
        vec3 w = ro + rd * tt;
        float ys = lvl + uWater.y * (w.x - DXY.x) + uWater.z * (sin(w.x * 0.021 + uTime * 2.3) * 0.6 + sin(w.z * 0.03 - uTime * 1.7) * 0.4);
        tt += (w.y - ys) / max(-rd.y, 0.05) * 0.8;
      }
      tSurf = tt;
      tIn = tt;
    }
    if (tIn < tHit) {
      float L = tHit - tIn;
      float T = exp(-L / 190.0);
      // wash water is cloudy with detergent: a pale blue-gray, lighter the more suds; behind the shut door as dark as
      // the well round it (behindDoor's, twice over: the drum is drawn lighter, to keep the load in view)
      float bd = behindDoor();
      vec3 water = (uDark > 0.5 ? vec3(0.05, 0.06, 0.07) : mix(vec3(0.42, 0.5, 0.56), vec3(0.62, 0.67, 0.7), uWater.w)) * (0.85 * bd * bd + 0.45 * uMisc.z);
      col = col * T + water * (1.0 - T);
      if (tSurf < tHit) {
        vec3 w = ro + rd * tSurf;
        // the surface's sheen and the suds floating on it
        vec3 nw = normalize(vec3(-uWater.y - uWater.z * 0.012 * cos(w.x * 0.021 + uTime * 2.3), 1.0, -uWater.z * 0.012 * cos(w.z * 0.03 - uTime * 1.7)));
        float fr = 0.02 + 0.98 * pow(1.0 - max(dot(nw, -rd), 0.0), 5.0);
        col = mix(col, drumLight(w, nw, rd, vec3(0.7), 0.1, 1.0, 1.0) * 1.4, fr);
        float foam = smoothstep(0.42, 0.75, vnoise3(vec3(w.xz * 0.018, uTime * 0.25)) * 0.7 + vnoise3(vec3(w.xz * 0.06, uTime * 0.4)) * 0.3);
        foam *= uWater.w;
        col = mix(col, drumLight(w, vec3(0.0, 1.0, 0.0), rd, vec3(0.92), 0.8, 0.0, 1.0) * 1.15, foam);
      } else {
        // under the surface from the glass on: suds stuck to the glass along the water line, bubbles
        float ys = lvl + uWater.y * (pl.x - DXY.x);
        float band = smoothstep(44.0, 0.0, ys - pl.y) * uWater.w;
        float bub = smoothstep(0.62, 0.8, vnoise3(vec3(pl.xy * 0.08, uTime * 0.6)));
        float foam = clamp(band * (0.55 + 0.45 * vnoise3(vec3(pl.xy * 0.05, uTime * 0.3))) + bub * 0.35 * uWater.w, 0.0, 1.0);
        col = mix(col, drumLight(pl, vec3(0.0, 0.0, 1.0), rd, vec3(0.9), 0.8, 0.0, 1.0), foam);
      }
    }
  }`
    : ''
}
  // steam fills the drum
  if (uMisc.y > 0.0) {
    float L = min(h.x - tl, 900.0);
    float fog = (1.0 - exp(-L / 380.0)) * uMisc.y;
    vec3 steam = drumLight(pl, vec3(0.0, 0.0, 1.0), rd, vec3(0.85), 1.0, 0.0, 1.0) * 1.1 + vec3(0.06);
    col = mix(col, steam, fog * (0.6 + 0.4 * vnoise3(vec3(pl.xy * 0.01, uTime * 0.3))));
  }
  float edge = smoothstep(LIPR + 10.0, LIPR - 2.0, length(pl.xy - DRUM_C));
  return vec4(tonemap(col) * edge, edge);
}

// ---- the door's picture -----------------------------------------------------------------------------------
/**
 * What the door's glass at p reflects in direction r: the room, or, with the door open, looking back at the
 * machine, its front: the panel in its paint, the well a little shaded, ${W ? "the gasket's blue" : 'the lip'} and inside it the
 * dark drum. Seen edge on, the open door's bowl mostly reflects these (GE's pictures of the doors open).
 */
vec3 doorRefl(vec3 p, vec3 r) {
  vec3 env = envRad(r, 0.04);
  if (r.z > -0.02 || uDoor < 0.2) return env;
  vec3 h = p + r * ((frontZ(p.xy) - p.z) / r.z);
  if (abs(h.x) > HW || h.y < YB || h.y > YW) return env;
  float d = length(h.xy - DXY);
  vec3 e = irradiance(vec3(0.0, 0.0, 1.0), 1.0, 1.0) / 3.14159;
  vec3 c = uPaint * e;
  if (d < WELLR) c *= WELL_TINT * mix(0.55, 0.9, smoothstep(LIPR, WELLR, d));
  ${W ? 'if (abs(d - GASKR) < 22.0) c = vec3(0.16, 0.3, 0.55) * e;' : 'if (d < LIPR + 12.0) c = vec3(0.3, 0.3, 0.31) * e;'}
  if (d < LIPR - 4.0) c = vec3(0.05, 0.05, 0.055) * e;
  return mix(env, c, smoothstep(0.2, 0.6, uDoor));
}

vec3 shadeDoorSolid(vec3 p, vec3 q, vec3 n, vec3 rd, float m) {
  setKey(p);
  float sh = gKeyAtt > 0.001 ? softShadow(p + n * 2.0, gKeyDir, 8.0) : 0.0;
  float rho = length(q.xy);
  vec3 alb = vec3(0.9, 0.91, 0.93);
  float rough = 0.08;
  float metal = 1.0;
  if (m == M_DARK) {
    // the shell; the dryer's face round the bowl, under its smoked cover, a shade lighter (it reads as the glass does)
    alb = ${W ? 'vec3(0.075, 0.077, 0.082)' : 'rho < DOME_R && q.z > DOME_RIMZ - 20.0 ? vec3(0.1, 0.102, 0.108) : vec3(0.075, 0.077, 0.082)'};
    rough = 0.42;
    metal = 0.0;
    // behind (GE's pictures of the doors open): the seams either end of the latch's panel, on the free edge
    float seam = min(abs(q.y - ${W ? '64.0' : '88.0'}), abs(q.y + ${W ? '92.0' : '113.0'}));
    if (SIDE * q.x > 150.0 && rho > PLUG_R - 3.0 && q.z < RING_BZ + 2.0) alb *= mix(0.12, 1.0, smoothstep(0.5, 1.3, seam));
${
  W
    ? `    // the vent's slots across the top of the liner's middle
    float va = atan(q.x, q.y);
    if (abs(va) < 0.56 && q.z < SHELL_Z + 2.0) {
      float u = (fract(va * rho / 9.0) - 0.5) * 9.0;
      float slot = sdRect(vec2(u, rho - 283.0), vec2(1.7, 10.5), 1.7);
      alb *= mix(0.1, 1.0, smoothstep(-0.4, 0.4, slot));
    }`
    : `    // the screws round the edge of the liner's middle: dark heads, a lighter rim
    if (q.z < SHELL_Z + 2.0) {
      vec2 sc[7];
      sc[0] = vec2(-290.0, 68.0); sc[1] = vec2(-290.0, 11.0); sc[2] = vec2(-290.0, -92.0);
      sc[3] = vec2(-240.0, -170.0); sc[4] = vec2(-160.0, -240.0); sc[5] = vec2(-60.0, -285.0); sc[6] = vec2(60.0, -285.0);
      float sd = 1e5;
      for (int i = 0; i < 7; i++) sd = min(sd, length(q.xy - sc[i]));
      alb = mix(alb, vec3(0.03), smoothstep(3.0, 2.2, sd));
      alb = mix(alb, vec3(0.16, 0.162, 0.17), smoothstep(0.6, 0.0, abs(sd - 3.4)));
    }`
}
  } else if (m == M_STEEL) {
    // satin steel: the washer's latch hook and its plate, the dryer's catch
    alb = vec3(0.72, 0.73, 0.75);
    rough = 0.3;
    metal = 1.0;
  } else if (m == M_RIM) {
    // the dryer's rim: dark gunmetal, glossy, so it takes the room's light at its sides
    alb = vec3(0.2, 0.205, 0.215);
    rough = 0.22;
    metal = 0.75;
  } else if (m == M_BLACK) {
    alb = vec3(0.018, 0.019, 0.021);
    rough = 0.18;
    metal = 0.0;
${
  W
    ? `    // the chrome beads at its edges: the cover's rim outside, the vent ring's inside
    float bead = max(smoothstep(DOME_R - 3.5, DOME_R - 2.0, rho), smoothstep(VENT_O + 3.0, VENT_O + 1.5, rho));
    alb = mix(alb, vec3(0.9, 0.91, 0.93), bead);
    rough = mix(rough, 0.08, bead);
    metal = bead;`
    : ''
}
  } else if (m == M_VENT) {
    // the vent ring: silver, its slots round the top, chrome beads at its edges
    float a = atan(q.x, q.y);
    alb = vec3(0.8, 0.805, 0.81);
    rough = 0.3;
    metal = 0.35;
    float period = 6.28318 * rho / ${f(D.slots || 1)};
    vec2 sq = vec2((fract(a * ${f((D.slots || 1) / (2 * Math.PI))}) - 0.5) * period, rho - ${f((D.ventR + D.ventOuter) / 2)});
    float slot = sdRect(sq, vec2(period * 0.17, ${f((D.ventOuter - D.ventR) / 2 - 2.5)}), period * 0.17);
    slot = max(slot, (abs(a) - ${f((D.ventArc * Math.PI) / 180)}) * rho);
    float hole = smoothstep(0.35, -0.35, slot);
    float lip = smoothstep(1.4, 0.4, abs(slot + 0.2));
    alb = mix(alb, vec3(0.92, 0.93, 0.95), lip);
    alb = mix(alb, vec3(0.012), hole);
    metal = mix(metal, 1.0, lip * (1.0 - hole));
    rough = mix(rough, 0.1, lip);
    float bead = smoothstep(VENT_R + 1.6, VENT_R + 0.6, rho);
    alb = mix(alb, vec3(0.9, 0.91, 0.93), bead);
    metal = mix(metal, 1.0, bead);
    rough = mix(rough, 0.08, bead);
  }
  return lit(p, n, rd, alb, rough, metal, 1.0, sh, 1.0);
}

vec4 renderDoor(vec3 ro, vec3 rd, float pix) {
  // the door's box, swung: march in its frame
  vec3 lo = doorLocal(ro);
  vec3 ld = doorDir(rd);
  // the door's box, in its own frame: skip to it, or out if the ray misses it
  vec3 bmin = vec3(-RIM_R - 80.0, -RIM_R - 8.0, BOWL_Z - BOWL_T - 6.0);
  vec3 bmax = vec3(RIM_R + 80.0, RIM_R + 8.0, DOME_Z + 6.0);
  vec3 inv = 1.0 / ld;
  vec3 b0 = (bmin - lo) * inv;
  vec3 b1 = (bmax - lo) * inv;
  vec3 blo = min(b0, b1);
  vec3 bhi = max(b0, b1);
  float tin = max(max(blo.x, blo.y), blo.z);
  float tout = min(min(bhi.x, bhi.y), bhi.z);
  if (tout < max(tin, 0.0)) return vec4(0.0);
  float t = max(0.0, tin);
  float tc = tout - 900.0;
  vec3 acc = vec3(0.0);
  float trans = 1.0;
  float glassHits = 0.0;
  for (int i = 0; i < 160; i++) {
    vec3 q = lo + ld * t;
    float s = mapDoorSolid(q).x;
    float g = mapDoorGlass(q);
    float d = min(s, g);
    float eps = max(0.05, pix * t);
    if (d < eps) {
      vec3 p = ro + rd * t;
      if (s <= g) {
        vec2 sm = mapDoorSolid(q);
        const vec2 k = vec2(1.0, -1.0);
        float e = max(0.05, pix * t * 0.5);
        vec3 nq = normalize(k.xyy * mapDoorSolid(q + k.xyy * e).x + k.yyx * mapDoorSolid(q + k.yyx * e).x + k.yxy * mapDoorSolid(q + k.yxy * e).x + k.xxx * mapDoorSolid(q + k.xxx * e).x);
        vec3 nw = nq;
        nw.xz = rot(SIDE * uDoor) * nq.xz;
        acc += trans * shadeDoorSolid(p, q, nw, rd, sm.y);
        trans = 0.0;
        break;
      }
      // glass: reflect the room by Fresnel, let the rest through (tinted)
      const vec2 k = vec2(1.0, -1.0);
      float e = 0.3;
      vec3 nq = normalize(k.xyy * mapDoorGlass(q + k.xyy * e) + k.yyx * mapDoorGlass(q + k.yyx * e) + k.yxy * mapDoorGlass(q + k.yxy * e) + k.xxx * mapDoorGlass(q + k.xxx * e));
      vec3 nw = nq;
      nw.xz = rot(SIDE * uDoor) * nq.xz;
      if (dot(nw, rd) > 0.0) nw = -nw;
      setKey(p);
      float nv = max(dot(nw, -rd), 0.0);
      float fr = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
      vec3 refl = doorRefl(p, reflect(rd, nw)) + keySpec(nw, -rd, 0.05, vec3(0.04)) * keyCol();
      // the bowl's walls, seen edge on through the shut door, hardly show (GE's front pictures): damp them; with
      // the door open their edges catch the room's light, as in GE's pictures of the doors open
      acc += trans * fr * refl * (q.z > GLASS_Z ? 1.0 : mix(0.35, 1.0, smoothstep(0.2, 1.0, uDoor)));
      // the washer's glass is clear, the dryer's smoked (GE's pictures of the doors open); through the shut door
      // the drum looks dark because little of the room's light gets into it (drumRoom)
      float tint = q.z > GLASS_Z ? ${W ? '0.94' : '0.82'} : ${W ? '0.93' : '0.8'};
      trans *= (1.0 - fr) * tint;
      glassHits += 1.0;
      // step through the thin glass: further the more nearly edge on the ray meets it, or it counts the same glass
      // again on its way through
      t += clamp(5.5 / max(abs(dot(ld, nq)), 0.08), 6.0, 60.0);
      if (glassHits > 3.5) break;
      continue;
    }
    t += max(d * 0.85, eps * 0.5);
    if (t > tc + 901.0) break;
  }
  float a = clamp(1.0 - trans, 0.0, 1.0);
  vec3 col = tonemap(acc);
  // premultiplied: never brighter than it is opaque
  a = max(a, max(col.r, max(col.g, col.b)) * 0.999);
  return vec4(min(col, vec3(a)), a);
}

// ---- the room ---------------------------------------------------------------------------------------------
vec3 floorAlbedo(vec2 xz) {
  // large porcelain tiles, light warm gray, faint grout lines
  vec2 g = abs(fract(xz / 600.0 + vec2(0.5, 0.31)) - 0.5) * 600.0;
  float grout = smoothstep(1.6, 0.6, min(g.x, g.y));
  float m = fbm2(xz * 0.004) * 0.6 + vnoise(xz * 0.03) * 0.4;
  vec3 base = uDark > 0.5 ? vec3(0.34, 0.33, 0.315) : vec3(0.66, 0.645, 0.62);
  return mix(base * (0.94 + 0.1 * m), base * 0.72, grout);
}
vec3 wallAlbedo(vec2 xy) {
  float m = fbm2(xy * 0.003);
  vec3 base = uDark > 0.5 ? vec3(0.62, 0.6, 0.57) : vec3(0.78, 0.77, 0.74);
  return base * (0.96 + 0.05 * m);
}
float calcAOShadow(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 6.0 + 40.0 * float(i);
    float d = mapShadow(p + n * hh);
    occ += (hh - d) * sca;
    sca *= 0.65;
  }
  return clamp(1.0 - 0.0062 * occ, 0.0, 1.0);
}
vec3 shadeBackdrop(vec3 ro, vec3 rd) {
  float tF = rd.y < 0.0 ? (${f(FLOOR_Y)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${f(WALL_Z)} - ro.z) / rd.z : 1e9;
  float t = min(tF, tW);
  if (t > 1e8) return envRad(rd, 0.3);
  vec3 p = ro + rd * t;
  vec3 n = t == tF ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0);
  vec3 alb = t == tF ? floorAlbedo(p.xz) : wallAlbedo(p.xy);
  // the baseboard along the wall's foot
  if (t == tW && p.y < 95.0) alb = vec3(0.86, 0.86, 0.85) * (uDark > 0.5 ? 0.8 : 1.0);
  setKey(p);
  float ao = calcAOShadow(p, n);
  if (t == tF) ao *= 0.78 + 0.22 * smoothstep(0.0, 160.0, p.z - ${f(WALL_Z)});
  float sh = softShadow(p + n * 1.0, gKeyDir, uDark > 0.5 ? 6.0 : 4.0);
  vec3 col = alb / 3.14159 * irradiance(n, ao, sh);
  if (t == tF) {
    float nv = max(dot(n, -rd), 1e-3);
    float Fs = 0.04 + 0.96 * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
    col += Fs * 0.35 * envRad(reflect(rd, n), 0.35) * ao;
  }
  if (uDark > 0.5) col *= 0.6 + 0.4 * exp(-length(p.xz - vec2(260.0, 300.0)) / 1600.0);
  return col;
}

void main() {
  vec3 ro;
  vec3 rd;
  float pix;
  rayFor(gl_FragCoord.xy, ro, rd, pix);
  if (uLayer < 0.5) {
    gl_FragColor = vec4(tonemap(shadeBackdrop(ro, rd)), 1.0);
    return;
  }
  if (uLayer > 2.5 && uLayer < 3.5) {
    gl_FragColor = renderDrum(ro, rd, pix);
    return;
  }
  if (uLayer > 1.5 && uLayer < 2.5) {
    gl_FragColor = renderDoor(ro, rd, pix);
    return;
  }
  vec2 h = marchFixed(ro, rd, pix);
  if (h.y <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec3 p = ro + rd * h.x;
  // deep in the opening, the drum's layer shows
  if (h.y == M_THROAT && p.z < DFZ + 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  if (uLayer > 4.5) {
    gl_FragColor = vec4(1.0);
    return;
  }
  float fp = max(pix * h.x, 0.05);
  vec3 n = calcNormalFixed(p, max(0.04, fp * 0.5));
  vec3 c = tonemap(shadeFixed(p, n, rd, h.y));
  if (uLayer > 3.5) c = mix(c, vec3(1.0, 0.45, 0.35), 0.35);
  gl_FragColor = vec4(c, 1.0);
}
`;
}

/** What the drum holds and how it moves (tumble.ts fills it in each frame). */
export interface DrumState {
  /** The drum's angle (radians) and how far it turns in a frame's exposure (blur, radians). */
  angle: number;
  blur: number;
  /** The water's level above the drum's axis (mm), or undefined for none; its slope, waves and suds (0–1). */
  water?: number;
  slope: number;
  waves: number;
  suds: number;
  /** How wet the clothes are (0–1), steam in the drum (0–1), the drum light (0–1). */
  wet: number;
  steam: number;
  lamp: number;
  time: number;
  /** Each garment: centre and bounding radius, orientation (quaternion), radii and crumple, colour and seed. */
  garments: Float32Array;
  count: number;
}

export interface SceneState {
  dark: boolean;
  /** The door's angle, degrees (0 shut). */
  door: number;
  drum?: DrumState;
  /** The paint (white if not given). */
  finish?: Finish;
}

export type Layer = 'backdrop' | 'body' | 'door' | 'drum' | 'trace' | 'mask';

const UNIFORMS = ['uDark', 'uLayer', 'uDoor', 'uPaint', 'uGloss', 'uDrawer', 'uAng', 'uWater', 'uMisc', 'uTime', 'uN', 'uG', 'uQ', 'uR', 'uC'] as const;
const scenes: Partial<Record<Kind, GlScene<(typeof UNIFORMS)[number]>>> = {};
const sceneFor = (kind: Kind) => (scenes[kind] ??= new GlScene(`ge-${kind}`, () => frag(kind), UNIFORMS));

export const glAvailable = (kind: Kind) => sceneFor(kind).available();
export const onRestore = (kind: Kind, cb: () => void) => sceneFor(kind).onRestore(cb);

const LAYER: Record<Layer, number> = { backdrop: 0, body: 1, door: 2, drum: 3, trace: 4, mask: 5 };
const EMPTY = new Float32Array(MAX_GARMENTS * 4);
const slices = new Map<number, Float32Array[]>();

/** The garments' four uniform arrays, cut from the packed array (16 floats each). */
function unpack(g: Float32Array, count: number): Float32Array[] {
  let out = slices.get(0);
  if (!out) {
    out = [0, 1, 2, 3].map(() => new Float32Array(MAX_GARMENTS * 4));
    slices.set(0, out);
  }
  for (let i = 0; i < MAX_GARMENTS; i++) {
    for (let a = 0; a < 4; a++) {
      for (let k = 0; k < 4; k++) out[a][i * 4 + k] = i < count ? g[i * 16 + a * 4 + k] : 0;
    }
  }
  return out;
}

/** Render part of the stage (see GlScene.draw). Returns false when there is no WebGL. */
export function drawScene(
  kind: Kind,
  cam: Camera,
  st: SceneState,
  layer: Layer,
  region: Region,
  density: number,
  out: CanvasRenderingContext2D,
  dest: Region,
  clear = true,
): boolean {
  return sceneFor(kind).draw(
    cam,
    (gl, u) => {
      gl.uniform1f(u.uDark, st.dark ? 1 : 0);
      gl.uniform1f(u.uLayer, LAYER[layer]);
      gl.uniform1f(u.uDoor, (st.door * Math.PI) / 180);
      const fin = st.finish ?? FINISHES.white;
      gl.uniform3f(u.uPaint, fin.paint[0], fin.paint[1], fin.paint[2]);
      gl.uniform1f(u.uGloss, fin.gloss);
      const dr = fin.drawer;
      gl.uniform4f(u.uDrawer, dr?.[0] ?? 0, dr?.[1] ?? 0, dr?.[2] ?? 0, dr ? 1 : 0);
      const d = st.drum;
      gl.uniform1f(u.uAng, d?.angle ?? 0);
      gl.uniform4f(u.uWater, d?.water ?? -1000, d?.slope ?? 0, d?.waves ?? 0, d?.suds ?? 0);
      gl.uniform4f(u.uMisc, d?.wet ?? 0, d?.steam ?? 0, d?.lamp ?? 0, d?.blur ?? 0);
      gl.uniform1f(u.uTime, d?.time ?? 0);
      gl.uniform1f(u.uN, d?.count ?? 0);
      const [g, q, r, c] = d ? unpack(d.garments, d.count) : [EMPTY, EMPTY, EMPTY, EMPTY];
      gl.uniform4fv(u.uG, g);
      gl.uniform4fv(u.uQ, q);
      gl.uniform4fv(u.uR, r);
      gl.uniform4fv(u.uC, c);
    },
    region,
    density,
    out,
    dest,
    clear,
  );
}
