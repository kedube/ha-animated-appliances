import {
  DROP_CUT,
  DROP_OUTER,
  PUCK,
  domeHeight,
  domeSlope,
  eyeRay,
  polyDistance,
  puckBounds,
  underHeight,
  underSlope,
  type Camera,
  type V3,
} from './model';

/**
 * Renders the measured puck (and the floor it stands on) by ray casting, so
 * every view is a true projection of one 3D shape rather than a drawing
 * traced from a single photo. Lighting is a small room: a large soft window
 * to the front-left, a soft overhead light, a narrow light low on the right
 * and a framed window behind (the one you see mirrored in the water), with a
 * bright ceiling, mid-grey walls and warm bounce light from the wooden
 * floor. The shell is
 * glossy white plastic: diffuse white under a clear coat (Schlick Fresnel,
 * F0 = 0.045), which is what gives the soft window reflections on the
 * shoulders and the bright far rim seen in Aqara's renders and photos.
 *
 * Results are cached per camera and theme: the images are drawn once and the
 * card only moves water over them.
 */
export interface Raster {
  url: string;
  /** Placement in output units. */
  x: number;
  y: number;
  w: number;
  h: number;
}

type RGB = [number, number, number];

interface Light {
  d: V3;
  cosIn: number;
  cosOut: number;
  L: RGB;
  /** Solid angle (sr), for diffuse lighting. */
  omega: number;
  /** A framed window instead of a round soft box: centre and half-size in degrees. */
  rect?: { az: number; el: number; hw: number; hh: number };
}

interface Env {
  /** Ceiling (straight up), walls (up to ~35°) and floor bounce. */
  zenith: RGB;
  horizon: RGB;
  ground: RGB;
  lights: Light[];
  /** Linear multiplier before tone mapping. */
  exposure: number;
}

function dirAzEl(az: number, el: number): V3 {
  const a = (az * Math.PI) / 180;
  const e = (el * Math.PI) / 180;
  return [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)];
}

function light(az: number, el: number, radiusDeg: number, L: RGB): Light {
  const r = (radiusDeg * Math.PI) / 180;
  return {
    d: dirAzEl(az, el),
    cosIn: Math.cos(r * 0.55),
    cosOut: Math.cos(r * 1.25),
    L,
    omega: 2 * Math.PI * (1 - Math.cos(r)),
  };
}

/** A window: a bright rectangle (in azimuth and elevation) with a cross bar. */
function windowLight(az: number, el: number, hw: number, hh: number, L: RGB): Light {
  const r = Math.max(hw, hh) * 1.3;
  const rad = (r * Math.PI) / 180;
  return {
    d: dirAzEl(az, el),
    cosIn: Math.cos(rad),
    cosOut: Math.cos(rad),
    L,
    omega: ((4 * hw * hh) / (180 * 180)) * Math.PI * Math.PI * Math.cos((el * Math.PI) / 180),
    rect: { az, el, hw, hh },
  };
}

const ENV_LIGHT: Env = {
  zenith: [0.98, 0.98, 1.0],
  horizon: [0.5, 0.5, 0.52],
  ground: [0.34, 0.27, 0.2],
  lights: [
    light(-38, 42, 17, [4.4, 4.4, 4.5]), // window, front-left
    light(170, 64, 24, [2.0, 2.0, 2.0]), // overhead, slightly behind
    light(108, 14, 8, [2.8, 2.8, 2.9]), // narrow light low on the right
    windowLight(174.5, 28.5, 4.5, 3.2, [12, 12, 12.4]), // window behind, to the right: the far rim, and its reflection in the water
  ],
  exposure: 1.0,
};

/** Evening: the same room lit by lamps, so the white shell reads grey with warm-white highlights. */
const ENV_DARK: Env = {
  zenith: [0.42, 0.42, 0.45],
  horizon: [0.11, 0.11, 0.125],
  ground: [0.09, 0.07, 0.05],
  lights: [
    light(-38, 42, 17, [4.6, 4.35, 4.05]),
    light(170, 64, 24, [1.0, 0.97, 0.93]),
    light(108, 14, 8, [1.9, 1.85, 1.8]),
    light(171.3, 28, 2.2, [6.4, 5.0, 3.5]), // a lamp behind, to the right: warm glints on the far rim and at the edge of the water
  ],
  exposure: 1.0,
};

