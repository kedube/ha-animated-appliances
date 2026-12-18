/**
 * What the card shows printing. Home Assistant knows how far a print has
 * got but not what it is, so the plate shows one of four toys being built up
 * a layer at a time, as far as the job has got: a rocket, a sitting cat, a
 * castle tower or a robot. Each finishes with its best part (the rocket's
 * nose, the cat's ears, the tower's battlements, the robot's antenna). The
 * job's name picks one (a rocket for "rocket_v2", say, or else one of the
 * four, always the same for that job); `print_shape` sets one, or the
 * twisted vase the card drew before.
 *
 * The toys are designed 1 unit tall, standing on y = 0, facing the front
 * (+z), and scaled to the print's height; gl.ts draws them, cut off at the
 * height printed so far, and the toolhead's moves keep within their width
 * at that height (toyHalfWidth).
 */

export type Toy = 'rocket' | 'cat' | 'castle' | 'robot';
export type PrintShape = Toy | 'vase';

export const TOYS: readonly Toy[] = ['rocket', 'cat', 'castle', 'robot'];
export const PRINT_SHAPES: readonly PrintShape[] = [...TOYS, 'vase'];

/** The shader's number for each shape (uShape). */
export const SHAPE_CODE: Record<PrintShape, number> = { rocket: 0, cat: 1, castle: 2, robot: 3, vase: 4 };

/** The smallest a toy is drawn (mm): a shorter print still gets a toy that can be made out. */
export const TOY_MIN_H = 100;

/** Words in a job's name that ask for a toy. */
const NAMED: ReadonlyArray<[RegExp, Toy]> = [
  [/rocket|spaceship/, 'rocket'],
  [/(^|[^a-z])(cats?|kitt(y|ies|ens?))([^a-z]|$)/, 'cat'],
  [/castle|(^|[^a-z])(tower|rook)s?([^a-z]|$)/, 'castle'],
  [/robot|(^|[^a-z])bots?([^a-z]|$)/, 'robot'],
];

/** FNV-1a, 32 bits. */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/** The toy for a job: one its name asks for, else one picked from its name (the same all through the job). */
export function toyFor(job: string | undefined): Toy {
  const name = (job ?? '').trim().toLowerCase();
  for (const [re, toy] of NAMED) if (re.test(name)) return toy;
  return name ? TOYS[hash(name) % TOYS.length] : 'rocket';
}

/** The shape to draw: the configured one, else the job's toy. */
export function printShape(configured: string | undefined, job: string | undefined): PrintShape {
  return configured && (PRINT_SHAPES as readonly string[]).includes(configured) ? (configured as PrintShape) : toyFor(job);
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t));

/**
 * About how far a toy reaches to either side (in its units, at a height t of 0–1) where the nozzle is
 * printing, as the shader shapes it: for the toolhead's moves.
 */
export function toyHalfWidth(toy: Toy, t: number): number {
  switch (toy) {
    case 'rocket':
      // the fins (the front two reach 0.3 at 30° from the sides), the body, the nose
      if (t < 0.12) return 0.26;
      if (t < 0.44) return lerp(0.25, 0.13, (t - 0.12) / 0.32);
      if (t < 0.66) return 0.13;
      return Math.max(0.02, -0.3796 + Math.sqrt(Math.max(0, 0.2597 - (t - 0.66) ** 2)));
    case 'cat':
      // the haunches and tail, the body, the head, the ears
      if (t < 0.2) return 0.27;
      if (t < 0.52) return 0.2;
      if (t < 0.84) return 0.19;
      return lerp(0.2, 0.12, (t - 0.84) / 0.16);
    case 'castle':
      // the plinth, the tower, the corbels, the parapet and battlements
      if (t < 0.07) return 0.3;
      if (t < 0.74) return 0.245 - 0.03 * t;
      return lerp(0.223, 0.29, (t - 0.74) / 0.06);
    case 'robot':
      // the feet, the legs, the body and arms, the neck, the head and its bolts, the antenna
      if (t < 0.07) return 0.18;
      if (t < 0.22) return 0.15;
      if (t < 0.55) return 0.29;
      if (t < 0.62) return 0.05;
      if (t < 0.86) return 0.17;
      return 0.035;
  }
}

