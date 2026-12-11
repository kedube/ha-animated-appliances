import { DOOR, WELL, type Kind } from './model';
import { LIFTER, MAX_GARMENTS, type DrumState } from './gl';

/**
 * The load in the drum, moving as a front loader moves it: each garment a
 * soft body pressed out against the wall, carried up by friction and the
 * lifters as the drum turns until gravity outweighs the turn (at a washer's
 * 50 rpm on a 292 mm radius that's about 40° short of the top), then thrown
 * across to land on the rest; floated and slowed in the water; pinned flat
 * round the wall once the drum spins faster than gravity can pull it off
 * (above about 60 rpm). Garments push each other apart, so they pile up.
 *
 * Units are mm, seconds and radians; x and y about the drum's axis, z as the
 * model's (toward you). The drum turns counterclockwise for positive speed.
 */

/** One garment: its kind decides its shape in the shader (a sheet or a bundle) and its size. */
interface Garment {
  p: [number, number, number];
  v: [number, number, number];
  q: [number, number, number, number];
  w: [number, number, number];
  r: [number, number, number];
  amp: number;
  /** How close its middle comes to the wall or to another garment's. */
  rc: number;
  col: [number, number, number];
  seed: number;
  /** Seconds it's been off the wall (thrown). */
  air: number;
}

type Shape = { r: [number, number, number]; amp: number; sheet: boolean };
const SHAPES: Record<string, Shape> = {
  towel: { r: [215, 165, 12], amp: 36, sheet: true },
  tee: { r: [190, 150, 8], amp: 34, sheet: true },
  shirt: { r: [205, 160, 8], amp: 36, sheet: true },
  pillowcase: { r: [200, 135, 7], amp: 30, sheet: true },
  jeans: { r: [175, 95, 58], amp: 22, sheet: false },
  hoodie: { r: [165, 122, 70], amp: 24, sheet: false },
  sweats: { r: [160, 100, 56], amp: 22, sheet: false },
  socks: { r: [72, 46, 34], amp: 10, sheet: false },
};

/** sRGB hex to linear RGB. */
function lin(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return [c((n >> 16) & 255), c((n >> 8) & 255), c(n & 255)];
}

/** A mixed household load: what you'd find in most people's washer. */
const LOAD: Array<[string, string]> = [
  ['towel', '#d9d4c8'],
  ['jeans', '#3b4f6e'],
  ['tee', '#e8e8e6'],
  ['hoodie', '#7d8086'],
  ['shirt', '#a9c2dc'],
  ['towel', '#8e2f36'],
  ['socks', '#2a2a2d'],
  ['tee', '#1f2b44'],
  ['pillowcase', '#efece4'],
  ['sweats', '#5a5f50'],
  ['tee', '#c46a4a'],
];

