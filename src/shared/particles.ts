import { noise1 } from './anim';

/**
 * Lightweight sprite-based particle system drawn on a <canvas> that overlays
 * an SVG stage. All coordinates are in the SVG viewBox space.
 */
export type ParticleKind = 'puff' | 'drop' | 'dot' | 'streak' | 'ring';

export interface EmitterConfig {
  kind: ParticleKind;
  /** Spawn point (viewBox units). */
  x: number;
  y: number;
  /** Spawn area half-extent around (x, y). */
  spreadX?: number;
  spreadY?: number;
  /** Particles per second. */
  rate: number;
  /** Direction of travel in radians (0 = right, -PI/2 = up). */
  angle: number;
  /** Random +/- variation of angle (radians). */
  cone?: number;
  speed: [number, number];
  life: [number, number];
  /** Radius at birth and at death (viewBox units). */
  size: [number, number];
  /** Peak opacity (0..1). */
  alpha: number;
  /** RGB triplet like "255,255,255". */
  color: string;
  /** Velocity damping per second (0..1+). */
  drag?: number;
  /** Constant acceleration (viewBox units / s^2). Negative y = buoyant. */
  gravity?: [number, number];
  /** Lateral wander amplitude (units / s). */
  turbulence?: number;
  /** Fraction of life spent fading in (default 0.15). */
  fadeIn?: number;
  /** Optional clip rectangle [x, y, w, h]. */
  clip?: [number, number, number, number];
  /** Optional clip outline in viewBox units (e.g. a puddle's edge). */
  clipPath?: Path2D;
  /** Optional outline in viewBox units to keep particles out of (e.g. an object standing in the water). */
  clipOut?: Path2D;
  /** 'streak' only: seconds of travel the tail shows (motion blur), default 0.11. */
  trail?: number;
  /** 'ring' only: height / width of the ellipse (floor perspective), default 1. */
  squash?: number;
  /** 'ring' only: line width in viewBox units, default 0.8. */
  width?: number;
  /** Kill particles once they cross this y (moving down). */
  floorY?: number;
  /** Blend mode. */
  blend?: GlobalCompositeOperation;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  seed: number;
}

class Emitter {
  particles: Particle[] = [];
  carry = 0;
  constructor(public cfg: EmitterConfig) {}
}

const spriteCache = new Map<string, HTMLCanvasElement>();

