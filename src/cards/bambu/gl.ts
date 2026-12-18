import { CAMERA_GLSL, GlScene, type Region } from '../../shared/gl-scene';
import { f, type Camera } from '../../shared/space';
import { AMS, AMS_AXLE, BODY, CHAMBER, COUPLER, DOOR, EXT, EXT_ARM, FRONT, GANTRY, HEAD, LED, NOZZLE_Y, OPENING, PLATE, SCREEN, SCREWS } from './model';
import { SHAPE_CODE, TOY_GLSL, type PrintShape } from './toys';

/**
 * The X1-Carbon, ray-marched on the GPU, in four layers the stage stacks:
 *
 *  - the floor: only the printer's shadow, as alpha;
 *  - the chamber, seen through the door: walls, lead screws, the X axis, the
 *    bed at its height and the print on it, lit by the chamber light (or only
 *    by the room through the glass when it's off);
 *  - the toolhead alone, drawn once and slid along the X axis every frame;
 *  - the body: the frame round the door, the screen, the AMS on top (its
 *    smoked base and clear dome seen through, the spools in their colours)
 *    and the external spool on its holder at the left side, lit like a
 *    product shot.
 *
 * An AMS can also be drawn alone (the 'ams' layer), for the AMS units that
 * stand beside the printer rather than on it.
 *
 * The door's glass is flat, so it is painted over all of this in 2D
 * (stage.ts), and it can swing open without re-rendering anything.
 */

