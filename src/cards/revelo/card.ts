import { css, html, nothing } from 'lit';
import type { PropertyValues } from 'lit';
import { ApplianceCard, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import type { Candidate, RoleSpecs } from '../../shared/discovery';
import { deviceCandidates } from '../../shared/discovery';
import type { HomeAssistant } from '../../ha-types';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { barChart, billChart, chartStyles, type Bar } from '../../shared/chart';
import { LiveMeter, agoText } from '../../shared/live-meter';
import { findReading, isReading, meterName } from '../../shared/radio-meter';
import { billsFromDaily, calibratedRegister, dailyTotals, daysSince, lastSum, parseDay, startOfDay, statistics, type Bill } from '../../shared/stats';
import {
  describeLdataPanel,
  findLdataPanels,
  findNgMeters,
  ngAccountDevice,
  ngMeterKey,
  ngStatId,
  nextReadText,
  type LdataPanel,
} from '../../shared/utility';
import { mdiCalendarMonth, mdiCash, mdiFlash, mdiGauge, mdiIdentifier, mdiLightningBolt, mdiSineWave, mdiWifiOff } from '../../shared/icons';
import { VB, applyMeterFrame, fitDigits, renderRevelo, type ReveloView } from './render';
import { energyFixture } from './fixture';
import { locale, msg, t, tn } from '../../i18n';

type Role =
  | 'usage_bill'
  | 'cost_bill'
  | 'rate'
  | 'avg_daily'
  | 'smart'
  | 'bill_amount'
  | 'next_read'
  | 'power'
  | 'daily'
  | 'reading'
  | 'cost_today';

export interface ReveloConfig extends BaseConfig {
  /** LDATA panel device id (auto-detected when omitted). */
  panel?: string;
  /** What the meter's kWh display read, and on which date — the card lines itself up. */
  meter_reading?: number;
  meter_reading_date?: string | Date;
  /** Fine adjustment in kWh added to the register. */
  reading_offset?: number;
  /** Meter constant: Wh per test-LED pulse (Revelo residential: 1.0). */
  kh?: number;
  /** Number of circuits listed (0 hides the list). */
  circuits?: number;
  /** Days of history in the chart (0 hides it). */
  history_days?: number;
}

const NEVER = () => false;
const NG = ['national_grid_us'];
/** kWh in one of an energy sensor's units. */
const KWH: Record<string, number> = { Wh: 0.001, kWh: 1, MWh: 1000, GWh: 1e6, MJ: 1 / 3.6, GJ: 1000 / 3.6 };
/** A meter that counts in bigger steps than this says little about the power now: at 1 kW a step takes 12 minutes. */
const LARGE_STEP_KWH = 0.2;

/** A day's use, and what measured it: the meter's own reading, or National Grid or the panel (`usage.source`). */
interface UseDay {
  day: Date;
  value: number;
  meter: boolean;
  /** The meter only counted part of it: it was connected that day. */
  partial?: boolean;
}

export class ReveloMeterCard extends ApplianceCard<Role, ReveloConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    chartStyles,
    css`
      :host {
        --aa-accent: #f2b01e;
      }
      .circuits {
        display: grid;
        gap: 7px;
      }
      .circuit {
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) 64px;
        align-items: center;
        gap: 10px;
        font-size: 0.84rem;
        cursor: pointer;
      }
      .circuit .n {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        color: var(--aa-fg);
      }
      .circuit .n small {
        color: var(--aa-fg2);
        margin-left: 4px;
      }
      .circuit .w {
        text-align: right;
        font-variant-numeric: tabular-nums;
        color: var(--aa-fg);
        font-weight: 600;
      }
      .circuit .track {
        height: 8px;
        border-radius: 4px;
        background: var(--aa-surface-strong);
        overflow: hidden;
      }
      .circuit .track i {
        display: block;
        height: 100%;
        border-radius: 4px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--aa-accent) 60%, transparent), var(--aa-accent));
        transition: width 0.8s ease;
      }
      .legs {
        display: flex;
        gap: 6px;
        align-items: center;
        margin-top: 6px;
      }
      .legs .l {
        height: 5px;
        border-radius: 3px;
        background: var(--aa-accent);
        opacity: 0.85;
        transition: flex-grow 0.8s ease;
      }
      .legs .l2 {
        opacity: 0.45;
      }
    `,
  ];

  /** What the card stands for: National Grid's meter, or the reading where that's all there is. */
  protected get primaryRole(): Role {
    return this.eid('reading') && !this.eid('usage_bill') ? 'reading' : 'usage_bill';
  }
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Electric Meter');
  protected readonly roleSpecs: RoleSpecs<Role> = {
    usage_bill: { domains: ['sensor'], keys: ['energy_usage'], platforms: NG },
    cost_bill: { domains: ['sensor'], keys: ['energy_cost'], platforms: NG },
    rate: { domains: ['sensor'], keys: ['cost_per_unit'], platforms: NG },
    avg_daily: { domains: ['sensor'], keys: ['last_bill_avg_daily_usage'], platforms: NG },
    smart: { domains: ['binary_sensor'], keys: ['has_smart_meter'], platforms: NG },
    bill_amount: { domains: ['sensor'], keys: ['current_bill_amount'], platforms: NG },
    next_read: { domains: ['sensor'], keys: ['next_reading_date'], platforms: NG },
    // Only set through `entities:` overrides; LDATA is discovered separately.
    power: { domains: ['sensor'], filter: NEVER },
    daily: { domains: ['sensor'], filter: NEVER },
    // Found in afterResolve: a radio's sensor isn't known by its name.
    reading: { domains: ['sensor'], filter: NEVER },
    // Cost so far today; found in afterResolve when the Energy dashboard prices the daily sensor.
    cost_today: { domains: ['sensor'], filter: NEVER },
  };

  private panel?: LdataPanel;
  private usage?: { days: Array<{ day: Date; value: number }>; register?: number; source: string };
  /** A meter without interval data: its bills, from the billed statistics National Grid imports instead. */
  private bills?: Bill[];
  private statsAt = 0;
  private statsKey = '';
  /** The meter's own reading, where there is one: a radio's, or any lifetime kWh sensor set as `entities.reading`. */
  private readonly meter = new LiveMeter(() => this.requestUpdate(), {
    per: (unit) => KWH[String(unit ?? '').trim()] ?? 1,
    large: LARGE_STEP_KWH,
    longest: 60 * 60_000,
    always: true,
  });
  private wh = 0;
  private pulseAt = 0;

  static getConfigElement() {
    return document.createElement('revelo-meter-card-editor');
  }

  static getStubConfig(hass: HomeAssistant) {
    if (hass?.entities) {
      if (findNgMeters(hass, 'electric').length || findLdataPanels(hass).length || findReading(hass, 'energy')) return {};
    }
    return { demo: true };
  }

  getCardSize(): number {
    return 9;
  }

  protected demoFixture() {
    return energyFixture('electric');
  }

  protected hasPower(): boolean {
    return false;
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    const reading = findReading(h, 'energy');
    return findNgMeters(h, 'electric')[0] ?? (reading ? h.entities[reading].device_id : undefined);
  }

  /** National Grid's meter: the card's device, or the home's where a radio's meter was picked for the card. */
  private ngMeter(h: HomeAssistant): string | undefined {
    if (!this.deviceId || ngMeterKey(h, this.deviceId)) return this.deviceId;
    return findReading(h, 'energy', this.deviceId) ? findNgMeters(h, 'electric')[0] : undefined;
  }

  protected extraCandidates(h: HomeAssistant): Candidate[] {
    const ng = this.ngMeter(h);
    const acct = ng ? ngAccountDevice(h, ng) : undefined;
    return [ng !== this.deviceId ? ng : undefined, acct].flatMap((id) => (id ? deviceCandidates(h, id) : []));
  }

  protected cardTitle(): string {
    // National Grid's meter keeps its name; one that only a radio knows goes by the name it has there.
    const radio = this.h && !(this.deviceId && ngMeterKey(this.h, this.deviceId)) ? meterName(this.h, this.eid('reading')) : undefined;
    return this._config?.name || radio || super.cardTitle();
  }

  protected afterResolve(h: HomeAssistant): void {
    const panelId = this._config?.panel ?? findLdataPanels(h)[0];
    this.panel = panelId ? describeLdataPanel(h, panelId) : undefined;
    // `entity:` may name the reading as well as a bill.
    if (isReading(h, this.roles.usage_bill, 'energy')) {
      this.roles.reading ??= this.roles.usage_bill;
      delete this.roles.usage_bill;
    }
    this.roles.reading ??= findReading(h, 'energy', this.deviceId);
    // Given a price, the Energy dashboard keeps a cost sensor beside the daily kWh sensor (`<sensor>_cost`), and it
    // resets with it each day, so it is today's actual cost.
    if (!this.roles.cost_today) {
      const daily = this.eid('daily') ?? this.panel?.daily;
      if (daily && h.states[`${daily}_cost`]) this.roles.cost_today = `${daily}_cost`;
    }
  }

  protected isFound(): boolean {
    return !!(this.eid('usage_bill') || this.powerId() || this.eid('reading'));
  }

  protected extraWatched(): string[] {
    const p = this.panel;
    if (!p) return this.meter.watched;
    const ids: Array<string | undefined> = [p.power, p.daily, p.volts1, p.volts2, p.freq, p.watts1, p.watts2, p.gridConsumption];
    for (const b of p.breakers) ids.push(b.power);
    ids.push(...this.meter.watched);
    return ids.filter((x): x is string => !!x);
  }

  // ---- values ---------------------------------------------------------------------

  private powerId(): string | undefined {
    return this.eid('power') ?? this.panel?.power;
  }

  private watts(id?: string): number | undefined {
    if (!id) return undefined;
    const e = this.h?.states[id];
    if (!e) return undefined;
    const n = parseFloat(e.state);
    if (!Number.isFinite(n)) return undefined;
    return e.attributes.unit_of_measurement === 'kW' ? n * 1000 : n;
  }

  private val(id?: string): number | undefined {
    if (!id) return undefined;
    const n = parseFloat(this.h?.states[id]?.state ?? '');
    return Number.isFinite(n) ? n : undefined;
  }

  /** The power now in watts: as measured (a panel, a power sensor), else worked out from the meter's readings. */
  private livePower(): number | undefined {
    const w = this.watts(this.powerId());
    if (w !== undefined) return w;
    const r = this.meter.rate();
    return r && r.perHour * 1000;
  }

  /** What the power now is averaged over (ms), if it's worked out from the meter's readings. */
  private averagedOver(): number | undefined {
    return this.watts(this.powerId()) === undefined ? this.meter.rate()?.span : undefined;
  }

  /** Today's use, from the meter's own reading before anything else (unless a sensor was picked for it). */
  private today(): { kwh: number; meter: boolean } | undefined {
    const picked = this.val(this.eid('daily'));
    if (picked !== undefined) return { kwh: picked, meter: false };
    const m = this.meter.sensor ? this.meter.days(1)[0] : undefined;
    if (m?.value !== undefined && m.whole) return { kwh: m.value, meter: true };
    const other = this.val(this.panel?.daily) ?? this.usage?.days.at(-1)?.value;
    if (other !== undefined && (other > 0 || m?.value === undefined)) return { kwh: other, meter: false };
    return m?.value !== undefined ? { kwh: m.value, meter: true } : undefined;
  }

  /** Today's cost: a cost sensor when there is one, otherwise an estimate at its price or the average rate. */
  private todayCost(): string | undefined {
    const today = this.today();
    const cost = this.num('cost_today');
    if (!today) return undefined;
    if (cost !== undefined && (!today.meter || this._config?.entities?.cost_today)) return this.money(cost);
    // The panel's own cost is for the panel's kWh: take its price for the meter's.
    const daily = this.val(this.panel?.daily);
    const price = cost !== undefined && daily ? cost / daily : this.rate();
    return price !== undefined ? `≈ ${this.money(today.kwh * price)}` : undefined;
  }

  private volts(): number | undefined {
    const a = this.val(this.panel?.volts1);
    const b = this.val(this.panel?.volts2);
    if (a !== undefined && b !== undefined) return a + b;
    return a;
  }

  /** National Grid's or the panel's daily kWh, with today's live panel value folded in: what a reading of yours is counted on from. */
  private liveDays(): Array<{ day: Date; value: number }> {
    const days = [...(this.usage?.days ?? [])];
    const live = this.val(this.eid('daily') ?? this.panel?.daily);
    const i = days.findIndex((d) => d.day.toDateString() === new Date().toDateString());
    if (live !== undefined && i >= 0 && this.usage?.source === 'panel') days[i] = { ...days[i], value: live };
    return days;
  }

  /** The chart's days: what the meter counted, and for days it didn't (whole), National Grid's or the panel's. */
  private chartDays(n: number): UseDay[] {
    const today = this.today();
    const now = new Date().toDateString();
    const metered = this.meter.sensor ? this.meter.days(Math.max(n, 2)) : [];
    const days: UseDay[] = (this.usage?.days ?? []).slice(-n).map((d) => ({ ...d, meter: false }));
    if (!days.length) {
      // Nobody else's: the meter's, from the first it knows.
      const from = metered.findIndex((d) => d.value !== undefined);
      if (from >= 0) days.push(...metered.slice(from).map((d) => ({ day: d.day, value: 0, meter: true })));
    }
    return days.map((d) => {
      const k = d.day.toDateString();
      if (k === now) return today ? { ...d, value: today.kwh, meter: today.meter } : d;
      const m = metered.find((x) => x.day.toDateString() === k);
      if (m?.value === undefined || (m.partial && d.value > 0)) return d;
      return { ...d, value: m.value, meter: true, partial: m.partial };
    });
  }

  private register(): number | undefined {
    const off = this._config?.reading_offset ?? 0;
    // The meter itself: nothing to line up. While it isn't available, its last known reading.
    if (this.meter.sensor) {
      const r = this.meter.total();
      return r === undefined ? undefined : r + off;
    }
    const reading = this._config?.meter_reading;
    const date = this._config?.meter_reading_date;
    const days = this.liveDays();
    const ct = this.val(this.panel?.gridConsumption);
    if (ct !== undefined) return calibratedRegister(ct, days, reading, date, off);
    // National Grid statistics (or, with a calibration reading, any daily series).
    return calibratedRegister(this.usage?.register, days, reading, date, off);
  }

  private rate(): number | undefined {
    return this.num('rate');
  }

  private money(n: number | undefined, digits = 2): string {
    if (n === undefined) return '—';
    const cur = this.h?.config.currency ?? 'USD';
    try {
      return new Intl.NumberFormat(this.h?.locale?.language, { style: 'currency', currency: cur, maximumFractionDigits: digits }).format(n);
    } catch {
      return `$${n.toFixed(digits)}`;
    }
  }

  // ---- statistics -------------------------------------------------------------------

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    this.meter.follow(this.h, this.eid('reading'), this._config?.history_days ?? 14);
    void this.maybeFetchStats();
  }

  private async maybeFetchStats(): Promise<void> {
    const h = this.h;
    if (!h) return;
    const readDay = parseDay(this._config?.meter_reading_date);
    const days = Math.min(400, Math.max(this._config?.history_days ?? 14, readDay ? daysSince(readDay) + 2 : 0, 2));
    const ng = this.ngMeter(h);
    const key = ng ? ngMeterKey(h, ng) : undefined;
    const ids = key ? [ngStatId(key, 'electric_hourly_usage'), ngStatId(key, 'electric_interval_usage')] : [];
    const billedId = key ? ngStatId(key, 'electric_billed_usage') : undefined;
    const dailyId = this.panel?.daily;
    const sig = `${ids.join()}|${dailyId}|${days}`;
    if (sig === this.statsKey && Date.now() - this.statsAt < 10 * 60 * 1000) return;
    this.statsKey = sig;
    this.statsAt = Date.now();
    const tz = h.config.time_zone;
    try {
      if (ids.length) {
        // From a day early: Home Assistant's first day can start before the browser's midnight.
        const rows = await statistics(h, ids, startOfDay(days), 'day', ['change', 'sum']);
        if (sig !== this.statsKey) return; // a newer request (another device, unit or span) owns the card now
        const series = ids.map((id) => rows[id] ?? []);
        if (series.some((s) => s.length)) {
          const reg = (lastSum(series[0]) ?? 0) + (lastSum(series[1]) ?? 0);
          this.usage = { days: dailyTotals(series, days, tz), register: reg || undefined, source: 'National Grid' };
          this.bills = undefined;
          this.requestUpdate();
          return;
        }
      }
      // No interval data: a meter that isn't an AMI smart meter, which National Grid only reads for the bill. Its
      // bills come as daily statistics, each spread evenly over its days, so they are shown bill by bill.
      if (billedId) {
        const rows = await statistics(h, [billedId], startOfDay(399), 'day', ['change']);
        if (sig !== this.statsKey) return; // a newer request (another device, unit or span) owns the card now
        const bills = billsFromDaily(rows[billedId] ?? [], tz);
        this.bills = bills.length ? bills : undefined;
        this.requestUpdate();
      }
      if (dailyId) {
        const rows = await statistics(h, [dailyId], startOfDay(days), 'day', ['change']);
        if (sig !== this.statsKey) return; // a newer request (another device, unit or span) owns the card now
        this.usage = { days: dailyTotals([rows[dailyId] ?? []], days, tz), source: 'panel' };
        this.requestUpdate();
      }
    } catch (err) {
      console.debug('[animated-appliances] statistics unavailable', err);
    }
  }

  // ---- header / stats ------------------------------------------------------------------

  protected isOn(): boolean {
    return (this.livePower() ?? 0) > 0;
  }

  /** A meter National Grid only reads for the bill (its Smart Meter sensor is off, or only bills came back). */
  private standardMeter(): boolean {
    return this.st('smart') === 'off' || (!!this.bills && this.usage?.source !== 'National Grid');
  }

  protected statusText(): string {
    const p = this.livePower();
    const today = this.today()?.kwh;
    const parts: string[] = [];
    if (p !== undefined) {
      const kw = `${this.averagedOver() !== undefined ? '≈ ' : ''}${this.fmt(Math.abs(p) / 1000, 2)}`;
      parts.push(p < 0 ? t('Exporting {kw} kW', { kw }) : t('Using {kw} kW now', { kw }));
    }
    if (today !== undefined) parts.push(t('{kwh} kWh today', { kwh: this.fmt(today, 1) }));
    if (!parts.length) {
      if (this.meter.sensor) return t('Waiting for the next reading');
      if (this.standardMeter()) return nextReadText(this.st('next_read'));
      if (!this.usage) return t('Waiting for data');
      return this.usage.source === 'panel' ? t('Usage via panel') : t('Usage via {source}', { source: this.usage.source });
    }
    return parts.join(' · ');
  }

  protected stats(): StatItem[] {
    const items: StatItem[] = [];
    const today = this.today();
    const rate = this.rate();
    if (today) {
      items.push({
        key: 'today',
        icon: mdiLightningBolt,
        label: t('Today'),
        value: this.fmt(today.kwh, 1),
        unit: 'kWh',
        sub: this.todayCost(),
        entity: today.meter ? this.eid('reading') : (this.eid('daily') ?? this.panel?.daily),
      });
    } else if (this.standardMeter()) {
      // Nothing measures today: the average day of the last bill instead.
      const avg = this.num('avg_daily') ?? (this.bills?.at(-1) ? this.bills.at(-1)!.value / this.bills.at(-1)!.days : undefined);
      if (avg !== undefined && avg > 0) {
        items.push({
          key: 'avg',
          icon: mdiLightningBolt,
          label: t('Average day'),
          value: this.fmt(avg, 1),
          unit: 'kWh',
          sub: rate !== undefined ? t('≈ {cost} · last bill', { cost: this.money(avg * rate) }) : t('Last bill'),
          entity: this.eid('avg_daily'),
        });
      }
    }
    const bill = this.ent('bill_amount');
    if (bill) {
      const due = bill.attributes.due_date ? new Date(`${bill.attributes.due_date}T12:00:00`) : undefined;
      items.push({
        key: 'bill',
        icon: mdiCash,
        label: t('Current bill'),
        value: this.money(this.num('bill_amount'), 0),
        sub: due
          ? bill.attributes.status === 'PAID'
            ? t('Paid {date}', { date: due.toLocaleDateString(locale(), { month: 'short', day: 'numeric' }) })
            : t('Due {date}', { date: due.toLocaleDateString(locale(), { month: 'short', day: 'numeric' }) })
          : undefined,
        entity: bill.entity_id,
      });
    }
    if (this.ent('usage_bill')) {
      items.push({
        key: 'last',
        icon: mdiCalendarMonth,
        label: t('Last bill'),
        value: this.fmt(this.num('usage_bill')),
        unit: 'kWh',
        sub: this.ent('cost_bill') ? this.money(this.num('cost_bill')) : undefined,
        entity: this.eid('usage_bill'),
      });
    }
    if (rate !== undefined) {
      items.push({ key: 'rate', icon: mdiFlash, label: t('Rate'), value: `${this.fmt(rate * 100, 1)}¢`, unit: '/kWh', whole: true, entity: this.eid('rate') });
    }
    const v = this.volts();
    const before = this.meter.sensor && !this.ent('usage_bill') && v === undefined ? this.meter.days(2)[0] : undefined;
    if (before?.value !== undefined && before.whole) {
      items.push({ key: 'yesterday', icon: mdiCalendarMonth, label: t('Yesterday'), value: this.fmt(before.value, 1), unit: 'kWh', entity: this.eid('reading') });
    }
    if (v !== undefined && items.length < 4) {
      items.push({ key: 'v', icon: mdiSineWave, label: t('Service'), value: this.fmt(v, 0), unit: 'V', sub: this.panel?.freq ? `${this.fmt(this.val(this.panel.freq), 2)} Hz` : undefined });
    }
    // The meter's own reading is worth a tile, as is the ID that tells it from the neighbours'.
    const total = this.meter.sensor ? this.register() : undefined;
    const at = this.meter.heard();
    const heard = at && t('heard {when}', { when: agoText(at) });
    const radio = this.meter.radio();
    if (total !== undefined) {
      items.push({ key: 'register', icon: mdiGauge, label: t('Register'), value: this.fmt(Math.floor(total)), unit: 'kWh', whole: true, sub: radio ? undefined : heard, entity: this.eid('reading') });
    }
    if (radio) items.push({ key: 'id', icon: mdiIdentifier, label: t('Meter ID'), value: radio.id, whole: true, sub: heard, entity: radio.entity });
    return items;
  }

  protected alerts(): AlertItem[] {
    const text = this.meter.trouble();
    return text ? [{ icon: mdiWifiOff, tone: 'warn', text }] : [];
  }

  // ---- stage --------------------------------------------------------------------------

  private lcdScreens(): Array<{ id: string; main: string; unit: string }> {
    const out: Array<{ id: string; main: string; unit: string }> = [];
    const reg = this.register();
    if (reg !== undefined) out.push({ id: '01', main: fitDigits(Math.floor(reg), 0), unit: 'kWh' });
    const p = this.livePower();
    if (p !== undefined) out.push({ id: '02', main: fitDigits(Math.abs(p) / 1000, 3), unit: 'kW' });
    const v = this.volts();
    if (v !== undefined) out.push({ id: '03', main: fitDigits(v, 1), unit: 'V' });
    const f = this.val(this.panel?.freq);
    if (f !== undefined) out.push({ id: '04', main: fitDigits(f, 2), unit: 'Hz' });
    if (!out.length) out.push({ id: '88', main: '888888', unit: '' });
    return out;
  }

  private view(): ReveloView {
    const screens = this.lcdScreens();
    const scr = screens[Math.floor(Date.now() / 5000) % screens.length];
    // The number printed on the meter, which National Grid knows; else the one its radio sends, often the same.
    const ng = this.h && this.ngMeter(this.h);
    const serial = ng ? this.h?.devices?.[ng]?.serial_number : undefined;
    const number = serial?.replace(/\D/g, '').slice(-8) || this.meter.radio()?.id || '';
    return {
      lcdMain: scr.main,
      lcdId: scr.id,
      lcdUnit: scr.unit,
      reverse: (this.livePower() ?? 0) < 0,
      meterNumber: number.padStart(8, '0'),
      formLine: 'CL200 FORM 2S 240V 3W 60Hz TA=30 Kh 1.0 Kt 1',
      dark: this.dark,
    };
  }

  protected renderStage() {
    return renderRevelo(this.view(), this.uid);
  }

  protected renderOverlay() {
    const p = this.livePower();
    const l1 = this.watts(this.panel?.watts1);
    const l2 = this.watts(this.panel?.watts2);
    const total = (l1 ?? 0) + (l2 ?? 0);
    if (p === undefined && this.meter.sensor) return this.renderToday();
    const min = Math.round((this.averagedOver() ?? 0) / 60_000);
    return html`<div class="hero right" style="top:24%;max-width:${min > 0 ? 31 : 34}%">
      <div class="big">${p !== undefined ? this.fmt(Math.abs(p) / 1000, 2) : '—'}<span class="u">kW</span></div>
      <div class="cap">${p !== undefined && p < 0 ? t('Exporting now') : t('Live demand')}</div>
      ${min > 0 ? html`<div class="cap2">${tn('average over {n} minute', 'average over {n} minutes', min)}</div>` : nothing}
      ${l1 !== undefined && l2 !== undefined && total > 0
        ? html`<div class="cap2">L1 ${this.fmt(l1 / 1000, 2)} · L2 ${this.fmt(l2 / 1000, 2)}</div>
            <div class="legs" style="width:120px" title=${t('Leg balance')}>
              <div class="l" style="flex-grow:${l1}"></div><div class="l l2" style="flex-grow:${l2}"></div>
            </div>`
        : nothing}
    </div>`;
  }

  /** The readout where the meter's readings can't tell the power now: what has been used today. */
  private renderToday() {
    const today = this.today();
    const step = this.meter.largeStep();
    if (!today) return html`<div class="hero right" style="top:24%;max-width:34%"><div class="big">—</div><div class="cap">${t('Waiting for data')}</div></div>`;
    return html`<div class="hero right" style="top:24%;max-width:31%">
      <div class="big">${this.fmt(today.kwh, 1)}<span class="u">kWh</span></div>
      <div class="cap">${t('Used today')}</div>
      ${step ? html`<div class="cap2">${t('counts in steps of {step}', { step: this.meter.text(step) })}</div>` : nothing}
    </div>`;
  }

  protected wantsAnimation(): boolean {
    return Math.abs(this.livePower() ?? 0) > 0.5;
  }

  protected onFrame(dt: number, now: number): void {
    const kh = this._config?.kh ?? 1.0;
    const p = Math.abs(this.livePower() ?? 0);
    this.wh += (p * dt) / 3600;
    while (this.wh >= kh) {
      this.wh -= kh;
      this.pulseAt = now;
    }
    const led = Math.max(0, 1 - (now - this.pulseAt) / 110);
    // The virtual disk advances one segment per sixth of a Kh.
    applyMeterFrame(this.renderRoot, this.wh / kh, led);
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    applyMeterFrame(this.renderRoot, this.wh / (this._config?.kh ?? 1), 0);
  }

  private lcdTimer?: ReturnType<typeof setInterval>;

  connectedCallback(): void {
    super.connectedCallback();
    this.meter.connect();
    // Keep the LCD scrolling through its display items like the real meter.
    this.lcdTimer ??= setInterval(() => this._visible && this.bump(), 5000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.meter.disconnect();
    clearInterval(this.lcdTimer);
    this.lcdTimer = undefined;
  }

  // ---- details ------------------------------------------------------------------------

  protected renderControls() {
    return html`${this.renderCircuits()}${this.renderHistory()}`;
  }

  private renderCircuits() {
    const n = this._config?.circuits ?? 6;
    const p = this.panel;
    if (!p || !n) return nothing;
    const rows = p.breakers
      .map((b) => ({ b, w: this.watts(b.power) ?? 0 }))
      .filter((r) => r.b.power)
      .sort((a, b) => Math.abs(b.w) - Math.abs(a.w))
      .slice(0, n);
    if (!rows.length) return nothing;
    const max = Math.max(...rows.map((r) => Math.abs(r.w)), 1);
    const v = this.volts();
    return html`<div>
      <div class="section-title">
        <span>${t('Circuits now')}</span>
        <span class="aside">${p.name}${v !== undefined ? ` · ${this.fmt(v, 0)} V` : ''}</span>
      </div>
      <div class="circuits">
        ${rows.map(
          ({ b, w }) => html`<div class="circuit" @click=${() => this.moreInfo(b.power)} title=${b.name}>
            <span class="n">${b.name}${b.position ? html`<small>#${b.position}${b.poles === 2 ? `/${b.position + 2}` : ''}</small>` : nothing}</span>
            <div class="track"><i style="width:${((Math.abs(w) / max) * 100).toFixed(1)}%"></i></div>
            <span class="w">${Math.abs(w) >= 1000 ? `${this.fmt(w / 1000, 2)} kW` : `${this.fmt(w)} W`}</span>
          </div>`,
        )}
      </div>
    </div>`;
  }

  private renderHistory() {
    const n = this._config?.history_days ?? 14;
    if (!n) return nothing;
    // A meter read only for the bill keeps its bills, under the days its own reading gives.
    const bills = this.bills ? billChart(this.bills, 'kWh') : nothing;
    const days = this.chartDays(n);
    if (!days.length || (this.meter.sensor && days.length < 2)) return this.usage?.days.length ? nothing : bills;
    const today = new Date().toDateString();
    const bars: Bar[] = days.map((d) => {
      const isToday = d.day.toDateString() === today;
      return {
        label: d.day.toLocaleDateString(locale(), { weekday: 'narrow' }),
        value: d.value,
        highlight: isToday,
        partial: isToday || d.partial,
        title: t('{date}: {value} kWh', { date: d.day.toLocaleDateString(locale(), { weekday: 'short', month: 'short', day: 'numeric' }), value: d.value.toFixed(1) }),
      };
    });
    return html`<div>
        <div class="section-title">
          <span>${tn('Last {n} day', 'Last {n} days', n)}</span><span class="aside">${this.sourceText(days)}</span>
        </div>
        ${barChart(bars, 'kWh')}
      </div>
      ${this.usage?.days.length ? nothing : bills}`;
  }

  /** Where the chart's days come from. */
  private sourceText(days: UseDay[]): string {
    const panel = this.usage?.source === 'panel';
    if (!days.some((d) => d.meter)) return panel ? t('kWh · panel') : `kWh · ${this.usage?.source}`;
    if (!days.some((d) => !d.meter && d.value > 0)) return t('kWh · your meter');
    return panel ? t('kWh · your meter and the panel') : t('kWh · your meter and National Grid');
  }
}
