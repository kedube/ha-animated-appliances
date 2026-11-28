import type { Puddle } from '../../shared/puddle';
import { drawScene, glAvailable, type SceneState } from './gl';
import { STAGE_CAM, VB } from './model';
import { PUDDLE, onFloor } from './render';

/** 'draft' while something moves (one sample per pixel), 'final' once it is still (supersampled). */
export type Quality = 'draft' | 'final';

/** Stage rectangle that can ever be under water (the wet floor is only drawn there). */
const WET_REGION = (() => {
  const xs: number[] = [];
  const ys: number[] = [];
  const r = PUDDLE.rx * 1.4;
  for (const [cx, cz] of [[PUDDLE.cx, PUDDLE.cy], PUDDLE.from ?? [PUDDLE.cx, PUDDLE.cy]]) {
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const p = onFloor(cx + Math.cos(a) * r, cz + Math.sin(a) * r);
      xs.push(p[0]);
      ys.push(p[1]);
    }
  }
  const x = Math.max(0, Math.floor(Math.min(...xs)) - 2);
  const y = Math.max(0, Math.floor(Math.min(...ys)) - 2);
  const x1 = Math.min(VB[0], Math.ceil(Math.max(...xs)) + 2);
  const y1 = Math.min(VB[1], Math.ceil(Math.max(...ys)) + 2);
  return { x, y, w: x1 - x, h: y1 - y };
})();

const ctx2d = (c: HTMLCanvasElement) => c.getContext('2d');

/**
 * Paints one card's stage: the room into `canvas.vz-back` (with the wet floor
 * showing through the puddle's outline) and the device into `canvas.vz-obj`.
 * Each layer is redrawn only when what it shows has changed.
 */
export class ZoozStage {
  private dry = document.createElement('canvas');
  private wet = document.createElement('canvas');
  private keys = { back: '', wet: '', obj: '' };
  /** Rendering is slow on this device: keep finals to one sample per pixel. */
  private slow = false;

  constructor(private root: ParentNode) {}

  /** Forget what was drawn (context restored, theme switched…). */
  reset(): void {
    this.keys = { back: '', wet: '', obj: '' };
  }

  private canvases(): [HTMLCanvasElement, HTMLCanvasElement] | undefined {
    const back = this.root.querySelector<HTMLCanvasElement>('canvas.vz-back');
    const obj = this.root.querySelector<HTMLCanvasElement>('canvas.vz-obj');
    return back && obj ? [back, obj] : undefined;
  }

  /** Device pixels per stage unit, or 0 while the stage has no size. */
  private density(c: HTMLCanvasElement): number {
    const w = c.clientWidth;
    if (!w) return 0;
    const dpr = typeof window !== 'undefined' ? Math.min(2.5, window.devicePixelRatio || 1) : 1;
    return Math.max(0.5, Math.min(3, (w * dpr) / VB[0]));
  }

  /** Draw whatever changed. Returns false when there is no WebGL. */
  paint(st: SceneState, puddle: Puddle, q: Quality): boolean {
    if (!glAvailable()) return false;
    const cv = this.canvases();
    if (!cv) return true;
    const [back, obj] = cv;
    const d = this.density(obj);
    if (!d) return true;
    const W = Math.round(VB[0] * d);
    const H = Math.round(VB[1] * d);
    if (obj.width !== W || obj.height !== H) {
      obj.width = back.width = W;
      obj.height = back.height = H;
      this.reset();
    }
    const fin = q === 'final';
    const angle = Math.round(st.angle * 10) / 10;
    let backDirty = false;

    // The room is soft (walls, floor, shadows): a fraction of the resolution is plenty.
    const bk = `${W}|${st.dark}|${angle}|${q}`;
    if (bk !== this.keys.back) {
      const bd = d * (fin ? 0.65 : 0.4);
      this.dry.width = Math.max(1, Math.round(VB[0] * bd));
      this.dry.height = Math.max(1, Math.round(VB[1] * bd));
      const g = ctx2d(this.dry);
      if (!g) return true;
      drawScene(STAGE_CAM, st, 'backdrop', { x: 0, y: 0, w: VB[0], h: VB[1] }, bd, g, { x: 0, y: 0, w: this.dry.width, h: this.dry.height });
      this.keys.back = bk;
      this.keys.wet = '';
      backDirty = true;
    }
    if (puddle.wet && this.keys.wet !== bk) {
      const r = WET_REGION;
      const wd = d * (fin ? 0.75 : 0.45);
      this.wet.width = Math.max(1, Math.round(r.w * wd));
      this.wet.height = Math.max(1, Math.round(r.h * wd));
      const g = ctx2d(this.wet);
      if (g) drawScene(STAGE_CAM, st, 'water', r, wd, g, { x: 0, y: 0, w: this.wet.width, h: this.wet.height });
      this.keys.wet = bk;
      backDirty = true;
    }
    if (backDirty) this.composite(puddle);

    const ok = `${W}|${st.dark}|${angle}|${st.frost.toFixed(2)}|${st.wet.toFixed(2)}|${q}`;
    if (ok !== this.keys.obj) {
      const g = ctx2d(obj);
      if (!g) return true;
      // Supersample the still image (2×2, capped by pixel count); moving frames are capped too.
      const ss = fin && !this.slow ? Math.min(2, Math.sqrt(2.4e6 / (W * H))) : Math.min(1, 1.6 / d);
      const t0 = performance.now();
      drawScene(STAGE_CAM, st, 'objects', { x: 0, y: 0, w: VB[0], h: VB[1] }, d * ss, g, { x: 0, y: 0, w: W, h: H });
      if (fin && performance.now() - t0 > 400) this.slow = true;
      this.keys.obj = ok;
    }
    return true;
  }

  /** Lay the wet floor over the dry one inside the puddle's outline (cheap: no 3D work). */
  composite(puddle: Puddle): void {
    const cv = this.canvases();
    if (!cv || !this.keys.back) return;
    const [back] = cv;
    const g = ctx2d(back);
    if (!g) return;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.clearRect(0, 0, back.width, back.height);
    g.drawImage(this.dry, 0, 0, back.width, back.height);
    if (!puddle.wet || !this.keys.wet || typeof Path2D === 'undefined') return;
    const s = back.width / VB[0];
    const r = WET_REGION;
    g.save();
    g.setTransform(s, 0, 0, s, 0, 0);
    g.clip(new Path2D(puddle.outline()));
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(this.wet, 0, 0, this.wet.width, this.wet.height, r.x * s, r.y * s, r.w * s, r.h * s);
    g.restore();
  }
}
