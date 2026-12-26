import type { HomeAssistant } from '../ha-types';

export interface StatRow {
  start: number; // epoch ms
  end?: number;
  change?: number | null;
  sum?: number | null;
  state?: number | null;
  mean?: number | null;
  min?: number | null;
  max?: number | null;
}

type Period = '5minute' | 'hour' | 'day' | 'week' | 'month';

const cache = new Map<string, { at: number; rows: Record<string, StatRow[]> }>();

/** recorder/statistics_during_period with a small in-memory cache. */
export async function statistics(
  hass: HomeAssistant,
  ids: string[],
  start: Date,
  period: Period,
  types: Array<'change' | 'sum' | 'state' | 'mean' | 'min' | 'max'> = ['change', 'sum'],
  ttlMs = 10 * 60 * 1000,
  units?: Record<string, string>,
): Promise<Record<string, StatRow[]>> {
  const key = JSON.stringify([ids, start.toISOString().slice(0, 13), period, types, units]);
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < ttlMs) return hit.rows;
  const rows = await hass.callWS<Record<string, StatRow[]>>({
    type: 'recorder/statistics_during_period',
    start_time: start.toISOString(),
    statistic_ids: ids,
    period,
    types,
    ...(units ? { units } : {}),
  });
  cache.set(key, { at: Date.now(), rows: rows ?? {} });
  return rows ?? {};
}

/** One state of an entity and when it took it (ms), oldest first. */
export interface Change {
  s: string;
  t: number;
}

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

export function startOfDay(daysAgo = 0): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - daysAgo);
  return d;
}

const dayFormats = new Map<string, Intl.DateTimeFormat | null>();

/**
 * The day a statistics row starts in, as a local date. Home Assistant begins its days at midnight in its
 * own time zone (`hass.config.time_zone`), which isn't always the browser's.
 */
export function rowDate(start: number, timeZone?: string): Date {
  let f = timeZone ? dayFormats.get(timeZone) : null;
  if (timeZone && f === undefined) {
    try {
      f = new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: 'numeric', day: 'numeric' });
    } catch {
      f = null; // an unknown zone: use the browser's
    }
    dayFormats.set(timeZone, f);
  }
  if (f) {
    const p = f.formatToParts(start);
    const n = (t: string) => Number(p.find((x) => x.type === t)?.value);
    return new Date(n('year'), n('month') - 1, n('day'));
  }
  const d = new Date(start);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Sum "change" per day across several series (e.g. NG hourly + interval), by Home Assistant's days. */
export function dailyTotals(series: StatRow[][], days: number, timeZone?: string): Array<{ day: Date; value: number }> {
  const out: Array<{ day: Date; value: number }> = [];
  for (let i = days - 1; i >= 0; i--) out.push({ day: startOfDay(i), value: 0 });
  const index = new Map(out.map((d, i) => [d.day.toDateString(), i]));
  for (const rows of series) {
    for (const r of rows) {
      const k = rowDate(r.start, timeZone).toDateString();
      const i = index.get(k);
      if (i !== undefined && typeof r.change === 'number') out[i].value += r.change;
    }
  }
  return out;
}

export interface Bill {
  /** First and last day the bill covers (local midnight). */
  from: Date;
  to: Date;
  days: number;
  value: number;
}

/**
 * Billing periods from a daily series that spreads each bill evenly over its days (National Grid's
 * billed statistics, for meters without interval data): runs of consecutive days with the same
 * value. The oldest run may be cut short by the start of the query, so it is left out.
 */
export function billsFromDaily(rows: StatRow[], timeZone?: string): Bill[] {
  const runs: Bill[] = [];
  let per = 0;
  for (const r of rows) {
    if (typeof r.change !== 'number') continue;
    const day = rowDate(r.start, timeZone);
    const last = runs.at(-1);
    const next = last ? new Date(last.to) : undefined;
    next?.setDate(next.getDate() + 1);
    if (last && next?.getTime() === day.getTime() && Math.abs(r.change - per) <= 1e-6 * Math.max(1, Math.abs(per))) {
      last.to = day;
      last.days++;
      last.value += r.change;
    } else {
      runs.push({ from: day, to: day, days: 1, value: r.change });
      per = r.change;
    }
  }
  return runs.slice(1);
}

/** Latest running total of a sum-type statistic. */
export function lastSum(rows: StatRow[] | undefined): number | undefined {
  if (!rows?.length) return undefined;
  for (let i = rows.length - 1; i >= 0; i--) if (typeof rows[i].sum === 'number') return rows[i].sum as number;
  return undefined;
}

/** End time of the newest row with data. */
export function lastTime(rows: StatRow[] | undefined): number | undefined {
  if (!rows?.length) return undefined;
  const r = rows[rows.length - 1];
  return r.end ?? r.start + 3600_000;
}

/** Sum of daily values for days strictly after `date` (local calendar days). */
export function usageAfter(days: Array<{ day: Date; value: number }>, date: Date): number {
  const cut = new Date(date);
  cut.setHours(0, 0, 0, 0);
  return days.filter((d) => d.day.getTime() > cut.getTime()).reduce((s, d) => s + d.value, 0);
}

/**
 * Parse a YYYY-MM-DD config value as a local date (end of that day is implied). Home Assistant's YAML
 * editor hands over an unquoted date as a Date at UTC midnight, so that is read by its UTC fields.
 */
export function parseDay(s?: string | Date): Date | undefined {
  if (!s) return undefined;
  if (s instanceof Date) return Number.isNaN(s.getTime()) ? undefined : new Date(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate());
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s));
  if (!m) return undefined;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

/** Whole days between a past date and today (0 = today). */
export function daysSince(d: Date): number {
  const t = startOfDay(0).getTime();
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return Math.max(0, Math.round((t - x.getTime()) / 86_400_000));
}

/**
 * Turn a reading the user copied from the physical meter into a live register.
 *  - `now`: the running total our data source reports today (may be undefined
 *    when the source only has daily usage).
 *  - `days`: daily usage, including today's partial value.
 * The reading is treated as taken at the end of its date (or "now" for today).
 */
export function calibratedRegister(
  now: number | undefined,
  days: Array<{ day: Date; value: number }>,
  reading?: number,
  readingDate?: string | Date,
  extraOffset = 0,
): number | undefined {
  const d = parseDay(readingDate);
  if (reading === undefined || reading === null || !d) return now === undefined ? undefined : now + extraOffset;
  const after = usageAfter(days, d);
  if (now === undefined) return reading + after + extraOffset;
  const offset = reading - (now - after);
  return now + offset + extraOffset;
}
