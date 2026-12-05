import { CAMERA_GLSL, GlScene, type Region } from '../../shared/gl-scene';
import { f, type Camera } from '../../shared/space';
import { NOISE_GLSL, ROOM_LIGHT_GLSL, SDF_GLSL, roomBackdropGlsl } from '../../shared/room-glsl';
import { ERA, ONE, TABLE_FRONT, WALL_Z, type SpeakerKind } from './model';

/**
 * The scene, ray-marched on the GPU: a Sonos speaker on a wooden sideboard
 * against a painted wall, lit like a living room by day (a soft window up to
 * the left, a broad fill, the ceiling and the floor's bounce) with soft
 * shadows and ambient occlusion, or by a lamp up to the right at night.
 *
 * The grilles' holes (about 1.4 mm apart) are drawn where the screen has the
 * pixels for them. Where it hasn't, the One's fade to their average shade,
 * and the Era's to the lattice's first harmonics, which keep its texture as
 * far as the pixels allow and have nothing finer in them to make moiré. The
 * speaker's printing, its lights and the touch panel's markings are drawn
 * over the picture (render.ts).
 */

export type Finish = 'white' | 'black';

const O = ONE;
const E = ERA;

/** Bessel's J1, from its series (plenty for the arguments here, under 4). */
function j1(x: number): number {
  let term = x / 2;
  let sum = term;
  for (let m = 1; m < 24; m++) {
    term *= -(x * x) / 4 / (m * (m + 1));
    sum += term;
  }
  return sum;
}

/**
 * GLSL for a lattice of round holes (radius r; pitch.x apart along the rows,
 * the rows pitch.y apart, every other one shifted by stagger pitches) as its
 * mean cover plus its first harmonics: a cosine per lattice frequency k, of
 * amplitude 2·(πr²/cell)·2J1(2π|k|r)/(2π|k|r). Each cosine fades as its
 * frequency on screen nears the shown pixels' limit; fmax is the highest.
 */
function latticeGlsl(name: string, pitch: [number, number], r: number, stagger: number): string {
  const [px, py] = pitch;
  const cover = (Math.PI * r * r) / (px * py);
  const ks: Array<[number, number]> =
    stagger === 0.5
      ? [[0, 1 / py], [1 / px, -1 / (2 * py)], [1 / px, 1 / (2 * py)]]
      : [[1 / px, 0], [0, 1 / py], [1 / px, 1 / py], [1 / px, -1 / py]];
  const terms = ks.map(([kx, ky]) => {
    const x = 2 * Math.PI * Math.hypot(kx, ky) * r;
    return `  s += harm(u, dx, dy, vec2(${f(kx)}, ${f(ky)}), ${f((2 * cover * 2 * j1(x)) / x)}, fmax);`;
  });
  return `float ${name}(vec2 u, vec2 dx, vec2 dy, out float fmax) {
  fmax = 0.0;
  float s = ${f(cover)};
${terms.join('\n')}
  return clamp(s, 0.0, 1.0);
}`;
}

