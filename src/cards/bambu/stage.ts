import { drawScene, glAvailable, type SceneState } from './gl';
import { AMS, AMS_VB, DOOR, FRONT, HANDLE, HEAD, NOZZLE_Y, OPENING, VB, amsCam } from './model';
import { project, scaleAt, type Camera, type V3 } from '../../shared/space';
import type { Region } from '../../shared/gl-scene';

/** 'draft' while the bed moves (one sample per pixel, less on big cards), 'final' once it is still (supersampled). */
export type Quality = 'draft' | 'final';

const ctx2d = (c: HTMLCanvasElement) => c.getContext('2d');

/** Where the toolhead's picture sits on stage with the head at x = 0 (stage units), padded. */
function headRegion(cam: Camera): Region {
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const x of [-HEAD.hw - 2, HEAD.lidar.x1 + 2])
    for (const y of [NOZZLE_Y - 2, HEAD.y1 + 2])
      for (const z of [HEAD.z0 - 2, HEAD.z1 + 2]) {
        const [u, v] = project(cam, [x, y, z]);
        x0 = Math.min(x0, u);
        x1 = Math.max(x1, u);
        y0 = Math.min(y0, v);
        y1 = Math.max(y1, v);
      }
  return { x: Math.floor(x0 - 2), y: Math.floor(y0 - 2), w: Math.ceil(x1 - x0 + 4), h: Math.ceil(y1 - y0 + 4) };
}

/** Stage units the toolhead's picture moves per mm along the X axis. */
export const headStep = (cam: Camera) => scaleAt(cam, [0, (HEAD.y0 + HEAD.y1) / 2, 0]);

/**
 * The door's glass, flat, in 2D: the tinted pane with its black border, the
 * hinge screws and the handle, closed or swung open by `angle` (degrees, out
 * toward you about its left edge). `g` is in stage units.
 */
