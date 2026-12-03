import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues } from 'lit';
import {
  mdiCamera,
  mdiClockEnd,
  mdiDoorOpen,
  mdiFan,
  mdiHomeThermometerOutline,
  mdiLightbulbOn,
  mdiLightbulbOutline,
  mdiPause,
  mdiPlay,
  mdiPrinter3dNozzleHeat,
  mdiProgressClock,
  mdiRadiator,
  mdiStop,
  mdiUpdate,
  mdiWaterPercent,
  mdiWeightGram,
  mdiWifiOff,
} from '@mdi/js';
import { ApplianceCard, ICON_WARN, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { findDevices, type RoleSpecs } from '../../shared/discovery';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { icon, type SegmentOption } from '../../shared/controls';
import { stubFor } from '../../shared/stub';
import { approach } from '../../shared/demo';
import type { HomeAssistant } from '../../ha-types';
import { isAvailable } from '../../ha-types';
import { VB, printerStageStyles, renderAmsPicture, renderPrinter, type PrinterView, type ScreenView } from './render';
import { PrinterStage, type Quality } from './stage';
import { glAvailable, linearRgb, onRestore, type SceneState } from './gl';
import { x1cFixture } from './fixture';
import { BED_IDLE, BUILD_H, NOZZLE_Y, filamentR, stageCam } from './model';

type Role =
  | 'status'
  | 'stage'
  | 'progress'
  | 'remaining'
  | 'end_time'
  | 'layer'
  | 'total_layers'
  | 'nozzle_target'
  | 'nozzle'
  | 'bed_target'
  | 'bed'
  | 'chamber'
  | 'speed'
  | 'speed_select'
  | 'task'
  | 'weight'
  | 'length'
  | 'active_tray'
  | 'cooling_fan'
  | 'aux_fan'
  | 'chamber_fan'
  | 'light'
  | 'pause'
  | 'resume'
  | 'stop'
  | 'door'
  | 'hms'
  | 'error'
  | 'online'
  | 'firmware'
  | 'cover'
  | 'camera';

/**
 * Where the AMS units are drawn: on top of the printer (AMS 1; any others
 * beside it, in a row under the controls), all in that row with the printer
 * alone, or not at all (their trays still list). `auto`: on top with one
 * AMS, in the row with two or more (they can't all sit on the printer).
 */
export type AmsLayout = 'auto' | 'top' | 'row' | 'none';

export interface BambuConfig extends BaseConfig {
  /** Layer height the print was sliced at (mm), for how tall it stands: 0.2 unless set. */
  layer_height?: number;
  ams_layout?: AmsLayout;
}

/** What the printer is doing, as far as Home Assistant can tell. */
type Phase = 'missing' | 'offline' | 'idle' | 'preparing' | 'printing' | 'paused' | 'finished' | 'failed';
/** What the toolhead is doing. */
type Activity = 'print' | 'probe' | 'purge' | 'park' | 'home';

/** The Bambu Lab integration (greghesp/ha-bambulab). */
const PLATFORMS = ['bambu_lab'];

/** A Bambu Lab printer's device (not its AMS, external spool, hotend rack…). */
export function isBambuPrinter(d: { manufacturer: string; model: string; name: string; modelId: string }): boolean {
  return /bambu/.test(d.manufacturer) && !/ams|external spool|hotend|purifier|rack/.test(d.model);
}

/** The stages before a print's first layer that probe the plate, and those that load, purge or wipe. */
const PROBE = /bed_level|auto_bed_leveling|scanning_bed_surface|measuring_surface|inspecting_first_layer|calibrating_micro_lidar|identifying_build_plate|check_plaform|calibrating_live_view/;
const PURGE = /changing_filament|filament_loading|filament_unloading|cleaning_nozzle_tip|calibrating_extrusion|check_material|calibrating_cutter/;

/** How fast each speed profile runs, against Standard (Bambu Studio's 50 / 100 / 124 / 166 %). */
const SPEED_RATE: Record<string, number> = { silent: 0.5, standard: 1, sport: 1.24, ludicrous: 1.66 };
const SPEEDS = ['silent', 'standard', 'sport', 'ludicrous'] as const;

/** "1 h 23 min", "23 min". */
function duration(min: number): string {
  const m = Math.max(0, Math.round(min));
  const h = Math.floor(m / 60);
  return h ? (m % 60 ? `${h} h ${m % 60} min` : `${h} h`) : `${m} min`;
}
/** "1h23m", "23m": the printer's own screen's way. */
const shortDuration = (min: number) => {
  const m = Math.max(0, Math.round(min));
  const h = Math.floor(m / 60);
  return h ? `${h}h${String(m % 60).padStart(2, '0')}m` : `${m}m`;
};

const sentence = (s: string) => s.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());

/** A stage's name where Home Assistant has no translation for it: near enough the integration's own English. */
function stageText(s: string): string {
  if (s === 'paused_user') return 'Paused by user';
  const m = /^paused_(.+)$/.exec(s);
  return m ? `Paused: ${m[1].replace(/_/g, ' ')}` : sentence(s);
}

/** One AMS unit linked to the printer: its tray sensors in slot order and its own sensors. */
interface AmsUnit {
  device: string;
  index: number;
  model: string;
  trays: string[];
  humidityIndex?: string;
  humidity?: string;
  temp?: string;
}

/** A spool as the card uses it. */
interface Spool {
  id: string;
  label: string;
  color?: string;
  type?: string;
  name?: string;
  /** Percent left, or undefined when the AMS can't tell. */
  remain?: number;
  active: boolean;
  empty: boolean;
}

