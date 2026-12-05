import { f } from './space';

/**
 * GLSL for the scenes set in the living room (the Sonos speakers, the Xbox):
 * the same sideboard, wall and light in each, so cards side by side on a
 * dashboard look like one room.
 */

/** Value noise and its fractal sum, in 2D. */
export const NOISE_GLSL = `// ---- noise ---------------------------------------------------------------------------------------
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
float fbm2(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.4);
    a *= 0.5;
  }
  return s;
}`;

/** Distance-field primitives: a box, smooth union and intersection, and an intersection whose edge is rounded. */
export const SDF_GLSL = `// ---- distance primitives -------------------------------------------------------------------------
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
float smax(float a, float b, float k) {
  return -smin(-a, -b, k);
}
/** Intersection with the edge rounded to radius r. */
float rinter(float a, float b, float r) {
  vec2 u = max(vec2(r + a, r + b), vec2(0.0));
  return min(-r, max(a, b)) + length(u);
}`;

/**
 * The room's light: by day a soft window up to the left and in front, a broad
 * fill, the ceiling and the floor's bounce; at night a lamp up to the right.
 * Needs the uniform uDark; call setKey(p) before lighting a point.
 */
export const ROOM_LIGHT_GLSL = `// ---- the room's light --------------------------------------------------------------------------------
vec3 gKeyDir;
float gKeyAtt;
const vec3 LAMP = vec3(520.0, 620.0, 380.0);
void setKey(vec3 p) {
  if (uDark > 0.5) {
    vec3 d = LAMP - p;
    float r = length(d);
    gKeyDir = d / r;
    float r0 = length(LAMP);
    gKeyAtt = (r0 * r0) / (r * r);
  } else {
    // a soft window up to the left and in front
    gKeyDir = normalize(vec3(-0.42, 0.72, 0.55));
    gKeyAtt = 1.0;
  }
}
vec3 keyCol() {
  return (uDark > 0.5 ? vec3(2.2, 1.85, 1.45) : vec3(2.45, 2.42, 2.36)) * gKeyAtt;
}
vec3 fillDir() {
  return uDark > 0.5 ? normalize(vec3(-0.7, 0.3, 0.65)) : normalize(vec3(0.75, 0.25, 0.6));
}
vec3 fillCol() {
  return uDark > 0.5 ? vec3(0.05, 0.06, 0.09) : vec3(0.5, 0.51, 0.53);
}
/** Light arriving from direction d (the room in a reflection); rough blurs it. */
vec3 envRad(vec3 d, float rough) {
  vec3 ceilC = uDark > 0.5 ? vec3(0.03, 0.032, 0.042) : vec3(0.93, 0.93, 0.95);
  vec3 wall = uDark > 0.5 ? vec3(0.03, 0.028, 0.027) : vec3(0.5, 0.49, 0.47);
  vec3 flr = uDark > 0.5 ? vec3(0.018, 0.014, 0.011) : vec3(0.26, 0.21, 0.16);
  float sky = smoothstep(0.2 - 0.3 * rough, 0.85 + 0.1 * rough, d.y);
  float gnd = smoothstep(0.05 + 0.2 * rough, -0.15 - 0.3 * rough, d.y);
  vec3 c = mix(mix(wall, ceilC, sky), flr, gnd);
  float w = 0.012 + 0.35 * rough * rough;
  c += keyCol() * smoothstep(0.982 - w * 1.2, 0.986, dot(d, gKeyDir)) * (1.0 / (1.0 + 40.0 * rough * rough)) * 6.0;
  c += fillCol() * smoothstep(0.7 - 0.3 * rough, 0.95, dot(d, fillDir())) * 1.5;
  return c;
}
vec3 irradiance(vec3 n, float ao, float sh) {
  vec3 ceilC = uDark > 0.5 ? vec3(0.03, 0.033, 0.045) : vec3(0.74, 0.74, 0.76);
  vec3 grnd = uDark > 0.5 ? vec3(0.02, 0.016, 0.012) : vec3(0.3, 0.25, 0.2);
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
  float D = a2 / (3.14159 * dd * dd);
  float kk = a * 0.5;
  float G = (nl / (nl * (1.0 - kk) + kk)) * (nv / (nv * (1.0 - kk) + kk));
  vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - dot(hv, v), 0.0, 1.0), 5.0);
  return F * (D * G / (4.0 * nv + 1e-3)) * nl;
}`;