function sprite(color: string, kind: ParticleKind): HTMLCanvasElement {
  const key = `${kind}|${color}`;
  let c = spriteCache.get(key);
  if (c) return c;
  c = document.createElement('canvas');
  const S = 64;
  c.width = c.height = S;
  const g = c.getContext('2d')!;
  if (kind === 'drop') {
    // Water droplet: rounded body with a specular glint.
    const grad = g.createRadialGradient(S * 0.42, S * 0.4, 1, S / 2, S / 2, S / 2);
    grad.addColorStop(0, `rgba(255,255,255,0.95)`);
    grad.addColorStop(0.25, `rgba(${color},0.9)`);
    grad.addColorStop(0.85, `rgba(${color},0.55)`);
    grad.addColorStop(1, `rgba(${color},0)`);
    g.fillStyle = grad;
    g.beginPath();
    g.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2);
    g.fill();
  } else {
    const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    const soft = kind === 'puff';
    grad.addColorStop(0, `rgba(${color},1)`);
    grad.addColorStop(soft ? 0.35 : 0.5, `rgba(${color},${soft ? 0.55 : 0.8})`);
    grad.addColorStop(soft ? 0.7 : 0.85, `rgba(${color},${soft ? 0.18 : 0.2})`);
    grad.addColorStop(1, `rgba(${color},0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, S, S);
  }
  spriteCache.set(key, c);
  return c;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export class ParticleField {
  private emitters = new Map<string, Emitter>();
  private ctx: CanvasRenderingContext2D | null;
  private scale = 1;
  private dpr = 1;
  time = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    private vbW: number,
    private vbH: number,
  ) {
    this.ctx = canvas.getContext('2d');
    this.resize();
  }

  resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(rect.width * this.dpr));
    const h = Math.max(1, Math.round(rect.height * this.dpr));
    if (this.canvas.width !== w) this.canvas.width = w;
    if (this.canvas.height !== h) this.canvas.height = h;
    // The stage uses an aspect-ratio box matching the viewBox, so a single scale maps both axes.
    this.scale = w / this.vbW;
    void this.vbH;
  }

  /** Create, update or remove (cfg = null) an emitter. Existing particles keep living. */
  set(id: string, cfg: EmitterConfig | null): void {
    const e = this.emitters.get(id);
    if (!cfg) {
      if (e) e.cfg = { ...e.cfg, rate: 0 };
      return;
    }
    if (e) e.cfg = cfg;
    else this.emitters.set(id, new Emitter(cfg));
  }

  get active(): boolean {
    for (const e of this.emitters.values()) if (e.cfg.rate > 0 || e.particles.length) return true;
    return false;
  }

  clear(): void {
    for (const e of this.emitters.values()) e.particles.length = 0;
    this.draw();
  }

  /**
   * Emit `count` particles from an emitter right now, whatever its rate (for
   * discrete events: a drop landing, a puff). Optionally at another point.
   */
  burst(id: string, count = 1, at?: { x: number; y: number }): void {
    const e = this.emitters.get(id);
    if (!e) return;
    const c = e.cfg;
    for (let i = 0; i < count; i++) {
      const a = c.angle + rand(-(c.cone ?? 0), c.cone ?? 0);
      const sp = rand(c.speed[0], c.speed[1]);
      e.particles.push({
        x: (at?.x ?? c.x) + rand(-(c.spreadX ?? 0), c.spreadX ?? 0),
        y: (at?.y ?? c.y) + rand(-(c.spreadY ?? 0), c.spreadY ?? 0),
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        age: 0,
        life: rand(c.life[0], c.life[1]),
        seed: Math.random() * 1000,
      });
    }
  }

  /** Simulate ahead so a plume is already formed when it first appears. */
  prewarm(seconds: number, step = 1 / 30): void {
    for (let t = 0; t < seconds; t += step) this.update(step);
  }

  update(dt: number): void {
    this.time += dt;
    for (const e of this.emitters.values()) {
      const c = e.cfg;
      // Emit
      e.carry += c.rate * dt;
      while (e.carry >= 1) {
        e.carry -= 1;
        const a = c.angle + rand(-(c.cone ?? 0), c.cone ?? 0);
        const sp = rand(c.speed[0], c.speed[1]);
        e.particles.push({
          x: c.x + rand(-(c.spreadX ?? 0), c.spreadX ?? 0),
          y: c.y + rand(-(c.spreadY ?? 0), c.spreadY ?? 0),
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          age: 0,
          life: rand(c.life[0], c.life[1]),
          seed: Math.random() * 1000,
        });
      }
      // Integrate
      const drag = c.drag ?? 0;
      const gx = c.gravity?.[0] ?? 0;
      const gy = c.gravity?.[1] ?? 0;
      const turb = c.turbulence ?? 0;
      const keep: Particle[] = [];
      for (const p of e.particles) {
        p.age += dt;
        if (p.age >= p.life) continue;
        const damp = Math.max(0, 1 - drag * dt);
        p.vx = p.vx * damp + gx * dt;
        p.vy = p.vy * damp + gy * dt;
        if (turb) {
          p.vx += noise1(this.time * 0.9 + p.seed, 1) * turb * dt * 4;
          p.vy += noise1(this.time * 0.7 + p.seed, 2) * turb * dt * 1.5;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (c.floorY !== undefined && p.y > c.floorY) continue;
        keep.push(p);
      }
      e.particles = keep;
    }
  }

  draw(): void {
    const g = this.ctx;
    if (!g) return;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const s = this.scale;
    for (const e of this.emitters.values()) {
      const c = e.cfg;
      if (!e.particles.length) continue;
      g.save();
      if (c.clip) {
        g.beginPath();
        g.rect(c.clip[0] * s, c.clip[1] * s, c.clip[2] * s, c.clip[3] * s);
        g.clip();
      }
      if (c.clipPath) {
        // The clip is fixed in device pixels when clip() runs, so the transform can be reset after.
        g.setTransform(s, 0, 0, s, 0, 0);
        g.clip(c.clipPath);
        g.setTransform(1, 0, 0, 1, 0, 0);
      }
      if (c.clipOut) {
        // Everything except the outline: a huge rectangle with the outline cut out of it.
        const out = new Path2D();
        out.rect(-1e5, -1e5, 2e5, 2e5);
        out.addPath(c.clipOut);
        g.setTransform(s, 0, 0, s, 0, 0);
        g.clip(out, 'evenodd');
        g.setTransform(1, 0, 0, 1, 0, 0);
      }
      g.globalCompositeOperation = c.blend ?? 'source-over';
      const fadeIn = c.fadeIn ?? 0.15;
      if (c.kind === 'ring') {
        // Ripple on a water surface: a bright crest with a faint trough just inside it.
        const squash = c.squash ?? 1;
        const w = (c.width ?? 0.8) * s;
        for (const p of e.particles) {
          const t = p.age / p.life;
          const a = c.alpha * (t < fadeIn ? t / fadeIn : Math.pow(1 - (t - fadeIn) / (1 - fadeIn), 1.6));
          if (a <= 0.004) continue;
          // Ripples slow as they spread.
          const r = (c.size[0] + (c.size[1] - c.size[0]) * (1 - Math.pow(1 - t, 2))) * s;
          g.lineWidth = w;
          g.strokeStyle = `rgba(${c.color},${Math.min(1, a).toFixed(3)})`;
          g.beginPath();
          g.ellipse(p.x * s, p.y * s, r, r * squash, 0, 0, Math.PI * 2);
          g.stroke();
          if (r > w * 3) {
            g.strokeStyle = `rgba(0,0,0,${Math.min(1, a * 0.35).toFixed(3)})`;
            g.beginPath();
            g.ellipse(p.x * s, p.y * s, r - w * 1.6, (r - w * 1.6) * squash, 0, 0, Math.PI * 2);
            g.stroke();
          }
        }
      } else if (c.kind === 'streak') {
        g.lineCap = 'round';
        for (const p of e.particles) {
          const t = p.age / p.life;
          const a = c.alpha * (t < fadeIn ? t / fadeIn : 1 - (t - fadeIn) / (1 - fadeIn));
          if (a <= 0.004) continue;
          const len = c.trail ?? 0.11;
          const r = (c.size[0] + (c.size[1] - c.size[0]) * t) * s;
          const hx = p.x * s;
          const hy = p.y * s;
          const tx = (p.x - p.vx * len) * s;
          const ty = (p.y - p.vy * len) * s;
          // Tail fades out so streaks read as moving air, not sparks.
          const grad = g.createLinearGradient(tx, ty, hx, hy);
          grad.addColorStop(0, `rgba(${c.color},0)`);
          grad.addColorStop(1, `rgba(${c.color},${Math.min(1, a).toFixed(3)})`);
          g.strokeStyle = grad;
          g.lineWidth = Math.max(0.6, r);
          g.beginPath();
          g.moveTo(tx, ty);
          g.lineTo(hx, hy);
          g.stroke();
        }
      } else {
        const img = sprite(c.color, c.kind);
        for (const p of e.particles) {
          const t = p.age / p.life;
          const a = c.alpha * (t < fadeIn ? t / fadeIn : Math.pow(1 - (t - fadeIn) / (1 - fadeIn), 1.2));
          if (a <= 0.003) continue;
          const r = (c.size[0] + (c.size[1] - c.size[0]) * Math.sqrt(t)) * s;
          g.globalAlpha = Math.min(1, a);
          if (c.kind === 'drop') {
            // Slightly elongated along travel direction.
            const stretch = Math.min(1.8, 1 + Math.abs(p.vy) / 260);
            g.drawImage(img, p.x * s - r, p.y * s - r * stretch, r * 2, r * 2 * stretch);
          } else {
            g.drawImage(img, p.x * s - r, p.y * s - r, r * 2, r * 2);
          }
        }
        g.globalAlpha = 1;
      }
      g.restore();
    }
  }
}
