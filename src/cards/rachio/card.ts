import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import type { HassEntity, HomeAssistant } from '../../ha-types';
import { isAvailable } from '../../ha-types';
import { ApplianceCard, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { findDevices, type RoleSpecs } from '../../shared/discovery';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { duration, factStyles, factsRow, sentence, type Fact } from '../../shared/printer';
import { icon } from '../../shared/controls';
import { t, tn, tx } from '../../i18n';
import { stubFor } from '../../shared/stub';
import {
  mdiCalendarClock,
  mdiCheck,
  mdiInformationOutline,
  mdiOpenInNew,
  mdiPause,
  mdiPlay,
  mdiPlaylistPlay,
  mdiPowerSleep,
  mdiStop,
  mdiWaterPercent,
  mdiWeatherPouring,
  mdiWifiOff,
} from '../../shared/icons';
import { rachioFixture } from './fixture';
import { VB, controllerStageStyles, renderController, type BarLight, type ControllerView } from './render';
import { ControllerStage } from './stage';
import { glAvailable, onRestore } from './gl';

type Role = 'online' | 'rain' | 'standby' | 'rain_delay';

export interface RachioConfig extends BaseConfig {
  /** The faceplate drawn: 8 or 16 zone numbers under the light bar (from the controller's model if not set). */
  zones?: 8 | 16 | '8' | '16';
  /** How long a zone runs when started from the card, in minutes, until another time is picked (10, the integration's own default, if not set). */
  duration?: number;
}

type Menu = 'several' | 'schedules' | 'moisture' | 'details';

/** A zone's switch: watering it, and what the integration says of the zone. */
interface Zone {
  id: string;
  n: number;
  name: string;
}

/** A schedule's switch (fixed or Flex): running it. */
interface Schedule {
  id: string;
  name: string;
}

const PLATFORMS = ['rachio'];

/** The integration's controllers (its smart hose timers and their base stations are devices too). */
const isController = (d: { model: string }) => /^generation/.test(d.model) || /zone/.test(d.model);

/** The run times offered, in minutes (Rachio's API runs a zone for 3 hours at most). */
const DURATIONS = [5, 10, 15, 30, 60];
const MAX_MINUTES = 180;
/** How long a pause from the card lasts: the integration's default (it takes 1 to 60 minutes). */
const PAUSE_MINUTES = 60;

/** The controller's model ("GENERATION3_8ZONE"): its generation and its zones. */
export function rachioModel(model: string | null | undefined): { gen?: number; zones?: number; label: string } {
  const m = /generation(\d+)\w*?_(\d+)zone/i.exec(model ?? '');
  if (!m) return { label: 'Rachio' };
  const gen = Number(m[1]);
  const zones = Number(m[2]);
  const name = gen === 3 ? 'Rachio 3' : gen === 2 ? t('Rachio (2nd gen)') : gen === 1 ? 'Rachio Iro' : 'Rachio';
  return { gen, zones, label: `${name} · ${tn('{n} zone', '{n} zones', zones)}` };
}

/**
 * A zone's plant type or shade as the Rachio app writes it. The integration
 * passes the shade as Rachio's code ("LOTS_OF_SUN" → "Lots of sun"); the plant
 * type comes as the app's own text ("Cool Season Grass") and stays as it is.
 */
export const zoneText = (s: string): string => (/^[A-Z0-9]+(?:_[A-Z0-9]+)*$/.test(s) ? sentence(s.toLowerCase()) : s);

/** A name the way the integration's switches carry it, less the controller's name before it (and " Schedule" after a schedule's). */
export function bareName(full: string, prefixes: string[], suffix?: RegExp): string {
  let s = full.trim();
  for (const p of prefixes) {
    if (p && s.toLowerCase().startsWith(`${p.toLowerCase()} `) && s.length > p.length + 1) {
      s = s.slice(p.length + 1);
      break;
    }
  }
  if (suffix) s = s.replace(suffix, '') || s;
  return s;
}

export class Rachio3Card extends ApplianceCard<Role, RachioConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    factStyles,
    css`${unsafeCSS(controllerStageStyles)}`,
    css`
      /* Rachio's blue; lighter on a dark theme (3:1 or more on the card either way) */
      :host {
        --aa-accent: #0a84b8;
      }
      :host([dark]) {
        --aa-accent: #3fb6ea;
      }
      .hero.left {
        max-width: 42%;
      }
      .hero .ttl {
        font-size: clamp(1.05rem, 5cqi, 1.6rem);
        font-weight: 500;
        line-height: 1.15;
        letter-spacing: -0.2px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        overflow-wrap: anywhere;
      }
      .hero .cap2,
      .hero .cap {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }
      .hero .big.dim {
        color: var(--aa-fg2);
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
      @container (min-width: 620px) {
        .shell.split .hero .ttl {
          font-size: clamp(1.05rem, 2.6cqi, 1.6rem);
        }
      }
      @container (max-width: 400px) {
        .hero.left {
          max-width: 38%;
        }
      }
      .transport {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 12px;
      }
      .round {
        width: 44px;
        height: 42px;
        border-radius: 13px;
        border: none;
        cursor: pointer;
        display: grid;
        place-items: center;
        background: var(--aa-surface-strong);
        color: var(--aa-fg);
        flex: none;
      }
      .round.big {
        width: 54px;
        height: 50px;
        border-radius: 16px;
        background: var(--aa-accent);
        color: #fff;
      }
      .round:active {
        transform: scale(0.95);
      }
      .round:disabled {
        opacity: 0.4;
        cursor: default;
        transform: none;
      }
      .round.on {
        background: color-mix(in srgb, var(--aa-accent) 22%, transparent);
        color: var(--aa-accent);
      }
      .round svg {
        width: 22px;
        height: 22px;
      }
      .round.big svg {
        width: 26px;
        height: 26px;
      }
      .transport .what {
        min-width: 0;
        font-size: 0.82rem;
        color: var(--aa-fg2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* how long a zone runs when started here */
      .dur {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
        font-size: 0.8rem;
        color: var(--aa-fg2);
      }
      .dur .seg {
        display: flex;
        border-radius: 10px;
        background: var(--aa-surface);
        padding: 2px;
        gap: 2px;
      }
      .dur button {
        border: none;
        background: none;
        color: var(--aa-fg);
        font: inherit;
        font-size: 0.8rem;
        font-variant-numeric: tabular-nums;
        min-width: 38px;
        padding: 6px 8px;
        border-radius: 8px;
        cursor: pointer;
      }
      .dur button.on {
        background: var(--aa-accent);
        color: #fff;
        font-weight: 600;
      }
      /* the zones: picture and number, name, what it is or how long it has left, start or stop */
      .zones {
        display: grid;
        grid-template-columns: 1fr;
        gap: 6px;
      }
      @container (min-width: 560px) {
        .zones {
          grid-template-columns: 1fr 1fr;
        }
      }
      .zone {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 10px;
        padding: 6px 6px 6px 6px;
        border-radius: 12px;
        background: var(--aa-surface);
      }
      .zone.on {
        background: color-mix(in srgb, var(--aa-accent) 14%, transparent);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--aa-accent) 45%, transparent);
      }
      .zone .pic {
        position: relative;
        width: 42px;
        height: 42px;
        border: none;
        padding: 0;
        border-radius: 9px;
        overflow: hidden;
        background: var(--aa-surface-strong);
        cursor: pointer;
      }
      .zone .pic img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .zone .pic span {
        position: absolute;
        left: 3px;
        top: 3px;
        min-width: 16px;
        height: 16px;
        padding: 0 3px;
        box-sizing: border-box;
        border-radius: 8px;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        font-size: 0.66rem;
        font-weight: 600;
        line-height: 16px;
        text-align: center;
        font-variant-numeric: tabular-nums;
      }
      .zone .pic.bare span {
        position: static;
        display: grid;
        place-items: center;
        width: 100%;
        height: 100%;
        border-radius: 0;
        background: none;
        color: var(--aa-fg2);
        font-size: 0.95rem;
      }
      .zone .nm {
        display: grid;
        gap: 1px;
        min-width: 0;
        border: none;
        background: none;
        padding: 0;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .zone .nm b {
        font-weight: 500;
        font-size: 0.9rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .zone .nm span {
        font-size: 0.74rem;
        color: var(--aa-fg2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .zone.on .nm span {
        color: var(--aa-accent);
        font-weight: 500;
      }
      .zone .round {
        width: 40px;
        height: 38px;
        border-radius: 11px;
      }
      .zone.on .round {
        background: var(--aa-accent);
        color: #fff;
      }
      .zone.off {
        opacity: 0.6;
      }
      .menu {
        display: grid;
        gap: 12px;
        padding: 12px;
        border-radius: 14px;
        border: 1px solid var(--aa-hairline);
      }
      .hint.ok,
      .hint.warn {
        color: var(--aa-fg);
        padding-left: 8px;
        border-left: 3px solid var(--aa-ok);
      }
      .hint.warn {
        border-left-color: var(--aa-warn);
      }
      .pick {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .pick button {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border: none;
        border-radius: 10px;
        padding: 7px 10px;
        background: var(--aa-surface);
        color: var(--aa-fg);
        font: inherit;
        font-size: 0.8rem;
        cursor: pointer;
      }
      .pick button.on {
        background: color-mix(in srgb, var(--aa-accent) 20%, transparent);
        box-shadow: inset 0 0 0 1px var(--aa-accent);
      }
      .pick button i {
        font-style: normal;
        font-variant-numeric: tabular-nums;
        color: var(--aa-fg2);
      }
      .pick svg {
        width: 14px;
        height: 14px;
      }
      .go {
        justify-self: start;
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
      .go svg {
        width: 18px;
        height: 18px;
      }
      /* the schedules */
      .sched {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        gap: 10px;
        padding: 8px 6px 8px 10px;
        border-radius: 12px;
        background: var(--aa-surface);
      }
      .sched.on {
        background: color-mix(in srgb, var(--aa-accent) 14%, transparent);
      }
      .sched .nm {
        display: grid;
        gap: 2px;
        min-width: 0;
        border: none;
        background: none;
        padding: 0;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .sched .nm b {
        font-weight: 500;
        font-size: 0.9rem;
      }
      .sched .nm span {
        font-size: 0.74rem;
        color: var(--aa-fg2);
      }
      .sched .tag {
        display: inline-block;
        margin-left: 6px;
        padding: 1px 6px;
        border-radius: 6px;
        font-size: 0.66rem;
        font-weight: 600;
        letter-spacing: 0.3px;
        text-transform: uppercase;
        vertical-align: 2px;
        background: var(--aa-surface-strong);
        color: var(--aa-fg2);
      }
      .sched .tag.flex {
        background: color-mix(in srgb, var(--aa-accent) 18%, transparent);
        color: var(--aa-accent);
      }
      .sched.disabled .nm b {
        color: var(--aa-fg2);
      }
      .level {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        gap: 12px;
      }
      .level input {
        width: 100%;
        accent-color: var(--aa-accent);
      }
      .level b {
        min-width: 3.2em;
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      a.chip {
        text-decoration: none;
        color: inherit;
      }
    `,
  ];

  protected readonly primaryRole = 'online' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = 'Rachio 3';
  protected readonly roleSpecs: RoleSpecs<Role> = {
    online: { domains: ['binary_sensor'], keys: ['online'], deviceClasses: ['connectivity'], patterns: [/_connectivity$/, /_online$/] },
    rain: { domains: ['binary_sensor'], keys: ['rain'], deviceClasses: ['moisture'], patterns: [/_rain(_sensor)?$/] },
    standby: { domains: ['switch'], keys: ['standby'], patterns: [/_standby$/] },
    rain_delay: { domains: ['switch'], keys: ['rain_delay'], patterns: [/_rain_delay$/] },
  };

  private zones: Zone[] = [];
  private schedules: Schedule[] = [];

  private menu?: Menu;
  /** The run time picked, in minutes. */
  private minutes?: number;
  /** Zones picked to run one after another (entity ids), or all of them when unset. */
  private several?: Set<string>;
  /** The zone and level picked to set its moisture. */
  private moistZone?: string;
  private moistLevel = 50;
  /** What the card last told the controller, for its confirmation (worded when it's shown, in the user's language). */
  private sent?: { menu: 'several'; names: string[]; minutes: number } | { menu: 'moisture'; zone: string; level: number };
  /** How long the card asked each zone to run (and when), to count down what's left. */
  private asked = new Map<string, { minutes: number; at: number }>();
  /** A pause from the card: the zone it caught watering, until when, and what it had left. */
  private paused?: { zone: string; until: number; left?: number };
  /** Commands the controller took: each flashes its light bar. */
  private flashes = 0;
  private clock?: ReturnType<typeof setInterval>;
  private stage?: ControllerStage;
  private unRestore?: () => void;
  private ro?: ResizeObserver;

  getCardSize(): number {
    return 8;
  }

  protected demoFixture() {
    return rachioFixture();
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    return findDevices(h, PLATFORMS, isController)[0];
  }

  /**
   * The zones and the schedules: the controller's switches but Standby and
   * Rain delay, told apart by their attributes (a zone has a number, a
   * schedule a type and whether it's enabled), named without the
   * controller's name before them.
   */
  protected afterResolve(h: HomeAssistant): void {
    const dev = this.device();
    const prefixes = [dev?.name_by_user, dev?.name].filter((x): x is string => !!x);
    const mine = new Set(Object.values(this.roles));
    const switches = Object.values(h.entities ?? {}).filter(
      (r) => r.device_id === this.deviceId && r.entity_id.startsWith('switch.') && !mine.has(r.entity_id) && h.states[r.entity_id],
    );
    const label = (e: HassEntity, suffix?: RegExp) => bareName(String(e.attributes.friendly_name ?? e.entity_id), prefixes, suffix);
    const zones: Zone[] = [];
    const schedules: Schedule[] = [];
    for (const r of switches) {
      const e = h.states[r.entity_id];
      const n = Number(e.attributes['Zone number']);
      if (Number.isFinite(n) && e.attributes['Zone number'] !== undefined) zones.push({ id: r.entity_id, n, name: label(e) });
      else if ('Type' in e.attributes && ('Enabled' in e.attributes || 'Duration' in e.attributes)) schedules.push({ id: r.entity_id, name: label(e, /\s+schedule$/i) });
    }
    this.zones = zones.sort((a, b) => a.n - b.n);
    // enabled ones first, then by name
    const on = (s: Schedule) => (h.states[s.id]?.attributes.Enabled === false ? 1 : 0);
    this.schedules = schedules.sort((a, b) => on(a) - on(b) || a.name.localeCompare(b.name));
  }

  protected extraWatched(): string[] {
    return [...this.zones.map((z) => z.id), ...this.schedules.map((s) => s.id)];
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.clock);
    this.clock = undefined;
    this.unRestore?.();
    this.unRestore = undefined;
    this.ro?.disconnect();
    this.ro = undefined;
    this.stage = undefined;
  }

  // ---- state ---------------------------------------------------------------------------------------

  private device() {
    const h = this.h;
    return h && this.deviceId ? h.devices?.[this.deviceId] : undefined;
  }

  private model() {
    return rachioModel(this.device()?.model);
  }

  /** Online, as the controller's Connectivity says. */
  private online(): boolean {
    return this.has('online') && this.st('online') === 'on';
  }

  private zoneOn(z: Zone): boolean {
    return this.pending(`z:${z.id}`, this.h?.states[z.id]?.state === 'on');
  }

  private scheduleOn(s: Schedule): boolean {
    return this.pending(`s:${s.id}`, this.h?.states[s.id]?.state === 'on');
  }

  /** The zone watering (paused or not, Home Assistant may still show it on). */
  private watering(): Zone | undefined {
    if (!this.online()) return undefined;
    return this.zones.find((z) => this.zoneOn(z));
  }

  /** The schedule running, if one is. */
  private runningSchedule(): Schedule | undefined {
    if (!this.online()) return undefined;
    return this.schedules.find((s) => this.scheduleOn(s));
  }

  /**
   * Paused from the card. Rachio tells Home Assistant nothing of a pause it
   * was asked for by Home Assistant, so the card keeps it: until it runs
   * out (when the controller carries on), it's resumed or stopped, or
   * another zone starts.
   */
  private pausedZone(): Zone | undefined {
    const p = this.paused;
    if (!p || !this.online()) return undefined;
    if (Date.now() > p.until) {
      this.paused = undefined;
      return undefined;
    }
    const other = this.zones.find((z) => z.id !== p.zone && this.zoneOn(z));
    if (other) {
      this.paused = undefined;
      return undefined;
    }
    return this.zones.find((z) => z.id === p.zone);
  }

  private standby(): boolean {
    return this.pending('standby', this.isTrue('standby'));
  }

  private rainDelay(): boolean {
    return this.pending('rain_delay', this.isTrue('rain_delay'));
  }

  private rainWet(): boolean {
    return this.has('rain') && this.isTrue('rain');
  }

  private canPause(): boolean {
    return this.model().gen !== 1;
  }

  /** When the zone started watering (or came back from a pause), and how long it's had. */
  private since(z: Zone): Date | undefined {
    const e = this.h?.states[z.id];
    if (!e || e.state !== 'on') return undefined;
    const d = new Date(e.last_changed);
    return Number.isNaN(d.getTime()) ? undefined : d;
  }

  /** Milliseconds the zone has left, where the card started it (Home Assistant isn't told how long others run). */
  private leftMs(z: Zone): { left: number; of: number } | undefined {
    const a = this.asked.get(z.id);
    const since = this.since(z);
    if (!a || !since) return undefined;
    // started by someone else since
    if (since.getTime() > a.at + 30000) return undefined;
    const start = Math.max(since.getTime(), a.at);
    const left = start + a.minutes * 60000 - Date.now();
    return left > 0 ? { left, of: a.minutes * 60000 } : undefined;
  }

  /** "6 min left", "4 min in", "just started". */
  private runText(z: Zone): string {
    const l = this.leftMs(z);
    if (l) return t('{time} left', { time: duration(Math.ceil(l.left / 60000)) });
    const since = this.since(z);
    if (!since) return t('Watering');
    const m = Math.floor((Date.now() - since.getTime()) / 60000);
    return m < 1 ? t('Just started') : t('{time} in', { time: duration(m) });
  }

  /** The faceplate: 16 zone numbers for a 16-zone controller, else 8. */
  private faceZones(): 8 | 16 {
    const c = Number(this._config?.zones);
    if (c === 8 || c === 16) return c;
    const n = this.model().zones ?? Math.max(0, ...this.zones.map((z) => z.n));
    return n > 8 ? 16 : 8;
  }

  private runMinutes(): number {
    const want = this.minutes ?? this._config?.duration ?? 10;
    return Math.max(1, Math.min(MAX_MINUTES, Math.round(want)));
  }

  private light(): { light: BarLight; zone?: number } {
    if (!this.has('online')) return { light: 'none' };
    if (!this.online()) return { light: 'offline' };
    const p = this.pausedZone();
    if (p) return { light: 'paused', zone: p.n };
    const z = this.watering();
    if (z) return { light: 'running', zone: z.n };
    // asked to start, not yet watering: the zone picked, as with the controller's own buttons
    const picked = this.pending<number | undefined>('start', undefined);
    if (picked !== undefined) return { light: 'select', zone: picked };
    if (this.standby()) return { light: 'standby' };
    if (this.rainDelay() || this.rainWet()) return { light: 'rain' };
    return { light: 'idle' };
  }

  private view(): ControllerView {
    const zones = this.faceZones();
    const l = this.light();
    return { dark: this.dark, zones, light: l.light, zone: l.zone !== undefined && l.zone <= zones ? l.zone : undefined, flash: this.flashes || undefined };
  }

  // ---- header --------------------------------------------------------------------------------------

  protected isOn(): boolean {
    return !!this.watering() && !this.pausedZone();
  }

  /** The header's button: Stop while watering, Resume while paused. */
  protected hasPower(): boolean {
    return !!this.watering() || !!this.pausedZone();
  }

  protected powerIcon(_on: boolean): string {
    return this.pausedZone() ? mdiPlay : mdiStop;
  }

  protected powerLabel(_on: boolean): string {
    return this.pausedZone() ? t('Resume watering') : t('Stop watering');
  }

  protected togglePower(): void {
    if (this.pausedZone()) this.resume();
    else if (this.watering()) this.stop();
  }

  protected statusText(): string {
    if (!this.ent('online')) return t('Not found');
    if (!this.has('online')) return t('Unavailable');
    if (!this.online()) return t('Offline');
    const p = this.pausedZone();
    if (p) return t('Paused · {zone}', { zone: p.name });
    const z = this.watering();
    if (z) return t('Watering · {zone}', { zone: z.name });
    const parts = [this.standby() ? t('Standby') : t('Idle')];
    if (this.rainDelay()) parts.push(t('Rain delay'));
    if (this.rainWet()) parts.push(t('Rain sensor wet'));
    return parts.join(' · ');
  }

  protected alerts(): AlertItem[] {
    if (!this.ent('online')) return [];
    if (!this.online()) {
      return [
        {
          icon: mdiWifiOff,
          text: this.has('online')
            ? t('The controller is offline: Rachio’s cloud can’t reach it. Is it powered, and in range of its Wi-Fi?')
            : t('Home Assistant can’t reach Rachio’s cloud.'),
        },
      ];
    }
    const out: AlertItem[] = [];
    if (this.standby()) out.push({ icon: mdiPowerSleep, text: t('In standby: no schedule runs until it’s turned off.'), tone: 'info' });
    if (this.rainDelay()) out.push({ icon: mdiWeatherPouring, text: t('Rain delay: schedules skip until it ends (24 h from when it began).'), tone: 'info' });
    if (this.rainWet()) out.push({ icon: mdiWeatherPouring, text: t('The rain sensor is wet: schedules skip until it dries.'), tone: 'info' });
    return out;
  }

  protected stats(): StatItem[] {
    const out: StatItem[] = [];
    if (this.zones.length) {
      const on = this.schedules.filter((s) => this.h?.states[s.id]?.attributes.Enabled !== false).length;
      out.push({
        key: 'zones',
        icon: mdiPlaylistPlay,
        label: t('Zones'),
        value: String(this.zones.length),
        sub: this.schedules.length ? tn('{n} schedule on', '{n} schedules on', on) : undefined,
      });
    }
    if (this.ent('rain')) {
      const wet = this.rainWet();
      out.push({ key: 'rain', icon: mdiWeatherPouring, label: t('Rain sensor'), value: this.has('rain') ? (wet ? t('Wet') : tx('state', 'Dry')) : '—', tone: wet ? 'warn' : undefined, entity: this.eid('rain') });
    }
    if (this.ent('rain_delay')) {
      out.push({ key: 'delay', icon: mdiCalendarClock, label: t('Rain delay'), value: this.rainDelay() ? t('On') : t('Off'), entity: this.eid('rain_delay') });
    }
    return out;
  }

  // ---- stage ---------------------------------------------------------------------------------------

  protected renderStage() {
    return renderController(this.view(), this.uid, glAvailable());
  }

  protected renderOverlay() {
    if (!this.ent('online')) return nothing;
    const model = this.model().label;
    if (!this.online()) {
      return html`<div class="hero left">
        <div class="big dim">${t('Offline')}</div>
        <div class="cap">${model}</div>
      </div>`;
    }
    const p = this.pausedZone();
    if (p) {
      const back = Math.max(1, Math.ceil(((this.paused?.until ?? Date.now()) - Date.now()) / 60000));
      return html`<div class="hero left">
        <div class="big dim">${t('Paused')}</div>
        <div class="cap2" title=${p.name}>${p.name}</div>
        <div class="cap">${t('Carries on in {time}', { time: duration(back) })}</div>
      </div>`;
    }
    const z = this.watering();
    if (z) {
      const s = this.runningSchedule();
      const l = this.leftMs(z);
      return html`<div class="hero left">
        <div class="cap">${t('Watering · zone {n}', { n: z.n })}</div>
        <div class="ttl" title=${z.name}>${z.name}</div>
        <div class="cap2">${this.runText(z)}</div>
        ${l ? html`<span class="prog" role="presentation"><i style="width:${Math.max(2, 100 * (1 - l.left / l.of)).toFixed(1)}%"></i></span>` : nothing}
        ${s ? html`<div class="cap" title=${s.name}>${s.name}</div>` : nothing}
      </div>`;
    }
    const word = this.standby() ? t('Standby') : this.rainDelay() ? t('Rain delay') : t('Idle');
    const n = this.zones.length;
    return html`<div class="hero left">
      <div class="big ${this.standby() ? 'dim' : ''}">${word}</div>
      ${n ? html`<div class="cap2">${tn('{n} zone', '{n} zones', n)}</div>` : nothing}
      <div class="cap">${model}</div>
    </div>`;
  }

  /** Tapping the controller: the zone watering, or its connectivity. */
  protected handleStageTap(): boolean {
    if ((this._config?.stage_tap ?? 'more-info') !== 'more-info') return false;
    const z = this.watering() ?? this.pausedZone();
    if (!z) return false;
    this.moreInfo(z.id);
    return true;
  }

  private paint(): void {
    this.stage?.paint({ dark: this.dark });
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    this.toggleAttribute('dark', this.dark);
    if (!this.stage) {
      this.stage = new ControllerStage(this.renderRoot);
      this.unRestore = onRestore(() => {
        this.stage?.reset();
        this.paint();
      });
      const cv = this.renderRoot.querySelector('canvas.rc-obj');
      if (cv && typeof ResizeObserver !== 'undefined') {
        this.ro = new ResizeObserver(() => this.paint());
        this.ro.observe(cv);
      }
    }
    this.paint();
    // the minutes watered, or left, and a pause running out
    const ticking = !!this.watering() || !!this.pausedZone();
    if (ticking && !this.clock) this.clock = setInterval(() => this.requestUpdate(), 15000);
    else if (!ticking && this.clock) {
      clearInterval(this.clock);
      this.clock = undefined;
    }
  }

  // ---- actions -------------------------------------------------------------------------------------

  /** A command the controller took: its light bar flashes, as when the app sends one. */
  private took(r: { ok: boolean }): boolean {
    if (r.ok) {
      this.flashes++;
      this.requestUpdate();
    }
    return r.ok;
  }

  /** The controller-wide actions find a controller by its name in Rachio (Home Assistant's name for it may differ). */
  private devices(): Record<string, string> {
    const name = this.device()?.name;
    return name ? { devices: name } : {};
  }

  private startZone(z: Zone): void {
    const minutes = this.runMinutes();
    for (const o of this.zones) if (o.id !== z.id && this.zoneOn(o)) this.setPending(`z:${o.id}`, false);
    this.setPending('start', z.n, 15000);
    this.paused = undefined;
    const at = Date.now();
    void this.call('rachio', 'start_watering', { entity_id: z.id, duration: minutes }).then((r) => {
      if (this.took(r)) {
        this.asked.set(z.id, { minutes, at });
        this.setPending(`z:${z.id}`, true, 15000);
      }
    });
  }

  private startSeveral(ids: string[]): void {
    if (!ids.length) return;
    const minutes = this.runMinutes();
    const first = this.zones.find((z) => z.id === ids[0]);
    if (first) this.setPending('start', first.n, 15000);
    this.paused = undefined;
    const at = Date.now();
    void this.call('rachio', 'start_multiple_zone_schedule', { entity_id: ids, duration: minutes }).then((r) => {
      if (!this.took(r)) return;
      // each zone's time counts from when it starts
      for (const id of ids) this.asked.set(id, { minutes, at });
      const names = ids.map((id) => this.zones.find((z) => z.id === id)?.name).filter((x): x is string => !!x);
      this.sent = { menu: 'several', names, minutes };
      this.requestUpdate();
    });
  }

  private startSchedule(s: Schedule): void {
    this.setPending(`s:${s.id}`, true, 15000);
    this.paused = undefined;
    void this.call('rachio', 'start_watering', { entity_id: s.id }).then((r) => this.took(r));
  }

  /** Stop: through a zone's or the schedule's switch (that controller alone), else by the controller's name. */
  private stop(): void {
    const z = this.watering() ?? this.pausedZone();
    const s = this.runningSchedule();
    for (const o of this.zones) if (this.zoneOn(o)) this.setPending(`z:${o.id}`, false);
    if (s) this.setPending(`s:${s.id}`, false);
    this.clearPending('start');
    const wasPaused = this.paused;
    this.paused = undefined;
    const target = z && this.h?.states[z.id]?.state === 'on' ? z.id : s?.id;
    const r = target ? this.call('switch', 'turn_off', { entity_id: target }) : this.call('rachio', 'stop_watering', this.devices());
    void r.then((x) => {
      if (!this.took(x) && wasPaused) this.paused = wasPaused;
    });
  }

  private pause(): void {
    const z = this.watering();
    if (!z) return;
    const l = this.leftMs(z);
    void this.call('rachio', 'pause_watering', { ...this.devices(), duration: PAUSE_MINUTES }).then((r) => {
      if (!this.took(r)) return;
      this.paused = { zone: z.id, until: Date.now() + PAUSE_MINUTES * 60000, left: l?.left };
      this.requestUpdate();
    });
  }

  private resume(): void {
    const p = this.paused;
    if (!p) return;
    void this.call('rachio', 'resume_watering', this.devices()).then((r) => {
      if (!this.took(r)) return;
      // what was left counts down again from now
      if (p.left) this.asked.set(p.zone, { minutes: p.left / 60000, at: Date.now() });
      this.paused = undefined;
      this.requestUpdate();
    });
  }

  private toggleSwitch(role: 'standby' | 'rain_delay'): void {
    const id = this.eid(role);
    if (!id) return;
    const on = role === 'standby' ? this.standby() : this.rainDelay();
    this.setPending(role, !on);
    void this.call('switch', on ? 'turn_off' : 'turn_on', { entity_id: id }).then((r) => this.took(r));
  }

  private setMoisture(): void {
    const z = this.zones.find((x) => x.id === this.moistZone) ?? this.zones[0];
    if (!z) return;
    const level = this.moistLevel;
    void this.call('rachio', 'set_zone_moisture_percent', { entity_id: z.id, percent: level }).then((r) => {
      if (!this.took(r)) return;
      this.sent = { menu: 'moisture', zone: z.name, level };
      this.requestUpdate();
    });
  }

  private openMenu(m: Menu): void {
    this.menu = this.menu === m ? undefined : m;
    this.sent = undefined;
    this.requestUpdate();
  }

  // ---- controls ------------------------------------------------------------------------------------

  protected renderControls() {
    if (!this.ent('online')) return nothing;
    if (!this.online()) {
      return html`<div class="chips">${this.menuChip('details', mdiInformationOutline, t('Details'))}</div>
        ${this.renderMenu()}`;
    }
    return html`${this.renderTransport()}
      ${this.zones.length ? this.renderDuration() : nothing}
      ${this.renderZones()}
      <div class="chips">${this.renderChips()}</div>
      ${this.renderMenu()}`;
  }

  /** While watering or paused: pause or resume, and stop. */
  private renderTransport(): TemplateResult | typeof nothing {
    const p = this.pausedZone();
    const z = p ?? this.watering();
    if (!z) return nothing;
    const s = this.runningSchedule();
    return html`<div class="transport">
      ${this.canPause()
        ? p
          ? html`<button class="round on" title=${t('Resume')} aria-label=${t('Resume watering')} @click=${() => this.resume()}>${icon(mdiPlay)}</button>`
          : html`<button class="round" title=${t('Pause for {m} min', { m: PAUSE_MINUTES })} aria-label=${t('Pause watering')} @click=${() => this.pause()}>${icon(mdiPause)}</button>`
        : nothing}
      <button class="round big" title=${tx('action', 'Stop')} aria-label=${t('Stop watering')} @click=${() => this.stop()}>${icon(mdiStop)}</button>
      <span class="what">${s ? s.name : p ? t('Paused') : t('Quick run')}</span>
    </div>`;
  }

  private renderDuration(): TemplateResult {
    const cur = this.runMinutes();
    const opts = DURATIONS.includes(cur) ? DURATIONS : [...DURATIONS, cur].sort((a, b) => a - b);
    return html`<div class="dur">
      <span id="${this.uid}-dur">${t('Run for')}</span>
      <div class="seg" role="radiogroup" aria-labelledby="${this.uid}-dur">
        ${opts.map(
          (m) => html`<button role="radio" aria-checked=${m === cur ? 'true' : 'false'} class=${m === cur ? 'on' : ''}
            @click=${() => {
              this.minutes = m;
              this.requestUpdate();
            }}>${m}</button>`,
        )}
      </div>
      <span>${t('min')}</span>
    </div>`;
  }

  private renderZones(): TemplateResult | typeof nothing {
    const h = this.h;
    if (!h || !this.zones.length) return nothing;
    const paused = this.pausedZone();
    return html`<div class="zones">
      ${this.zones.map((z) => {
        const e = h.states[z.id];
        const ok = isAvailable(e);
        const on = !paused && this.zoneOn(z);
        const isPaused = paused?.id === z.id;
        const pic = (e?.attributes.entity_picture as string | undefined) || undefined;
        const kind = [e?.attributes.Type, e?.attributes.Shade].filter((x): x is string => typeof x === 'string' && !!x).map(zoneText).join(' · ');
        const sub = isPaused ? t('Paused') : on ? this.runText(z) : kind || t('Zone {n}', { n: z.n });
        const time = duration(this.runMinutes());
        return html`<div class="zone ${on || isPaused ? 'on' : ''} ${ok ? '' : 'off'}">
          <button class="pic ${pic ? '' : 'bare'}" title=${t('{zone}: zone {n}', { zone: z.name, n: z.n })} aria-label=${t('{name} details', { name: z.name })} @click=${() => this.moreInfo(z.id)}>
            ${pic ? html`<img src=${pic} alt="" loading="lazy" />` : nothing}<span>${z.n}</span>
          </button>
          <button class="nm" @click=${() => this.moreInfo(z.id)}><b>${z.name}</b><span>${sub}</span></button>
          ${on || isPaused
            ? html`<button class="round" title=${tx('action', 'Stop')} aria-label=${t('Stop {name}', { name: z.name })} @click=${() => this.stop()}>${icon(mdiStop)}</button>`
            : html`<button class="round" title=${t('Water for {time}', { time })} aria-label=${t('Water {zone} for {time}', { zone: z.name, time })}
                ?disabled=${!ok} @click=${() => this.startZone(z)}>${icon(mdiPlay)}</button>`}
        </div>`;
      })}
    </div>`;
  }

  private menuChip(m: Menu, glyph: string, label: string, state?: string): TemplateResult {
    return html`<button class="chip ${this.menu === m ? 'on' : ''}" aria-expanded=${this.menu === m ? 'true' : 'false'} @click=${() => this.openMenu(m)}>
      ${icon(glyph)}${label}${state ? html`<span class="state">${state}</span>` : nothing}
    </button>`;
  }

  private renderChips(): TemplateResult {
    const running = this.runningSchedule();
    const standby = this.standby();
    const delay = this.rainDelay();
    return html`${this.zones.length > 1 ? this.menuChip('several', mdiPlaylistPlay, t('Run several')) : nothing}
    ${this.schedules.length ? this.menuChip('schedules', mdiCalendarClock, t('Schedules'), running ? t('running') : undefined) : nothing}
    ${this.zones.length ? this.menuChip('moisture', mdiWaterPercent, t('Moisture')) : nothing}
    ${this.eid('standby')
      ? html`<button class="chip ${standby ? 'on' : ''}" aria-pressed=${standby ? 'true' : 'false'} ?disabled=${!this.has('standby')}
          title=${standby ? t('Out of standby: schedules run again') : t('Standby: no schedule runs')} @click=${() => this.toggleSwitch('standby')}>
          ${icon(mdiPowerSleep)}${t('Standby')}<span class="state">${standby ? t('on') : t('off')}</span>
        </button>`
      : nothing}
    ${this.eid('rain_delay')
      ? html`<button class="chip ${delay ? 'on' : ''}" aria-pressed=${delay ? 'true' : 'false'} ?disabled=${!this.has('rain_delay')}
          title=${delay ? t('End the rain delay') : t('Skip schedules for 24 hours')} @click=${() => this.toggleSwitch('rain_delay')}>
          ${icon(mdiWeatherPouring)}${t('Rain delay')}<span class="state">${delay ? t('on') : t('off')}</span>
        </button>`
      : nothing}
    ${this.menuChip('details', mdiInformationOutline, t('Details'))}`;
  }

  private renderMenu(): TemplateResult | typeof nothing {
    const on = this.online();
    switch (this.menu) {
      case 'several':
        return on && this.zones.length > 1 ? this.renderSeveral() : nothing;
      case 'schedules':
        return on && this.schedules.length ? this.renderSchedules() : nothing;
      case 'moisture':
        return on && this.zones.length ? this.renderMoisture() : nothing;
      case 'details':
        return this.renderDetails();
      default:
        return nothing;
    }
  }

  /** Several zones, one after another, each for the run time picked: Rachio's own sequence. */
  private renderSeveral(): TemplateResult {
    const picked = this.several ?? new Set(this.zones.map((z) => z.id));
    const ids = this.zones.filter((z) => picked.has(z.id)).map((z) => z.id);
    const minutes = this.runMinutes();
    const flip = (id: string) => {
      const next = new Set(picked);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      this.several = next;
      this.requestUpdate();
    };
    return html`<div class="menu">
      <div class="pick" role="group" aria-label=${t('Zones to run')}>
        ${this.zones.map(
          (z) => html`<button class=${picked.has(z.id) ? 'on' : ''} aria-pressed=${picked.has(z.id) ? 'true' : 'false'} @click=${() => flip(z.id)}>
            ${picked.has(z.id) ? icon(mdiCheck) : nothing}<i>${z.n}</i>${z.name}
          </button>`,
        )}
      </div>
      <button class="go" ?disabled=${!ids.length} @click=${() => this.startSeveral(ids)}>
        ${icon(mdiPlay)}${ids.length
          ? tn('Water {n} zone · {time}', 'Water {n} zones · {time}', ids.length, { time: duration(minutes * ids.length) })
          : t('Pick zones')}
      </button>
      ${this.sent?.menu === 'several'
        ? html`<div class="hint ok">${t('Started: {zones}, {time} each.', { zones: this.sent.names.join(', '), time: duration(this.sent.minutes) })}</div>`
        : html`<div class="hint">${t('One after another, in zone order, {time} each (the run time above). Anything watering now stops first.', { time: duration(minutes) })}</div>`}
    </div>`;
  }

  private renderSchedules(): TemplateResult {
    const h = this.h;
    return html`<div class="menu">
      ${this.schedules.map((s) => {
        const a = h?.states[s.id]?.attributes ?? {};
        const on = this.scheduleOn(s);
        const enabled = a.Enabled !== false;
        const flex = String(a.Type ?? '').toUpperCase() === 'FLEX';
        const sub = [a.Summary, a.Duration, enabled ? undefined : t('Disabled in the Rachio app')].filter((x) => typeof x === 'string' && x).join(' · ');
        return html`<div class="sched ${on ? 'on' : ''} ${enabled ? '' : 'disabled'}">
          <button class="nm" @click=${() => this.moreInfo(s.id)}>
            <b>${s.name}<span class="tag ${flex ? 'flex' : ''}">${flex ? 'Flex' : t('Fixed')}</span></b>
            ${sub ? html`<span>${sub}</span>` : nothing}
          </button>
          ${on
            ? html`<button class="round on" title=${tx('action', 'Stop')} aria-label=${t('Stop {name}', { name: s.name })} @click=${() => this.stop()}>${icon(mdiStop)}</button>`
            : html`<button class="round" title=${t('Run now')} aria-label=${t('Run {name} now', { name: s.name })} @click=${() => this.startSchedule(s)}>${icon(mdiPlay)}</button>`}
        </div>`;
      })}
      <div class="hint">${t('Run now waters each of the schedule’s zones for its own time, now, whatever the weather says.')}</div>
    </div>`;
  }

  /**
   * A zone's moisture level in Rachio's water balance, what its Flex
   * schedules go by. Rachio doesn't tell Home Assistant the level, so there's
   * nothing to show before setting it.
   */
  private renderMoisture(): TemplateResult {
    const cur = this.zones.find((z) => z.id === this.moistZone) ?? this.zones[0];
    return html`<div class="menu">
      <div class="pick" role="radiogroup" aria-label=${t('Zone')}>
        ${this.zones.map(
          (z) => html`<button role="radio" class=${z.id === cur.id ? 'on' : ''} aria-checked=${z.id === cur.id ? 'true' : 'false'}
            @click=${() => {
              this.moistZone = z.id;
              this.sent = undefined;
              this.requestUpdate();
            }}><i>${z.n}</i>${z.name}</button>`,
        )}
      </div>
      <label class="level">
        <input type="range" min="0" max="100" step="5" .value=${String(this.moistLevel)} aria-label=${t('Moisture level')}
          @input=${(e: Event) => {
            this.moistLevel = Number((e.target as HTMLInputElement).value);
            this.requestUpdate();
          }} />
        <b>${this.moistLevel} %</b>
      </label>
      <button class="go" @click=${() => this.setMoisture()}>${icon(mdiWaterPercent)}${t('Set {zone} to {level} %', { zone: cur.name, level: this.moistLevel })}</button>
      ${this.sent?.menu === 'moisture'
        ? html`<div class="hint ok">${t('{zone}: moisture set to {level} %.', { zone: this.sent.zone, level: this.sent.level })}</div>`
        : html`<div class="hint">${t('How wet the zone’s soil is, in Rachio’s water balance (what Flex schedules go by): 100 % is full. Rachio doesn’t report it back, so the card can’t show it.')}</div>`}
    </div>`;
  }

  private renderDetails(): TemplateResult {
    const dev = this.device();
    const m = this.model();
    const facts: Fact[] = [];
    if (dev?.model) facts.push({ k: t('Model'), v: m.zones ? m.label : dev.model, title: dev.model });
    if (dev?.name) facts.push({ k: t('Name in Rachio'), v: dev.name });
    const online = this.ent('online');
    if (online) facts.push({ k: t('Connectivity'), v: !isAvailable(online) ? t('Unavailable') : online.state === 'on' ? t('Online') : t('Offline'), id: this.eid('online') });
    if (this.ent('rain')) facts.push({ k: t('Rain sensor'), v: this.has('rain') ? (this.rainWet() ? t('Wet') : tx('state', 'Dry')) : t('Unavailable'), id: this.eid('rain') });
    if (this.ent('standby')) facts.push({ k: t('Standby'), v: this.standby() ? t('On') : t('Off'), id: this.eid('standby') });
    if (this.ent('rain_delay')) facts.push({ k: t('Rain delay'), v: this.rainDelay() ? t('On') : t('Off'), id: this.eid('rain_delay') });
    const ids: Fact[] = [];
    const serial = dev?.identifiers?.find((i) => i[0] === 'rachio')?.[1];
    if (serial) ids.push({ k: t('Serial number'), v: serial });
    const mac = dev?.connections?.find((c) => c[0] === 'mac')?.[1];
    if (mac) ids.push({ k: t('MAC address'), v: mac.toUpperCase() });
    const url = dev?.configuration_url || 'https://app.rach.io';
    return html`<div class="menu">
      ${factsRow(facts, (eid) => this.moreInfo(eid), '')}
      ${ids.length ? factsRow(ids, undefined, '', true) : nothing}
      <div class="chips">
        <a class="chip" href=${url} target="_blank" rel="noopener noreferrer">${icon(mdiOpenInNew)}${t('Rachio app')}</a>
      </div>
      <div class="hint">
        ${t('Zones, schedules and their times are set in the Rachio app.')}
        ${!this.canPause() ? t('This controller can’t pause: only a 2nd generation Rachio or later can.') : ''}
      </div>
    </div>`;
  }

  static getConfigElement() {
    return document.createElement('rachio-3-card-editor');
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    return stubFor(hass, PLATFORMS, isController);
  }
}

