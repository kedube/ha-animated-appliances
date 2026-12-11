import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import type { HassEntity, HomeAssistant } from '../../ha-types';
import { isAvailable } from '../../ha-types';
import { ApplianceCard, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { clockText, factStyles, factsRow, type Fact } from '../../shared/printer';
import { icon } from '../../shared/controls';
import {
  mdiBottleTonic,
  mdiCheck,
  mdiDoorClosed,
  mdiDoorClosedLock,
  mdiDoorOpen,
  mdiHanger,
  mdiInformationOutline,
  mdiPlay,
  mdiStarDavid,
  mdiTimerOutline,
  mdiTimerSand,
  mdiTrayFull,
  mdiTshirtCrewOutline,
  mdiTumbleDryer,
  mdiTumbleDryerAlert,
  mdiWashingMachine,
  mdiWashingMachineAlert,
  mdiWifiOff,
} from '../../shared/icons';
import { displayView, type DisplayOptions } from './display';
import { DRYER_TYPE, LAUNDRY_ROLES, WASHER_TYPE, findLaundry, type Role } from './discovery';
import { resolveFinish, type Finish, type FinishId } from './finish';
import { dryerFixture, washerFixture } from './fixture';
import { glAvailable, onRestore } from './gl';
import { changes, recall, used, usedText, valueAt, type Change, type Recorded, type Resource, type Run, type Total } from './history';
import { KNOB_CYCLES, type Kind } from './model';
import { VB, laundryStageStyles, renderLaundry, renderReplica, type LaundryView } from './render';
import { LaundryStage } from './stage';
import { ageText, agoText, interpret, known, minutesText, seconds, sentenceCase, type LaundryState, type Readings } from './state';

export { DRYER_TYPE, LAUNDRY_ROLES, WASHER_TYPE, findLaundry, type Role };

export interface LaundryConfig extends BaseConfig {
  /** Minutes a finished load can sit before the card warns (30 if not set). */
  remind_after?: number;
  /** GE's finish (white, satin_nickel, sapphire_blue…); read from the model number when not set. */
  finish?: FinishId | 'auto';
}

type Menu = 'details';

/** How far back the card looks in the history for the last run (a load is rarely left longer). */
const HISTORY_MS = 72 * 3600e3;
/** How long Start waits for its second tap. */
const ARM_MS = 4000;
/** GE's running totals can take a few minutes to catch up after a run: what it used is read this long after it ended. */
const SETTLE_MS = 10 * 60e3;

/** What each step is called while it runs. */
const DOING: Record<string, string> = {
  fill: 'Filling',
  soak: 'Soaking',
  wash: 'Washing',
  rinse: 'Rinsing',
  drain: 'Draining',
  spin: 'Spinning',
  sense: 'Sensing the load',
  tumble: 'Drying',
  steam: 'Steaming',
  cool: 'Cooling down',
  care: 'Tumbling',
  vent: 'Venting',
  still: '',
};

export abstract class GeLaundryCard extends ApplianceCard<Role, LaundryConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    factStyles,
    css`${unsafeCSS(laundryStageStyles)}`,
    css`
      /* GE Appliances' blue; lighter on a dark theme */
      :host {
        --aa-accent: #2f74c0;
      }
      :host([dark]) {
        --aa-accent: #6aa6e8;
      }
      .hero .ttl {
        font-size: 0.86rem;
        font-weight: 500;
        line-height: 1.2;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 100%;
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
      .hero .cap,
      .hero .cap2 {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }
      .hero .cap2.warn {
        color: var(--aa-warn);
        opacity: 1;
        font-weight: 500;
      }
      /* what the cycle has used (kWh, litres: their case kept, unlike .cap's) */
      .hero .use {
        font-size: 0.74rem;
        color: var(--aa-fg2);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }
      .hero .prog {
        display: block;
        height: 4px;
        width: min(150px, 100%);
        margin-top: 6px;
        border-radius: 2px;
        background: var(--aa-surface-strong);
        overflow: hidden;
      }
      .hero .prog i {
        display: block;
        height: 100%;
        border-radius: 2px;
        background: var(--aa-accent);
      }
      .hero.left,
      .hero.right {
        max-width: 45%;
        width: 45%;
      }
      /* the display, larger: glass and lights as they are on the machine */
      .ge-replica {
        display: block;
        width: min(100%, 230px);
        margin-top: 10px;
        border-radius: 6px;
        box-shadow: 0 6px 16px -8px rgba(0, 0, 0, 0.55);
      }
      .hero.right .ge-replica {
        margin-left: auto;
      }
      .hero .rep {
        transition: opacity 0.4s ease;
      }
      .hero .rep.away {
        opacity: 0;
      }
      @container (max-width: 400px) {
        .ge-replica,
        .hero .use {
          display: none;
        }
        .hero.left,
        .hero.right {
          width: 40%;
          max-width: 40%;
        }
      }
      .startbar {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .go {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        border: none;
        border-radius: 12px;
        padding: 10px 16px;
        background: var(--aa-accent);
        color: #fff;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
      }
      .go:disabled {
        opacity: 0.45;
        cursor: default;
      }
      /* armed: the next tap starts it */
      .go.confirm {
        background: var(--aa-warn);
        color: #1d1d1f;
      }
      .go svg {
        width: 18px;
        height: 18px;
      }
      .startbar .what {
        font-size: 0.8rem;
        color: var(--aa-fg2);
        min-width: 0;
      }
      .hint {
        font-size: 0.78rem;
        line-height: 1.35;
        color: var(--aa-fg2);
      }
      .menu {
        display: grid;
        gap: 12px;
        padding: 12px;
        border-radius: 14px;
        border: 1px solid var(--aa-hairline);
      }
    `,
  ];

  protected abstract readonly kind: Kind;
  protected readonly primaryRole = 'machine' as const;
  protected readonly viewBox = VB;
  protected readonly roleSpecs = LAUNDRY_ROLES;

  private menu?: Menu;
  private stage?: LaundryStage;
  private unRestore?: () => void;
  private ro?: ResizeObserver;
  private clock?: ReturnType<typeof setInterval>;
  /** The cycle's length (s), for the progress bar: the longest time run plus time left seen in this run; and the run's start (ms), from the history. */
  private total?: number;
  private totalFor?: number;
  /** The recorder's history of the machine state, the cycle and the door (the door's undefined if it isn't recorded), and what it was asked for. */
  private hist?: { machine: Change[]; cycle: Change[]; door?: Change[] };
  private histKey?: string;
  /** The running totals when the run they're for began and, once it has ended and they've settled, after; and what was asked for. */
  private base?: { key: string; from: Record<string, number>; to?: Record<string, number> };
  private baseKey?: string;
  /** Start asks again: armed until then (ms), when a second tap starts the machine. */
  private armed = 0;
  private armTimer?: ReturnType<typeof setTimeout>;

  getCardSize(): number {
    return 7;
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    return findLaundry(h, this.kind)[0];
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.clock);
    this.clock = undefined;
    clearTimeout(this.armTimer);
    this.armed = 0;
    this.unRestore?.();
    this.unRestore = undefined;
    this.ro?.disconnect();
    this.ro = undefined;
    this.stage = undefined;
  }

  // ---- reading the entities ------------------------------------------------------------------------

  private device() {
    const h = this.h;
    return h && this.deviceId ? h.devices?.[this.deviceId] : undefined;
  }

  /** The finish: the card's option, else the one the model number names (GFW650SPNSN: Satin Nickel), else white. */
  private finish(): Finish {
    const d = this.device();
    return resolveFinish(this._config?.finish, d?.model, d?.model_id);
  }

  /** A known state (not unavailable, unknown or ---). */
  private val(role: Role): string | undefined {
    const s = this.has(role) ? this.st(role) : undefined;
    return known(s) ? s : undefined;
  }

  private flag(role: Role): boolean | undefined {
    return this.has(role) ? this.isTrue(role) : undefined;
  }

  private since(role: Role): number | undefined {
    const e = this.ent(role);
    const t = e ? Date.parse(e.last_changed) : NaN;
    return Number.isFinite(t) ? t : undefined;
  }

  private secs(role: Role): number | undefined {
    const e = this.ent(role);
    return isAvailable(e) ? seconds(e.state, e.attributes.unit_of_measurement as string | undefined) : undefined;
  }

  /** Wrinkle Care (the dryer's extended tumble) or Tumble Care (the washer's) selected. */
  private careOn(): boolean {
    if (this.kind === 'washer') return this.flag('tumblecare') === true;
    const on = (r: Role) => /^enable/i.test(this.val(r) ?? '');
    return on('wrinkle') || on('tumble');
  }

  // ---- the history ---------------------------------------------------------------------------------

  /**
   * Ask Home Assistant's history for the machine state, the cycle and the door over the last three days,
   * and again whenever the machine state or the door changes (their states now fill in what the recorder
   * hasn't written yet). Without the recorder the card goes by the states' last changes.
   */
  private askHistory(): void {
    const h = this.h;
    const m = this.ent('machine');
    if (!h || !m || typeof h.callWS !== 'function') return;
    const cycle = this.ent('cycle');
    const door = this.ent('door');
    const key = [m.entity_id, m.last_changed, cycle?.entity_id, door?.entity_id, door?.last_changed].join('|');
    if (key === this.histKey) return;
    this.histKey = key;
    const ids = [m, cycle, door].filter((e): e is HassEntity => !!e).map((e) => e.entity_id);
    h.callWS<Record<string, unknown>>({
      type: 'history/history_during_period',
      start_time: new Date(Date.now() - HISTORY_MS).toISOString(),
      entity_ids: ids,
      minimal_response: true,
      no_attributes: true,
    }).then(
      (res) => {
        if (key !== this.histKey) return;
        const rows = (e?: HassEntity) => {
          const r = e ? changes(res?.[e.entity_id]) : [];
          return r.length ? r : undefined;
        };
        const machine = rows(m);
        this.hist = machine ? { machine, cycle: rows(cycle) ?? [], door: rows(door) } : undefined;
        this.requestUpdate();
      },
      () => {
        if (key !== this.histKey) return;
        this.hist = undefined;
        this.requestUpdate();
      },
    );
  }

  /** What the history says (undefined without it), each entity's state now added at its end. */
  private recorded(now = Date.now()): Recorded | undefined {
    return this.hist ? recall(this.hist, { machine: this.ent('machine'), cycle: this.ent('cycle'), door: this.ent('door') }, now) : undefined;
  }

  /** The running totals a run's use is reckoned from: the energy (in Wh first), the hot and cold water, the gas. */
  private totals(): Array<{ id: string; kind: Resource }> {
    const out: Array<{ id: string; kind: Resource }> = [];
    const add = (id: string | undefined, kind: Resource) => {
      if (id) out.push({ id, kind });
    };
    add(this.eid('energy_wh') ?? this.eid('energy'), 'energy');
    add(this.eid('hot_water'), 'water');
    add(this.eid('cold_water'), 'water');
    add(this.eid('gas'), 'gas');
    return out;
  }

  /**
   * The run whose use the card shows: the one under way, else the last (a waiting load's). Its key names
   * it to the second (the recorder's times are finer than a state's); settled once it ended SETTLE_MS ago.
   */
  private usageRun(now = Date.now()): { run: Run; key: string; settled: boolean } | undefined {
    const rec = this.recorded(now);
    const run = rec?.run ?? rec?.last;
    const ts = this.totals();
    if (!run || !ts.length) return undefined;
    return { run, key: `${Math.floor(run.start / 1000)}|${ts.map((x) => x.id).join(',')}`, settled: run.end !== undefined && now >= run.end + SETTLE_MS };
  }

  /** Ask the history for the running totals when the run began: once as it runs, once more after it ends (for what they settled at). */
  private askUsage(now = Date.now()): void {
    const h = this.h;
    const u = this.usageRun(now);
    if (!h || !u || typeof h.callWS !== 'function') return;
    const { run, key, settled } = u;
    const asked = `${key}|${settled}`;
    if (asked === this.baseKey) return;
    this.baseKey = asked;
    const ts = this.totals();
    const until = settled && run.end !== undefined ? run.end + SETTLE_MS : undefined;
    h.callWS<Record<string, unknown>>({
      type: 'history/history_during_period',
      start_time: new Date(run.start).toISOString(),
      ...(until !== undefined ? { end_time: new Date(until).toISOString() } : {}),
      entity_ids: ts.map((x) => x.id),
      minimal_response: true,
      no_attributes: true,
    }).then(
      (res) => {
        if (asked !== this.baseKey) return;
        const from: Record<string, number> = {};
        const to: Record<string, number> = {};
        for (const x of ts) {
          const rows = changes(res?.[x.id]);
          const a = valueAt(rows, run.start);
          if (a !== undefined) from[x.id] = a;
          const b = until !== undefined ? valueAt(rows, until) : undefined;
          if (b !== undefined) to[x.id] = b;
        }
        this.base = { key, from, to: until !== undefined ? to : undefined };
        this.requestUpdate();
      },
      () => undefined,
    );
  }

  /** What the run under way has used so far, or what the last one used: "0.45 kWh · 45 L". Undefined if it isn't known, or is nothing yet. */
  private usage(now = Date.now()): string | undefined {
    const u = this.usageRun(now);
    const b = this.base;
    if (!u || !b || b.key !== u.key) return undefined;
    const totals: Total[] = this.totals().map((x) => {
      const e = this.h?.states[x.id];
      const live = e && isAvailable(e) ? Number(e.state) : NaN;
      return { kind: x.kind, unit: e?.attributes.unit_of_measurement as string | undefined, now: b.to?.[x.id] ?? live, then: b.from[x.id] ?? NaN };
    });
    // a total that hasn't moved (GE updates some only now and then) is left out rather than shown as nothing
    const some: Partial<Record<Resource, number>> = {};
    for (const [k, v] of Object.entries(used(totals)) as Array<[Resource, number]>) if (v > 0) some[k] = v;
    return usedText(some, this.h?.config?.unit_system?.volume === 'gal', (n, d) => this.fmt(n, d));
  }

  protected readings(): Readings {
    const m = this.ent('machine');
    const rec = this.recorded();
    return {
      machine: m ? (isAvailable(m) ? m.state : 'unavailable') : undefined,
      cycle: this.val('cycle'),
      sub: this.val('sub'),
      remaining: this.secs('remaining'),
      delay: this.secs('delay'),
      end: this.flag('end'),
      door: this.flag('door'),
      locked: this.flag('lock'),
      remote: this.flag('remote'),
      care: this.careOn(),
      machineSince: this.since('machine'),
      subSince: this.since('sub'),
      endSince: this.since('end'),
      doorSince: this.since('door'),
      lastEnd: rec?.last?.end,
      lastCycle: rec?.lastCycle,
      openedSince: rec?.openings,
    };
  }

  protected laundry(now = Date.now()): LaundryState {
    return interpret(this.kind, this.readings(), now);
  }

  private options(): DisplayOptions {
    const tank = this.val('dispense_tank');
    const pick = (a: Role, b: Role) => this.val(a) ?? this.val(b);
    return {
      soil: this.val('soil'),
      washTemp: this.val('wash_temp'),
      spin: this.val('spin'),
      rinse: this.val('rinse'),
      timeSaver: this.flag('timesaver'),
      powerSteam: this.flag('powersteam'),
      preWash: this.flag('prewash'),
      tumbleCare: this.flag('tumblecare'),
      dispense: !!this.ent('loads_left') || !!this.ent('dispense_tank'),
      tankLow: tank?.toLowerCase() === 'low',
      loadsLeft: this.num('loads_left'),
      dryness: pick('dryness_new', 'dryness'),
      dryTemp: pick('dry_temp_new', 'dry_temp'),
      ecoDry: /^enable/i.test(this.val('ecodry') ?? ''),
      wrinkleCare: this.kind === 'dryer' ? this.careOn() : undefined,
      ventBlocked: this.flag('vent'),
      online: this.has('machine'),
    };
  }

  private view(s: LaundryState, now: number): LaundryView {
    const display = displayView(s, this.options(), now);
    const fin = this.finish();
    const name = `${this.kind === 'washer' ? 'GE front-load washer' : 'GE gas dryer'}${fin.id === 'white' ? '' : ` in ${fin.name}`}`;
    const what = this.headline(s);
    return {
      kind: this.kind,
      dark: this.dark,
      display,
      print: fin.print,
      knob: s.knob ?? 0,
      power: display.awake,
      start: s.phase === 'running' || s.phase === 'delay' ? 'on' : s.phase === 'paused' ? 'blink' : 'off',
      label: `${name}: ${what}${s.open ? ', door open' : ''}${s.loaded ? ', clothes inside' : ''}`,
    };
  }

  // ---- words ---------------------------------------------------------------------------------------

  private noun(): string {
    return this.kind === 'washer' ? 'washer' : 'dryer';
  }

  /** A cycle's done and its load is still in the drum or coming out: Finished, or off or on again after it (the history says). */
  private done(s: LaundryState): boolean {
    return s.phase === 'finished' || ((s.phase === 'off' || s.phase === 'standby') && s.finishedAt !== undefined);
  }

  /** "Washing", "Paused", "Done"… */
  private headline(s: LaundryState): string {
    if (this.done(s)) return 'Done';
    switch (s.phase) {
      case 'none':
        return 'Unavailable';
      case 'off':
        return 'Off';
      case 'standby':
        return 'Ready';
      case 'delay':
        return s.remote ? 'Remote start ready' : 'Delay start';
      case 'running':
        return DOING[s.activity] || (this.kind === 'washer' ? 'Washing' : 'Drying');
      case 'paused':
        return 'Paused';
      case 'finished':
        return 'Done';
      case 'service': {
        const m = (this.st('machine') ?? '').toLowerCase();
        return m === 'drain timeout' ? 'Drain timeout' : m === 'commissioning' ? 'Connecting' : m === 'bulk flush' ? 'Flushing the tank' : 'Busy';
      }
    }
  }

  private cycleName(s: LaundryState): string | undefined {
    if (!s.cycle) return undefined;
    const k = s.knob !== undefined ? KNOB_CYCLES[this.kind][s.knob] : undefined;
    // the knob's name where it is the cycle, else the integration's
    return k && k.match.includes(s.cycle.trim().toLowerCase()) && k.name.length > 3 ? sentenceCase(k.name.charAt(0) + k.name.slice(1).toLowerCase()) : sentenceCase(s.cycle);
  }

  private at(s: number): string | undefined {
    return clockText(this.h, new Date(Date.now() + s * 1000));
  }

  protected statusText(): string {
    if (!this.ent('machine')) return 'Not found';
    const s = this.laundry();
    const head = this.headline(s);
    if (this.arming() && this.hasPower()) return `Tap again to start ${this.cycleName(s)?.toLowerCase() ?? `the ${this.noun()}`}`;
    if (s.phase === 'running' && s.remaining !== undefined) return `${head} · ${minutesText(s.remaining)} left`;
    if (s.phase === 'paused' && s.remaining !== undefined) return `Paused · ${minutesText(s.remaining)} left`;
    if (s.phase === 'delay' && s.delay !== undefined && !s.remote) return `Delay start · in ${minutesText(s.delay)}`;
    if (s.unattended !== undefined) {
      const age = Date.now() - s.unattended;
      return age < 60e3 ? 'Done · just finished' : `Done · waiting ${ageText(age)}`;
    }
    return head;
  }

  // ---- header --------------------------------------------------------------------------------------

  protected isOn(): boolean {
    const p = this.laundry().phase;
    return p === 'running';
  }

  /** The header's button: Start, while the machine's armed for a remote start (the integration's Start Cycle button is there). */
  private canStart(): boolean {
    // a button's state is when it was last pressed: unknown until it has been
    const b = this.ent('start');
    return !!b && b.state !== 'unavailable' && this.flag('remote') === true;
  }

  protected hasPower(): boolean {
    return this.canStart() && this.laundry().phase !== 'running';
  }

  protected powerIcon(): string {
    return this.arming() ? mdiCheck : mdiPlay;
  }

  protected powerLabel(): string {
    return this.arming() ? `Tap again to start the ${this.noun()}` : `Start the ${this.noun()}`;
  }

  protected togglePower(): void {
    this.confirmStart();
  }

  /** Waiting for Start's second tap. */
  private arming(): boolean {
    return Date.now() < this.armed;
  }

  /** Start asks again: the first tap arms it for a few seconds, the second starts the machine. */
  private confirmStart(): void {
    clearTimeout(this.armTimer);
    if (this.arming()) {
      this.armed = 0;
      this.start();
      return;
    }
    this.armed = Date.now() + ARM_MS;
    this.armTimer = setTimeout(() => {
      this.armed = 0;
      this.requestUpdate();
    }, ARM_MS + 50);
    this.requestUpdate();
  }

  private start(): void {
    const id = this.eid('start');
    if (!id) return;
    this.setPending('start', true, 15000);
    void this.call('button', 'press', { entity_id: id });
  }

  private toggleSabbath(): void {
    const id = this.eid('sabbath');
    if (!id) return;
    const on = this.pending('sabbath', this.isTrue('sabbath'));
    this.setPending('sabbath', !on);
    void this.call('switch', on ? 'turn_off' : 'turn_on', { entity_id: id });
  }

  // ---- alerts and stats ----------------------------------------------------------------------------

  private remindAfter(): number {
    const m = Number(this._config?.remind_after);
    return (Number.isFinite(m) && m >= 0 ? m : 30) * 60000;
  }

  protected alerts(): AlertItem[] {
    if (!this.ent('machine')) return [];
    const noun = this.noun();
    if (!this.has('machine')) {
      return [{ icon: mdiWifiOff, text: `The ${noun} is offline: SmartHQ can’t reach it, or Home Assistant can’t reach SmartHQ.` }];
    }
    const s = this.laundry();
    const out: AlertItem[] = [];
    if (this.flag('vent')) {
      out.push({ icon: mdiTumbleDryerAlert, tone: 'error', text: 'Check Vent: the dryer found its exhaust vent blocked or restricted. Clean the lint filter and check the duct and the outside hood.' });
    }
    if ((this.st('machine') ?? '').toLowerCase() === 'drain timeout') {
      out.push({ icon: mdiWashingMachineAlert, tone: 'error', text: 'Drain timeout: the washer couldn’t pump the water out. Check the drain hose for kinks and clean the pump filter.' });
    }
    if (s.unattended !== undefined) {
      const age = Date.now() - s.unattended;
      const late = age >= this.remindAfter();
      const what = this.kind === 'washer' ? 'Wet laundry left in the washer for hours starts to smell.' : 'Wrinkles set in as the clothes cool.';
      out.push({
        icon: this.kind === 'washer' ? mdiWashingMachineAlert : mdiHanger,
        tone: late ? 'warn' : 'info',
        text: `Clothes waiting in the ${noun}: it finished ${agoText(age)}${s.finishedAt ? ` (${clockText(this.h, new Date(s.finishedAt), true)})` : ''} and the door hasn’t opened since. ${late ? what : ''}`.trim(),
      });
    }
    if (this.val('dispense_tank')?.toLowerCase() === 'low') {
      const n = this.num('loads_left');
      out.push({ icon: mdiBottleTonic, tone: 'warn', text: `The SmartDispense tank is low${n !== undefined ? ` (about ${Math.round(n)} loads left)` : ''}: refill it with HE detergent.` });
    }
    if (s.phase === 'delay' && s.remote && this.eid('start')) {
      out.push({ icon: mdiInformationOutline, tone: 'info', text: `Remote start is on: start the ${noun} here or in the SmartHQ app${this.kind === 'dryer' ? ' (it starts by itself after 24 hours)' : ''}.` });
    }
    if (this.isTrue('sabbath')) out.push({ icon: mdiStarDavid, tone: 'info', text: 'Sabbath mode is on: the display and the sounds stay off.' });
    return out;
  }

  protected stats(): StatItem[] {
    if (!this.ent('machine')) return [];
    const s = this.laundry();
    const out: StatItem[] = [];
    // time
    if (s.phase === 'running' || s.phase === 'paused') {
      out.push({ key: 'left', icon: mdiTimerOutline, label: 'Time left', value: s.remaining !== undefined ? minutesText(s.remaining) : '—', sub: s.remaining !== undefined && s.phase === 'running' ? `ends ${this.at(s.remaining) ?? ''}` : undefined, entity: this.eid('remaining') });
    } else if (s.phase === 'delay') {
      out.push({ key: 'left', icon: mdiTimerSand, label: s.remote ? 'Remote start' : 'Starts in', value: s.remote ? 'Ready' : s.delay !== undefined ? minutesText(s.delay) : '—', sub: !s.remote && s.delay !== undefined ? `at ${this.at(s.delay) ?? ''}` : undefined, entity: this.eid('delay') });
    } else if (this.done(s)) {
      out.push({ key: 'left', icon: mdiTimerOutline, label: 'Finished', value: s.finishedAt ? (clockText(this.h, new Date(s.finishedAt), true) ?? 'Done') : 'Done', sub: s.finishedAt ? agoText(Date.now() - s.finishedAt) : undefined, tone: s.unattended !== undefined && Date.now() - s.unattended >= this.remindAfter() ? 'warn' : undefined, entity: this.eid('end') });
    } else {
      out.push({ key: 'left', icon: mdiTimerOutline, label: 'Cycle time', value: s.phase !== 'off' && s.remaining ? minutesText(s.remaining) : '—', entity: this.eid('remaining') });
    }
    // cycle
    const cyc = this.cycleName(s);
    const sub = this.val('sub');
    out.push({ key: 'cycle', icon: this.kind === 'washer' ? mdiWashingMachine : mdiTumbleDryer, label: 'Cycle', value: cyc ?? '—', sub: sub && (s.phase === 'running' || s.phase === 'paused') ? sentenceCase(sub) : undefined, entity: this.eid('cycle') });
    // door
    if (this.ent('door')) {
      out.push({
        key: 'door',
        icon: s.locked ? mdiDoorClosedLock : s.open ? mdiDoorOpen : mdiDoorClosed,
        label: 'Door',
        value: !this.has('door') ? '—' : s.open ? 'Open' : s.locked ? 'Locked' : 'Closed',
        sub: s.unattended !== undefined ? 'clothes inside' : s.open && s.loaded && this.done(s) ? 'unloading' : undefined,
        tone: s.unattended !== undefined && Date.now() - s.unattended >= this.remindAfter() ? 'warn' : undefined,
        entity: this.eid('door'),
      });
    }
    // detergent, or the dryer's settings
    if (this.kind === 'washer') {
      const n = this.num('loads_left');
      const low = this.val('dispense_tank')?.toLowerCase() === 'low';
      if (n !== undefined || this.ent('tank')) {
        const pct = this.num('tank');
        out.push({ key: 'detergent', icon: mdiBottleTonic, label: 'Detergent', value: n !== undefined ? `${Math.round(n)} loads` : pct !== undefined ? `${Math.round(pct)} %` : '—', sub: low ? 'tank low' : pct !== undefined && n !== undefined ? `tank ${Math.round(pct)} %` : undefined, tone: low ? 'warn' : undefined, entity: this.eid('loads_left') ?? this.eid('tank') });
      } else {
        const temp = this.val('wash_temp');
        const spin = this.val('spin');
        if (temp || spin) out.push({ key: 'opts', icon: mdiTshirtCrewOutline, label: temp ? 'Wash' : 'Spin', value: temp ?? spin ?? '—', sub: temp && spin ? `${spin.toLowerCase()} spin` : undefined, entity: this.eid(temp ? 'wash_temp' : 'spin') });
      }
    } else {
      const dry = this.val('dryness_new') ?? this.val('dryness');
      const temp = this.val('dry_temp_new') ?? this.val('dry_temp');
      if (this.ent('sheets') && this.has('sheets')) {
        out.push({ key: 'sheets', icon: mdiTrayFull, label: 'Dryer sheets', value: `${this.fmt(this.num('sheets'))}`, unit: 'sheets', entity: this.eid('sheets') });
      } else if (dry || temp) {
        out.push({ key: 'opts', icon: mdiTshirtCrewOutline, label: dry ? 'Dryness' : 'Heat', value: dry ?? temp ?? '—', sub: dry && temp ? `${temp.toLowerCase()} heat` : undefined, entity: this.eid(this.ent('dryness_new') ? 'dryness_new' : 'dryness') });
      }
    }
    return out;
  }

  // ---- stage ---------------------------------------------------------------------------------------

  protected renderStage(): TemplateResult {
    const now = Date.now();
    return renderLaundry(this.view(this.laundry(now), now), this.uid, glAvailable(this.kind));
  }

  protected renderOverlay() {
    if (!this.ent('machine')) return nothing;
    const now = Date.now();
    const s = this.laundry(now);
    const side = this.kind === 'washer' ? 'left' : 'right';
    const replica = renderReplica(this.view(s, now).display, this.uid);
    const cyc = this.cycleName(s);
    const head = this.headline(s);
    const big = (text: string, dim = false) => html`<div class="big ${dim ? 'dim' : ''}">${text}</div>`;
    const time = (secs: number) => {
      const m = Math.ceil(secs / 60);
      return m >= 60
        ? html`<div class="big">${Math.floor(m / 60)}<span class="u">h</span> ${String(m % 60).padStart(2, '0')}<span class="u">min</span></div>`
        : html`<div class="big">${m}<span class="u">min</span></div>`;
    };
    const used = this.usage(now);
    const use = (text: string) => html`<div class="use">${text}</div>`;
    let body: TemplateResult;
    // after a cycle the load's shown as it was left, whether the machine's still on Finished or has switched itself off
    switch (this.done(s) ? 'finished' : s.phase) {
      case 'none':
        body = html`${big('Offline', true)}<div class="cap">${this.model()}</div>`;
        break;
      case 'off':
        body = html`${big('Off', true)}<div class="cap">${this.model()}</div>`;
        break;
      case 'standby':
        body = html`${s.remaining ? time(s.remaining) : big('Ready')}
          ${cyc ? html`<div class="ttl">${cyc}</div>` : nothing}
          <div class="cap">${s.remaining ? 'Ready to start' : this.model()}</div>`;
        break;
      case 'delay':
        body = html`${s.remote ? big('Ready') : s.delay !== undefined ? time(s.delay) : big('Delay')}
          ${cyc ? html`<div class="ttl">${cyc}</div>` : nothing}
          <div class="cap2">${s.remote ? 'Remote start on' : `Starts at ${this.at(s.delay ?? 0) ?? '—'}`}</div>`;
        break;
      case 'running': {
        const left = s.remaining;
        const total = this.total;
        body = html`${left !== undefined ? time(left) : big(head)}
          ${cyc ? html`<div class="ttl">${cyc}</div>` : nothing}
          <div class="cap2">${head}${left !== undefined ? ` · ends ${this.at(left) ?? ''}` : ''}</div>
          ${left !== undefined && total && total > left
            ? html`<span class="prog" role="presentation"><i style="width:${Math.max(2, 100 * (1 - left / total)).toFixed(1)}%"></i></span>`
            : nothing}
          ${used ? use(`${used} so far`) : nothing}`;
        break;
      }
      case 'paused':
        body = html`${big('Paused', true)}
          ${cyc ? html`<div class="ttl">${cyc}</div>` : nothing}
          ${s.remaining !== undefined ? html`<div class="cap2">${minutesText(s.remaining)} left</div>` : nothing}
          ${used ? use(`${used} so far`) : nothing}`;
        break;
      case 'finished': {
        const age = s.finishedAt !== undefined ? now - s.finishedAt : undefined;
        const late = s.unattended !== undefined && now - s.unattended >= this.remindAfter();
        body = html`${big(head)}
          ${cyc ? html`<div class="ttl">${cyc}</div>` : nothing}
          <div class="cap2 ${late ? 'warn' : ''}">
            ${s.unattended !== undefined
              ? now - s.unattended < 60e3
                ? 'Clothes waiting'
                : `Clothes waiting · ${ageText(now - s.unattended)}`
              : s.open && s.loaded
                ? 'Door open · unloading'
                : age !== undefined
                  ? agoText(age)
                  : ''}
          </div>
          ${s.activity === 'care'
            ? html`<div class="cap2">${this.kind === 'washer' ? 'Tumble Care' : 'Wrinkle Care'} tumbling</div>`
            : used
              ? use(`Used ${used}`)
              : nothing}`;
        break;
      }
      default:
        body = html`${big(head)}<div class="cap">${this.model()}</div>`;
    }
    // the door swings out over the readout's side: the display steps aside while it's open
    return html`<div class="hero ${side}">${body}${s.phase !== 'none' ? html`<div class="rep ${s.open ? 'away' : ''}">${replica}</div>` : nothing}</div>`;
  }

  private model(): string {
    const d = this.device();
    return d?.model ? `GE ${String(d.model).trim()}` : this.kind === 'washer' ? 'GE washer' : 'GE dryer';
  }

  /** Tapping the machine: its state's history. */
  protected handleStageTap(): boolean {
    if ((this._config?.stage_tap ?? 'more-info') !== 'more-info') return false;
    const id = this.eid('remaining') ?? this.eid('machine');
    if (!id) return false;
    this.moreInfo(id);
    return true;
  }

  protected wantsAnimation(): boolean {
    return !!this.stage?.busy;
  }

  protected onFrame(dt: number): void {
    this.stage?.frame(dt, Date.now());
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    const now = Date.now();
    this.askHistory();
    this.askUsage(now);
    // the cycle's length, for the progress bar this render draws (the integration gives only the time left):
    // the time it has run, from the history with its pauses left out (else since its state last changed),
    // and the time left; the longest seen in this run
    const s = this.laundry(now);
    if (s.phase === 'running' || s.phase === 'paused') {
      const run = this.recorded(now)?.run;
      if (run && (this.totalFor === undefined || Math.abs(run.start - this.totalFor) > 2000)) {
        this.total = undefined;
        this.totalFor = run.start;
      }
      const since = this.since('machine');
      const ran = run ? run.ran / 1000 : s.phase === 'running' && since !== undefined ? Math.max(0, (now - since) / 1000) : 0;
      this.total = Math.max(this.total ?? 0, (s.remaining ?? 0) + ran) || undefined;
    } else {
      this.total = undefined;
      this.totalFor = undefined;
    }
  }

  protected updated(changed: PropertyValues): void {
    this.toggleAttribute('dark', this.dark);
    const now = Date.now();
    const s = this.laundry(now);
    if (!this.stage && this.renderRoot.querySelector('canvas.ge-body')) {
      this.stage = new LaundryStage(this.renderRoot, this.kind);
      this.unRestore = onRestore(this.kind, () => {
        this.stage?.reset();
        this.stage?.paint();
      });
      const cv = this.renderRoot.querySelector('canvas.ge-body');
      if (cv && typeof ResizeObserver !== 'undefined') {
        this.ro = new ResizeObserver(() => this.stage?.paint());
        this.ro.observe(cv);
      }
    }
    this.stage?.update(s, this.dark, now, this.animationsEnabled && this._visible, this.finish());
    super.updated(changed);
    this.stage?.paint(now);
    // minutes counting, a load waiting
    const ticking = s.phase === 'running' || s.phase === 'delay' || this.done(s);
    if (ticking && !this.clock) this.clock = setInterval(() => this.requestUpdate(), 30000);
    else if (!ticking && this.clock) {
      clearInterval(this.clock);
      this.clock = undefined;
    }
  }

  // ---- controls ------------------------------------------------------------------------------------

  protected renderControls() {
    if (!this.ent('machine')) return nothing;
    const s = this.laundry();
    const sabbath = this.eid('sabbath') ? this.pending('sabbath', this.isTrue('sabbath')) : undefined;
    const starting = this.pending('start', false);
    const armed = this.arming() && !starting;
    const what = this.cycleName(s)?.toLowerCase() ?? 'the cycle';
    return html`${this.canStart() && s.phase !== 'running'
        ? html`<div class="startbar">
            <button class="go ${armed ? 'confirm' : ''}" ?disabled=${starting} @click=${() => this.confirmStart()}>
              ${icon(armed ? mdiCheck : mdiPlay)}${starting ? 'Starting…' : armed ? `Tap again to start ${what}` : `Start ${what}`}
            </button>
            <span class="what">Remote start is on</span>
          </div>`
        : nothing}
      <div class="chips">
        ${sabbath !== undefined
          ? html`<button class="chip ${sabbath ? 'on' : ''}" aria-pressed=${sabbath ? 'true' : 'false'} ?disabled=${!this.has('sabbath')} @click=${() => this.toggleSabbath()}>
              ${icon(mdiStarDavid)}Sabbath<span class="state">${sabbath ? 'on' : 'off'}</span>
            </button>`
          : nothing}
        <button class="chip ${this.menu === 'details' ? 'on' : ''}" aria-expanded=${this.menu === 'details' ? 'true' : 'false'}
          @click=${() => {
            this.menu = this.menu === 'details' ? undefined : 'details';
            this.requestUpdate();
          }}>${icon(mdiInformationOutline)}Details</button>
      </div>
      ${this.menu === 'details' ? this.renderDetails(s) : nothing}`;
  }

  /** A fact for each entity the role found, its state as Home Assistant shows it. */
  private fact(role: Role, k: string, fmt?: (e: HassEntity) => string): Fact | undefined {
    const e = this.ent(role);
    if (!e) return undefined;
    let v: string;
    if (!isAvailable(e)) v = 'Unavailable';
    else if (fmt) v = fmt(e);
    else {
      const unit = e.attributes.unit_of_measurement as string | undefined;
      const n = Number(e.state);
      v = unit && Number.isFinite(n) ? `${this.fmt(n, Math.abs(n) < 10 && n % 1 ? 1 : 0)} ${unit}` : e.entity_id.startsWith('binary_sensor.') ? (e.state === 'on' ? 'On' : 'Off') : e.state;
    }
    return { k, v, id: e.entity_id };
  }

  private renderDetails(s: LaundryState): TemplateResult {
    const yes = (on: string, off: string) => (e: HassEntity) => (e.state === 'on' ? on : off);
    const time = (e: HassEntity) => {
      const t = seconds(e.state, e.attributes.unit_of_measurement as string | undefined);
      return t === undefined ? e.state : t ? minutesText(t) : 'None';
    };
    const pick = (xs: Array<Fact | undefined>) => xs.filter((x): x is Fact => !!x);
    const cycle = pick([
      this.fact('machine', 'Machine state'),
      this.fact('cycle', 'Cycle'),
      this.fact('sub', 'Sub-cycle'),
      this.fact('remaining', 'Time remaining', time),
      this.fact('delay', 'Delay remaining', time),
      this.fact('end', 'End of cycle', yes('Yes', 'No')),
    ]);
    const options =
      this.kind === 'washer'
        ? pick([
            this.fact('soil', 'Soil'),
            this.fact('wash_temp', 'Wash temp'),
            this.fact('spin', 'Spin'),
            this.fact('rinse', 'Rinse'),
            this.fact('timesaver', 'Time Saver', yes('On', 'Off')),
            this.fact('powersteam', 'Power Steam', yes('On', 'Off')),
            this.fact('prewash', 'PreWash', yes('On', 'Off')),
            this.fact('tumblecare', 'Tumble Care', yes('On', 'Off')),
          ])
        : pick([
            this.fact('dryness_new', 'Dryness') ?? this.fact('dryness', 'Dryness'),
            this.ent('dryness_new') && this.ent('dryness') ? this.fact('dryness', 'Dryness (older)') : undefined,
            this.fact('dry_temp_new', 'Temperature') ?? this.fact('dry_temp', 'Temperature'),
            this.ent('dry_temp_new') && this.ent('dry_temp') ? this.fact('dry_temp', 'Temperature (older)') : undefined,
            this.fact('wrinkle', 'Wrinkle Care'),
            this.fact('tumble', 'Tumble status'),
            this.fact('ecodry', 'ecoDry'),
            this.fact('level_disabled', 'Level sensor', yes('Disabled', 'Enabled')),
            this.fact('washerlink', 'Washer Link', yes('On', 'Off')),
          ]);
    const supplies =
      this.kind === 'washer'
        ? pick([
            this.fact('loads_left', 'Loads left'),
            this.fact('dispense_tank', 'SmartDispense tank'),
            this.fact('tank', 'Bulk tank'),
            this.fact('tank_selected', 'Tank selected'),
          ])
        : pick([this.fact('sheets', 'Dryer sheets'), this.fact('sheet_config', 'Sheets a load')]);
    const machine = pick([
      this.fact('door', 'Door', yes('Open', 'Closed')),
      this.fact('lock', 'Door lock', yes('Locked', 'Unlocked')),
      this.fact('remote', 'Remote start', yes('Enabled', 'Off')),
      this.fact('vent', 'Vent', yes('Blocked', 'OK')),
      this.fact('sabbath', 'Sabbath mode', yes('On', 'Off')),
      this.fact('clock', 'Clock'),
    ]);
    // what the run under way has used, or the last one (from the history)
    const used = this.usage();
    const use = pick([
      used ? { k: s.phase === 'running' || s.phase === 'paused' ? 'This cycle' : 'Last cycle', v: used } : undefined,
      this.fact('power', 'Power'),
      this.fact('energy', 'Energy'),
      this.fact('energy_wh', 'Energy'),
      this.fact('hot_water', 'Hot water'),
      this.fact('cold_water', 'Cold water'),
      this.fact('gas', 'Gas'),
      this.fact('gas_type', 'Gas type'),
      this.fact('demand', 'Demand response'),
    ]);
    const dev = this.device();
    const ids: Fact[] = [];
    if (dev?.model) ids.push({ k: 'Model', v: String(dev.model).trim() });
    ids.push({ k: 'Finish', v: this.finish().name });
    if (dev?.serial_number) ids.push({ k: 'Serial number', v: dev.serial_number });
    if (dev?.sw_version) ids.push({ k: 'Software', v: dev.sw_version });
    const open = (id: string) => this.moreInfo(id);
    return html`<div class="menu">
      ${factsRow(cycle, open, 'Cycle')} ${factsRow(options, open, 'Options')}
      ${factsRow(supplies, open, this.kind === 'washer' ? 'SmartDispense' : 'Dryer sheets')} ${factsRow(machine, open, this.kind === 'washer' ? 'Washer' : 'Dryer')}
      ${factsRow(use, open, 'Use')} ${factsRow(ids, undefined, 'Appliance', true)}
      <div class="hint">
        Cycles and options are picked on the ${this.noun()} or in the SmartHQ app; GE Home shows them here. ${s.phase === 'delay' && s.remote
          ? ''
          : `To start it from here, turn on remote start: press Delay ${this.kind === 'washer' ? 'Wash' : 'Dry'} until the display shows AP, then press Start.`}
      </div>
    </div>`;
  }

  static getStubConfigFor(hass: HomeAssistant | undefined, kind: Kind) {
    try {
      const ids = hass ? findLaundry(hass, kind) : [];
      if (ids.length) return { device: ids[0] };
    } catch {
      /* fall through */
    }
    return { demo: true };
  }
}

export class GeWasherCard extends GeLaundryCard {
  protected readonly kind = 'washer' as const;
  protected readonly defaultName = 'GE Washer';

  protected demoFixture() {
    return washerFixture();
  }

  static getConfigElement() {
    return document.createElement(`${WASHER_TYPE}-editor`);
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    return GeLaundryCard.getStubConfigFor(hass, 'washer');
  }
}

export class GeDryerCard extends GeLaundryCard {
  protected readonly kind = 'dryer' as const;
  protected readonly defaultName = 'GE Dryer';

  protected demoFixture() {
    return dryerFixture();
  }

  static getConfigElement() {
    return document.createElement(`${DRYER_TYPE}-editor`);
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    return GeLaundryCard.getStubConfigFor(hass, 'dryer');
  }
}