export class BambuX1CarbonCard extends ApplianceCard<Role, BambuConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    css`${unsafeCSS(printerStageStyles)}`,
    css`
      :host {
        --aa-accent: #00ae42;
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
      .filament {
        display: grid;
        gap: 8px;
      }
      .trays {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 6px;
      }
      .tray {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        gap: 8px;
        padding: 7px 8px;
        border-radius: 12px;
        border: 1.5px solid transparent;
        background: var(--aa-surface);
        font: inherit;
        color: inherit;
        text-align: left;
        cursor: pointer;
        min-width: 0;
      }
      .tray:hover {
        background: var(--aa-surface-strong);
      }
      .tray.active {
        border-color: var(--aa-accent);
      }
      .tray .sw {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--aa-fg) 22%, transparent);
        position: relative;
      }
      .tray.empty .sw {
        background: repeating-linear-gradient(45deg, transparent 0 3px, color-mix(in srgb, var(--aa-fg) 14%, transparent) 3px 5px);
      }
      .tray .t {
        font-size: 0.8rem;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tray .s {
        font-size: 0.7rem;
        color: var(--aa-fg2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-variant-numeric: tabular-nums;
      }
      .trays.one {
        grid-template-columns: minmax(0, 1fr);
        max-width: 50%;
      }
      /* AMS units standing beside the printer, in a row under it on the stage's backdrop */
      .amsrow {
        display: grid;
        grid-template-columns: repeat(var(--n), minmax(0, 1fr));
        gap: 4px 10px;
        padding: 0 12px 10px;
      }
      .amsrow.one {
        grid-template-columns: minmax(0, 0.56fr);
        justify-content: center;
      }
      .amsunit {
        display: grid;
        gap: 2px;
        min-width: 0;
      }
      .amsunit .amscap {
        font-size: 0.72rem;
        color: var(--aa-fg2);
        text-align: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-variant-numeric: tabular-nums;
      }
      @container (max-width: 480px) {
        .amsrow.many {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @container (max-width: 380px) {
        .trays {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .trays.one {
          max-width: none;
        }
      }
      .chip.confirm {
        background: color-mix(in srgb, var(--aa-error) 18%, transparent);
      }
    `,
  ];

  protected readonly primaryRole = 'status' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = 'Bambu Lab X1-Carbon';
  protected readonly roleSpecs: RoleSpecs<Role> = {
    status: { domains: ['sensor'], keys: ['print_status'], patterns: [/_print_status$/] },
    stage: { domains: ['sensor'], keys: ['stage'], patterns: [/_current_stage$/, /_stage$/] },
    progress: { domains: ['sensor'], keys: ['print_progress'], patterns: [/_print_progress$/] },
    remaining: { domains: ['sensor'], keys: ['remaining_time'], patterns: [/_remaining_time$/] },
    end_time: { domains: ['sensor'], keys: ['end_time'], patterns: [/_end_time$/] },
    layer: { domains: ['sensor'], keys: ['current_layer'], patterns: [/_current_layer$/] },
    total_layers: { domains: ['sensor'], keys: ['total_layers'], patterns: [/_total_layer_count$/, /_total_layers$/] },
    nozzle_target: { domains: ['sensor'], keys: ['target_nozzle_temp'], patterns: [/_nozzle_target_temperature$/] },
    nozzle: { domains: ['sensor'], keys: ['nozzle_temp'], patterns: [/_nozzle_temperature$/] },
    bed_target: { domains: ['sensor'], keys: ['target_bed_temp'], patterns: [/_bed_target_temperature$/] },
    bed: { domains: ['sensor'], keys: ['bed_temp'], patterns: [/_bed_temperature$/] },
    chamber: { domains: ['sensor'], keys: ['chamber_temp'], patterns: [/_chamber_temperature$/] },
    speed: { domains: ['sensor'], keys: ['speed_profile'], patterns: [/_speed_profile$/] },
    speed_select: { domains: ['select'], keys: ['printing_speed'], patterns: [/_printing_speed$/] },
    task: { domains: ['sensor'], keys: ['subtask_name'], patterns: [/_task_name$/] },
    weight: { domains: ['sensor'], keys: ['print_weight'], patterns: [/_print_weight$/] },
    length: { domains: ['sensor'], keys: ['print_length'], patterns: [/_print_length$/] },
    active_tray: { domains: ['sensor'], keys: ['active_tray'], patterns: [/_active_tray$/] },
    cooling_fan: { domains: ['fan'], keys: ['cooling_fan'], patterns: [/_cooling_fan$/] },
    aux_fan: { domains: ['fan'], keys: ['aux_fan'], patterns: [/_aux_fan$/] },
    chamber_fan: { domains: ['fan'], keys: ['chamber_fan'], patterns: [/_chamber_fan$/] },
    light: { domains: ['light'], keys: ['chamber_light'], patterns: [/_chamber_light$/] },
    pause: { domains: ['button'], keys: ['pause'], patterns: [/_pause$/] },
    resume: { domains: ['button'], keys: ['resume'], patterns: [/_resume$/] },
    stop: { domains: ['button'], keys: ['stop'], patterns: [/_stop$/] },
    door: { domains: ['binary_sensor'], keys: ['door_open'], deviceClasses: ['door'], patterns: [/_door$/] },
    hms: { domains: ['binary_sensor'], keys: ['hms_errors'], patterns: [/_hms_errors$/] },
    error: { domains: ['binary_sensor'], keys: ['print_error'], patterns: [/_print_error$/] },
    online: { domains: ['binary_sensor'], keys: ['online'], patterns: [/_online$/] },
    firmware: { domains: ['binary_sensor'], keys: ['firmware_update'], patterns: [/_firmware$/] },
    cover: { domains: ['image'], keys: ['cover_image'], patterns: [/_cover_image$/] },
    camera: { domains: ['camera'], keys: ['camera'], patterns: [/_camera$/] },
  };

  private stage?: PrinterStage;
  private unRestore?: () => void;
  private ro?: ResizeObserver;
  /** AMS units and the external spool, found on the devices the integration links to the printer. */
  private amsUnits: AmsUnit[] = [];
  private extId?: string;
  /** The last filament colour seen feeding the printer, so a finished print keeps its colour. */
  private lastColor?: string;
  /** The bed as drawn (mm, the plate's top), eased toward where the print puts it. */
  private bedY?: number;
  private bedDrawn?: number;
  private lastDraft = 0;
  /** The toolhead: where it is along the X axis (mm), where it's going and how fast, and its queue of moves. */
  private headX = 0;
  private headTo = 0;
  private headV = 120;
  private headWait = 0;
  private moves: Array<[number, number]> = [];
  private probeI = 0;
  /** The door, degrees open, as drawn. */
  private doorA?: number;
  /** Stop asks twice. */
  private stopArmed = 0;

  static getConfigElement() {
    return document.createElement('bambu-x1-carbon-card-editor');
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    return stubFor(hass, PLATFORMS, isBambuPrinter);
  }

  getCardSize(): number {
    return 8 + Math.ceil(this.rowUnits().length / 2) * 3;
  }

  protected demoFixture() {
    return x1cFixture({ simulate: true });
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    const all = findDevices(h, PLATFORMS, isBambuPrinter);
    // an X1-Carbon first, if there are several printers
    return all.find((id) => /x1c|x1-carbon|x1 carbon/i.test(`${h.devices?.[id]?.model ?? ''}`)) ?? all[0];
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unRestore?.();
    this.unRestore = undefined;
    this.ro?.disconnect();
    this.ro = undefined;
    this.stage = undefined;
  }

  // ---- the AMS and the external spool --------------------------------------------------------

  /** The integration makes each AMS and the external spool their own devices, linked to the printer. */
  protected afterResolve(h: HomeAssistant): void {
    this.amsUnits = [];
    this.extId = undefined;
    const printer = this.deviceId ? h.devices?.[this.deviceId] : undefined;
    if (!printer) return;
    const pname = printer.name ?? '';
    const linked = Object.values(h.devices ?? {}).filter(
      (d) => d.id !== printer.id && (d.via_device_id === printer.id || (!!pname && (d.name ?? '').startsWith(`${pname}_`))),
    );
    const byDevice = new Map<string, Array<{ id: string; key?: string; obj: string }>>();
    for (const reg of Object.values(h.entities ?? {})) {
      if (!reg.device_id || !h.states[reg.entity_id]) continue;
      const list = byDevice.get(reg.device_id) ?? [];
      list.push({ id: reg.entity_id, key: reg.translation_key, obj: reg.entity_id.split('.')[1] ?? '' });
      byDevice.set(reg.device_id, list);
    }
    for (const d of linked) {
      const ents = byDevice.get(d.id) ?? [];
      const model = d.model ?? '';
      if (/external spool/i.test(model) || /_externalspool/i.test(d.name ?? '')) {
        this.extId ??= ents.find((e) => e.id.startsWith('sensor.') && (e.key === 'external_spool' || /_external_spool$/.test(e.obj)))?.id;
        continue;
      }
      if (!/^ams/i.test(model) && !/_ams_\d+$/i.test(d.name ?? '')) continue;
      const trays = ents
        .filter((e) => e.id.startsWith('sensor.') && (e.key === 'tray' || /_tray_\d+$/.test(e.obj)))
        .map((e) => ({ id: e.id, slot: Number(h.states[e.id]?.attributes.slot ?? /_tray_(\d+)$/.exec(e.obj)?.[1] ?? 0) }))
        .sort((a, b) => a.slot - b.slot)
        .map((e) => e.id);
      const find = (key: string, re: RegExp) => ents.find((e) => e.id.startsWith('sensor.') && (e.key === key || re.test(e.obj)))?.id;
      const idx = Number(/_ams_(\d+)$/i.exec(d.name ?? '')?.[1] ?? this.amsUnits.length + 1);
      this.amsUnits.push({
        device: d.id,
        index: idx,
        model,
        trays,
        humidityIndex: find('humidity_index', /_humidity_index$/),
        humidity: find('humidity', /_humidity$/),
        temp: find('ams_temp', /_temperature$/),
      });
    }
    this.amsUnits.sort((a, b) => a.index - b.index);
  }

  protected extraWatched(): string[] {
    const out: string[] = [];
    for (const u of this.amsUnits) out.push(...u.trays, ...[u.humidityIndex, u.humidity, u.temp].filter((x): x is string => !!x));
    if (this.extId) out.push(this.extId);
    return out;
  }

  private spool(id: string, label: string): Spool {
    const e = this.h?.states[id];
    const a = e?.attributes ?? {};
    const color = typeof a.color === 'string' ? a.color : undefined;
    const empty = !e || !isAvailable(e) || a.empty === true || e.state === 'Empty' || /^#?[0-9a-f]{6}00$/i.test(color ?? '');
    const remain = typeof a.remain === 'number' && a.remain >= 0 ? a.remain : undefined;
    return { id, label, color: color ? `#${color.replace('#', '').slice(0, 6)}` : undefined, type: a.type, name: a.name ?? e?.state, remain, active: a.active === true, empty };
  }

  /** AMS 1's four slots (drawn on the printer). */
  private ams1(): Spool[] {
    const u = this.amsUnits[0];
    if (!u) return [];
    return u.trays.map((id, i) => this.spool(id, `AMS ${u.index} · ${i + 1}`));
  }

  private ext(): Spool | undefined {
    return this.extId ? this.spool(this.extId, 'External') : undefined;
  }

  /** Units with four slots look like an AMS and can be drawn as one (an AMS HT's single slot only lists). */
  private drawable(u: AmsUnit): boolean {
    return u.trays.length > 1;
  }

  private layout(): Exclude<AmsLayout, 'auto'> {
    const l = this._config?.ams_layout ?? 'auto';
    if (l === 'top' || l === 'row' || l === 'none') return l;
    const n = this.amsUnits.filter((u) => this.drawable(u)).length;
    return n === 1 && this.drawable(this.amsUnits[0]) ? 'top' : n > 0 ? 'row' : 'none';
  }

  /** AMS 1 drawn on top of the printer. */
  private showAms(): boolean {
    return this.layout() === 'top' && this.amsUnits.length > 0 && this.drawable(this.amsUnits[0]);
  }

  /** The units drawn on their own, beside the printer: every one, or all but the one on top. */
  private rowUnits(): AmsUnit[] {
    const l = this.layout();
    if (l === 'none') return [];
    return this.amsUnits.filter((u, i) => this.drawable(u) && !(i === 0 && this.showAms()));
  }

  /** The filament feeding the printer: the active tray's colour (as the integration reports it), else any tray marked active. */
  private printColor(): string | undefined {
    const at = this.ent('active_tray');
    const c = at && at.state !== 'none' ? (at.attributes.color as string | undefined) : undefined;
    if (c && /^#?[0-9a-f]{6}/i.test(c)) return `#${c.replace('#', '').slice(0, 6)}`;
    for (const u of this.amsUnits)
      for (const id of u.trays) {
        const s = this.spool(id, '');
        if (s.active && s.color) return s.color;
      }
    const e = this.ext();
    if (e?.active && e.color) return e.color;
    return undefined;
  }

  // ---- what it's doing -----------------------------------------------------------------------------

  private phase(): Phase {
    const st = this.st('status');
    if (st === undefined) return 'missing';
    if (!this.has('status') || st === 'offline' || this.st('online') === 'off' || this.st('stage') === 'offline') return 'offline';
    switch (st) {
      case 'running':
        return (this.num('layer') ?? 0) > 0 || this.st('stage') === 'printing' ? 'printing' : 'preparing';
      case 'pause':
        return 'paused';
      case 'prepare':
      case 'slicing':
      case 'init':
        return 'preparing';
      case 'finish':
        return 'finished';
      case 'failed':
        return 'failed';
      default:
        return 'idle';
    }
  }

  private stageName(): string | undefined {
    const e = this.ent('stage');
    if (!e || !isAvailable(e) || e.state === 'idle' || e.state === 'printing' || e.state === 'offline') return undefined;
    const f = this.h?.formatEntityState?.(e);
    return f && f !== e.state ? f : stageText(e.state);
  }

  private activity(): Activity {
    const p = this.phase();
    const sg = this.st('stage') ?? '';
    if (p === 'printing' || p === 'preparing') {
      if (PROBE.test(sg)) return 'probe';
      if (PURGE.test(sg)) return 'purge';
      if (p === 'preparing') return 'park';
      return 'print';
    }
    if (p === 'paused') return 'park';
    return 'home';
  }

  private layerH(): number {
    const lh = Number(this._config?.layer_height);
    return Number.isFinite(lh) && lh > 0.02 && lh < 1.2 ? lh : 0.2;
  }

  /** The print's full height and how much of it is printed (mm). */
  private heights(): { full: number; done: number } {
    const total = this.num('total_layers') ?? 0;
    let lh = this.layerH();
    if (total * lh > BUILD_H - 6) lh = (BUILD_H - 6) / total;
    const full = total > 0 ? total * lh : 90;
    const p = this.phase();
    if (p === 'finished') return { full, done: full };
    const layer = this.num('layer');
    if (layer !== undefined) return { full, done: Math.min(full, layer * lh) };
    const pct = this.num('progress') ?? 0;
    return { full, done: (full * pct) / 100 };
  }

  /** Where the plate's top belongs, and whether a print stands on it. */
  private bedTarget(): { y: number; print: boolean } {
    const p = this.phase();
    const { full, done } = this.heights();
    switch (p) {
      case 'printing':
      case 'paused':
        return done > 0.05 ? { y: NOZZLE_Y - done, print: true } : { y: NOZZLE_Y - 0.3, print: false };
      case 'preparing':
        return { y: this.activity() === 'probe' ? NOZZLE_Y - 3 : NOZZLE_Y - 10, print: false };
      case 'finished':
        return { y: Math.max(NOZZLE_Y - BUILD_H + 4, NOZZLE_Y - full - 40), print: true };
      case 'failed':
        return { y: Math.max(NOZZLE_Y - BUILD_H + 4, NOZZLE_Y - done - 12), print: done > 0.05 };
      default:
        return { y: BED_IDLE, print: false };
    }
  }

  private speedName(): string {
    const s = this.st('speed_select');
    if (s && (SPEEDS as readonly string[]).includes(s)) return s;
    const p = this.st('speed');
    return p && (SPEEDS as readonly string[]).includes(p) ? p : 'standard';
  }

  // ---- header ------------------------------------------------------------------------------------

  protected hasPower(): boolean {
    const p = this.phase();
    return (p === 'printing' || p === 'preparing') ? !!this.eid('pause') : p === 'paused' ? !!this.eid('resume') : false;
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

  /**
   * The integration names a printer "<model>_<serial>" (X1C_00M09A…) until it's renamed: then say what it
   * is instead. A name set in Home Assistant or the card's `name` wins.
   */
  protected cardTitle(): string {
    const t = super.cardTitle();
    if (this._config?.name || !/^[A-Z0-9]{2,8}_[0-9A-Z]{10,}$/i.test(t)) return t;
    const model = `${(this.deviceId && this.h?.devices?.[this.deviceId]?.model) || t.split('_')[0]}`.toUpperCase();
    const MODELS: Record<string, string> = { X1C: 'X1-Carbon', X1: 'X1', X1E: 'X1E', P1S: 'P1S', P1P: 'P1P', A1: 'A1', A1MINI: 'A1 mini', H2D: 'H2D' };
    return MODELS[model] ? `Bambu Lab ${MODELS[model]}` : this.defaultName;
  }

  protected statusText(): string {
    const p = this.phase();
    const pct = this.num('progress');
    switch (p) {
      case 'missing':
        return 'Not found';
      case 'offline':
        return 'Offline';
      case 'printing': {
        const sg = this.stageName();
        return `Printing${pct !== undefined ? ` · ${this.fmt(pct)} %` : ''}${sg ? ` · ${sg}` : ''}`;
      }
      case 'preparing':
        return this.stageName() ?? 'Preparing';
      case 'paused':
        return this.stageName() ?? 'Paused';
      case 'finished':
        return 'Finished';
      case 'failed':
        return 'Failed';
      default:
        return 'Idle';
    }
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    const p = this.phase();
    if (p === 'offline') {
      out.push({ icon: mdiWifiOff, tone: 'warn', text: "Home Assistant can't reach the printer: it's switched off, asleep or off the network." });
      return out;
    }
    const hms = this.ent('hms');
    if (hms?.state === 'on') {
      const a = hms.attributes;
      const n = Number(a.Count ?? 0) || 0;
      for (let i = 1; i <= Math.min(3, Math.max(n, 1)); i++) {
        const text = a[`${i}-Error`] as string | undefined;
        if (!text) continue;
        const sev = String(a[`${i}-Severity`] ?? '').toLowerCase();
        out.push({ icon: ICON_WARN, tone: /fatal|serious/.test(sev) ? 'error' : 'warn', text });
      }
      if (!out.length) out.push({ icon: ICON_WARN, tone: 'warn', text: 'The printer reports a problem (HMS). Check its screen or Bambu Handy.' });
    }
    const err = this.ent('error');
    if (err?.state === 'on') {
      const t = err.attributes.error as string | undefined;
      out.push({ icon: ICON_WARN, tone: 'error', text: t ? `Print error: ${t}` : 'The printer reports a print error.' });
    }
    if (p === 'paused') {
      const sg = this.st('stage') ?? '';
      if (sg === 'paused_filament_runout') out.push({ icon: ICON_WARN, tone: 'warn', text: 'Paused: the filament ran out. Load more, then resume.' });
      else if (sg && sg !== 'paused_user' && sg.startsWith('paused_')) out.push({ icon: ICON_WARN, tone: 'warn', text: `${this.stageName() ?? stageText(sg)}.` });
    }
    if (p === 'failed' && err?.state !== 'on') out.push({ icon: ICON_WARN, tone: 'warn', text: 'The last print failed or was stopped.' });
    if (this.isTrue('door') && (p === 'printing' || p === 'preparing')) out.push({ icon: mdiDoorOpen, tone: 'info', text: 'The door is open.' });
    for (const u of this.amsUnits) {
      const hi = u.humidityIndex ? Number(this.h?.states[u.humidityIndex]?.state) : NaN;
      if (hi >= 4) out.push({ icon: mdiWaterPercent, tone: 'warn', text: `AMS ${u.index} is damp (humidity ${hi} of 5): dry or change its desiccant.` });
    }
    if (this.st('firmware') === 'on') out.push({ icon: mdiUpdate, tone: 'info', text: 'A firmware update is available for the printer.' });
    return out;
  }

  // ---- readouts ----------------------------------------------------------------------------------

  private temp(role: 'nozzle' | 'bed' | 'chamber'): [string, string] {
    const v = this.num(role);
    const u = (this.ent(role)?.attributes.unit_of_measurement as string | undefined) ?? '°C';
    return [this.fmt(v, 0), u];
  }

  private targetText(role: 'nozzle_target' | 'bed_target', unit: string): string | undefined {
    const t = this.num(role);
    if (t === undefined) return undefined;
    return t > 0 ? `Target ${this.fmt(t, 0)} ${unit}` : 'Off';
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
        sub: total && (job || p === 'finished' || p === 'failed') ? `Layer ${this.fmt(layer, 0)} of ${this.fmt(total, 0)}` : undefined,
        entity: this.eid('progress'),
      });
    }
    if (this.ent('remaining')) {
      const left = this.num('remaining');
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
    if (this.ent('nozzle')) {
      const [v, u] = this.temp('nozzle');
      out.push({ key: 'nozzle', label: 'Nozzle', icon: mdiPrinter3dNozzleHeat, value: v, unit: u, sub: this.targetText('nozzle_target', u), entity: this.eid('nozzle') });
    }
    if (this.ent('bed')) {
      const [v, u] = this.temp('bed');
      out.push({ key: 'bed', label: 'Bed', icon: mdiRadiator, value: v, unit: u, sub: this.targetText('bed_target', u), entity: this.eid('bed') });
    }
    if (this.ent('chamber')) {
      const [v, u] = this.temp('chamber');
      out.push({ key: 'chamber', label: 'Chamber', icon: mdiHomeThermometerOutline, value: v, unit: u, entity: this.eid('chamber') });
    }
    if (this.ent('weight')) {
      const len = this.num('length');
      out.push({
        key: 'weight',
        label: 'Filament',
        icon: mdiWeightGram,
        value: p === 'idle' ? '—' : this.fmt(this.num('weight'), 1),
        unit: p === 'idle' ? undefined : 'g',
        sub: p !== 'idle' && len ? `${this.fmt(len, 2)} m` : undefined,
        entity: this.eid('weight'),
      });
    }
    return out;
  }

  // ---- controls ----------------------------------------------------------------------------------

  private fanChip(role: 'cooling_fan' | 'aux_fan' | 'chamber_fan', label: string) {
    const e = this.ent(role);
    if (!e) return nothing;
    const on = e.state === 'on';
    const pct = e.attributes.percentage as number | undefined;
    return html`<button class="chip ${on ? 'on' : ''}" ?disabled=${!isAvailable(e)} title=${`${label} fan`} @click=${() => this.moreInfo(e.entity_id)}>
      ${icon(mdiFan)} ${label} <span class="state">${on ? (pct !== undefined ? `${this.fmt(pct, 0)} %` : 'On') : 'Off'}</span>
    </button>`;
  }

  private trayButton(s: Spool) {
    const pct = s.remain;
    const ring = s.empty || !s.color ? '' : pct !== undefined ? `background: conic-gradient(${s.color} ${pct * 3.6}deg, color-mix(in srgb, ${s.color} 28%, transparent) 0)` : `background: ${s.color}`;
    return html`<button class="tray ${s.active ? 'active' : ''} ${s.empty ? 'empty' : ''}" title=${s.empty ? `${s.label}: empty` : `${s.label}: ${s.name ?? ''}`} @click=${() => this.moreInfo(s.id)}>
      <span class="sw" style=${ring}></span>
      <span>
        <div class="t">${s.empty ? 'Empty' : s.type || s.name || '—'}</div>
        <div class="s">${s.empty ? s.label : pct !== undefined ? `${this.fmt(pct, 0)} %` : s.label}</div>
      </span>
    </button>`;
  }

  private unitHead(u: AmsUnit) {
    const hi = u.humidityIndex ? this.h?.states[u.humidityIndex]?.state : undefined;
    const rh = u.humidity ? this.h?.states[u.humidity]?.state : undefined;
    const bits = [rh && isFinite(Number(rh)) ? `${this.fmt(Number(rh), 0)} % RH` : '', hi && isFinite(Number(hi)) ? `humidity ${hi}/5` : ''].filter(Boolean);
    return html`<div class="row-head"><span>${u.model && u.model !== 'AMS' ? u.model : 'AMS'} ${u.index}</span><span>${bits.join(' · ')}</span></div>`;
  }

  private unitTrays(u: AmsUnit) {
    return html`<div class="trays ${u.trays.length === 1 ? 'one' : ''}">${u.trays.map((id, i) => this.trayButton(this.spool(id, u.trays.length === 1 ? `AMS ${u.index}` : `Slot ${i + 1}`)))}</div>`;
  }

  private renderFilament() {
    const units = this.amsUnits.filter((u) => u.trays.length);
    const ext = this.ext();
    if (!units.length && !ext) return nothing;
    return html`<div class="filament">
      ${units.map((u) => html`<div class="row">${this.unitHead(u)}${this.unitTrays(u)}</div>`)}
      ${ext
        ? html`<div class="row">
            <div class="row-head"><span>External spool</span></div>
            <div class="trays one">${this.trayButton(ext)}</div>
          </div>`
        : nothing}
    </div>`;
  }

  /** The AMS units that stand beside the printer: each drawn with its spools, the one feeding lit. */
  protected renderUnderStage() {
    const row = this.rowUnits();
    if (!row.length) return nothing;
    const busy = /filament_loading|filament_unloading|changing_filament/.test(this.st('stage') ?? '');
    const offline = this.phase() === 'offline';
    return html`<div class="amsrow ${row.length === 1 ? 'one' : row.length > 2 ? 'many' : ''}" style=${`--n: ${row.length}`}>
      ${row.map((u) => {
        const active = u.trays.findIndex((id) => this.spool(id, '').active);
        const name = `${u.model && u.model !== 'AMS' ? u.model : 'AMS'} ${u.index}`;
        const rh = u.humidity ? Number(this.h?.states[u.humidity]?.state) : NaN;
        return html`<div class="amsunit">
          ${renderAmsPicture(this.amsUnits.indexOf(u), name, active >= 0 && !offline ? active : undefined, busy, this.uid, glAvailable())}
          <div class="amscap">${name}${Number.isFinite(rh) ? ` · ${this.fmt(rh, 0)} % RH` : ''}</div>
        </div>`;
      })}
    </div>`;
  }

  protected renderControls() {
    const p = this.phase();
    const job = p === 'printing' || p === 'preparing' || p === 'paused';
    const pend = this.pending<string | undefined>('job', undefined);
    const speedOk = this.has('speed_select') && p === 'printing';
    const speed = this.pending('speed', this.speedName());
    const opts: SegmentOption[] = SPEEDS.map((s) => ({ value: s, label: sentence(s) }));
    const light = this.ent('light');
    const lightOn = this.pending('light', light?.state === 'on');
    const armed = Date.now() - this.stopArmed < 4000;
    return html`
      ${job && (this.eid('pause') || this.eid('resume') || this.eid('stop'))
        ? html`<div class="chips">
            ${p === 'paused'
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
              : nothing}
          </div>`
        : nothing}
      ${this.ent('speed_select') || this.ent('speed')
        ? html`<div class="row">
            <div class="row-head"><span>Speed</span><span class="val">${speedOk ? sentence(speed) : p === 'printing' ? sentence(speed) : 'While printing'}</span></div>
            <aa-segmented
              .options=${opts}
              .value=${speed}
              label="Printing speed"
              ?disabled=${!speedOk}
              @value-changed=${(e: CustomEvent) => {
                const v = e.detail.value as string;
                this.setPending('speed', v, 8000);
                void this.call('select', 'select_option', { entity_id: this.eid('speed_select'), option: v });
              }}
            ></aa-segmented>
          </div>`
        : nothing}
      <div class="chips">
        ${light
          ? html`<button
              class="chip ${lightOn ? 'on' : ''}"
              ?disabled=${!isAvailable(light)}
              @click=${() => {
                this.setPending('light', !lightOn);
                void this.call('light', lightOn ? 'turn_off' : 'turn_on', { entity_id: light.entity_id });
              }}
            >
              ${icon(lightOn ? mdiLightbulbOn : mdiLightbulbOutline)} Light <span class="state">${lightOn ? 'On' : 'Off'}</span>
            </button>`
          : nothing}
        ${this.fanChip('cooling_fan', 'Part')}${this.fanChip('aux_fan', 'Aux')}${this.fanChip('chamber_fan', 'Chamber')}
        ${this.eid('camera') && !this._config?.demo
          ? html`<button class="chip" @click=${() => this.moreInfo(this.eid('camera'))}>${icon(mdiCamera)} Camera</button>`
          : nothing}
      </div>
      ${this.renderFilament()}
    `;
  }

  // ---- stage ---------------------------------------------------------------------------------------

  private cam() {
    return stageCam(this.showAms());
  }

  private screen(): ScreenView | undefined {
    const p = this.phase();
    if (p === 'missing' || p === 'offline') return undefined;
    const [nz, nu] = this.temp('nozzle');
    const [bd] = this.temp('bed');
    const [ch] = this.temp('chamber');
    const left = this.num('remaining');
    const layer = this.num('layer');
    const total = this.num('total_layers');
    const cover = this.ent('cover');
    const pic = cover && isAvailable(cover) ? (cover.attributes.entity_picture as string | undefined) : undefined;
    const mode: ScreenView['mode'] =
      p === 'printing' ? 'printing' : p === 'preparing' ? 'preparing' : p === 'paused' ? 'paused' : p === 'finished' ? 'done' : p === 'failed' ? 'failed' : 'idle';
    const unit = nu.replace('°', '');
    return {
      mode,
      pct: this.num('progress'),
      layer: total ? `${this.fmt(layer, 0)}/${this.fmt(total, 0)}` : undefined,
      left: left !== undefined ? `-${shortDuration(left)}` : undefined,
      task: this.st('task') || undefined,
      stage: p === 'preparing' || p === 'paused' || p === 'failed' ? this.stageName() ?? (p === 'failed' ? 'Failed' : undefined) : undefined,
      cover: pic,
      color: this.lastColor ?? this.printColor() ?? '#9aa0a6',
      nozzle: this.ent('nozzle') ? `${nz}°${unit}` : undefined,
      bed: this.ent('bed') ? `${bd}°${unit}` : undefined,
      chamber: this.ent('chamber') ? `${ch}°${unit}` : undefined,
    };
  }

  private view(): PrinterView {
    const slots = this.ams1();
    const active = slots.findIndex((s) => s.active);
    const sg = this.st('stage') ?? '';
    return {
      cam: this.cam(),
      ams: this.showAms(),
      dark: this.dark,
      screen: this.screen(),
      activeSlot: active >= 0 && this.phase() !== 'offline' ? active : undefined,
      slotBusy: /filament_loading|filament_unloading|changing_filament/.test(sg),
    };
  }

  protected renderStage() {
    return renderPrinter(this.view(), this.uid, glAvailable());
  }

  protected renderOverlay() {
    if (!this.ent('status')) return nothing;
    const p = this.phase();
    const pct = this.num('progress');
    const left = this.num('remaining');
    const end = this.endClock();
    const layer = this.num('layer');
    const total = this.num('total_layers');
    const task = this.st('task');
    let big: unknown;
    let cls = '';
    let cap = '';
    // The second line: short phrases, run together on wide cards and one
    // under the other on narrow ones; or the job's name, cut short.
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
      case 'finished':
        big = 'Done';
        cap = end ? `Finished ${end}` : 'Finished';
        break;
      case 'failed':
        big = 'Failed';
        cls = 'dim';
        cap = pct !== undefined ? `Stopped at ${this.fmt(pct, 0)} %` : 'Stopped';
        break;
      case 'offline':
        big = 'Offline';
        cls = 'dim';
        cap = 'Out of reach';
        break;
      default: {
        big = 'Idle';
        const [nz, u] = this.temp('nozzle');
        const [bd] = this.temp('bed');
        cap = 'Ready to print';
        cap2 = this.ent('nozzle') ? [`Nozzle ${nz} ${u}`, `bed ${bd} ${u}`] : [];
      }
    }
    const name = p !== 'printing' && p !== 'idle' && p !== 'offline' && task ? task : undefined;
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

  /** A spool as the 3D model draws it: its colour, wound as full as the tray reports (an empty slot: none). */
  private toSpool(s: Spool | undefined): { col: [number, number, number]; r: number } {
    if (!s || s.empty) return { col: [0.5, 0.5, 0.5], r: 0 };
    return { col: linearRgb(s.color, [0.6, 0.6, 0.6]), r: filamentR(s.remain !== undefined ? s.remain / 100 : 0.78) };
  }

  private sceneState(): SceneState {
    const { full, done } = this.heights();
    const bt = this.bedTarget();
    const toSpool = (s: Spool | undefined) => this.toSpool(s);
    const slots = this.ams1();
    const ext = this.ext();
    return {
      dark: this.dark,
      bedY: this.bedY ?? bt.y,
      printH: bt.print ? done : 0,
      printTotal: full,
      print: bt.print,
      printCol: linearRgb(this.lastColor ?? this.printColor(), [0.45, 0.47, 0.5]),
      light: this.st('light') === 'on',
      ams: this.showAms(),
      spools: [0, 1, 2, 3].map((i) => toSpool(slots[i])),
      ext: toSpool(ext),
    };
  }

  /** Plan the toolhead's next moves for what it's doing. */
  private nextMove(act: Activity, rate: number): void {
    const { done, full } = this.heights();
    // the print's half width at the height being printed (as gl.ts shapes it)
    const t = Math.min(1, done / Math.max(1, full));
    const r0 = full < 12 ? 56 : full > 70 ? 36 : 56 - ((full - 12) / 58) * 20;
    const r = r0 * (0.8 + 0.3 * Math.sin(Math.PI * Math.min(t * 1.08, 1)) - 0.1 * t);
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    switch (act) {
      case 'print': {
        // walls first, round and round, then the infill's quick zigzag
        const walls = [-r, r, -r * 0.94, r * 0.94];
        for (const x of walls) this.moves.push([x, 150 * rate]);
        for (let i = 0; i < 6; i++) this.moves.push([rand(-r * 0.85, r * 0.85), 260 * rate]);
        break;
      }
      case 'probe': {
        // step across the plate, a pause at each point
        const xs = [-90, -60, -30, 0, 30, 60, 90];
        const x = xs[this.probeI % xs.length];
        this.probeI++;
        this.moves.push([x, 160]);
        this.headWait = 0.35;
        break;
      }
      case 'purge': {
        // over the waste chute at the back left, wiping to and fro
        this.moves.push([-108 + rand(-6, 6), 90]);
        break;
      }
      case 'park':
        this.moves.push([this.phase() === 'paused' ? -108 : 0, 140]);
        break;
      default:
        this.moves.push([0, 140]);
    }
  }

  private moveHead(dt: number): void {
    const act = this.activity();
    const moving = act === 'print' || act === 'probe' || act === 'purge';
    const rate = SPEED_RATE[this.speedName()] ?? 1;
    if (this.headWait > 0) {
      this.headWait -= dt;
      return;
    }
    if (Math.abs(this.headX - this.headTo) < 0.01) {
      if (!this.moves.length) {
        if (!moving && Math.abs(this.headX - (act === 'park' && this.phase() === 'paused' ? -108 : 0)) < 0.01) return;
        this.nextMove(act, rate);
      }
      const m = this.moves.shift();
      if (m) {
        this.headTo = Math.max(-115, Math.min(90, m[0]));
        this.headV = m[1];
      }
    }
    this.headX = approach(this.headX, this.headTo, this.headV, dt);
  }

  protected wantsAnimation(): boolean {
    const act = this.activity();
    const bt = this.bedTarget().y;
    const doorWant = this.isTrue('door') ? 92 : 0;
    return (
      act === 'print' ||
      act === 'probe' ||
      act === 'purge' ||
      Math.abs(this.headX - this.headTo) > 0.01 ||
      this.moves.length > 0 ||
      (this.bedY !== undefined && Math.abs(this.bedY - bt) > 0.01) ||
      (this.doorA !== undefined && Math.abs(this.doorA - doorWant) > 0.01) ||
      this.headWantsHome()
    );
  }

  private headWantsHome(): boolean {
    const act = this.activity();
    const home = act === 'park' && this.phase() === 'paused' ? -108 : 0;
    return (act === 'park' || act === 'home') && Math.abs(this.headX - home) > 0.01;
  }

  protected onFrame(dt: number, now: number): void {
    const cam = this.cam();
    // the door swings in about half a second
    const doorWant = this.isTrue('door') ? 92 : 0;
    this.doorA = approach(this.doorA ?? doorWant, doorWant, 190, dt);
    this.stage?.door(cam, this.doorA, this.dark);
    // the bed: tens of mm a second, as the Z motors move it
    const bt = this.bedTarget().y;
    this.bedY = approach(this.bedY ?? bt, bt, 30, dt);
    const settled = Math.abs(this.bedY - bt) < 1e-3;
    if (this.bedDrawn === undefined || Math.abs(this.bedY - this.bedDrawn) >= 0.25 || (settled && this.bedY !== this.bedDrawn)) {
      if (settled || now - this.lastDraft > 80) {
        this.lastDraft = now;
        this.paint(settled ? 'final' : 'draft');
      }
    }
    this.moveHead(dt);
    this.stage?.head(cam, this.headX);
  }

  private paint(q: Quality): void {
    if (!this.stage) return;
    const st = this.sceneState();
    this.stage.paint(this.cam(), st, q);
    this.bedDrawn = st.bedY;
  }

  /** The AMS units drawn on their own (each into its canvas; only what changed). */
  private paintAmsRow(): void {
    if (!this.stage) return;
    const base = this.sceneState();
    for (const c of this.renderRoot.querySelectorAll<HTMLCanvasElement>('canvas.bl-ams')) {
      const u = this.amsUnits[Number(c.dataset.unit)];
      if (!u) continue;
      const spools = [0, 1, 2, 3].map((i) => this.toSpool(u.trays[i] ? this.spool(u.trays[i], '') : undefined));
      this.stage.paintAms(c, { ...base, spools });
    }
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    const p = this.phase();
    if (p === 'printing' || p === 'preparing' || p === 'paused') {
      const c = this.printColor();
      if (c) this.lastColor = c;
    } else if (p === 'idle' || p === 'offline') this.lastColor = undefined;
    // Without animation (or before the first frame), draw everything where it belongs.
    if (!this.animationsEnabled || this.bedY === undefined) this.bedY = this.bedTarget().y;
    if (!this.animationsEnabled || this.doorA === undefined) this.doorA = this.isTrue('door') ? 92 : 0;
    if (!this.animationsEnabled) {
      const act = this.activity();
      this.headX = act === 'park' && p === 'paused' ? -108 : 0;
      this.headTo = this.headX;
      this.moves = [];
    }
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    const cam = this.cam();
    if (!this.stage) {
      this.stage = new PrinterStage(this.renderRoot);
      this.unRestore = onRestore(() => {
        this.stage?.reset();
        this.paint('final');
        this.paintAmsRow();
        this.stage?.door(this.cam(), this.doorA ?? 0, this.dark);
        this.stage?.head(this.cam(), this.headX);
      });
      const cv = this.renderRoot.querySelector('canvas.bl-obj');
      if (cv && typeof ResizeObserver !== 'undefined') {
        this.ro = new ResizeObserver(() => {
          this.paint('final');
          this.paintAmsRow();
          this.stage?.door(this.cam(), this.doorA ?? 0, this.dark);
          this.stage?.head(this.cam(), this.headX);
        });
        this.ro.observe(cv);
      }
    }
    const moving = this.bedY !== undefined && Math.abs(this.bedY - this.bedTarget().y) > 1e-3 && this.animationsEnabled;
    if (!moving) this.paint('final');
    this.paintAmsRow();
    this.stage.door(cam, this.doorA ?? 0, this.dark);
    this.stage.head(cam, this.headX);
  }
}

