import { CAMERA_GLSL, GlScene, type Region } from '../../shared/gl-scene';
import { f, tube, type Camera } from '../../shared/space';
import { NOISE_GLSL, SDF_GLSL } from '../../shared/room-glsl';
import { GARAGE_LIGHT_GLSL, garageBackdropGlsl } from '../../shared/garage-glsl';
import { CABLE, FLOOR_Y, FRONT_Z, R3, WALL_Z } from './model';

/**
 * The scene, ray-marched on the GPU: a Rachio 3 on the garage wall, in the
 * same garage and light as the Tesla Wall Connector (src/shared/garage-glsl.ts).
 *
 * The controller is a slab with rounded corners, drawn as a profile swept
 * round its outline: the navy housing against the wall, a dark seam, and the
 * white faceplate with its front edge rounded. Across the faceplate runs the
 * light bar's slot, under the upper half's lip; past its ends the two halves
 * meet in a step. The button sits in a round hole with a narrow gap round it:
 * a flat rim and a shallow dish inside. Out of the opening in the bottom come
 * the zone wires' cable and the power cord. The step's crease and the gap are
 * narrower than a pixel at the card's size; shadeObj draws them from the
 * pixel's footprint there. What's printed or lit on the front (the light, the
 * zone numbers, the icons and the logo) is drawn over the picture (render.ts).
 */

const B = R3.button;
const BAR = R3.bar;