const v = (x: number, y: number, z: number) => `vec3(${f(x)}, ${f(y)}, ${f(z)})`;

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
  // soft shadow, estimating the ray's closest approach between samples (so it doesn't band)
  float res = 1.0;
  // a different start for each pixel, so what banding is left is fine noise that supersampling smooths
  float t = 0.6 + 3.0 * hash12(gl_FragCoord.xy);
  float ph = 1e10;
  for (int i = 0; i < 128; i++) {
    float h = ${map}(ro + rd * t).x;
    float y = h * h / (2.0 * ph);
    float d = sqrt(max(h * h - y * y, 0.0));
    // (the light's own housing and the wall it's on don't shadow it: nothing within 24 mm of it counts)
    if (t < tmax - 24.0) res = min(res, k * d / max(t - y, 1e-3));
    if (res < 0.002) return 0.0;
    ph = h;
    t += clamp(h, 0.5, 7.0);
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
uniform float uLayer;   // 0 floor, 1 chamber, 2 toolhead, 3 body, 4 body tinted (trace), 5 an AMS alone
uniform float uBedY;    // the plate's top
uniform vec3 uPrint;    // printed height, the print's full height, 1 when there is a print on the plate
uniform vec3 uPrintCol;
uniform float uShape;   // what's printing: a toy (0 rocket, 1 cat, 2 castle, 3 robot) or 4 the vase (toys.ts)
uniform float uLight;   // the chamber light
uniform float uAms;     // 1 with the AMS on top
uniform vec3 uS0;       // the AMS's four spools' colours
uniform vec3 uS1;
uniform vec3 uS2;
uniform vec3 uS3;
uniform vec4 uSpoolR;   // each spool's filament radius (0: an empty slot)
uniform vec4 uExt;      // the external spool's colour and filament radius (0: none)

// ---- materials ---------------------------------------------------------------------------------------
// the body
#define M_ALU 1.0
#define M_FOOT 2.0
#define M_BEZEL 3.0
#define M_COUPLER 4.0
#define M_SMOKE 5.0
#define M_CLEAR 6.0
#define M_FLANGE 7.0
#define M_HUB 8.0
#define M_FEEDER 9.0
#define M_FEEDTOP 10.0
#define M_BRASS 11.0
#define M_PUCK 12.0
#define M_PAD 13.0
#define M_ROD 14.0
#define M_EXTFLANGE 15.0
#define M_FIL0 20.0
#define M_FIL1 21.0
#define M_FIL2 22.0
#define M_FIL3 23.0
#define M_EXTFIL 24.0
// the chamber
#define M_WALL 30.0
#define M_WALL2 31.0
#define M_STEEL 32.0
#define M_CARBON 33.0
#define M_BELT 34.0
#define M_BLACK 35.0
#define M_PLATE 36.0
#define M_TAB 37.0
#define M_HEATBED 38.0
#define M_PRINT 39.0
#define M_LED 40.0
#define M_LENS 41.0
// the toolhead
#define M_HGRAY 50.0
#define M_HBLACK 51.0
#define M_FAN 52.0
#define M_NOZZLE 53.0
#define M_LIDAR 54.0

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
/** A rounded rectangle (half-size b, corner radius r). */
float sdRRect(vec2 p, vec2 b, float r) {
  return sdBox2(p, b - r) - r;
}
/** A 2D profile pushed out along an axis between a0 and a1, its edges rounded to r. */
float extrude(float d2, float a, float a0, float a1, float r) {
  vec2 w = vec2(d2 + r, abs(a - (a0 + a1) * 0.5) - (a1 - a0) * 0.5 + r);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - r;
}
float smax(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0);
  return max(a, b) + h * h * 0.25 / k;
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
/** Anti-aliased "inside" for a signed distance d and a footprint aa. */
float inside(float d, float aa) {
  return 1.0 - smoothstep(-aa, aa, d);
}

// ---- the body ----------------------------------------------------------------------------------------
float sdCavity(vec3 p) {
  // the opening through the front frame, and the chamber behind it
  float op = sdBox(p - ${v(0, (OPENING.y0 + OPENING.y1) / 2, FRONT - 10)}, ${v(OPENING.x1, (OPENING.y1 - OPENING.y0) / 2, 14)});
  float ch = sdBox(p - ${v(0, (CHAMBER.y0 + CHAMBER.y1) / 2, (CHAMBER.z0 + FRONT - OPENING.depth) / 2)}, ${v(CHAMBER.x, (CHAMBER.y1 - CHAMBER.y0) / 2, (FRONT - OPENING.depth - CHAMBER.z0) / 2)});
  return min(op, ch);
}

float sdShell(vec3 p) {
  float d2 = sdRRect(p.xz, vec2(${f(BODY.hw)}, ${f(BODY.hd)}), ${f(BODY.r)});
  float outer = extrude(d2, p.y, ${f(BODY.foot)}, ${f(BODY.h)}, 4.0);
  return smax(outer, -sdCavity(p), ${f(OPENING.r)});
}

/** The touchscreen unit, in its own frame: x across, v up its face, w out of it. */
vec3 toScreen(vec3 p) {
  const float c = ${f(Math.cos((SCREEN.tilt * Math.PI) / 180))};
  const float s = ${f(Math.sin((SCREEN.tilt * Math.PI) / 180))};
  vec3 q = p - ${v(0, SCREEN.y0, FRONT + SCREEN.proud)};
  return vec3(q.x, q.y * c - q.z * s, q.y * s + q.z * c);
}
float sdScreen(vec3 p) {
  vec3 q = toScreen(p);
  float d2 = sdRRect(vec2(q.x - ${f((SCREEN.x0 + SCREEN.x1) / 2)}, q.y - ${f((SCREEN.y1 - SCREEN.y0) / 2)}), ${`vec2(${f((SCREEN.x1 - SCREEN.x0) / 2)}, ${f((SCREEN.y1 - SCREEN.y0) / 2)})`}, ${f(SCREEN.r)});
  return extrude(d2, q.z, 0.0, ${f(SCREEN.thick)}, 2.2) * 0.98;
}

float slotX(int i) {
  return i == 0 ? ${f(AMS.slots[0])} : i == 1 ? ${f(AMS.slots[1])} : i == 2 ? ${f(AMS.slots[2])} : ${f(AMS.slots[3])};
}
float slotR(int i) {
  return i == 0 ? uSpoolR.x : i == 1 ? uSpoolR.y : i == 2 ? uSpoolR.z : uSpoolR.w;
}

/** A spool, axis along x, in its own frame (centre at the origin): flanges (mfl), hub and filament (mf) wound to rf. */
vec2 spoolX(vec3 s, float rf, float mf, float mfl) {
  float rr = length(s.yz);
  float ax = abs(s.x);
  vec2 res = vec2(extrude(rr - ${f(AMS.spool.r)}, ax, ${f(AMS.spool.hw - AMS.spool.flange)}, ${f(AMS.spool.hw)}, 0.8), mfl);
  res = opU(res, vec2(max(max(rr - ${f(AMS.spool.hub)}, ${f(AMS.spool.hub - 5)} - rr), ax - ${f(AMS.spool.hw - 1)}), M_HUB));
  if (rf > ${f(AMS.spool.hub)}) res = opU(res, vec2(max(rr - rf, ax - ${f(AMS.spool.hw - AMS.spool.flange - 0.3)}) * 0.95, mf));
  return res;
}

vec2 mapAms(vec3 p) {
  vec3 q = p - ${v(0, AMS.y0, 0)};
  float bb = sdBox(q - ${v(0, (AMS.base + AMS.rim + AMS.dome) / 2, 0)}, ${v(AMS.hw + 3, (AMS.base + AMS.rim + AMS.dome) / 2 + 3, AMS.hd + 3)});
  if (bb > 12.0) return vec2(bb, 0.0);
  float plan = sdRRect(q.xz, vec2(${f(AMS.hw)}, ${f(AMS.hd)}), ${f(AMS.r)});
  // the base: smoked plastic walls, open at the top where the lid sits
  float outer = extrude(plan, q.y, 0.0, ${f(AMS.base)}, 5.0);
  float shell = max(abs(outer + ${f(AMS.wall / 2)}) - ${f(AMS.wall / 2)}, q.y - ${f(AMS.base)});
  vec2 res = vec2(shell, M_SMOKE);
  // the lid's flat rim round the dome
  float lid = extrude(plan, q.y, ${f(AMS.base)}, ${f(AMS.base + AMS.rim)}, 2.0);
  lid = max(lid, -sdBox2(q.xz, vec2(${f(AMS.hw - 12)}, ${f(AMS.dome)})));
  res = opU(res, vec2(lid, M_SMOKE));
  // the clear dome: half a cylinder about x, closed at its ends
  vec2 dz = vec2(q.y - ${f(AMS.base + AMS.rim)}, q.z);
  float up = -dz.x;
  float cyl = max(max(abs(length(dz) - ${f(AMS.dome - 1.25)}) - 1.25, up), abs(q.x) - ${f(AMS.hw - 12)});
  float cap = max(max(length(dz) - ${f(AMS.dome)}, up), abs(abs(q.x) - ${f(AMS.hw - 13.25)}) - 1.25);
  res = opU(res, vec2(min(cyl, cap), M_CLEAR));
  // the four slots: a spool on its rollers, the feeder in front of it, the filament's inlet
  for (int i = 0; i < 4; i++) {
    float sx = slotX(i);
    vec3 s = q - vec3(sx, 0.0, 0.0);
    if (abs(s.x) > 45.0) continue;
    float rf = slotR(i);
    if (rf > 0.0) res = opU(res, spoolX(s - ${v(0, AMS_AXLE - AMS.y0, 0)}, rf, M_FIL0 + float(i), M_FLANGE));
    // the feeder: a white cup with its motor block and brass gears on top
    float cup = extrude(length(s.xz - vec2(0.0, 110.0)) - 16.0, s.y, 18.0, 64.0, 3.0);
    res = opU(res, vec2(cup, M_FEEDER));
    res = opU(res, vec2(rbox(s, vec3(0.0, 77.0, 110.0), vec3(14.0, 13.0, 15.0), 2.5), M_FEEDTOP));
    float gear = extrude(length(s.yz - vec2(82.0, 124.0)) - 6.5, s.x, 3.0, 8.0, 0.8);
    res = opU(res, vec2(gear, M_BRASS));
    // the inlet, a white ring at the front of the slot
    float ring = extrude(length(s.xz - vec2(0.0, 101.0)) - 5.0, s.y, ${f(AMS.base + AMS.rim - 1)}, ${f(AMS.base + AMS.rim + 3)}, 1.0);
    res = opU(res, vec2(ring, M_FEEDER));
  }
  // the round latch on the rim's front, and the rubber pads at its corners
  float puck = extrude(length(q.xz - vec2(0.0, 124.0)) - 14.0, q.y, ${f(AMS.base + AMS.rim - 1)}, ${f(AMS.base + AMS.rim + 6)}, 2.0);
  res = opU(res, vec2(puck, M_PUCK));
  vec3 pd = vec3(abs(q.x) - ${f(AMS.hw - 16)}, q.y - ${f(AMS.base + AMS.rim + 1)}, q.z - 128.0);
  res = opU(res, vec2(rbox(pd, vec3(0.0), vec3(4.0, 2.5, 9.0), 2.4), M_PAD));
  return res;
}

/**
 * The external spool on its holder at the left side: edge-on, its axis across, black flanges; hung by its
 * hub on a black arm that stands out of a mount on the side panel, a slot along the arm and its tip turned up.
 */
vec2 mapExt(vec3 p) {
  float bb = sdBox(p - ${v((EXT_ARM.tip - 2 - BODY.hw + 1) / 2, EXT.y, EXT.z)}, ${v((-BODY.hw + 1 - (EXT_ARM.tip - 2)) / 2, AMS.spool.r + 2, AMS.spool.r + 2)});
  if (bb > 12.0) return vec2(bb, 0.0);
  vec2 res = spoolX(p - ${v(EXT.x, EXT.y, EXT.z)}, uExt.w, M_EXTFIL, M_EXTFLANGE);
  // the arm, its ends rounded, from inside the mount out past the spool; its tip standing up; the slot
  vec2 q = p.xy - vec2(0.0, ${f(EXT_ARM.top - EXT_ARM.hh)});
  float arm = sdRRect(q - vec2(${f((EXT_ARM.tip - BODY.hw - EXT_ARM.mount.t + 2) / 2)}, 0.0), ${`vec2(${f((-BODY.hw - EXT_ARM.mount.t + 2 - EXT_ARM.tip) / 2)}, ${f(EXT_ARM.hh)})`}, ${f(EXT_ARM.hh - 0.5)});
  float lip = sdRRect(q - vec2(${f(EXT_ARM.tip + 4)}, ${f((EXT_ARM.hh + EXT_ARM.lip) / 2)}), ${`vec2(4.0, ${f((EXT_ARM.hh + EXT_ARM.lip) / 2)})`}, 3.5);
  float slot = sdRRect(q - vec2(${f((EXT_ARM.tip + 22 - BODY.hw - EXT_ARM.mount.t - 12) / 2)}, 0.0), ${`vec2(${f((-BODY.hw - EXT_ARM.mount.t - 12 - EXT_ARM.tip - 22) / 2)}, 2.6)`}, 2.6);
  float holder = extrude(max(min(arm, lip), -slot), p.z, ${f(EXT.z - EXT_ARM.ht)}, ${f(EXT.z + EXT_ARM.ht)}, 1.0);
  // the mount, screwed to the side panel
  holder = min(holder, rbox(p, ${v(-BODY.hw - EXT_ARM.mount.t / 2 + 0.5, EXT_ARM.top - EXT_ARM.hh - 6, EXT.z)}, ${v(EXT_ARM.mount.t / 2 + 0.5, EXT_ARM.mount.hh, EXT_ARM.mount.hd)}, 3.0));
  return opU(res, vec2(holder, M_ROD));
}

vec2 mapBody(vec3 p) {
  if (uLayer > 4.5) return mapAms(p);
  // the external spool at the side (bounded on its own)
  vec2 res = uExt.w > 0.0 ? mapExt(p) : vec2(1e5, 0.0);
  float bb = sdBox(p - ${v(0, 260, -40)}, vec3(280.0, 440.0, 260.0));
  if (bb > 20.0) return opU(res, vec2(bb, 0.0));
  float near = sdBox(p - vec3(0.0, 245.0, 15.0), ${v(BODY.hw + 4, 250, BODY.hd + 30)});
  if (near < 20.0) {
    res = opU(res, vec2(sdShell(p), M_ALU));
    // the feet
    vec3 ft = vec3(abs(p.x) - 176.0, p.y, abs(p.z) - 164.0);
    res = opU(res, vec2(rbox(ft, ${v(0, BODY.foot / 2 + 0.5, 0)}, ${v(12, BODY.foot / 2 + 0.5, 12)}, 2.0), M_FOOT));
    // the screen
    res = opU(res, vec2(sdScreen(p), M_BEZEL));
    // the coupler on top
    float cp = extrude(length(p.xz - vec2(${f(COUPLER.x)}, ${f(COUPLER.z)})) - ${f(COUPLER.r)}, p.y, ${f(BODY.h - 2)}, ${f(BODY.h + COUPLER.h)}, 3.0);
    res = opU(res, vec2(cp, M_COUPLER));
  } else res = opU(res, vec2(near, 0.0));
  if (uAms > 0.5) res = opU(res, mapAms(p));
  return res;
}

// ---- the chamber -------------------------------------------------------------------------------------
${TOY_GLSL}

float sdPrint(vec3 p) {
  vec3 q = p - vec3(0.0, uBedY, 0.0);
  float H = max(uPrint.y, 1.0);
  float h = uPrint.x;
  if (uPrint.z < 0.5 || h <= 0.05) return 1e5;
  if (uShape < 3.5) {
    // a toy, scaled to the print's full height, cut off at the height printed so far (each toy lies within
    // 0.34 of its height either side)
    float tb = sdBox(q - vec3(0.0, h * 0.5, 0.0), vec3(0.34 * H, h * 0.5 + 1.0, 0.34 * H));
    if (tb > 8.0) return tb;
    return max(sdToy(q / H, uShape) * H, q.y - h);
  }
  float bb = sdBox(q - vec3(0.0, h * 0.5, 0.0), vec3(70.0, h * 0.5 + 1.0, 70.0));
  if (bb > 8.0) return bb;
  float t = clamp(q.y / H, 0.0, 1.0);
  // a vase: six-sided, twisting as it rises, swelling and narrowing again (squat prints come out broader)
  float a = t * 1.1;
  float c = cos(a);
  float s = sin(a);
  vec2 xz = vec2(c * q.x - s * q.z, s * q.x + c * q.z);
  float r0 = mix(56.0, 36.0, smoothstep(12.0, 70.0, H));
  float r = r0 * (0.8 + 0.3 * sin(3.14159 * min(t * 1.08, 1.0)) - 0.1 * t);
  float side = (sdHex(xz, r - 5.0) - 5.0) * 0.85;
  return max(side, max(-q.y, q.y - h));
}

vec2 mapChamber(vec3 p) {
  // the walls, from inside
  vec2 res = vec2(-sdCavity(p), M_WALL);
  // the waste chute down the back wall, and the auxiliary fan on the left wall
  float chute = rbox(p, vec3(-76.5, 245.0, ${f(CHAMBER.z0 + 8)}), vec3(29.5, 68.0, 10.0), 3.0);
  // its lower left corner cut away on the slant, leaving the spout at its right
  chute = max(chute, min(dot(p.xy - vec2(-105.8, 226.3), vec2(-0.554, -0.832)), -(p.x + 69.3)));
  res = opU(res, vec2(chute, M_WALL2));
  // the dark channel up the back wall behind the middle lead screw
  res = opU(res, vec2(sdBox(p - vec3(0.0, ${f((CHAMBER.y0 + 311) / 2)}, ${f(CHAMBER.z0 + 3)}), vec3(19.0, ${f((311 - CHAMBER.y0) / 2)}, 3.0)), M_WALL2));
  res = opU(res, vec2(rbox(p, vec3(-150.0, 242.0, -20.0), vec3(24.0, 67.0, 60.0), 6.0), M_WALL2));
  // the lead screws, with their mounts top and bottom
${SCREWS.map(([x, z]) => `  {
    vec2 d = p.xz - vec2(${f(x)}, ${f(z)});
    res = opU(res, vec2(max(length(d) - 4.0, abs(p.y - ${f((CHAMBER.y0 + CHAMBER.y1) / 2)}) - ${f((CHAMBER.y1 - CHAMBER.y0) / 2)}), M_STEEL));
    res = opU(res, vec2(extrude(length(d) - 10.0, p.y, ${f(CHAMBER.y1 - 14)}, ${f(CHAMBER.y1)}, 2.0), M_BLACK));
    res = opU(res, vec2(extrude(length(d) - 11.0, p.y, ${f(CHAMBER.y0)}, ${f(CHAMBER.y0 + 12)}, 2.0), M_BLACK));
  }`).join('\n')}
  // the X axis: two carbon rods, the belts, a carriage at each end
${GANTRY.rods.map((y) => `  res = opU(res, vec2(max(length(p.yz - vec2(${f(y)}, ${f(GANTRY.z)})) - 4.2, abs(p.x) - ${f(GANTRY.half)}), M_CARBON));`).join('\n')}
${GANTRY.belts.map((y) => `  res = opU(res, vec2(sdBox(p - vec3(0.0, ${f(y)}, 13.0), vec3(${f(GANTRY.half - 6)}, 4.5, 1.0)), M_BELT));`).join('\n')}
  res = opU(res, vec2(rbox(vec3(abs(p.x), p.y, p.z), vec3(158.0, 364.0, 0.0), vec3(12.0, 30.0, 26.0), 3.0), M_BLACK));
  // the chamber light, under the top at the front left, and the chamber camera in the corner
  res = opU(res, vec2(rbox(p, ${v((LED.x0 + LED.x1) / 2, LED.y, LED.z)}, ${v((LED.x1 - LED.x0) / 2, 3.5, 8)}, 1.5), M_LED));
  res = opU(res, vec2(rbox(p, vec3(-157.0, 386.0, 160.0), vec3(7.0, 7.0, 8.0), 2.0), M_BLACK));
  res = opU(res, vec2(extrude(length(p.xy - vec2(-157.0, 385.0)) - 2.6, p.z, 166.0, 169.0, 0.6), M_LENS));
  // the bed: the plate (and its white front tab) on the heated bed, the frame under it, its nuts on the screws
  vec3 b = p - vec3(0.0, uBedY, 0.0);
  float bed = sdBox(b - vec3(0.0, -14.0, 0.0), vec3(160.0, 20.0, 155.0));
  if (bed < 6.0) {
    res = opU(res, vec2(rbox(b, ${v(0, -PLATE.t / 2, 0)}, ${v(PLATE.half, PLATE.t / 2, PLATE.half)}, 0.5), M_PLATE));
    res = opU(res, vec2(rbox(b, ${v(0, -PLATE.t / 2, PLATE.half + PLATE.tab / 2 - 1)}, ${v(PLATE.half, PLATE.t / 2, PLATE.tab / 2 + 1)}, 0.5), M_TAB));
    res = opU(res, vec2(rbox(b, ${v(0, -PLATE.t - 4, -2)}, ${v(126, 4, 126)}, 1.5), M_HEATBED));
    // the bed's frame: an arm out to each front lead screw (and one to the back one)
    res = opU(res, vec2(rbox(vec3(abs(b.x), b.y, b.z), vec3(137.0, -14.0, 118.0), vec3(17.0, 6.0, 9.0), 2.0), M_BLACK));
    res = opU(res, vec2(rbox(b, vec3(0.0, -18.0, -105.0), vec3(9.0, 7.0, 45.0), 2.0), M_BLACK));
${SCREWS.map(([x, z]) => `    res = opU(res, vec2(extrude(length(b.xz - vec2(${f(x)}, ${f(z)})) - 11.0, b.y, -30.0, -6.0, 2.0), M_BLACK));`).join('\n')}
  } else res.x = min(res.x, bed);
  res = opU(res, vec2(sdPrint(p), M_PRINT));
  return res;
}

// ---- the toolhead ----------------------------------------------------------------------------------
vec2 mapHead(vec3 p) {
  float bb = sdBox(p - vec3(10.0, 360.0, 4.0), vec3(48.0, 50.0, 34.0));
  if (bb > 10.0) return vec2(bb, 0.0);
  // the gray housing, its round fan set into the face
  float hous = rbox(p, ${v(0, (HEAD.y0 + HEAD.y1) / 2, (HEAD.z0 + HEAD.z1) / 2)}, ${v(HEAD.hw, (HEAD.y1 - HEAD.y0) / 2, (HEAD.z1 - HEAD.z0) / 2)}, 5.0);
  float hole = max(length(p.xy - vec2(0.0, ${f(HEAD.fan.y)})) - ${f(HEAD.fan.r)}, ${f(HEAD.z1 - 6)} - p.z);
  vec2 res = vec2(max(hous, -hole), M_HGRAY);
  res = opU(res, vec2(max(length(p.xy - vec2(0.0, ${f(HEAD.fan.y)})) - ${f(HEAD.fan.r - 0.5)}, abs(p.z - ${f(HEAD.z1 - 7)}) - 1.0), M_FAN));
  // the black ducts under it, two of them reaching down beside the nozzle
  res = opU(res, vec2(rbox(p, ${v(0, (HEAD.duct.y0 + HEAD.y0) / 2 + 1, 4)}, ${v(HEAD.duct.hw, (HEAD.y0 - HEAD.duct.y0) / 2 + 1, 24)}, 3.0), M_HBLACK));
  res = opU(res, vec2(rbox(vec3(abs(p.x), p.y, p.z), vec3(13.0, ${f(HEAD.duct.y0 - 1)}, 10.0), vec3(6.0, 4.5, 8.0), 2.0), M_HBLACK));
  // the nozzle
  float k = clamp((p.y - ${f(NOZZLE_Y)}) / 7.0, 0.0, 1.0);
  float noz = max(length(p.xz - vec2(0.0, 6.0)) - mix(0.8, 4.2, k), abs(p.y - ${f(NOZZLE_Y + 4)}) - 4.0);
  res = opU(res, vec2(noz * 0.8, M_NOZZLE));
  // the micro lidar beside the ducts
  res = opU(res, vec2(rbox(p, ${v((HEAD.lidar.x0 + HEAD.lidar.x1) / 2, (HEAD.lidar.y0 + HEAD.lidar.y1) / 2, 14)}, ${v((HEAD.lidar.x1 - HEAD.lidar.x0) / 2, (HEAD.lidar.y1 - HEAD.lidar.y0) / 2, 14)}, 2.0), M_LIDAR));
  return res;
}

${marcher('mBody', 'mapBody', 220)}
${marcher('mIn', 'mapChamber', 180)}
${marcher('mHead', 'mapHead', 120)}

// ---- the studio (outside) --------------------------------------------------------------------------
// A large soft box up and to the left in front, a broad fill from the right, a pale ceiling and walls.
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
  // the studio's walls: pale behind the camera, dimmer behind the printer
  vec3 wall = vec3(0.45, 0.455, 0.465) * (0.55 + 0.45 * smoothstep(-0.6, 0.6, d.z));
  vec3 flr = vec3(0.2, 0.195, 0.19);
  float sky = smoothstep(0.1 - 0.3 * rough, 0.75 + 0.1 * rough, y);
  float gnd = smoothstep(0.0 + 0.2 * rough, -0.2 - 0.3 * rough, y);
  vec3 c = mix(mix(wall, ceilC, sky), flr, gnd);
  // two tall strip lights, one each side and a little in front, that run down the rounded corners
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
  vec3 emit;
};