const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/** Radiance arriving from direction d (unit). `lights` = false leaves out the light sources. */
function envRadiance(env: Env, d: V3, out: RGB, lights = true): RGB {
  const y = d[1];
  // Walls up to about 35°, a bright ceiling above 70°, a little darker just above the floor.
  const sky = smooth(0.57, 0.94, y);
  const low = 0.8 + 0.2 * smooth(0, 0.2, y);
  const h = smooth(-0.07, 0.07, y);
  // Below the horizon: the floor, darker straight down where the puck shades it.
  const g = 0.55 + 0.45 * Math.min(1, 1 + y);
  for (let i = 0; i < 3; i++) {
    const s = env.horizon[i] * low + (env.zenith[i] - env.horizon[i] * low) * sky;
    out[i] = env.ground[i] * g * (1 - h) + s * h;
  }
  if (!lights) return out;
  for (const l of env.lights) {
    const c = d[0] * l.d[0] + d[1] * l.d[1] + d[2] * l.d[2];
    if (c <= l.cosOut && !l.rect) continue;
    let k: number;
    if (l.rect) {
      if (c < l.cosOut) continue;
      const az = (Math.atan2(d[0], d[2]) * 180) / Math.PI;
      const el = (Math.asin(Math.max(-1, Math.min(1, y))) * 180) / Math.PI;
      let da = az - l.rect.az;
      da -= 360 * Math.round(da / 360);
      const de = el - l.rect.el;
      const soft = 0.35;
      k = smooth(l.rect.hw + soft, l.rect.hw - soft, Math.abs(da)) * smooth(l.rect.hh + soft, l.rect.hh - soft, Math.abs(de));
      // The frame's cross bar.
      k *= 1 - 0.9 * (1 - smooth(0.18, 0.32, Math.abs(da))) - 0.9 * (1 - smooth(0.16, 0.3, Math.abs(de)));
      if (k <= 0) continue;
    } else k = smooth(l.cosOut, l.cosIn, c);
    out[0] += l.L[0] * k;
    out[1] += l.L[1] * k;
    out[2] += l.L[2] * k;
  }
  return out;
}

/** Irradiance on a surface with normal n; `groundAo` dims the bounce light from below. */
function irradiance(env: Env, n: V3, groundAo: number, out: RGB): RGB {
  const up = 0.5 + 0.5 * n[1];
  for (let i = 0; i < 3; i++) {
    const sky = 0.62 * env.zenith[i] + 0.38 * env.horizon[i];
    out[i] = Math.PI * (sky * up + env.ground[i] * groundAo * (1 - up));
  }
  for (const l of env.lights) {
    // Area lights wrap a little past the terminator.
    const c = (n[0] * l.d[0] + n[1] * l.d[1] + n[2] * l.d[2] + 0.12) / 1.12;
    if (c <= 0) continue;
    out[0] += l.L[0] * l.omega * c;
    out[1] += l.L[1] * l.omega * c;
    out[2] += l.L[2] * l.omega * c;
  }
  return out;
}

const toSrgb = (x: number): number => {
  // Soft shoulder so the white shell keeps its modelling instead of clipping.
  const t = x < 0.78 ? x : 0.78 + 0.22 * (1 - Math.exp(-(x - 0.78) / 0.22));
  const v = t <= 0.0031308 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055;
  return Math.max(0, Math.min(255, Math.round(v * 255)));
};

// ---- the solid -----------------------------------------------------------------------------------

/** Which part of the solid a point is in: 0 outside, 1 shell, 2 probe. */
const OUT = 0;
const PROBE = 2;

