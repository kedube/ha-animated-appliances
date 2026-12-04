import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues } from 'lit';
import { mdiCamera, mdiClockEnd, mdiFilmstrip, mdiPause, mdiPlay, mdiProgressClock, mdiStop, mdiThermometer, mdiUpdate, mdiWifiOff, mdiLedOn } from '@mdi/js';
import { ApplianceCard, ICON_WARN, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { findDevices, type RoleSpecs } from '../../shared/discovery';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { icon } from '../../shared/controls';
import { stubFor } from '../../shared/stub';
import { approach } from '../../shared/demo';
import type { HomeAssistant } from '../../ha-types';
import { isAvailable } from '../../ha-types';
import { VB, printerStageStyles, renderPrinter, type ResinView, type ScreenView } from './render';
import { ResinStage } from './stage';
import { glAvailable, linearRgb, onRestore, type SceneState } from './gl';
import { saturnFixture } from './fixture';
import { BUILD_H, LIFT, PLATE_HOME, plateY, stageCam } from './model';
import { clockText, duration, entityDate, entityMinutes, factStyles, factsRow, measured, sentence, shortDuration, type Fact } from '../../shared/printer';

type Role =
  | 'status'
  | 'machine'
  | 'progress'
  | 'remaining'
  | 'elapsed'
  | 'end_time'
  | 'layer'
  | 'total_layers'
  | 'file'
  | 'error'
  | 'error_reason'
  | 'uv_temp'
  | 'vat_target'
  | 'vat_temp'
  | 'vat_heating'
  | 'film_max'
  | 'film'
  | 'pause'
  | 'resume'
  | 'stop'
  | 'firmware'
  | 'cover'
  | 'camera'
  | 'begin_time'
  | 'total_time'
  | 'memory'
  | 'usb'
  | 'sdcp'
  | 'video_conn'
  | 'video_max'
  | 'cloud_conn'
  | 'cloud_max'
  | 'ip';

export interface SaturnConfig extends BaseConfig {
  /** Layer height the print was sliced at (mm), for how tall it stands: 0.05 unless set. */
  layer_height?: number;
  /** The resin's colour ("#RRGGBB", or [r, g, b] from the editor's colour picker), for the print: ELEGOO's grey unless set. */
  resin_color?: string | [number, number, number];
}

/** What the printer is doing, as far as Home Assistant can tell. */
type Phase = 'missing' | 'offline' | 'idle' | 'preparing' | 'printing' | 'paused' | 'stopping' | 'stopped' | 'finished';

/** The Elegoo integration (danielcherubini/elegoo-homeassistant). */
const PLATFORMS = ['elegoo_printer'];

/** An ELEGOO resin printer's device. */
export function isElegooResin(d: { manufacturer: string; model: string; name: string; modelId: string }): boolean {
  return /elegoo/.test(d.manufacturer) && /saturn|mars|jupiter/.test(`${d.model} ${d.name}`);
}

/** ELEGOO's standard grey resin. */
const DEFAULT_RESIN = '#8a8f96';

/**
 * A layer, as the card plays it while the printer prints (Home Assistant
 * hears of the printer's lifting and dropping only now and then): the
 * exposure, the lift off the film, a pause, the drop back (seconds).
 */
const CYCLE = { expose: 1.7, lift: 0.9, hold: 0.25, drop: 0.9, settle: 0.25 };
const CYCLE_T = CYCLE.expose + CYCLE.lift + CYCLE.hold + CYCLE.drop + CYCLE.settle;

/** How fast the platform moves when it goes somewhere (mm/s). */
const Z_SPEED = 18;

/** What a print error means (the integration's names for them are terse). */
const PRINT_ERRORS: Record<string, string> = {
  check: "The print file failed its checksum: it may be corrupt. Send it again.",
  fileio: "The printer couldn't read the print file.",
  invalid_resolution: "The print file's resolution doesn't match this printer's screen: slice it for the Saturn 4 Ultra 16K.",
  unknown_format: "The printer doesn't recognise the print file's format.",
  unknown_model: 'The print file was sliced for another printer.',
};

const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

export class ElegooSaturnCard extends ApplianceCard<Role, SaturnConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    css`${unsafeCSS(printerStageStyles)}`,
    css`
      :host {
        --aa-accent: #7b5cff;
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
      .hero .cap2 .part {
        white-space: nowrap;
      }
      .hero .cap2.name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      @container (max-width: 400px) {
        .hero .cap2 .part {
          display: block;
        }
        .hero .cap2 .part::first-letter {
          text-transform: uppercase;
        }
        .hero .cap2 .sep {
          display: none;
        }
      }
      .chip.confirm {
        background: color-mix(in srgb, var(--aa-error) 18%, transparent);
      }
    `,
    factStyles,
  ];

  protected readonly primaryRole = 'status' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = 'Saturn 4 Ultra 16K';
  protected readonly roleSpecs: RoleSpecs<Role> = {
    status: { domains: ['sensor'], keys: ['print_status'], patterns: [/_print_status$/], platforms: PLATFORMS },
    machine: { domains: ['sensor'], keys: ['current_status'], patterns: [/_current_status$/] },
    progress: { domains: ['sensor'], patterns: [/_percent_complete$/], names: [/percent complete$/i] },
    remaining: { domains: ['sensor'], patterns: [/_remaining_print_time$/], names: [/remaining print time$/i] },
    elapsed: { domains: ['sensor'], patterns: [/_current_print_time$/], names: [/current print time$/i] },
    end_time: { domains: ['sensor'], patterns: [/_end_time$/], deviceClasses: ['timestamp'] },
    layer: { domains: ['sensor'], patterns: [/_current_layer$/], names: [/current layer$/i] },
    total_layers: { domains: ['sensor'], patterns: [/_total_layers$/], names: [/total layers$/i] },
    file: { domains: ['sensor'], patterns: [/_file_name$/], names: [/file name$/i] },
    error: { domains: ['sensor'], keys: ['print_error'], patterns: [/_print_error$/] },
    error_reason: { domains: ['sensor'], keys: ['error_status_reason'], patterns: [/_error_status_reason$/, /_print_error_reason$/] },
    uv_temp: { domains: ['sensor'], patterns: [/_uv_led_temp$/], names: [/uv led temp$/i] },
    // the target first: its id ends like the vat's own temperature's
    vat_target: { domains: ['sensor'], patterns: [/_target_vat_temp$/], names: [/target vat temp$/i] },
    vat_temp: { domains: ['sensor'], patterns: [/_vat_temp$/], names: [/vat temp$/i], deviceClasses: ['temperature'] },
    vat_heating: { domains: ['binary_sensor'], patterns: [/_vat_heating$/], names: [/vat heating$/i] },
    film_max: { domains: ['sensor'], patterns: [/_release_film_max$/], names: [/release film max$/i] },
    film: { domains: ['sensor'], patterns: [/_release_film$/], names: [/release film$/i] },
    pause: { domains: ['button'], patterns: [/_pause_print$/] },
    resume: { domains: ['button'], patterns: [/_resume_print$/] },
    stop: { domains: ['button'], patterns: [/_stop_print$/] },
    firmware: { domains: ['binary_sensor', 'update'], patterns: [/_firmware_update_available$/, /_firmware$/], deviceClasses: ['update', 'firmware'] },
    cover: { domains: ['image'], patterns: [/_cover_image$/] },
    camera: { domains: ['camera'], patterns: [/_chamber_camera$/, /_camera$/] },
    begin_time: { domains: ['sensor'], patterns: [/_begin_time$/], names: [/begin time$/i], deviceClasses: ['timestamp'] },
    total_time: { domains: ['sensor'], patterns: [/_total_print_time$/], names: [/total print time$/i] },
    // its storage and its connections
    memory: { domains: ['sensor'], patterns: [/_remaining_memory$/], names: [/remaining memory$/i] },
    usb: { domains: ['binary_sensor'], patterns: [/_usb_disk_status$/], names: [/usb disk status$/i] },
    sdcp: { domains: ['binary_sensor'], patterns: [/_sdcp_status$/], names: [/sdcp status$/i] },
    video_conn: { domains: ['sensor'], patterns: [/_video_stream_connected$/], names: [/video stream connected$/i] },
    video_max: { domains: ['sensor'], patterns: [/_video_stream_max$/], names: [/video stream max$/i] },
    cloud_conn: { domains: ['sensor'], patterns: [/_cloud_services_connected$/], names: [/cloud services connected$/i] },
    cloud_max: { domains: ['sensor'], patterns: [/_max_cloud_services$/], names: [/max cloud services$/i] },
    ip: { domains: ['sensor'], patterns: [/_ip_address$/], names: [/ip address$/i] },
  };

  private stage?: ResinStage;
  private unRestore?: () => void;
  private ro?: ResizeObserver;
  /** The plate's underside as drawn (mm above the floor), eased toward where the print puts it. */
  private plate?: number;
  private lastDraft = 0;
  /** Where we are in the layer being played (s). */
  private cycle = 0;
  private glowAt = -1;
  /** Stop asks twice. */
  private stopArmed = 0;

  static getConfigElement() {
    return document.createElement('elegoo-saturn-4-ultra-card-editor');
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    return stubFor(hass, PLATFORMS, isElegooResin);
  }

  getCardSize(): number {
    return 9;
  }

  protected demoFixture() {
    return saturnFixture({ simulate: true });
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    const all = findDevices(h, PLATFORMS, isElegooResin);
    // a Saturn 4 Ultra first, if there are several printers
    return all.find((id) => /saturn 4 ultra/i.test(`${h.devices?.[id]?.model ?? ''}`)) ?? all[0];
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unRestore?.();
    this.unRestore = undefined;
    this.ro?.disconnect();
    this.ro = undefined;
    this.stage = undefined;
  }

  // ---- what it's doing ---------------------------------------------------------------------------

  private phase(): Phase {
    const e = this.ent('status');
    if (!e) return 'missing';
    if (!isAvailable(e)) return 'offline';
    const layer = this.num('layer') ?? 0;
    switch (e.state) {
      case 'printing':
      case 'lifting':
      case 'printing_recovery':
        return 'printing';
      case 'dropping':
        return layer > 0 ? 'printing' : 'preparing';
      case 'homing':
      case 'file_checking':
      case 'loading':
      case 'preheating':
      case 'leveling':
      case 'recovery':
        return 'preparing';
      case 'pausing':
      case 'paused':
        return 'paused';
      case 'stopping':
        return 'stopping';
      case 'stopped':
        return 'stopped';
      case 'complete':
        return 'finished';
      default:
        return 'idle';
    }
  }

  /** The print status's own words for where it is ("Preheating"), as Home Assistant translates them. */
  private stageName(): string | undefined {
    const e = this.ent('status');
    if (!e || !isAvailable(e)) return undefined;
    const f = this.h?.formatEntityState?.(e);
    return f && f !== e.state ? f : sentence(e.state);
  }

  /** What the machine is busy with when it isn't printing (an exposure test, a self-check…). */
  private machineTask(): string | undefined {
    const e = this.ent('machine');
    if (!e || !isAvailable(e) || e.state === 'idle' || e.state === 'printing' || e.state === 'stopped') return undefined;
    const f = this.h?.formatEntityState?.(e);
    return f && f !== e.state ? f : sentence(e.state);
  }

  private layerH(): number {
    const lh = Number(this._config?.layer_height);
    return Number.isFinite(lh) && lh > 0.005 && lh < 0.5 ? lh : 0.05;
  }

  /** The print's full height and how much of it is printed (mm). */
  private heights(): { full: number; done: number } {
    const total = this.num('total_layers') ?? 0;
    let lh = this.layerH();
    if (total * lh > BUILD_H - 30) lh = (BUILD_H - 30) / total;
    const full = total > 0 ? total * lh : 60;
    const p = this.phase();
    if (p === 'finished') return { full, done: full };
    const layer = this.num('layer');
    if (layer !== undefined) return { full, done: Math.min(full, layer * lh) };
    const pct = this.num('progress') ?? 0;
    return { full, done: (full * pct) / 100 };
  }

  /** Where the plate's underside belongs (mm above the floor, before the layer's lift), and whether a print hangs from it. */
  private plateTarget(): { y: number; print: boolean } {
    const p = this.phase();
    const { done } = this.heights();
    const top = plateY(BUILD_H - 4);
    switch (p) {
      case 'printing':
        return { y: plateY(done), print: done > 0.05 };
      case 'preparing': {
        // it waits up high while the vat warms and the file's checked, then goes down to the film
        const s = this.st('status');
        return { y: s === 'preheating' || s === 'file_checking' || s === 'loading' ? plateY(PLATE_HOME) : plateY(0), print: false };
      }
      case 'paused':
      case 'stopping':
      case 'stopped':
        return { y: top, print: done > 0.05 };
      case 'finished':
        return { y: top, print: true };
      default:
        return { y: plateY(PLATE_HOME), print: false };
    }
  }

  /** The layer being played: the lift above the film (mm) and whether the UV is on. */
  private layerState(): { lift: number; uv: number } {
    if (this.phase() !== 'printing' || !this.animationsEnabled) return { lift: 0, uv: 0 };
    let t = this.cycle;
    if (t < CYCLE.expose) {
      // the light comes on and goes off quickly
      return { lift: 0, uv: Math.min(1, t / 0.12, (CYCLE.expose - t) / 0.12) };
    }
    t -= CYCLE.expose;
    if (t < CYCLE.lift) return { lift: LIFT * ease(t / CYCLE.lift), uv: 0 };
    t -= CYCLE.lift;
    if (t < CYCLE.hold) return { lift: LIFT, uv: 0 };
    t -= CYCLE.hold;
    if (t < CYCLE.drop) return { lift: LIFT * (1 - ease(t / CYCLE.drop)), uv: 0 };
    return { lift: 0, uv: 0 };
  }

  private resinColor(): string {
    const c = this._config?.resin_color;
    if (Array.isArray(c) && c.length === 3 && c.every((v) => Number.isFinite(Number(v)))) {
      return `#${c.map((v) => Math.max(0, Math.min(255, Math.round(Number(v)))).toString(16).padStart(2, '0')).join('')}`;
    }
    return typeof c === 'string' && /^#?[0-9a-f]{6}$/i.test(c.trim()) ? `#${c.trim().replace('#', '')}` : DEFAULT_RESIN;
  }

  /** A duration sensor's value in minutes, whatever unit Home Assistant shows it in. */
  private minutes(role: 'remaining' | 'elapsed' | 'total_time'): number | undefined {
    return entityMinutes(this.ent(role));
  }

  // ---- header ------------------------------------------------------------------------------------

  protected hasPower(): boolean {
    const p = this.phase();
    return p === 'printing' || p === 'preparing' ? this.pressable('pause') : p === 'paused' ? this.pressable('resume') : false;
  }

  protected isOn(): boolean {
    const p = this.phase();
    return p === 'printing' || p === 'preparing';
  }

  protected powerIcon(on: boolean): string {
    return on ? mdiPause : mdiPlay;
  }

  protected powerLabel(on: boolean): string {
    return on ? 'Pause print' : 'Resume print';
  }

  protected togglePower(): void {
    this.press(this.isOn() ? 'pause' : 'resume');
  }

  /** A button entity's state is when it was last pressed, `unknown` if never: only `unavailable` means it can't be pressed now. */
  private pressable(role: 'pause' | 'resume' | 'stop'): boolean {
    const s = this.st(role);
    return s !== undefined && s !== 'unavailable';
  }

  private press(role: 'pause' | 'resume' | 'stop'): void {
    const id = this.eid(role);
    if (!id) return;
    this.setPending('job', role, 8000);
    void this.call('button', 'press', { entity_id: id });
  }

  protected statusText(): string {
    const p = this.phase();
    const pct = this.num('progress');
    switch (p) {
      case 'missing':
        return 'Not found';
      case 'offline':
        return 'Offline';
      case 'printing':
        return `Printing${pct !== undefined ? ` · ${this.fmt(pct, 0)} %` : ''}`;
      case 'preparing':
        return this.stageName() ?? 'Preparing';
      case 'paused':
        return this.stageName() ?? 'Paused';
      case 'stopping':
        return 'Stopping';
      case 'stopped':
        return 'Stopped';
      case 'finished':
        return 'Finished';
      default:
        return this.machineTask() ?? 'Idle';
    }
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    const p = this.phase();
    if (p === 'offline') {
      out.push({ icon: mdiWifiOff, tone: 'warn', text: "Home Assistant can't reach the printer: it's switched off or off the network." });
      return out;
    }
    const err = this.st('error');
    if (err && err !== 'none' && err !== 'unknown' && err !== 'unavailable') {
      out.push({ icon: ICON_WARN, tone: 'error', text: PRINT_ERRORS[err] ?? `Print error: ${sentence(err)}.` });
    }
    const why = this.ent('error_reason');
    if (why && isAvailable(why) && why.state !== 'ok' && why.state !== 'unknown') {
      const f = this.h?.formatEntityState?.(why);
      out.push({ icon: ICON_WARN, tone: 'warn', text: `${f && f !== why.state ? f : sentence(why.state)}.` });
    }
    const used = this.num('film');
    const max = this.num('film_max');
    if (used !== undefined && max && used >= max * 0.9) {
      out.push({
        icon: mdiFilmstrip,
        tone: used >= max ? 'warn' : 'info',
        text: `The release film has made ${this.fmt(used)} of its ${this.fmt(max)} layers: ${used >= max ? 'replace it' : 'have a new one ready'}.`,
      });
    }
    if (this.isTrue('firmware')) {
      const fw = this.firmware();
      out.push({
        icon: mdiUpdate,
        tone: 'info',
        text: fw.next ? `Firmware ${fw.next} is available for the printer${fw.now ? ` (it has ${fw.now})` : ''}.` : 'A firmware update is available for the printer.',
      });
    }
    return out;
  }

  // ---- readouts ----------------------------------------------------------------------------------

  private temp(role: 'vat_temp' | 'uv_temp' | 'vat_target'): [string, string] {
    const v = this.num(role);
    const u = this.attr<string>(role, 'unit_of_measurement') ?? '°C';
    return [this.fmt(v, 0), u];
  }

  private endClock(): string | undefined {
    const e = this.ent('end_time');
    if (!e || !isAvailable(e)) return undefined;
    const d = new Date(e.state);
    if (Number.isNaN(d.getTime())) return undefined;
    const lang = this.h?.locale?.language || undefined;
    const tz = this.h?.config?.time_zone;
    try {
      return d.toLocaleTimeString(lang, { hour: 'numeric', minute: '2-digit', ...(tz ? { timeZone: tz } : {}) });
    } catch {
      return d.toLocaleTimeString();
    }
  }

  protected stats(): StatItem[] {
    const out: StatItem[] = [];
    const p = this.phase();
    const job = p === 'printing' || p === 'paused' || p === 'preparing';
    if (this.ent('progress')) {
      const layer = this.num('layer');
      const total = this.num('total_layers');
      out.push({
        key: 'progress',
        label: 'Progress',
        icon: mdiProgressClock,
        value: p === 'idle' ? '—' : this.fmt(p === 'finished' ? 100 : this.num('progress'), 0),
        unit: p === 'idle' ? undefined : '%',
        // a resin print runs to thousands of layers: kept short enough for a narrow tile
        sub: total && p !== 'idle' ? `Layer ${this.fmt(layer, 0)}${total >= 1000 ? '/' : ' of '}${this.fmt(total, 0)}` : undefined,
        entity: this.eid('progress'),
      });
    }
    if (this.ent('remaining')) {
      const left = this.minutes('remaining');
      const end = this.endClock();
      out.push({
        key: 'remaining',
        label: 'Time left',
        icon: mdiClockEnd,
        value: job && left !== undefined ? duration(left) : '—',
        sub: job && end ? `Done at ${end}` : p === 'finished' && end ? `Finished ${end}` : undefined,
        entity: this.eid('remaining'),
      });
    }
    if (this.ent('vat_temp')) {
      const [v, u] = this.temp('vat_temp');
      const t = this.num('vat_target');
      out.push({
        key: 'vat',
        label: 'Vat',
        icon: mdiThermometer,
        value: v,
        unit: u,
        sub: this.isTrue('vat_heating') ? `Heating${t ? ` to ${this.fmt(t, 0)} ${u}` : ''}` : t ? `Target ${this.fmt(t, 0)} ${u}` : undefined,
        entity: this.eid('vat_temp'),
      });
    }
    if (this.ent('uv_temp')) {
      const [v, u] = this.temp('uv_temp');
      out.push({ key: 'uv', label: 'UV light', icon: mdiLedOn, value: v, unit: u, entity: this.eid('uv_temp') });
    }
    if (this.ent('film')) {
      const used = this.num('film');
      const max = this.num('film_max');
      out.push({
        key: 'film',
        label: 'Release film',
        icon: mdiFilmstrip,
        value: max && used !== undefined ? this.fmt(Math.min(100, (used / max) * 100), 0) : this.fmt(used, 0),
        unit: max && used !== undefined ? '% used' : 'layers',
        sub: max && used !== undefined ? `${this.fmt(used, 0)} of ${this.fmt(max, 0)}` : undefined,
        entity: this.eid('film'),
      });
    }
    return out;
  }

  // ---- controls ----------------------------------------------------------------------------------

  protected renderControls() {
    const p = this.phase();
    const job = p === 'printing' || p === 'preparing' || p === 'paused';
    const pend = this.pending<string | undefined>('job', undefined);
    const armed = Date.now() - this.stopArmed < 4000;
    const cam = this.eid('camera') && !this._config?.demo;
    const chips = (job && (this.eid('pause') || this.eid('resume') || this.eid('stop'))) || cam;
    return html`${chips ? this.renderChips(p, job, pend, armed, !!cam) : nothing}${this.renderFacts()}`;
  }

  private renderChips(p: Phase, job: boolean, pend: string | undefined, armed: boolean, cam: boolean) {
    return html`<div class="chips">
      ${job
        ? html`${p === 'paused'
            ? this.eid('resume')
              ? html`<button class="chip on" ?disabled=${!this.pressable('resume') || pend === 'resume'} @click=${() => this.press('resume')}>${icon(mdiPlay)} Resume</button>`
              : nothing
            : this.eid('pause')
              ? html`<button class="chip" ?disabled=${!this.pressable('pause') || pend === 'pause'} @click=${() => this.press('pause')}>${icon(mdiPause)} Pause</button>`
              : nothing}
          ${this.eid('stop')
            ? html`<button
                class="chip ${armed ? 'confirm' : ''}"
                ?disabled=${!this.pressable('stop')}
                title="Stop the print (it can't be resumed)"
                @click=${() => {
                  if (Date.now() - this.stopArmed < 4000) {
                    this.stopArmed = 0;
                    this.press('stop');
                  } else {
                    this.stopArmed = Date.now();
                    this.requestUpdate();
                    setTimeout(() => this.requestUpdate(), 4100);
                  }
                }}
              >
                ${icon(mdiStop)} ${armed ? 'Tap again to stop' : 'Stop'}
              </button>`
            : nothing}`
        : nothing}
      ${cam ? html`<button class="chip" @click=${() => this.moreInfo(this.eid('camera'))}>${icon(mdiCamera)} Camera</button>` : nothing}
    </div>`;
  }

  /** The firmware the printer has (the update entity's or sensor's, else the device's) and a newer one, if any. */
  private firmware(): { now?: string; next?: string } {
    const a = this.ent('firmware')?.attributes ?? {};
    const str = (v: unknown) => (typeof v === 'string' && v.trim() && v !== 'unknown' ? v.trim() : undefined);
    const now = str(a.installed_version) ?? str(a.current_version) ?? (this.deviceId ? str(this.h?.devices?.[this.deviceId]?.sw_version) : undefined);
    const next = str(a.latest_version);
    return { now, next: next && next !== now ? next : undefined };
  }

  /** "1 of 4", or the count alone when the printer doesn't say how many it allows. */
  private ofMax(n: 'video_conn' | 'cloud_conn', max: 'video_max' | 'cloud_max'): string | undefined {
    const v = this.num(n);
    if (v === undefined) return undefined;
    const m = this.num(max);
    return m !== undefined && m > 0 ? `${this.fmt(v, 0)} of ${this.fmt(m, 0)}` : this.fmt(v, 0);
  }

  /** The job's times, the firmware, the storage and the connections, each opening its entity. */
  private renderFacts() {
    const p = this.phase();
    const items: Fact[] = [];
    const add = (k: string, v: string | undefined, id?: string) => v && items.push({ k, v, id });
    if (p === 'printing' || p === 'paused' || p === 'preparing' || p === 'finished' || p === 'stopping' || p === 'stopped') {
      add('Started', clockText(this.h, entityDate(this.ent('begin_time')), true), this.eid('begin_time'));
      const el = this.minutes('elapsed');
      if (el !== undefined && el > 0) add('Elapsed', duration(el), this.eid('elapsed'));
      const tot = this.minutes('total_time');
      if (tot !== undefined && tot > 0) add('Total print time', duration(tot), this.eid('total_time'));
    }
    add('Firmware', this.firmware().now, this.eid('firmware'));
    const mem = measured(this.ent('memory'), {}, 1);
    if (mem) add('Free storage', `${this.fmt(mem.value, mem.value >= 100 ? 0 : 1)}${mem.unit ? ` ${mem.unit}` : ''}`, this.eid('memory'));
    const usb = this.ent('usb');
    if (usb && isAvailable(usb)) add('USB drive', usb.state === 'on' ? 'Plugged in' : 'None', usb.entity_id);
    const sdcp = this.ent('sdcp');
    if (sdcp && isAvailable(sdcp)) add('SDCP', sdcp.state === 'on' ? 'Connected' : 'Not connected', sdcp.entity_id);
    add('Camera viewers', this.ofMax('video_conn', 'video_max'), this.eid('video_conn'));
    add('Cloud connections', this.ofMax('cloud_conn', 'cloud_max'), this.eid('cloud_conn'));
    const ip = this.ent('ip');
    if (ip && isAvailable(ip) && ip.state && ip.state !== 'unknown') add('IP address', ip.state, ip.entity_id);
    return factsRow(items, this._config?.demo ? undefined : (id) => this.moreInfo(id));
  }

  // ---- stage ---------------------------------------------------------------------------------------

  private screen(): ScreenView | undefined {
    const p = this.phase();
    if (p === 'missing' || p === 'offline') return undefined;
    const left = this.minutes('remaining');
    const layer = this.num('layer');
    const total = this.num('total_layers');
    const cover = this.ent('cover');
    const pic = cover && isAvailable(cover) ? (cover.attributes.entity_picture as string | undefined) : undefined;
    const [vt, vu] = this.temp('vat_temp');
    const mode: ScreenView['mode'] =
      p === 'printing' ? 'printing' : p === 'preparing' ? 'preparing' : p === 'paused' ? 'paused' : p === 'finished' ? 'done' : p === 'stopped' || p === 'stopping' ? 'stopped' : 'home';
    return {
      mode,
      pct: this.num('progress'),
      layer: total ? `${this.fmt(layer, 0)}/${this.fmt(total, 0)}` : undefined,
      left: left !== undefined ? shortDuration(left) : undefined,
      file: this.st('file') || undefined,
      stage: p === 'preparing' ? this.stageName() : undefined,
      cover: pic,
      resin: this.resinColor(),
      temp: this.ent('vat_temp') && vt !== '—' ? `${vt}${vu}` : undefined,
    };
  }

  private view(): ResinView {
    return { cam: stageCam(), dark: this.dark, screen: this.screen() };
  }

  protected renderStage() {
    return renderPrinter(this.view(), this.uid, glAvailable());
  }

  protected renderOverlay() {
    if (!this.ent('status')) return nothing;
    const p = this.phase();
    const pct = this.num('progress');
    const left = this.minutes('remaining');
    const end = this.endClock();
    const layer = this.num('layer');
    const total = this.num('total_layers');
    const file = this.st('file');
    let big: unknown;
    let cls = '';
    let cap = '';
    // The second line: short phrases, run together on wide cards and one
    // under the other on narrow ones; or the file's name, cut short.
    let cap2: string[] = [];
    switch (p) {
      case 'printing':
        big = html`${this.fmt(pct, 0)}<span class="u">%</span>`;
        cap = total ? `Layer ${this.fmt(layer, 0)} of ${this.fmt(total, 0)}` : 'Printing';
        cap2 = [left !== undefined ? `${duration(left)} left` : '', end ? `done ${end}` : ''].filter(Boolean);
        break;
      case 'preparing':
        big = 'Preparing';
        cap = this.stageName() ?? 'Getting ready';
        break;
      case 'paused':
        big = 'Paused';
        cap = pct !== undefined ? `${this.fmt(pct, 0)} %${total ? ` · layer ${this.fmt(layer, 0)} of ${this.fmt(total, 0)}` : ''}` : 'Paused';
        break;
      case 'stopping':
      case 'stopped':
        big = p === 'stopping' ? 'Stopping' : 'Stopped';
        cls = 'dim';
        cap = pct !== undefined ? `At ${this.fmt(pct, 0)} %` : 'Stopped';
        break;
      case 'finished':
        big = 'Done';
        cap = end ? `Finished ${end}` : 'Finished';
        break;
      case 'offline':
        big = 'Offline';
        cls = 'dim';
        cap = 'Out of reach';
        break;
      default: {
        big = 'Idle';
        const task = this.machineTask();
        cap = task ?? 'Ready to print';
        const [vt, vu] = this.temp('vat_temp');
        cap2 = this.ent('vat_temp') && vt !== '—' ? [`Vat ${vt} ${vu}`] : [];
      }
    }
    const name = p !== 'printing' && p !== 'idle' && p !== 'offline' && file ? file : undefined;
    return html`<div class="hero left">
      <div class="big ${cls}">${big}</div>
      <div class="cap">${cap}</div>
      ${name
        ? html`<div class="cap2 name">${name}</div>`
        : cap2.length
          ? html`<div class="cap2">${cap2.map((t, i) => html`${i ? html`<span class="sep"> · </span>` : nothing}<span class="part">${t}</span>`)}</div>`
          : nothing}
    </div>`;
  }

  protected handleStageTap(): boolean {
    const tap = this._config?.stage_tap ?? 'more-info';
    if (tap !== 'more-info' || !this.eid('camera')) return false;
    this.moreInfo(this.eid('camera'));
    return true;
  }

  // ---- animation ------------------------------------------------------------------------------------

  private sceneState(): SceneState {
    const { full, done } = this.heights();
    const t = this.plateTarget();
    // the print as drawn grows in steps, so the platform's picture is drawn again only now and then
    const shown = t.print ? Math.max(0.4, Math.round(done / 0.4) * 0.4) : 0;
    return {
      dark: this.dark,
      plateY: this.plate ?? t.y,
      printH: shown,
      printTotal: full,
      print: t.print,
      resin: linearRgb(this.resinColor(), [0.26, 0.28, 0.3]),
    };
  }

  protected wantsAnimation(): boolean {
    const t = this.plateTarget().y;
    return this.phase() === 'printing' || (this.plate !== undefined && Math.abs(this.plate - t) > 0.01) || this.glowAt > 0;
  }

  protected onFrame(dt: number, now: number): void {
    const cam = stageCam();
    const target = this.plateTarget().y;
    const printing = this.phase() === 'printing';
    let uv = 0;
    if (printing) this.cycle = (this.cycle + dt) % CYCLE_T;
    const base = this.plate ?? target;
    if (printing && Math.abs(base - target) < LIFT + 1.5) {
      // at the film: play the layer
      const ls = this.layerState();
      this.plate = target + ls.lift;
      uv = ls.uv;
    } else {
      this.plate = approach(base, target, Z_SPEED, dt);
      if (printing && Math.abs(this.plate - target) < LIFT + 1.5) this.cycle = CYCLE.expose + CYCLE.lift + CYCLE.hold;
    }
    // on the move, the stage draws the platform's picture again once it has gone far from where it was drawn
    if (Math.abs(this.plate - target) > LIFT + 1.5 && now - this.lastDraft > 100) {
      this.lastDraft = now;
      this.paint();
    }
    this.stage?.plate(cam, this.plate);
    this.setGlow(uv);
  }

  private setGlow(v: number): void {
    const a = Math.round(v * 100) / 100;
    if (a === this.glowAt) return;
    this.glowAt = a;
    const g = this.renderRoot.querySelector<SVGElement>('svg.el-glow');
    if (g) g.style.opacity = String(a * (this.dark ? 0.75 : 0.62));
  }

  private paint(): void {
    this.stage?.paint(stageCam(), this.sceneState());
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    // Without animation (or before the first frame), draw everything where it belongs.
    if (!this.animationsEnabled || this.plate === undefined) this.plate = this.plateTarget().y;
    if (this.phase() !== 'printing') this.cycle = 0;
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    const redraw = () => {
      this.paint();
      this.stage?.plate(stageCam(), this.plate ?? this.plateTarget().y);
      this.glowAt = -1;
      this.setGlow(this.layerState().uv);
    };
    if (!this.stage) {
      this.stage = new ResinStage(this.renderRoot);
      this.unRestore = onRestore(() => {
        this.stage?.reset();
        redraw();
      });
      const cv = this.renderRoot.querySelector('canvas.el-obj');
      if (cv && typeof ResizeObserver !== 'undefined') {
        this.ro = new ResizeObserver(() => redraw());
        this.ro.observe(cv);
      }
    }
    redraw();
  }
}