/** The toys in GLSL: sdToy(p, shape) for p in a toy's units, shape a SHAPE_CODE (0–3). */
export const TOY_GLSL = `
// ---- the toys (1 unit tall, standing on y = 0, facing +z) -----------------------------------------------
float tSmin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
float tEll(vec3 p, vec3 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / k1;
}
float tCap(vec3 p, vec3 a, vec3 b, float r) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}
float tBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

/** A rocket on three fins: a porthole at the front, bands round the body, an ogive nose. */
float toyRocket(vec3 p) {
  float r = length(p.xz);
  // the body, and the nose: a tangent ogive (a circle's arc in r and y) up to its tip at 1
  float d = max(r - 0.13, max(0.1 - p.y, p.y - 0.66));
  d = min(d, max(length(vec2(r, p.y) - vec2(-0.3796, 0.66)) - 0.5096, 0.66 - p.y));
  // a band where the nose meets the body, and one round the bottom
  d = min(d, max(r - 0.138, abs(p.y - 0.655) - 0.012));
  d = min(d, max(r - 0.138, abs(p.y - 0.125) - 0.018));
  // the engine's bell under it
  d = min(d, max(r - mix(0.095, 0.07, clamp(p.y / 0.12, 0.0, 1.0)), max(0.015 - p.y, p.y - 0.12)) * 0.9);
  // three fins, swept back, their edges rounded: two reaching forward to the left and right, one at the back
  float fa = mod(atan(p.z, p.x) - 0.5236 + 1.0472, 2.0944) - 1.0472;
  float s = r * cos(fa);
  float th = abs(r * sin(fa));
  float prof = max(max(s - 0.3, -p.y), dot(vec2(s, p.y) - vec2(0.29, 0.12), vec2(0.883, 0.469)));
  float fin = max(max(prof, th - 0.014), 0.1 - s) - 0.005;
  d = tSmin(d, fin, 0.012);
  // the porthole: a round window sunk in a raised ring
  vec2 w = p.xy - vec2(0.0, 0.5);
  d = max(d, -max(length(w) - 0.048, 0.112 - p.z));
  d = min(d, length(vec2(length(w) - 0.058, p.z - 0.122)) - 0.014);
  return d;
}

/** A cat sitting up: haunches, front legs and paws, the head with its eyes, nose and ears, the tail curled round. */
float toyCat(vec3 p) {
  vec3 q = vec3(abs(p.x), p.y, p.z);
  float d = tEll(p - vec3(0.0, 0.27, -0.02), vec3(0.2, 0.28, 0.17));
  d = tSmin(d, tEll(q - vec3(0.12, 0.13, -0.04), vec3(0.12, 0.13, 0.14)), 0.06);
  // the front legs, down the chest to the paws
  d = tSmin(d, tCap(q, vec3(0.055, 0.05, 0.12), vec3(0.06, 0.32, 0.07), 0.045), 0.03);
  d = tSmin(d, tEll(q - vec3(0.06, 0.035, 0.15), vec3(0.05, 0.035, 0.06)), 0.02);
  // the head and its muzzle
  vec3 h = p - vec3(0.0, 0.68, 0.03);
  d = tSmin(d, tEll(h, vec3(0.19, 0.16, 0.16)), 0.06);
  d = tSmin(d, tEll(vec3(abs(h.x) - 0.04, h.y + 0.06, h.z - 0.12), vec3(0.055, 0.04, 0.045)), 0.02);
  // the ears: flat triangles, leaning out
  vec3 e = q - vec3(0.11, 0.8, 0.02);
  e.xy = mat2(0.9394, 0.3429, -0.3429, 0.9394) * e.xy;
  vec2 tq = vec2(abs(e.x), e.y);
  float tri = max(dot(tq - vec2(0.065, 0.0), vec2(0.934, 0.357)), -tq.y - 0.04);
  d = tSmin(d, max(tri, abs(e.z) - 0.028) - 0.012, 0.02);
  // the eyes sunk in, a nose on the muzzle
  d = max(d, -tEll(vec3(abs(h.x) - 0.075, h.y - 0.015, h.z - 0.148), vec3(0.036, 0.024, 0.03)));
  d = min(d, tEll(h - vec3(0.0, -0.035, 0.175), vec3(0.022, 0.016, 0.016)));
  // the tail, from the back round the right to the front, its tip lifting
  vec3 t = p - vec3(0.0, 0.045, -0.02);
  float a = clamp(atan(t.z, t.x), -1.9, 0.75);
  vec3 c = vec3(cos(a) * 0.245, max(a - 0.3, 0.0) * 0.06, sin(a) * 0.245);
  d = tSmin(d, length(t - c) - 0.04, 0.03);
  return d;
}

/** A castle tower: a plinth, coursed stone, an arched door, arrow slits, corbels and a crenellated parapet. */
float toyCastle(vec3 p) {
  float r = length(p.xz);
  float d = max(r - 0.3, p.y - 0.07);
  // the tower, a little narrower as it rises, the courses of stone grooved
  float tr = 0.245 - 0.03 * p.y;
  float tower = max(r - tr, p.y - 0.8);
  float course = abs(fract(p.y / 0.075 + 0.5) - 0.5) * 0.075;
  tower = max(tower, -max(course - 0.005, tr - 0.008 - r));
  d = min(d, tower);
  // the corbels flaring out under the parapet, the parapet, and its battlements (eight, one facing the front,
  // with gaps between)
  d = min(d, max(r - tr - max(p.y - 0.74, 0.0) * 1.1, max(0.72 - p.y, p.y - 0.8)));
  d = min(d, max(r - 0.29, abs(p.y - 0.86) - 0.06));
  float wall = max(max(r - 0.29, 0.215 - r), max(p.y - 1.0, 0.9 - p.y));
  float sec = (mod(atan(p.z, p.x) + 0.3927, 0.7854) - 0.3927) * r;
  d = min(d, max(wall, abs(sec) - 0.07));
  d = max(d, -max(0.215 - r, 0.92 - p.y));
  // the door: an arch at the front, sunk in
  vec2 dq = vec2(p.x, p.y - 0.07);
  float door = min(max(abs(dq.x) - 0.055, max(dq.y - 0.14, -dq.y)), length(dq - vec2(0.0, 0.14)) - 0.055);
  d = max(d, -max(door, 0.19 - p.z));
  // two arrow slits above it
  float slit = min(max(abs(p.x) - 0.013, abs(p.y - 0.42) - 0.055), max(abs(p.x) - 0.013, abs(p.y - 0.6) - 0.045));
  d = max(d, -max(slit, 0.2 - p.z));
  return d;
}

/** A robot: boxy feet and legs, a body with a sunk panel and two buttons, arms with round hands, a head with eyes, a mouth, ear bolts and an antenna. */
float toyRobot(vec3 p) {
  vec3 q = vec3(abs(p.x), p.y, p.z);
  float d = tBox(q - vec3(0.1, 0.035, 0.02), vec3(0.075, 0.035, 0.11), 0.015);
  d = min(d, max(length(q.xz - vec2(0.1, 0.0)) - 0.045, abs(p.y - 0.14) - 0.09));
  // the body, its panel sunk in the front, two buttons on it
  d = min(d, tBox(p - vec3(0.0, 0.39, 0.0), vec3(0.19, 0.16, 0.13), 0.035));
  d = max(d, -max(max(abs(p.x) - 0.11, abs(p.y - 0.38) - 0.075), 0.115 - p.z));
  d = min(d, length(q - vec3(0.045, 0.38, 0.112)) - 0.024);
  // the arms: shoulders, the arm hanging a little forward, a round hand
  d = min(d, length(q - vec3(0.215, 0.5, 0.0)) - 0.055);
  d = tSmin(d, tCap(q, vec3(0.235, 0.5, 0.0), vec3(0.255, 0.31, 0.05), 0.04), 0.02);
  d = min(d, length(q - vec3(0.255, 0.27, 0.06)) - 0.048);
  // the neck and the head
  d = min(d, max(length(p.xz) - 0.045, abs(p.y - 0.585) - 0.04));
  d = min(d, tBox(p - vec3(0.0, 0.74, 0.005), vec3(0.14, 0.115, 0.115), 0.03));
  // the eyes (sunk, a pupil in each), the mouth, the ear bolts
  vec3 e = q - vec3(0.06, 0.765, 0.0);
  d = max(d, -max(length(e.xy) - 0.035, 0.1 - e.z));
  d = min(d, length(e - vec3(0.0, 0.0, 0.1)) - 0.018);
  d = max(d, -max(max(abs(p.x) - 0.06, abs(p.y - 0.685) - 0.011), 0.105 - p.z));
  d = min(d, max(length(q.zy - vec2(0.005, 0.74)) - 0.03, abs(q.x - 0.15) - 0.02));
  // the antenna
  d = min(d, max(length(p.xz) - 0.011, max(0.85 - p.y, p.y - 0.95)));
  d = min(d, length(p - vec3(0.0, 0.958, 0.0)) - 0.035);
  return d;
}

float sdToy(vec3 p, float shape) {
  float d = shape < 0.5 ? toyRocket(p) : shape < 1.5 ? toyCat(p) : shape < 2.5 ? toyCastle(p) : toyRobot(p);
  // nothing below the plate
  return max(d, -p.y);
}
`;

