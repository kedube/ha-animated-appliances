import { project } from '../../shared/space';
import { FINISHES, type Finish } from './finish';
import { drawScene, glAvailable, type DrumState, type Layer } from './gl';
import { CAB, DOOR, STAGE_CAMS, VB, frontZ, type Kind, type V3 } from './model';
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
 * door's angle changes. The door's angle changes all three: open, it lets the
 * room's light into the well round the opening, and its shadow falls on the
 * cabinet's front, the wall and the floor. While it swings, it and the front
 * are drawn coarsely each frame, then properly where it stops. The drum is
 * drawn every frame while anything in it moves, over just the door opening,
 * at as fine a resolution as this device keeps up with; still, it's drawn
 * once, finely.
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
  private frontRegion?: Region;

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

  /** The drum's opening on the stage (stage units), from its lip's circle, 2 units to spare. */
  private region(): Region {
    if (this.drumRegion) return this.drumRegion;
    const c = drumDisc(this.kind);
    const rim: V3[] = [];
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      rim.push([c.x + c.r * Math.cos(a), c.y + c.r * Math.sin(a), c.z]);
    }
    return (this.drumRegion = this.around(rim, 2));
  }

  /** The front panel on the stage (stage units), just inside its edges: the door well and where the door's shadow falls. */
  private front(): Region {
    if (this.frontRegion) return this.frontRegion;
    const [x, y0, y1] = [CAB.hw - CAB.taper - 6, CAB.bottom + 8, CAB.waist - 6];
    const at = (px: number, py: number): V3 => [px, py, frontZ(this.kind, px, py)];
    return (this.frontRegion = this.around([at(-x, y0), at(x, y0), at(-x, y1), at(x, y1)], 0));
  }

  /** The stage area (in whole stage units) round some points of the model, `m` units to spare. */
  private around(pts: V3[], m: number): Region {
    const at = pts.map((p) => project(STAGE_CAMS[this.kind], p));
    const xs = at.map((p) => p[0]);
    const ys = at.map((p) => p[1]);
    const x = Math.floor(Math.min(...xs) - m);
    const y = Math.floor(Math.min(...ys) - m);
    return { x, y, w: Math.ceil(Math.max(...xs) - Math.min(...xs) + 2 * m), h: Math.ceil(Math.max(...ys) - Math.min(...ys) + 2 * m) };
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
    const key = `${W}|${this.dark}`;
    const swinging = Math.abs(this.door - this.doorTo) > 0.05;
    const doorKey = `${key}|${this.door.toFixed(1)}`;
    // the room, with the door's shadow in it: soft, a fraction of the resolution is plenty (where drawing is slow,
    // not till the door stops)
    const wait = swinging && moving && this.slow && this.keys.back.startsWith(`${key}|`);
    if (doorKey !== this.keys.back && !wait && draw('backdrop', cv.back, stage, d * 0.6, full)) this.keys.back = doorKey;
    // a canvas's pixels a part of the stage covers, and that part to the pixel
    const snap = (r: Region): [Region, Region] => {
      const to = { x: Math.round(r.x * d), y: Math.round(r.y * d), w: Math.round(r.w * d), h: Math.round(r.h * d) };
      return [to, { x: to.x / d, y: to.y / d, w: to.w / d, h: to.h / d }];
    };
    // the cabinet: while the door swings only its front, coarsely, as the light gets into the well and the door's
    // shadow moves; all of it where it stops
    if (doorKey !== this.keys.body) {
      if (swinging && moving && this.keys.body.startsWith(`${key}|`)) {
        const [to, part] = snap(this.front());
        if (draw('body', cv.body, part, d * 0.45, to)) this.keys.body = `${key}|swinging`;
      } else {
        const t0 = performance.now();
        if (draw('body', cv.body, stage, d * ss, full)) this.keys.body = doorKey;
        if (performance.now() - t0 > 400) this.slow = true;
      }
    }
    // the door: coarse while it swings, finely where it stops
    if (doorKey !== this.keys.door) {
      if (draw('door', cv.door, stage, swinging && moving ? d * 0.45 : d * ss, full)) this.keys.door = swinging ? '' : doorKey;
    }
    // the drum: every frame while it moves, over the opening only
    const [dest, region] = snap(this.region());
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
