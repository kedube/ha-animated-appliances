import { WELL, drumAxis } from './model';
import type { LaundryState } from './state';

/**
 * How the drum moves and what's in it, from what the machine's doing and the
 * time: the speeds and rhythms of a GE front loader's wash (a dozen seconds
 * one way at about 48 rpm, a pause, the other way), its gentler turns while
 * it fills, its spin (a slow distribution spin, then up to 1,300 rpm, GE's spec), the
 * dryer's steady 50 rpm one way, and the turn every so often of Tumble Care,
 * Wrinkle Care and UltraFresh Vent. The water rises while the washer fills
 * and falls as it drains; suds build in the wash and thin in the rinse.
 *
 * Everything is a function of the wall clock, so every card showing the same
 * machine moves alike and a redraw picks up where it was.
 */
export interface Drive {
  /** The drum's speed, rad/s (+ counterclockwise as you face it). */
  omega: number;
  /** The water's level above the drum's axis (mm), if there's any. */
  water?: number;
  /** Its surface's tilt (the load dragging it round), waves and suds (0–1). */
  slope: number;
  waves: number;
  suds: number;
  /** How wet the clothes look, steam in the drum, the drum light (0–1). */
  wet: number;
  steam: number;
  lamp: number;
}

const RPM = Math.PI / 30;

/** Back and forth: `on` s one way at `rpm`, `rest` s still, `on` s the other way, `rest` still. */
export function reversing(t: number, rpm: number, on: number, rest: number): number {
  const T = 2 * (on + rest);
  const u = ((t % T) + T) % T;
  if (u < on) return rpm * RPM;
  if (u < on + rest) return 0;
  if (u < 2 * on + rest) return -rpm * RPM;
  return 0;
}

/** Now and then: `on` s at `rpm` every `every` s, the way alternating if `alternate`. */
export function nowAndThen(t: number, rpm: number, on: number, every: number, alternate = false): number {
  const n = Math.floor(t / every);
  const u = t - n * every;
  if (u >= on) return 0;
  return rpm * RPM * (alternate && n % 2 ? -1 : 1);
}

/** The washer's water: empty, and how deep it gets in the wash (its surface 125 mm below the axis, a fifth of the way up the window). */
const AXIS_DEPTH = WELL.washer.r;
const FULL = -125;
/** How long the fill and the drain take to show (seconds): about a minute's fill before the washer tumbles it in. */
const FILL_S = 60;
const DRAIN_S = 50;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export function drive(s: LaundryState, nowMs: number): Drive {
  const t = nowMs / 1000;
  const since = s.stepSince !== undefined ? Math.max(0, (nowMs - s.stepSince) / 1000) : Infinity;
  const out: Drive = { omega: 0, slope: 0, waves: 0, suds: 0, wet: 0, steam: 0, lamp: s.lamp ? 1 : 0 };
  const washer = s.kind === 'washer';
  switch (s.activity) {
    case 'fill':
      out.omega = reversing(t, 30, 5, 6);
      break;
    case 'soak':
      out.omega = nowAndThen(t, 25, 4, 40, true);
      break;
    case 'wash':
      out.omega = reversing(t, 48, 11, 2.5);
      break;
    case 'rinse':
      out.omega = reversing(t, 46, 10, 3);
      break;
    case 'drain':
      out.omega = reversing(t, 40, 9, 2);
      break;
    case 'spin': {
      // a distribution spin just fast enough to pin the load, then up to GE's top speed (the drum's a blur long before)
      const rpm = since < 12 ? 90 : Math.min(1300, 90 + (since - 12) * 40);
      out.omega = rpm * RPM;
      break;
    }
    case 'sense':
      out.omega = nowAndThen(t, 20, 6, 9);
      break;
    case 'tumble':
    case 'steam':
    case 'cool':
      out.omega = 50 * RPM;
      break;
    case 'care':
      out.omega = nowAndThen(t, washer ? 45 : 50, 8, 60, washer);
      break;
    case 'vent':
      out.omega = nowAndThen(t, 90, 5, 30, true);
      break;
    default:
      out.omega = 0;
  }
  // the water
  if (washer && s.water !== 'none') {
    let level = FULL;
    if (s.water === 'filling') level = -AXIS_DEPTH + (FULL + AXIS_DEPTH) * clamp01(since / FILL_S);
    else if (s.water === 'draining') level = FULL - (FULL + AXIS_DEPTH) * clamp01(since / DRAIN_S);
    // a sliver left is none
    if (level > -AXIS_DEPTH + 6) out.water = level;
    const moving = Math.min(1, Math.abs(out.omega) / (45 * RPM));
    out.slope = 0.1 * Math.sign(out.omega) * moving;
    out.waves = 0.25 + 0.75 * moving;
    out.suds = s.activity === 'wash' ? 0.85 : s.activity === 'fill' ? 0.25 + 0.4 * clamp01(since / FILL_S) : s.activity === 'rinse' ? 0.25 : s.activity === 'drain' ? 0.35 : 0.5;
  }
  // the clothes
  if (washer) {
    if (s.phase === 'running' || s.phase === 'paused') out.wet = s.activity === 'spin' ? Math.max(0.55, 1 - since / 120) : s.water === 'none' && s.activity === 'sense' ? 0.1 : 1;
    // still damp after the cycle, the machine on Finished or switched off since (finishedAt: the history says so)
    else if (s.phase === 'finished' || s.finishedAt !== undefined) out.wet = 0.55;
  } else if (s.phase === 'running' || s.phase === 'paused') {
    // dry by the end: damp while there's long to go
    const left = (s.remaining ?? 1800) / 60;
    out.wet = s.activity === 'cool' ? 0.03 : s.activity === 'steam' ? 0.3 : Math.max(0.04, Math.min(0.6, (left - 4) / 70));
    if (s.activity === 'steam') out.steam = 0.75;
    else if (s.steamCycle && s.activity === 'tumble') out.steam = 0.2;
  }
  return out;
}

/** The drum's middle, and how far round it the lip is: the region of the stage the drum layer covers. */
export function drumDisc(kind: 'washer' | 'dryer'): { x: number; y: number; r: number; z: number } {
  const [x, y] = drumAxis(kind);
  const w = WELL[kind];
  return { x, y, r: w.lipR + 12, z: w.frontZ + 2 };
}