Mat matDefault() {
  Mat mt;
  mt.alb = vec3(0.05);
  mt.f0 = vec3(0.04);
  mt.rough = 0.45;
  mt.metal = 0.0;
  mt.emit = vec3(0.0);
  return mt;
}

/** Filament: satin plastic in its colour, the windings a fine ribbing across the spool. */
Mat filament(vec3 col, float x) {
  Mat mt = matDefault();
  mt.alb = col * (0.9 + 0.1 * vnoise(vec2(x * 1.3, 0.5)));
  mt.rough = 0.38;
  mt.f0 = vec3(0.045);
  return mt;
}

vec3 spoolCol(float m) {
  if (m == M_FIL0) return uS0;
  if (m == M_FIL1) return uS1;
  if (m == M_FIL2) return uS2;
  if (m == M_FIL3) return uS3;
  return uExt.rgb;
}

/** Shade an opaque point of the body (outside, in the studio). */
vec3 shadeBody(vec3 p, vec3 n, vec3 rd, float m, float pix) {
  vec3 vv = -rd;
  Mat mt = matDefault();
  float aa = max(0.15, pix * length(p - uEye) * 1.2);
  if (m == M_ALU) {
    // the frame: bead-blasted, anodised aluminium, silver
    mt.metal = 1.0;
    mt.f0 = vec3(0.72, 0.73, 0.745) * (0.97 + 0.03 * vnoise(p.xy * 0.9));
    mt.alb = mt.f0;
    mt.rough = 0.38;
  } else if (m == M_FOOT || m == M_PAD) {
    mt.alb = vec3(0.025);
    mt.rough = 0.7;
  } else if (m == M_BEZEL) {
    // the screen: glossy black, its display flush under the glass
    mt.alb = vec3(0.012, 0.013, 0.015);
    mt.rough = 0.08;
    mt.f0 = vec3(0.05);
    vec3 q = toScreen(p);
    if (q.z > ${f(SCREEN.thick - 0.5)}) {
      float dw = sdRRect(vec2(q.x - ${f((SCREEN.x0 + SCREEN.x1) / 2)}, q.y - ${f((SCREEN.y1 - SCREEN.y0) / 2)}), vec2(${f((SCREEN.x1 - SCREEN.x0) / 2 - SCREEN.bezel)}, ${f((SCREEN.y1 - SCREEN.y0) / 2 - SCREEN.bezel)}), 2.0);
      mt.alb = mix(mt.alb, vec3(0.004, 0.005, 0.006), inside(dw, aa));
    }
  } else if (m == M_COUPLER || m == M_FEEDER) {
    mt.alb = vec3(0.78, 0.785, 0.79);
    mt.rough = 0.5;
  } else if (m == M_HUB) {
    mt.alb = vec3(0.06, 0.062, 0.066);
    mt.rough = 0.4;
  } else if (m == M_FEEDTOP || m == M_ROD) {
    mt.alb = vec3(0.03);
    mt.rough = 0.45;
  } else if (m == M_EXTFLANGE) {
    // the external spool's flanges: black plastic, satin
    mt.alb = vec3(0.025, 0.026, 0.028);
    mt.rough = 0.3;
  } else if (m == M_BRASS) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.86, 0.64, 0.3);
    mt.alb = mt.f0;
    mt.rough = 0.35;
  } else if (m == M_PUCK) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.8, 0.81, 0.83);
    mt.alb = mt.f0;
    mt.rough = 0.3;
  } else if (m >= M_FIL0 && m <= M_EXTFIL) {
    mt = filament(spoolCol(m), p.x);
  }
  float ao = mBodyAO(p, n);
  vec3 l = keyDir();
  float sh = dot(n, l) > -0.1 ? mBodyShadow(p + n * 0.6, l, 900.0, 10.0) : 0.0;
  vec3 r = reflect(rd, n);
  // The opening's rounded edges, as on the front picture (its studio lit from below and in front): the
  // bottom and the sides darken into the gap round the door over their last 4 mm or so, and the top stays
  // as light as the face. (The door isn't in the body's distance field, so their reflections can't see it.)
  float seen = 1.0;
  if (m == M_ALU && p.z > ${f(FRONT - 8)}) {
    float e = sdBox2(p.xy - vec2(0.0, ${f((OPENING.y0 + OPENING.y1) / 2)}), vec2(${f(OPENING.x1)}, ${f((OPENING.y1 - OPENING.y0) / 2)}));
    if (e < 6.0) seen = p.y > ${f(OPENING.y1 - 1)} && abs(p.x) < ${f(OPENING.x1 + 1)} ? mix(3.0, 1.0, smoothstep(2.0, 5.6, e)) : mix(0.3, 1.0, smoothstep(0.8, 5.2, e));
  }
  float nv = max(dot(n, vv), 1e-3);
  vec3 F0 = mt.f0;
  vec3 F = F0 + (max(vec3(1.0 - mt.rough), F0) - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
  vec3 E = irradiance(n, ao, sh);
  vec3 col = mt.metal > 0.5 ? vec3(0.0) : mt.alb / 3.14159 * E * (1.0 - F);
  col += F * envRad(r, mt.rough) * clamp(ao * 1.2, 0.0, 1.0) * (0.3 + 0.7 * (1.0 - mt.rough)) * seen;
  col += ggx(n, vv, l, mt.rough, F0) * keyCol() * max(dot(n, l), 0.0) * sh * min(seen * seen, 1.0);
  return col;
}

