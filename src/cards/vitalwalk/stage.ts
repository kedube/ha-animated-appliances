import { drawScene, glAvailable, type SceneState } from './gl';
import { BELT, BELT_LOOP, CAP, DECK, RAIL, STAGE_CAM, VB, beltFrame, stageAt } from './model';
import type { V3 } from '../../shared/space';

/** 'draft' while the deck tilts (one sample per pixel, less on big cards), 'final' once it is still (supersampled). */
export type Quality = 'draft' | 'final';

const ctx2d = (c: HTMLCanvasElement) => c.getContext('2d');

/** Tiny seeded random numbers, so every card's belt has the same marks. */
function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The belt's grain tile: TILE mm square, one texel a mm. */
const TILE = 256;
/** Motion blur lengths (mm) the grain is kept at: about a 60th of a second of travel at 0, 1, 3 and 6 km/h. */
const BLURS = [0, 5, 14, 28];

/**
 * The belt's surface, as a translucent layer over the plain belt in the 3D
 * picture: a fine mottle and speckle (a PVC belt's pebbled grain), seen
 * through at low contrast. One tile per amount of motion blur.
 */
function grainTiles(): HTMLCanvasElement[] {
  const base = document.createElement('canvas');
  base.width = base.height = TILE;
  const g = ctx2d(base);
  if (!g) return [];
  const r = rng(11);
  // the faintest unevenness, so the belt isn't flat paint
  for (let i = 0; i < 90; i++) {
    const x = r() * TILE;
    const y = r() * TILE;
    const rad = 6 + r() * 10;
    const a = 0.006 + r() * 0.01;
    for (const [dx, dy] of [[0, 0], [TILE, 0], [-TILE, 0], [0, TILE], [0, -TILE]]) {
      const grd = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad);
      grd.addColorStop(0, `rgba(255,255,255,${a})`);
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd;
      g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2);
    }
  }
  // the pebbling: fine specks, a little lighter or darker than the belt
  for (let i = 0; i < 3600; i++) {
    const light = r() < 0.5;
    g.fillStyle = light ? `rgba(255,255,255,${0.025 + r() * 0.035})` : `rgba(0,0,0,${0.04 + r() * 0.07})`;
    g.fillRect(Math.floor(r() * TILE), Math.floor(r() * TILE), 1, 1);
  }
  return BLURS.map((b) => {
    if (!b) return base;
    // Smear along the belt (x), wrapping round the tile, by averaging shifted copies.
    const c = document.createElement('canvas');
    c.width = c.height = TILE;
    const h = ctx2d(c);
    if (!h) return base;
    const taps = Math.min(16, Math.max(4, Math.round(b / 2)));
    h.globalAlpha = (1 / taps) * 1.3;
    for (let i = 0; i < taps; i++) {
      const dx = (i / (taps - 1) - 0.5) * b;
      for (const k of [-TILE, 0, TILE]) h.drawImage(base, dx + k, 0);
    }
    return c;
  });
}

/** Scuffs on the belt (where shoes land and push off), at fixed places round its loop: position (mm), across (mm), size (mm). */
const MARKS = (() => {
  const r = rng(5);
  return Array.from({ length: 9 }, () => ({ s: r() * BELT_LOOP, z: (r() - 0.5) * 250, len: 40 + r() * 90, w: 18 + r() * 40, a: 0.03 + r() * 0.04 }));
})();

/**
 * The arrows printed on the belt, pointing the way its top runs (toward the
 * rear): four chevrons in two pairs, in light grey, toward the walker's right
 * edge, as on VitalWalk's belt. Where the group is round the loop (mm) and
 * across the belt (mm, + to the right); each chevron's tip along the group
 * (mm), its half-height and depth to the arms' ends (mm), and the stroke (mm).
 */
const ARROWS = { s: 508, z: 146, tips: [55, 27, -27, -55], h: 22, d: 20, w: 9 };

/** The splice, where the belt was joined into a loop: at the loop's start, slanting across. */
const SEAM_SLANT = 0.1;

/**
 * Paints one card's stage: the floor (the pad's shadow) into `canvas.vw-back`,
 * the walking pad into `canvas.vw-obj` (each redrawn only when what it shows
 * has changed), and the moving belt surface into `canvas.vw-belt` every frame.
 */
export class WalkStage {
  private keys = { back: '', obj: '' };
  /** Rendering is slow on this device: keep finals to one sample per pixel. */
  private slow = false;
  private tiles?: HTMLCanvasElement[];
  private beltKey = '';
  /** The theme the deck was last painted for (the belt's print is lit to match). */
  private dark = false;

  constructor(private root: ParentNode) {}