function insideAt(x: number, y: number, z: number): number {
  if (y < 0 || y > PUCK.height) return OUT;
  const r2 = x * x + z * z;
  if (r2 > PUCK.r * PUCK.r) return OUT;
  if (y >= PUCK.probeBottom && y <= PUCK.probeTop) {
    const rr = PUCK.probeR * PUCK.probeR;
    const dz2 = z * z;
    if ((x - PUCK.probeX) ** 2 + dz2 <= rr || (x + PUCK.probeX) ** 2 + dz2 <= rr) return PROBE;
  }
  const rho = Math.sqrt(r2);
  if (y > domeHeight(rho) || y < underHeight(rho)) return OUT;
  return 1;
}

/** Surfaces of the solid. */
const Surf = { Dome: 1, Skirt: 2, Under: 3, Probe: 4 } as const;
type SurfId = (typeof Surf)[keyof typeof Surf];

interface Hit {
  t: number;
  p: V3;
  n: V3;
  surf: SurfId;
}

/** First intersection of a ray with the puck (t in mm along the unit direction). */
function trace(o: V3, d: V3): Hit | undefined {
  let t0 = 0;
  let t1 = Infinity;
  if (Math.abs(d[1]) < 1e-9) {
    if (o[1] < 0 || o[1] > PUCK.height) return undefined;
  } else {
    const a = (0 - o[1]) / d[1];
    const b = (PUCK.height - o[1]) / d[1];
    t0 = Math.max(t0, Math.min(a, b));
    t1 = Math.min(t1, Math.max(a, b));
  }
  const A = d[0] * d[0] + d[2] * d[2];
  const B = 2 * (o[0] * d[0] + o[2] * d[2]);
  const C = o[0] * o[0] + o[2] * o[2] - PUCK.r * PUCK.r;
  if (A < 1e-12) {
    if (C > 0) return undefined;
  } else {
    const disc = B * B - 4 * A * C;
    if (disc < 0) return undefined;
    const s = Math.sqrt(disc);
    t0 = Math.max(t0, (-B - s) / (2 * A));
    t1 = Math.min(t1, (-B + s) / (2 * A));
  }
  if (t0 >= t1) return undefined;
  const ox = o[0];
  const oy = o[1];
  const oz = o[2];
  const dx = d[0];
  const dy = d[1];
  const dz = d[2];
  let lo = t0;
  let hi = -1;
  let part = insideAt(ox + dx * t0, oy + dy * t0, oz + dz * t0);
  if (part) hi = t0;
  else {
    const step = 0.3;
    for (let t = t0 + step; ; t += step) {
      const tt = Math.min(t, t1);
      part = insideAt(ox + dx * tt, oy + dy * tt, oz + dz * tt);
      if (part) {
        hi = tt;
        break;
      }
      lo = tt;
      if (tt >= t1) return undefined;
    }
    for (let i = 0; i < 14; i++) {
      const m = (lo + hi) / 2;
      const pm = insideAt(ox + dx * m, oy + dy * m, oz + dz * m);
      if (pm) {
        hi = m;
        part = pm;
      } else lo = m;
    }
  }
  const p: V3 = [ox + dx * hi, oy + dy * hi, oz + dz * hi];
  const rho = Math.hypot(p[0], p[2]);
  const ux = rho > 1e-6 ? p[0] / rho : 0;
  const uz = rho > 1e-6 ? p[2] / rho : 0;
  if (part === PROBE) {
    const px = p[0] > 0 ? PUCK.probeX : -PUCK.probeX;
    const qx = p[0] - px;
    const qr = Math.hypot(qx, p[2]) || 1;
    if (p[1] - PUCK.probeBottom < 0.03) return { t: hi, p, n: [0, -1, 0], surf: Surf.Probe };
    return { t: hi, p, n: [qx / qr, 0, p[2] / qr], surf: Surf.Probe };
  }
  const dTop = domeHeight(rho) - p[1];
  const dUnder = p[1] - underHeight(rho);
  const dSide = p[1] >= PUCK.capBottom && p[1] <= PUCK.rimTop ? PUCK.r - rho : Infinity;
  if (dSide <= dTop && dSide <= dUnder) return { t: hi, p, n: [ux, 0, uz], surf: Surf.Skirt };
  if (dTop <= dUnder) {
    const phi = domeSlope(rho);
    const s = Math.sin(phi);
    return { t: hi, p, n: [s * ux, Math.cos(phi), s * uz], surf: Surf.Dome };
  }
  const k = underSlope(rho);
  const len = Math.hypot(k, 1);
  return { t: hi, p, n: [(k * ux) / len, -1 / len, (k * uz) / len], surf: Surf.Under };
}

