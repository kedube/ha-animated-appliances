import { CAMERA_GLSL, GlScene, type Region } from '../../shared/gl-scene';
import { f, v3, type Camera } from '../../shared/space';
import { NOISE_GLSL, ROOM_LIGHT_GLSL, SDF_GLSL, roomBackdropGlsl } from '../../shared/room-glsl';
import { GLASS, NA, POWER_AT, TABLE_FRONT, WALL_Z, Z_CASE, Z_FRONT, Z_REAR } from './model';

/**
 * The scene, ray-marched on the GPU: a Marantz NA6006 on the living room's
 * sideboard, against the same wall and in the same light as the Sonos
 * speakers and the Xbox (src/shared/room-glsl.ts).
 *
 * Its metals are lit as metals: they reflect the room rather than scatter
 * it, tinted by their colour (the silver-gold finish's champagne, or black
 * anodising), and how they were finished shapes the reflection. The front
 * panel is brushed side to side, so what it reflects is smeared up and down;
 * the control rings, their buttons and the feet are turned, so theirs is
 * smeared across the turning, which gives turned metal its fan of light and
 * dark; the cheeks are bead blasted, a soft satin; the case is painted. A
 * reflection that looks down sees the sideboard, dark under the player. The
 * display's glass is black and glossy. What's printed on the front, the
 * display's text and the lights are drawn over the picture (render.ts).
 */

const N = NA;
const W = NA.window;
const R = NA.ring;

/** The power button on the left cheek's curve, and the display's leaning glass (model.ts). */
const PW = POWER_AT;
const PW_T = POWER_AT.t;
const G_O = GLASS.o;
const G_UP = GLASS.up;
const G_N = GLASS.n;
const G_LEN = GLASS.len;