/**
 * The room round the object, and the tonemapping: a wooden sideboard (its top
 * at y = 0, its front edge at z = tableFront) against a painted wall (at
 * z = wallZ). Needs the light, the noise, and the scene's own calcAO(p, n) and
 * softShadow(ro, rd, k), which darken the sideboard round the object and cast
 * its shadow.
 */
export function roomBackdropGlsl(tableFront: number, wallZ: number): string {
  return `// ---- the room ----------------------------------------------------------------------------------------
vec3 woodAlbedo(vec2 xz) {
  // oak: long grain along x, a few darker streaks, the odd fleck
  float g = fbm2(vec2(xz.x * 0.004, xz.y * 0.09));
  float streak = smoothstep(0.45, 0.8, fbm2(vec2(xz.x * 0.0015 + 3.0, xz.y * 0.035)));
  float fleck = vnoise(vec2(xz.x * 0.08, xz.y * 0.6));
  vec3 base = uDark > 0.5 ? vec3(0.17, 0.105, 0.065) : vec3(0.5, 0.36, 0.22);
  return base * (0.82 + 0.3 * g - 0.12 * streak + 0.05 * fleck);
}
vec3 wallAlbedo(vec2 xy) {
  float m = fbm2(xy * 0.003);
  vec3 base = uDark > 0.5 ? vec3(0.16, 0.16, 0.165) : vec3(0.7, 0.69, 0.67);
  return base * (0.95 + 0.06 * m);
}

vec3 shadeBackdrop(vec3 ro, vec3 rd) {
  // the sideboard's top (y = 0, to its front edge), its front edge, and the wall behind
  float tT = rd.y < 0.0 ? -ro.y / rd.y : 1e9;
  vec3 pT = ro + rd * tT;
  if (pT.z > ${f(tableFront)}) tT = 1e9;
  float tE = rd.z < 0.0 ? (${f(tableFront)} - ro.z) / rd.z : 1e9;
  vec3 pE = ro + rd * tE;
  if (pE.y > 0.0) tE = 1e9;
  float tW = rd.z < 0.0 ? (${f(wallZ)} - ro.z) / rd.z : 1e9;
  float t = min(tT, min(tE, tW));
  if (t > 1e8) return envRad(rd, 0.3);
  vec3 p = ro + rd * t;
  vec3 n;
  vec3 alb;
  float gloss = 0.0;
  if (t == tT) {
    n = vec3(0.0, 1.0, 0.0);
    alb = woodAlbedo(p.xz);
    gloss = 0.25;
  } else if (t == tE) {
    n = vec3(0.0, 0.0, 1.0);
    alb = woodAlbedo(vec2(p.x, p.y * 3.0 + 40.0)) * 0.9;
    // the edge's rounded top catches the light
    alb *= 1.0 + 0.25 * smoothstep(-3.0, 0.0, p.y);
  } else {
    n = vec3(0.0, 0.0, 1.0);
    alb = wallAlbedo(p.xy);
  }
  setKey(p);
  float ao = calcAO(p, n);
  // where the sideboard meets the wall
  if (t == tT) ao *= 0.7 + 0.3 * smoothstep(0.0, 120.0, p.z - ${f(wallZ)});
  if (t == tW) ao *= 0.75 + 0.25 * smoothstep(0.0, 90.0, p.y);
  float sh = softShadow(p + n * 0.5, gKeyDir, uDark > 0.5 ? 9.0 : 5.0);
  vec3 col = alb / 3.14159 * irradiance(n, ao, sh);
  if (gloss > 0.0) {
    float nv = max(dot(n, -rd), 1e-3);
    float Fs = 0.04 + 0.96 * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
    col += Fs * gloss * envRad(reflect(rd, n), 0.5) * ao;
  }
  // at night the lamp's pool of light fades out across the room
  if (uDark > 0.5) col *= 0.55 + 0.45 * exp(-length(p.xz - vec2(160.0, 40.0)) / 900.0);
  return col;
}

vec3 tonemap(vec3 x) {
  x *= uDark > 0.5 ? 1.25 : 1.3;
  vec3 c = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}`;
}