// ---- shading -------------------------------------------------------------------------------------

const WHITE: RGB = [0.8, 0.8, 0.81];
/** Real photos put the printed drop at about 45 % of the shell's brightness, faintly cool. */
const DROP_GREY: RGB = [0.355, 0.37, 0.385];
const BOTTOM_GREY: RGB = [0.5, 0.52, 0.55];

export interface ShadeOpts {
  env: Env;
  /** Optional colour multiplier (trace overlays). */
  tint?: RGB;
}

const tmpA: RGB = [0, 0, 0];
const tmpB: RGB = [0, 0, 0];

/** Linear radiance leaving a hit toward direction v (unit, from the surface to the eye). */
function shade(h: Hit, v: V3, fp: number, o: ShadeOpts, out: RGB): RGB {
  const { env } = o;
  const n = h.n;
  let albedo: RGB = WHITE;
  let f0 = 0.045;
  let specK = 1;
  let groundAo = 1;
  const y = h.p[1];
  if (h.surf === Surf.Dome) {
    const rho = Math.hypot(h.p[0], h.p[2]);
    if (rho < 7.2) {
      const so = polyDistance(DROP_OUTER, h.p[0], h.p[2]);
      if (so < fp) {
        const sc = polyDistance(DROP_CUT, h.p[0], h.p[2]);
        const cov = Math.min(1, Math.max(0, 0.5 - so / fp)) * (1 - Math.min(1, Math.max(0, 0.5 - sc / fp)));
        if (cov > 0) {
          albedo = [
            WHITE[0] + (DROP_GREY[0] - WHITE[0]) * cov,
            WHITE[1] + (DROP_GREY[1] - WHITE[1]) * cov,
            WHITE[2] + (DROP_GREY[2] - WHITE[2]) * cov,
          ];
          specK = 1 - 0.25 * cov; // pad-printed ink is a little less glossy
        }
      }
    }
    groundAo = 0.55 + 0.45 * smooth(PUCK.capBottom, 9, y);
  } else if (h.surf === Surf.Skirt) {
    groundAo = 0.35 + 0.3 * smooth(PUCK.capBottom, PUCK.rimTop, y);
  } else if (h.surf === Surf.Under) {
    const rho = Math.hypot(h.p[0], h.p[2]);
    albedo = rho > PUCK.lipInner ? WHITE : BOTTOM_GREY;
    f0 = 0.035;
    specK = 0.5;
    groundAo = 0.25; // under the puck the floor is in its own shadow
  } else {
    albedo = [0.2, 0.2, 0.21];
    f0 = 0.6;
    specK = 1;
    groundAo = 0.3;
  }
  const E = irradiance(env, n, groundAo, tmpA);
  const ndv = Math.max(0, n[0] * v[0] + n[1] * v[1] + n[2] * v[2]);
  const F = f0 + (1 - f0) * Math.pow(1 - ndv, 5);
  const r: V3 = [2 * ndv * n[0] - v[0], 2 * ndv * n[1] - v[1], 2 * ndv * n[2] - v[2]];
  const L = envRadiance(env, r, tmpB);
  // Reflections of the floor are dimmed near the puck, where it shades the floor.
  const below = r[1] < 0 ? groundAo : 1;
  for (let i = 0; i < 3; i++) {
    const diff = (albedo[i] / Math.PI) * E[i] * (1 - F);
    out[i] = (diff + F * L[i] * specK * below) * env.exposure * (o.tint ? o.tint[i] : 1);
  }
  return out;
}

// ---- images --------------------------------------------------------------------------------------

