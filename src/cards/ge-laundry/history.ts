/**
 * What Home Assistant's history says about a GE washer or dryer, for what its
 * states alone can't tell: when the run under way began and how long it has
 * really run (pauses left out), when the last run ended and which cycle it
 * was, how often the door has opened since, and what the machine has used
 * since the run began. GE Home reports only the time left; a state's last
 * change is only its latest (the resume after a pause), and a Home Assistant
 * restart moves every entity's. The card asks for the history with
 * history/history_during_period; without the recorder it goes by the states.
 */
import { known } from './state';

/** One state of an entity and when it took it (ms), oldest first. */
export interface Change {
  s: string;
  t: number;
}

/** A run: an unbroken stretch of Run and Paused (an outage in the middle doesn't break one). */
export interface Run {
  start: number;
  /** When it ended (the next state's time): undefined while it's under way. */
  end?: number;
  /** Time spent running (ms), pauses left out, up to its end or the time asked about. */
  ran: number;
}

const lc = (s: string) => s.trim().toLowerCase();
/** States that say nothing (the entity unavailable, or not yet read): left out. */
const GONE = new Set(['', 'unavailable', 'unknown']);
const RUN = new Set(['run', 'paused']);

/**
 * Home Assistant's history rows as changes: the compressed form history/history_during_period sends
 * ({ s, lu, lc? }, in seconds), or whole states ({ state, last_changed }).
 */
export function changes(rows: unknown): Change[] {
  if (!Array.isArray(rows)) return [];
  const out: Change[] = [];
  for (const r of rows) {
    if (!r || typeof r !== 'object') continue;
    const o = r as Record<string, unknown>;
    const s = typeof o.s === 'string' ? o.s : typeof o.state === 'string' ? o.state : undefined;
    const sec = typeof o.lc === 'number' ? o.lc : typeof o.lu === 'number' ? o.lu : undefined;
    const t = sec !== undefined ? sec * 1000 : typeof o.last_changed === 'string' ? Date.parse(o.last_changed) : NaN;
    if (s !== undefined && Number.isFinite(t)) out.push({ s, t });
  }
  return out.sort((a, b) => a.t - b.t);
}

/** The history with the entity's state now at its end: the recorder writes a change a few seconds after it happens. */
export function withNow(h: Change[], now: { state: string; last_changed: string } | undefined): Change[] {
  const t = now ? Date.parse(now.last_changed) : NaN;
  if (!now || !Number.isFinite(t)) return h;
  const last = h[h.length - 1];
  return !last || t > last.t || (t === last.t && last.s !== now.state) ? [...h, { s: now.state, t }] : h;
}

/** The machine state's runs, oldest first; `now` ends the time counted for one still under way. */
export function runs(machine: Change[], now: number): Run[] {
  const xs = machine.filter((c) => !GONE.has(lc(c.s)));
  const out: Run[] = [];
  let cur: Run | undefined;
  xs.forEach((c, i) => {
    const s = lc(c.s);
    if (RUN.has(s)) {
      cur ??= { start: c.t, ran: 0 };
      if (s === 'run') cur.ran += Math.max(0, (xs[i + 1]?.t ?? now) - c.t);
    } else if (cur) {
      cur.end = c.t;
      out.push(cur);
      cur = undefined;
    }
  });
  if (cur) out.push(cur);
  return out;
}

/** The run under way (the latest, if it hasn't ended). */
export function currentRun(rs: Run[]): Run | undefined {
  const r = rs[rs.length - 1];
  return r && r.end === undefined ? r : undefined;
}

/** The latest run that has ended. */
export function lastRun(rs: Run[]): Run | undefined {
  for (let i = rs.length - 1; i >= 0; i--) if (rs[i].end !== undefined) return rs[i];
  return undefined;
}

/** An entity's state at a time: the last change at or before it that `keep` keeps (by default, any but unavailable and unknown). */
export function stateAt(h: Change[], t: number, keep: (s: string) => boolean = (s) => !GONE.has(lc(s))): string | undefined {
  let s: string | undefined;
  for (const c of h) {
    if (c.t > t) break;
    if (keep(c.s)) s = c.s;
  }
  return s;
}

