import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import type { HassEntity, HomeAssistant } from '../../ha-types';
import { isAvailable } from '../../ha-types';
import { ApplianceCard, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { clockText, factStyles, factsRow, type Fact } from '../../shared/printer';
import { icon } from '../../shared/controls';
import { msg, t, tn, tx } from '../../i18n';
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
  fill: msg('Filling'),
  soak: msg('Soaking'),
  wash: msg('Washing'),
  rinse: msg('Rinsing'),
  drain: msg('Draining'),
  spin: msg('Spinning'),
  sense: msg('Sensing the load'),
  tumble: msg('Drying'),
  steam: msg('Steaming'),
  cool: msg('Cooling down'),
  care: msg('Tumbling'),
  vent: msg('Venting'),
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
    const finish = t(fin.name);
    const name =
      this.kind === 'washer'
        ? fin.id === 'white'
          ? t('GE front-load washer')
          : t('GE front-load washer in {finish}', { finish })
        : fin.id === 'white'
          ? t('GE gas dryer')
          : t('GE gas dryer in {finish}', { finish });
    const what = [this.headline(s), s.open ? t('door open') : '', s.loaded ? t('clothes inside') : ''].filter(Boolean).join(', ');
    return {
      kind: this.kind,
      dark: this.dark,
      display,
      print: fin.print,
      knob: s.knob ?? 0,
      power: display.awake,
      start: s.phase === 'running' || s.phase === 'delay' ? 'on' : s.phase === 'paused' ? 'blink' : 'off',
      label: `${name}: ${what}`,
    };
  }

  // ---- words ---------------------------------------------------------------------------------------

  /** A cycle's done and its load is still in the drum or coming out: Finished, or off or on again after it (the history says). */
  private done(s: LaundryState): boolean {
    return s.phase === 'finished' || ((s.phase === 'off' || s.phase === 'standby') && s.finishedAt !== undefined);
  }

  /** "Washing", "Paused", "Done"… */
  private headline(s: LaundryState): string {
    if (this.done(s)) return t('Done');
    switch (s.phase) {
      case 'none':
        return t('Unavailable');
      case 'off':
        return t('Off');
      case 'standby':
        return t('Ready');
      case 'delay':
        return s.remote ? t('Remote start ready') : t('Delay start');
      case 'running':
        return t(DOING[s.activity] || (this.kind === 'washer' ? 'Washing' : 'Drying'));
      case 'paused':
        return t('Paused');
      case 'finished':
        return t('Done');
      case 'service': {
        const m = (this.st('machine') ?? '').toLowerCase();
        return m === 'drain timeout' ? t('Drain timeout') : m === 'commissioning' ? t('Connecting') : m === 'bulk flush' ? t('Flushing the tank') : t('Busy');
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
    if (!this.ent('machine')) return t('Not found');
    const s = this.laundry();
    const head = this.headline(s);
    if (this.arming() && this.hasPower()) {
      const cycle = this.cycleName(s)?.toLowerCase();
      if (cycle) return t('Tap again to start {cycle}', { cycle });
      return this.kind === 'washer' ? t('Tap again to start the washer') : t('Tap again to start the dryer');
    }
    if (s.phase === 'running' && s.remaining !== undefined) return t('{state} · {time} left', { state: head, time: minutesText(s.remaining) });
    if (s.phase === 'paused' && s.remaining !== undefined) return t('Paused · {time} left', { time: minutesText(s.remaining) });
    if (s.phase === 'delay' && s.delay !== undefined && !s.remote) return t('Delay start · in {time}', { time: minutesText(s.delay) });
    if (s.unattended !== undefined) {
      const age = Date.now() - s.unattended;
      return age < 60e3 ? t('Done · just finished') : t('Done · waiting {age}', { age: ageText(age) });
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
    if (this.kind === 'washer') return this.arming() ? t('Tap again to start the washer') : t('Start the washer');
    return this.arming() ? t('Tap again to start the dryer') : t('Start the dryer');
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
    const washer = this.kind === 'washer';
    if (!this.has('machine')) {
      const text = washer
        ? t('The washer is offline: SmartHQ can’t reach it, or Home Assistant can’t reach SmartHQ.')
        : t('The dryer is offline: SmartHQ can’t reach it, or Home Assistant can’t reach SmartHQ.');
      return [{ icon: mdiWifiOff, text }];
    }
    const s = this.laundry();
    const out: AlertItem[] = [];
    if (this.flag('vent')) {
      out.push({ icon: mdiTumbleDryerAlert, tone: 'error', text: t('{check_vent}: the dryer found its exhaust vent blocked or restricted. Clean the lint filter and check the duct and the outside hood.', { check_vent: 'Check Vent' }) });
    }
    if ((this.st('machine') ?? '').toLowerCase() === 'drain timeout') {
      out.push({ icon: mdiWashingMachineAlert, tone: 'error', text: t('Drain timeout: the washer couldn’t pump the water out. Check the drain hose for kinks and clean the pump filter.') });
    }
    if (s.unattended !== undefined) {
      const age = Date.now() - s.unattended;
      const late = age >= this.remindAfter();
      const what = washer ? t('Wet laundry left in the washer for hours starts to smell.') : t('Wrinkles set in as the clothes cool.');
      const at = s.finishedAt ? clockText(this.h, new Date(s.finishedAt), true) : undefined;
      const when = at ? `${agoText(age)} (${at})` : agoText(age);
      const waiting = washer
        ? t('Clothes waiting in the washer: it finished {when} and the door hasn’t opened since.', { when })
        : t('Clothes waiting in the dryer: it finished {when} and the door hasn’t opened since.', { when });
      out.push({
        icon: washer ? mdiWashingMachineAlert : mdiHanger,
        tone: late ? 'warn' : 'info',
        text: late ? `${waiting} ${what}` : waiting,
      });
    }
    if (this.val('dispense_tank')?.toLowerCase() === 'low') {
      const n = this.num('loads_left');
      const text =
        n !== undefined
          ? tn('The SmartDispense tank is low (about {n} load left): refill it with HE detergent.', 'The SmartDispense tank is low (about {n} loads left): refill it with HE detergent.', Math.round(n))
          : t('The SmartDispense tank is low: refill it with HE detergent.');
      out.push({ icon: mdiBottleTonic, tone: 'warn', text });
    }
    if (s.phase === 'delay' && s.remote && this.eid('start')) {
      const text = washer
        ? t('Remote start is on: start the washer here or in the SmartHQ app.')
        : t('Remote start is on: start the dryer here or in the SmartHQ app (it starts by itself after 24 hours).');
      out.push({ icon: mdiInformationOutline, tone: 'info', text });
    }
    if (this.isTrue('sabbath')) out.push({ icon: mdiStarDavid, tone: 'info', text: t('Sabbath mode is on: the display and the sounds stay off.') });
    return out;
  }

  protected stats(): StatItem[] {
    if (!this.ent('machine')) return [];
    const s = this.laundry();
    const out: StatItem[] = [];
    // time
    if (s.phase === 'running' || s.phase === 'paused') {
      out.push({ key: 'left', icon: mdiTimerOutline, label: t('Time left'), value: s.remaining !== undefined ? minutesText(s.remaining) : '—', sub: s.remaining !== undefined && s.phase === 'running' ? t('ends {time}', { time: this.at(s.remaining) ?? '' }) : undefined, entity: this.eid('remaining') });
    } else if (s.phase === 'delay') {
      out.push({ key: 'left', icon: mdiTimerSand, label: s.remote ? t('Remote start') : t('Starts in'), value: s.remote ? t('Ready') : s.delay !== undefined ? minutesText(s.delay) : '—', sub: !s.remote && s.delay !== undefined ? t('at {time}', { time: this.at(s.delay) ?? '' }) : undefined, entity: this.eid('delay') });
    } else if (this.done(s)) {
      out.push({ key: 'left', icon: mdiTimerOutline, label: t('Finished'), value: s.finishedAt ? (clockText(this.h, new Date(s.finishedAt), true) ?? t('Done')) : t('Done'), sub: s.finishedAt ? agoText(Date.now() - s.finishedAt) : undefined, tone: s.unattended !== undefined && Date.now() - s.unattended >= this.remindAfter() ? 'warn' : undefined, entity: this.eid('end') });
    } else {
      out.push({ key: 'left', icon: mdiTimerOutline, label: t('Cycle time'), value: s.phase !== 'off' && s.remaining ? minutesText(s.remaining) : '—', entity: this.eid('remaining') });
    }
    // cycle
    const cyc = this.cycleName(s);
    const sub = this.val('sub');
    out.push({ key: 'cycle', icon: this.kind === 'washer' ? mdiWashingMachine : mdiTumbleDryer, label: t('Cycle'), value: cyc ?? '—', sub: sub && (s.phase === 'running' || s.phase === 'paused') ? sentenceCase(sub) : undefined, entity: this.eid('cycle') });
    // door
    if (this.ent('door')) {
      out.push({
        key: 'door',
        icon: s.locked ? mdiDoorClosedLock : s.open ? mdiDoorOpen : mdiDoorClosed,
        label: t('Door'),
        value: !this.has('door') ? '—' : s.open ? tx('state', 'Open') : s.locked ? t('Locked') : t('Closed'),
        sub: s.unattended !== undefined ? t('clothes inside') : s.open && s.loaded && this.done(s) ? t('unloading') : undefined,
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
        out.push({ key: 'detergent', icon: mdiBottleTonic, label: t('Detergent'), value: n !== undefined ? tn('{n} load', '{n} loads', Math.round(n)) : pct !== undefined ? `${Math.round(pct)} %` : '—', sub: low ? t('tank low') : pct !== undefined && n !== undefined ? t('tank {pct} %', { pct: Math.round(pct) }) : undefined, tone: low ? 'warn' : undefined, entity: this.eid('loads_left') ?? this.eid('tank') });
      } else {
        const temp = this.val('wash_temp');
        const spin = this.val('spin');
        if (temp || spin) out.push({ key: 'opts', icon: mdiTshirtCrewOutline, label: temp ? t('Wash') : t('Spin'), value: temp ?? spin ?? '—', sub: temp && spin ? t('{speed} spin', { speed: spin.toLowerCase() }) : undefined, entity: this.eid(temp ? 'wash_temp' : 'spin') });
      }
    } else {
      const dry = this.val('dryness_new') ?? this.val('dryness');
      const temp = this.val('dry_temp_new') ?? this.val('dry_temp');
      if (this.ent('sheets') && this.has('sheets')) {
        out.push({ key: 'sheets', icon: mdiTrayFull, label: t('Dryer sheets'), value: `${this.fmt(this.num('sheets'))}`, unit: tn('sheet', 'sheets', this.num('sheets') ?? 0), entity: this.eid('sheets') });
      } else if (dry || temp) {
        out.push({ key: 'opts', icon: mdiTshirtCrewOutline, label: dry ? t('Dryness') : t('Heat'), value: dry ?? temp ?? '—', sub: dry && temp ? t('{level} heat', { level: temp.toLowerCase() }) : undefined, entity: this.eid(this.ent('dryness_new') ? 'dryness_new' : 'dryness') });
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
        ? html`<div class="big">${Math.floor(m / 60)}<span class="u">${t('h')}</span> ${String(m % 60).padStart(2, '0')}<span class="u">${t('min')}</span></div>`
        : html`<div class="big">${m}<span class="u">${t('min')}</span></div>`;
    };
    const used = this.usage(now);
    const use = (text: string) => html`<div class="use">${text}</div>`;
    let body: TemplateResult;
    // after a cycle the load's shown as it was left, whether the machine's still on Finished or has switched itself off
    switch (this.done(s) ? 'finished' : s.phase) {
      case 'none':
        body = html`${big(t('Offline'), true)}<div class="cap">${this.model()}</div>`;
        break;
      case 'off':
        body = html`${big(t('Off'), true)}<div class="cap">${this.model()}</div>`;
        break;
      case 'standby':
        body = html`${s.remaining ? time(s.remaining) : big(t('Ready'))}
          ${cyc ? html`<div class="ttl">${cyc}</div>` : nothing}
          <div class="cap">${s.remaining ? t('Ready to start') : this.model()}</div>`;
        break;
      case 'delay':
        body = html`${s.remote ? big(t('Ready')) : s.delay !== undefined ? time(s.delay) : big(t('Delay'))}
          ${cyc ? html`<div class="ttl">${cyc}</div>` : nothing}
          <div class="cap2">${s.remote ? t('Remote start on') : t('Starts at {time}', { time: this.at(s.delay ?? 0) ?? '—' })}</div>`;
        break;
      case 'running': {
        const left = s.remaining;
        const total = this.total;
        body = html`${left !== undefined ? time(left) : big(head)}
          ${cyc ? html`<div class="ttl">${cyc}</div>` : nothing}
          <div class="cap2">${head}${left !== undefined ? ` · ${t('ends {time}', { time: this.at(left) ?? '' })}` : ''}</div>
          ${left !== undefined && total && total > left
            ? html`<span class="prog" role="presentation"><i style="width:${Math.max(2, 100 * (1 - left / total)).toFixed(1)}%"></i></span>`
            : nothing}
          ${used ? use(t('{used} so far', { used })) : nothing}`;
        break;
      }
      case 'paused':
        body = html`${big(t('Paused'), true)}
          ${cyc ? html`<div class="ttl">${cyc}</div>` : nothing}
          ${s.remaining !== undefined ? html`<div class="cap2">${t('{time} left', { time: minutesText(s.remaining) })}</div>` : nothing}
          ${used ? use(t('{used} so far', { used })) : nothing}`;
        break;
      case 'finished': {
        const age = s.finishedAt !== undefined ? now - s.finishedAt : undefined;
        const late = s.unattended !== undefined && now - s.unattended >= this.remindAfter();
        body = html`${big(head)}
          ${cyc ? html`<div class="ttl">${cyc}</div>` : nothing}
          <div class="cap2 ${late ? 'warn' : ''}">
            ${s.unattended !== undefined
              ? now - s.unattended < 60e3
                ? t('Clothes waiting')
                : t('Clothes waiting · {age}', { age: ageText(now - s.unattended) })
              : s.open && s.loaded
                ? t('Door open · unloading')
                : age !== undefined
                  ? agoText(age)
                  : ''}
          </div>
          ${s.activity === 'care'
            ? html`<div class="cap2">${t('{feature} tumbling', { feature: this.kind === 'washer' ? 'Tumble Care' : 'Wrinkle Care' })}</div>`
            : used
              ? use(t('Used {used}', { used }))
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
    return d?.model ? `GE ${String(d.model).trim()}` : this.kind === 'washer' ? t('GE washer') : t('GE dryer');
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
    const cycle = this.cycleName(s)?.toLowerCase();
    const go = starting
      ? t('Starting…')
      : armed
        ? cycle
          ? t('Tap again to start {cycle}', { cycle })
          : t('Tap again to start the cycle')
        : cycle
          ? t('Start {cycle}', { cycle })
          : t('Start the cycle');
    return html`${this.canStart() && s.phase !== 'running'
        ? html`<div class="startbar">
            <button class="go ${armed ? 'confirm' : ''}" ?disabled=${starting} @click=${() => this.confirmStart()}>
              ${icon(armed ? mdiCheck : mdiPlay)}${go}
            </button>
            <span class="what">${t('Remote start is on')}</span>
          </div>`
        : nothing}
      <div class="chips">
        ${sabbath !== undefined
          ? html`<button class="chip ${sabbath ? 'on' : ''}" aria-pressed=${sabbath ? 'true' : 'false'} ?disabled=${!this.has('sabbath')} @click=${() => this.toggleSabbath()}>
              ${icon(mdiStarDavid)}${t('Sabbath')}<span class="state">${sabbath ? t('on') : t('off')}</span>
            </button>`
          : nothing}
        <button class="chip ${this.menu === 'details' ? 'on' : ''}" aria-expanded=${this.menu === 'details' ? 'true' : 'false'}
          @click=${() => {
            this.menu = this.menu === 'details' ? undefined : 'details';
            this.requestUpdate();
          }}>${icon(mdiInformationOutline)}${t('Details')}</button>
      </div>
      ${this.menu === 'details' ? this.renderDetails(s) : nothing}`;
  }

  /** A fact for each entity the role found, its state as Home Assistant shows it. */
  private fact(role: Role, k: string, fmt?: (e: HassEntity) => string): Fact | undefined {
    const e = this.ent(role);
    if (!e) return undefined;
    let v: string;
    if (!isAvailable(e)) v = t('Unavailable');
    else if (fmt) v = fmt(e);
    else {
      const unit = e.attributes.unit_of_measurement as string | undefined;
      const n = Number(e.state);
      v = unit && Number.isFinite(n) ? `${this.fmt(n, Math.abs(n) < 10 && n % 1 ? 1 : 0)} ${unit}` : e.entity_id.startsWith('binary_sensor.') ? (e.state === 'on' ? t('On') : t('Off')) : e.state;
    }
    return { k, v, id: e.entity_id };
  }

  private renderDetails(s: LaundryState): TemplateResult {
    const yes = (on: string, off: string) => (e: HassEntity) => (e.state === 'on' ? on : off);
    const time = (e: HassEntity) => {
      const secs = seconds(e.state, e.attributes.unit_of_measurement as string | undefined);
      return secs === undefined ? e.state : secs ? minutesText(secs) : t('None');
    };
    const pick = (xs: Array<Fact | undefined>) => xs.filter((x): x is Fact => !!x);
    const on = yes(t('On'), t('Off'));
    const cycle = pick([
      this.fact('machine', t('Machine state')),
      this.fact('cycle', t('Cycle')),
      this.fact('sub', t('Sub-cycle')),
      this.fact('remaining', t('Time remaining'), time),
      this.fact('delay', t('Delay remaining'), time),
      this.fact('end', t('End of cycle'), yes(t('Yes'), t('No'))),
    ]);
    const options =
      this.kind === 'washer'
        ? pick([
            this.fact('soil', t('Soil')),
            this.fact('wash_temp', t('Wash temp')),
            this.fact('spin', t('Spin')),
            this.fact('rinse', t('Rinse')),
            this.fact('timesaver', 'Time Saver', on),
            this.fact('powersteam', 'Power Steam', on),
            this.fact('prewash', 'PreWash', on),
            this.fact('tumblecare', 'Tumble Care', on),
          ])
        : pick([
            this.fact('dryness_new', t('Dryness')) ?? this.fact('dryness', t('Dryness')),
            this.ent('dryness_new') && this.ent('dryness') ? this.fact('dryness', t('Dryness (older)')) : undefined,
            this.fact('dry_temp_new', t('Temperature')) ?? this.fact('dry_temp', t('Temperature')),
            this.ent('dry_temp_new') && this.ent('dry_temp') ? this.fact('dry_temp', t('Temperature (older)')) : undefined,
            this.fact('wrinkle', 'Wrinkle Care'),
            this.fact('tumble', t('Tumble status')),
            this.fact('ecodry', 'ecoDry'),
            this.fact('level_disabled', t('Level sensor'), yes(t('Disabled'), t('Enabled'))),
            this.fact('washerlink', 'Washer Link', on),
          ]);
    const supplies =
      this.kind === 'washer'
        ? pick([
            this.fact('loads_left', t('Loads left')),
            this.fact('dispense_tank', t('SmartDispense tank')),
            this.fact('tank', t('Bulk tank')),
            this.fact('tank_selected', t('Tank selected')),
          ])
        : pick([this.fact('sheets', t('Dryer sheets')), this.fact('sheet_config', t('Sheets a load'))]);
    const machine = pick([
      this.fact('door', t('Door'), yes(tx('state', 'Open'), t('Closed'))),
      this.fact('lock', t('Door lock'), yes(t('Locked'), t('Unlocked'))),
      this.fact('remote', t('Remote start'), yes(t('Enabled'), t('Off'))),
      this.fact('vent', t('Vent'), yes(t('Blocked'), t('OK'))),
      this.fact('sabbath', t('Sabbath mode'), on),
      this.fact('clock', t('Clock')),
    ]);
    // what the run under way has used, or the last one (from the history)
    const used = this.usage();
    const use = pick([
      used ? { k: s.phase === 'running' || s.phase === 'paused' ? t('This cycle') : t('Last cycle'), v: used } : undefined,
      this.fact('power', t('Power')),
      this.fact('energy', t('Energy')),
      this.fact('energy_wh', t('Energy')),
      this.fact('hot_water', t('Hot water')),
      this.fact('cold_water', t('Cold water')),
      this.fact('gas', t('Gas')),
      this.fact('gas_type', t('Gas type')),
      this.fact('demand', t('Demand response')),
    ]);
    const dev = this.device();
    const ids: Fact[] = [];
    if (dev?.model) ids.push({ k: t('Model'), v: String(dev.model).trim() });
    ids.push({ k: t('Finish'), v: t(this.finish().name) });
    if (dev?.serial_number) ids.push({ k: t('Serial number'), v: dev.serial_number });
    if (dev?.sw_version) ids.push({ k: t('Software'), v: dev.sw_version });
    const open = (id: string) => this.moreInfo(id);
    return html`<div class="menu">
      ${factsRow(cycle, open, t('Cycle'))} ${factsRow(options, open, t('Options'))}
      ${factsRow(supplies, open, this.kind === 'washer' ? 'SmartDispense' : t('Dryer sheets'))} ${factsRow(machine, open, this.kind === 'washer' ? t('Washer') : t('Dryer'))}
      ${factsRow(use, open, t('Use'))} ${factsRow(ids, undefined, t('Appliance'), true)}
      <div class="hint">
        ${this.kind === 'washer'
          ? t('Cycles and options are picked on the washer or in the SmartHQ app; GE Home shows them here.')
          : t('Cycles and options are picked on the dryer or in the SmartHQ app; GE Home shows them here.')}
        ${s.phase === 'delay' && s.remote
          ? ''
          : t('To start it from here, turn on remote start: press {delay} until the display shows {ap}, then press {start}.', {
              delay: this.kind === 'washer' ? 'Delay Wash' : 'Delay Dry',
              ap: 'AP',
              start: 'Start',
            })}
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
  protected readonly defaultName = msg('GE Washer');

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
  protected readonly defaultName = msg('GE Dryer');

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
