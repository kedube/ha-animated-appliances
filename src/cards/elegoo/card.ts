import { css, html, nothing, svg, unsafeCSS } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import {
  mdiCamera,
  mdiClockEnd,
  mdiFilmstrip,
  mdiLanConnect,
  mdiOpenInNew,
  mdiPause,
  mdiPlay,
  mdiProgressClock,
  mdiStethoscope,
  mdiStop,
  mdiThermometer,
  mdiUpdate,
  mdiWifiOff,
  mdiLedOn,
} from '@mdi/js';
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
import { statistics, type StatRow } from '../../shared/stats';
import { msg, t, tn, tx } from '../../i18n';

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
  | 'ip'
  | 'mac'
  | 'url'
  | 'task'
  | 'layers_left'
  | 'uv_max';

export interface SaturnConfig extends BaseConfig {
  /** Layer height the print was sliced at (mm), for how tall it stands: 0.05 unless set. */
  layer_height?: number;
  /** The resin's colour ("#RRGGBB", or [r, g, b] from the editor's colour picker), for the print: ELEGOO's grey unless set. */
  resin_color?: string | [number, number, number];
  /** Hours of the vat's and the UV light's temperatures in the chart: 24 unless set, 0 hides it. */
  history_hours?: number;
  /** Play the camera on the card whenever it's on screen, not only once Camera is tapped. */
  live_camera?: boolean;
}

/** A temperature over the chart's hours: when (ms) and how warm, in the unit its sensor shows. */
type Series = Array<[number, number]>;

/** The chart's lines: the vat, its target (only while it has one) and the UV light. */
interface TempHistory {
  at: number;
  key: string;
  rows: Record<string, StatRow[]>;
}

/** The hour and minute in a time zone (Home Assistant's, which needn't be the browser's), with each zone's formatter made once. */
const clockFormats = new Map<string, Intl.DateTimeFormat>();
function zoneClock(t: number, timeZone?: string): { hour: number; minute: number } {
  const key = timeZone ?? '';
  let f = clockFormats.get(key);
  if (!f) {
    try {
      f = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hourCycle: 'h23', ...(timeZone ? { timeZone } : {}) });
    } catch {
      f = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
    }
    clockFormats.set(key, f);
  }
  const parts = f.formatToParts(t);
  const n = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return { hour: n('hour') % 24, minute: n('minute') };
}

