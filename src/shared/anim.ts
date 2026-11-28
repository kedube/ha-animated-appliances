/**
 * One requestAnimationFrame loop shared by every card on the page. Cards
 * subscribe only while they are on screen and have something to animate, so
 * an idle dashboard costs nothing.
 */
type FrameFn = (dt: number, now: number) => void;

const subscribers = new Set<FrameFn>();
let rafId = 0;
let last = 0;

function loop(now: number): void {
  const dt = last ? Math.min((now - last) / 1000, 0.1) : 1 / 60;
  last = now;
  for (const fn of subscribers) {
    try {
      fn(dt, now);
    } catch (err) {
      console.error('[animated-appliances] frame error', err);
    }
  }
  rafId = subscribers.size ? requestAnimationFrame(loop) : 0;
  if (!rafId) last = 0;
}

export function subscribeFrame(fn: FrameFn): () => void {
  subscribers.add(fn);
  if (!rafId) rafId = requestAnimationFrame(loop);
  return () => {
    subscribers.delete(fn);
  };
}

export const prefersReducedMotion = (): boolean =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Tracks whether an element is visible (in viewport and tab not hidden) and
 * calls back when that changes.
 */
export class VisibilityWatcher {
  private io?: IntersectionObserver;
  private inView = false;
  private onDoc = () => this.emit();
  visible = false;

  constructor(private el: Element, private cb: (visible: boolean) => void) {}

  start(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.inView = true;
      this.emit();
      return;
    }
    this.io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) this.inView = e.isIntersecting;
        this.emit();
      },
      { rootMargin: '64px' },
    );
    this.io.observe(this.el);
    document.addEventListener('visibilitychange', this.onDoc);
  }

  stop(): void {
    this.io?.disconnect();
    this.io = undefined;
    document.removeEventListener('visibilitychange', this.onDoc);
    this.inView = false;
    this.emit();
  }

  private emit(): void {
    const v = this.inView && document.visibilityState !== 'hidden';
    if (v !== this.visible) {
      this.visible = v;
      this.cb(v);
    }
  }
}

/** Critically-damped spring toward a target, for smooth value transitions. */
export class Smooth {
  value: number;
  constructor(initial = 0, private speed = 6) {
    this.value = initial;
  }
  step(target: number, dt: number): number {
    const k = 1 - Math.exp(-this.speed * dt);
    this.value += (target - this.value) * k;
    if (Math.abs(target - this.value) < 1e-4) this.value = target;
    return this.value;
  }
}

/** Tiny deterministic value noise for organic motion. */
export function noise1(x: number, seed = 0): number {
  const i = Math.floor(x);
  const f = x - i;
  const h = (n: number) => {
    const s = Math.sin((n + seed * 57.13) * 127.1) * 43758.5453;
    return s - Math.floor(s);
  };
  const u = f * f * (3 - 2 * f);
  return (h(i) * (1 - u) + h(i + 1) * u) * 2 - 1;
}
