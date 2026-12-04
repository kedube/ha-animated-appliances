import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues } from 'lit';
import {
  mdiCamera,
  mdiCheckboxBlankOutline,
  mdiCheckboxMarked,
  mdiClockEnd,
  mdiClose,
  mdiCubeOffOutline,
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
  mdiTrayArrowDown,
  mdiTrayArrowUp,
  mdiUpdate,
  mdiVideo,
  mdiVideoOff,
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
import { clockText, duration, entityDate, entityMinutes, factStyles, factsRow, measured, sentence, shortDuration, type Fact } from '../../shared/printer';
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
  | 'camera'
  | 'camera_switch'
  | 'nozzle_set'
  | 'bed_set'
  | 'start_time'
  | 'download'
  | 'objects'
  | 'skipped'
  | 'nozzle_type'
  | 'nozzle_size'
  | 'plate'
  | 'extruder'
  | 'heatbreak_fan'
  | 'timelapse'
  | 'usage';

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

/** Decimals for the print's weight and length, by the unit Home Assistant shows them in. */
const WEIGHT_DIGITS: Record<string, number> = { g: 1, mg: 0, kg: 3, oz: 2, lb: 3 };
const LENGTH_DIGITS: Record<string, number> = { m: 2, ft: 1, yd: 1, cm: 0, mm: 0, in: 0, km: 3, mi: 3 };

/** The X1-Carbon's hottest nozzle and plate (°C): the integration's targets allow more, the printer won't. */
const NOZZLE_MAX = 300;
const BED_MAX = 110;

/** An AMS's own status when it's busy (idle, or unknown, says nothing). */
const AMS_QUIET = new Set(['idle', 'unknown', 'unavailable', '']);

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
  /** What it's doing (changing filament, identifying a spool…). */
  status?: string;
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

/** One of the plate's objects: its id, its name, and its number among objects of the same name. */
interface PlateObject {
  id: string;
  name: string;
  n?: number;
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
        line-height: 1.3;
        color: var(--aa-fg2);
        text-align: center;
        font-variant-numeric: tabular-nums;
      }
      .amsunit .amscap span {
        display: inline-block;
        max-width: 100%;
        vertical-align: top;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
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
      /* the nozzle's and the plate's targets, side by side when there's room */
      .targets {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px 14px;
      }
      @container (max-width: 380px) {
        .targets {
          grid-template-columns: minmax(0, 1fr);
        }
      }
      /* picking a spool to load: the trays that can load stand out */
      .trays.picking .tray:not([disabled]) {
        border-color: color-mix(in srgb, var(--aa-accent) 55%, transparent);
      }
      .tray[disabled] {
        opacity: 0.45;
        cursor: default;
      }
      /* the plate's objects, to pick which to skip */
      .row-head.unit {
        flex-wrap: wrap;
        row-gap: 2px;
      }
      .row-head.unit > span {
        min-width: 0;
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .row-head.unit > span:last-child {
        margin-left: auto;
      }
      .objects {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 6px;
        max-height: 196px;
        overflow-y: auto;
      }
      .object {
        display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
        padding: 7px 9px;
        border-radius: 10px;
        border: 1.5px solid transparent;
        background: var(--aa-surface);
        font: inherit;
        font-size: 0.8rem;
        color: inherit;
        text-align: left;
        cursor: pointer;
      }
      .object .nm {
        min-width: 0;
        overflow: hidden;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        line-height: 1.25;
        overflow-wrap: anywhere;
      }
      .object .no {
        flex: none;
        margin-left: auto;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .object svg {
        flex: none;
        width: 18px;
        height: 18px;
        color: var(--aa-fg2);
      }
      .object.sel {
        border-color: var(--aa-error);
      }
      .object.sel svg {
        color: var(--aa-error);
      }
      .object[disabled] {
        cursor: default;
        color: var(--aa-fg2);
        text-decoration: line-through;
      }
    `,
    factStyles,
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
    // the switch that turns the integration's camera feed on and off (not the image sensor camera's)
    camera_switch: { domains: ['switch'], keys: ['camera'], patterns: [/^(?!.*image_sensor).*_camera$/] },
    // the targets as numbers, to set them (the sensors above only report them)
    nozzle_set: { domains: ['number'], keys: ['target_nozzle_temperature'], patterns: [/_nozzle_target_temperature$/] },
    bed_set: { domains: ['number'], keys: ['target_bed_temperature'], patterns: [/_bed_target_temperature$/] },
    start_time: { domains: ['sensor'], keys: ['start_time'], patterns: [/_start_time$/], deviceClasses: ['timestamp'] },
    download: { domains: ['sensor'], keys: ['model_download_percentage'], patterns: [/_model_download(_percentage)?$/] },
    objects: { domains: ['sensor'], keys: ['printable_objects'], patterns: [/_printable_objects$/] },
    skipped: { domains: ['sensor'], keys: ['skipped_objects'], patterns: [/_skipped_objects$/] },
    nozzle_type: { domains: ['sensor'], keys: ['nozzle_type'], patterns: [/^(?!.*(left|right)_).*_nozzle_type$/] },
    nozzle_size: { domains: ['sensor'], keys: ['nozzle_diameter'], patterns: [/^(?!.*(left|right)_).*_nozzle_(diameter|size)$/] },
    plate: { domains: ['sensor'], keys: ['print_bed_type'], patterns: [/_print_bed_type$/] },
    extruder: { domains: ['binary_sensor'], keys: ['extruder_filament_state'], patterns: [/^(?!.*(left|right)_).*_extruder_filament(_state)?$/] },
    heatbreak_fan: { domains: ['sensor'], keys: ['heatbreak_fan_speed'], patterns: [/_heatbreak_fan(_speed)?$/] },
    timelapse: { domains: ['binary_sensor'], keys: ['timelapse'], patterns: [/_timelapse$/] },
    usage: { domains: ['sensor'], keys: ['total_usage_hours'], patterns: [/_total_usage(_hours)?$/] },
  };

  private stage?: PrinterStage;
  private unRestore?: () => void;
  private ro?: ResizeObserver;
  /** AMS units and the external spool, found on the devices the integration links to the printer. */
  private amsUnits: AmsUnit[] = [];
  private extId?: string;
  private extDevice?: string;
  /** Picking a spool to load, and Unload waiting for its second tap. */
  private picking = false;
  private unloadArmed = 0;
  /** The plate's objects shown to pick which to skip, those picked, and Skip waiting for its second tap. */
  private skipOpen = false;
  private skipSel = new Set<string>();
  private skipArmed = 0;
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
    return 10 + Math.ceil(this.rowUnits().length / 2) * 3;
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
    this.extDevice = undefined;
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
        const id = ents.find((e) => e.id.startsWith('sensor.') && (e.key === 'external_spool' || /_external_spool$/.test(e.obj)))?.id;
        if (id && !this.extId) {
          this.extId = id;
          this.extDevice = d.id;
        }
        continue;
      }
      if (!/^ams/i.test(model) && !/_ams_\d+$/i.test(d.name ?? '')) continue;
      const trays = ents
        .filter((e) => e.id.startsWith('sensor.') && (e.key === 'tray' || /_tray_\d+$/.test(e.obj)))
        .map((e) => ({ id: e.id, slot: Number(h.states[e.id]?.attributes.slot ?? /_tray_(\d+)$/.exec(e.obj)?.[1] ?? 0) }))
        .sort((a, b) => a.slot - b.slot)
        .map((e) => e.id);
      // the integration's own key first: a unit that dries or has zones also has
      // "Drying temperature" and "Zone 1 humidity", which end the same way
      const sensors = ents.filter((e) => e.id.startsWith('sensor.'));
      const find = (key: string, re: RegExp) => (sensors.find((e) => e.key === key) ?? sensors.find((e) => re.test(e.obj)))?.id;
      const idx = Number(/_ams_(\d+)$/i.exec(d.name ?? '')?.[1] ?? this.amsUnits.length + 1);
      this.amsUnits.push({
        device: d.id,
        index: idx,
        model,
        trays,
        humidityIndex: find('humidity_index', /_humidity_index$/),
        humidity: find('humidity', /_humidity$/),
        temp: find('ams_temp', /_temperature$/),
        status: find('ams_status', /_status$/),
      });
    }
    this.amsUnits.sort((a, b) => a.index - b.index);
  }

  protected extraWatched(): string[] {
    const out: string[] = [];
    for (const u of this.amsUnits) out.push(...u.trays, ...[u.humidityIndex, u.humidity, u.temp, u.status].filter((x): x is string => !!x));
    if (this.extId) out.push(this.extId);
    return out;
  }

  /** A unit sensor's value with its unit ("27 °C", "23 %"), for the AMS's own readings. */
  private unitReading(id: string | undefined, digits = 0): string | undefined {
    const e = id ? this.h?.states[id] : undefined;
    const v = e && isAvailable(e) ? parseFloat(e.state) : NaN;
    if (!e || !Number.isFinite(v)) return undefined;
    const u = (e.attributes.unit_of_measurement as string | undefined) ?? '';
    return `${this.fmt(v, digits)}${u ? ` ${u}` : ''}`;
  }

  /**
   * What an AMS is busy with, in the integration's words ("Changing
   * filament"); nothing while it's idle. Its filament feeding the printer
   * ("Filament loaded") only with `all`: it says so for a whole print.
   */
  private unitStatus(u: AmsUnit, all = false): string | undefined {
    const e = u.status ? this.h?.states[u.status] : undefined;
    if (!e || AMS_QUIET.has(e.state) || (!all && e.state === 'filament_loaded')) return undefined;
    const f = this.h?.formatEntityState?.(e);
    return f && f !== e.state ? f : sentence(e.state);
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

  /**
   * How the AMS units are drawn, ams_layout's 'auto' resolved. Not named layout(): Home Assistant sets
   * a layout property on every dashboard card, which replaced the method (1.09–1.10).
   */
  private amsLayout(): Exclude<AmsLayout, 'auto'> {
    const l = this._config?.ams_layout ?? 'auto';
    if (l === 'top' || l === 'row' || l === 'none') return l;
    const n = this.amsUnits.filter((u) => this.drawable(u)).length;
    return n === 1 && this.drawable(this.amsUnits[0]) ? 'top' : n > 0 ? 'row' : 'none';
  }

  /** AMS 1 drawn on top of the printer. */
  private showAms(): boolean {
    return this.amsLayout() === 'top' && this.amsUnits.length > 0 && this.drawable(this.amsUnits[0]);
  }

  /** The units drawn on their own, beside the printer: every one, or all but the one on top. */
  private rowUnits(): AmsUnit[] {
    const l = this.amsLayout();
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

  /**
   * Filament loads or unloads only while the printer is on and not printing
   * (or already changing filament): the integration's actions would
   * otherwise fight the print.
   */
  private canSwap(): boolean {
    const p = this.phase();
    if (p !== 'idle' && p !== 'finished' && p !== 'failed') return false;
    return !/changing_filament|filament_loading|filament_unloading/.test(this.st('stage') ?? '');
  }

  /**
   * The AMS (or the external spool) whose filament is in the extruder: the
   * device the integration's unload action names. None when the extruder's
   * sensor says it's empty.
   */
  private loadedDevice(): string | undefined {
    const ex = this.ent('extruder');
    if (ex && isAvailable(ex) && ex.state === 'off') return undefined;
    const at = this.ent('active_tray');
    const idx = Number(at?.attributes.ams_index);
    if (at && isAvailable(at) && at.state !== 'none' && Number.isFinite(idx)) {
      // the integration counts AMS units from 0, and the external spool as 255 (254 for a second one)
      if (idx >= 254) return this.extDevice;
      return (this.amsUnits.find((u) => u.index === idx + 1) ?? this.amsUnits[0])?.device;
    }
    return ex?.state === 'on' ? (this.extDevice ?? this.amsUnits[0]?.device) : undefined;
  }

  /**
   * A load or unload just asked for, until the printer reports it done (the
   * spool asked for feeding the extruder, or the extruder empty): at most 8
   * seconds, by when the printer's stage shows it at work.
   */
  private filamentBusy(): 'load' | 'unload' | undefined {
    const p = this.pending<string | undefined>('filament', undefined);
    if (!p) return undefined;
    const loaded = this.loadedDevice();
    const spools = [...this.amsUnits.flatMap((u) => u.trays.map((id) => this.spool(id, ''))), ...(this.extId ? [this.spool(this.extId, '')] : [])];
    const done = p === 'unload' ? !loaded : !!loaded && spools.some((s) => s.active && `load:${s.id}` === p);
    if (done) {
      this.clearPending('filament');
      return undefined;
    }
    return p === 'unload' ? 'unload' : 'load';
  }

  private load(s: Spool): void {
    this.picking = false;
    this.setPending('filament', `load:${s.id}`, 8000);
    void this.call('bambu_lab', 'load_filament', { entity_id: s.id });
  }

  private unload(): void {
    this.unloadArmed = 0;
    const device = this.loadedDevice();
    if (!device) return;
    this.setPending('filament', 'unload', 8000);
    void this.call('bambu_lab', 'unload_filament', { device_id: device });
  }

  // ---- the job ----------------------------------------------------------------------------------------

  /** Time left (minutes), in whatever unit Home Assistant shows it. */
  private left(): number | undefined {
    return entityMinutes(this.ent('remaining'));
  }

  /**
   * The integration's download of the job's model file from the printer
   * (for its picture and its objects): 0–99 % while it runs; it rests at 100.
   */
  private downloading(): number | undefined {
    const v = this.num('download');
    return v !== undefined && v >= 0 && v < 100 ? v : undefined;
  }

  /**
   * The plate's objects (id and name, a repeated name numbered) and the ids
   * skipped so far, those just sent to be skipped included.
   */
  private plateObjects(): { all: PlateObject[]; skipped: Set<string> } {
    const o = this.attr<unknown>('objects', 'objects');
    const raw = o && typeof o === 'object' && !Array.isArray(o) ? Object.entries(o as Record<string, unknown>) : [];
    const names = raw.map(([id, n]) => (typeof n === 'string' && n.trim() ? n.trim() : `Object ${id}`));
    const count = new Map<string, number>();
    for (const n of names) count.set(n, (count.get(n) ?? 0) + 1);
    const seen = new Map<string, number>();
    const all = raw.map(([id], i): PlateObject => {
      const name = names[i];
      if ((count.get(name) ?? 0) < 2) return { id, name };
      const n = (seen.get(name) ?? 0) + 1;
      seen.set(name, n);
      return { id, name, n };
    });
    const s = this.attr<unknown>('skipped', 'objects');
    const skipped = new Set(Array.isArray(s) ? s.map((x) => String(x)) : []);
    for (const id of (this.pending<string>('skip', '') || '').split(',')) if (id) skipped.add(id);
    return { all, skipped };
  }

  private skip(): void {
    const ids = [...this.skipSel];
    this.skipArmed = 0;
    if (!ids.length || !this.deviceId) return;
    this.skipSel = new Set();
    this.skipOpen = false;
    // shown as skipped until the printer reports it
    this.setPending('skip', ids.join(','), 15000);
    void this.call('bambu_lab', 'skip_objects', { device_id: this.deviceId, objects: ids.join(',') });
  }

  /** An enum sensor's state in the integration's words ("Textured plate"), if it has one. */
  private enumText(role: 'plate' | 'nozzle_type'): string | undefined {
    const e = this.ent(role);
    if (!e || !isAvailable(e) || !e.state || e.state === 'unknown' || e.state === 'none' || e.state === 'null') return undefined;
    const f = this.h?.formatEntityState?.(e);
    return f && f !== e.state ? f : sentence(e.state);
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

  /** A heater's target says it's off at 0 °C, which Home Assistant may show as 32 °F. */
  private isOff(v: number, unit: string): boolean {
    return (unit === '°F' ? ((v - 32) * 5) / 9 : unit === 'K' ? v - 273.15 : v) < 1;
  }

  private targetText(role: 'nozzle_target' | 'bed_target', unit: string): string | undefined {
    const t = this.num(role);
    if (t === undefined) return undefined;
    return this.isOff(t, unit) ? 'Off' : `Target ${this.fmt(t, 0)} ${unit}`;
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
      const left = this.left();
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
      // in the units Home Assistant shows them in (grams or ounces, metres or feet…)
      const w = measured(this.ent('weight'), WEIGHT_DIGITS, 1);
      const len = measured(this.ent('length'), LENGTH_DIGITS, 2);
      const shown = p !== 'idle' && !!w;
      out.push({
        key: 'weight',
        label: 'Filament',
        icon: mdiWeightGram,
        value: shown ? this.fmt(w.value, w.digits) : '—',
        unit: shown ? w.unit || 'g' : undefined,
        sub: p !== 'idle' && len && len.value ? `${this.fmt(len.value, len.digits)} ${len.unit || 'm'}` : undefined,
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

  private trayButton(s: Spool, picking: boolean) {
    const pct = s.remain;
    const ring = s.empty || !s.color ? '' : pct !== undefined ? `background: conic-gradient(${s.color} ${pct * 3.6}deg, color-mix(in srgb, ${s.color} 28%, transparent) 0)` : `background: ${s.color}`;
    // picking a spool to load: an empty slot, or the spool already in the extruder, can't be picked
    const loaded = s.active && !!this.loadedDevice();
    const off = picking && (s.empty || loaded);
    const title = s.empty ? `${s.label}: empty` : picking ? (loaded ? `${s.label}: already loaded` : `Load ${s.name ?? s.type ?? s.label}`) : `${s.label}: ${s.name ?? ''}`;
    return html`<button
      class="tray ${s.active ? 'active' : ''} ${s.empty ? 'empty' : ''}"
      ?disabled=${off}
      title=${title}
      @click=${() => (picking ? this.load(s) : this.moreInfo(s.id))}
    >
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
    const bits = [
      rh && isFinite(Number(rh)) ? `${this.fmt(Number(rh), 0)} % RH` : '',
      hi && isFinite(Number(hi)) ? `humidity ${hi}/5` : '',
      this.unitReading(u.temp) ?? '',
    ].filter(Boolean);
    const status = this.unitStatus(u, true);
    return html`<div class="row-head unit">
      <span>${u.model && u.model !== 'AMS' ? u.model : 'AMS'} ${u.index}${status ? html` · <span class="val">${status}</span>` : nothing}</span>
      <span>${bits.join(' · ')}</span>
    </div>`;
  }

  private unitTrays(u: AmsUnit, picking: boolean) {
    return html`<div class="trays ${u.trays.length === 1 ? 'one' : ''} ${picking ? 'picking' : ''}">
      ${u.trays.map((id, i) => this.trayButton(this.spool(id, u.trays.length === 1 ? `AMS ${u.index}` : `Slot ${i + 1}`), picking))}
    </div>`;
  }

  private renderFilament() {
    const units = this.amsUnits.filter((u) => u.trays.length);
    const ext = this.ext();
    if (!units.length && !ext) return nothing;
    const swap = this.canSwap();
    const picking = this.picking && swap;
    const busy = this.filamentBusy();
    const loaded = this.loadedDevice();
    const any = [...units.flatMap((u) => u.trays.map((id) => this.spool(id, ''))), ...(ext ? [ext] : [])].some((s) => !s.empty && !(s.active && loaded));
    const armed = Date.now() - this.unloadArmed < 4000;
    return html`<div class="filament">
      ${units.map((u) => html`<div class="row">${this.unitHead(u)}${this.unitTrays(u, picking)}</div>`)}
      ${ext
        ? html`<div class="row">
            <div class="row-head"><span>External spool</span></div>
            <div class="trays one ${picking ? 'picking' : ''}">${this.trayButton(ext, picking)}</div>
          </div>`
        : nothing}
      ${swap && this.deviceId
        ? html`<div class="chips">
              ${picking
                ? html`<button
                    class="chip on"
                    @click=${() => {
                      this.picking = false;
                      this.requestUpdate();
                    }}
                  >
                    ${icon(mdiClose)} Cancel
                  </button>`
                : html`<button
                      class="chip"
                      ?disabled=${!any || !!busy}
                      title="Load a spool into the extruder"
                      @click=${() => {
                        this.picking = true;
                        this.unloadArmed = 0;
                        this.requestUpdate();
                      }}
                    >
                      ${icon(mdiTrayArrowDown)} Load
                    </button>
                    <button
                      class="chip ${armed ? 'confirm' : ''}"
                      ?disabled=${!loaded || !!busy}
                      title="Unload the filament in the extruder"
                      @click=${() => {
                        if (Date.now() - this.unloadArmed < 4000) this.unload();
                        else {
                          this.unloadArmed = Date.now();
                          setTimeout(() => this.requestUpdate(), 4100);
                        }
                        this.requestUpdate();
                      }}
                    >
                      ${icon(mdiTrayArrowUp)} ${armed ? 'Tap again to unload' : 'Unload'}
                    </button>`}
            </div>
            ${picking
              ? html`<div class="hint">Tap the spool to load. The printer heats the nozzle for it, and unloads the filament in the extruder first.</div>`
              : busy
                ? html`<div class="hint">${busy === 'load' ? 'Loading' : 'Unloading'}: the printer heats the nozzle first.</div>`
                : nothing}`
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
        // what it's busy with, else its humidity and temperature
        const status = this.unitStatus(u);
        const bits = status ? [status] : [Number.isFinite(rh) ? `${this.fmt(rh, 0)} % RH` : '', this.unitReading(u.temp) ?? ''].filter(Boolean);
        return html`<div class="amsunit">
          ${renderAmsPicture(this.amsUnits.indexOf(u), name, active >= 0 && !offline ? active : undefined, busy, this.uid, glAvailable())}
          <div class="amscap">${[name, ...bits].map((t, i) => html`${i ? '\u00a0· ' : ''}<span>${t}</span>`)}</div>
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
    // objects can be skipped while printing, as long as one is left to print
    const objs = this.plateObjects();
    const skippable = (p === 'printing' || p === 'paused') && !!this.deviceId && objs.all.length - objs.skipped.size >= 2;
    const skipOpen = this.skipOpen && skippable;
    return html`
      ${job && (this.eid('pause') || this.eid('resume') || this.eid('stop') || skippable)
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
            ${skippable
              ? html`<button
                  class="chip ${skipOpen ? 'on' : ''}"
                  title="Pick objects on the plate to stop printing"
                  @click=${() => {
                    this.skipOpen = !skipOpen;
                    this.skipSel = new Set();
                    this.skipArmed = 0;
                    this.requestUpdate();
                  }}
                >
                  ${icon(mdiCubeOffOutline)} Skip objects
                </button>`
              : nothing}
          </div>`
        : nothing}
      ${skipOpen ? this.renderSkip(objs) : nothing}
      ${this.renderTargets()}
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
        ${this.cameraChips()}
      </div>
      ${this.renderFilament()}
      ${this.renderFacts()}
    `;
  }

  /**
   * The camera: the integration's switch turns its feed on and off (the
   * chip shows which), and while it's on Live view opens it. Without the
   * switch, one chip opens the camera.
   */
  private cameraChips() {
    const cam = this.eid('camera');
    const live = (label: string) =>
      cam && !this._config?.demo ? html`<button class="chip" @click=${() => this.moreInfo(cam)}>${icon(mdiCamera)} ${label}</button>` : nothing;
    const sw = this.ent('camera_switch');
    if (!sw) return live('Camera');
    const on = this.pending('camera_switch', sw.state === 'on');
    return html`<button
        class="chip ${on ? 'on' : ''}"
        ?disabled=${!isAvailable(sw)}
        title="Turn the camera's feed into Home Assistant on or off"
        @click=${() => {
          this.setPending('camera_switch', !on);
          void this.call('switch', on ? 'turn_off' : 'turn_on', { entity_id: sw.entity_id });
        }}
      >
        ${icon(on ? mdiVideo : mdiVideoOff)} Camera <span class="state">${on ? 'On' : 'Off'}</span>
      </button>
      ${on ? live('Live view') : nothing}`;
  }

  /**
   * The nozzle's and the plate's targets, set through the integration's
   * number entities: a slider each (5° steps; the actual temperature marked
   * on it), up to what the X1-Carbon allows.
   */
  private renderTargets() {
    const sliders = [
      this.targetSlider('nozzle_set', 'Nozzle target', NOZZLE_MAX, 'nozzle'),
      this.targetSlider('bed_set', 'Bed target', BED_MAX, 'bed'),
    ].filter((s) => s !== nothing);
    return sliders.length ? html`<div class="targets">${sliders}</div>` : nothing;
  }

  private targetSlider(role: 'nozzle_set' | 'bed_set', label: string, maxC: number, actual: 'nozzle' | 'bed') {
    const e = this.ent(role);
    if (!e) return nothing;
    const unit = (e.attributes.unit_of_measurement as string | undefined) ?? '°C';
    const f = unit === '°F';
    const cap = f ? (maxC * 9) / 5 + 32 : maxC;
    const min = Number(e.attributes.min);
    const max = Number(e.attributes.max);
    const lo = Number.isFinite(min) ? min : f ? 32 : 0;
    const hi = Math.min(Number.isFinite(max) && max > lo ? max : cap, cap);
    const v = this.pending(role, this.num(role) ?? lo);
    const ok = isAvailable(e) && this.phase() !== 'offline';
    return html`<div class="row">
      <div class="row-head"><span>${label}</span><span class="val">${this.isOff(v, unit) ? 'Off' : `${this.fmt(v, 0)} ${unit}`}</span></div>
      <aa-slider
        novalue
        label=${label}
        unit=${` ${unit}`}
        .min=${lo}
        .max=${hi}
        .step=${5}
        .value=${Math.min(hi, Math.max(lo, v))}
        .marker=${this.num(actual)}
        ?disabled=${!ok}
        @value-changed=${(ev: CustomEvent) => {
          const nv = Number(ev.detail.value);
          this.setPending(role, nv, 10000);
          void this.call('number', 'set_value', { entity_id: e.entity_id, value: nv });
        }}
      ></aa-slider>
    </div>`;
  }

  /** The plate's objects, to pick which to stop printing: a second tap sends them. */
  private renderSkip(objs: { all: PlateObject[]; skipped: Set<string> }) {
    const left = objs.all.filter((o) => !objs.skipped.has(o.id)).length;
    const n = this.skipSel.size;
    const armed = Date.now() - this.skipArmed < 4000;
    const tooMany = n > 0 && n >= left;
    return html`<div class="row">
      <div class="row-head">
        <span>Skip objects</span>
        <span class="val">${objs.skipped.size ? `${this.fmt(objs.skipped.size, 0)} of ${this.fmt(objs.all.length, 0)} skipped` : `${this.fmt(objs.all.length, 0)} on the plate`}</span>
      </div>
      <div class="objects">
        ${objs.all.map(({ id, name, n: k }) => {
          const done = objs.skipped.has(id);
          const sel = this.skipSel.has(id);
          const label = k ? `${name} ${k}` : name;
          return html`<button
            class="object ${sel ? 'sel' : ''}"
            ?disabled=${done}
            title=${done ? `${label}: skipped` : label}
            aria-label=${done ? `${label}: skipped` : label}
            aria-pressed=${sel ? 'true' : 'false'}
            @click=${() => {
              const next = new Set(this.skipSel);
              if (sel) next.delete(id);
              else next.add(id);
              this.skipSel = next;
              this.skipArmed = 0;
              this.requestUpdate();
            }}
          >
            ${icon(sel ? mdiCheckboxMarked : mdiCheckboxBlankOutline)}<span class="nm">${name}</span>${k ? html` <span class="no">${k}</span>` : nothing}
          </button>`;
        })}
      </div>
      <div class="chips">
        <button
          class="chip ${armed ? 'confirm' : ''}"
          ?disabled=${!n || tooMany}
          @click=${() => {
            if (Date.now() - this.skipArmed < 4000) this.skip();
            else {
              this.skipArmed = Date.now();
              setTimeout(() => this.requestUpdate(), 4100);
            }
            this.requestUpdate();
          }}
        >
          ${icon(mdiCubeOffOutline)} ${armed ? `Tap again to skip ${n}` : n ? `Skip ${n}` : 'Skip'}
        </button>
        <button
          class="chip"
          @click=${() => {
            this.skipOpen = false;
            this.skipSel = new Set();
            this.skipArmed = 0;
            this.requestUpdate();
          }}
        >
          ${icon(mdiClose)} Cancel
        </button>
      </div>
      <div class="hint">
        ${tooMany
          ? 'Leave at least one object to print: to skip them all, stop the print.'
          : "The printer stops printing the objects you pick, for the rest of the print. It can't print them again."}
      </div>
    </div>`;
  }

  /** The job's and the printer's other facts, each opening its entity. */
  private renderFacts() {
    const p = this.phase();
    const job = p === 'printing' || p === 'paused' || p === 'preparing';
    const items: Fact[] = [];
    const add = (k: string, v: string | undefined, id?: string) => v && items.push({ k, v, id });
    if (job || p === 'finished' || p === 'failed') {
      add('Started', clockText(this.h, entityDate(this.ent('start_time')), true), this.eid('start_time'));
      const dl = this.downloading();
      if (job && dl !== undefined) add('Model download', `${this.fmt(dl, 0)} %`, this.eid('download'));
      const { all, skipped } = this.plateObjects();
      if (all.length) add('Objects', skipped.size ? `${this.fmt(all.length, 0)} · ${this.fmt(skipped.size, 0)} skipped` : this.fmt(all.length, 0), this.eid('objects'));
    }
    add('Plate', this.enumText('plate'), this.eid('plate'));
    const size = measured(this.ent('nozzle_size'), { mm: 1 }, 2);
    if (size && size.value > 0) {
      // a nozzle's size is named in millimetres (0.4 mm) even where Home Assistant shows lengths in inches
      const mm = size.unit === 'in' ? size.value * 25.4 : size.unit === 'cm' ? size.value * 10 : !size.unit || size.unit === 'mm' ? size.value : undefined;
      add('Nozzle', mm !== undefined ? `${this.fmt(mm, 1)} mm` : `${this.fmt(size.value, size.digits)} ${size.unit}`, this.eid('nozzle_size'));
    }
    add('Nozzle type', this.enumText('nozzle_type'), this.eid('nozzle_type'));
    const ex = this.ent('extruder');
    if (ex && isAvailable(ex)) add('Extruder', ex.state === 'on' ? 'Filament in' : 'No filament', ex.entity_id);
    const hb = this.num('heatbreak_fan');
    if (hb !== undefined) add('Heatbreak fan', hb > 0 ? `${this.fmt(hb, 0)} %` : 'Off', this.eid('heatbreak_fan'));
    const tl = this.ent('timelapse');
    if (tl && isAvailable(tl)) add('Timelapse', tl.state === 'on' ? (p === 'printing' ? 'Recording' : 'On') : 'Off', tl.entity_id);
    const used = entityMinutes(this.ent('usage'));
    if (used !== undefined) add('Total usage', `${this.fmt(used / 60, 0)} h`, this.eid('usage'));
    const fw = this.deviceId ? this.h?.devices?.[this.deviceId]?.sw_version : undefined;
    if (fw) add('Firmware', fw, this.eid('firmware'));
    return factsRow(items, this._config?.demo ? undefined : (id) => this.moreInfo(id));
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
    const left = this.left();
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
    const left = this.left();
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