/**
 * Images are drawn by generators that yield after every row, so the full-size
 * versions can be drawn in the background in slices of a few milliseconds
 * (a wall tablet stays responsive) while a quick low-resolution pass stands
 * in. Everything is cached for the page: every card shares the same images.
 */
type Frames = Record<string, Raster>;
type Gen = Generator<void, Frames, void>;

const cache = new Map<string, Frames>();
const jobs = new Map<string, { gen: Gen; ready: Set<() => void> }>();
let pumping = false;

function finish(g: Gen): Frames {
  for (;;) {
    const r = g.next();
    if (r.done) return r.value;
  }
}

function pump(): void {
  if (pumping) return;
  pumping = true;
  const slice = () => {
    const t0 = performance.now();
    for (const [key, job] of jobs) {
      while (performance.now() - t0 < 8) {
        const r = job.gen.next();
        if (r.done) {
          cache.set(key, r.value);
          jobs.delete(key);
          for (const cb of job.ready) cb();
          break;
        }
      }
      if (performance.now() - t0 >= 8) break;
    }
    if (jobs.size) setTimeout(slice, 0);
    else pumping = false;
  };
  setTimeout(slice, 0);
}

/** Cached frames for `key`, else a quick stand-in now and the full set later (`ready` is called then). */
function progressive(key: string, full: () => Gen, quick: () => Gen, ready: () => void): Frames {
  const hit = cache.get(key);
  if (hit) return hit;
  let job = jobs.get(key);
  if (!job) {
    job = { gen: full(), ready: new Set() };
    jobs.set(key, job);
    pump();
  }
  job.ready.add(ready);
  const qk = `${key}|quick`;
  let q = cache.get(qk);
  if (!q) {
    q = finish(quick());
    cache.set(qk, q);
  }
  return q;
}

function canvasFor(w: number, h: number): { c: HTMLCanvasElement; g: CanvasRenderingContext2D; img: ImageData } | undefined {
  if (typeof document === 'undefined') return undefined;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  if (!g) return undefined;
  return { c, g, img: g.createImageData(w, h) };
}

/** The puck on a transparent background, placed over its own bounding box. */
function* puckGen(cam: Camera, dark: boolean, density: number, tint?: RGB): Gen {
  const b = puckBounds(cam);
  const pad = 2 / density;
  const x0 = Math.floor((b.x - pad) * density) / density;
  const y0 = Math.floor((b.y - pad) * density) / density;
  const W = Math.ceil((b.w + 2 * pad) * density) + 1;
  const H = Math.ceil((b.h + 2 * pad) * density) + 1;
  const cv = canvasFor(W, H);
  if (!cv) return {};
  const so: ShadeOpts = { env: dark ? ENV_DARK : ENV_LIGHT, tint };
  const data = cv.img.data;
  const mask = new Uint8Array(W * H);
  const col = new Float32Array(W * H * 3);
  const c: RGB = [0, 0, 0];
  const pixMM = (t: number) => (cam.focal ? t / (cam.focal * density) : 1 / (cam.scale * density));
  const sample = (sx: number, sy: number, out: RGB): boolean => {
    const ray = eyeRay(cam, sx, sy);
    const h = trace(ray.o, ray.d);
    if (!h) return false;
    const v: V3 = [-ray.d[0], -ray.d[1], -ray.d[2]];
    const ndv = Math.max(0.15, h.n[0] * v[0] + h.n[1] * v[1] + h.n[2] * v[2]);
    shade(h, v, pixMM(h.t) / Math.sqrt(ndv), so, out);
    return true;
  };
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < W; i++) {
      const k = j * W + i;
      if (sample(x0 + (i + 0.5) / density, y0 + (j + 0.5) / density, c)) {
        mask[k] = 1;
        col[k * 3] = c[0];
        col[k * 3 + 1] = c[1];
        col[k * 3 + 2] = c[2];
      }
    }
    yield;
  }
  // Anti-alias the silhouette: 4×4 samples wherever coverage changes between neighbours.
  const S = 4;
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < W; i++) {
      const k = j * W + i;
      const m = mask[k];
      let edge = false;
      for (let dj = -1; dj <= 1 && !edge; dj++) {
        for (let di = -1; di <= 1; di++) {
          const ii = i + di;
          const jj = j + dj;
          if (ii < 0 || jj < 0 || ii >= W || jj >= H) continue;
          if (mask[jj * W + ii] !== m) {
            edge = true;
            break;
          }
        }
      }
      const p = k * 4;
      if (!edge) {
        if (m) {
          data[p] = toSrgb(col[k * 3]);
          data[p + 1] = toSrgb(col[k * 3 + 1]);
          data[p + 2] = toSrgb(col[k * 3 + 2]);
          data[p + 3] = 255;
        }
        continue;
      }
      let n = 0;
      let r = 0;
      let g = 0;
      let bl = 0;
      for (let sj = 0; sj < S; sj++) {
        for (let si = 0; si < S; si++) {
          if (sample(x0 + (i + (si + 0.5) / S) / density, y0 + (j + (sj + 0.5) / S) / density, c)) {
            n++;
            r += c[0];
            g += c[1];
            bl += c[2];
          }
        }
      }
      if (!n) continue;
      data[p] = toSrgb(r / n);
      data[p + 1] = toSrgb(g / n);
      data[p + 2] = toSrgb(bl / n);
      data[p + 3] = Math.round((255 * n) / (S * S));
    }
    yield;
  }
  cv.g.putImageData(cv.img, 0, 0);
  return { puck: { url: cv.c.toDataURL('image/png'), x: x0, y: y0, w: W / density, h: H / density } };
}

