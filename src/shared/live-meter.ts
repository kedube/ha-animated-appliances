/**
 * An electric or gas meter whose reading comes to Home Assistant live: what it says now, and what the readings
 * so far tell of today, of the days before and of the use right now. The cards ask it for numbers in their
 * own unit (kWh, ft³); it knows the sensor's.
 */
import type { HassEntity, HomeAssistant } from '../ha-types';
import { isAvailable } from '../ha-types';
import { t, tn } from '../i18n';
import { QUIET_MS, heardAt, isBoardReading, meterId, meterIdEntity } from './radio-meter';
import { ReadingLog, rateFrom, readingsFrom, stepSize, usedByDay, type DayUse, type Rate, type Reading } from './readings';

export interface LiveMeterOptions {
  /** What one of the sensor's units is worth in the card's, by the unit's name. */
  per: (unit: string | undefined) => number;
  /** The meter counting in bigger steps than this (in the card's unit) says nothing about the use now. */
  large: number;
  /** Changes further apart than this (ms) aren't one stretch of use. */
  longest: number;
  /** Something is always being used (electricity). */
  always?: boolean;
}

interface Data {
  key: string;
  per: number;
  step: number;
  readings: Reading[];
  used: Map<string, number>;
}

/** The recorder is asked for this many days: enough for today, whichever time zone the browser is in. */
const HISTORY_DAYS = 2;
const TICK_MS = 5000;
/** A meter not heard for this long: something's wrong with the receiver. */
const SILENT_MS = 6 * 3_600_000;

/** How long ago, in words: "just now", "12 min ago", "3 h ago", "2 days ago". */
export function agoText(d: Date): string {
  const m = Math.floor((Date.now() - d.getTime()) / 60_000);
  if (m < 1) return t('just now');
  if (m < 60) return t('{n} min ago', { n: m });
  const h = Math.floor(m / 60);
  if (h < 24) return t('{n} h ago', { n: h });
  return tn('{n} day ago', '{n} days ago', Math.floor(h / 24));
}

export class LiveMeter {
  private readonly log: ReadingLog;
  private h?: HomeAssistant;
  private id?: string;
  private lastSeenId?: string;
  private statDays = 2;
  private memo?: Data;
  private rated?: { key: string; rate?: Rate };
  private timer?: ReturnType<typeof setInterval>;
  private tickKey = '';

  constructor(
    private readonly changed: () => void,
    private readonly o: LiveMeterOptions,
  ) {
    this.log = new ReadingLog(() => {
      this.memo = undefined;
      changed();
    });
  }

  /** Look after what time changes on its own (a use that has stopped, how long ago it was heard) while the card is on the page. */
  connect(): void {
    this.timer ??= setInterval(() => this.tick(), TICK_MS);
  }

  disconnect(): void {
    clearInterval(this.timer);
    this.timer = undefined;
  }

  private tick(): void {
    this.log.tick();
    this.fetch();
    if (!this.id) return;
    const at = this.heard();
    const key = `${this.rate()?.perHour.toFixed(3)}|${at && agoText(at)}|${new Date().getDate()}`;
    if (key === this.tickKey) return;
    this.tickKey = key;
    this.changed();
  }

  /** The home now, the reading's sensor, and how many days the card charts. */
  follow(h: HomeAssistant | undefined, id: string | undefined, days: number): void {
    if (id !== this.id) this.memo = undefined;
    if (id !== this.id || h?.entities !== this.h?.entities) {
      const device = id ? h?.entities?.[id]?.device_id : undefined;
      this.lastSeenId = device
        ? Object.values(h!.entities).find((r) => r.device_id === device && r.entity_id.startsWith('sensor.') && /last_?seen(?:_\d+)?$/.test(r.entity_id))?.entity_id
        : undefined;
    }
    this.h = h;
    this.id = id;
    this.statDays = Math.max(2, days);
    this.log.follow(this.sensor, id ?? '');
    this.fetch();
  }

  private fetch(): void {
    void this.log.fetch(this.h, this.id, HISTORY_DAYS, this.statDays);
  }