  /** Forget what was drawn (context restored, theme switched…). */
  reset(): void {
    this.keys = { back: '', obj: '' };
    this.beltKey = '';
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

  /** Size the canvases to the stage; returns its pixel size, or undefined while it has none. */
  private fit(): [number, number, number] | undefined {
    const back = this.canvas('vw-back');
    const obj = this.canvas('vw-obj');
    const belt = this.canvas('vw-belt');
    if (!back || !obj || !belt) return undefined;
    const d = this.density(obj);
    if (!d) return undefined;
    const W = Math.round(VB[0] * d);
    const H = Math.round(VB[1] * d);
    if (obj.width !== W || obj.height !== H) {
      obj.width = back.width = belt.width = W;
      obj.height = back.height = belt.height = H;
      this.reset();
    }
    return [W, H, d];
  }

  /** Draw the 3D layers if what they show changed. Returns false when there is no WebGL. */
  paint(st: SceneState, q: Quality): boolean {
    if (!glAvailable()) return false;
    const size = this.fit();
    if (!size) return true;
    const [W, H, d] = size;
    const back = this.canvas('vw-back')!;
    const obj = this.canvas('vw-obj')!;
    const fin = q === 'final';
    const tilt = st.tilt.toFixed(4);
    this.dark = st.dark;
    // The floor is soft (shadows only): a fraction of the resolution is plenty.
    const bk = `${W}|${st.dark}|${tilt}|${q}`;
    if (bk !== this.keys.back) {
      const g = ctx2d(back);
      if (!g) return true;
      drawScene(STAGE_CAM, st, 'floor', { x: 0, y: 0, w: VB[0], h: VB[1] }, d * (fin ? 0.5 : 0.3), g, { x: 0, y: 0, w: W, h: H });
      this.keys.back = bk;
    }
    const ok = `${W}|${st.dark}|${tilt}|${q}`;
    if (ok !== this.keys.obj) {
      const g = ctx2d(obj);
      if (!g) return true;
      // Supersample the still image (2×2, capped by pixel count); moving frames are capped too.
      const ss = fin && !this.slow ? Math.min(2, Math.sqrt(2.4e6 / (W * H))) : Math.min(1, 1.4 / d);
      const t0 = performance.now();
      drawScene(STAGE_CAM, st, 'objects', { x: 0, y: 0, w: VB[0], h: VB[1] }, d * ss, g, { x: 0, y: 0, w: W, h: H });
      if (fin && performance.now() - t0 > 400) this.slow = true;
      this.keys.obj = ok;
    }
    return true;
  }

  /**
   * The belt's surface: `pos` is how far it has run (mm), `speed` how fast it
   * runs now (mm/s, for the motion blur), `tilt` the deck's. Cheap: one
   * pattern fill and a few strokes, so it runs every frame while the belt moves.
   */
  belt(pos: number, speed: number, tilt: number): void {
    if (!glAvailable()) return;
    const size = this.fit();
    if (!size) return;
    const [W, H, d] = size;
    const cv = this.canvas('vw-belt')!;
    const g = ctx2d(cv);
    if (!g) return;
    const blurMm = Math.min(BLURS[BLURS.length - 1], speed / 60);
    const key = `${W}|${tilt.toFixed(4)}|${(((pos % BELT_LOOP) + BELT_LOOP) % BELT_LOOP).toFixed(1)}|${blurMm.toFixed(1)}|${this.dark}`;
    if (key === this.beltKey) return;
    this.beltKey = key;
    this.tiles ??= grainTiles();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, W, H);
    if (!this.tiles.length) return;
    const fr = beltFrame(STAGE_CAM, tilt);
    g.save();
    this.clip(g, tilt, d);
    // From here on, units are the belt's own: x along the deck (mm, forward), y across it (mm, to the right).
    g.setTransform(fr.u[0] * d, fr.u[1] * d, fr.v[0] * d, fr.v[1] * d, fr.o[0] * d, fr.o[1] * d);
    const off = ((pos % BELT_LOOP) + BELT_LOOP) % BELT_LOOP;
    // grain: the tile for this much blur, slid back by how far the belt has run
    let bi = 0;
    while (bi < BLURS.length - 1 && BLURS[bi + 1] <= blurMm + 1) bi++;
    const pat = g.createPattern(this.tiles[bi], 'repeat');
    if (pat) {
      pat.setTransform(new DOMMatrix().translate(-(off % TILE), 0));
      g.fillStyle = pat;
      g.fillRect(BELT.x0, -BELT.halfW, BELT.x1 - BELT.x0, BELT.halfW * 2);
    }
    // Belt marks: where a point `s` round the loop is on top now (the top runs backward, toward -x).
    const along = (s: number) => {
      let x = BELT.x1 - (((s + off) % BELT_LOOP) + BELT_LOOP) % BELT_LOOP;
      if (x < BELT.x0 - 200) x += BELT_LOOP;
      return x;
    };
    const smear = Math.max(0, blurMm);
    for (const m of MARKS) {
      const x = along(m.s);
      if (x < BELT.x0 - m.len || x > BELT.x1 + m.len) continue;
      const rx = m.len / 2 + smear / 2;
      const grd = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      const a = m.a * (m.len / (m.len + smear));
      grd.addColorStop(0, `rgba(255,255,255,${a.toFixed(4)})`);
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.save();
      g.translate(x, m.z);
      g.scale(rx, m.w / 2);
      g.fillStyle = grd;
      g.beginPath();
      g.arc(0, 0, 1, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    // the splice: a fine light line with a dark lip beside it, slanting across the belt
    const sx = along(0);
    if (sx > BELT.x0 - 60 && sx < BELT.x1 + 60) {
      const w = 2.2 + smear;
      const k = 2.2 / w;
      const line = (dx: number, style: string, width: number) => {
        g.strokeStyle = style;
        g.lineWidth = width;
        g.beginPath();
        g.moveTo(sx + dx - SEAM_SLANT * BELT.halfW, -BELT.halfW);
        g.lineTo(sx + dx + SEAM_SLANT * BELT.halfW, BELT.halfW);
        g.stroke();
      };
      line(0, `rgba(255,255,255,${(0.1 * k).toFixed(3)})`, w);
      line(w / 2 + 0.9, `rgba(0,0,0,${(0.28 * k).toFixed(3)})`, 1.6 + smear * 0.5);
    }
    // The arrows: crisp when the belt is still, smeared along it a little at speed (copies spread over half a
    // frame's travel, each faint enough that together they make the print's own opacity).
    const ax = along(ARROWS.s);
    if (ax > BELT.x0 - 120 && ax < BELT.x1 + 120) {
      const sm = smear * 0.5;
      const taps = Math.max(1, Math.min(6, Math.round(sm / 2.5)));
      const alpha = 1 - Math.pow(1 - 0.86, 1 / taps);
      g.strokeStyle = this.dark ? `rgba(206,208,211,${alpha.toFixed(3)})` : `rgba(228,230,232,${alpha.toFixed(3)})`;
      g.lineWidth = ARROWS.w;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      for (let i = 0; i < taps; i++) {
        const dx = taps > 1 ? (i / (taps - 1) - 0.5) * sm : 0;
        g.beginPath();
        for (const t of ARROWS.tips) {
          const x = ax + t + dx;
          g.moveTo(x + ARROWS.d, ARROWS.z - ARROWS.h);
          g.lineTo(x, ARROWS.z);
          g.lineTo(x + ARROWS.d, ARROWS.z + ARROWS.h);
        }
        g.stroke();
      }
    }
    // Fade the surface out where the belt turns down round its rollers (it carries on, out of sight).
    // Each fade is clear at `from`, cuts it all away by `to` and on to `end`.
    g.globalCompositeOperation = 'destination-out';
    const fade = (from: number, to: number, end: number) => {
      const grd = g.createLinearGradient(from, 0, to, 0);
      grd.addColorStop(0, 'rgba(0,0,0,0)');
      grd.addColorStop(1, 'rgba(0,0,0,1)');
      g.fillStyle = grd;
      g.fillRect(Math.min(from, end), -BELT.halfW - 2, Math.abs(end - from), BELT.halfW * 2 + 4);
    };
    fade(BELT.x0 + 22, BELT.x0 - 6, BELT.x0 - 60);
    fade(BELT.x1 - 22, BELT.x1 + 6, BELT.x1 + 60);
    g.restore();
  }

  /**
   * Clip to the belt's top as the camera sees it: its flat run, less where
   * the near rail and the near front cap stand in front of it.
   */
  private clip(g: CanvasRenderingContext2D, tilt: number, d: number): void {
    const P = (p: V3) => {
      const s = stageAt(STAGE_CAM, p, tilt);
      return [s[0] * d, s[1] * d] as [number, number];
    };
    const poly = (pts: Array<[number, number]>) => {
      g.moveTo(pts[0][0], pts[0][1]);
      for (const p of pts.slice(1)) g.lineTo(p[0], p[1]);
      g.closePath();
    };
    g.beginPath();
    const y = BELT.top;
    poly([P([BELT.x0 - 30, y, -BELT.halfW]), P([BELT.x1 + 30, y, -BELT.halfW]), P([BELT.x1 + 30, y, BELT.halfW]), P([BELT.x0 - 30, y, BELT.halfW])]);
    // What stands in front: each box's outline on stage (the hull of its corners).
    const boxes: Array<[V3, V3]> = [
      [[DECK.x0, RAIL.bot, RAIL.zi - 3], [RAIL.x1, RAIL.top + 1, DECK.side]],
      [[CAP.x0, CAP.bot, CAP.zi], [CAP.x1, CAP.top, CAP.zo]],
    ];
    for (const [a, b] of boxes) {
      const pts: Array<[number, number]> = [];
      for (const x of [a[0], b[0]]) for (const yy of [a[1], b[1]]) for (const z of [a[2], b[2]]) pts.push(P([x, yy, z]));
      poly(hull(pts));
    }
    g.clip('evenodd');
  }
}

/** Convex hull (monotone chain), counter-clockwise. */
function hull(pts: Array<[number, number]>): Array<[number, number]> {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: [number, number], a: [number, number], b: [number, number]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: Array<[number, number]> = [];
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
    lower.push(q);
  }
  const upper: Array<[number, number]> = [];
  for (const q of p.reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
    upper.push(q);
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)];
}

