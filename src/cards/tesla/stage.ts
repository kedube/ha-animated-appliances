import { drawScene, glAvailable, type SceneState } from './gl';
import { STAGE_CAM, VB } from './model';

/** 'draft' while something moves (one sample per pixel), 'final' once it is still (supersampled). */
export type Quality = 'draft' | 'final';

const ctx2d = (c: HTMLCanvasElement) => c.getContext('2d');

/**
 * Paints one card's stage: the garage wall and floor (with the unit's and the
 * cable's shadows) into `canvas.wc-back`, and the Wall Connector, its handle
 * and cable into `canvas.wc-obj`. Each layer is redrawn only when what it
 * shows has changed.
 */
export class WallConnectorStage {
  private keys = { back: '', obj: '' };
  /** Rendering is slow on this device: keep finals to one sample per pixel. */
  private slow = false;
  /** The pose last drawn (handle docked or out), to cross-fade when it changes. */
  private pose?: number;

  constructor(private root: ParentNode) {}

  /** Forget what was drawn (context restored, theme switched…). */
  reset(): void {
    this.keys = { back: '', obj: '' };
  }

  private canvases(): [HTMLCanvasElement, HTMLCanvasElement] | undefined {
    const back = this.root.querySelector<HTMLCanvasElement>('canvas.wc-back');
    const obj = this.root.querySelector<HTMLCanvasElement>('canvas.wc-obj');
    return back && obj ? [back, obj] : undefined;
  }

  /** Device pixels per stage unit, or 0 while the stage has no size. */
  private density(c: HTMLCanvasElement): number {
    const w = c.clientWidth;
    if (!w) return 0;
    const dpr = typeof window !== 'undefined' ? Math.min(2.5, window.devicePixelRatio || 1) : 1;
    return Math.max(0.5, Math.min(3, (w * dpr) / VB[0]));
  }

  /**
   * Hold the picture as it is in canvas.wc-prev, over the new one, and fade it
   * out: the handle leaving or returning to its dock dissolves rather than cuts.
   */
  private crossFade(back: HTMLCanvasElement, obj: HTMLCanvasElement): void {
    const prev = this.root.querySelector<HTMLCanvasElement>('canvas.wc-prev');
    const g = prev && ctx2d(prev);
    if (!prev || !g) return;
    prev.width = obj.width;
    prev.height = obj.height;
    g.drawImage(back, 0, 0);
    g.drawImage(obj, 0, 0);
    prev.style.transition = 'none';
    prev.style.opacity = '1';
    void prev.offsetWidth;
    prev.style.transition = 'opacity 0.7s ease';
    prev.style.opacity = '0';
  }

  /** Draw whatever changed. Returns false when there is no WebGL. `fade` cross-fades a change of pose. */
  paint(st: SceneState, q: Quality, fade = false): boolean {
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
    const pose = st.plugged ? 1 : 0;
    if (fade && this.pose !== undefined && pose !== this.pose && this.keys.obj) this.crossFade(back, obj);
    this.pose = pose;
    // The wall is soft (paint, shadows): a fraction of the resolution is plenty.
    const bk = `${W}|${st.dark}|${pose}|${q}`;
    if (bk !== this.keys.back) {
      const g = ctx2d(back);
      if (!g) return true;
      const bd = d * (fin ? 0.6 : 0.4);
      drawScene(STAGE_CAM, st, 'backdrop', { x: 0, y: 0, w: VB[0], h: VB[1] }, bd, g, { x: 0, y: 0, w: W, h: H });
      this.keys.back = bk;
    }
    const ok = `${W}|${st.dark}|${pose}|${st.faceplate ?? 'white'}|${q}`;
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
}