/**
 * The floor seen by the camera over (0, 0, w, h), twice: dry, and under a
 * film of water `water` mm deep. The wet one is revealed through the
 * puddle's outline. Under water the wood is darker and richer (the film
 * fills its satin finish), and the surface mirrors the room and the puck
 * itself (each eye ray is reflected off the water and traced into the puck),
 * weighted by water's Fresnel reflectance (F0 = 0.02). `boost` lifts only the
 * puck's reflection, so it reads at this angle.
 */
function* floorGen(cam: Camera, dark: boolean, density: number, w: number, h: number, water: number, boost: number): Gen {
  const W = Math.round(w * density);
  const H = Math.round(h * density);
  const dry = canvasFor(W, H);
  const wetc = canvasFor(W, H);
  if (!dry || !wetc) return {};
  const env = dark ? ENV_DARK : ENV_LIGHT;
  const so: ShadeOpts = { env };
  const dd = dry.img.data;
  const wd = wetc.img.data;
  const alb: RGB = [0, 0, 0];
  const L: RGB = [0, 0, 0];
  const R: RGB = [0, 0, 0];
  const E = irradiance(env, [0, 1, 0], 1, [0, 0, 0]);
  const glare = env.lights[env.lights.length - 1];
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < W; i++) {
      const sx = (i + 0.5) / density;
      const sy = (j + 0.5) / density;
      const ray = eyeRay(cam, sx, sy);
      if (ray.d[1] >= 0) continue;
      const k = (j * W + i) * 4;
      const t = (0 - ray.o[1]) / ray.d[1];
      const px = ray.o[0] + ray.d[0] * t;
      const pz = ray.o[2] + ray.d[2] * t;
      const cosI = Math.max(0.05, -ray.d[1]);
      const fp = (cam.focal ? t / (cam.focal * density) : 1 / (cam.scale * density)) / Math.sqrt(cosI);
      oak(px, pz, fp, dark, alb);
      // A gentle fall-off of light away from the window, front-left, and the puck's own shadow:
      // the floor under its overhang sees little of the room, and the floor around it a bit less of the sky.
      const pool = 0.9 + 0.1 * Math.exp(-((px + 30) ** 2 + (pz - 10) ** 2) / (2 * 140 * 140));
      const occ = shadowAt(px, pz);
      // Dry: satin lacquer, a broad blurred reflection of the room (no sharp images of the lights)
      // and a wide soft glare toward the window behind; both stronger at grazing angles.
      const rd: V3 = [ray.d[0], -ray.d[1], ray.d[2]];
      envRadiance(env, rd, L, false);
      const gc = rd[0] * glare.d[0] + rd[1] * glare.d[1] + rd[2] * glare.d[2];
      const gk = (dark ? 0.03 : 0.1) * Math.exp(-(1 - gc) / 0.02);
      const Fs = 0.04 + 0.96 * Math.pow(1 - cosI, 5);
      const sheen = Fs * 0.55;
      // Wet: the water surface sits `water` mm up; reflect there and look for the puck.
      const tw = (water - ray.o[1]) / ray.d[1];
      const wp: V3 = [ray.o[0] + ray.d[0] * tw, water, ray.o[2] + ray.d[2] * tw];
      const hit = trace(wp, rd);
      if (hit) shade(hit, [-rd[0], -rd[1], -rd[2]], 0.25, so, R);
      else envRadiance(env, rd, R);
      const Fw = Math.min(1, (0.02 + 0.98 * Math.pow(1 - cosI, 5)) * (hit ? boost : 1));
      for (let c = 0; c < 3; c++) {
        const diff = (alb[c] / Math.PI) * E[c] * pool * occ;
        dd[k + c] = toSrgb((diff * (1 - sheen) + sheen * Math.min(L[c] + glare.L[c] * gk, 2.2)) * env.exposure);
        // Wet wood: darker and more saturated where the film fills the satin finish.
        const wet = (Math.pow(alb[c], 1.65) * E[c] * pool * occ) / Math.PI;
        wd[k + c] = toSrgb((wet * (1 - Fw) + Fw * R[c]) * env.exposure);
      }
      dd[k + 3] = 255;
      wd[k + 3] = 255;
    }
    yield;
  }
  dry.g.putImageData(dry.img, 0, 0);
  wetc.g.putImageData(wetc.img, 0, 0);
  return {
    dry: { url: dry.c.toDataURL('image/jpeg', 0.9), x: 0, y: 0, w, h },
    wet: { url: wetc.c.toDataURL('image/jpeg', 0.9), x: 0, y: 0, w, h },
  };
}