const FRAG = () => `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${CAMERA_GLSL}
uniform float uDark;
uniform float uLayer;
uniform float uSS;
uniform float uFinish;

#define M_CASE 1.0
#define M_CHEEK 2.0
#define M_PANEL 3.0
#define M_RING 4.0
#define M_KNOB 5.0
#define M_GLASS 6.0
#define M_SILL 7.0
#define M_FOOT 8.0
#define M_DARK 9.0
#define M_CHROME 10.0
#define M_POCKET 11.0
#define M_POWER 12.0
#define M_GOLD 13.0
#define M_MATTE 14.0

${NOISE_GLSL}

${SDF_GLSL}

const float HX = ${f(N.half)};
const float Y0 = ${f(N.y0)};
const float Y1 = ${f(N.y1)};
const float ZF = ${f(Z_FRONT)};
const float ZC = ${f(Z_CASE)};
const float ZR = ${f(Z_REAR)};
const float PH = ${f(N.panelHalf)};

// ---- shapes ------------------------------------------------------------------------------------------
/** A cylinder along z, radius r, from z0 to z1, its edges rounded by e. */
float cylZ(vec3 q, float r, float z0, float z1, float e) {
  vec2 d = vec2(length(q.xy) - r + e, abs(q.z - (z0 + z1) * 0.5) - (z1 - z0) * 0.5 + e);
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - e;
}
/** A rectangle's distance in 2D, half size b, its corners rounded r. */
float rrect(vec2 q, vec2 b, float r) {
  vec2 d = abs(q) - b + r;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}
/** The same along y (the feet). */
float cylY(vec3 q, float r, float y0, float y1, float e) {
  return cylZ(q.xzy, r, y0, y1, e);
}

/** How far in front of the case a cheek's front is at |x| = ax (cheekFront in model.ts). */
float cheekFront(float ax) {
  if (ax < PH) return ${f(Z_FRONT - Z_CASE)};
  float c = ${f(N.panelHalf + N.notchW - N.notch)};
  if (ax < ${f(N.panelHalf + N.notchW)}) {
    if (ax <= c) return ${f(28.2 - N.notch)};
    float d = ax - c;
    return 28.2 - sqrt(max(0.0, ${f(N.notch * N.notch)} - d * d));
  }
  if (ax < 141.7) return 28.2;
  float u = (ax - 141.7) / 78.0;
  return 28.2 - 24.85 * u * u + 4.32 * u * u * u;
}

/** A cheek: its plan (the curved front, the outer side) extruded up, its top front edge well rounded. */
float mapCheek(vec3 p) {
  float ax = abs(p.x);
  // (beside the panel there's no cheek: its front there is the panel's edge's)
  float ac = max(ax, PH);
  float cf = cheekFront(ac);
  // the front's slope there, to turn the height difference into a distance (steep in the notch's cove: capped)
  float lo = max(ac - 0.6, PH);
  float hi = lo + 1.2;
  float s = min(abs(cheekFront(hi) - cheekFront(lo)) / 1.2, 6.0);
  float front = (p.z - ZC - cf) / sqrt(1.0 + s * s);
  float plan = rinter(front, ax - HX, ${f(N.edgeR + 0.8)});
  plan = max(plan, max(PH - ax, ZC - 1.0 - p.z));
  float d = rinter(plan, p.y - Y1, ${f(N.cheekTopR)});
  return rinter(d, Y0 - p.y, ${f(N.edgeR)});
}

/** The case: the painted cover over the top and sides, from the back to the front's cheeks and panel. */
float mapCase(vec3 p) {
  vec3 c = vec3(0.0, (Y0 + Y1) * 0.5, (ZR + ZC) * 0.5);
  vec3 b = vec3(HX - 0.3, (Y1 - Y0) * 0.5, (ZC - ZR) * 0.5);
  return sdBox(p - c, b - 1.4) - 1.4;
}

/** The front panel and what's set in it (local q: from the panel's middle at the front, y from the table). Returns (distance, material). */
vec2 mapPanel(vec3 p) {
  vec3 q = vec3(p.x, p.y, p.z - ZF);
  vec3 pc = vec3(0.0, (Y0 + Y1) * 0.5, (ZC + ZF) * 0.5 - 0.5);
  float d = sdBox(p - pc, vec3(PH - 0.15, (Y1 - Y0) * 0.5, (ZF - ZC) * 0.5 + 0.5) - 0.6) - 0.6;
  vec2 res = vec2(d, M_PANEL);
  if (q.z < -12.0 || abs(q.x) > PH + 1.0 + max(q.z, 0.0)) return res;

  // the display window: a pocket, its floor a polished chamfer, the glass leaning back in it
  vec3 wc = vec3(0.0, ${f((W.y0 + W.y1) / 2)}, -${f(W.depth / 2)} + 0.4);
  // the opening as Marantz's photo has it (half × y0–y1), its inner corners rounded 0.6 mm
  float pocket = sdBox(q - wc, vec3(${f(W.half - 0.6)}, ${f((W.y1 - W.y0) / 2 - 0.6)}, ${f(W.depth / 2)} + 0.4) - 0.3) - 0.3;
  // the opening's walls are dark, but not within half a millimetre of the face: there the panel's metal, so the
  // front edge doesn't pick up a dotted dark seam
  res = vec2(max(d, -pocket), -pocket > d + 0.1 && q.z < -0.5 ? M_POCKET : M_PANEL);
  // the chamfer and the flat on top of it meet in a soft crease (a sharp one shades as a dotted line at the card's size)
  float sill = smax(((q.y - ${f(W.y0)}) + q.z) * 0.7071, q.y - ${f(W.y0 + W.sill)}, 0.5);
  // it rises from the opening's floor at the panel's face and leans back; below the floor and at its ends it runs
  // on into the panel, a hair behind the face, so the edge where it meets the face has no underside to catch
  sill = max(sill, max(abs(q.x) - ${f(W.half)} - 0.5, max(-q.z - ${f(W.depth)}, max(${f(W.y0 - 2)} - q.y, q.z + 0.02))));
  if (sill < res.x) res = vec2(sill, M_SILL);
  vec3 g = p - ${v3(G_O)};
  vec3 gq = vec3(g.x, dot(g, ${v3(G_UP)}) - ${f(G_LEN / 2)}, dot(g, ${v3(G_N)}) + 1.5);
  float glass = sdBox(gq, vec3(${f(W.half - 1.6)}, ${f(G_LEN / 2)}, 1.5) - 0.35) - 0.35;
  if (glass < res.x) res = vec2(glass, M_GLASS);

  // the two control rings and their centre buttons, each in a groove cut round it
  vec3 rq = vec3(abs(q.x) - ${f(R.x)}, q.y - ${f(R.y)}, q.z);
  float rr = length(rq.xy);
  // (each part only near it: the region grows in front of the panel, so a step can't overshoot into it)
  float zf = max(q.z, 0.0);
  if (rr < ${f(R.r + 3)} + zf) {
    res.x = max(res.x, -cylZ(rq, ${f(R.r + R.groove)}, -${f(R.groove)}, 5.0, 0.2));
    float ring = cylZ(rq, ${f(R.r)}, -3.0, ${f(R.proud)}, 0.25);
    // the bevel round its face
    ring = max(ring, (rr + rq.z - ${f(R.r + R.proud - 1.0)}) * 0.7071);
    // the gap round the centre button
    ring = max(ring, -cylZ(rq, ${f(R.button + R.gap)}, -0.6, 6.0, 0.15));
    if (ring < res.x) res = vec2(ring, M_RING);
    // the centre button: a shallow dome
    float but = max(rr - ${f(R.button)}, length(rq - vec3(0.0, 0.0, ${f(R.proud + 0.5)} - 34.0)) - 34.0);
    but = max(but, -rq.z - 3.0);
    if (but < res.x) res = vec2(but, M_KNOB);
  }

  // BACK and INPUT
  vec3 bq = vec3(q.x - ${f(N.back.x)}, q.y - ${f(N.back.y)}, q.z);
  if (abs(q.y - ${f(N.back.y)}) < 6.0 + zf && q.x < -75.0 + zf) {
    bq.x = q.x < ${f((N.back.x + N.input.x) / 2)} ? q.x - ${f(N.back.x)} : q.x - ${f(N.input.x)};
    res.x = max(res.x, -cylZ(bq, ${f(N.back.bezel)}, -0.7, 4.0, 0.15));
    float b = max(length(bq.xy) - ${f(N.back.r)}, length(bq - vec3(0.0, 0.0, 1.1 - 6.0)) - 6.0);
    b = max(b, -bq.z - 2.0);
    if (b < res.x) res = vec2(b, M_KNOB);
    float bez = max(cylZ(bq, ${f(N.back.bezel)}, -2.0, 0.1, 0.2), -cylZ(bq, ${f(N.back.r + 0.25)}, -3.0, 2.0, 0.1));
    if (bez < res.x) res = vec2(bez, M_CHROME);
  }

  // the USB port: the plated shell in the panel's opening, its front edge flared out 45° to the opening's
  // edge (lit along the bottom, where it faces up), the black tongue across its top half with the long pins
  // (1 and 4) showing under its front edge, and the shell's latch springs on its floor
  vec3 uq = vec3(q.x - ${f(N.usb.x)}, q.y - ${f(N.usb.y)}, q.z);
  if (abs(uq.x) < 9.0 + zf && abs(uq.y) < 6.0 + zf) {
    float ui = rrect(uq.xy, vec2(${f(N.usb.inW / 2)}, ${f(N.usb.inH / 2)}), 0.6);
    float fl = ${f((N.usb.w - N.usb.inW) / 2)};
    float hole = min(max(ui, -uq.z - 9.0), (ui - uq.z - fl) * 0.7071);
    if (-hole > res.x) res = vec2(-hole, uq.z < -6.0 ? M_DARK : M_CHROME);
    float tongue = sdBox(uq - vec3(0.0, ${f(N.usb.tongue / 2)}, -${f(N.usb.tongueIn)} - 4.0), vec3(${f(N.usb.inW / 2 - 0.65)}, ${f(N.usb.tongue / 2)}, 4.0) - 0.2) - 0.2;
    if (tongue < res.x) res = vec2(tongue, M_DARK);
    vec3 pq = vec3(abs(uq.x) - 3.5, uq.y + 0.1, uq.z + ${f(N.usb.tongueIn + 1.15)});
    float pins = sdBox(pq, vec3(0.45, 0.2, 1.1));
    if (pins < res.x) res = vec2(pins, M_GOLD);
    vec3 sq = vec3(abs(uq.x) - 3.4, uq.y + ${f(N.usb.inH / 2)}, uq.z + 2.3);
    float spring = sdBox(sq, vec3(0.6, 0.3, 1.0) - 0.25) - 0.25;
    if (spring < res.x) res = vec2(spring, M_CHROME);
  }

  // PHONES: the panel's hole, the black rubber grommet in it, and in that the socket's chromed tube, its lip
  // rounded (bright where it faces the light, dark where it faces away), down to the black insert with the
  // plug's hole
  vec3 hq = vec3(q.x - ${f(N.phones.x)}, q.y - ${f(N.phones.y)}, q.z);
  if (length(hq.xy) < 8.0 + zf) {
    vec2 rz = vec2(length(hq.xy), hq.z);
    float cut = cylZ(hq, ${f(N.phones.hole)}, -9.0, 4.0, 0.12);
    if (-cut > res.x) res = vec2(-cut, M_PANEL);
    float grom = rrect(rz - vec2(${f((N.phones.hole + N.phones.tube) / 2)}, -1.6), vec2(${f((N.phones.hole - N.phones.tube) / 2)}, 1.3), 0.25);
    if (grom < res.x) res = vec2(grom, M_DARK);
    float lipR = ${f((N.phones.tube - N.phones.r) / 2)};
    // (its lip half a millimetre proud of the face, as in close photos)
    float tube = length(rz - vec2(${f((N.phones.tube + N.phones.r) / 2)}, 0.5 - lipR)) - lipR;
    tube = min(tube, rrect(rz - vec2(${f((N.phones.tube + N.phones.r) / 2)}, -2.4 - lipR * 0.5), vec2(lipR, 2.4 - lipR * 0.5), 0.05));
    if (tube < res.x) res = vec2(tube, M_CHROME);
    // the insert behind the tube, the plug's hole in it 8 mm deep (deeper, a ray straight down it runs out
    // of steps: a see-through dot)
    float ins = max(cylZ(hq, ${f(N.phones.hole)}, -9.0, -3.6, 0.0), -cylZ(hq, ${f(N.phones.r - 0.05)}, -8.0, 0.0, 0.15));
    if (ins < res.x) res = vec2(ins, M_DARK);
  }

  // LEVEL: the panel's hole, its edge a polished bevel down to a well with a black floor, a domed, chromed
  // flange filling most of the well, and the knob on that, turned, its face bead blasted
  vec3 kq = vec3(q.x - ${f(N.level.x)}, q.y - ${f(N.level.y)}, q.z);
  if (length(kq.xy) < 9.0 + zf) {
    float kr = length(kq.xy);
    float well = min(max(kr - ${f(N.level.well)}, -kq.z - ${f(N.level.deep)}), (kr - ${f(N.level.well)} - (kq.z + ${f(N.level.bevel)}) * ${f((N.level.hole - N.level.well) / N.level.bevel)}) * ${f(1 / Math.hypot(1, (N.level.hole - N.level.well) / N.level.bevel))});
    if (-well > res.x) res = vec2(-well, kq.z > -${f(N.level.bevel)} - 0.05 ? M_CHROME : kq.z < -${f(N.level.deep)} + 0.05 ? M_DARK : M_POCKET);
    float fla = cylZ(kq, ${f(N.level.flange)}, -${f(N.level.deep)} - 1.0, -${f(N.level.flangeIn)}, 0.9);
    if (fla < res.x) res = vec2(fla, M_CHROME);
    float knob = cylZ(kq, ${f(N.level.r)}, -${f(N.level.deep)}, ${f(N.level.h)}, 0.35);
    if (knob < res.x) res = vec2(knob, kq.z > ${f(N.level.h - 0.2)} && kr < ${f(N.level.r - 0.3)} ? M_MATTE : M_KNOB);
  }
  return res;
}

/** The power button on the left cheek: its collar and the domed button. */
vec2 mapPower(vec3 p) {
  vec3 q = p - ${v3(PW.p)};
  vec3 l = vec3(dot(q, ${v3(PW_T)}), q.y, dot(q, ${v3(PW.n)}));
  float rr = length(l.xy);
  // away from it, a bound on the distance (never under 1 mm there)
  if (rr > ${f(N.power.ring + 2)} || abs(l.z) > 4.0) return vec2(max(rr - ${f(N.power.ring + 1)}, abs(l.z) - 3.0), M_POWER);
  float col = max(cylZ(l, ${f(N.power.ring)}, -3.0, 1.0, 0.3), (rr + l.z - ${f(N.power.ring + 1 - 1.1)}) * 0.7071);
  col = max(col, -cylZ(l, ${f(N.power.r + 0.35)}, -0.8, 3.0, 0.1));
  vec2 res = vec2(col, M_CHROME);
  float but = max(rr - ${f(N.power.r)}, length(l - vec3(0.0, 0.0, 1.5 - 30.0)) - 30.0);
  but = max(but, -l.z - 3.0);
  if (but < res.x) res = vec2(but, M_POWER);
  return res;
}

/** The feet: turned discs under dark collars, at x = ±${N.foot.x}. */
float mapFeet(vec3 p, out float collar) {
  float zA = ${f(N.foot.zs[0])};
  float zB = ${f(N.foot.zs[1])};
  vec3 q = vec3(abs(p.x) - ${f(N.foot.x)}, p.y, p.z - (p.z > (zA + zB) * 0.5 ? zB : zA));
  float foot = cylY(q, ${f(N.foot.r)}, 0.0, ${f(N.foot.h)}, 0.9);
  collar = cylY(q, ${f(N.foot.collar)}, ${f(N.foot.h - 1)}, Y0 + 1.0, 0.4);
  return foot;
}

/** Distance to the player and its material. */
vec2 mapObj(vec3 p) {
  float collar;
  float feet = mapFeet(p, collar);
  vec2 res = vec2(feet, M_FOOT);
  if (collar < res.x) res = vec2(collar, M_DARK);
  // below the body only the feet: the body is at least this far
  if (p.y < Y0 - 3.0) {
    res.x = min(res.x, Y0 - 0.5 - p.y);
    return res;
  }
  float cs = mapCase(p);
  if (cs < res.x) res = vec2(cs, M_CASE);
  if (p.z > ZC - 3.0) {
    // the cheeks beside the panel, and the panel between them: each also looked at in front of the
    // other's edge, out to as far as the point is in front, so the field never overstates a distance
    float ahead = max(p.z - ZF + 1.0, 0.0);
    if (abs(p.x) > PH - 1.0 - ahead) {
      float ch = mapCheek(p);
      if (ch < res.x) res = vec2(ch, M_CHEEK);
      if (p.x < 0.0) {
        vec2 pw = mapPower(p);
        if (pw.x < res.x) res = pw;
      }
    }
    if (abs(p.x) < PH + 1.0 + ahead) {
      vec2 pn = mapPanel(p);
      if (pn.x < res.x) res = pn;
    }
  }
  return res;
}

vec3 calcNormal(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * mapObj(p + k.xyy * e).x + k.yyx * mapObj(p + k.yyx * e).x + k.yxy * mapObj(p + k.yxy * e).x + k.xxx * mapObj(p + k.xxx * e).x);
}

/** Ray march; returns (t, material), material 0 for a miss. */
vec2 march(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  vec3 bmin = vec3(-HX - 1.0, -0.5, ZR - 1.0);
  vec3 bmax = vec3(HX + 1.0, Y1 + 1.0, ZF + ${f(N.level.h + 1)});
  vec3 inv = 1.0 / rd;
  vec3 t0 = (bmin - ro) * inv;
  vec3 t1 = (bmax - ro) * inv;
  vec3 tlo = min(t0, t1);
  vec3 thi = max(t0, t1);
  float tin = max(max(tlo.x, tlo.y), tlo.z);
  float tout = min(min(thi.x, thi.y), thi.z);
  if (tout < max(tin, tmin)) return vec2(-1.0, 0.0);
  float t = max(tmin, tin);
  tmax = min(tmax, tout + 1.0);
  vec2 h = vec2(1e5, 0.0);
  for (int i = 0; i < 220; i++) {
    vec3 p = ro + rd * t;
    h = mapObj(p);
    float eps = max(0.006, pix * t * 0.5);
    if (abs(h.x) < eps) return vec2(t, h.y);
    t += h.x > 0.0 ? max(h.x * 0.85, eps * 0.5) : h.x * 0.85;
    if (t > tmax) return vec2(-1.0, 0.0);
  }
  return h.x < 1.0 && h.x > -0.5 ? vec2(t, h.y) : vec2(-1.0, 0.0);
}

float softShadow(vec3 ro, vec3 rd, float k) {
  float res = 1.0;
  float t = 0.3;
  for (int i = 0; i < 128; i++) {
    float h = mapObj(ro + rd * t).x;
    res = min(res, k * h / t);
    if (res < 0.002) return 0.0;
    t += clamp(h, 0.15, 12.0);
    if (t > 1400.0) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 6; i++) {
    float hh = 0.4 + 2.6 * float(i) * float(i) * 0.5;
    float d = mapObj(p + n * hh).x;
    occ += max(hh - d, 0.0) * sca;
    sca *= 0.62;
  }
  return clamp(1.0 - 0.06 * occ, 0.0, 1.0);
}

${ROOM_LIGHT_GLSL}

${roomBackdropGlsl(TABLE_FRONT, WALL_Z)}

// ---- what the metals see -------------------------------------------------------------------------------
/**
 * The light reaching p from direction d: the sideboard's top when d looks
 * down at it (dark under the player and round its feet), else the room.
 */
vec3 envAt(vec3 p, vec3 d, float rough) {
  if (d.y < -0.02) {
    float t = -p.y / d.y;
    vec3 h = p + d * t;
    if (h.z < ${f(TABLE_FRONT)} && h.z > ${f(WALL_Z)}) {
      vec3 sky = uDark > 0.5 ? vec3(0.03, 0.033, 0.045) : vec3(0.74, 0.74, 0.76);
      float under = 1.0;
      vec2 bd = max(abs(h.xz - vec2(0.0, (ZF + ZR) * 0.5)) - vec2(HX, (ZF - ZR) * 0.5), 0.0);
      under = 0.08 + 0.92 * smoothstep(0.0, 70.0, length(bd));
      vec3 e = (sky + keyCol() * max(gKeyDir.y, 0.0)) * under;
      vec3 wood = woodAlbedo(h.xz) / 3.14159 * e;
      // the far wood fades into the room as the reflection blurs
      return mix(wood, envRad(d, rough), smoothstep(0.0, 0.8, rough) * 0.5);
    }
  }
  return envRad(d, rough);
}

/**
 * A brushed or turned finish's reflection: the room seen with the normal
 * swung about \`axis\` (along the grooves) by up to ±spread, weighted to the
 * middle, which smears it across the grooves.
 */
vec3 grooveEnv(vec3 p, vec3 rd, vec3 n, vec3 axis, float spread, float rough) {
  vec3 acc = vec3(0.0);
  float ws = 0.0;
  vec3 side = normalize(cross(axis, n));
  for (int i = 0; i < 9; i++) {
    float s = (float(i) - 4.0) / 4.0;
    float a = s * spread;
    vec3 nb = normalize(n * cos(a) + side * sin(a));
    vec3 r = reflect(rd, nb);
    if (dot(r, n) < 0.0) r = reflect(r, n);
    float w = exp(-2.2 * s * s);
    acc += envAt(p, r, rough) * w;
    ws += w;
  }
  return acc / ws;
}

/** The key light's highlight on a brushed or turned finish: anisotropic GGX, rough \`ax\` along the grooves, \`ay\` across. */
vec3 keySpecAniso(vec3 n, vec3 v, vec3 t, float ax, float ay, vec3 F0) {
  vec3 l = gKeyDir;
  vec3 h = normalize(l + v);
  float nl = max(dot(n, l), 0.0);
  float nv = max(dot(n, v), 1e-3);
  vec3 b = normalize(cross(n, t));
  vec3 tt = cross(b, n);
  float th = dot(tt, h) / ax;
  float bh = dot(b, h) / ay;
  float nh = dot(n, h);
  float den = th * th + bh * bh + nh * nh;
  float D = 1.0 / (3.14159 * ax * ay * den * den);
  float k = max(ax, ay) * 0.5;
  float G = (nl / (nl * (1.0 - k) + k)) * (nv / (nv * (1.0 - k) + k));
  vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - dot(h, v), 0.0, 1.0), 5.0);
  return F * (D * G / (4.0 * nv + 1e-3)) * nl;
}

vec3 fresnelR(vec3 F0, float nv) {
  return F0 + (1.0 - F0) * pow(1.0 - nv, 5.0);
}

vec3 shadeObj(vec3 p, vec3 n, vec3 rd, float m, float fp) {
  setKey(p);
  vec3 v = -rd;
  float nv = max(dot(n, v), 1e-3);
  float ao = calcAO(p, n);
  float sh = softShadow(p + n * 0.25, gKeyDir, uDark > 0.5 ? 12.0 : 9.0);
  bool black = uFinish > 0.5;
  // champagne aluminium (the silver-gold finish: in Marantz's photo hardly warmer than silver,
  // R:G:B 1.04 : 1 : 0.96) and black anodising
  vec3 champ = vec3(0.8, 0.745, 0.68);
  vec3 anod = vec3(0.045, 0.045, 0.05);
  vec3 silver = vec3(0.9, 0.89, 0.86);

  if (m == M_CASE) {
    // painted steel: a satin coat over the colour
    vec3 alb = black ? vec3(0.012, 0.012, 0.013) : vec3(0.43, 0.418, 0.38);
    float rough = 0.42;
    vec3 F0 = vec3(0.045);
    vec3 col = alb / 3.14159 * irradiance(n, ao, sh);
    col += keySpec(n, v, rough, F0) * keyCol() * sh;
    col += fresnelR(F0, nv) * (1.0 - rough) * envAt(p, reflect(rd, n), rough) * ao * 0.8;
    return col;
  }
  if (m == M_DARK || m == M_POCKET) {
    // black plastic, and the window's pocket (dark, in its own shade)
    vec3 alb = m == M_DARK ? vec3(0.018) : (black ? vec3(0.02) : vec3(0.06, 0.055, 0.05));
    vec3 col = alb / 3.14159 * irradiance(n, ao, sh) * ao;
    col += fresnelR(vec3(0.04), nv) * envAt(p, reflect(rd, n), 0.5) * ao * ao * 0.35;
    return col;
  }
  if (m == M_GLASS) {
    // the display's glass: black, glossy, the room in it as a dark mirror
    vec3 F0 = vec3(0.045);
    vec3 r = reflect(rd, n);
    vec3 col = vec3(0.0016, 0.0017, 0.002) * irradiance(n, ao, sh);
    // its top edge sits in the window's shadow: only its face mirrors the room above (a lit edge, a fraction
    // of a pixel wide on the card, breaks up into dashes)
    float face = n.y > 0.2 ? mix(0.08, 1.0, smoothstep(0.9, 0.99, dot(n, ${v3(G_N)}))) : 1.0;
    col += fresnelR(F0, nv) * envAt(p, r, 0.05) * mix(0.35, 1.0, ao) * face;
    col += keySpec(n, v, 0.06, F0) * keyCol() * sh * face;
    return col;
  }

  // metals: the tint, how rough, and the grooves (their direction, and how far they swing the reflection)
  vec3 F0 = silver;
  float rough = 0.2;
  vec3 axis = vec3(1.0, 0.0, 0.0);
  float spread = 0.0;
  float ax = 0.2;
  float ay = 0.2;
  float grain = 0.0;
  // anodising scatters some light back whichever way it's seen: a diffuse share
  float diff = 0.0;
  if (m == M_PANEL) {
    // brushed side to side: hairlines along x, the reflection smeared up and down
    F0 = black ? anod : champ;
    float streak = fbm2(vec2(p.x * 0.012, p.y * 3.1)) - 0.5;
    float fine = vnoise(vec2(p.x * 0.05, p.y * 22.0)) - 0.5;
    grain = streak * 0.1 + fine * 0.06;
    F0 *= 1.0 + grain;
    rough = 0.16;
    axis = vec3(1.0, 0.0, 0.0);
    spread = 0.42;
    ax = 0.07;
    ay = 0.42;
    diff = 0.14;
  } else if (m == M_CHEEK) {
    F0 = black ? anod * 1.1 : champ * vec3(0.99, 1.0, 1.03);
    F0 *= 1.0 + (vnoise(p.xy * 2.3 + p.z) - 0.5) * 0.05;
    rough = 0.46;
    ax = 0.46;
    ay = 0.46;
    diff = 0.3;
  } else if (m == M_SILL) {
    F0 = black ? anod * 1.3 : champ;
    rough = 0.08;
    axis = vec3(1.0, 0.0, 0.0);
    spread = 0.12;
    ax = 0.05;
    ay = 0.14;
  } else if (m == M_RING || m == M_KNOB || m == M_POWER || m == M_FOOT) {
    // turned: grooves round the axis, the reflection smeared across them
    vec3 c;
    vec3 ax3;
    if (m == M_FOOT) {
      ax3 = vec3(0.0, 1.0, 0.0);
      float zA = ${f(N.foot.zs[0])};
      float zB = ${f(N.foot.zs[1])};
      c = vec3(sign(p.x) * ${f(N.foot.x)}, p.y, p.z > (zA + zB) * 0.5 ? zB : zA);
    } else if (m == M_POWER) {
      ax3 = ${v3(PW.n)};
      c = ${v3(PW.p)};
    } else {
      ax3 = vec3(0.0, 0.0, 1.0);
      vec2 cc = p.y > 60.0 ? vec2(sign(p.x) * ${f(R.x)}, ${f(R.y)}) : p.x > 100.0 ? vec2(${f(N.level.x)}, ${f(N.level.y)}) : p.x < ${f((N.back.x + N.input.x) / 2)} ? vec2(${f(N.back.x)}, ${f(N.back.y)}) : vec2(${f(N.input.x)}, ${f(N.input.y)});
      c = vec3(cc, ZF);
    }
    vec3 rad = p - c;
    rad -= ax3 * dot(rad, ax3);
    float rl = length(rad);
    vec3 tang = rl > 0.05 ? normalize(cross(ax3, rad / rl)) : vec3(1.0, 0.0, 0.0);
    axis = tang;
    spread = m == M_FOOT ? 0.3 : 0.5;
    rough = m == M_FOOT ? 0.12 : 0.1;
    ax = 0.05;
    ay = m == M_FOOT ? 0.3 : 0.45;
    // the black finish's rings, buttons and power button are anodised, but a ring's bevel is cut through to bare metal
    bool bare = m == M_FOOT || !black || (m == M_RING && dot(n, vec3(0.0, 0.0, 1.0)) < 0.93 && rl > ${f(R.r - 1.6)});
    F0 = bare ? silver : anod * 1.4;
    if (m == M_POWER && !black) F0 = champ * 1.04;
    // turning marks: faint rings
    F0 *= 1.0 + (vnoise(vec2(rl * 7.0, 0.5)) - 0.5) * 0.08;
    if (m == M_FOOT && p.y > ${f(N.foot.h - 1.2)}) F0 *= 0.85;
  } else if (m == M_CHROME) {
    // chrome and nickel plating (the same parts on both finishes) reflect about 60–65 % of the light
    F0 = vec3(0.64, 0.64, 0.65);
    rough = 0.07;
    ax = 0.07;
    ay = 0.07;
  } else if (m == M_GOLD) {
    // gold plating (the USB port's pins)
    F0 = vec3(0.95, 0.72, 0.36);
    rough = 0.2;
    ax = 0.2;
    ay = 0.2;
  } else if (m == M_MATTE) {
    // the LEVEL knob's bead-blasted face: aluminium (or black anodising) scattering most of the light
    F0 = black ? anod * 1.4 : silver * 0.22;
    rough = 0.55;
    ax = 0.55;
    ay = 0.55;
    diff = 0.5;
  }

  vec3 Fr = fresnelR(F0, nv);
  vec3 env = spread > 0.0 ? grooveEnv(p, rd, n, axis, spread, rough) : envAt(p, reflect(rd, n), rough);
  // the room reaches into hollows less, and the key's shadow darkens what it lights
  vec3 col = Fr * env * mix(ao, 1.0, 0.25) * mix(0.55, 1.0, sh) * (1.0 - diff);
  col += (spread > 0.0 ? keySpecAniso(n, v, axis, ax, ay, F0) : keySpec(n, v, rough, F0)) * keyCol() * sh * (1.0 - diff);
  col += F0 * diff / 3.14159 * irradiance(n, ao, sh);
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
  vec2 h = march(ro, rd, 1.0, 9000.0, pix);
  if (h.y <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  // mask layer: the silhouette alone (fitting cameras to photos)
  if (uLayer > 2.5) {
    gl_FragColor = vec4(1.0);
    return;
  }
  vec3 p = ro + rd * h.x;
  float fp = max(pix * h.x, 0.02);
  vec3 n = calcNormal(p, max(0.015, fp * 0.35));
  vec3 c = tonemap(shadeObj(p, n, rd, h.y, fp));
  // trace layer: tinted, for laying over the reference photos
  if (uLayer > 1.5) c = mix(c, vec3(1.0, 0.45, 0.35), 0.35);
  gl_FragColor = vec4(c, 1.0);
}
`;