/** A transparent pixel: what the camera's picture shows when it isn't playing, which ends its stream. */
const NO_PICTURE = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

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
  check: msg("The print file failed its checksum: it may be corrupt. Send it again."),
  fileio: msg("The printer couldn't read the print file."),
  invalid_resolution: msg("The print file's resolution doesn't match this printer's screen: slice it for the Saturn 4 Ultra 16K."),
  unknown_format: msg("The printer doesn't recognise the print file's format."),
  unknown_model: msg('The print file was sliced for another printer.'),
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
      a.chip {
        text-decoration: none;
      }
      /* the menu under the details: the printer's diagnostics */
      .menu {
        display: grid;
        gap: 14px;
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
      .addr {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .addr input {
        flex: 1;
        /* its intrinsic width would otherwise set the row's least width, wider than a narrow card */
        width: 0;
        min-width: 0;
        height: 36px;
        box-sizing: border-box;
        padding: 0 12px;
        border-radius: 12px;
        border: 1px solid var(--aa-hairline);
        background: var(--aa-surface);
        color: var(--aa-fg);
        font: inherit;
        font-size: 0.84rem;
        font-variant-numeric: tabular-nums;
      }
      .addr input:focus {
        outline: 2px solid color-mix(in srgb, var(--aa-accent) 60%, transparent);
        outline-offset: 1px;
      }
      .addr input[disabled] {
        opacity: 0.45;
      }
      /* the camera, playing under the printer */
      .live {
        position: relative;
        margin: 0 8px 8px;
        border-radius: 12px;
        overflow: hidden;
        background: #000;
      }
      .live img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      .live .note {
        position: absolute;
        inset: 0;
        display: grid;
        place-content: center;
        justify-items: center;
        gap: 10px;
        padding: 12px;
        text-align: center;
        font-size: 0.8rem;
        line-height: 1.35;
        color: #fff;
        background: rgba(0, 0, 0, 0.55);
      }
      .live .note .chip {
        color: #fff;
        background: rgba(255, 255, 255, 0.16);
      }
      .live .note .chip svg {
        color: #fff;
      }
      /* the temperatures over the last hours: the vat's (and its target) and the UV light's */
      .temps {
        --c-vat: #f47230;
        --c-uv: #6a4ce2;
      }
      .temps.dark {
        --c-vat: #e76624;
        --c-uv: #9887ef;
      }
      .temps .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 14px;
        font-size: 0.78rem;
        color: var(--aa-fg2);
      }
      .temps .key {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;
      }
      .temps .key i,
      .temps .tip i {
        flex: none;
        width: 14px;
        height: 2px;
        border-radius: 1px;
        background: var(--c);
      }
      .temps .key b {
        color: var(--aa-fg);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .plot {
        position: relative;
        height: 112px;
        /* the y-axis's labels on the left, the latest values' dots on the right */
        margin: 8px 6px 20px 34px;
        touch-action: pan-y;
        outline: none;
        cursor: crosshair;
      }
      .plot:focus-visible {
        outline: 2px solid color-mix(in srgb, var(--aa-accent) 60%, transparent);
        outline-offset: 4px;
        border-radius: 4px;
      }
      .plot svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .plot .grid {
        stroke: var(--aa-hairline);
        stroke-width: 1;
        vector-effect: non-scaling-stroke;
      }
      .plot .ln {
        fill: none;
        stroke-width: 2;
        stroke-linejoin: round;
        stroke-linecap: round;
        vector-effect: non-scaling-stroke;
      }
      .plot .yl,
      .plot .xl {
        position: absolute;
        font-size: 0.68rem;
        color: var(--aa-fg2);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        pointer-events: none;
      }
      .plot .yl {
        right: calc(100% + 6px);
        transform: translateY(-50%);
      }
      .plot .xl {
        top: calc(100% + 5px);
        transform: translateX(-50%);
      }
      .plot .dot {
        position: absolute;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--c);
        box-shadow: 0 0 0 2px var(--ha-card-background, var(--card-background-color, #fff));
        transform: translate(-50%, -50%);
        pointer-events: none;
      }
      .plot .xhair {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 1px;
        background: var(--aa-fg2);
        opacity: 0.6;
        pointer-events: none;
      }
      .plot .tip {
        position: absolute;
        top: 0;
        display: grid;
        gap: 3px;
        padding: 6px 9px;
        border-radius: 10px;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.22);
        font-size: 0.74rem;
        color: var(--aa-fg2);
        white-space: nowrap;
        pointer-events: none;
        z-index: 1;
      }
      .plot .tip.right {
        transform: translateX(8px);
      }
      .plot .tip.left {
        transform: translateX(calc(-100% - 8px));
      }
      .plot .tip span {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .plot .tip b {
        color: var(--aa-fg);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .temps .empty {
        font-size: 0.78rem;
        color: var(--aa-fg2);
      }
    `,
    factStyles,
  ];

  protected readonly primaryRole = 'status' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Saturn 4 Ultra 16K');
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
    // The update entity outscores the binary sensor (its device class counts, the sensor's doesn't), else they tie and the
    // first registered wins: the update entity's installed version is the printer's own, while the binary sensor holds
    // the integration's check, run every 12 hours, and goes on offering an update for up to 12 hours after it's installed.
    firmware: { domains: ['binary_sensor', 'update'], patterns: [/_firmware_update_available$/, /_firmware$/], deviceClasses: ['firmware'] },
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
    mac: { domains: ['sensor'], patterns: [/_mac_address$/], names: [/mac address$/i] },
    url: { domains: ['sensor'], patterns: [/_printer_url$/], names: [/printer url$/i] },
    task: { domains: ['sensor'], patterns: [/_task_id$/], names: [/task id$/i] },
    layers_left: { domains: ['sensor'], patterns: [/_remaining_layers$/], names: [/remaining layers$/i] },
    // the most the UV light may reach (the integration leaves it off until it's turned on)
    uv_max: { domains: ['sensor'], patterns: [/_uv_led_temp_max$/], names: [/uv led temp max$/i] },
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
  private openMenu?: 'diagnostics';
  /** The camera on the card, once Camera is tapped: until then, live_camera decides. */
  private liveOn?: boolean;
  private liveState: 'connecting' | 'playing' | 'failed' = 'connecting';
  /**
   * The stream's address while it plays. Home Assistant changes the camera's
   * token every few minutes; a new address would start the stream again, and
   * the printer streams to few viewers at a time.
   */
  private liveSrc?: string;
  /** The camera's picture's shape, once it has one. */
  private liveRatio?: number;
  /** The address typed for update_ip, from the IP address sensor until it's edited. */
  private ipDraft?: string;
  /** How an action went, for a while: its text is built as it's drawn, in the language of the moment. */
  private note?: { key: string; text: () => string; tone: 'ok' | 'warn'; until: number };
  private hist?: TempHistory;
  /** Where the chart's crosshair is (ms), while the pointer or the keyboard is on it. */
  private hover?: number;
  private hoverOff?: ReturnType<typeof setTimeout>;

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

  connectedCallback(): void {
    super.connectedCallback();
    // back on the page: the camera starts again (it was ended when the card left it)
    if (this.liveSrc) {
      this.liveSrc = undefined;
      this.requestUpdate();
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unRestore?.();
    this.unRestore = undefined;
    this.ro?.disconnect();
    this.ro = undefined;
    this.stage = undefined;
    // A picture that's still loading goes on loading off the page: end the camera's stream now.
    const img = this.renderRoot?.querySelector<HTMLImageElement>('.live img');
    if (img) img.src = NO_PICTURE;
    clearTimeout(this.hoverOff);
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
    return on ? t('Pause print') : t('Resume print');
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
        return t('Not found');
      case 'offline':
        return t('Offline');
      case 'printing':
        return pct !== undefined ? t('Printing · {pct} %', { pct: this.fmt(pct, 0) }) : t('Printing');
      case 'preparing':
        return this.stageName() ?? t('Preparing');
      case 'paused':
        return this.stageName() ?? t('Paused');
      case 'stopping':
        return t('Stopping');
      case 'stopped':
        return t('Stopped');
      case 'finished':
        return t('Finished');
      default:
        return this.machineTask() ?? t('Idle');
    }
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    const p = this.phase();
    if (p === 'offline') {
      out.push({
        icon: mdiWifiOff,
        tone: 'warn',
        text: this.canUpdateIp()
          ? t("Home Assistant can't reach the printer: it's switched off or off the network. If its address has changed, enter the new one under Diagnostics.")
          : t("Home Assistant can't reach the printer: it's switched off or off the network."),
      });
      return out;
    }
    const err = this.st('error');
    if (err && err !== 'none' && err !== 'unknown' && err !== 'unavailable') {
      const known = PRINT_ERRORS[err];
      out.push({ icon: ICON_WARN, tone: 'error', text: known ? t(known) : t('Print error: {error}.', { error: sentence(err) }) });
    }
    const why = this.ent('error_reason');
    if (why && isAvailable(why) && why.state !== 'ok' && why.state !== 'unknown') {
      const f = this.h?.formatEntityState?.(why);
      out.push({ icon: ICON_WARN, tone: 'warn', text: `${f && f !== why.state ? f : sentence(why.state)}.` });
    }
    const used = this.num('film');
    const max = this.num('film_max');
    if (used !== undefined && max && used >= max * 0.9) {
      const film = { n: this.fmt(max), used: this.fmt(used) };
      out.push({
        icon: mdiFilmstrip,
        tone: used >= max ? 'warn' : 'info',
        text:
          used >= max
            ? tn('The release film has made {used} of its {n} layer: replace it.', 'The release film has made {used} of its {n} layers: replace it.', max, film)
            : tn(
                'The release film has made {used} of its {n} layer: have a new one ready.',
                'The release film has made {used} of its {n} layers: have a new one ready.',
                max,
                film,
              ),
      });
    }
    if (this.isTrue('firmware')) {
      const fw = this.firmware();
      out.push({
        icon: mdiUpdate,
        tone: 'info',
        text: fw.next
          ? fw.now
            ? t('Firmware {version} is available for the printer (it has {current}).', { version: fw.next, current: fw.now })
            : t('Firmware {version} is available for the printer.', { version: fw.next })
          : t('A firmware update is available for the printer.'),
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
      const at = { n: this.fmt(layer, 0), total: this.fmt(total, 0) };
      out.push({
        key: 'progress',
        label: t('Progress'),
        icon: mdiProgressClock,
        value: p === 'idle' ? '—' : this.fmt(p === 'finished' ? 100 : this.num('progress'), 0),
        unit: p === 'idle' ? undefined : '%',
        // a resin print runs to thousands of layers: kept short enough for a narrow tile
        sub: total && p !== 'idle' ? (total >= 1000 ? t('Layer {n}/{total}', at) : t('Layer {n} of {total}', at)) : undefined,
        entity: this.eid('progress'),
      });
    }
    if (this.ent('remaining')) {
      const left = this.minutes('remaining');
      const end = this.endClock();
      out.push({
        key: 'remaining',
        label: t('Time left'),
        icon: mdiClockEnd,
        value: job && left !== undefined ? duration(left) : '—',
        sub: job && end ? t('Done at {time}', { time: end }) : p === 'finished' && end ? t('Finished {time}', { time: end }) : undefined,
        entity: this.eid('remaining'),
      });
    }
    if (this.ent('vat_temp')) {
      const [v, u] = this.temp('vat_temp');
      const target = this.num('vat_target');
      const aim = target ? `${this.fmt(target, 0)} ${u}` : undefined;
      out.push({
        key: 'vat',
        label: t('Vat'),
        icon: mdiThermometer,
        value: v,
        unit: u,
        sub: this.isTrue('vat_heating') ? (aim ? t('Heating to {temp}', { temp: aim }) : t('Heating')) : aim ? t('Target {temp}', { temp: aim }) : undefined,
        entity: this.eid('vat_temp'),
      });
    }
    if (this.ent('uv_temp')) {
      const [v, u] = this.temp('uv_temp');
      // the most the light may reach, where its sensor is turned on
      const lim = measured(this.ent('uv_max'), {}, 0);
      out.push({
        key: 'uv',
        label: t('UV light'),
        icon: mdiLedOn,
        value: v,
        unit: u,
        sub: lim && lim.value > 0 ? t('Limit {temp}', { temp: `${this.fmt(lim.value, 0)}${lim.unit ? ` ${lim.unit}` : ''}` }) : undefined,
        entity: this.eid('uv_temp'),
      });
    }
    if (this.ent('film')) {
      const used = this.num('film');
      const max = this.num('film_max');
      out.push({
        key: 'film',
        label: t('Release film'),
        icon: mdiFilmstrip,
        value: max && used !== undefined ? this.fmt(Math.min(100, (used / max) * 100), 0) : this.fmt(used, 0),
        unit: max && used !== undefined ? t('% used') : tn('layer', 'layers', used ?? 0),
        sub: max && used !== undefined ? t('{n} of {total}', { n: this.fmt(used, 0), total: this.fmt(max, 0) }) : undefined,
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
    const cam = !!this.eid('camera');
    const chips = (job && (this.eid('pause') || this.eid('resume') || this.eid('stop'))) || cam;
    return html`${chips ? this.renderChips(p, job, pend, armed, cam) : nothing}${this.renderHistory()}${this.renderFacts()}${this.renderMenus()}`;
  }

  private renderChips(p: Phase, job: boolean, pend: string | undefined, armed: boolean, cam: boolean) {
    return html`<div class="chips">
      ${job
        ? html`${p === 'paused'
            ? this.eid('resume')
              ? html`<button class="chip on" ?disabled=${!this.pressable('resume') || pend === 'resume'} @click=${() => this.press('resume')}>${icon(mdiPlay)} ${t('Resume')}</button>`
              : nothing
            : this.eid('pause')
              ? html`<button class="chip" ?disabled=${!this.pressable('pause') || pend === 'pause'} @click=${() => this.press('pause')}>${icon(mdiPause)} ${t('Pause')}</button>`
              : nothing}
          ${this.eid('stop')
            ? html`<button
                class="chip ${armed ? 'confirm' : ''}"
                ?disabled=${!this.pressable('stop')}
                title=${t("Stop the print (it can't be resumed)")}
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
                ${icon(mdiStop)} ${armed ? t('Tap again to stop') : tx('action', 'Stop')}
              </button>`
            : nothing}`
        : nothing}
      ${cam
        ? html`<button
            class="chip ${this.liveWanted() ? 'on' : ''}"
            aria-pressed=${this.liveWanted() ? 'true' : 'false'}
            ?disabled=${!this.streamUrl()}
            title=${this.liveWanted() ? t('Stop the camera') : t('Play the camera here, under the printer')}
            @click=${() => this.toggleLive()}
          >
            ${icon(mdiCamera)} ${t('Camera')}
          </button>`
        : nothing}
    </div>`;
  }

  // ---- the camera ----------------------------------------------------------------------------------

  /** The camera's stream through Home Assistant (the demo's camera has only a picture). */
  private streamUrl(): string | undefined {
    const cam = this.ent('camera');
    const p = this.phase();
    if (!cam || !isAvailable(cam) || p === 'offline' || p === 'missing') return undefined;
    // the demo's camera: a picture of its own (a real camera's picture is an address in Home Assistant)
    const pic = cam.attributes.entity_picture;
    if (typeof pic === 'string' && pic.startsWith('data:')) return pic;
    const token = cam.attributes.access_token;
    return typeof token === 'string' && token ? `/api/camera_proxy_stream/${cam.entity_id}?token=${encodeURIComponent(token)}` : undefined;
  }

  /** Whether the camera is on the card: tapped on, or always with live_camera, and only while it can play. */
  private liveWanted(): boolean {
    return (this.liveOn ?? !!this._config?.live_camera) && !!this.streamUrl();
  }

  private toggleLive(): void {
    const on = !this.liveWanted();
    if (!on) this.endStream();
    this.liveOn = on;
    this.liveState = 'connecting';
    this.requestUpdate();
  }

  /** End the stream now, rather than when the browser lets go of the picture. */
  private endStream(): void {
    const img = this.renderRoot.querySelector<HTMLImageElement>('.live img');
    if (img && img.getAttribute('src') !== NO_PICTURE) img.src = NO_PICTURE;
    this.liveSrc = undefined;
  }

  /** The stream plays while the card is on screen, and stops when it scrolls away or the tab is hidden. */
  private syncLive(): void {
    const img = this.renderRoot.querySelector<HTMLImageElement>('.live img');
    if (!img) {
      this.liveSrc = undefined;
      return;
    }
    const want = this.liveSrc ?? NO_PICTURE;
    if (img.getAttribute('src') !== want) img.src = want;
  }

  /** The camera, under the printer, while it's on. */
  protected renderUnderStage() {
    if (!this.liveWanted()) return nothing;
    const state = this.liveState;
    const max = this.num('video_max');
    return html`<div class="live" style="aspect-ratio:${this.liveRatio ?? 16 / 9}">
      <img
        alt=${t("What the printer's camera sees")}
        @load=${(e: Event) => {
          const img = e.target as HTMLImageElement;
          if (!this.liveSrc || img.getAttribute('src') !== this.liveSrc || img.naturalWidth < 2) return;
          const ratio = img.naturalWidth / img.naturalHeight;
          if (this.liveState === 'playing' && this.liveRatio === ratio) return;
          this.liveState = 'playing';
          this.liveRatio = ratio;
          this.requestUpdate();
        }}
        @error=${(e: Event) => {
          const img = e.target as HTMLImageElement;
          if (!this.liveSrc || img.getAttribute('src') !== this.liveSrc) return;
          this.endStream();
          this.liveState = 'failed';
          this.requestUpdate();
        }}
      />
      ${state === 'playing'
        ? nothing
        : html`<div class="note" role="status">
            ${state === 'failed'
              ? html`<span
                    >${max !== undefined && max > 0
                      ? tn(
                          "The camera didn't answer. The printer streams to one viewer at a time.",
                          "The camera didn't answer. The printer streams to {n} viewers at a time.",
                          max,
                          { n: this.fmt(max, 0) },
                        )
                      : t("The camera didn't answer.")}</span
                  >
                  <button
                    class="chip"
                    @click=${(e: Event) => {
                      e.stopPropagation();
                      this.liveState = 'connecting';
                      this.requestUpdate();
                    }}
                  >
                    ${icon(mdiCamera)} ${t('Try again')}
                  </button>`
              : html`<span>${t('Connecting to the camera…')}</span>`}
          </div>`}
    </div>`;
  }

  // ---- the temperatures' chart -----------------------------------------------------------------------

  private historyHours(): number {
    const n = Number(this._config?.history_hours ?? 24);
    return Number.isFinite(n) ? Math.max(0, Math.min(72, Math.round(n))) : 24;
  }

  /** The vat's and the UV light's temperatures (their 5-minute means), every few minutes. */
  private async fetchHistory(): Promise<void> {
    const h = this.h;
    const hours = this.historyHours();
    const ids = [this.eid('vat_temp'), this.eid('uv_temp')].filter((x): x is string => !!x);
    if (!h || !hours || !ids.length) return;
    const unit = this.attr<string>('vat_temp', 'unit_of_measurement') ?? this.attr<string>('uv_temp', 'unit_of_measurement');
    const key = `${ids.join(',')}|${hours}|${unit ?? ''}`;
    if (this.hist && this.hist.key === key && Date.now() - this.hist.at < 5 * 60_000) return;
    this.hist = { at: Date.now(), key, rows: this.hist?.key === key ? this.hist.rows : {} };
    try {
      const start = new Date(Date.now() - hours * 3_600_000);
      // in the unit the sensors show now, whatever they were recorded in
      const units = unit === '°C' || unit === '°F' || unit === 'K' ? { temperature: unit } : undefined;
      const rows = await statistics(h, ids, start, '5minute', ['mean'], 4 * 60_000, units);
      this.hist = { at: Date.now(), key, rows };
      this.requestUpdate();
    } catch (err) {
      console.debug('[animated-appliances] statistics unavailable', err);
    }
  }

  /** A line's points from `from`: the statistics', then the sensor's value now. */
  private series(role: 'vat_temp' | 'uv_temp', from: number): Series {
    const id = this.eid(role);
    const out: Series = [];
    for (const r of (id && this.hist?.rows[id]) || []) {
      const v = r.mean;
      // a row's value belongs to the middle of its 5 minutes
      if (typeof v === 'number' && Number.isFinite(v) && r.start >= from - 150_000) out.push([r.start + 150_000, v]);
    }
    const now = this.num(role);
    if (now !== undefined) out.push([Date.now(), now]);
    return out;
  }

  /** The time of day in Home Assistant's language and time zone: `opts` picks the parts. */
  private when(t: number, opts: Intl.DateTimeFormatOptions): string {
    const lang = this.h?.locale?.language || undefined;
    const tz = this.h?.config?.time_zone;
    try {
      return new Intl.DateTimeFormat(lang, { ...opts, ...(tz ? { timeZone: tz } : {}) }).format(t);
    } catch {
      return new Intl.DateTimeFormat(undefined, opts).format(t);
    }
  }

  /**
   * The vat's temperature and the UV light's over the last hours: a line
   * each, their values now in the legend, and a crosshair that reads both
   * at a time.
   */
  private renderHistory() {
    const hours = this.historyHours();
    if (!hours || !this.hist || !Object.keys(this.hist.rows).length) return nothing;
    const to = Date.now();
    const from = to - hours * 3_600_000;
    const unit = this.attr<string>('vat_temp', 'unit_of_measurement') ?? this.attr<string>('uv_temp', 'unit_of_measurement') ?? '°C';
    const lines = [
      { key: 'vat', label: t('Vat'), s: this.series('vat_temp', from), now: this.num('vat_temp') },
      { key: 'uv', label: t('UV light'), s: this.series('uv_temp', from), now: this.num('uv_temp') },
    ].filter((l) => l.s.length >= 2);
    if (!lines.length) return nothing;
    const all = lines.flatMap((l) => l.s.map(([, v]) => v));
    const min = Math.min(...all);
    const max = Math.max(...all);
    const step = max - min > 40 ? 10 : 5;
    const lo = Math.floor(min / step) * step;
    const hi = Math.max(lo + 2 * step, Math.ceil(max / step) * step);
    const X = (t: number) => ((t - from) / (to - from)) * 100;
    const Y = (v: number) => (1 - (v - lo) / (hi - lo)) * 100;
    // a gap where the sensor had no values for a while (the printer off, Home Assistant restarting)
    const GAP = 16 * 60_000;
    const path = (s: Series) => {
      let d = '';
      let last = -Infinity;
      for (const [t, v] of s) {
        d += `${t - last > GAP ? 'M' : 'L'}${(X(t) * 10).toFixed(1)},${Y(v).toFixed(2)}`;
        last = t;
      }
      return d;
    };
    const grid: number[] = [];
    for (let v = lo; v <= hi + 1e-9; v += step) grid.push(v);
    // the hours along the bottom: every 3 or 6 hours over a day, each midnight over more, on the hour
    // in Home Assistant's time zone (some are half or three quarters of an hour off UTC's)
    const every = hours <= 6 ? 1 : hours <= 12 ? 3 : hours <= 24 ? 6 : 24;
    const tz = this.h?.config?.time_zone;
    const ticks: number[] = [];
    for (let t = Math.ceil(from / 900_000) * 900_000; t <= to; t += 900_000) {
      const x = X(t);
      const c = zoneClock(t, tz);
      if (c.minute === 0 && c.hour % every === 0 && x > 4 && x < 94) ticks.push(t);
    }
    const tick = (t: number) => (every === 24 ? this.when(t, { weekday: 'short' }) : this.when(t, { hour: 'numeric' }));
    // the legend's values as the tiles show them; the crosshair's to a tenth
    const val = (v: number, digits = 0) => `${this.fmt(v, digits)} ${unit}`;
    // each line's value at a time: its nearest point, if it had one within the gap
    const at = (s: Series, t: number) => {
      let best: [number, number] | undefined;
      for (const p of s) if (!best || Math.abs(p[0] - t) < Math.abs(best[0] - t)) best = p;
      return best && Math.abs(best[0] - t) <= GAP / 2 ? best : undefined;
    };
    const hover = this.hover;
    const marks = hover !== undefined ? lines.map((l) => ({ l, p: at(l.s, hover) })).filter((m) => m.p) : [];
    // a line's lowest and highest, and its value now (or its last, out of reach)
    const reading = (l: (typeof lines)[number]) => {
      const vs = l.s.map(([, v]) => v);
      const p = { name: l.label, low: this.fmt(Math.min(...vs), 0), high: this.fmt(Math.max(...vs), 0), unit, value: val(l.s[l.s.length - 1][1]) };
      return l.now !== undefined ? t('{name}: {low} to {high} {unit}, now {value}.', p) : t('{name}: {low} to {high} {unit}, last {value}.', p);
    };
    const label = [tn('Temperatures over the last {n} hour.', 'Temperatures over the last {n} hours.', hours), ...lines.map(reading)].join(' ');
    const span = tn('Last {n} hour', 'Last {n} hours', hours);
    // where along the plot a pointer is, as the time of the nearest five minutes
    const pick = (e: PointerEvent) => {
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const f = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
      this.setHover(Math.max(from, Math.min(to, Math.round((from + f * (to - from)) / 300_000) * 300_000)));
    };
    return html`<div class="row temps ${this.dark ? 'dark' : ''}">
      <div class="row-head"><span>${t('Temperatures')}</span><span class="val">${span}</span></div>
      <div class="legend">
        ${lines.map(
          // the value now, where the sensor has one (out of reach, the line ends at its last)
          (l) => html`<span class="key" style="--c:var(--c-${l.key})"><i></i>${l.label}${l.now !== undefined ? html` <b>${val(l.now)}</b>` : nothing}</span>`,
        )}
      </div>
      <div
        class="plot"
        role="img"
        tabindex="0"
        aria-label=${label}
        @pointerdown=${pick}
        @pointermove=${pick}
        @pointerleave=${(e: PointerEvent) => this.setHover(undefined, e.pointerType === 'mouse' ? 0 : 2500)}
        @focus=${() => this.hover === undefined && this.setHover(to)}
        @blur=${() => this.setHover(undefined)}
        @keydown=${(e: KeyboardEvent) => {
          const now = this.hover ?? to;
          const moves: Record<string, number> = { ArrowLeft: now - 1_800_000, ArrowRight: now + 1_800_000, Home: from, End: to };
          if (e.key === 'Escape') this.setHover(undefined);
          else if (e.key in moves) {
            e.preventDefault();
            this.setHover(Math.max(from, Math.min(to, moves[e.key])));
          }
        }}
      >
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          ${grid.map((v) => svg`<line class="grid" x1="0" x2="1000" y1=${Y(v)} y2=${Y(v)}></line>`)}
          ${lines.map((l) => svg`<path class="ln" d=${path(l.s)} style="stroke:var(--c-${l.key})"></path>`)}
        </svg>
        ${grid.map((v) => html`<span class="yl" style="top:${Y(v)}%">${this.fmt(v, 0)}${unit === 'K' ? '' : '°'}</span>`)}
        ${ticks.map((t) => html`<span class="xl" style="left:${X(t)}%">${tick(t)}</span>`)}
        ${hover === undefined
          ? lines.map((l) => {
              const [t, v] = l.s[l.s.length - 1];
              return html`<span class="dot" style="left:${X(t)}%;top:${Y(v)}%;--c:var(--c-${l.key})"></span>`;
            })
          : html`<span class="xhair" style="left:${X(hover)}%"></span>
              ${marks.map(({ l, p }) => html`<span class="dot" style="left:${X(p![0])}%;top:${Y(p![1])}%;--c:var(--c-${l.key})"></span>`)}
              <div class="tip ${X(hover) > 55 ? 'left' : 'right'}" style="left:${X(hover)}%">
                <span>${this.when(hover, { weekday: hours > 24 ? 'short' : undefined, hour: 'numeric', minute: '2-digit' })}</span>
                ${marks.length
                  ? marks.map(({ l, p }) => html`<span style="--c:var(--c-${l.key})"><i></i><b>${val(p![1], 1)}</b>${l.label}</span>`)
                  : html`<span>${t('No readings')}</span>`}
              </div>`}
      </div>
    </div>`;
  }

  /** Put the chart's crosshair at a time, or take it away (after `ms`, as a touch lifts). */
  private setHover(t: number | undefined, ms = 0): void {
    clearTimeout(this.hoverOff);
    if (t === undefined && ms > 0) {
      this.hoverOff = setTimeout(() => this.setHover(undefined), ms);
      return;
    }
    if (t === this.hover) return;
    this.hover = t;
    this.requestUpdate();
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
    return m !== undefined && m > 0 ? t('{n} of {total}', { n: this.fmt(v, 0), total: this.fmt(m, 0) }) : this.fmt(v, 0);
  }

  /** The job's times and layers, the firmware and the storage, each opening its entity. */
  private renderFacts() {
    const p = this.phase();
    const items: Fact[] = [];
    const add = (k: string, v: string | undefined, id?: string) => v && items.push({ k, v, id });
    const job = p === 'printing' || p === 'paused' || p === 'preparing';
    if (job || p === 'finished' || p === 'stopping' || p === 'stopped') {
      add(t('Started'), clockText(this.h, entityDate(this.ent('begin_time')), true), this.eid('begin_time'));
      const el = this.minutes('elapsed');
      if (el !== undefined && el > 0) add(t('Elapsed'), duration(el), this.eid('elapsed'));
      const tot = this.minutes('total_time');
      if (tot !== undefined && tot > 0) add(t('Total print time'), duration(tot), this.eid('total_time'));
    }
    const left = this.num('layers_left');
    if (job && left !== undefined && this.num('total_layers')) add(t('Layers left'), this.fmt(left, 0), this.eid('layers_left'));
    add(t('Firmware'), this.firmware().now, this.eid('firmware'));
    const mem = measured(this.ent('memory'), {}, 1);
    if (mem) add(t('Free storage'), `${this.fmt(mem.value, mem.value >= 100 ? 0 : 1)}${mem.unit ? ` ${mem.unit}` : ''}`, this.eid('memory'));
    const usb = this.ent('usb');
    if (usb && isAvailable(usb)) add(t('USB drive'), usb.state === 'on' ? t('Plugged in') : t('None'), usb.entity_id);
    return factsRow(items, this._config?.demo ? undefined : (id) => this.moreInfo(id));
  }

  // ---- diagnostics -----------------------------------------------------------------------------------

  /** A sensor's text, if it has some. */
  private text(role: Role): string | undefined {
    const e = this.ent(role);
    const s = e && isAvailable(e) ? e.state.trim() : '';
    return s && s !== 'None' ? s : undefined;
  }

  private device() {
    return this.deviceId ? this.h?.devices?.[this.deviceId] : undefined;
  }

  /** The printer's serial number (its mainboard's id), which the integration gives its device. */
  private serial(): string | undefined {
    const d = this.device();
    return d?.serial_number || d?.identifiers?.find(([dom]) => dom === 'elegoo_printer')?.[1] || undefined;
  }

  /** The printer's own web page: the integration's Printer URL, else its device's, if it's a web address. */
  private webUrl(): string | undefined {
    for (const v of [this.text('url'), this.device()?.configuration_url]) {
      if (!v) continue;
      try {
        const u = new URL(v);
        if (u.protocol === 'http:' || u.protocol === 'https:') return u.href;
      } catch {
        // not an address
      }
    }
    return undefined;
  }

  /**
   * The address the integration was set up with: its device's web page's host
   * (not when it goes through the integration's proxy, whose page is the proxy's).
   */
  private setupAddress(): string | undefined {
    const v = this.device()?.configuration_url;
    if (!v) return undefined;
    try {
      const u = new URL(v);
      return u.searchParams.has('id') ? undefined : u.hostname || undefined;
    } catch {
      return undefined;
    }
  }

  /** The integration's config entry for the printer, which update_ip asks for. */
  private entryId(): string | undefined {
    const d = this.device();
    return d?.primary_config_entry || d?.config_entries?.[0] || undefined;
  }

  /** Whether the installed integration has update_ip (its 2.x releases do). */
  private canUpdateIp(): boolean {
    return !!this.h?.services?.elegoo_printer?.update_ip && !!this.entryId();
  }

  /** The printer's serial number, its network and its connections, each opening its entity. */
  private diagnostics(): Fact[] {
    const items: Fact[] = [];
    const add = (k: string, v: string | undefined, id?: string) => v && items.push({ k, v, id });
    add(t('Serial number'), this.serial());
    const ip = this.text('ip');
    // out of reach, the address it's sought at, to check against the printer's screen
    if (ip) add(t('IP address'), ip, this.eid('ip'));
    else add(t('Address set up'), this.setupAddress());
    add(t('MAC address'), this.text('mac'), this.eid('mac'));
    add(t('Web interface'), this.text('url') ?? this.device()?.configuration_url ?? undefined, this.eid('url'));
    const sdcp = this.ent('sdcp');
    if (sdcp && isAvailable(sdcp)) add('SDCP', sdcp.state === 'on' ? t('Connected') : t('Not connected'), sdcp.entity_id);
    add(t('Camera viewers'), this.ofMax('video_conn', 'video_max'), this.eid('video_conn'));
    add(t('Cloud connections'), this.ofMax('cloud_conn', 'cloud_max'), this.eid('cloud_conn'));
    add(t('Task ID'), this.text('task'), this.eid('task'));
    return items;
  }

  /** Say how an action went, under it, for a while. */
  private showNote(key: string, text: () => string, tone: 'ok' | 'warn', ms = 8000): void {
    this.note = { key, text, tone, until: Date.now() + ms };
    setTimeout(() => this.requestUpdate(), ms + 50);
    this.requestUpdate();
  }

  private noteFor(key: string) {
    const n = this.note;
    return n && n.key === key && Date.now() < n.until ? html`<div class="hint ${n.tone}" role="status">${n.text()}</div>` : undefined;
  }

  /** The printer's web page, and Diagnostics, under the details. */
  private renderMenus() {
    const url = this.webUrl();
    const p = this.phase();
    const web = url && p !== 'offline' && p !== 'missing';
    const diag = this.diagnostics().length > 0 || this.canUpdateIp();
    if (!web && !diag) return nothing;
    const open = this.openMenu === 'diagnostics' && diag;
    return html`<div class="chips">
        ${web
          ? html`<a
              class="chip"
              href=${this._config?.demo ? nothing : url}
              target="_blank"
              rel="noopener noreferrer"
              title=${t("Open the printer's own page ({url})", { url })}
            >
              ${icon(mdiOpenInNew)} ${t('Web interface')}
            </a>`
          : nothing}
        ${diag
          ? html`<button
              class="chip ${open ? 'on' : ''}"
              aria-expanded=${open ? 'true' : 'false'}
              title=${t('The serial number, the network and the connections')}
              @click=${() => {
                this.openMenu = open ? undefined : 'diagnostics';
                this.requestUpdate();
              }}
            >
              ${icon(mdiStethoscope)} ${t('Diagnostics')}
            </button>`
          : nothing}
      </div>
      ${open ? this.renderDiagnostics() : nothing}`;
  }

  private renderDiagnostics() {
    return html`<div class="menu">
      ${factsRow(this.diagnostics(), this._config?.demo ? undefined : (id) => this.moreInfo(id), '', true)}
      ${this.canUpdateIp() ? this.renderAddress() : nothing}
    </div>`;
  }

  /** The printer's address, for when it has a new one (the integration's update_ip). */
  private renderAddress(): TemplateResult {
    const ip = this.text('ip') ?? this.setupAddress();
    const typed = this.ipDraft ?? ip ?? '';
    const draft = typed.trim();
    const busy = this.pending('ip', false);
    const ok = /^[A-Za-z0-9][A-Za-z0-9.:-]*$/.test(draft) && draft !== ip;
    const go = () => {
      if (ok && !busy) void this.updateIp(draft);
    };
    return html`<div class="row">
      <div class="row-head"><span>${t('Printer address')}</span></div>
      <div class="addr">
        <input
          type="text"
          .value=${typed}
          placeholder="192.168.1.50"
          spellcheck="false"
          autocomplete="off"
          aria-label=${t("The printer's IP address")}
          ?disabled=${busy}
          @input=${(e: Event) => {
            this.ipDraft = (e.target as HTMLInputElement).value;
            this.requestUpdate();
          }}
          @keydown=${(e: KeyboardEvent) => e.key === 'Enter' && go()}
        />
        <button class="chip" ?disabled=${!ok || busy} @click=${go}>${icon(mdiLanConnect)} ${busy ? t('Connecting…') : tx('action', 'Update')}</button>
      </div>
      ${this.noteFor('ip') ??
      html`<div class="hint">
        ${t(
          "When the printer gets a new address on your network, Home Assistant loses it: type the new one (the printer's screen shows it) and the integration connects to it there.",
        )}
      </div>`}
    </div>`;
  }

  private async updateIp(ip: string): Promise<void> {
    const entry_id = this.entryId();
    if (!entry_id) return;
    this.setPending('ip', true, 60000);
    const r = await this.call('elegoo_printer', 'update_ip', { entry_id, ip_address: ip }, { response: true });
    this.clearPending('ip');
    // the integration answers whether it reached the printer there
    const res = r.response as { success?: boolean; error?: string; message?: string } | undefined;
    if (res?.success) {
      this.ipDraft = undefined;
      this.showNote('ip', () => t('The integration connects to the printer at {ip} now.', { ip }), 'ok');
    } else if (res?.success === false) {
      const why = res.error ?? '';
      // the integration's own words, when it gives some
      this.showNote(
        'ip',
        () =>
          /unreachable/i.test(why)
            ? t("The printer didn't answer at {ip}: check the address on its screen.", { ip })
            : why
              ? why.replace(/\.?$/, '.')
              : t("The address didn't change."),
        'warn',
        12000,
      );
    } else if (r.ok) {
      this.ipDraft = undefined;
      this.showNote('ip', () => t('Sent: the integration reconnects at {ip}.', { ip }), 'ok');
    }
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
    const at = { n: this.fmt(layer, 0), total: this.fmt(total, 0) };
    switch (p) {
      case 'printing':
        big = html`${this.fmt(pct, 0)}<span class="u">%</span>`;
        cap = total ? t('Layer {n} of {total}', at) : t('Printing');
        cap2 = [left !== undefined ? t('{time} left', { time: duration(left) }) : '', end ? t('done {time}', { time: end }) : ''].filter(Boolean);
        break;
      case 'preparing':
        big = t('Preparing');
        cap = this.stageName() ?? t('Getting ready');
        break;
      case 'paused':
        big = t('Paused');
        cap = pct !== undefined ? (total ? t('{pct} % · layer {n} of {total}', { pct: this.fmt(pct, 0), ...at }) : `${this.fmt(pct, 0)} %`) : t('Paused');
        break;
      case 'stopping':
      case 'stopped':
        big = p === 'stopping' ? t('Stopping') : t('Stopped');
        cls = 'dim';
        cap = pct !== undefined ? t('At {pct} %', { pct: this.fmt(pct, 0) }) : t('Stopped');
        break;
      case 'finished':
        big = t('Done');
        cap = end ? t('Finished {time}', { time: end }) : t('Finished');
        break;
      case 'offline':
        big = t('Offline');
        cls = 'dim';
        cap = t('Out of reach');
        break;
      default: {
        big = t('Idle');
        const task = this.machineTask();
        cap = task ?? t('Ready to print');
        const [vt, vu] = this.temp('vat_temp');
        cap2 = this.ent('vat_temp') && vt !== '—' ? [t('Vat {temp}', { temp: `${vt} ${vu}` })] : [];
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
    // While the camera plays on the card, its pop-up would be a second viewer, and the printer streams to few: the print status opens instead.
    if (tap !== 'more-info' || !this.eid('camera') || this.liveWanted()) return false;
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
    // The camera's stream: started (with the token it has now) while the card is on screen, ended when it isn't.
    const play = this.liveWanted() && this._visible && this.liveState !== 'failed';
    if (play && !this.liveSrc) {
      this.liveSrc = this.streamUrl();
      this.liveState = 'connecting';
    } else if (!play) this.liveSrc = undefined;
    void this.fetchHistory();
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    this.syncLive();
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

