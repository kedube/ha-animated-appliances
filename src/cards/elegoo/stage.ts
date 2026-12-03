import { drawScene, glAvailable, type SceneState } from './gl';
import { HEAD, PLATE, VB, ZAXIS } from './model';
import { project, scaleAt, type Camera } from '../../shared/space';
import type { Region } from '../../shared/gl-scene';

/** 'draft' while something changes fast (one sample per pixel or less), 'final' once it is still (supersampled). */
export type Quality = 'draft' | 'final';

const ctx2d = (c: HTMLCanvasElement) => c.getContext('2d');

/** The platform's top above its plate's underside (the carriage on the Z axis reaches highest). */
const PLATFORM_TOP = PLATE.t + ZAXIS.carriage.y + ZAXIS.carriage.h + 2;

/**
 * Where the platform's picture sits on stage with its plate's underside at y
 * (mm) and a print hanging `hang` mm under it (stage units), padded.
 */
function plateRegion(cam: Camera, y: number, hang: number): Region {
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  const hw = Math.max(PLATE.hw, HEAD.cap.hwTop) + 2;
  for (const x of [-hw, hw])
    for (const yy of [y - hang - 2, y + PLATFORM_TOP])
      for (const z of [ZAXIS.z - 14, PLATE.z + PLATE.hd + 2]) {
        const [u, v] = project(cam, [x, yy, z]);
        x0 = Math.min(x0, u);
        x1 = Math.max(x1, u);
        y0 = Math.min(y0, v);
        y1 = Math.max(y1, v);
      }
  return { x: Math.floor(x0 - 2), y: Math.floor(y0 - 2), w: Math.ceil(x1 - x0 + 4), h: Math.ceil(y1 - y0 + 4) };
}

/** Stage units the platform's picture moves per mm it rises (at the plate's middle). */
export const plateStep = (cam: Camera, y: number) => scaleAt(cam, [0, y, PLATE.z]);

/**
 * Paints one card's stage: the floor (the printer's shadow) into
 * `canvas.el-floor`, what's inside the cover into `canvas.el-inside`, the
 * platform into `canvas.el-plate` (slid up and down every frame), the vat's
 * front over it into `canvas.el-near` and the printer itself (the base, the
 * screen, the cover's smoked front) into `canvas.el-obj`. Each is redrawn
 * only when what it shows has changed; most of them never do.
 */
export class ResinStage {
  private keys = { floor: '', inside: '', near: '', body: '', plate: '' };
  /** Rendering is slow on this device: keep finals to one sample per pixel. */
  private slow = false;
  /** The platform, drawn once at one height, and where it was last put. */
  private sprite?: HTMLCanvasElement;
  private spriteRegion?: Region;
  private spriteY = 0;
  private plateAt = '';

  constructor(private root: ParentNode) {}

  /** Forget what was drawn (context restored, theme switched…). */
  reset(): void {
    this.keys = { floor: '', inside: '', near: '', body: '', plate: '' };
    this.plateAt = '';
  }

  private canvas(cls: string): HTMLCanvasElement | null {
    return this.root.querySelector<HTMLCanvasElement>(`canvas.${cls}`);
  }

  /** Device pixels per stage unit, or 0 while the stage has no size. */
  private density(c: HTMLCanvasElement): number {
    const w = c.clientWidth;
    if (!w) return 0;
    const dpr = typeof window !== 'undefined' ? Math.min(2.5, window.devicePixelRatio || 1) : 1;
    return Math.max(0.5, Math.min(3, (w * dpr) / VB[0]));
  }

  private static readonly LAYERS = ['el-floor', 'el-inside', 'el-plate', 'el-near', 'el-obj'];

  /** Size the canvases to the stage; returns its pixel size, or undefined while it has none. */
  private fit(): [number, number, number] | undefined {
    const cvs = ResinStage.LAYERS.map((c) => this.canvas(c));
    if (cvs.some((c) => !c)) return undefined;
    const obj = this.canvas('el-obj')!;
    const d = this.density(obj);
    if (!d) return undefined;
    const W = Math.round(VB[0] * d);
    const H = Math.round(VB[1] * d);
    if (obj.width !== W || obj.height !== H) {
      for (const c of cvs) {
        c!.width = W;
        c!.height = H;
      }
      this.reset();
    }
    return [W, H, d];
  }

  /** Supersampling for a still picture, capped by pixel count (and none on slow devices). */
  private ss(q: Quality, W: number, H: number, d: number): number {
    return q === 'final' && !this.slow ? Math.min(2, Math.sqrt(2.2e6 / (W * H))) : Math.min(1, 1.4 / d);
  }

  /** A full-stage layer, in bands so no single draw keeps the GPU busy for long. */
  private banded(cam: Camera, st: SceneState, layer: 'inside' | 'near' | 'body', g: CanvasRenderingContext2D, W: number, H: number, density: number, bands: number): void {
    // Each band ends on a whole pixel row and is drawn a little taller than
    // it is, then clipped: otherwise the joins show as faint lines.
    g.clearRect(0, 0, W, H);
    const k = VB[1] / H;
    for (let i = 0; i < bands; i++) {
      const p0 = Math.round((H * i) / bands);
      const p1 = Math.round((H * (i + 1)) / bands);
      const a = i > 0 ? p0 - 2 : p0;
      const b = i < bands - 1 ? p1 + 2 : p1;
      g.save();
      g.beginPath();
      g.rect(0, p0, W, p1 - p0);
      g.clip();
      drawScene(cam, st, layer, { x: 0, y: a * k, w: VB[0], h: (b - a) * k }, density, g, { x: 0, y: a, w: W, h: b - a }, false);
      g.restore();
    }
  }