/** A see-through surface's own light (its reflection and haze) and how much it lets through. */
vec4 shadeClear(vec3 p, vec3 n, vec3 rd, float m) {
  vec3 vv = -rd;
  float nv = abs(dot(n, vv));
  if (dot(n, vv) < 0.0) n = -n;
  float f0 = 0.045;
  float rough = m == M_SMOKE ? 0.14 : m == M_FLANGE ? 0.3 : 0.05;
  float F = f0 + (1.0 - f0) * pow(1.0 - nv, 5.0);
  vec3 refl = F * envRad(reflect(rd, n), rough);
  refl += F * ggx(n, vv, keyDir(), rough, vec3(f0)) * keyCol() * max(dot(n, keyDir()), 0.0);
  // the base's smoked plastic is dark gray, the dome's a lighter smoke; the flanges are frosted
  float T0 = m == M_SMOKE ? 0.42 : m == M_FLANGE ? 0.78 : 0.72;
  vec3 haze = m == M_SMOKE ? vec3(0.03, 0.031, 0.034) : m == M_FLANGE ? vec3(0.14) : vec3(0.022, 0.023, 0.026);
  float T = pow(T0, 1.0 / max(nv, 0.25)) * (1.0 - F);
  refl += haze * irradiance(n, 1.0, 1.0) / 3.14159 * (1.0 - T);
  return vec4(refl, T);
}

