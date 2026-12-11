import { project } from '../../shared/space';
import { FINISHES, type Finish } from './finish';
import { drawScene, glAvailable, type DrumState, type Layer } from './gl';
import { DOOR, STAGE_CAMS, VB, type Kind } from './model';
import { drive, drumDisc, type Drive } from './motion';
import type { LaundryState } from './state';
import { Tumbler } from './tumble';

const ctx2d = (c: HTMLCanvasElement) => c.getContext('2d');

/** Garments in a load. */
const LOAD = { washer: 10, dryer: 10 } as const;
/** Draw the moving drum at most this often (seconds). */
const FRAME = 1 / 30;
/** The door's swing: how quickly it closes on where it's going (1/s). */
const SWING = 5.5;

type Region = { x: number; y: number; w: number; h: number };

/**
 * Paints one card's stage, layer by layer (gl.ts): the laundry room into
 * `canvas.ge-back`, the drum and the clothes into `canvas.ge-drum`, the
 * cabinet into `canvas.ge-body`, the door into `canvas.ge-door`. The room,
 * the cabinet and the door hold still, so each is drawn once (the cabinet
 * and the door supersampled) and again only when the size, the theme or the
 * door's angle changes; while the door swings it's drawn coarsely each frame,
 * then properly where it stops. The drum is drawn every frame while anything
 * in it moves, over just the door opening, at as fine a resolution as this
 * device keeps up with; still, it's drawn once, finely.
 *
 * The clothes are simulated here (tumble.ts), driven by motion.ts.
 */
export class LaundryStage {
  private keys = { back: '', body: '', door: '', drum: '' };
  private slow = false;
  /** The drum's resolution (pixels a stage unit), adapted to how long it takes. */
  private drumDensity = 0;
  private drumMs = 8;
  private tumbler: Tumbler;
  private loaded = false;
  private state?: LaundryState;
  private dark = false;
  private finish: Finish = FINISHES.white;
  /** The door's angle now and where it's going (degrees). */
  private door = 0;
  private doorTo = 0;
  private drv?: Drive;
  private sinceDraw = 1;
  /** Seconds since the drum or the clothes last moved. */
  private stillFor = 0;
  private drumRegion?: Region;

  constructor(
    private root: ParentNode,
    readonly kind: Kind,
  ) {
    this.tumbler = new Tumbler(kind, 0);
  }

  /** Forget what was drawn (context restored, theme switched…). */
  reset(): void {
    this.keys = { back: '', body: '', door: '', drum: '' };
  }

  /** Something moves: the drum turns, the clothes settle, the door swings, the water rises or falls. */
  get busy(): boolean {
    const s = this.state;
    if (!s) return false;
    if (Math.abs(this.door - this.doorTo) > 0.05) return true;
    if (s.activity !== 'still') return true;
    if (s.water === 'filling' || s.water === 'draining') return true;
    return this.stillFor < 2.5;
  }

  /**
   * What to show, in which finish. `animate` false: no frames will come, so
   * put everything where it ends up (the door open or shut, the load lying
   * still).
   */
  update(s: LaundryState, dark: boolean, now: number, animate: boolean, finish: Finish = FINISHES.white): void {
    if (dark !== this.dark || finish !== this.finish) this.reset();
    this.dark = dark;
    this.finish = finish;
    const prev = this.state;
    this.state = s;
    if (s.loaded !== this.loaded || !prev) {
      this.loaded = s.loaded;
      this.tumbler = new Tumbler(this.kind, s.loaded ? LOAD[this.kind] : 0);
      this.stillFor = 0;
      this.keys.drum = '';
    }
    this.doorTo = s.open ? DOOR[this.kind].open : 0;
    if (!animate || !prev) this.door = this.doorTo;
    const d = drive(s, now);
    if (!this.drv || JSON.stringify(d) !== JSON.stringify(this.drv)) this.keys.drum = '';
    this.drv = d;
    if (prev && (prev.activity !== s.activity || prev.water !== s.water)) this.stillFor = 0;
  }

  /** Advance the clothes and the door by dt seconds and draw what moved. Returns false when nothing moves any more. */
  frame(dt: number, now: number): boolean {
    const s = this.state;
    if (!s) return false;
    dt = Math.min(dt, 0.1);
    // the door
    const swinging = Math.abs(this.door - this.doorTo) > 0.05;
    if (swinging) {
      this.door += (this.doorTo - this.door) * (1 - Math.exp(-SWING * dt));
      if (Math.abs(this.door - this.doorTo) < 0.3) this.door = this.doorTo;
    }
    // the drum and the clothes
    const d = drive(s, now);
    this.drv = d;
    this.tumbler.step(dt, { omega: d.omega, water: d.water, doorShut: this.door < 10 });
    const moving = Math.abs(this.tumbler.speed) > 0.02 || Math.abs(d.omega) > 0;
    this.stillFor = moving ? 0 : this.stillFor + dt;
    this.sinceDraw += dt;
    if (this.sinceDraw >= FRAME || !this.busy) {
      this.sinceDraw = 0;
      this.paint(now, true);
    }
    return this.busy;
  }

  private canvases(): Record<'back' | 'drum' | 'body' | 'door', HTMLCanvasElement> | undefined {
    const q = (c: string) => this.root.querySelector<HTMLCanvasElement>(`canvas.ge-${c}`);
    const back = q('back');
    const drum = q('drum');
    const body = q('body');
    const door = q('door');
    return back && drum && body && door ? { back, drum, body, door } : undefined;
  }