  /**
   * Draw the layers whose inputs changed. `cam` is the stage camera;
   * st.plateY is where the platform is now (the sprite is drawn again only
   * when it has strayed far from where it was drawn, or the print changed).
   * Returns false when there is no WebGL.
   */
  paint(cam: Camera, st: SceneState, q: Quality = 'final'): boolean {
    if (!glAvailable()) return false;
    const size = this.fit();
    if (!size) return true;
    const [W, H, d] = size;
    const full = { x: 0, y: 0, w: VB[0], h: VB[1] };
    const dest = { x: 0, y: 0, w: W, h: H };
    const fin = q === 'final';
    const camKey = `${cam.scale.toFixed(5)}|${cam.cx.toFixed(2)}|${cam.cy.toFixed(2)}`;
    const base = `${W}|${st.dark}|${camKey}`;
    const ss = this.ss(q, W, H, d);
    // The floor is soft (shadows only): a fraction of the resolution is plenty.
    const fk = `${base}|${q}`;
    if (fk !== this.keys.floor) {
      const g = ctx2d(this.canvas('el-floor')!);
      if (!g) return true;
      drawScene(cam, st, 'floor', full, d * (fin ? 0.5 : 0.3), g, dest);
      this.keys.floor = fk;
    }
    const t0 = performance.now();
    for (const [layer, cls] of [
      ['body', 'el-obj'],
      ['inside', 'el-inside'],
      ['near', 'el-near'],
    ] as const) {
      const k = `${base}|${q}`;
      if (k === this.keys[layer]) continue;
      const g = ctx2d(this.canvas(cls)!);
      if (!g) return true;
      this.banded(cam, st, layer, g, W, H, d * ss, fin ? 4 : 1);
      this.keys[layer] = k;
    }
    if (fin && performance.now() - t0 > 1200) this.slow = true;
    const col = st.resin.map((v) => v.toFixed(3)).join(',');
    const pk = `${base}|${st.print ? `${st.printH.toFixed(1)}/${st.printTotal.toFixed(1)}:${col}` : '-'}`;
    if (pk !== this.keys.plate || Math.abs(st.plateY - this.spriteY) > 12) {
      const hang = st.print ? st.printH : 0;
      const r = plateRegion(cam, st.plateY, hang);
      const sp = this.sprite ?? document.createElement('canvas');
      const sd = d * Math.min(2, Math.max(1, 2 / d));
      sp.width = Math.max(1, Math.round(r.w * sd));
      sp.height = Math.max(1, Math.round(r.h * sd));
      const g = ctx2d(sp);
      if (!g) return true;
      drawScene(cam, st, 'plate', r, sd, g, { x: 0, y: 0, w: sp.width, h: sp.height });
      this.sprite = sp;
      this.spriteRegion = r;
      this.spriteY = st.plateY;
      this.keys.plate = pk;
      this.plateAt = '';
    }
    return true;
  }

  /** Put the platform's plate (its underside) at y mm. Cheap: one copy of its picture. */
  plate(cam: Camera, y: number): void {
    const size = this.fit();
    if (!size || !this.sprite || !this.spriteRegion) return;
    const [W, H, d] = size;
    const key = `${W}|${y.toFixed(2)}|${this.keys.plate}|${this.spriteY.toFixed(2)}`;
    if (key === this.plateAt) return;
    this.plateAt = key;
    const g = ctx2d(this.canvas('el-plate')!);
    if (!g) return;
    g.clearRect(0, 0, W, H);
    const r = this.spriteRegion;
    const dy = -(y - this.spriteY) * plateStep(cam, this.spriteY);
    g.imageSmoothingEnabled = true;
    g.drawImage(this.sprite, r.x * d, (r.y + dy) * d, r.w * d, r.h * d);
  }
}

/**
 * Everything in one canvas (for the reference overlays in demo/trace.ts): the
 * floor, the inside, the platform, the vat's front and the body, drawn for any
 * camera at `density` pixels per stage unit.
 */
export function composite(cam: Camera, st: SceneState, out: CanvasRenderingContext2D, w: number, h: number, density: number, floor = true): void {
  const full = { x: 0, y: 0, w, h };
  const dest = { x: 0, y: 0, w: Math.round(w * density), h: Math.round(h * density) };
  out.clearRect(0, 0, dest.w, dest.h);
  if (floor) drawScene(cam, st, 'floor', full, density, out, dest, false);
  drawScene(cam, st, 'inside', full, density, out, dest, false);
  drawScene(cam, st, 'plate', full, density, out, dest, false);
  drawScene(cam, st, 'near', full, density, out, dest, false);
  drawScene(cam, st, 'body', full, density, out, dest, false);
}