/**
 * Light reaching the floor around the puck (1 = open floor). Under the
 * overhang only a little gets in through the 2.2 mm gap; outside, the puck
 * hides less and less of the sky. Continuous at the rim.
 */
function shadowAt(x: number, z: number): number {
  const r = Math.hypot(x, z);
  if (r <= PUCK.r) return 0.1 + 0.1 * smooth(PUCK.footR, PUCK.r, r);
  const d = r - PUCK.r;
  return 1 - 0.8 * (0.75 * Math.exp(-d / 3) + 0.25 * Math.exp(-d / 15));
}

export interface StageImages {
  floor?: Raster;
  wet?: Raster;
  puck?: Raster;
}

/**
 * Everything the stage needs, at `density` pixels per stage unit. Returns at
 * once: cached images, or quick stand-ins while the full ones are drawn in
 * the background (`ready` is called when they land).
 */
export function stageImages(
  cam: Camera,
  key: string,
  o: { dark: boolean; density: number; w: number; h: number; water: number; boost: number },
  ready: () => void,
): StageImages {
  // The floor is soft texture: 1.6 px per unit is plenty, and it halves the work.
  const fd = Math.min(1.6, o.density);
  const floors = progressive(
    `floor|${key}|${o.dark}|${fd}`,
    () => floorGen(cam, o.dark, fd, o.w, o.h, o.water, o.boost),
    () => floorGen(cam, o.dark, 0.5, o.w, o.h, o.water, o.boost),
    ready,
  );
  const puck = progressive(`puck|${key}|${o.dark}|${o.density}`, () => puckGen(cam, o.dark, o.density), () => puckGen(cam, o.dark, 1), ready);
  return { floor: floors.dry, wet: floors.wet, puck: puck.puck };
}

