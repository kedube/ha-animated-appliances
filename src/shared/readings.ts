/**
 * What a meter's readings tell: the use since a time, by day, and how fast it's being used now. A meter only
 * reports its running total, so everything else is worked out from when that total rose, and by how much.
 *
 * Quantities are in one unit per meter (gallons, kWh, ft³), which `readingsFrom` turns the sensor's into.
 */
import type { HassEntity, HomeAssistant } from '../ha-types';
import { changes, rowDate, startOfDay, statistics } from './stats';

/** A reading and when it changed to that (ms), oldest first. */
export interface Reading {
  v: number;
  t: number;
  /** Nothing was heard just before it (an outage), so when its use happened isn't known. */
  lost?: boolean;
}

/** One state of the reading's entity and when it took it (ms). */
export interface Row {
  s: string;
  t: number;
  lost?: boolean;
}

/** The entity's states as readings, each worth `per` of its unit: the outages among them mark the reading that follows. */
export function readingsFrom(rows: Row[], per = 1): Reading[] {
  const out: Reading[] = [];
  let lost = false;
  for (const r of [...rows].sort((a, b) => a.t - b.t)) {
    const n = parseFloat(r.s);
    if (!Number.isFinite(n)) {
      lost = true;
      continue;
    }
    out.push({ v: n * per, t: r.t, ...(lost || r.lost ? { lost: true } : {}) });
    lost = false;
  }
  return distinct(out);
}

/** A fall bigger than this (in the meter's unit) is a new or restarted register, not something running back. */
const RESET = 100;
/** Two readings closer than this are the same one (a float's last digits). */
const SAME = 1e-6;

/** Keep only the readings that changed. */
export function distinct(readings: Reading[]): Reading[] {
  const out: Reading[] = [];
  for (const r of [...readings].sort((a, b) => a.t - b.t)) {
    const last = out[out.length - 1];
    if (!last || Math.abs(r.v - last.v) > SAME) out.push(r);
  }
  return out;
}

export interface Step {
  /** What was used since the reading before, and the time between them (ms). */
  d: number;
  gap: number;
  t: number;
  lost?: boolean;
}

export function steps(readings: Reading[]): Step[] {
  const out: Step[] = [];
  for (let i = 1; i < readings.length; i++) {
    const d = readings[i].v - readings[i - 1].v;
    if (d < -RESET) continue;
    out.push({ d, gap: readings[i].t - readings[i - 1].t, t: readings[i].t, lost: readings[i].lost });
  }
  return out;
}

/** What was used after a time: what the readings since then add up to. */
export function usedSince(readings: Reading[], from: number): number {
  return Math.max(0, steps(readings).reduce((s, x) => (x.t > from ? s + x.d : s), 0));
}

/** What was used each day, by Home Assistant's days, keyed by the day's toDateString(). */
export function usedByDay(readings: Reading[], timeZone?: string): Map<string, number> {
  const out = new Map<string, number>();
  for (const x of steps(readings)) {
    const k = rowDate(x.t, timeZone).toDateString();
    out.set(k, (out.get(k) ?? 0) + x.d);
  }
  for (const [k, v] of out) if (v < 0) out.set(k, 0);
  return out;
}

// ---- how finely it counts ---------------------------------------------------------------------------------

/** How many of the latest readings tell the size of the steps. */
const LATEST = 24;

/**
 * The smallest step the sensor's number moves in, in its own unit. The meter reader gives its bare count beside
 * the reading (`raw`), which settles it. Otherwise it's the power of ten all the latest readings are whole
 * multiples of (84210, 84250, 84260: tens), or, where Home Assistant shows them in another unit than the meter
 * counts in (7.48 gal for each cubic foot), the smallest rise if the others are multiples of it.
 */
export function stepSize(states: string[], now?: { state: string; raw?: unknown }): number {
  let step = 0;
  const raw = Number(now?.raw);
  const value = parseFloat(now?.state ?? '');
  if (raw > 0 && value > 0) step = value / raw;

  const all = states.map(parseFloat).filter(Number.isFinite);
  const latest = all.filter((v, i) => i === 0 || Math.abs(v - all[i - 1]) > SAME).slice(-LATEST);
  const decimals = (v: number) => /\.(\d*[1-9])0*$/.exec(v.toFixed(6))?.[1].length ?? 0;
  const dec = Math.max(0, ...latest.map(decimals));
  let p = 1;
  if (latest.length > 1) {
    const counts = latest.map((v) => Math.round(Math.abs(v) * 10 ** dec));
    while (p < 1e6 && counts.every((n) => n % (p * 10) === 0)) p *= 10;
  }
  // A few readings may all end in a nought by chance: the bare count knows better.
  if (!step || latest.length >= 4) step = Math.max(step, p / 10 ** dec);

  const rises = latest.slice(1).map((v, i) => Math.abs(v - latest[i]));
  if (rises.length >= 5) {
    const least = Math.min(...rises);
    if (rises.every((d) => Math.abs(d / least - Math.round(d / least)) < 0.05)) step = Math.max(step, least);
  }
  return step;
}