/** How many times the door has opened after a time (its history and its state now). A restart's unavailable doesn't count. */
export function openings(door: Change[], after: number): number {
  let n = 0;
  let prev: string | undefined;
  for (const c of door) {
    const s = lc(c.s);
    if (GONE.has(s)) continue;
    if (c.t > after && s === 'on' && prev !== 'on') n++;
    prev = s;
  }
  return n;
}

/** An entity's state now, as Home Assistant has it. */
interface Live {
  state: string;
  last_changed: string;
}

/** What the history says: the run under way, the last that ended, the cycle it ran, the door's openings since (undefined if the door isn't recorded). */
export interface Recorded {
  run?: Run;
  last?: Run;
  lastCycle?: string;
  openings?: number;
}

/** The machine state's, the cycle's and the door's history, each with its state now added, as the card reads it. */
export function recall(h: { machine: Change[]; cycle: Change[]; door?: Change[] }, live: { machine?: Live; cycle?: Live; door?: Live }, now: number): Recorded {
  const rs = runs(withNow(h.machine, live.machine), now);
  const last = lastRun(rs);
  const out: Recorded = { run: currentRun(rs), last };
  if (last?.end !== undefined) {
    // the cycle it ran: the last one named by its end (some models clear it to --- as the run ends)
    out.lastCycle = stateAt(withNow(h.cycle, live.cycle), last.end, known);
    if (h.door) out.openings = openings(withNow(h.door, live.door), last.end);
  }
  return out;
}

/** A running total at a time: its last number at or before it, else its first after (the history's first row is its state then). */
export function valueAt(h: Change[], t: number): number | undefined {
  let v: number | undefined;
  for (const c of h) {
    const n = Number(c.s);
    if (c.s.trim() === '' || !Number.isFinite(n)) continue;
    if (c.t <= t) v = n;
    else return v ?? n;
  }
  return v;
}

// ---- what a run used ----------------------------------------------------------------------------------

export type Resource = 'energy' | 'water' | 'gas';

/** Each running total's units, to kWh, litres and cubic feet. */
const TO: Record<Resource, Record<string, number>> = {
  energy: { wh: 0.001, kwh: 1, mwh: 1000, gwh: 1e6, mj: 1 / 3.6, gj: 1000 / 3.6 },
  water: { l: 1, ml: 0.001, gal: 3.785411784, 'fl. oz.': 0.0295735295625, 'm³': 1000, 'ft³': 28.316846592, ccf: 2831.6846592, mcf: 28316.846592 },
  gas: { 'ft³': 1, 'm³': 35.3146667, ccf: 100, mcf: 1000, l: 0.0353146667 },
};

export interface Total {
  kind: Resource;
  unit: string | undefined;
  /** The total now, and at the run's start. */
  now: number;
  then: number;
}

/** What a run used of each resource (kWh, litres, cubic feet): the totals' rise since it began; one that fell (reset) or has a unit not known is left out. */
export function used(totals: Total[]): Partial<Record<Resource, number>> {
  const out: Partial<Record<Resource, number>> = {};
  const bad = new Set<Resource>();
  for (const x of totals) {
    const k = TO[x.kind][lc(x.unit ?? '')];
    const d = x.now - x.then;
    if (k === undefined || !Number.isFinite(d) || d < 0) {
      bad.add(x.kind);
      continue;
    }
    out[x.kind] = (out[x.kind] ?? 0) + d * k;
  }
  for (const k of bad) delete out[k];
  return out;
}

/**
 * What a run used, in words: "0.45 kWh · 45 L", in gallons for a US-customary Home Assistant
 * (gas in cubic feet then, else cubic metres). `num` formats a number to so many decimals.
 */
export function usedText(u: Partial<Record<Resource, number>>, gallons: boolean, num: (n: number, digits: number) => string = (n, d) => n.toFixed(d)): string | undefined {
  const parts: string[] = [];
  if (u.energy !== undefined) parts.push(`${num(u.energy, u.energy < 10 ? 2 : 1)} kWh`);
  if (u.water !== undefined) {
    const v = gallons ? u.water / 3.785411784 : u.water;
    parts.push(`${num(v, v < 10 ? 1 : 0)} ${gallons ? 'gal' : 'L'}`);
  }
  if (u.gas !== undefined) {
    const v = gallons ? u.gas : u.gas / 35.3146667;
    parts.push(`${num(v, gallons ? 1 : 2)} ${gallons ? 'ft³' : 'm³'}`);
  }
  return parts.length ? parts.join(' · ') : undefined;
}