  /** Device pixels per stage unit, or 0 while the stage has no size. */
  private density(c: HTMLCanvasElement): number {
    const w = c.clientWidth;
    if (!w) return 0;
    const dpr = typeof window !== 'undefined' ? Math.min(2.5, window.devicePixelRatio || 1) : 1;
    return Math.max(0.5, Math.min(3, (w * dpr) / VB[0]));
  }

  /** The drum's opening on the stage (stage units), from its lip's circle. */
  private region(): Region {
    if (this.drumRegion) return this.drumRegion;
    const cam = STAGE_CAMS[this.kind];
    const c = drumDisc(this.kind);
    let x0 = Infinity;
    let y0 = Infinity;
    let x1 = -Infinity;
    let y1 = -Infinity;
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      const [x, y] = project(cam, [c.x + c.r * Math.cos(a), c.y + c.r * Math.sin(a), c.z]);
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x);
      y1 = Math.max(y1, y);
    }
    const m = 2;
    this.drumRegion = { x: Math.floor(x0 - m), y: Math.floor(y0 - m), w: Math.ceil(x1 - x0 + 2 * m), h: Math.ceil(y1 - y0 + 2 * m) };
    return this.drumRegion;
  }

  private drumState(now: number): DrumState | undefined {
    const d = this.drv;
    if (!d) return undefined;
    return this.tumbler.state({
      blur: Math.min(2.4, Math.abs(this.tumbler.speed) / 60),
      water: d.water,
      slope: d.slope,
      waves: d.waves,
      suds: d.suds,
      wet: d.wet,
      steam: d.steam,
      lamp: d.lamp,
      time: (now / 1000) % 3600,
    });
  }

  /**
   * Draw whatever changed. `moving`: a frame of the animation (the drum at
   * the resolution this device keeps up with, the door coarsely while it
   * swings). Returns false when there is no WebGL.
   */
  paint(now = Date.now(), moving = false): boolean {
    if (!glAvailable(this.kind)) return false;
    const cv = this.canvases();
    const s = this.state;
    if (!cv || !s) return true;
    const d = this.density(cv.body);
    if (!d) return true;
    const W = Math.round(VB[0] * d);
    const H = Math.round(VB[1] * d);
    if (cv.body.width !== W || cv.body.height !== H) {
      for (const c of Object.values(cv)) {
        c.width = W;
        c.height = H;
      }
      this.reset();
      this.drumDensity = 0;
    }
    const cam = STAGE_CAMS[this.kind];
    const full = { x: 0, y: 0, w: W, h: H };
    const stage = { x: 0, y: 0, w: VB[0], h: VB[1] };
    const st = { dark: this.dark, door: this.door, finish: this.finish };
    const draw = (layer: Layer, c: HTMLCanvasElement, region: Region, density: number, dest: Region, drum?: DrumState) => {
      const g = ctx2d(c);
      if (!g) return false;
      drawScene(this.kind, cam, { ...st, drum }, layer, region, density, g, dest);
      return true;
    };
    const ss = this.slow ? Math.min(1, 1.6 / d) : Math.min(2, Math.sqrt(2.4e6 / (W * H)));
    // the room: soft, a fraction of the resolution is plenty
    const key = `${W}|${this.dark}`;
    if (key !== this.keys.back && draw('backdrop', cv.back, stage, d * 0.6, full)) this.keys.back = key;
    if (key !== this.keys.body) {
      const t0 = performance.now();
      if (draw('body', cv.body, stage, d * ss, full)) this.keys.body = key;
      if (performance.now() - t0 > 400) this.slow = true;
    }
    // the door: coarse while it swings, finely where it stops
    const swinging = Math.abs(this.door - this.doorTo) > 0.05;
    const doorKey = `${key}|${this.door.toFixed(1)}`;
    if (doorKey !== this.keys.door) {
      if (draw('door', cv.door, stage, swinging && moving ? d * 0.45 : d * ss, full)) this.keys.door = swinging ? '' : doorKey;
    }
    // the drum: every frame while it moves, over the opening only
    const r = this.region();
    const dest = { x: Math.round(r.x * d), y: Math.round(r.y * d), w: Math.round(r.w * d), h: Math.round(r.h * d) };
    const region = { x: dest.x / d, y: dest.y / d, w: dest.w / d, h: dest.h / d };
    const animating = moving && this.busy;
    if (!this.drumDensity) this.drumDensity = Math.min(d, 2.2);
    const drumKey = `${key}|${this.door.toFixed(1)}`;
    if (animating || drumKey !== this.keys.drum) {
      const dd = animating ? this.drumDensity : d;
      const t0 = performance.now();
      if (draw('drum', cv.drum, region, dd, dest, this.drumState(now))) this.keys.drum = animating ? '' : drumKey;
      if (animating) {
        // keep each frame's drum to about 10 ms: coarser if it takes longer, finer if it's quick
        this.drumMs = this.drumMs * 0.8 + (performance.now() - t0) * 0.2;
        if (this.drumMs > 14) this.drumDensity = Math.max(0.6, this.drumDensity * 0.88);
        else if (this.drumMs < 6) this.drumDensity = Math.min(d, this.drumDensity * 1.06);
      }
    }
    return true;
  }
}
