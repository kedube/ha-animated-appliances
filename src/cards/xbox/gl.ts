import { CAMERA_GLSL, GlScene, type Region } from '../../shared/gl-scene';
import { f, type Camera } from '../../shared/space';
import { NOISE_GLSL, ROOM_LIGHT_GLSL, SDF_GLSL, roomBackdropGlsl } from '../../shared/room-glsl';
import { BODY_Y0, BODY_Y1, TABLE_FRONT, WALL_Z, XSX } from './model';

/**
 * The scene, ray-marched on the GPU: an Xbox Series X standing on the same
 * wooden sideboard, against the same wall and in the same light as the Sonos
 * speakers (src/shared/room-glsl.ts).
 *
 * The console is a matte black box with softened edges, on a round foot. Its
 * top is a shallow dish with 144 round holes, and each hole is drawn by
 * following the view down into it: the hole's wall (the top plate's edge,
 * then green in the middle holes, as Microsoft paints them), lit from above
 * as far down as the light reaches, and under it the dark round the fan.
 * Nothing needs marching for that: a hole is a cylinder, so where the ray
 * meets its wall has a closed form. What's on the front (the power button
 * and its light, the slot, the ports) and the wordmark on the side are drawn
 * over the picture (render.ts).
 */

const X = XSX;
const V = XSX.vent;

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

#define M_BODY 1.0
#define M_FOOT 2.0

${NOISE_GLSL}

${SDF_GLSL}

// ---- the console -----------------------------------------------------------------------------------
const float HX = ${f(X.half)};
const float Y0 = ${f(BODY_Y0)};
const float Y1 = ${f(BODY_Y1)};
const float ER = ${f(X.edgeR)};
const float PITCH = ${f(V.pitch)};
const float HOLE_R = ${f(V.r)};
const float HALF_N = ${f(V.n / 2)};

/** How far the top's dish dips under its rim above xz (dishDepth in model.ts). */
float dishDepth(vec2 xz) {
  vec2 a = abs(xz);
  float rho = pow(pow(a.x, ${f(V.p)}) + pow(a.y, ${f(V.p)}), ${f(1 / V.p)});
  float u = min(1.0, rho / ${f(V.dishR)});
  float w = 1.0 - u * u;
  float t = clamp((HX - max(a.x, a.y)) / 3.1, 0.0, 1.0);
  return ${f(V.dish)} * w * w * t * t * (3.0 - 2.0 * t);
}

/** The body: a box with softened edges, standing on the foot, its top dished. */
float mapBody(vec3 p) {
  vec3 b = vec3(HX, (Y1 - Y0) * 0.5, HX) - ER;
  float d = sdBox(p - vec3(0.0, (Y0 + Y1) * 0.5, 0.0), b) - ER;
  // only near the top is the dish worth working out (its slope is under 0.5, so 0.85 keeps steps safe)
  if (p.y > Y1 - 10.0 && abs(p.x) < HX && abs(p.z) < HX) d = max(d, (p.y - Y1 + dishDepth(p.xz)) * 0.85);
  return d;
}

/** The foot: a disc under the middle, its bottom edge rounded. */
float mapFoot(vec3 p) {
  const float r = ${f(X.foot.edge)};
  const float hh = ${f((X.foot.h + 0.5) / 2)};
  vec2 d = vec2(length(p.xz) - ${f(X.foot.r)} + r, abs(p.y - hh) - hh + r);
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - r;
}

/** Distance to the console and its material. */
vec2 mapObj(vec3 p) {
  float body = mapBody(p);
  float foot = mapFoot(p);
  return foot < body ? vec2(foot, M_FOOT) : vec2(body, M_BODY);
}

vec3 calcNormal(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * mapObj(p + k.xyy * e).x + k.yyx * mapObj(p + k.yyx * e).x + k.yxy * mapObj(p + k.yxy * e).x + k.xxx * mapObj(p + k.xxx * e).x);
}

/** Ray march; returns (t, material), material 0 for a miss. */
vec2 march(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  // skip to the console's bounding box
  vec3 bmin = vec3(-HX - 1.0, -1.0, -HX - 1.0);
  vec3 bmax = vec3(HX + 1.0, Y1 + 1.0, HX + 1.0);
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
  for (int i = 0; i < 160; i++) {
    vec3 p = ro + rd * t;
    h = mapObj(p);
    float eps = max(0.01, pix * t);
    if (abs(h.x) < eps) return vec2(t, h.y);
    t += h.x > 0.0 ? max(h.x * 0.9, eps * 0.5) : h.x * 0.9;
    if (t > tmax) return vec2(-1.0, 0.0);
  }
  return h.x < 1.5 && h.x > -0.5 ? vec2(t, h.y) : vec2(-1.0, 0.0);
}