// ---- the chamber's light -----------------------------------------------------------------------------
const vec3 LED_P = ${v((LED.x0 + LED.x1) / 2, LED.y - 6, LED.z)};

/** Shade a point inside: lit by the chamber light when it's on, and dimly by the room through the glass. */
vec3 shadeIn(vec3 p, vec3 n, vec3 rd, float m, float pix, bool head) {
  vec3 vv = -rd;
  Mat mt = matDefault();
  float aa = max(0.15, pix * length(p - uEye) * 1.2);
  if (m == M_WALL || m == M_WALL2 || m == M_BLACK || m == M_HBLACK || m == M_LIDAR) {
    mt.alb = m == M_WALL ? vec3(0.04, 0.041, 0.044) : vec3(0.05, 0.051, 0.055);
    mt.rough = 0.55;
    if (m == M_WALL && p.z < ${f(CHAMBER.z0 + 1)} && n.z > 0.5) {
      // the chamber fan's grille in the back wall, at the right
      vec2 g = p.xy - vec2(95.0, 130.0);
      float field = sdBox2(g, vec2(55.0, 70.0));
      vec2 cell = mod(g, 6.0) - 3.0;
      float hole = mix(inside(length(cell) - 1.6, aa), 0.25, smoothstep(0.6, 1.4, aa));
      mt.alb *= 1.0 - 0.45 * hole * inside(field, aa);
    }
    if (m == M_LIDAR && n.z > 0.5) {
      // the lidar's window: a small green glint
      float win = length(p.xy - vec2(${f(HEAD.lidar.x1 - 5)}, ${f(HEAD.lidar.y0 + 6)})) - 1.8;
      mt.emit = vec3(0.05, 0.5, 0.18) * 0.5 * inside(win, aa);
    }
  } else if (m == M_STEEL) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.62, 0.63, 0.64) * (0.8 + 0.2 * step(0.5, fract(p.y * 0.5)));
    mt.alb = mt.f0;
    mt.rough = 0.3;
  } else if (m == M_CARBON) {
    mt.alb = vec3(0.03, 0.031, 0.034);
    mt.rough = 0.25;
    mt.f0 = vec3(0.06);
  } else if (m == M_BELT) {
    mt.alb = vec3(0.022);
    mt.rough = 0.7;
  } else if (m == M_PLATE) {
    // the build plate: light gray, matte and fine-grained, as in Bambu Lab's straight-on picture
    mt.alb = vec3(0.72, 0.725, 0.73) * (0.92 + 0.16 * vnoise(p.xz * 2.0));
    mt.rough = 0.5;
  } else if (m == M_TAB) {
    mt.alb = vec3(0.72, 0.73, 0.74);
    mt.rough = 0.45;
    if (n.y > 0.5 || n.z > 0.5) {
      // its printing, too small to read: a faint line of it
      float pr = sdBox2(vec2(p.x + 40.0, p.z - ${f(PLATE.half + PLATE.tab / 2)}), vec2(80.0, 2.2));
      mt.alb *= 1.0 - 0.35 * inside(pr, aa) * (0.6 + 0.4 * vnoise(vec2(p.x * 0.8, 1.0)));
    }
  } else if (m == M_HEATBED) {
    // the heated bed: an aluminium plate, its edges bare (satin, so lit like a light gray)
    mt.alb = vec3(0.62, 0.625, 0.63);
    mt.f0 = vec3(0.3);
    mt.rough = 0.45;
  } else if (m == M_PRINT) {
    mt.alb = uPrintCol * (0.94 + 0.06 * sin(p.y * 7.85));
    mt.rough = 0.42;
  } else if (m == M_LED) {
    mt.alb = vec3(0.7);
    mt.rough = 0.5;
    if (uLight > 0.5 && n.y < -0.5) mt.emit = vec3(5.5, 5.3, 5.0);
    else if (uLight > 0.5) mt.emit = vec3(1.2);
  } else if (m == M_LENS) {
    mt.alb = vec3(0.004);
    mt.rough = 0.05;
    mt.f0 = vec3(0.06);
  } else if (m == M_HGRAY) {
    // the toolhead's housing: near-white plastic, matte
    mt.alb = vec3(0.6, 0.605, 0.61);
    mt.rough = 0.55;
  } else if (m == M_FAN) {
    vec2 f = p.xy - vec2(0.0, ${f(HEAD.fan.y)});
    float ang = atan(f.y, f.x);
    float blades = 0.5 + 0.5 * sin(ang * 9.0 + length(f) * 0.35);
    mt.alb = vec3(0.012) + vec3(0.02) * blades * smoothstep(5.0, 7.0, length(f));
    mt.rough = 0.5;
  } else if (m == M_NOZZLE) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.55, 0.53, 0.5);
    mt.alb = mt.f0;
    mt.rough = 0.35;
  }
  float ao = head ? mHeadAO(p, n) : mInAO(p, n);
  // the room's light through the door: from the front, a little from above
  vec3 lr = normalize(vec3(0.15, 0.75, 1.0));
  float room = uLight > 0.5 ? 0.7 : 1.6;
  vec3 E = vec3(0.28, 0.285, 0.3) * room * (0.35 + 0.65 * max(dot(n, lr), 0.0)) * ao;
  E += vec3(0.06) * ao;
  vec3 spec = vec3(0.0);
  vec3 F0 = mt.f0;
  if (uLight > 0.5) {
    vec3 l = LED_P - p;
    float dist = length(l);
    l /= dist;
    float sh = dot(n, l) > -0.05 ? (head ? mHeadShadow(p + n * 0.6, l, dist - 6.0, 9.0) : mInShadow(p + n * 0.6, l, dist - 6.0, 9.0)) : 0.0;
    float fall = 1.0 / (1.0 + pow(dist / 240.0, 2.0));
    vec3 lc = vec3(3.6, 3.5, 3.3) * fall;
    E += lc * max(dot(n, l), 0.0) * sh;
    // light bouncing round the black chamber
    E += vec3(0.14) * ao;
    spec += ggx(n, vv, l, mt.rough, F0) * lc * max(dot(n, l), 0.0) * sh;
  }
  float nv = max(dot(n, vv), 1e-3);
  vec3 F = F0 + (max(vec3(1.0 - mt.rough), F0) - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
  vec3 col = mt.metal > 0.5 ? mt.f0 * E * 0.35 : mt.alb * E * (1.0 - F);
  // a dim reflection of the room through the door
  col += F * vec3(0.12) * room * ao * (1.0 - mt.rough);
  col += spec + mt.emit;
  return col;
}