/** Each toy's outline for the printer's touchscreen (a 1 × 1 box, y down), drawn in the print's colour. */
export const TOY_THUMBS: Record<Toy, string> = {
  rocket:
    'M0.5 0.1C0.58 0.18 0.604 0.29 0.604 0.39V0.57L0.73 0.82L0.74 0.92H0.6V0.9H0.4V0.92H0.26L0.27 0.82L0.396 0.57V0.39C0.396 0.29 0.42 0.18 0.5 0.1Z',
  cat:
    'M0.36 0.92C0.25 0.92 0.24 0.8 0.3 0.72C0.33 0.6 0.36 0.52 0.4 0.47C0.36 0.44 0.35 0.38 0.37 0.33L0.36 0.15L0.46 0.26H0.54L0.64 0.15L0.63 0.33C0.65 0.38 0.64 0.44 0.6 0.47C0.64 0.52 0.67 0.6 0.7 0.72C0.72 0.78 0.76 0.84 0.8 0.82C0.84 0.8 0.84 0.86 0.8 0.89C0.75 0.93 0.7 0.92 0.64 0.92Z',
  castle:
    'M0.26 0.92V0.86H0.3L0.32 0.36L0.27 0.29V0.2H0.33V0.13H0.4V0.2H0.46V0.13H0.54V0.2H0.6V0.13H0.67V0.2H0.73V0.29L0.68 0.36L0.7 0.86H0.74V0.92Z',
  robot:
    'M0.48 0.17A0.03 0.03 0 1 1 0.52 0.17V0.22H0.6V0.42H0.54V0.47H0.66L0.71 0.5V0.69H0.66V0.56H0.64V0.75H0.58V0.86H0.62V0.92H0.53V0.75H0.47V0.92H0.38V0.86H0.42V0.75H0.36V0.56H0.34V0.69H0.29V0.5L0.34 0.47H0.46V0.42H0.4V0.22H0.48Z',
};
