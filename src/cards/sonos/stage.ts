import { drawScene, glAvailable, type SceneState } from './gl';
import { STAGE_CAMS, VB } from './model';

const ctx2d = (c: HTMLCanvasElement) => c.getContext('2d');

/**
 * Paints one card's stage: the wall and the sideboard (with the speaker's
 * shadow) into `canvas.sn-back`, and the speaker into `canvas.sn-obj`. Nothing
 * on the stage moves, so each layer is drawn once, supersampled, and again only
 * when its size, the theme or the finish changes.
 */
export class SpeakerStage {
  private keys = { back: '', obj: '' };
  /** Rendering is slow on this device: one sample per pixel. */
  private slow = false;

  constructor(private root: ParentNode) {}

  /** Forget what was drawn (context restored, theme switched…). */
  reset(): void {
    this.keys = { back: '', obj: '' };
  }

  private canvases(): [HTMLCanvasElement, HTMLCanvasElement] | undefined {
    const back = this.root.querySelector<HTMLCanvasElement>('canvas.sn-back');
    const obj = this.root.querySelector<HTMLCanvasElement>('canvas.sn-obj');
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
  paint(st: SceneState): boolean {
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
    const cam = STAGE_CAMS[st.kind];
    const full = { x: 0, y: 0, w: W, h: H };
    const region = { x: 0, y: 0, w: VB[0], h: VB[1] };
    // The room is soft (paint, wood, shadows): a fraction of the resolution is plenty.
    const bk = `${W}|${st.kind}|${st.dark}`;
    if (bk !== this.keys.back) {
      const g = ctx2d(back);
      if (!g) return true;
      drawScene(cam, st, 'backdrop', region, d * 0.6, g, full);
      this.keys.back = bk;
    }
    const ok = `${W}|${st.kind}|${st.dark}|${st.finish}`;
    if (ok !== this.keys.obj) {
      const g = ctx2d(obj);
      if (!g) return true;
      // Supersample (2×2, capped by pixel count) unless that proved slow here.
      const ss = this.slow ? Math.min(1, 1.6 / d) : Math.min(2, Math.sqrt(2.4e6 / (W * H)));
      const t0 = performance.now();
      drawScene(cam, st, 'objects', region, d * ss, g, full);
      if (performance.now() - t0 > 400) this.slow = true;
      this.keys.obj = ok;
    }
    return true;
  }
}