// ---- the floor ---------------------------------------------------------------------------------------
float mapOcc(vec3 p) {
  float d = rbox(p, ${v(0, BODY.h / 2, 0)}, ${v(BODY.hw, BODY.h / 2 - 2, BODY.hd)}, ${f(BODY.r)});
  if (uAms > 0.5) d = min(d, rbox(p, ${v(0, AMS.y0 + (AMS.base + AMS.rim + AMS.dome) / 2, 0)}, ${v(AMS.hw, (AMS.base + AMS.rim + AMS.dome) / 2, AMS.hd)}, 20.0));
  return d;
}
float floorShade(vec3 ro, vec3 rd) {
  if (rd.y >= 0.0) return 0.0;
  float t = -ro.y / rd.y;
  vec3 p = ro + rd * t;
  // soft shadow toward the key light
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
  // the long shadow the key light throws fades out near the printer, before the stage's edge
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
  if (uLayer < 1.5) {
    // the chamber: only what shows through the door's glass
    float zg = ${f(FRONT - DOOR.inset)};
    if (rd.z >= 0.0) {
      gl_FragColor = vec4(0.0);
      return;
    }
    float t0 = (zg - ro.z) / rd.z;
    vec3 g = ro + rd * t0;
    if (abs(g.x) > ${f(OPENING.x1 + 1)} || g.y < ${f(OPENING.y0 - 1)} || g.y > ${f(OPENING.y1 + 1)}) {
      gl_FragColor = vec4(0.0);
      return;
    }
    vec2 h = mIn(ro, rd, t0, t0 + 900.0, pix);
    if (h.y <= 0.0) {
      gl_FragColor = vec4(vec3(0.01), 1.0);
      return;
    }
    vec3 p = ro + rd * h.x;
    vec3 n = mInN(p, max(0.02, pix * h.x * 0.5));
    gl_FragColor = vec4(tonemap(shadeIn(p, n, rd, h.y, pix, false)), 1.0);
    return;
  }
  if (uLayer < 2.5) {
    vec2 h = mHead(ro, rd, 1.0, 9000.0, pix);
    if (h.y <= 0.0) {
      gl_FragColor = vec4(0.0);
      return;
    }
    vec3 p = ro + rd * h.x;
    vec3 n = mHeadN(p, max(0.02, pix * h.x * 0.5));
    gl_FragColor = vec4(tonemap(shadeIn(p, n, rd, h.y, pix, true)), 1.0);
    return;
  }
  // the body, seeing through the AMS's smoked base, its dome and the spools' flanges
  vec3 acc = vec3(0.0);
  float trans = 1.0;
  float t = 1.0;
  for (int k = 0; k < 5; k++) {
    vec2 h = mBody(ro, rd, t, 9000.0, pix);
    if (h.y <= 0.0) break;
    vec3 p = ro + rd * h.x;
    // anything inside the door's opening is the chamber's
    if (p.z < ${f(FRONT - DOOR.inset - 0.5)} && abs(p.x) < ${f(OPENING.x1 + 0.5)} && p.y > ${f(OPENING.y0 - 0.5)} && p.y < ${f(OPENING.y1 + 0.5)}) break;
    vec3 n = mBodyN(p, max(0.02, pix * h.x * 0.5));
    if (h.y == M_SMOKE || h.y == M_CLEAR || h.y == M_FLANGE) {
      vec4 c = shadeClear(p, n, rd, h.y);
      acc += trans * c.rgb;
      trans *= c.a;
      if (trans < 0.02) break;
      t = h.x + min(30.0, 3.6 / max(0.12, abs(dot(rd, n))));
    } else {
      acc += trans * shadeBody(p, n, rd, h.y, pix);
      trans = 0.0;
      break;
    }
  }
  float a = 1.0 - trans;
  if (a <= 0.001) {
    gl_FragColor = vec4(0.0);
    return;
  }
  // premultiplied: what lies behind (the card) shows through what's left
  vec3 c = tonemap(acc / a) * a;
  if (uLayer > 3.5 && uLayer < 4.5) c = mix(c, vec3(1.0, 0.45, 0.35) * a, 0.35);
  gl_FragColor = vec4(c, a);
}
`;

export interface SceneState {
  dark: boolean;
  /** The plate's top (mm above the floor). */
  bedY: number;
  /** Printed height and the print's full height (mm); show the print at all. */
  printH: number;
  printTotal: number;
  print: boolean;
  /** The print's colour (linear RGB 0–1). */
  printCol: [number, number, number];
  /** What's printing: one of the toys, or the vase. */
  shape: PrintShape;
  light: boolean;
  ams: boolean;
  /** The AMS's four spools: colour (linear RGB) and filament radius (0 for an empty slot). */
  spools: Array<{ col: [number, number, number]; r: number }>;
  /** The external spool: colour and filament radius (0: none). */
  ext: { col: [number, number, number]; r: number };
}

export type Layer = 'floor' | 'chamber' | 'head' | 'body' | 'trace' | 'ams';
const LAYER: Record<Layer, number> = { floor: 0, chamber: 1, head: 2, body: 3, trace: 4, ams: 5 };

const scene = new GlScene('bambu', FRAG, ['uDark', 'uLayer', 'uBedY', 'uPrint', 'uPrintCol', 'uShape', 'uLight', 'uAms', 'uS0', 'uS1', 'uS2', 'uS3', 'uSpoolR', 'uExt'] as const);

export const glAvailable = () => scene.available();
export const onRestore = (cb: () => void) => scene.onRestore(cb);

/** Render part of the stage (see GlScene.draw). Returns false when there is no WebGL. */
export function drawScene(cam: Camera, st: SceneState, layer: Layer, region: Region, density: number, out: CanvasRenderingContext2D, dest: Region, clear = true): boolean {
  return scene.draw(
    cam,
    (gl, u) => {
      gl.uniform1f(u.uDark, st.dark ? 1 : 0);
      gl.uniform1f(u.uLayer, LAYER[layer]);
      gl.uniform1f(u.uBedY, st.bedY);
      gl.uniform3f(u.uPrint, st.printH, st.printTotal, st.print ? 1 : 0);
      gl.uniform3f(u.uPrintCol, ...st.printCol);
      gl.uniform1f(u.uShape, SHAPE_CODE[st.shape]);
      gl.uniform1f(u.uLight, st.light ? 1 : 0);
      gl.uniform1f(u.uAms, st.ams ? 1 : 0);
      const sp = (i: number) => st.spools[i] ?? { col: [0.5, 0.5, 0.5] as [number, number, number], r: 0 };
      gl.uniform3f(u.uS0, ...sp(0).col);
      gl.uniform3f(u.uS1, ...sp(1).col);
      gl.uniform3f(u.uS2, ...sp(2).col);
      gl.uniform3f(u.uS3, ...sp(3).col);
      gl.uniform4f(u.uSpoolR, sp(0).r, sp(1).r, sp(2).r, sp(3).r);
      gl.uniform4f(u.uExt, ...st.ext.col, st.ext.r);
    },
    region,
    density,
    out,
    dest,
    clear,
  );
}

/** sRGB hex ("#RRGGBB" or "#RRGGBBAA") to linear RGB 0–1 (gray when it isn't one). */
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
