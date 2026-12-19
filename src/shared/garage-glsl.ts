import { f } from './space';

/**
 * GLSL for the scenes set in the garage (the Tesla Wall Connector, the Rachio
 * controller): the same painted wall, concrete floor and light in each, so
 * cards side by side on a dashboard look like one garage.
 */

/**
 * The garage's light: by day a soft window up to the left and in front, like a
 * studio light, with a broad fill, the ceiling and the floor's bounce; at night
 * a ceiling lamp up to the right, aimed down at the wall. Needs the uniform
 * uDark; call setKey(p) before lighting a point.
 */
export const GARAGE_LIGHT_GLSL = `// ---- the garage ------------------------------------------------------------------------------------
vec3 gKeyDir;
float gKeyAtt;
const vec3 LAMP = vec3(380.0, 1000.0, 1700.0);
const vec3 LAMP_AIM = vec3(0.0, -150.0, 0.0);
void setKey(vec3 p) {
  if (uDark > 0.5) {
    vec3 d = LAMP - p;
    float r = length(d);
    gKeyDir = d / r;
    float c = dot(-gKeyDir, normalize(LAMP_AIM - LAMP));
    float r0 = length(LAMP - LAMP_AIM);
    gKeyAtt = smoothstep(0.72, 0.96, c) * (r0 * r0) / (r * r);
  } else {
    // a soft window up to the left and in front, like a studio light: the shadow falls close behind the unit
    gKeyDir = normalize(vec3(-0.34, 0.6, 0.72));
    gKeyAtt = 1.0;
  }
}
vec3 keyDir() {
  return gKeyDir;
}
vec3 keyCol() {
  return (uDark > 0.5 ? vec3(2.3, 2.08, 1.82) : vec3(2.5, 2.47, 2.4)) * gKeyAtt;
}
const float KEY_COS = 0.982;
vec3 fillDir() {
  return uDark > 0.5 ? normalize(vec3(-0.7, 0.35, 0.6)) : normalize(vec3(0.8, 0.2, 0.56));
}
vec3 fillCol() {
  return uDark > 0.5 ? vec3(0.07, 0.085, 0.12) : vec3(0.5, 0.51, 0.53);
}
/** Light arriving from direction d (the room seen in a reflection); rough blurs it. */
vec3 envRad(vec3 d, float rough) {
  float y = d.y;
  vec3 ceilC = uDark > 0.5 ? vec3(0.035, 0.038, 0.05) : vec3(0.93, 0.93, 0.95);
  vec3 wall = uDark > 0.5 ? vec3(0.028, 0.027, 0.028) : vec3(0.48, 0.47, 0.45);
  vec3 flr = uDark > 0.5 ? vec3(0.015, 0.014, 0.013) : vec3(0.2, 0.19, 0.18);
  float sky = smoothstep(0.2 - 0.3 * rough, 0.85 + 0.1 * rough, y);
  float gnd = smoothstep(0.05 + 0.2 * rough, -0.15 - 0.3 * rough, y);
  vec3 c = mix(mix(wall, ceilC, sky), flr, gnd);
  // the window: a soft bright rectangle up to the left
  float kc = dot(d, keyDir());
  float w = 0.012 + 0.35 * rough * rough;
  c += keyCol() * smoothstep(KEY_COS - w * 1.2, KEY_COS + 0.004, kc) * (1.0 / (1.0 + 40.0 * rough * rough)) * 8.0;
  c += fillCol() * smoothstep(0.7 - 0.3 * rough, 0.95, dot(d, fillDir())) * 2.0;
  return c;
}
vec3 irradiance(vec3 n, float ao, float sh) {
  vec3 ceilC = uDark > 0.5 ? vec3(0.03, 0.035, 0.048) : vec3(0.76, 0.76, 0.78);
  vec3 grnd = uDark > 0.5 ? vec3(0.015, 0.014, 0.013) : vec3(0.2, 0.19, 0.18);
  float up = 0.5 + 0.5 * n.y;
  vec3 e = (ceilC * up + grnd * (1.0 - up)) * ao;
  e += keyCol() * max((dot(n, keyDir()) + 0.06) / 1.06, 0.0) * sh;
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
  float a = max(rough * rough, 0.012) + 0.02;
  float a2 = a * a;
  float dd = nh * nh * (a2 - 1.0) + 1.0;
  float D = a2 / (3.14159 * dd * dd);
  float kk = a * 0.5;
  float G = (nl / (nl * (1.0 - kk) + kk)) * (nv / (nv * (1.0 - kk) + kk));
  vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - dot(hv, v), 0.0, 1.0), 5.0);
  return F * (D * G / (4.0 * nv + 1e-3));
}`;