const FRAG = () => `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${CAMERA_GLSL}
uniform float uDark;
uniform float uLayer;
uniform float uKind;
uniform float uFinish;
uniform float uSS;

#define M_BODY 1.0
#define M_GRILLE 2.0
#define M_FOOT 3.0
#define M_GROOVE 4.0

${NOISE_GLSL}

${SDF_GLSL}

// ---- the Sonos One ---------------------------------------------------------------------------------
const float O_HALF = ${f(O.half)};
const float O_H = ${f(O.h)};
const float O_R = ${f(O.topR)};
const float O_BH = ${f(O.baseH)};
const float O_BI = ${f(O.baseIn)};

/** How far in the base has curved at height y (a quarter ellipse). */
float oneInset(float y) {
  float t = clamp((O_BH - y) / O_BH, 0.0, 1.0);
  return O_BI * (1.0 - sqrt(1.0 - t * t));
}
/** Distance in plan to the superellipse |x|^3 + |z|^3 = R^3 (first order). */
float onePlan(vec2 q, float R) {
  q = abs(q) + 1e-4;
  vec2 q2 = q * q;
  float s = pow(q2.x * q.x + q2.y * q.y, 1.0 / 3.0);
  vec2 g = q2 / (s * s);
  return (s - R) / length(g);
}
float mapOne(vec3 p) {
  float t = clamp((O_BH - p.y) / O_BH, 0.0, 0.995);
  float slope = O_BI / O_BH * t / sqrt(1.0 - t * t);
  float dp = onePlan(p.xz, O_HALF - oneInset(p.y) - O_R) / sqrt(1.0 + slope * slope);
  vec2 w = vec2(dp, abs(p.y - O_H * 0.5) - (O_H * 0.5 - O_R));
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - O_R;
}

// ---- the Era 300 -------------------------------------------------------------------------------------
const float E_P = ${f(E.p)};
const float E_Q = ${f(E.q)};
// the exponent that makes the cross-section's function grow about linearly (a better distance estimate)
const float E_M = ${f((E.p + E.q) / 2)};
const float E_Z0 = ${f(E.zs[0])};
const float E_Z1 = ${f(E.zs[1])};
const float E_Z2 = ${f(E.zs[2])};
const vec2 E_AB0 = vec2(${f(E.a[0])}, ${f(E.b[0])});
const vec2 E_AB1 = vec2(${f(E.a[1])}, ${f(E.b[1])});
const vec2 E_AB2 = vec2(${f(E.a[2])}, ${f(E.b[2])});
const float E_CY = ${f(E.cy)};
const float E_DOME = ${f(E.dome)};
const float E_RIM = ${f(E.rimR)};

/** The cross-section's half-sizes at z, and how fast they change along z. */
vec2 eraAB(float z, out vec2 dab) {
  if (z < E_Z1) {
    dab = (E_AB1 - E_AB0) / (E_Z1 - E_Z0);
    return mix(E_AB0, E_AB1, clamp((z - E_Z0) / (E_Z1 - E_Z0), 0.0, 1.0));
  }
  dab = (E_AB2 - E_AB1) / (E_Z2 - E_Z1);
  return mix(E_AB1, E_AB2, clamp((z - E_Z1) / (E_Z2 - E_Z1), 0.0, 1.0));
}
vec2 eraAB(float z) {
  vec2 dab;
  return eraAB(z, dab);
}
/**
 * The cross-section's function at q for half-sizes ab: |x/a|^p + |y/b|^q, 0 in
 * the middle and 1 on the outline. Returns it as r = f^(1/m), which grows about
 * linearly, with r's gradient in the section and along z (dab: the half-sizes'
 * change along z).
 */
float eraR(vec2 q, vec2 ab, vec2 dab, out vec3 g) {
  vec2 u = abs(q) / ab + 1e-5;
  float fx = pow(u.x, E_P);
  float fy = pow(u.y, E_Q);
  float fs = fx + fy;
  vec3 gf = vec3(E_P * fx / (u.x * ab.x) * sign(q.x), E_Q * fy / (u.y * ab.y) * sign(q.y), -E_P * fx / ab.x * dab.x - E_Q * fy / ab.y * dab.y);
  float r = pow(fs, 1.0 / E_M);
  g = gf * (r / (E_M * max(fs, 1e-6)));
  return r;
}
/** Height of the top surface above x at z. */
float eraTop(float x, float z) {
  vec2 ab = eraAB(z);
  float u = pow(clamp(abs(x) / ab.x, 0.0, 1.0), E_P);
  return E_CY + ab.y * pow(max(1.0 - u, 0.0), 1.0 / E_Q);
}
/**
 * The grille's coordinates on a section with half-sizes ab, taken as a race
 * track (straights joined by half circles: within 0.5 mm of the real outline,
 * and its rings are exact): how far along a ring from the top's middle
 * (mirrored into one quadrant), and how far in from the outline.
 */
vec2 eraRing(vec2 q, vec2 ab) {
  vec2 qa = abs(q);
  float L = ab.x - ab.y;
  vec2 c = vec2(max(qa.x - L, 0.0), qa.y);
  float din = ab.y - length(c);
  float r = max(ab.y - din, 1e-3);
  return vec2(qa.x <= L ? qa.x : L + r * atan(c.x, c.y), din);
}
float mapEraShell(vec3 p) {
  vec2 dab;
  vec2 ab = eraAB(p.z, dab);
  vec3 g;
  float r = eraR(vec2(p.x, p.y - E_CY), ab, dab, g);
  float dSide = (r - 1.0) / max(length(g), 1e-4);
  // the grille's dome over the front rim (its profile 1 - s^2), and the flat back
  float s2 = min(pow(r, E_M), 1.0);
  float dFront = p.z - (E_Z2 + E_DOME * (1.0 - s2));
  float dBack = E_Z0 - p.z;
  return rinter(dSide, max(dFront, dBack), E_RIM);
}
/** The volume slider's groove, as a solid to cut out of the band's top. */
float eraGroove(vec3 p) {
  const float HL = ${f(E.top.slider.hl)};
  const float HW = ${f(E.top.slider.hw)};
  vec2 c = vec2(max(abs(p.x) - (HL - HW), 0.0), p.z - ${f(E.top.slider.z)});
  float d2 = length(c) - HW;
  float floorY = eraTop(p.x, p.z) - 1.3;
  return max(d2, floorY - p.y);
}
/** The two rubber bars, from the table up into the body. */
float mapEraFeet(vec3 p) {
  const vec3 B = vec3(${f(E.feet.w / 2 - 3)}, 3.0, ${f(E.feet.d / 2 - 3)});
  vec3 q = vec3(p.x, p.y - 6.0, p.z);
  float a = sdBox(q - vec3(0.0, 0.0, ${f(E.feet.z[0])}), B) - 3.0;
  float b = sdBox(q - vec3(0.0, 0.0, ${f(E.feet.z[1])}), B) - 3.0;
  return min(a, b);
}

// ---- the scene's objects -------------------------------------------------------------------------
/** Distance to the speaker and its material. */
vec2 mapObj(vec3 p) {
  if (uKind < 0.5) return vec2(mapOne(p), M_BODY);
  float shell = mapEraShell(p);
  // only near the top of the band is the groove worth working out
  if (p.y > E_CY + 60.0 && abs(p.z - ${f(E.top.slider.z)}) < 12.0) shell = smax(shell, -eraGroove(p), 0.5);
  float feet = mapEraFeet(p);
  return feet < shell ? vec2(feet, M_FOOT) : vec2(shell, M_BODY);
}

vec3 calcNormal(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * mapObj(p + k.xyy * e).x + k.yyx * mapObj(p + k.yyx * e).x + k.yxy * mapObj(p + k.yxy * e).x + k.xxx * mapObj(p + k.xxx * e).x);
}

/** Ray march; returns (t, material), material 0 for a miss. */
vec2 march(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  // skip to the speaker's bounding box
  vec3 bmin = uKind < 0.5 ? vec3(-62.0, -1.0, -62.0) : vec3(-132.0, -1.0, -87.0);
  vec3 bmax = uKind < 0.5 ? vec3(62.0, 163.0, 62.0) : vec3(132.0, 191.0, 87.0);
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
    float eps = max(0.01, pix * t);
    if (abs(h.x) < eps) return vec2(t, h.y);
    t += h.x > 0.0 ? max(h.x * 0.85, eps * 0.5) : h.x * 0.9;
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

${ROOM_LIGHT_GLSL}

// ---- the grille --------------------------------------------------------------------------------------
/**
 * The One's grille: how much of the surface round (u, v) mm is hole. Slots
 * w × h in rows pitch.y apart, every other row shifted by stagger pitches. fp
 * is the rendered pixel's footprint on the surface in mm (0.6 of its size,
 * stretched where the surface is seen at a slant). The slots' edges are
 * softened to half a shown pixel; as the pitch shrinks to between fade.x and
 * fade.y shown pixels per pitch (as fractions of it), the pattern gives way
 * to its average, before it can make moiré.
 */
float holes(vec2 uv, vec2 pitch, vec2 size, float stagger, float fp, vec2 fade) {
  float row = floor(uv.y / pitch.y);
  uv.x += mod(row, 2.0) * stagger * pitch.x;
  vec2 c = (fract(uv / pitch) - 0.5) * pitch;
  float r = size.y * 0.5;
  vec2 q = abs(c) - (size * 0.5 - r);
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float shown = fp * uSS / 0.6;
  float aa = max(max(fp * 0.7, shown * 0.45), 0.03);
  float cov = 1.0 - smoothstep(-aa, aa, d);
  float avg = (size.x * size.y - (4.0 - 3.14159) * r * r) / (pitch.x * pitch.y);
  return mix(cov, avg, smoothstep(fade.x, fade.y, shown / min(pitch.x, pitch.y)));
}

/** One cosine of a hole lattice (see latticeGlsl), faded by its frequency on screen. */
float harm(vec2 u, vec2 dx, vec2 dy, vec2 k, float a, inout float fmax) {
  // cycles per shown pixel: the pattern's mm per rendered pixel, times rendered pixels per shown one
  float fr = length(vec2(dot(k, dx), dot(k, dy))) * uSS;
  fmax = max(fmax, fr);
  return a * cos(6.28318 * dot(k, u)) * (1.0 - smoothstep(0.4, 0.5, fr));
}

${latticeGlsl('faceLattice', [E.faceHole.p, E.faceHole.ring], E.faceHole.r, 0.5)}

${latticeGlsl('rearLattice', [E.hole.p, E.hole.p], E.hole.r, 0)}

/**
 * The Era 300's grille coordinates at p, in mm: on the face, along its
 * racetrack rings and in from the first one; on the rear shell, back along
 * the speaker and round its section.
 */
vec2 eraUV(vec3 p, bool face) {
  vec2 q = vec2(p.x, p.y - E_CY);
  if (face) {
    vec2 rd = eraRing(q, E_AB2);
    return vec2(rd.x, rd.y - ${f(E.faceHole.first - E.faceHole.ring / 2)});
  }
  return vec2(p.z, eraRing(q, eraAB(p.z)).x);
}

/**
 * The step in the Era's grille coordinates from p to its neighbour a rendered
 * pixel away (e, on the surface). The coordinates fold at the speaker's
 * centre lines, so of the steps forward and back, the longer is the true one.
 */
vec2 eraStep(vec3 p, vec2 uv, vec3 e, bool face) {
  vec2 fw = eraUV(p + e, face) - uv;
  vec2 bw = uv - eraUV(p - e, face);
  return dot(fw, fw) > dot(bw, bw) ? fw : bw;
}

/**
 * How much of the Era's grille round p is hole. Up close, each hole's own
 * cover, its edge softened to a rendered pixel (fp, the footprint in mm);
 * once the holes come within a few shown pixels of each other, the lattice's
 * first harmonics instead: cosines, with nothing finer in them to alias into
 * moiré, each fading out before the shown pixels can no longer hold it, which
 * leaves the holes' mean cover. dx and dy are the steps in (u, v) mm to the
 * next rendered pixel across and down the screen.
 */
float eraHoles(vec2 uv, vec2 dx, vec2 dy, bool face, float fp) {
  vec2 pitch = face ? vec2(${f(E.faceHole.p)}, ${f(E.faceHole.ring)}) : vec2(${f(E.hole.p)});
  float row = floor(uv.y / pitch.y);
  vec2 g = uv;
  if (face) g.x += mod(row, 2.0) * 0.5 * pitch.x;
  float d = length((fract(g / pitch) - 0.5) * pitch) - (face ? ${f(E.faceHole.r)} : ${f(E.hole.r)});
  float aa = max(fp * 0.7, 0.03);
  float cov = 1.0 - smoothstep(-aa, aa, d);
  // the lattice's own origin is a hole's centre
  vec2 u = uv - 0.5 * pitch;
  float fmax;
  float h = face ? faceLattice(u, dx, dy, fmax) : rearLattice(u, dx, dy, fmax);
  return mix(cov, h, smoothstep(0.14, 0.22, fmax));
}

/**
 * Where the surface at p (normal n) is grille, and its pattern's coordinates
 * there; perf is 0 where the grille has no holes.
 */
float grilleAt(vec3 p, vec3 n, out vec2 uv, out float perf) {
  perf = 1.0;
  if (uKind < 0.5) {
    // rows counted down from the first one's centre
    uv = vec2(abs(p.z) >= abs(p.x) ? p.x : p.z, p.y - ${f(O.h - O.slotsTop + O.hole.py / 2)});
    // the slots stop short of the seams, and of the back's solid strip (the join button, the network socket)
    perf = step(${f(O.slotsBottom - O.hole.py / 2)}, p.y) * step(p.y, ${f(O.h - O.slotsTop + O.hole.py / 2)});
    perf *= 1.0 - step(p.z, -40.0) * step(abs(p.x), ${f(O.backStrip)});
    return step(${f(O.baseH)}, p.y) * step(p.y, ${f(O.h - O.band)}) * step(abs(n.y), 0.6);
  }
  // Era 300: the front grille, in racetrack rings counted in from its rim, which it leaves smooth
  if (p.z > E_Z2 - 0.3) {
    uv = eraUV(p, true);
    perf = step(0.0, uv.y);
    return 1.0;
  }
  // the rear shell back to the flat back plate, but for a strip down the middle underneath; the band is smooth
  if (p.z > E_Z1 || p.z < E_Z0 + 0.3) return 0.0;
  uv = eraUV(p, false);
  perf = 1.0 - step(n.y, -0.6) * step(abs(p.x), ${f(E.bottomStrip)});
  return 1.0;
}

vec3 shadeObj(vec3 p, vec3 n, vec3 rd, float m, float fp) {
  setKey(p);
  vec3 v = -rd;
  bool black = uFinish > 0.5;
  vec3 alb = black ? vec3(0.021, 0.021, 0.023) : vec3(0.78, 0.78, 0.765);
  float rough = black ? 0.5 : 0.55;
  float cav = 1.0;
  // how much of the pixel is surface (not hole) to reflect the light
  float solid = 1.0;
  if (m == M_FOOT) {
    alb = vec3(0.035);
    rough = 0.8;
  } else {
    vec2 uv;
    float perf;
    float g = grilleAt(p, n, uv, perf);
    if (uKind < 0.5 && abs(n.y) < 0.6) {
      // the seams under the top band and over the base: hairline grooves
      float seam = min(abs(p.y - ${f(O.h - O.band)}), abs(p.y - ${f(O.baseH)}));
      cav *= mix(0.45, 1.0, smoothstep(0.12, 0.12 + fp, seam));
    }
    if (g > 0.5) {
      // the footprint, stretched where the surface is seen at a slant
      float nv = max(abs(dot(n, v)), 0.25);
      float hole;
      if (uKind < 0.5) {
        hole = holes(uv, vec2(${f(O.hole.px)}, ${f(O.hole.py)}), vec2(${f(O.hole.w)}, ${f(O.hole.h)}), 0.5, fp / nv, vec2(0.38, 0.55));
      } else {
        // the next rendered pixels' points on the surface: a pixel across and down, slid along the ray
        vec3 ex = uRight * (fp / 0.6);
        vec3 ey = -uUp * (fp / 0.6);
        float nr = -nv;
        ex -= rd * dot(n, ex) / nr;
        ey -= rd * dot(n, ey) / nr;
        bool face = p.z > E_Z2 - 0.3;
        hole = eraHoles(uv, eraStep(p, uv, ex, face), eraStep(p, uv, ey, face), face, fp / nv);
      }
      hole *= perf;
      vec3 grille = black ? vec3(0.017, 0.017, 0.019) : vec3(0.7, 0.7, 0.69);
      vec3 inside = black ? vec3(0.003) : vec3(0.055, 0.055, 0.058);
      // the white Era's face is a thin sheet over a pale layer, which its holes show, lit, seen at a slant
      float lit = !black && uKind > 0.5 && p.z > E_Z2 - 0.3 ? 1.0 - smoothstep(0.5, 0.92, nv) : 0.0;
      inside = mix(inside, vec3(0.26, 0.26, 0.255), lit);
      alb = mix(grille, inside, hole);
      rough = mix(black ? 0.6 : 0.62, 1.0, hole);
      cav *= 1.0 - 0.6 * hole * (1.0 - lit);
      solid = 1.0 - hole;
    }
  }
  float ao = calcAO(p, n) * cav;
  float sh = softShadow(p + n * 0.4, gKeyDir, uDark > 0.5 ? 9.0 : 6.0);
  vec3 F0 = vec3(0.04);
  vec3 col = alb / 3.14159 * irradiance(n, ao, sh);
  col += keySpec(n, v, rough, F0) * keyCol() * sh * cav * solid;
  float nv = max(dot(n, v), 1e-3);
  vec3 Fr = F0 + (1.0 - F0) * pow(1.0 - nv, 5.0) * (1.0 - rough) * 0.6;
  col += Fr * envRad(reflect(rd, n), rough) * ao * 0.5 * solid;
  return col;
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
  vec2 h = march(ro, rd, 1.0, 6000.0, pix);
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
  kind: SpeakerKind;
  finish: Finish;
  dark: boolean;
}

export type Layer = 'backdrop' | 'objects' | 'trace' | 'mask';

const scene = new GlScene('sonos', FRAG, ['uDark', 'uLayer', 'uKind', 'uFinish', 'uSS'] as const);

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
      gl.uniform1f(u.uKind, st.kind === 'era300' ? 1 : 0);
      gl.uniform1f(u.uFinish, st.finish === 'black' ? 1 : 0);
      // rendered pixels per shown pixel: the grille fades by the size it's shown at
      gl.uniform1f(u.uSS, Math.max(1, (region.w * density) / dest.w));
    },
    region,
    density,
    out,
    dest,
    clear,
  );
}