// ---- how fast it's being used -----------------------------------------------------------------------------

export interface Rate {
  /** Per hour, averaged over `span`; negative when it's running back (solar power sent out). */
  perHour: number;
  /** What the average is over (ms). */
  span: number;
}

export interface RateOptions {
  /** The smallest step the reading moves in. */
  step: number;
  /** Steps bigger than this say nothing about now. */
  large: number;
  /** Changes further apart than this (ms) aren't one stretch of use. */
  longest: number;
  /** Something is always being used (electricity), so no news means little use, not none. */
  always?: boolean;
}

/** An average over at least this long evens out when the radio happens to be heard. */
const SPAN = 5 * 60_000;
/** A step or two in less than this could be any pace. */
const SHORTEST = 45_000;
/** Something that comes and goes is taken to have stopped after this long at the soonest. */
const STOPPED = 3 * 60_000;

/**
 * How fast it's being used now, from the latest changes: what they add over the time they took, going back
 * about five minutes, or only as far as the pace has been the same. When the next change is overdue the pace
 * has dropped. Undefined when it can't be told: the meter counts in large steps, or has hardly moved since it
 * last stood still.
 */
export function rateFrom(readings: Reading[], now: number, o: RateOptions): Rate | undefined {
  if (o.step > o.large * 1.001) return undefined;
  const all = steps(readings);
  const last = all[all.length - 1];
  if (!last) return undefined;
  const idle = Math.max(0, now - last.t);
  if (idle > o.longest) return o.always ? undefined : { perHour: 0, span: idle };
  let d = 0;
  let span = 0;
  let n = 0;
  for (let i = all.length - 1; i >= 0 && span < SPAN; i--) {
    const x = all[i];
    if (x.lost || x.gap <= 0 || x.gap > o.longest) break;
    if (n) {
      // What a change adds is only known to a step either way: a count that comes seconds after the last is no rush.
      const apart = (x.d - o.step) / x.gap >= (d + o.step) / span || (x.d + o.step) / x.gap <= (d - o.step) / span;
      const pace = (x.d / x.gap) / (d / span);
      if (apart && !(pace > 1 / 3 && pace < 3)) break;
    }
    d += x.d;
    span += x.gap;
    n++;
  }
  if (!n || (span < SHORTEST && Math.abs(d) < 3 * o.step)) return undefined;
  // Changes come this far apart: as often as the radio is heard, or as a step takes to use.
  const usual = span / n;
  let perHour = (d / span) * 3_600_000;
  if (o.always) {
    // Overdue: at most one step has been used since the last change.
    if (idle > 2.5 * usual) perHour = Math.sign(perHour) * Math.min(Math.abs(perHour), (o.step / (idle - usual)) * 3_600_000);
  } else if (idle > Math.max(STOPPED, 2.5 * usual)) return { perHour: 0, span: idle };
  return { perHour, span };
}

// ---- the sensor's history ---------------------------------------------------------------------------------

/** The readings and statistics are asked for again this often (ms). */
const REFRESH_MS = 10 * 60_000;
/** No tick for this long: the page was asleep, and readings may have been missed. */
const ASLEEP_MS = 90_000;

export interface DayUse {
  day: Date;
  /** Undefined when nothing is known of the day. */
  value?: number;
  /** Today, or a day the readings only partly cover. */
  partial: boolean;
  /** The readings cover it from its start (today so far, all of a day before). */
  whole: boolean;
}

/** What a card knows of its meter's sensor: the recorder's states, those seen since, and its daily statistics. */
export class ReadingLog {
  /** The recorder's states, from `from` on. */
  past: Row[] = [];
  seen: Row[] = [];
  /** Daily use from long-term statistics (in the sensor's own unit), by day. */
  daily?: Map<string, number>;
  private from = 0;
  /** The first day statistics were asked for. */
  private statsFrom = 0;
  private key = '';
  private fetchedAt = 0;
  private tickedAt = Date.now();

  constructor(private readonly changed: () => void) {}

  get rows(): Row[] {
    return [...this.past, ...this.seen];
  }

