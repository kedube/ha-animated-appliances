import { svg } from 'lit';
import type { SVGTemplateResult } from 'lit';
import { noise1 } from './anim';

/**
 * Water spreading on a floor seen in perspective. The outline is a closed,
 * irregular curve (a few low harmonics, so it reads as liquid rather than a
 * blob) that spreads like a real spill: fast at first, then slowing as it
 * thins out. When the leak stops it dries back.
 */
export interface PuddleSpec {
  /** Where the water collects, on the floor (viewBox units). */
  cx: number;
  cy: number;
  /** Half-width when fully spread. */
  rx: number;
  /** Floor perspective: depth / width. */
  squash: number;
  /** Seconds for a fresh leak to spread to full size. */
  spread?: number;
  seed?: number;
  /**
   * True perspective: maps a floor point to stage units. With it, cx, cy and
   * rx are floor coordinates (e.g. mm) and squash is not used.
   */
  project?: (x: number, y: number) => [number, number];
  /**
   * Where the first water lands (same units as cx, cy). The spill grows from
   * there toward (cx, cy), the way water runs downhill, and dries back the
   * same way.
   */
  from?: [number, number];
  /** Seconds to dry back from full size (default 9). */
  dry?: number;
  /**
   * With `from`: how much faster the water leaves (cx, cy) than it shrinks
   * while drying (1 = same path as spreading). A sensor at (cx, cy) that
   * reports dry should be clear of water first.
   */
  recede?: number;
}

const N = 40;

export class Puddle {
  /** 0 = dry floor … 1 = fully spread. */
  level = 0;
  private t = 0;
  /** 0 while wet … 1 while drying, eased so a quick wet/dry flip does not jump. */
  private drying = 0;
  private readonly harmonics: Array<[number, number, number]>;

  constructor(public spec: PuddleSpec) {
    const seed = spec.seed ?? 1;
    // [harmonic, amplitude, phase]: lobes and the odd finger, never a perfect ellipse.
    this.harmonics = [
      [2, 0.13, seed * 1.7],
      [3, 0.09, seed * 2.9],
      [5, 0.05, seed * 4.1],
      [7, 0.028, seed * 0.6],
      [11, 0.012, seed * 3.3],
    ];
  }

  /** Advance the spill; returns true while it is still changing. */
  step(dt: number, wet: boolean): boolean {
    this.t += dt;
    this.drying = Math.max(0, Math.min(1, this.drying + (wet ? -dt : dt) / 0.8));
    const before = this.level;
    if (wet) {
      // Spreading slows as the film thins (roughly area ∝ time early on).
      const spread = this.spec.spread ?? 16;
      const k = (1 - this.level) * (1 / spread) * 2.4;
      this.level = Math.min(1, this.level + Math.max(k, 0.004) * dt);
    } else {
      this.level = Math.max(0, this.level - dt / (this.spec.dry ?? 9));
    }
    return this.level !== before || (wet && this.level > 0);
  }

  /** Jump straight to a size (still images, first render). */
  settle(wet: boolean): void {
    this.level = wet ? 1 : 0;
    this.drying = wet ? 0 : 1;
  }

  get wet(): boolean {
    return this.level > 0.002;
  }

  private radius(theta: number): number {
    // The edge creeps a little while the water is still moving.
    const creep = this.level < 1 ? 0.03 : 0.008;
    let r = 1;
    for (const [k, a, ph] of this.harmonics) r += a * Math.sin(k * theta + ph);
    // Blend two copies of the noise so the edge closes without a step at θ = 0.
    const w = theta / (Math.PI * 2);
    const seed = this.spec.seed ?? 1;
    r += creep * ((1 - w) * noise1(theta * 1.7 + this.t * 0.35, seed) + w * noise1((theta - Math.PI * 2) * 1.7 + this.t * 0.35, seed));
    // Small spills are rounder; spread ones have more character.
    return 0.55 + (r - 0.55) * (0.6 + 0.4 * this.level);
  }

  /** The spill's centre: from where the water lands toward (cx, cy) as it spreads. */
  centre(): [number, number] {
    const { cx, cy, from } = this.spec;
    if (!from) return [cx, cy];
    const s = this.level * this.level * (3 - 2 * this.level);
    const k = Math.pow(s, 1 + ((this.spec.recede ?? 1) - 1) * this.drying);
    return [from[0] + (cx - from[0]) * k, from[1] + (cy - from[1]) * k];
  }

  private points(grow = 1): Array<[number, number]> {
    const { rx, squash, project } = this.spec;
    const [cx, cy] = this.centre();
    const scale = rx * Math.sqrt(this.level) * grow;
    const out: Array<[number, number]> = [];
    for (let i = 0; i < N; i++) {
      const th = (i / N) * Math.PI * 2;
      const r = this.radius(th) * scale;
      out.push(project ? project(cx + Math.cos(th) * r, cy + Math.sin(th) * r) : [cx + Math.cos(th) * r, cy + Math.sin(th) * r * squash]);
    }
    return out;
  }

