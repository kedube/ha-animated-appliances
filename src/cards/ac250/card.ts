import { css, html, nothing } from 'lit';
import type { PropertyValues } from 'lit';
import { ApplianceCard, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import type { Candidate, RoleSpecs } from '../../shared/discovery';
import { deviceCandidates } from '../../shared/discovery';
import type { HassEntity, HomeAssistant } from '../../ha-types';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { barChart, billChart, chartStyles, type Bar } from '../../shared/chart';
import {
  billsFromDaily,
  calibratedRegister,
  dailyTotals,
  daysSince,
  lastSum,
  parseDay,
  rowDate,
  startOfDay,
  statistics,
  type Bill,
  type StatRow,
} from '../../shared/stats';
import { LiveMeter, agoText } from '../../shared/live-meter';
import { findReading, isReading, meterName } from '../../shared/radio-meter';
import { findNgMeters, nextReadText, ngAccountDevice, ngMeterKey, ngStatId } from '../../shared/utility';
import { mdiCalendarMonth, mdiCash, mdiFire, mdiGauge, mdiIdentifier, mdiWifiOff } from '../../shared/icons';
import { wheelsMove } from './counter';
import { applyIndex, applyTestDials, type GasIndex } from './faces';
import { GAS_VB, renderGasMeter, type GasModel, type GasView } from './render';
import { energyFixture } from '../revelo/fixture';
import { locale, msg, t, tn } from '../../i18n';

type Role =
  | 'usage_bill'
  | 'cost_bill'
  | 'rate'
  | 'avg_daily'
  | 'smart'
  | 'bill_amount'
  | 'next_read'
  | 'reading'
  | 'flow'
  | 'burner'
  | 'modulation'
  | 'dhw_charging'
  | 'gas_total_today'
  | 'gas_heating_today'
  | 'gas_dhw_today';

export interface GasConfig extends BaseConfig {
  /** Therms per CCF (BTU factor on your bill). Default 1.037. */
  therm_factor?: number;
  /** The meter drawn: 'r275' (default), a Sensus R-275 under a clear Itron cover, or 'ac250', a Honeywell / American Meter AC-250. */
  model?: GasModel;
  /** What the meter reads with: 'counter' (default), four number wheels and a printed 00, or 'dials', four pointer dials. */
  index?: GasIndex;
  /** What the meter's wheels or dials read (CCF) and when — the card lines itself up. */
  meter_reading?: number;
  meter_reading_date?: string | Date;
  /** Fine adjustment in CCF added to the register. */
  reading_offset?: number;
  /** Viessmann ViCare boiler device (auto-detected). */
  boiler?: string;
  /** Boiler input rating at full fire, BTU/h (rating plate). Default 120,000. */
  boiler_input?: number;
  /** Other entities that mean gas is burning (climate heating, binary sensors…). */
  burners?: string[];
  /** Estimated flow while one of `burners` runs, cubic feet per hour. */
  burner_cfh?: number;
  /** Show the Itron ERT module around the AC-250's index (National Grid AMR/AMI). */
  ert?: boolean;
  history_days?: number;
  /**
   * 'replay' (default): every minute the index replays today's gas, gliding from
   * this morning's reading up to now. 'live': it only creeps in real time.
   */
  dial_animation?: 'replay' | 'live';
}

/** How often the index replays today's gas (ms), and how long its digits or hands take to fade. */
const REPLAY_EVERY = 60_000;
const FADE_MS = 280;

interface Day {
  day: Date;
  value: number; // therms
  /**
   * meter: the meter's own reading, live; ng: its interval data from National Grid; bill: a bill spread evenly
   * over its days (an estimate); vicare: the boiler's own count.
   */
  source: 'meter' | 'ng' | 'bill' | 'vicare' | 'none';
  /** The meter's own reading only covers part of it: it was connected that day. */
  partial?: boolean;
}

/** Today's gas so far, and what measured it. */
interface Today {
  therms: number;
  /** As its source counts it: "182 ft³", "5.4 m³". */
  text: string;
  meter: boolean;
}

/** The flow in ft³/h, where it comes from, and what it's averaged over (ms) if it's worked out from the meter's readings. */
interface GasFlow {
  cfh: number;
  source: 'sensor' | 'meter' | 'boiler' | 'burner' | 'average' | 'none';
  modulation?: number;
  span?: number;
}

/** A meter that counts in bigger steps than this (ft³) says little about the flow now: a boiler takes some ten minutes for one. */
const LARGE_STEP_FT3 = 10;

const NG = ['national_grid_us'];
const VICARE = ['vicare'];
const NEVER = () => false;
const KWH_PER_THERM = 29.3071;
const FT3_PER_M3 = 35.3147;

export class Ac250GasMeterCard extends ApplianceCard<Role, GasConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    chartStyles,
    css`
      :host {
        --aa-accent: #3d8bfd;
      }
      /* The wheels and hands move on a layer of their own, so the shaded body under them isn't painted again each frame. */
      .stage > svg.moving,
      .stage > svg.glass {
        pointer-events: none;
        will-change: transform;
      }
      .flame {
        display: inline-block;
        width: 0.42em;
        height: 0.62em;
        margin-right: 8px;
        border-radius: 50% 50% 45% 45% / 60% 60% 40% 40%;
        background: radial-gradient(circle at 50% 72%, #fff 0 16%, #6cc3ff 30%, #2b6fff 62%, transparent 72%);
        animation: flick 0.16s ease-in-out infinite alternate;
        vertical-align: 0.06em;
      }
      @keyframes flick {
        from {
          transform: scale(0.9, 0.94);
        }
        to {
          transform: scale(1.06, 1.1);
        }
      }
      .chart .bar.est {
        fill: color-mix(in srgb, var(--aa-accent) 32%, transparent);
      }
      .replay-note {
        position: absolute;
        right: 4%;
        bottom: 7%;
        max-width: 36%;
        font-size: 0.72rem;
        letter-spacing: 0.02em;
        color: var(--aa-fg2);
        opacity: 0;
        transition: opacity 0.5s ease;
        pointer-events: none;
        text-align: right;
      }
      .replay-note.on {
        opacity: 1;
      }
    `,
  ];

  /** What the card stands for: National Grid's meter, or the reading where that's all there is. */
  protected get primaryRole(): Role {
    return this.eid('reading') && !this.eid('usage_bill') ? 'reading' : 'usage_bill';
  }
  protected get viewBox(): [number, number] {
    return GAS_VB[this.model()];
  }
  protected readonly defaultName = msg('Gas Meter');
  protected readonly roleSpecs: RoleSpecs<Role> = {
    usage_bill: { domains: ['sensor'], keys: ['energy_usage'], platforms: NG },
    cost_bill: { domains: ['sensor'], keys: ['energy_cost'], platforms: NG },
    rate: { domains: ['sensor'], keys: ['cost_per_unit'], platforms: NG },
    avg_daily: { domains: ['sensor'], keys: ['last_bill_avg_daily_usage'], platforms: NG },
    smart: { domains: ['binary_sensor'], keys: ['has_smart_meter'], platforms: NG },
    bill_amount: { domains: ['sensor'], keys: ['current_bill_amount'], platforms: NG },
    next_read: { domains: ['sensor'], keys: ['next_reading_date'], platforms: NG },
    // Found in afterResolve: a radio's sensor isn't known by its name.
    reading: { domains: ['sensor'], filter: NEVER },
    flow: { domains: ['sensor'], filter: NEVER },
    // Viessmann ViCare (core `vicare`)
    burner: { domains: ['binary_sensor'], keys: ['burner'], platforms: VICARE },
    modulation: { domains: ['sensor'], keys: ['burner_modulation'], platforms: VICARE },
    dhw_charging: { domains: ['binary_sensor'], keys: ['domestic_hot_water_charging'], platforms: VICARE },
    gas_total_today: { domains: ['sensor'], keys: ['gas_consumption_total_today'], platforms: VICARE },
    gas_heating_today: {
      domains: ['sensor'],
      keys: ['gas_summary_consumption_heating_currentday', 'gas_consumption_heating_today'],
      platforms: VICARE,
    },
    gas_dhw_today: {
      domains: ['sensor'],
      keys: ['hotwater_gas_summary_consumption_heating_currentday', 'hotwater_gas_consumption_today'],
      platforms: VICARE,
    },
  };

  /** The meter's own reading, where there is one: a radio's, or any gas total set as `entities.reading`. */
  private readonly meter = new LiveMeter(() => this.requestUpdate(), {
    per: (unit) => (this.toTherms(1, unit) / this.factor()) * 100,
    large: LARGE_STEP_FT3,
    longest: 15 * 60_000,
  });
  private days?: Day[];
  /** A meter without interval data: its bills, from the billed statistics National Grid imports instead. */
  private bills?: Bill[];
  private ngTherms?: number;
  private ngLastDay?: Date;
  private statsKey = '';
  private statsAt = 0;
  private halfDeg = 0;
  private twoDeg = 0;
  // The index: what it shows (ft³), the last data value and when it arrived,
  // and the current replay of the day's gas, if one is running.
  private shown?: number;
  private base?: number;
  private baseAt = 0;
  private replay?: { t0: number; from: number; dur: number; fade: boolean };
  private replayDue = false;
  private replayedOnce = false;
  /** What the last replay showed: today's gas, a past day's, or an average day's (CCF). Its note is worded at render time. */
  private replayOf?: { when: 'today' | 'average' | Date; ccf: number };
  private replayTimer?: ReturnType<typeof setInterval>;

  static getConfigElement() {
    return document.createElement('ac250-gas-meter-card-editor');
  }

  static getStubConfig(hass: HomeAssistant) {
    return hass?.entities && (findNgMeters(hass, 'gas').length || findBoilers(hass).length || findReading(hass, 'gas')) ? {} : { demo: true };
  }

  getCardSize(): number {
    return 8;
  }

  protected demoFixture() {
    return energyFixture('gas');
  }

  protected hasPower(): boolean {
    return false;
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    const reading = findReading(h, 'gas');
    return findNgMeters(h, 'gas')[0] ?? (reading ? h.entities[reading].device_id : undefined);
  }

  /** National Grid's meter: the card's device, or the home's where a radio's meter was picked for the card. */
  private ngMeter(h: HomeAssistant): string | undefined {
    if (!this.deviceId || ngMeterKey(h, this.deviceId)) return this.deviceId;
    return findReading(h, 'gas', this.deviceId) ? findNgMeters(h, 'gas')[0] : undefined;
  }

  protected extraCandidates(h: HomeAssistant): Candidate[] {
    const out: Candidate[] = [];
    const ng = this.ngMeter(h);
    if (ng && ng !== this.deviceId) out.push(...deviceCandidates(h, ng));
    const acct = ng ? ngAccountDevice(h, ng) : undefined;
    if (acct) out.push(...deviceCandidates(h, acct));
    const boiler = this._config?.boiler ?? findBoilers(h)[0];
    if (boiler && boiler !== this.deviceId) out.push(...deviceCandidates(h, boiler));
    return out;
  }

  protected afterResolve(h: HomeAssistant): void {
    // `entity:` may name the reading as well as a bill.
    if (isReading(h, this.roles.usage_bill, 'gas')) {
      this.roles.reading ??= this.roles.usage_bill;
      delete this.roles.usage_bill;
    }
    this.roles.reading ??= findReading(h, 'gas', this.deviceId);
  }

  protected cardTitle(): string {
    // National Grid's meter keeps its name; one that only a radio knows goes by the name it has there.
    const radio = this.h && !(this.deviceId && ngMeterKey(this.h, this.deviceId)) ? meterName(this.h, this.eid('reading')) : undefined;
    return this._config?.name || radio || super.cardTitle();
  }

  protected isFound(): boolean {
    return !!(this.eid('usage_bill') || this.eid('reading') || this.eid('burner') || this.todayEntities().length || this.days);
  }

  protected extraWatched(): string[] {
    return [...(this._config?.burners ?? []), ...this.meter.watched];
  }

  // ---- units ----------------------------------------------------------------------

  private factor(): number {
    return this._config?.therm_factor ?? 1.037;
  }

  /** Convert a gas quantity with its unit to therms. */
  private toTherms(value: number, unit?: string): number {
    const u = String(unit ?? '').toLowerCase();
    if (u.includes('kwh')) return value / KWH_PER_THERM;
    if (u.includes('m³') || u.includes('m3')) return ((value * FT3_PER_M3) / 100) * this.factor();
    if (u.includes('ccf')) return value * this.factor();
    if (u.includes('ft')) return (value / 100) * this.factor();
    return value; // therms
  }

  private todayEntities(): HassEntity[] {
    const total = this.ent('gas_total_today');
    if (total) return [total];
    return [this.ent('gas_heating_today'), this.ent('gas_dhw_today')].filter((e): e is HassEntity => !!e);
  }

  /** Gas burned today according to the boiler (therms), if ViCare provides it. */
  private boilerToday(): { therms: number; native: number; unit: string } | undefined {
    const ents = this.todayEntities().filter((e) => Number.isFinite(parseFloat(e.state)));
    if (!ents.length) return undefined;
    const unit = String(ents[0].attributes.unit_of_measurement ?? 'm³');
    const native = ents.reduce((s, e) => s + parseFloat(e.state), 0);
    return { therms: ents.reduce((s, e) => s + this.toTherms(parseFloat(e.state), e.attributes.unit_of_measurement), 0), native, unit };
  }

  /** Gas burned today: by the meter's own reading, else by the boiler. */
  private today(): Today | undefined {
    const m = this.meter.sensor ? this.meter.days(1)[0] : undefined;
    const metered = (): Today | undefined => {
      if (m?.value === undefined) return undefined;
      return { therms: (m.value / 100) * this.factor(), text: this.meter.text(m.value), meter: true };
    };
    if (m?.whole) return metered();
    const boiler = this.boilerToday();
    return boiler ? { therms: boiler.therms, text: `${this.fmt(boiler.native, 1)} ${/kwh/i.test(boiler.unit) ? 'kWh' : 'm³'}`, meter: false } : metered();
  }

  /** Register in cubic feet. */
  private cubicFeet(): number | undefined {
    const extra = this._config?.reading_offset ?? 0;
    // The meter itself: nothing to line up. While it isn't available, its last known reading.
    if (this.meter.sensor) {
      const cf = this.meter.total();
      return cf === undefined ? undefined : cf + extra * 100;
    }
    const days = this.liveDays();
    const ccfDays = days.map((d) => ({ day: d.day, value: d.value / this.factor() }));
    // Running total: National Grid's statistics sum plus any boiler-measured days it hasn't published yet.
    let now: number | undefined;
    if (this.ngTherms !== undefined) {
      const gap = days.filter((d) => this.ngLastDay && d.day > this.ngLastDay && d.source === 'vicare').reduce((s, d) => s + d.value, 0);
      now = (this.ngTherms + gap) / this.factor();
    }
    const ccf = calibratedRegister(now, ccfDays, this._config?.meter_reading, this._config?.meter_reading_date, extra);
    return ccf === undefined ? undefined : ccf * 100;
  }

  private burning(): HassEntity[] {
    const h = this.h;
    if (!h) return [];
    return (this._config?.burners ?? [])
      .map((id) => h.states[id])
      .filter((e): e is HassEntity => {
        if (!e) return false;
        const d = e.entity_id.split('.')[0];
        if (d === 'climate') return ['heating', 'preheating'].includes(String(e.attributes.hvac_action));
        if (d === 'water_heater') return /heat/.test(String(e.attributes.current_operation ?? e.state));
        return e.state === 'on' || e.state === 'heating';
      });
  }

  /** Live (or estimated) flow in ft³/h and where it came from. */
  private flow(): GasFlow {
    const f = this.ent('flow');
    if (f) {
      const n = parseFloat(f.state);
      if (Number.isFinite(n)) {
        const unit = String(f.attributes.unit_of_measurement ?? '').toLowerCase();
        return { cfh: unit.includes('m³') || unit.includes('m3') ? n * FT3_PER_M3 : n, source: 'sensor' };
      }
    }
    // What the meter's readings give counts all the gas used, but only once its counter has moved twice.
    const rate = this.meter.rate();
    const metered: GasFlow | undefined = rate && { cfh: Math.max(0, rate.perHour), source: 'meter', span: rate.span };
    if (this.ent('burner')) {
      const firing = this.isTrue('burner');
      const mod = this.num('modulation');
      // Natural gas ≈ therm factor × 1,000 BTU per ft³.
      const fullFire = (this._config?.boiler_input ?? 120000) / (this.factor() * 1000);
      if (metered && metered.cfh > 0) return firing ? { ...metered, source: 'boiler', modulation: mod } : metered;
      const cfh = firing ? fullFire * (mod !== undefined ? Math.max(mod, 8) / 100 : 0.6) : 0;
      return { cfh, source: 'boiler', modulation: firing ? mod : 0 };
    }
    if (metered && metered.cfh > 0) return metered;
    if (this._config?.burners?.length) {
      return { cfh: this.burning().length * (this._config.burner_cfh ?? 60), source: 'burner' };
    }
    if (metered || this.meter.sensor) return metered ?? { cfh: 0, source: 'none' };
    const typical = this.lastCompleteDay()?.value ?? this.averageDay();
    if (typical) return { cfh: ((typical / this.factor()) * 100) / 24, source: 'average' };
    return { cfh: 0, source: 'none' };
  }

  /** The last whole day that was measured (by the meter or the boiler; a bill's even spread doesn't count). */
  private lastCompleteDay(): Day | undefined {
    const today = new Date().toDateString();
    return this.liveDays()
      .filter((d) => (d.source === 'meter' || d.source === 'ng' || d.source === 'vicare') && !d.partial && d.day.toDateString() !== today)
      .at(-1);
  }

  /** A meter National Grid only reads for the bill (its Smart Meter sensor is off, or only bills came back). */
  private standardMeter(): boolean {
    return this.st('smart') === 'off' || (!!this.bills && !this.days?.some((d) => d.source === 'ng'));
  }

  /** Therms on an average day of the last bill, for meters with nothing measured day by day. */
  private averageDay(): number | undefined {
    const avg = this.num('avg_daily');
    if (avg !== undefined && avg > 0) return this.toTherms(avg, this.attr<string>('avg_daily', 'unit_of_measurement'));
    const b = this.bills?.at(-1);
    return b && b.days ? b.value / b.days : undefined;
  }

  private money(n: number | undefined): string {
    if (n === undefined) return '—';
    try {
      return new Intl.NumberFormat(this.h?.locale?.language, { style: 'currency', currency: this.h?.config.currency ?? 'USD' }).format(n);
    } catch {
      return `$${n.toFixed(2)}`;
    }
  }

  // ---- statistics -----------------------------------------------------------------------

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    this.meter.follow(this.h, this.eid('reading'), this._config?.history_days ?? 14);
    void this.maybeFetch();
  }

  private async maybeFetch(): Promise<void> {
    const h = this.h;
    if (!h) return;
    const ng = this.ngMeter(h);
    const key = ng ? ngMeterKey(h, ng) : undefined;
    const ngIds = key ? [ngStatId(key, 'gas_hourly_usage'), ngStatId(key, 'gas_billed_usage')] : [];
    const boilerIds = this.todayEntities().map((e) => e.entity_id);
    if (!ngIds.length && !boilerIds.length) return;
    const readDay = parseDay(this._config?.meter_reading_date);
    // A meter read only for the bill was last read up to a month or so ago: reach back past that reading so the
    // boiler's gas since then still counts towards the register.
    const span = Math.min(
      400,
      Math.max(this._config?.history_days ?? 14, readDay ? daysSince(readDay) + 2 : 0, 3, this.st('smart') === 'off' ? 70 : 0),
    );
    const sig = `${ngIds.join()}|${boilerIds.join()}|${span}`;
    if (sig === this.statsKey && Date.now() - this.statsAt < 15 * 60 * 1000) return;
    this.statsKey = sig;
    this.statsAt = Date.now();
    try {
      // From a day early: Home Assistant's first day can start before the browser's midnight.
      const rows = await statistics(h, [...ngIds, ...boilerIds], startOfDay(span), 'day', ['change', 'sum']);
      if (sig !== this.statsKey) return; // a newer request (another device, unit or span) owns the card now
      const tz = h.config.time_zone;
      // Interval data from an AMI meter, else the bills spread over their days (for the register only: they're estimates).
      const interval = ngIds.length ? rows[ngIds[0]] ?? [] : [];
      const rowsNg: StatRow[] = interval.length ? interval : ngIds.length ? rows[ngIds[1]] ?? [] : [];
      const ngSource = interval.length ? ('ng' as const) : ('bill' as const);
      if (!interval.length && ngIds.length) {
        const long = await statistics(h, [ngIds[1]], startOfDay(399), 'day', ['change']);
        if (sig !== this.statsKey) return; // a newer request (another device, unit or span) owns the card now
        const bills = billsFromDaily(long[ngIds[1]] ?? [], tz);
        this.bills = bills.length ? bills : undefined;
      } else this.bills = undefined;
      const ngDays = dailyTotals([rowsNg], span, tz);
      const ngHas = new Set(rowsNg.map((r) => rowDate(r.start, tz).toDateString()));
      const boilerDays = boilerIds.map((id) => {
        const unit = h.states[id]?.attributes.unit_of_measurement;
        return dailyTotals([rows[id] ?? []], span, tz).map((d) => ({ day: d.day, value: this.toTherms(d.value, unit) }));
      });
      const boilerHas = new Set(boilerIds.flatMap((id) => (rows[id] ?? []).map((r) => rowDate(r.start, tz).toDateString())));
      this.days = ngDays.map((d, i) => {
        const k = d.day.toDateString();
        if (ngHas.has(k)) return { day: d.day, value: d.value, source: ngSource };
        if (boilerHas.has(k)) return { day: d.day, value: boilerDays.reduce((s, b) => s + b[i].value, 0), source: 'vicare' as const };
        return { day: d.day, value: 0, source: 'none' as const };
      });
      this.ngTherms = lastSum(rowsNg);
      const lastNg = rowsNg.at(-1);
      this.ngLastDay = lastNg ? rowDate(lastNg.start, tz) : undefined;
      this.requestUpdate();
    } catch (err) {
      console.debug('[animated-appliances] gas statistics unavailable', err);
    }
  }

  /** Daily series: what the meter counted itself, else National Grid's and the boiler's, with today's gas up to now folded in. */
  private liveDays(): Day[] {
    const metered = this.meter.sensor ? this.meter.days(Math.max(this.days?.length ?? 0, this._config?.history_days ?? 14, 2)) : [];
    const today = this.today();
    const k = new Date().toDateString();
    const days = this.days ?? metered.map((d) => ({ day: d.day, value: 0, source: 'none' as const }));
    return days.map((d) => {
      const day = d.day.toDateString();
      if (day === k) return today && (today.meter || d.source !== 'ng') ? { ...d, value: today.therms, source: today.meter ? 'meter' : 'vicare' } : d;
      const m = metered.find((x) => x.day.toDateString() === day);
      if (m?.value === undefined || (m.partial && (d.source === 'ng' || d.source === 'vicare'))) return d;
      return { day: d.day, value: (m.value / 100) * this.factor(), source: 'meter', partial: m.partial };
    });
  }

  // ---- header / stats --------------------------------------------------------------------

  protected isOn(): boolean {
    const f = this.flow();
    return f.cfh > 0 && f.source !== 'average';
  }

  protected statusText(): string {
    const f = this.flow();
    if (f.source === 'boiler') {
      if (!f.cfh) return t('Boiler idle');
      const what = this.isTrue('dhw_charging') ? t('Heating water') : t('Heating');
      return `${what} · ${f.modulation !== undefined ? t('burner {pct}%', { pct: this.fmt(f.modulation) }) : t('burner on')}`;
    }
    if (f.source === 'meter' && !f.cfh) return t('No gas flowing');
    if (f.source === 'none' && this.meter.sensor) {
      const today = this.today();
      return today ? t('{value} thm today', { value: this.fmt(today.therms, 2) }) : t('Waiting for the next reading');
    }
    if (f.source === 'burner' || f.source === 'sensor' || f.source === 'meter') return f.cfh > 0 ? t('Gas flowing · ~{flow} ft³/h', { flow: this.fmt(f.cfh) }) : t('No burners running');
    const last = this.lastCompleteDay();
    if (last) return t('{value} thm on {day}', { value: this.fmt(last.value, 1), day: last.day.toLocaleDateString(locale(), { weekday: 'long' }) });
    if (this.standardMeter()) return nextReadText(this.st('next_read'));
    return this.ent('usage_bill') ? t('Billing data from National Grid') : t('Waiting for data');
  }

  protected stats(): StatItem[] {
    const items: StatItem[] = [];
    const rate = this.num('rate');
    const today = this.today();
    if (today) {
      items.push({
        key: 'today',
        icon: mdiFire,
        label: t('Today'),
        value: this.fmt(today.therms, 2),
        unit: 'thm',
        sub: `${today.text}${rate !== undefined ? ` · ≈ ${this.money(today.therms * rate)}` : ''}`,
        entity: today.meter ? this.eid('reading') : this.todayEntities()[0]?.entity_id,
      });
      const before = today.meter ? this.meter.days(2)[0] : undefined;
      if (before?.value !== undefined && before.whole) {
        items.push({ key: 'yesterday', icon: mdiCalendarMonth, label: t('Yesterday'), value: this.fmt((before.value / 100) * this.factor(), 2), unit: 'thm', sub: this.meter.text(before.value), entity: this.eid('reading') });
      }
    } else {
      const last = this.lastCompleteDay();
      const avg = last ? undefined : this.averageDay();
      if (last) {
        items.push({
          key: 'day',
          icon: mdiFire,
          label: last.day.toLocaleDateString(locale(), { weekday: 'short' }),
          value: this.fmt(last.value, 1),
          unit: 'thm',
          sub: rate !== undefined ? `≈ ${this.money(last.value * rate)}` : undefined,
        });
      } else if (avg !== undefined) {
        items.push({
          key: 'day',
          icon: mdiFire,
          label: t('Average day'),
          value: this.fmt(avg, 1),
          unit: 'thm',
          sub: rate !== undefined ? t('≈ {cost} · last bill', { cost: this.money(avg * rate) }) : t('Last bill'),
          entity: this.eid('avg_daily'),
        });
      }
    }
    if (this.ent('usage_bill')) {
      items.push({
        key: 'bill',
        icon: mdiCalendarMonth,
        label: t('Last bill'),
        value: this.fmt(this.num('usage_bill')),
        unit: 'thm',
        sub: this.ent('cost_bill') ? this.money(this.num('cost_bill')) : undefined,
        entity: this.eid('usage_bill'),
      });
    }
    if (rate !== undefined) items.push({ key: 'rate', icon: mdiCash, label: t('Rate'), value: this.money(rate), unit: '/thm', whole: true, entity: this.eid('rate') });
    const cf = this.cubicFeet();
    const live = !!this.meter.sensor;
    const at = this.meter.heard();
    const heard = at && t('heard {when}', { when: agoText(at) });
    const radio = this.meter.radio();
    if (cf !== undefined) {
      items.push({
        key: 'reg',
        icon: mdiGauge,
        label: t('Register'),
        value: String(Math.floor(cf / 100)).padStart(4, '0'),
        unit: 'CCF',
        whole: true,
        // A reading that comes from the meter needs no lining up.
        sub: live ? (radio ? this.finerReading(cf) : heard) : this._config?.meter_reading ? t('Calibrated to your meter') : t('Set your reading to match'),
        entity: live ? this.eid('reading') : undefined,
      });
    }
    if (radio) items.push({ key: 'id', icon: mdiIdentifier, label: t('Meter ID'), value: radio.id, whole: true, sub: heard, entity: radio.entity });
    return items;
  }

  /** The reading as the meter sends it, where that says more than whole CCF. */
  private finerReading(cf: number): string | undefined {
    return this.meter.step() < 100 ? this.meter.text(cf) : undefined;
  }

  protected alerts(): AlertItem[] {
    const text = this.meter.trouble();
    return text ? [{ icon: mdiWifiOff, tone: 'warn', text }] : [];
  }

  // ---- stage ---------------------------------------------------------------------------------

  private view(): GasView {
    // The number printed on the meter, which National Grid knows; else the one its radio sends, often the same.
    const ng = this.h && this.ngMeter(this.h);
    const serial = ng ? this.h?.devices?.[ng]?.serial_number : undefined;
    return {
      model: this.model(),
      cubicFeet: this.cubicFeet(),
      index: this.index(),
      ert: this._config?.ert ?? false,
      serial: serial?.replace(/\s/g, '').slice(-8) || this.meter.radio()?.id.padStart(8, '0') || '00000000',
      dark: this.dark,
    };
  }

  private model(): GasModel {
    return this._config?.model === 'ac250' ? 'ac250' : 'r275';
  }

  private index(): GasIndex {
    return this._config?.index === 'dials' ? 'dials' : 'counter';
  }

  protected renderStage() {
    return renderGasMeter(this.view(), this.uid);
  }

  protected renderOverlay() {
    const r = this.replay;
    return html`${this.renderHero()}
      <div class="replay-note ${r ? 'on' : ''}" aria-hidden="true">${this.replayOf ? this.replayText(this.replayOf) : nothing}</div>`;
  }

  /** "Counter replaying today’s 1.9 CCF", with "today’s 1.9 CCF" kept together so a narrow card wraps after "replaying". */
  private replayText(r: { when: 'today' | 'average' | Date; ccf: number }): string {
    const amount = this.fmt(r.ccf, 1);
    const what =
      r.when === 'today'
        ? t('today’s {amount} CCF', { amount })
        : r.when === 'average'
          ? t('an average day’s {amount} CCF', { amount })
          : t('{day}’s {amount} CCF', { day: r.when.toLocaleDateString(locale(), { weekday: 'long' }), amount });
    const kept = { what: what.replace(/ /g, '\u00a0') };
    return this.index() === 'counter' ? t('Counter replaying {what}', kept) : t('Dials replaying {what}', kept);
  }

  private renderHero() {
    const f = this.flow();
    const live = f.source !== 'average' && f.source !== 'none' && !(f.source === 'meter' && !f.cfh);
    const today = this.today();
    const min = Math.round((f.span ?? 0) / 60_000);
    const over = min > 0 ? html`<div class="cap2">${tn('average over {n} minute', 'average over {n} minutes', min)}</div>` : nothing;
    if (f.source === 'boiler') {
      return html`<div class="hero right" style="top:24%;max-width:36%">
        ${f.cfh > 0
          ? html`<div class="big"><span class="flame"></span>${f.modulation !== undefined ? html`${this.fmt(f.modulation)}<span class="u">%</span>` : t('On')}</div>
              <div class="cap">${this.isTrue('dhw_charging') ? t('Burner · hot water') : t('Burner firing')}</div>
              <div class="cap2">≈ ${this.fmt(f.cfh)} ft³/h</div>
              ${over}`
          : today
            ? html`<div class="big">${this.fmt(today.therms, 2)}<span class="u">thm</span></div>
                <div class="cap">${t('Today · burner idle')}</div>
                <div class="cap2">${today.meter ? today.text : t('{amount} {unit} measured by the boiler', { amount: today.text.split(' ')[0], unit: today.text.split(' ')[1] })}</div>`
            : // A boiler without ViCare's gas-consumption sensors: the meter's last full day, or an average day from the bill.
              this.restingReadout(t('burner idle'))}
      </div>`;
    }
    return html`<div class="hero right" style="top:26%;max-width:36%">
      ${live
        ? html`<div class="big">${f.cfh > 0 ? html`<span class="flame"></span>` : nothing}${this.fmt(f.cfh)}<span class="u">ft³/h</span></div>
            <div class="cap">${f.cfh > 0 ? t('Gas flowing') : t('Burners idle')}</div>
            ${over}
            ${this.burning().length ? html`<div class="cap2">${this.burning().map((e) => e.attributes.friendly_name ?? e.entity_id).join(', ')}</div>` : nothing}`
        : this.meter.sensor
          ? this.todayReadout(today)
          : this.restingReadout()}
    </div>`;
  }

  /** The readout of a meter read live while no gas flows, or none can be told: what has been used today. */
  private todayReadout(today: Today | undefined) {
    if (!today) return html`<div class="big">—</div><div class="cap">${t('Waiting for data')}</div>`;
    const step = this.meter.largeStep();
    return html`<div class="big">${this.fmt(today.therms, 2)}<span class="u">thm</span></div>
      <div class="cap">${t('Used today')}</div>
      <div class="cap2">${step ? t('counts in steps of {step}', { step: this.meter.text(step) }) : today.text}</div>`;
  }

  /** The readout with no live flow: the last full day measured, else an average day of the last bill. */
  private restingReadout(note?: string) {
    const last = this.lastCompleteDay();
    const avg = last ? undefined : this.averageDay();
    const therms = last?.value ?? avg;
    if (therms === undefined) return html`<div class="big">—</div><div class="cap">${note ? `${t('No data')} · ${note}` : t('Waiting for data')}</div>`;
    const when = last ? last.day.toLocaleDateString(locale(), { weekday: 'long' }) : t('Average day');
    const cfh = ((therms / this.factor()) * 100) / 24;
    return html`<div class="big">${this.fmt(therms, 1)}<span class="u">thm</span></div>
      <div class="cap">${note ? `${when} · ${note}` : when}</div>
      <div class="cap2">${last ? t('≈ {flow} ft³/h average', { flow: this.fmt(cfh) }) : t('Last bill · ≈ {flow} ft³/h average', { flow: this.fmt(cfh) })}</div>`;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.meter.connect();
    this.replayTimer = setInterval(() => {
      if (this._visible && this.animationsEnabled && this.dialMode() === 'replay' && !this.replay) {
        this.replayDue = true;
        this.bump();
      }
    }, REPLAY_EVERY);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.meter.disconnect();
    clearInterval(this.replayTimer);
  }

  private dialMode(): 'replay' | 'live' {
    return this._config?.dial_animation === 'live' ? 'live' : 'replay';
  }

  /** Gas to replay on the index (ft³): today's so far, else the last full day. */
  private replayAmount(): { cf: number; when: 'today' | 'average' | Date } | undefined {
    const today = new Date().toDateString();
    const sofar = this.today()?.therms ?? this.liveDays().find((d) => d.day.toDateString() === today)?.value;
    const toCf = (therms: number) => (therms / this.factor()) * 100;
    if (sofar !== undefined && toCf(sofar) >= 3) return { cf: toCf(sofar), when: 'today' };
    const last = this.lastCompleteDay();
    if (last && toCf(last.value) >= 3) return { cf: toCf(last.value), when: last.day };
    const avg = last ? undefined : this.averageDay();
    if (avg !== undefined && toCf(avg) >= 3) return { cf: toCf(avg), when: 'average' };
    return undefined;
  }

  /** The register right now: the last reported value plus gas burned since, at the live flow rate. */
  private target(now: number): number | undefined {
    const cf = this.cubicFeet();
    if (cf === undefined) return undefined;
    if (cf !== this.base) {
      this.base = cf;
      this.baseAt = now;
    }
    const f = this.flow();
    const live = f.source === 'boiler' || f.source === 'sensor' || f.source === 'burner' || f.source === 'meter';
    const since = live ? (f.cfh * Math.max(0, now - this.baseAt)) / 3_600_000 : 0;
    // A meter read live is less than a count past its reading, or it would have said so.
    return cf + (this.meter.sensor ? Math.min(since, this.meter.step()) : since);
  }

  /**
   * Move the index toward the register. Gas burned since the last report glides in; a
   * correction (new history, a changed calibration) jumps, carrying any replay with it so
   * the replay still shows only the day's gas. The index never runs backward otherwise.
   */
  private advance(now: number, dt: number): void {
    const t = this.target(now);
    if (t === undefined) return;
    if (this.shown === undefined) {
      this.shown = t;
      return;
    }
    const d = t - this.shown;
    if (Math.abs(d) > 50) {
      this.shown = t;
      if (this.replay) this.replay.from += d;
    } else if (d > 0) this.shown += d * (1 - Math.exp(-dt * 1.5));
  }

  private startReplay(now: number, fade: boolean): void {
    const amt = this.replayAmount();
    if (this.shown === undefined || !amt) return;
    if (this.index() === 'counter' && !wheelsMove(this.shown - amt.cf, this.shown)) return;
    // Slow enough to follow: the right-hand dial turns a few degrees a second, its wheel a digit or so.
    const dur = Math.min(9000, Math.max(4500, 3500 + (amt.cf / 1000) * 7000));
    this.replay = { t0: now, from: this.shown - amt.cf, dur, fade };
    this.replayOf = { when: amt.when, ccf: amt.cf / 100 };
    this.bump();
  }

  /** What the index shows this frame (replay-aware) and how opaque its digits or hands are. */
  private indexFrame(now: number): { cf: number; alpha: number } | undefined {
    const live = this.shown;
    if (live === undefined) return undefined;
    const r = this.replay;
    if (!r) return { cf: live, alpha: 1 };
    let e = now - r.t0;
    if (r.fade) {
      if (e < FADE_MS) return { cf: live, alpha: 1 - e / FADE_MS };
      e -= FADE_MS;
      if (e < FADE_MS) return { cf: r.from, alpha: e / FADE_MS };
      e -= FADE_MS;
    }
    if (e >= r.dur) {
      this.replay = undefined;
      this.bump();
      return { cf: live, alpha: 1 };
    }
    const k = 0.5 - 0.5 * Math.cos((Math.PI * e) / r.dur);
    return { cf: r.from + (live - r.from) * k, alpha: 1 };
  }

  protected wantsAnimation(): boolean {
    if (this.flow().cfh > 0 || this.replay || this.replayDue) return true;
    return this.shown !== undefined && this.base !== undefined && this.base - this.shown > 0.05;
  }

  protected onFrame(dt: number, now: number): void {
    // ½ ft³ per revolution on the fast test dial, 2 ft³ on the slow one.
    const cfs = this.flow().cfh / 3600;
    this.halfDeg = (this.halfDeg + (cfs / 0.5) * 360 * dt) % 360;
    this.twoDeg = (this.twoDeg + (cfs / 2) * 360 * dt) % 360;
    applyTestDials(this.renderRoot, this.index(), this.halfDeg, this.twoDeg);
    this.advance(now, dt);
    if (this.replayDue) {
      this.replayDue = false;
      this.startReplay(now, true);
    }
    const d = this.indexFrame(now);
    if (d) applyIndex(this.renderRoot, this.index(), d.cf, d.alpha);
  }

  protected updated(changed: PropertyValues): void {
    const now = performance.now();
    this.advance(now, 0);
    // First time the meter is on screen with data: replay the day's gas from this morning's reading.
    if (!this.replayedOnce && this.shown !== undefined && this._visible && this.animationsEnabled && this.dialMode() === 'replay') {
      this.replayedOnce = true;
      this.startReplay(now, false);
    }
    super.updated(changed);
    applyTestDials(this.renderRoot, this.index(), this.halfDeg, this.twoDeg);
    const d = this.animationsEnabled ? this.indexFrame(now) : undefined;
    if (d) applyIndex(this.renderRoot, this.index(), d.cf, d.alpha);
  }

  // ---- details -------------------------------------------------------------------------------------

  protected renderControls() {
    const n = this._config?.history_days ?? 14;
    if (!n) return nothing;
    // Without interval data the days are only a bill's even spread, so the bills themselves are shown, under the
    // days a meter read live has counted.
    const bills = this.bills && this.standardMeter() ? billChart(this.bills, 'thm') : undefined;
    let days = this.liveDays().slice(-n);
    if (bills && days.filter((d) => d.source === 'meter').length < 2) return bills;
    if (bills) days = days.map((d) => (d.source === 'bill' ? { ...d, value: 0, source: 'none' } : d));
    if (!days.some((d) => d.source !== 'none')) return nothing;
    // Before a meter without anyone else's days was connected there is nothing to show.
    if (!this.days) days = days.slice(days.findIndex((d) => d.source !== 'none'));
    const today = new Date().toDateString();
    const anyBoiler = days.some((d) => d.source === 'vicare');
    const anyNg = days.some((d) => d.source === 'ng');
    const anyMeter = days.some((d) => d.source === 'meter');
    const bars: Bar[] = days.map((d) => ({
      label: d.day.toLocaleDateString(locale(), { weekday: 'narrow' }),
      value: d.value,
      partial: (d.source !== 'ng' && d.source !== 'meter') || d.partial || (d.source === 'meter' && d.day.toDateString() === today),
      highlight: d.day.toDateString() === today,
      title: this.barTitle(d),
    }));
    const src = anyMeter
      ? anyNg
        ? t('therms · your meter and National Grid')
        : anyBoiler
          ? t('therms · your meter, lighter = boiler')
          : t('therms · your meter')
      : anyNg && anyBoiler ? t('therms · lighter = boiler') : anyNg ? t('therms · ~1 day behind') : t('therms · boiler');
    return html`<div>
      <div class="section-title"><span>${tn('Last {n} day', 'Last {n} days', n)}</span><span class="aside">${src}</span></div>
      ${barChart(bars, 'thm', 2)}
    </div>${bills ?? nothing}`;
  }

  /** A day's bar tooltip: its date and gas, and where the number came from. */
  private barTitle(d: Day): string {
    if (d.source === 'none') return t('{date}: not reported yet', { date: d.day.toLocaleDateString(locale(), { month: 'short', day: 'numeric' }) });
    const p = { date: d.day.toLocaleDateString(locale(), { weekday: 'short', month: 'short', day: 'numeric' }), value: this.fmt(d.value, 2) };
    if (d.source === 'vicare') return t('{date}: {value} thm (boiler)', p);
    return d.source === 'bill' ? t('{date}: {value} thm (the bill, spread over its days)', p) : t('{date}: {value} thm', p);
  }
}

/** Viessmann devices that expose a gas burner. */
function findBoilers(h: HomeAssistant): string[] {
  const ids = new Set<string>();
  for (const e of Object.values(h.entities ?? {})) {
    if (e.platform === 'vicare' && e.device_id && (e.translation_key === 'burner' || /gas_consumption/.test(e.translation_key ?? ''))) {
      ids.add(e.device_id);
    }
  }
  return [...ids];
}