  /** Keep the sensor's new state. True when it's another sensor than before, and what was known is dropped. */
  follow(e: HassEntity | undefined, key: string): boolean {
    const other = key !== this.key;
    if (other) {
      this.key = key;
      this.fetchedAt = 0;
      this.past = [];
      this.seen = [];
      this.daily = undefined;
    }
    if (!e) return other;
    const at = Date.parse(e.last_changed);
    const last = this.seen[this.seen.length - 1];
    if (Number.isFinite(at) && (!last || at > last.t || e.state !== last.s)) {
      const lost = !!last && Date.now() - this.tickedAt > ASLEEP_MS;
      this.seen = [...this.seen, { s: e.state, t: at, ...(lost ? { lost: true } : {}) }];
    }
    return other;
  }

  /** Call this while the card is on the page, every few seconds. True after the page was asleep: fetch again. */
  tick(): boolean {
    const at = Date.now();
    const slept = at - this.tickedAt > ASLEEP_MS;
    this.tickedAt = at;
    if (slept) this.fetchedAt = 0;
    return slept;
  }

  /** The readings the recorder has, and the daily totals of its long-term statistics (kept for good, but only made with a state class). */
  async fetch(h: HomeAssistant | undefined, id: string | undefined, historyDays: number, statDays: number): Promise<void> {
    if (!h || !id || Date.now() - this.fetchedAt < REFRESH_MS) return;
    this.fetchedAt = Date.now();
    const key = this.key;
    const tz = h.config?.time_zone;
    const start = startOfDay(historyDays - 1);
    const history = h
      .callWS<Record<string, unknown>>({
        type: 'history/history_during_period',
        start_time: start.toISOString(),
        entity_ids: [id],
        minimal_response: true,
        no_attributes: true,
      })
      .then((r) => changes(r?.[id]))
      .catch(() => []);
    const statsFrom = startOfDay(Math.max(2, statDays) - 1);
    const stats = statistics(h, [id], statsFrom, 'day', ['change'])
      .then((r) => r?.[id] ?? [])
      .catch(() => []);
    const [rows, daily] = await Promise.all([history, stats]);
    if (key !== this.key) return; // another sensor's by now
    if (rows.length) {
      // The recorder's rows, then what was seen after them (it writes a change a few seconds late).
      const end = rows[rows.length - 1].t;
      this.past = rows;
      this.from = start.getTime();
      this.seen = this.seen.filter((r, i, a) => r.t > end + 500 || i === a.length - 1);
    }
    const byDay = new Map<string, number>();
    for (const r of daily) if (typeof r.change === 'number') byDay.set(rowDate(r.start, tz).toDateString(), r.change);
    this.daily = byDay.size ? byDay : undefined;
    this.statsFrom = statsFrom.getTime();
    this.changed();
  }

  /**
   * The last `n` days' use: today's from the readings, the others from statistics where there are any.
   * `used` is what the readings give by day (`usedByDay`), and `per` what one of the sensor's units is worth.
   */
  days(n: number, readings: Reading[], used: Map<string, number>, per: number, timeZone?: string): DayUse[] {
    const today = rowDate(Date.now(), timeZone);
    const first = readings[0]?.t;
    const firstDay = first === undefined ? undefined : rowDate(first, timeZone);
    // Only a day that began before the first reading is known in part (Home Assistant's rows begin with the state at the start asked for).
    const fromStart = first !== undefined && this.past.length > 0 && first <= this.from + 60_000;
    // The statistics began on their first day, unless they go back to the first one asked for: some of it is missing.
    const begun = this.daily?.keys().next().value;
    const out: DayUse[] = [];
    for (let i = n - 1; i >= 0; i--) {
      const day = new Date(today);
      day.setDate(day.getDate() - i);
      const k = day.toDateString();
      const stat = this.daily?.get(k);
      const covered = firstDay !== undefined && day >= firstDay;
      const whole = covered && (day > firstDay || fromStart);
      const read = covered ? (used.get(k) ?? 0) : undefined;
      const byStats = stat === undefined ? undefined : Math.max(0, stat * per);
      const cut = k === begun && day.getTime() > this.statsFrom;
      if (i === 0) out.push({ day, value: whole ? read : (byStats ?? (this.past.length ? read : undefined)), partial: true, whole: whole || (byStats !== undefined && !cut) });
      else if (byStats !== undefined) out.push({ day, value: whole && cut ? read : byStats, partial: cut && !whole, whole: !cut || whole });
      else out.push({ day, value: read, partial: covered && !whole, whole });
    }
    return out;
  }
}