const rand = (s: number) => {
  const x = Math.sin(s * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const G = 9810;

export interface Drive {
  /** The drum's speed (rad/s, + counterclockwise). */
  omega: number;
  /** The water's level above the axis (mm), or undefined for none. */
  water?: number;
  /** The door: the glass bowl's end limits how far forward the clothes go while it's shut. */
  doorShut: boolean;
}

export class Tumbler {
  readonly garments: Garment[] = [];
  /** The drum's angle (radians). */
  angle = 0;
  private omega = 0;
  private readonly R: number;
  private readonly zFront: number;
  private readonly zOpen: number;
  private readonly zBack: number;
  private readonly lifter: { h: number; w: number };
  private readonly packed = new Float32Array(MAX_GARMENTS * 16);

  constructor(
    readonly kind: Kind,
    count = 10,
  ) {
    const W = WELL[kind];
    this.R = W.r;
    this.zBack = W.backZ;
    this.zOpen = W.frontZ - 30;
    this.zFront = Math.min(W.frontZ - 30, DOOR[kind].bowlZ - DOOR[kind].bowlTilt - 8);
    // the lifters along the wall: the washer's, and the dryer's baffles (gl.ts)
    this.lifter = LIFTER[kind];
    const n = Math.min(MAX_GARMENTS, count);
    for (let i = 0; i < n; i++) {
      const [shape, hex] = LOAD[i % LOAD.length];
      const s = SHAPES[shape];
      const k = kind === 'dryer' ? 1.12 : 1;
      const r: [number, number, number] = [s.r[0], s.r[1], s.r[2] * k];
      const seed = Math.floor(rand(i + 3.1) * 40) + 1 + (s.sheet ? 0.21 : 0.79);
      const rc = s.sheet ? 0.36 * (r[0] + r[1]) * 0.5 + r[2] : 0.82 * (r[0] + r[1] + r[2]) / 3;
      this.garments.push({
        p: [0, 0, 0],
        v: [0, 0, 0],
        q: [0, 0, 0, 1],
        w: [0, 0, 0],
        r,
        amp: s.amp,
        rc,
        col: lin(hex),
        seed,
        air: 0,
      });
    }
    this.settle();
  }

  /** Lay the load down in a heap at the bottom of the drum, as it is when it stops. */
  settle(): void {
    const n = this.garments.length;
    for (let i = 0; i < n; i++) {
      const g = this.garments[i];
      const a = -Math.PI / 2 + (rand(i + 7.7) - 0.5) * 1.5;
      const rr = this.R - g.rc - rand(i + 2.2) * 90;
      g.p = [Math.cos(a) * rr, Math.sin(a) * rr, this.zBack + 60 + rand(i + 5.5) * (this.zOpen - this.zBack - 120)];
      g.v = [0, 0, 0];
      g.q = quat(rand(i + 1.3) * 6.28, rand(i + 9.1) * 6.28, rand(i + 4.4) * 6.28);
      g.w = [0, 0, 0];
    }
    // let the heap fall into place
    for (let k = 0; k < 240; k++) this.step(1 / 120, { omega: 0, doorShut: true });
  }

  /** Advance by dt seconds under the drive. */
  step(dt: number, drive: Drive): void {
    const sub = Math.max(1, Math.min(8, Math.ceil(dt * 240)));
    const h = dt / sub;
    for (let s = 0; s < sub; s++) this.substep(h, drive);
  }

  private substep(h: number, drive: Drive): void {
    // the drum's speed changes as fast as its motor can change it
    const dw = drive.omega - this.omega;
    const maxA = 30;
    this.omega += Math.max(-maxA * h, Math.min(maxA * h, dw));
    this.angle += this.omega * h;
    const R = this.R;
    const zf = drive.doorShut ? this.zFront : this.zOpen;
    const lifterAt = (a: number) => {
      // the nearest lifter's angle from this one, in the drum's turning frame
      const k = Math.PI * 2 / 3;
      const rel = a - this.angle;
      return ((((rel + k / 2) % k) + k) % k) - k / 2;
    };
    for (const g of this.garments) {
      const wet = drive.water !== undefined && g.p[1] < drive.water;
      // gravity, less in the water (the cloth floats a little), and the water's drag
      g.v[1] -= G * h * (wet ? 0.25 : 1);
      if (wet) {
        const k = Math.exp(-h * 4);
        g.v[0] *= k;
        g.v[1] *= k;
        g.v[2] *= k;
      }
      g.p[0] += g.v[0] * h;
      g.p[1] += g.v[1] * h;
      g.p[2] += g.v[2] * h;
      const r = Math.hypot(g.p[0], g.p[1]);
      // over a lifter the wall stands in: a garment lies on it, draped over it, rather than through it
      const across = Math.abs(r * Math.sin(lifterAt(Math.atan2(g.p[1], g.p[0]))));
      const reach = this.lifter.w + g.rc * 0.5;
      const lim = R - g.rc - (across < reach ? this.lifter.h * (1 - (across / reach) ** 2) : 0);
      g.air += h;
      if (r > lim) {
        // against the wall: back onto it, the outward speed lost, carried round by friction and the lifters
        const nx = g.p[0] / r;
        const ny = g.p[1] / r;
        g.p[0] = nx * lim;
        g.p[1] = ny * lim;
        const vn = g.v[0] * nx + g.v[1] * ny;
        if (vn > 0) {
          g.v[0] -= vn * nx;
          g.v[1] -= vn * ny;
        }
        const tx = -ny;
        const ty = nx;
        const vt = g.v[0] * tx + g.v[1] * ty;
        const wall = this.omega * lim;
        const a = Math.atan2(ny, nx);
        const nearLifter = Math.abs(lifterAt(a)) < 0.42;
        const grip = nearLifter ? 1 : 1 - Math.exp(-h * (wet ? 9 : 22));
        const nvt = vt + (wall - vt) * grip;
        g.v[0] += (nvt - vt) * tx;
        g.v[1] += (nvt - vt) * ty;
        g.air = 0;
        // turning with the drum
        g.w[2] += (this.omega - g.w[2]) * Math.min(1, h * 20);
        g.w[0] *= 1 - Math.min(1, h * 8);
        g.w[1] *= 1 - Math.min(1, h * 8);
      } else if (g.air > 0 && g.air < h * 1.5) {
        // just thrown: set tumbling
        g.w[0] = (rand(g.seed + this.angle) - 0.5) * 7;
        g.w[1] = (rand(g.seed * 1.7 + this.angle) - 0.5) * 7;
      }
      // front and back
      const rz = g.rc * 0.55;
      if (g.p[2] < this.zBack + rz) {
        g.p[2] = this.zBack + rz;
        g.v[2] = Math.abs(g.v[2]) * 0.2;
      }
      if (g.p[2] > zf - rz) {
        g.p[2] = zf - rz;
        g.v[2] = -Math.abs(g.v[2]) * 0.2;
      }
      // its spin
      const [wx, wy, wz] = g.w;
      const [qx, qy, qz, qw] = g.q;
      const hh = h * 0.5;
      g.q = norm4([
        qx + hh * (wx * qw + wy * qz - wz * qy),
        qy + hh * (wy * qw + wz * qx - wx * qz),
        qz + hh * (wz * qw + wx * qy - wy * qx),
        qw - hh * (wx * qx + wy * qy + wz * qz),
      ]);
    }
    // garments push one another apart (soft), trading some speed
    const gs = this.garments;
    for (let i = 0; i < gs.length; i++) {
      for (let j = i + 1; j < gs.length; j++) {
        const a = gs[i];
        const b = gs[j];
        const dx = b.p[0] - a.p[0];
        const dy = b.p[1] - a.p[1];
        const dz = (b.p[2] - a.p[2]) * 1.6;
        const d = Math.hypot(dx, dy, dz);
        const min = (a.rc + b.rc) * 0.78;
        if (d >= min || d < 1e-6) continue;
        const push = (min - d) * 0.5;
        const ux = dx / d;
        const uy = dy / d;
        const uz = dz / d;
        a.p[0] -= ux * push;
        a.p[1] -= uy * push;
        a.p[2] -= uz * push * 0.6;
        b.p[0] += ux * push;
        b.p[1] += uy * push;
        b.p[2] += uz * push * 0.6;
        const rv = (b.v[0] - a.v[0]) * ux + (b.v[1] - a.v[1]) * uy + (b.v[2] - a.v[2]) * uz;
        if (rv < 0) {
          const j2 = rv * 0.5 * 0.7;
          a.v[0] += j2 * ux;
          a.v[1] += j2 * uy;
          a.v[2] += j2 * uz;
          b.v[0] -= j2 * ux;
          b.v[1] -= j2 * uy;
          b.v[2] -= j2 * uz;
        }
      }
    }
  }

  /** The drum's speed now (rad/s). */
  get speed(): number {
    return this.omega;
  }

  /**
   * The uniforms' garments: in the drum's still frame while it tumbles, in
   * its turning frame (`spin`) while the clothes are pinned to the wall.
   */
  pack(spin: boolean): Float32Array {
    const out = this.packed;
    const c = Math.cos(-this.angle);
    const s = Math.sin(-this.angle);
    this.garments.forEach((g, i) => {
      const o = i * 16;
      let [x, y] = g.p;
      if (spin) [x, y] = [x * c - y * s, x * s + y * c];
      const bound = Math.max(g.r[0], g.r[1], g.r[2]) + g.amp + 6;
      out.set([x, y, g.p[2], bound], o);
      out.set(g.q, o + 4);
      out.set([g.r[0], g.r[1], g.r[2], g.amp], o + 8);
      out.set([g.col[0], g.col[1], g.col[2], g.seed], o + 12);
    });
    return out;
  }

  /** The drum's state for the shader. */
  state(o: { blur: number; water?: number; slope: number; waves: number; suds: number; wet: number; steam: number; lamp: number; time: number }): DrumState {
    const spin = o.blur > 0.35;
    return { angle: this.angle, garments: this.pack(spin), count: this.garments.length, ...o };
  }
}

function quat(a: number, b: number, c: number): [number, number, number, number] {
  const ca = Math.cos(a / 2);
  const sa = Math.sin(a / 2);
  const cb = Math.cos(b / 2);
  const sb = Math.sin(b / 2);
  const cc = Math.cos(c / 2);
  const sc = Math.sin(c / 2);
  return norm4([sa * cb * cc - ca * sb * sc, ca * sb * cc + sa * cb * sc, ca * cb * sc - sa * sb * cc, ca * cb * cc + sa * sb * sc]);
}

function norm4(q: [number, number, number, number]): [number, number, number, number] {
  const l = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  return [q[0] / l, q[1] / l, q[2] / l, q[3] / l];
}