/**
 * The garage's wall (z = wallZ, painted with an orange-peel texture) and
 * concrete floor (y = floorY), lit as above with the scene's objects' shadows
 * and occlusion on them, and the tone curve for the whole picture. `shadow`
 * is how much light those take away: 1 all of it, as the light would; less
 * lightens them, as if the room bounced more light behind the objects; 0
 * leaves the wall and floor plain. Needs NOISE_GLSL's vnoise and fbm2, and
 * (for any shadow) the scene's own calcAO and softShadow.
 */
export const garageBackdropGlsl = (floorY: number, wallZ: number, shadow = 1) => `vec3 wallAlbedo(vec2 xy) {
  float m = fbm2(xy * 0.0025);
  float orange = vnoise(xy * 0.35) * 0.6 + vnoise(xy * 1.1) * 0.4;
  vec3 base = uDark > 0.5 ? vec3(0.2, 0.2, 0.205) : vec3(0.7, 0.69, 0.665);
  return base * (0.94 + 0.07 * m + 0.025 * orange);
}
vec3 floorAlbedo(vec2 xz) {
  float m1 = fbm2(xz * 0.004);
  float speck = vnoise(xz * 0.9);
  vec3 base = uDark > 0.5 ? vec3(0.15, 0.145, 0.14) : vec3(0.36, 0.35, 0.335);
  return base * (0.86 + 0.2 * m1 + 0.05 * speck);
}

vec3 shadeBackdrop(vec3 ro, vec3 rd) {
  float tF = rd.y < 0.0 ? (${f(floorY)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${f(wallZ)} - ro.z) / rd.z : 1e9;
  if (tF > 1e8 && tW > 1e8) return envRad(rd, 0.3);
  float t = min(tF, tW);
  vec3 p = ro + rd * t;
  vec3 n;
  vec3 alb;
  bool isFloor = tF < tW;
  if (isFloor) {
    n = vec3(0.0, 1.0, 0.0);
    alb = floorAlbedo(p.xz);
  } else {
    n = vec3(0.0, 0.0, 1.0);
    alb = wallAlbedo(p.xy);
  }
  setKey(p);
  float corner = isFloor ? p.z - ${f(wallZ)} : p.y - ${f(floorY)};
  float cao = 0.6 + 0.4 * smoothstep(0.0, 160.0, corner);
  float ao = ${shadow >= 1 ? 'calcAO(p, n) * cao' : shadow > 0 ? `mix(1.0, calcAO(p, n), ${f(shadow)}) * cao` : 'cao'};
  vec3 l = keyDir();
  float sh = ${shadow > 0 ? `gKeyAtt > 0.001 ? ${shadow >= 1 ? 'softShadow(p + n * 0.5, l, uDark > 0.5 ? 7.0 : 4.5)' : `mix(1.0, softShadow(p + n * 0.5, l, uDark > 0.5 ? 7.0 : 4.5), ${f(shadow)})`} : 0.0` : '1.0'};
  vec3 col = alb / 3.14159 * irradiance(n, ao, sh);
  if (isFloor) {
    float nv = max(-rd.y, 1e-3);
    float Fs = 0.03 + 0.97 * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
    col += Fs * 0.35 * envRad(reflect(rd, n), 0.6) * ao;
  }
  return col;
}

vec3 tonemap(vec3 x) {
  x *= uDark > 0.5 ? 1.2 : 1.32;
  vec3 c = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}`;