export function paintDoor(g: CanvasRenderingContext2D, cam: Camera, angle: number, dark: boolean): void {
  const a = (Math.max(0, Math.min(100, angle)) * Math.PI) / 180;
  const z0 = FRONT - DOOR.inset;
  const W = OPENING.x1 - OPENING.x0;
  // a point on the door: s mm along it from the hinge, at height y, `out` mm out of its face
  const P = (s: number, y: number, out = 0): [number, number] => {
    const p: V3 = [OPENING.x0 + s * Math.cos(a) - out * Math.sin(a), y, z0 + s * Math.sin(a) + out * Math.cos(a)];
    const q = project(cam, p);
    return [q[0], q[1]];
  };
  const quad = (s0: number, s1: number, y0: number, y1: number) => {
    const pts = [P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1)];
    g.moveTo(pts[0][0], pts[0][1]);
    for (const p of pts.slice(1)) g.lineTo(p[0], p[1]);
    g.closePath();
  };
  const top = P(0, OPENING.y1);
  const bot = P(0, OPENING.y0);
  const fr = DOOR.frit;
  // at an angle, glass reflects more of the room
  const graze = Math.sin(a);
  g.save();
  // the pane: tinted glass, then its black border (opaque)
  g.beginPath();
  quad(fr, W - fr, OPENING.y0 + fr, OPENING.y1 - fr);
  g.fillStyle = `rgba(9, 10, 12, ${(0.42 + 0.4 * graze).toFixed(3)})`;
  g.fill();
  g.beginPath();
  quad(0, W, OPENING.y0, OPENING.y1);
  quad(fr, W - fr, OPENING.y0 + fr, OPENING.y1 - fr);
  g.fillStyle = '#0d0e10';
  g.fill('evenodd');
  // what the glass reflects: the bright studio above, fading down the pane, and a soft diagonal sheen
  g.beginPath();
  quad(0, W, OPENING.y0, OPENING.y1);
  g.clip();
  const k = dark ? 0.55 : 1;
  const grd = g.createLinearGradient(0, top[1], 0, bot[1]);
  grd.addColorStop(0, `rgba(255,255,255,${((0.13 + 0.12 * graze) * k).toFixed(3)})`);
  grd.addColorStop(0.45, `rgba(255,255,255,${((0.05 + 0.1 * graze) * k).toFixed(3)})`);
  grd.addColorStop(1, `rgba(255,255,255,${((0.025 + 0.08 * graze) * k).toFixed(3)})`);
  g.fillStyle = grd;
  g.fillRect(top[0] - 400, top[1] - 10, 1200, bot[1] - top[1] + 20);
  const s0 = P(W * 0.3, OPENING.y1);
  const s1 = P(W * 0.75, OPENING.y0);
  const sheen = g.createLinearGradient(s0[0], s0[1], s1[0], s1[1]);
  sheen.addColorStop(0, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.42, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.5, `rgba(255,255,255,${(0.045 * k).toFixed(3)})`);
  sheen.addColorStop(0.62, 'rgba(255,255,255,0)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = sheen;
  g.fillRect(top[0] - 400, top[1] - 10, 1200, bot[1] - top[1] + 20);
  g.restore();
  // the hinge screws
  const sc = scaleAt(cam, [OPENING.x0, 200, z0]);
  for (const [x, y] of DOOR.hinges) {
    const c = P(x - OPENING.x0, y, 0.5);
    const r = DOOR.hingeR * sc;
    g.beginPath();
    g.ellipse(c[0], c[1], Math.max(0.3, r * Math.cos(a)), r, 0, 0, Math.PI * 2);
    g.fillStyle = '#060607';
    g.fill();
    g.beginPath();
    g.ellipse(c[0] - r * 0.25 * Math.cos(a), c[1] - r * 0.3, Math.max(0.2, r * 0.45 * Math.cos(a)), r * 0.3, 0, 0, Math.PI * 2);
    g.fillStyle = 'rgba(255,255,255,0.12)';
    g.fill();
  }
  // the handle: a light gray pill standing proud of the door's right edge
  const hs = HANDLE.x - OPENING.x0;
  const hc = P(hs, HANDLE.y, HANDLE.proud * 0.6);
  const hw = (HANDLE.w / 2) * sc * Math.max(0.12, Math.cos(a));
  const hh = (HANDLE.h / 2) * sc;
  g.save();
  g.shadowColor = 'rgba(0,0,0,0.35)';
  g.shadowBlur = 2.5 * sc;
  g.shadowOffsetY = 1.2 * sc;
  g.beginPath();
  g.roundRect(hc[0] - hw, hc[1] - hh, hw * 2, hh * 2, Math.min(hh, hw));
  const hg = g.createLinearGradient(0, hc[1] - hh, 0, hc[1] + hh);
  hg.addColorStop(0, '#b0b1b4');
  hg.addColorStop(0.45, '#a6a8ab');
  hg.addColorStop(1, '#888a8e');
  g.fillStyle = hg;
  g.fill();
  g.restore();
  if (a < 0.6) {
    // its lettering
    g.fillStyle = 'rgba(34,36,40,0.85)';
    g.font = `600 ${(4.2 * sc).toFixed(2)}px "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('Bambu Lab', hc[0], hc[1] + 0.2 * sc);
  }
}

/**
 * Paints one card's stage: the floor (the printer's shadow) into
 * `canvas.bl-floor`, the chamber into `canvas.bl-chamber`, the toolhead into
 * `canvas.bl-head` (slid along every frame), the printer itself into
 * `canvas.bl-obj` and the door's glass over it all into `canvas.bl-door`.
 * The 3D layers are redrawn only when what they show has changed.
 */
export class PrinterStage {
  private keys = { floor: '', chamber: '', body: '', head: '', door: '' };
  /** Rendering is slow on this device: keep finals to one sample per pixel. */
  private slow = false;
  /** The toolhead, drawn once, and where it was last put. */
  private sprite?: HTMLCanvasElement;
  private spriteRegion?: Region;
  private headAt = '';

  constructor(private root: ParentNode) {}

  /** What each AMS picture shows, so it's drawn again only when that changes. */
  private amsKeys = new WeakMap<HTMLCanvasElement, string>();
  private generation = 0;

  /** Forget what was drawn (context restored, theme switched…). */
  reset(): void {
    this.keys = { floor: '', chamber: '', body: '', head: '', door: '' };
    this.headAt = '';
    this.generation++;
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

  private static readonly LAYERS = ['bl-floor', 'bl-chamber', 'bl-head', 'bl-obj', 'bl-door'];

  /** Size the canvases to the stage; returns its pixel size, or undefined while it has none. */
  private fit(): [number, number, number] | undefined {
    const cvs = PrinterStage.LAYERS.map((c) => this.canvas(c));
    if (cvs.some((c) => !c)) return undefined;
    const obj = this.canvas('bl-obj')!;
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

  /**
   * Draw the 3D layers whose inputs changed. `cam` is the stage camera.
   * Returns false when there is no WebGL.
   */
  paint(cam: Camera, st: SceneState, q: Quality): boolean {
    if (!glAvailable()) return false;
    const size = this.fit();
    if (!size) return true;
    const [W, H, d] = size;
    const full = { x: 0, y: 0, w: VB[0], h: VB[1] };
    const dest = { x: 0, y: 0, w: W, h: H };
    const fin = q === 'final';
    const camKey = `${cam.scale.toFixed(5)}|${cam.cx.toFixed(2)}|${cam.cy.toFixed(2)}`;
    const base = `${W}|${st.dark}|${camKey}`;
    // The floor is soft (shadows only): a fraction of the resolution is plenty.
    const fk = `${base}|${st.ams}|${q}`;
    if (fk !== this.keys.floor) {
      const g = ctx2d(this.canvas('bl-floor')!);
      if (!g) return true;
      drawScene(cam, st, 'floor', full, d * (fin ? 0.5 : 0.3), g, dest);
      this.keys.floor = fk;
    }
    const col = (c: number[]) => c.map((v) => v.toFixed(3)).join(',');
    const bk = `${base}|${st.ams}|${st.spools.map((s) => `${col(s.col)}:${s.r.toFixed(1)}`).join(';')}|${col(st.ext.col)}:${st.ext.r.toFixed(1)}|${q}`;
    if (bk !== this.keys.body) {
      const g = ctx2d(this.canvas('bl-obj')!);
      if (!g) return true;
      const ss = this.ss(q, W, H, d);
      const t0 = performance.now();
      // In bands, so no single draw keeps the GPU busy for long. Each band
      // ends on a whole pixel row and is drawn a little taller than it is,
      // then clipped: otherwise the joins show as faint lines (two half-
      // covered rows, and the copy's smoothing reaching past the band).
      g.clearRect(0, 0, W, H);
      const bands = fin ? 4 : 1;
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
        drawScene(cam, st, 'body', { x: 0, y: a * k, w: VB[0], h: (b - a) * k }, d * ss, g, { x: 0, y: a, w: W, h: b - a }, false);
        g.restore();
      }
      if (fin && performance.now() - t0 > 500) this.slow = true;
      this.keys.body = bk;
    }
    const ck = `${base}|${st.bedY.toFixed(1)}|${st.print ? `${st.shape}:${st.printH.toFixed(1)}/${st.printTotal.toFixed(1)}:${col(st.printCol)}` : '-'}|${st.light}|${q}`;
    if (ck !== this.keys.chamber) {
      const g = ctx2d(this.canvas('bl-chamber')!);
      if (!g) return true;
      const t0 = performance.now();
      drawScene(cam, st, 'chamber', full, d * this.ss(q, W, H, d), g, dest);
      if (fin && performance.now() - t0 > 400) this.slow = true;
      this.keys.chamber = ck;
    }
    const hk = `${base}|${st.light}`;
    if (hk !== this.keys.head) {
      const r = headRegion(cam);
      const sp = this.sprite ?? document.createElement('canvas');
      const sd = d * Math.min(2, Math.max(1, 2 / d));
      sp.width = Math.max(1, Math.round(r.w * sd));
      sp.height = Math.max(1, Math.round(r.h * sd));
      const g = ctx2d(sp);
      if (!g) return true;
      drawScene(cam, st, 'head', r, sd, g, { x: 0, y: 0, w: sp.width, h: sp.height });
      this.sprite = sp;
      this.spriteRegion = r;
      this.keys.head = hk;
      this.headAt = '';
    }
    return true;
  }

  /**
   * An AMS on its own, into its own canvas: a soft shadow where it stands,
   * then the AMS with its spools (st.spools), supersampled. Drawn again only
   * when its spools, the theme or the canvas's size change.
   */
  paintAms(c: HTMLCanvasElement, st: SceneState): void {
    if (!glAvailable()) return;
    const w = c.clientWidth;
    if (!w) return;
    const dpr = typeof window !== 'undefined' ? Math.min(2.5, window.devicePixelRatio || 1) : 1;
    const d = Math.max(0.3, Math.min(3, (w * dpr) / AMS_VB[0]));
    const W = Math.round(AMS_VB[0] * d);
    const H = Math.round(AMS_VB[1] * d);
    const col = (v: number[]) => v.map((x) => x.toFixed(3)).join(',');
    const key = `${this.generation}|${W}|${st.dark}|${st.spools.map((s) => `${col(s.col)}:${s.r.toFixed(1)}`).join(';')}`;
    if (c.width === W && c.height === H && this.amsKeys.get(c) === key) return;
    c.width = W;
    c.height = H;
    const g = ctx2d(c);
    if (!g) return;
    const cam = amsCam();
    g.clearRect(0, 0, W, H);
    // the shadow it casts on what it stands on: an ellipse under its feet, soft
    const [l] = project(cam, [-AMS.hw, AMS.y0, AMS.hd]);
    const [r, y] = project(cam, [AMS.hw, AMS.y0, AMS.hd]);
    g.save();
    g.setTransform(d, 0, 0, d, 0, 0);
    const cx = (l + r) / 2;
    const rx = (r - l) / 2;
    const sh = g.createRadialGradient(cx, y, 0, cx, y, rx);
    sh.addColorStop(0, `rgba(0,0,0,${st.dark ? 0.5 : 0.28})`);
    sh.addColorStop(0.75, `rgba(0,0,0,${st.dark ? 0.28 : 0.14})`);
    sh.addColorStop(1, 'rgba(0,0,0,0)');
    g.translate(cx, y - 1);
    g.scale(1, 0.07);
    g.translate(-cx, -(y - 1));
    g.fillStyle = sh;
    g.fillRect(cx - rx, y - 1 - rx, rx * 2, rx * 2);
    g.restore();
    const ss = this.slow ? 1 : Math.min(2, Math.sqrt(1.2e6 / (W * H)));
    drawScene(cam, st, 'ams', { x: 0, y: 0, w: AMS_VB[0], h: AMS_VB[1] }, d * ss, g, { x: 0, y: 0, w: W, h: H }, false);
    this.amsKeys.set(c, key);
  }

  /** Put the toolhead at x (mm along the X axis). Cheap: one copy of its picture. */
  head(cam: Camera, x: number): void {
    const size = this.fit();
    if (!size || !this.sprite || !this.spriteRegion) return;
    const [W, H, d] = size;
    const key = `${W}|${x.toFixed(2)}|${this.keys.head}`;
    if (key === this.headAt) return;
    this.headAt = key;
    const g = ctx2d(this.canvas('bl-head')!);
    if (!g) return;
    g.clearRect(0, 0, W, H);
    const r = this.spriteRegion;
    const dx = x * headStep(cam);
    g.imageSmoothingEnabled = true;
    g.drawImage(this.sprite, (r.x + dx) * d, r.y * d, r.w * d, r.h * d);
  }

  /** The door's glass, closed or open by `angle` degrees. */
  door(cam: Camera, angle: number, dark: boolean): void {
    const size = this.fit();
    if (!size) return;
    const [W, H, d] = size;
    const key = `${W}|${angle.toFixed(2)}|${dark}|${cam.scale.toFixed(5)}|${cam.cx.toFixed(2)}`;
    if (key === this.keys.door) return;
    this.keys.door = key;
    const g = ctx2d(this.canvas('bl-door')!);
    if (!g) return;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, W, H);
    g.setTransform(d, 0, 0, d, 0, 0);
    paintDoor(g, cam, angle, dark);
    g.setTransform(1, 0, 0, 1, 0, 0);
  }
}

/**
 * Everything in one canvas (for the reference overlays in demo/trace.ts): the
 * floor, the chamber, the toolhead at `headX`, the body and the door, drawn
 * for any camera at `density` pixels per stage unit.
 */
export function composite(cam: Camera, st: SceneState, out: CanvasRenderingContext2D, w: number, h: number, density: number, headX = 0, door = 0, floor = true): void {
  const full = { x: 0, y: 0, w, h };
  const dest = { x: 0, y: 0, w: Math.round(w * density), h: Math.round(h * density) };
  out.clearRect(0, 0, dest.w, dest.h);
  if (floor) drawScene(cam, st, 'floor', full, density, out, dest, false);
  drawScene(cam, st, 'chamber', full, density, out, dest, false);
  const r = headRegion(cam);
  const dx = headX * headStep(cam);
  drawScene(cam, st, 'head', { ...r, x: r.x }, density, out, { x: (r.x + dx) * density, y: r.y * density, w: r.w * density, h: r.h * density }, false);
  drawScene(cam, st, 'body', full, density, out, dest, false);
  out.save();
  out.setTransform(density, 0, 0, density, 0, 0);
  paintDoor(out, cam, door, st.dark);
  out.restore();
}