float softShadow(vec3 ro, vec3 rd, float k) {
  float res = 1.0;
  float t = 0.6;
  for (int i = 0; i < 120; i++) {
    float h = mapObj(ro + rd * t).x;
    res = min(res, k * h / t);
    if (res < 0.002) return 0.0;
    t += clamp(h, 0.3, 25.0);
    if (t > 1200.0) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 0.8 + 8.0 * float(i);
    float d = mapObj(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.7;
  }
  return clamp(1.0 - 0.025 * occ, 0.0, 1.0);
}

${ROOM_LIGHT_GLSL}

// ---- the vent ------------------------------------------------------------------------------------------
/**
 * What's seen down a vent hole from where the ray enters it (q, from the
 * hole's centre c, on the top). The hole is an upright cylinder: the ray
 * meets its wall where |q + s·rd.xz| = r, as far down as rd.y says. The wall
 * is the top plate for its first ${V.wallTop} mm, then green in the middle
 * holes; the sky lights it less the deeper it is, and the key light reaches
 * the part of it that sees the light through the opening. Below the wall, the
 * dark round the fan.
 */
vec3 holeView(vec2 q, vec2 c, vec3 rd) {
  vec2 d = rd.xz;
  float a = max(dot(d, d), 1e-6);
  float b = dot(q, d);
  float cc = dot(q, q) - HOLE_R * HOLE_R;
  float s = (-b + sqrt(max(b * b - a * cc, 0.0))) / a;
  float y = -rd.y * s;
  if (y > ${f(V.wall)}) return vec3(0.0006);
  vec2 w = q + d * s;
  vec3 nw = vec3(-w.x, 0.0, -w.y) / HOLE_R;
  // the key light, where its ray back up from the wall clears the opening
  vec3 L = gKeyDir;
  vec2 out_ = w + L.xz * (y / max(L.y, 0.05));
  float key = (1.0 - smoothstep(HOLE_R - 0.4, HOLE_R + 0.4, length(out_))) * max(dot(nw, L), 0.0) * 0.5;
  // the sky through the opening: the share of it the wall sees shrinks fast with depth
  float sky = 0.5 * HOLE_R / (HOLE_R + 5.0 * y);
  float g = (1.0 - smoothstep(${f(V.green)}, ${f(V.greenFade)}, length(c))) * smoothstep(${f(V.wallTop - 0.3)}, ${f(V.wallTop + 0.3)}, y);
  vec3 alb = mix(vec3(0.022, 0.022, 0.024), vec3(0.006, 0.2, 0.018), g);
  vec3 skyC = uDark > 0.5 ? vec3(0.03, 0.033, 0.045) : vec3(0.74, 0.74, 0.76);
  return alb / 3.14159 * (skyC * sky + keyCol() * key);
}

vec3 shadeObj(vec3 p, vec3 n, vec3 rd, float m, float fp) {
  setKey(p);
  vec3 v = -rd;
  vec3 alb = vec3(0.032, 0.032, 0.035);
  float rough = 0.52;
  float hole = 0.0;
  vec3 inside = vec3(0.0);
  // the foot stands in the body's shade: only a sliver of the room reaches it
  float shade = 1.0;
  if (m == M_FOOT) {
    alb = vec3(0.012);
    rough = 0.8;
    shade = 0.3;
  } else if (n.y > 0.5 && p.y > Y1 - 10.0) {
    // the nearest hole: the grid's cells, the outer ones' holes centred as the rest
    vec2 k = clamp(floor(p.xz / PITCH), vec2(-HALF_N), vec2(HALF_N - 1.0));
    vec2 c = (k + 0.5) * PITCH;
    vec2 q = p.xz - c;
    float nv = max(dot(n, v), 0.2);
    // its edge softened to the shown pixel, stretched where the top's seen at a slant
    float aa = max(max(fp * 0.7, fp * uSS * 0.45 / 0.6) / nv, 0.03);
    hole = 1.0 - smoothstep(-aa, aa, length(q) - HOLE_R);
    if (hole > 0.0) inside = holeView(q, c, rd);
  }
  float ao = calcAO(p, n);
  float sh = softShadow(p + n * 0.4, gKeyDir, uDark > 0.5 ? 9.0 : 6.0);
  vec3 F0 = vec3(0.04);
  vec3 col = alb / 3.14159 * irradiance(n, ao, sh);
  col += keySpec(n, v, rough, F0) * keyCol() * sh;
  float nv = max(dot(n, v), 1e-3);
  vec3 Fr = F0 + (1.0 - F0) * pow(1.0 - nv, 5.0) * (1.0 - rough) * 0.6;
  col += Fr * envRad(reflect(rd, n), rough) * ao * 0.5;
  return mix(col * shade, inside, hole);
}

${roomBackdropGlsl(TABLE_FRONT, WALL_Z)}

void main() {
  vec3 ro;
  vec3 rd;
  float pix;
  rayFor(gl_FragCoord.xy, ro, rd, pix);
  if (uLayer < 0.5) {
    gl_FragColor = vec4(tonemap(shadeBackdrop(ro, rd)), 1.0);
    return;
  }
  vec2 h = march(ro, rd, 1.0, 8000.0, pix);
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
  float fp = max(pix * h.x, 0.05);
  vec3 n = calcNormal(p, max(0.02, fp * 0.5));
  vec3 c = tonemap(shadeObj(p, n, rd, h.y, fp));
  // trace layer: tinted, for laying over the reference photos
  if (uLayer > 1.5) c = mix(c, vec3(1.0, 0.45, 0.35), 0.35);
  gl_FragColor = vec4(c, 1.0);
}
`;

export interface SceneState {
  dark: boolean;
}

export type Layer = 'backdrop' | 'objects' | 'trace' | 'mask';

const scene = new GlScene('xbox', FRAG, ['uDark', 'uLayer', 'uSS'] as const);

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
      // rendered pixels per shown pixel: the vent's edges are softened to the size it's shown at
      gl.uniform1f(u.uSS, Math.max(1, (region.w * density) / dest.w));
    },
    region,
    density,
    out,
    dest,
    clear,
  );
}