/** The puck alone, drawn now (alignment checks against reference images). */
export function puckImageNow(cam: Camera, key: string, density: number, tint?: RGB): Raster | undefined {
  const k = `trace|${key}|${density}|${tint ?? ''}`;
  let f = cache.get(k);
  if (!f) {
    f = finish(puckGen(cam, false, density, tint));
    cache.set(k, f);
  }
  return f.puck;
}

// ---- the floor -------------------------------------------------------------------------------------

function hash2(i: number, j: number): number {
  let h = (i * 374761393 + j * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function vnoise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1;
}

/** Plank direction in plan (degrees from the x axis), board width and length (mm). */
const PLANK = { angle: -14, width: 132, length: 1180 };

/**
 * Wood albedo (linear) at a floor point: oak boards cut from the log. Each
 * board's growth rings are circles about the log's pith, which lies some way
 * below the board and is tilted along it, so the cut shows them as long
 * cathedral arches near the pith and close straight stripes toward the edges.
 * Pores, colour streaks and board seams on top. `fp` is the pixel footprint
 * in mm, used to fade detail finer than a pixel (no moiré in the distance).
 */
function oak(x: number, z: number, fp: number, dark: boolean, out: RGB): RGB {
  const a = (PLANK.angle * Math.PI) / 180;
  const u = x * Math.cos(a) + z * Math.sin(a);
  const v = -x * Math.sin(a) + z * Math.cos(a) + 41;
  const row = Math.floor(v / PLANK.width);
  const vl = v - row * PLANK.width;
  const board = Math.floor((u + row * 377) / PLANK.length);
  const s1 = hash2(row, board);
  const s2 = hash2(board + 17, row - 5);
  const s3 = hash2(row * 7 + 3, board * 13 + 1);
  // Where the pith ran, relative to the board centre, and how deep below the surface.
  const pith = (s1 - 0.5) * 0.9 * PLANK.width;
  const depth = 8 + 48 * s2 + 0.11 * (s3 - 0.5) * u + 3 * vnoise(u * 0.004 + s1 * 40, row);
  const dv = vl - PLANK.width / 2 - pith;
  const R = Math.sqrt(dv * dv + depth * depth) + 1.5 * vnoise(u * 0.015 + s2 * 70, vl * 0.05 + row);
  const lambda = 2.4 + 1.6 * s3;
  // Good and lean years: ring spacing wanders from one ring to the next.
  const ring = R / lambda + 0.45 * vnoise(R * 0.22, s1 * 9 + row);
  const fr = ring - Math.floor(ring);
  // Rings crowd together where the cut slices them steeply; fade those finer than a pixel or two.
  const spacing = lambda / Math.max(0.04, Math.abs(dv) / Math.max(1, R));
  const ringK = (1 - smooth(0.18, 0.45, fp / spacing)) * (0.55 + 0.45 * s2);
  const late = (smooth(0.42, 0.72, fr) - smooth(0.8, 1.0, fr)) * ringK;
  // Earlywood pores: short dark dashes along the grain.
  const poreK = (1 - smooth(0.12, 0.3, fp)) * (1 - smooth(0.25, 0.45, fr)) * ringK;
  const pore = poreK > 0 ? Math.max(0, vnoise(u * 0.6 + s3 * 31, vl * 4.5) - 0.35) * poreK : 0;
  // Long soft colour streaks along the board, and a tone per board.
  const streak = vnoise(u * 0.003 + s3 * 13, vl * 0.05 + row * 7);
  const ds = Math.min(vl, PLANK.width - vl);
  const seam = 1 - 0.5 * (1 - smooth(0.1, 0.4 + fp, ds));
  const tone = (0.93 + 0.14 * (s1 - 0.5)) * (1 + 0.07 * streak) * (1 - 0.085 * late - 0.3 * pore) * seam;
  const base: RGB = dark ? [0.2, 0.13, 0.08] : [0.55, 0.4, 0.245];
  out[0] = base[0] * tone;
  out[1] = base[1] * tone * (1 - 0.04 * late);
  out[2] = base[2] * tone * (1 - 0.08 * late);
  return out;
}