  /** Smooth closed outline (Catmull-Rom through the points), as an SVG path. */
  outline(grow = 1): string {
    if (!this.wet) return 'M0 0Z';
    const p = this.points(grow);
    const f = (n: number) => n.toFixed(2);
    let d = `M${f(p[0][0])} ${f(p[0][1])}`;
    for (let i = 0; i < N; i++) {
      const p0 = p[(i - 1 + N) % N];
      const p1 = p[i];
      const p2 = p[(i + 1) % N];
      const p3 = p[(i + 2) % N];
      const c1x = p1[0] + (p2[0] - p0[0]) / 6;
      const c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6;
      const c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2[0])} ${f(p2[1])}`;
    }
    return `${d}Z`;
  }

  /** The outline for canvas clipping (ripples stay inside the water). */
  path2d(): Path2D | undefined {
    return this.wet && typeof Path2D !== 'undefined' ? new Path2D(this.outline(0.98)) : undefined;
  }

  /** Random point on the water surface, for drips and ripples. */
  sample(spread = 0.5): [number, number] {
    const { rx, squash, project } = this.spec;
    const [cx, cy] = this.centre();
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * rx * Math.sqrt(this.level) * spread;
    return project ? project(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : [cx + Math.cos(a) * r, cy + Math.sin(a) * r * squash];
  }
}

/** Gradients for puddleLayers(); put inside the stage's <defs>. */
export function puddleDefs(uid: string, dark: boolean): SVGTemplateResult {
  const id = (n: string) => `${uid}-pd-${n}`;
  return svg`
    <!-- far water reflects the room (Fresnel), near water shows the darkened floor through it -->
    <linearGradient id=${id('water')} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color=${dark ? '#8fa6bd' : '#e9f1f8'} stop-opacity=${dark ? 0.3 : 0.62} />
      <stop offset="0.45" stop-color=${dark ? '#55687c' : '#b9c9d8'} stop-opacity=${dark ? 0.2 : 0.3} />
      <stop offset="1" stop-color=${dark ? '#1c2630' : '#7f93a6'} stop-opacity=${dark ? 0.3 : 0.22} />
    </linearGradient>
    <radialGradient id=${id('wet')} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.7" stop-color="#000" stop-opacity=${dark ? 0.32 : 0.16} />
      <stop offset="1" stop-color="#000" stop-opacity="0" />
    </radialGradient>
    <radialGradient id=${id('glint')} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fff" stop-opacity=${dark ? 0.32 : 0.75} />
      <stop offset="1" stop-color="#fff" stop-opacity="0" />
    </radialGradient>
  `;
}

/**
 * The puddle's layers. Every path starts empty and is reshaped each frame by
 * applyPuddle(); `glint` places the window reflection on the water. `inside`
 * is drawn on the water surface, clipped to it (e.g. a reflection of the
 * object standing in the puddle).
 */
export function puddleLayers(
  uid: string,
  cls: string,
  glint: { x: number; y: number; rx: number; ry: number },
  inside?: SVGTemplateResult,
): SVGTemplateResult {
  const id = (n: string) => `${uid}-pd-${n}`;
  return svg`<g class=${cls}>
    <clipPath id=${id(`clip-${cls}`)}><path class="pd-clip" d="M0 0Z" /></clipPath>
    <path class="pd-wet" d="M0 0Z" fill=${`url(#${id('wet')})`} />
    <path class="pd-water" d="M0 0Z" fill=${`url(#${id('water')})`} />
    <g clip-path=${`url(#${id(`clip-${cls}`)})`}>
      ${inside}
      <ellipse class="pd-glint" cx=${glint.x} cy=${glint.y} rx=${glint.rx} ry=${glint.ry} fill=${`url(#${id('glint')})`} />
    </g>
    <path class="pd-edge" d="M0 0Z" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="0.7" />
    <path class="pd-rim" d="M0 0Z" fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.9" />
  </g>`;
}

/** Reshape a puddle's layers to its current outline; `shimmer` (0..1) breathes the reflection. */
export function applyPuddle(root: ParentNode, cls: string, p: Puddle, shimmer = 0.5): void {
  const g = root.querySelector(`.${cls}`);
  if (!g) return;
  const d = p.outline();
  for (const sel of ['.pd-water', '.pd-clip', '.pd-edge', '.pd-rim']) g.querySelector(sel)?.setAttribute('d', d);
  g.querySelector('.pd-wet')?.setAttribute('d', p.outline(1.07));
  g.querySelector('.pd-glint')?.setAttribute('opacity', (0.7 + 0.3 * shimmer).toFixed(3));
  (g as SVGGElement).style.opacity = p.wet ? String(Math.min(1, p.level * 4)) : '0';
  // The meniscus catches light on the far side and shadows on the near side.
  const edge = g.querySelector('.pd-edge') as SVGPathElement | null;
  const rim = g.querySelector('.pd-rim') as SVGPathElement | null;
  if (edge) edge.style.clipPath = `inset(0 0 ${(52).toFixed(0)}% 0)`;
  if (rim) rim.style.clipPath = `inset(48% 0 0 0)`;
}