export type Finish = 'silver_gold' | 'black';

export interface SceneState {
  dark: boolean;
  finish: Finish;
}

export type Layer = 'backdrop' | 'objects' | 'trace' | 'mask';

const scene = new GlScene('marantz', FRAG, ['uDark', 'uLayer', 'uSS', 'uFinish'] as const);

export const glAvailable = () => scene.available();
export const onRestore = (cb: () => void) => scene.onRestore(cb);

/** Render part of the stage (see GlScene.draw). Returns false when there is no WebGL. */
export function drawScene(
  cam: Camera,
  st: SceneState,
  layer: Layer,
  region: Region,
  density: number,
  out: CanvasRenderingContext2D,
  dest: Region,
  clear = true,
): boolean {
  return scene.draw(
    cam,
    (gl, u) => {
      gl.uniform1f(u.uDark, st.dark ? 1 : 0);
      gl.uniform1f(u.uLayer, layer === 'backdrop' ? 0 : layer === 'objects' ? 1 : layer === 'trace' ? 2 : 3);
      gl.uniform1f(u.uSS, Math.max(1, (region.w * density) / dest.w));
      gl.uniform1f(u.uFinish, st.finish === 'black' ? 1 : 0);
    },
    region,
    density,
    out,
    dest,
    clear,
  );
}