const FRAG = () => `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${CAMERA_GLSL}
uniform float uDark;
uniform float uLayer;
uniform float uBare;

#define M_FACE 1.0
#define M_BUTTON 2.0
#define M_HOUSING 3.0
#define M_SEAM 4.0
#define M_BAR 5.0
#define M_ZONE 6.0
#define M_POWER 7.0

${NOISE_GLSL}

${SDF_GLSL}
float sdSeg(vec3 p, vec3 a, vec3 b) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}
vec2 opU(vec2 a, vec2 b) {
  return a.x < b.x ? a : b;
}

// ---- the controller ----------------------------------------------------------------------------------
const float HW = ${f(R3.w / 2)};
const float HH = ${f(R3.h / 2)};
const float CR = ${f(R3.r)};
const float ZF = ${f(FRONT_Z)};
const vec2 BC = vec2(${f(B.x)}, ${f(B.y)});
const float BR = ${f(B.r)};
const float BRI = ${f(B.r - B.rim)};
/** The gap round the button: between its edge (BR) and the hole's. */
const float GAP = ${f(B.gap)};
/** The crease between the faceplate's halves: the slot's top edge, carried out to the sides. */
const float YC = ${f(BAR.y + BAR.h / 2)};

/** Distance to the outline seen from the front (a rectangle, its corners superelliptic), in the plane. */
float outline(vec2 p) {
  vec2 q = abs(p) - vec2(HW, HH) + CR;
  vec2 m = max(q, 0.0);
  return pow(pow(m.x, ${f(R3.squircle)}) + pow(m.y, ${f(R3.squircle)}), ${f(1 / R3.squircle)}) + min(max(q.x, q.y), 0.0) - CR;
}

/**
 * A layer of the slab, z0 to z1, swept round the outline (u its distance
 * there), its outer back edge rounded to rb and its outer front edge to rf.
 */
float band(float u, float z, float z0, float z1, float rb, float rf) {
  vec2 p = vec2(u + 60.0, z - (z0 + z1) * 0.5);
  vec2 b = vec2(60.0, (z1 - z0) * 0.5);
  float r = p.y > 0.0 ? rf : rb;
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

/** How far the button's dish dips below its rim, at distance rho from its middle: a small step down off the rim, then a shallow bowl. */
float dish(float rho) {
  float k = clamp(rho / BRI, 0.0, 1.0);
  return 0.3 * smoothstep(BRI + 0.2, BRI - 0.2, rho) + ${f(B.dish - 0.3)} * (1.0 - k * k);
}

/** The faceplate: its two halves (the lower one set back), the slot cut across, the button's hole. */
float mapFace(vec3 p, float u) {
  float upper = max(band(u, p.z, ${f(R3.seam)}, ZF, 0.5, ${f(R3.edge)}), YC - p.y);
  float lower = max(band(u, p.z, ${f(R3.seam)}, ZF - ${f(BAR.step)}, 0.5, ${f(R3.edge - BAR.step)}), p.y - YC);
  float d = min(upper, lower);
  // the light bar's slot, its ends round, its lips softened
  vec2 s = abs(p.xy - vec2(0.0, ${f(BAR.y)})) - vec2(${f(BAR.half - BAR.h / 2)}, 0.0);
  float slot = max(length(max(s, 0.0)) + min(max(s.x, s.y), 0.0) - ${f(BAR.h / 2)}, ZF - ${f(BAR.depth)} - p.z);
  d = smax(d, -slot, 0.5);
  // the button's hole
  float hole = max(length(p.xy - BC) - ${f(B.r + B.gap)}, ZF - 5.0 - p.z);
  return max(d, -hole);
}

/** The button: a disc in its hole, flush with the front, its edge rounded, the dish inside its rim. */
float mapButton(vec3 p) {
  float rho = length(p.xy - BC);
  float top = ZF - dish(rho);
  vec2 w = vec2(rho - BR + 0.8, p.z - top + 0.8);
  float d = min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - 0.8;
  // the step off the rim is steep: shorten the steps there
  return max(d * 0.7, ZF - 5.0 - p.z);
}

vec2 mapController(vec3 p) {
  float u = outline(p.xy);
  vec2 res = vec2(band(u, p.z, 0.0, ${f(R3.housing)}, ${f(R3.backEdge)}, 1.0), M_HOUSING);
  res = opU(res, vec2(band(u + ${f(R3.inset)}, p.z, ${f(R3.housing - 1)}, ${f(R3.seam + 1)}, 0.0, 0.0), M_SEAM));
  float face = mapFace(p, u);
  // the slot's back: the light's diffuser
  float m = abs(p.x) < ${f(BAR.half)} && abs(p.y - ${f(BAR.y)}) < ${f(BAR.h / 2)} && p.z < ZF - ${f(BAR.depth - 0.3)} ? M_BAR : M_FACE;
  res = opU(res, vec2(face, m));
  return opU(res, vec2(mapButton(p), M_BUTTON));
}

// ---- the cables -------------------------------------------------------------------------------------
${tube('cableZ', CABLE.zone.pts, CABLE.zone.r)}
${tube('cableP', CABLE.power.pts, CABLE.power.r)}

vec2 mapObj(vec3 p) {
  vec2 res = vec2(1e5, 0.0);
  float bb = sdBox(p - vec3(0.0, 0.0, ZF * 0.5), vec3(HW + 1.0, HH + 1.0, ZF * 0.5 + 1.0));
  res = bb < 8.0 ? mapController(p) : vec2(bb, M_FACE);
  if (uBare > 0.5) return res;
  if (cableZBox(p) < res.x) res = opU(res, vec2(cableZ(p), M_ZONE));
  if (cablePBox(p) < res.x) res = opU(res, vec2(cableP(p), M_POWER));
  return res;
}

vec3 calcNormal(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * mapObj(p + k.xyy * e).x + k.yyx * mapObj(p + k.yyx * e).x + k.yxy * mapObj(p + k.yxy * e).x + k.xxx * mapObj(p + k.xxx * e).x);
}

/** Ray march; returns (t, material), material 0 for a miss. */
vec2 march(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  // skip to the bounding box of the controller and its cables
  vec3 bmin = vec3(-HW - 2.0, ${f(-R3.h / 2 - 440)}, -1.0);
  vec3 bmax = vec3(HW + 2.0, HH + 2.0, ZF + 2.0);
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
  for (int i = 0; i < 200; i++) {
    vec3 p = ro + rd * t;
    h = mapObj(p);
    float eps = max(0.01, pix * t);
    if (abs(h.x) < eps) return vec2(t, h.y);
    t += h.x > 0.0 ? max(h.x * 0.85, eps * 0.5) : h.x * 0.9;
    if (t > tmax) return vec2(-1.0, 0.0);
  }
  // out of steps while creeping along a surface (a narrow gap): count it as a hit
  return h.x < 1.5 && h.x > -0.5 ? vec2(t, h.y) : vec2(-1.0, 0.0);
}

float softShadow(vec3 ro, vec3 rd, float k) {
  float res = 1.0;
  float t = 0.4;
  for (int i = 0; i < 120; i++) {
    float h = mapObj(ro + rd * t).x;
    res = min(res, k * h / t);
    if (res < 0.002) return 0.0;
    t += clamp(h, 0.25, 25.0);
    if (t > 1200.0) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 0.5 + 4.5 * float(i);
    float d = mapObj(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.72;
  }
  return clamp(1.0 - 0.045 * occ, 0.0, 1.0);
}

${GARAGE_LIGHT_GLSL}

/** Light on a point of the surface: diffuse (aoK darkening it further), the key light's highlight, the room's reflection. */
vec3 lit(vec3 p, vec3 n, vec3 rd, vec3 alb, float rough, float aoK) {
  float ao = calcAO(p, n) * aoK;
  float sh = gKeyAtt > 0.001 ? softShadow(p + n * 0.25, gKeyDir, uDark > 0.5 ? 9.0 : 6.0) : 0.0;
  vec3 F0 = vec3(0.04);
  vec3 col = alb / 3.14159 * irradiance(n, ao, sh);
  col += keySpec(n, -rd, rough, F0) * keyCol() * sh;
  float nv = max(dot(n, -rd), 1e-3);
  vec3 Fr = F0 + (1.0 - F0) * pow(1.0 - nv, 5.0) * (1.0 - rough) * 0.6;
  col += Fr * envRad(reflect(rd, n), rough) * ao * 0.5;
  return col;
}

const vec3 FACE_ALB = vec3(0.74, 0.745, 0.75);
const vec3 BUTTON_ALB = vec3(0.79, 0.79, 0.795);

vec3 shadeObj(vec3 p, vec3 n, vec3 rd, float m, float fp) {
  setKey(p);
  vec3 alb = FACE_ALB;
  float rough = 0.42;
  if (m == M_BUTTON) {
    alb = BUTTON_ALB;
    rough = 0.36;
  } else if (m == M_HOUSING) {
    alb = vec3(0.052, 0.072, 0.105);
    rough = 0.5;
  } else if (m == M_SEAM) {
    alb = vec3(0.008, 0.009, 0.011);
    rough = 0.7;
  } else if (m == M_BAR) {
    alb = vec3(0.45, 0.5, 0.55);
    rough = 0.3;
  } else if (m == M_ZONE) {
    alb = vec3(0.15, 0.15, 0.155);
    rough = 0.5;
  } else if (m == M_POWER) {
    alb = vec3(0.014);
    rough = 0.38;
  }
  // The crease past the slot's ends, where the halves meet, is narrower than a pixel at the card's
  // size: left to the step's normals and shadow it would land on some pixels and miss the rest, a
  // dotted line. There the front is shaded flat and the crease drawn from the pixel's footprint
  // (fp, mm): a dark hairline, the upper half's shadow fading out below it, both fainter toward
  // the sides (the square-on picture: 36 % darker, the shadow 30 % fading over 0.75 mm, at the
  // bar's end).
  vec3 ps = p;
  float crease = 1.0;
  if (m == M_FACE && abs(p.x) > ${f(BAR.half + 0.3)} && abs(p.y - YC) < 4.0 && outline(p.xy) < ${f(-R3.edge - 0.3)}) {
    n = vec3(0.0, 0.0, 1.0);
    ps.z = ZF + 0.02;
    float aa = max(0.12, fp * 1.2);
    float t = smoothstep(${f(BAR.half)}, HW - 3.0, abs(p.x));
    float line = clamp((min(p.y + aa * 0.5, YC) - max(p.y - aa * 0.5, YC - 0.5)) / aa, 0.0, 1.0);
    float below = smoothstep(YC - 0.5 + aa * 0.5, YC - 0.5 - aa * 0.5, p.y) * exp(-max(YC - 0.5 - p.y, 0.0) / mix(0.75, 0.4, t));
    crease = (1.0 - mix(0.36, 0.28, t) * line) * (1.0 - mix(0.3, 0.22, t) * below);
  }
  // Down the narrow gaps (round the button, the slot) the light gives out within a millimetre or
  // two: darker the deeper the point, beyond what the occlusion samples see.
  bool front = m == M_FACE || m == M_BUTTON;
  float rho = length(p.xy - BC);
  float aoK = front && abs(rho - BR - ${f(B.gap / 2)}) < 1.2 ? 0.15 + 0.85 * smoothstep(ZF - 2.2, ZF - 0.35, p.z) : 1.0;
  // The gap round the button is as narrow: where the samples are farther apart than it is wide (sp,
  // mm: the card on a screen of one pixel a point), they land in it or miss it and the ring comes
  // out dotted. There the ring is drawn from their footprint instead, the front shaded flat and
  // darkened by how much of the footprint falls in the gap or on the button's rounded edge beside
  // it; finer, the geometry shows itself (the edge's highlight, the shadow down the gap).
  float sp = fp / 0.6;
  float coarse = front && rho > BR - 1.6 - sp && rho < BR + GAP + sp ? smoothstep(0.14, 0.26, fp) : 0.0;
  vec3 col = vec3(0.0);
  if (coarse < 1.0) col = lit(ps, n, rd, alb, rough, aoK);
  if (coarse > 0.0) {
    bool btn = rho < BR + GAP * 0.5;
    vec3 even = lit(vec3(p.xy, ZF + 0.02), vec3(0.0, 0.0, 1.0), rd, btn ? BUTTON_ALB : FACE_ALB, btn ? 0.36 : 0.42, 1.0);
    float cov = clamp((min(rho + sp * 0.5, BR + GAP) - max(rho - sp * 0.5, BR - 0.35)) / sp, 0.0, 1.0);
    col = mix(col, even * (1.0 - 0.85 * cov), coarse);
  }
  return col * crease;
}

${garageBackdropGlsl(FLOOR_Y, WALL_Z)}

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
  float fp = max(pix * h.x, 0.02);
  vec3 n = calcNormal(p, max(0.01, fp * 0.5));
  vec3 c = tonemap(shadeObj(p, n, rd, h.y, fp));
  // trace layer: tinted, for laying over the reference photos
  if (uLayer > 1.5) c = mix(c, vec3(1.0, 0.45, 0.35), 0.35);
  gl_FragColor = vec4(c, 1.0);
}
`;

export interface SceneState {
  dark: boolean;
  /** Without the cables (the reference photos have none). */
  bare?: boolean;
}

export type Layer = 'backdrop' | 'objects' | 'trace' | 'mask';

const scene = new GlScene('rachio', FRAG, ['uDark', 'uLayer', 'uBare'] as const);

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
      gl.uniform1f(u.uBare, st.bare || layer === 'trace' || layer === 'mask' ? 1 : 0);
    },
    region,
    density,
    out,
    dest,
    clear,
  );
}