  /** The reading's sensor. */
  get sensor(): HassEntity | undefined {
    return this.id ? this.h?.states[this.id] : undefined;
  }

  /** Other entities whose changes the card should show. */
  get watched(): string[] {
    return this.lastSeenId ? [this.lastSeenId] : [];
  }

  private data(): Data {
    const e = this.sensor;
    const unit = e?.attributes.unit_of_measurement;
    const { past, seen } = this.log;
    const last = seen[seen.length - 1] ?? past[past.length - 1];
    const tz = this.h?.config?.time_zone;
    const per = this.o.per(unit);
    const key = [this.id, per, tz, past.length, seen.length, last?.t, last?.s].join('|');
    if (this.memo?.key === key) return this.memo;
    const rows = this.log.rows;
    const readings = readingsFrom(rows, per);
    const step = stepSize(rows.map((r) => r.s), e && { state: e.state, raw: e.attributes.raw }) * per;
    this.memo = { key, per, step, readings, used: usedByDay(readings, tz) };
    return this.memo;
  }

  /** The meter's total: now, or the last one known while it isn't available. */
  total(): number | undefined {
    const e = this.sensor;
    if (!e) return undefined;
    const n = parseFloat(e.state);
    return Number.isFinite(n) ? n * this.o.per(e.attributes.unit_of_measurement) : this.data().readings.at(-1)?.v;
  }

  /** A quantity in the sensor's own unit, with as many decimals as the meter counts in: "182 ft³", "9.81 m³". */
  text(v: number): string {
    const { per, step } = this.data();
    let digits = 0;
    for (let x = step / per; digits < 3 && (x < 0.98 || Math.abs(x - Math.round(x)) > 0.02); x *= 10) digits++;
    const n = (v / per).toLocaleString(this.h?.locale?.language, { minimumFractionDigits: digits, maximumFractionDigits: digits });
    return `${n}\u00a0${this.sensor?.attributes.unit_of_measurement ?? ''}`;
  }

  /** The use now, per hour, or undefined when the readings can't tell it. */
  rate(): Rate | undefined {
    const e = this.sensor;
    if (!isAvailable(e)) return undefined;
    const now = Date.now();
    const d = this.data();
    // Asked for on every frame: once a second is enough.
    const key = `${d.key}|${Math.floor(now / 1000)}`;
    if (this.rated?.key === key) return this.rated.rate;
    const at = this.heard();
    const rate = at && now - at.getTime() > QUIET_MS ? undefined : rateFrom(d.readings, now, { step: d.step, ...this.o });
    this.rated = { key, rate };
    return rate;
  }

  /** The smallest step the reading moves in. */
  step(): number {
    return this.data().step;
  }

  /** The step the meter reports in, if that's too large to tell the use now from. */
  largeStep(): number | undefined {
    const { step } = this.data();
    return this.sensor && step > this.o.large * 1.001 ? step : undefined;
  }

  days(n: number): DayUse[] {
    const d = this.data();
    return this.log.days(n, d.readings, d.used, d.per, this.h?.config?.time_zone);
  }

  /** When the meter was last heard, if that's known. */
  heard(): Date | undefined {
    return this.h && heardAt(this.h, this.sensor, this.lastSeenId ? this.h.states[this.lastSeenId]?.state : undefined);
  }

  /** The ID its radio sends, and the sensor that says so. */
  radio(): { id: string; entity?: string } | undefined {
    const id = this.h && meterId(this.h, this.id);
    return id ? { id, entity: meterIdEntity(this.h!, this.id) ?? this.id } : undefined;
  }

  /** What's wrong with it, in words: nothing for a sensor that isn't a radio's. */
  trouble(): string | undefined {
    const e = this.sensor;
    if (!e || !this.h || !(this.radio() || isBoardReading(this.h, e))) return undefined;
    if (!isAvailable(e)) return t('The meter’s sensor isn’t available. Check the SDR receiver and the program that reads it.');
    const at = this.heard();
    if (at && Date.now() - at.getTime() > SILENT_MS) return t('The meter was last heard {when}. Check the SDR receiver.', { when: agoText(at) });
    return undefined;
  }
}
