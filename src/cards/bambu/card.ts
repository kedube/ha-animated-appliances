import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import {
  mdiArrowDownBold,
  mdiArrowExpandDown,
  mdiArrowExpandUp,
  mdiArrowUpBold,
  mdiCamera,
  mdiCheckboxBlankOutline,
  mdiCheckboxMarked,
  mdiChevronDown,
  mdiChevronLeft,
  mdiChevronRight,
  mdiChevronUp,
  mdiClockEnd,
  mdiClose,
  mdiCloudSyncOutline,
  mdiCubeOffOutline,
  mdiDeleteOutline,
  mdiDoorOpen,
  mdiFan,
  mdiHeatWave,
  mdiHomeOutline,
  mdiHomeThermometerOutline,
  mdiLightbulbOn,
  mdiLightbulbOutline,
  mdiLockAlertOutline,
  mdiNfcVariant,
  mdiPause,
  mdiPlay,
  mdiPrinter3dNozzleHeat,
  mdiProgressClock,
  mdiRadiator,
  mdiRefresh,
  mdiRotate3dVariant,
  mdiSend,
  mdiStethoscope,
  mdiStop,
  mdiTools,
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
import { TOY_MIN_H, printShape, toyHalfWidth, type PrintShape } from './toys';
import { msg, t, tn, tx } from '../../i18n';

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
  | 'usage'
  | 'printer_name'
  | 'print_type'
  | 'gcode_file'
  | 'gcode_downloaded'
  | 'pick_image'
  | 'serial'
  | 'ip'
  | 'wifi'
  | 'lan_mode'
  | 'mqtt_encryption'
  | 'mqtt_mode'
  | 'sdcard'
  | 'refresh'
  | 'hybrid_blocked'
  | 'inventory';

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
  /** What the plate shows printing: a toy the job's name picks (auto, the default), one of the toys, or the vase. */
  print_shape?: PrintShape | 'auto';
  ams_layout?: AmsLayout;
}

/** What the printer is doing, as far as Home Assistant can tell. */
type Phase = 'missing' | 'offline' | 'idle' | 'preparing' | 'printing' | 'paused' | 'finished' | 'failed';
/** What the toolhead is doing. */
type Activity = 'print' | 'probe' | 'purge' | 'park' | 'home';

/** The Bambu Lab integration (greghesp/ha-bambulab). */
const PLATFORMS = ['bambu_lab'];

/** A Bambu Lab printer's device (not its AMS, external spool, hotend rack…, nor the account's filament inventory). */
export function isBambuPrinter(d: { manufacturer: string; model: string; name: string; modelId: string }): boolean {
  return /bambu/.test(d.manufacturer) && !/ams|external spool|hotend|purifier|rack|filament manager/.test(d.model);
}

/** The stages before a print's first layer that probe the plate, and those that load, purge or wipe. */
const PROBE = /bed_level|auto_bed_leveling|scanning_bed_surface|measuring_surface|inspecting_first_layer|calibrating_micro_lidar|identifying_build_plate|check_plaform|calibrating_live_view/;
const PURGE = /changing_filament|filament_loading|filament_unloading|cleaning_nozzle_tip|calibrating_extrusion|check_material|calibrating_cutter/;

/** How fast each speed profile runs, against Standard (Bambu Studio's 50 / 100 / 124 / 166 %). */
const SPEED_RATE: Record<string, number> = { silent: 0.5, standard: 1, sport: 1.24, ludicrous: 1.66 };
const SPEEDS = ['silent', 'standard', 'sport', 'ludicrous'] as const;
/** The speed profiles' names, as the card shows them. */
const SPEED_NAMES: Record<string, string> = { silent: msg('Silent'), standard: msg('Standard'), sport: msg('Sport'), ludicrous: msg('Ludicrous') };
const speedLabel = (s: string) => (SPEED_NAMES[s] ? t(SPEED_NAMES[s]) : sentence(s));

/** Decimals for the print's weight and length, by the unit Home Assistant shows them in. */
const WEIGHT_DIGITS: Record<string, number> = { g: 1, mg: 0, kg: 3, oz: 2, lb: 3 };
const LENGTH_DIGITS: Record<string, number> = { m: 2, ft: 1, yd: 1, cm: 0, mm: 0, in: 0, km: 3, mi: 3 };

/** The X1-Carbon's hottest nozzle and plate (°C): the integration's targets allow more, the printer won't. */
const NOZZLE_MAX = 300;
const BED_MAX = 110;

/** An AMS's own status when it's busy (idle, or unknown, says nothing). */
const AMS_QUIET = new Set(['idle', 'unknown', 'unavailable', '']);

/** An AMS's status in the integration's words where they aren't its state's, for when Home Assistant has no translation. */
const AMS_WORDS: Record<string, string> = {
  rfid_identifying: msg('Identifying RFID'),
  pulling_back_filament: msg('Pulling back current filament'),
  checking_position: msg('Checking filament position'),
};

/** The AMS units that dry their filament (the integration's AMS_DRYING_MODELS), and the hottest each dries at (°C). */
const DRYING_MAX: Record<string, number> = { 'AMS 2 Pro': 65, 'AMS HT': 85, 'AMS 3H': 65 };

/** How hot the nozzle must be (°C) before the integration extrudes or retracts. */
const EXTRUDE_MIN = 170;

/** The integration's actions under Actions: each is offered only where the installed integration has it. */
const ACTIONS = ['move_axis', 'extrude_retract', 'read_rfid', 'start_filament_drying', 'force_filament_sync', 'send_command', 'clear_file_cache'] as const;

/** A CSS colour as RGB, through a one-pixel canvas (any syntax the browser knows). */
const rgbCache = new Map<string, [number, number, number]>();
function cssRgb(c: string): [number, number, number] {
  let v = rgbCache.get(c);
  if (v) return v;
  v = [128, 128, 128];
  const cv = document.createElement('canvas');
  cv.width = cv.height = 1;
  const g = cv.getContext('2d', { willReadFrequently: true });
  if (g) {
    g.fillStyle = '#808080';
    g.fillStyle = c;
    g.fillRect(0, 0, 1, 1);
    const d = g.getImageData(0, 0, 1, 1).data;
    v = [d[0], d[1], d[2]];
  }
  rgbCache.set(c, v);
  return v;
}

/**
 * A stage's name where Home Assistant has no translation for it: near enough the integration's own English,
 * translated; with `english`, as the printer's own screen shows it.
 */
function stageText(s: string, english = false): string {
  if (s === 'paused_user') return english ? 'Paused by user' : t('Paused by user');
  const m = /^paused_(.+)$/.exec(s);
  if (!m) return sentence(s);
  const reason = m[1].replace(/_/g, ' ');
  return english ? `Paused: ${reason}` : t('Paused: {reason}', { reason });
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
  /** Its serial number, by which the integration knows its device. */
  serial?: string;
  /** On a unit that dries its filament: whether it's drying, and for how much longer. */
  drying?: string;
  dryLeft?: string;
}

/**
 * The plate's pick image, decoded and cropped to the objects: each pixel's object id (-1 where there's
 * none) and its opacity, and the ids in it.
 */
interface PickImage {
  key: string;
  state: 'loading' | 'ready' | 'failed';
  w: number;
  h: number;
  ids?: Int32Array;
  alpha?: Uint8ClampedArray;
  present?: Set<number>;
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
      /* the plate's pick image: its objects, recoloured, to tap */
      canvas.pick {
        display: block;
        margin: 0 auto;
        max-width: 100%;
        max-height: 180px;
        cursor: pointer;
      }
      /* the menus under the controls: the integration's actions, the printer's diagnostics */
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
      /* Move: the toolhead's pad, and the bed's up and down */
      .move {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 10px 28px;
      }
      .dpad {
        display: grid;
        grid-template-columns: repeat(3, 44px);
        grid-auto-rows: 44px;
        gap: 4px;
      }
      .zpad {
        display: grid;
        grid-template-rows: 44px auto 44px;
        justify-items: center;
        align-items: center;
        gap: 4px;
      }
      .zpad .zl {
        font-size: 0.75rem;
        color: var(--aa-fg2);
      }
      .pad {
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        padding: 0;
        border: none;
        border-radius: 12px;
        background: var(--aa-surface);
        color: var(--aa-fg);
        cursor: pointer;
      }
      .pad:hover {
        background: var(--aa-surface-strong);
      }
      .pad svg {
        width: 22px;
        height: 22px;
      }
      .pad.home svg {
        color: var(--aa-accent);
      }
      .pad[disabled] {
        opacity: 0.45;
        cursor: default;
      }
      .steps {
        justify-self: center;
        width: 100%;
        max-width: 240px;
      }
      /* a line of G-code to send */
      .gcode {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .gcode input {
        flex: 1;
        /* its 20 characters' worth would otherwise set the row's least width, wider than a narrow card */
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
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 0.84rem;
      }
      .gcode input:focus {
        outline: 2px solid color-mix(in srgb, var(--aa-accent) 60%, transparent);
        outline-offset: 1px;
      }
      .gcode input[disabled] {
        opacity: 0.45;
      }
    `,
    factStyles,
  ];

  protected readonly primaryRole = 'status' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Bambu Lab X1-Carbon');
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
    // the name the printer has in Bambu Studio (set up through Bambu Cloud only), where the job came from, its files
    printer_name: { domains: ['sensor'], keys: ['printer_name'], patterns: [/_printer_name$/] },
    print_type: { domains: ['sensor'], keys: ['print_type'], patterns: [/_print_type$/] },
    gcode_file: { domains: ['sensor'], keys: ['gcode_file'], patterns: [/_gcode_file(name)?$/] },
    gcode_downloaded: { domains: ['sensor'], keys: ['gcode_file_downloaded'], patterns: [/_gcode_file_downloaded$/] },
    pick_image: { domains: ['image'], keys: ['pick_image'], patterns: [/_pick_image$/] },
    // diagnostics
    serial: { domains: ['sensor'], keys: ['serial'], patterns: [/_serial(_number)?$/] },
    ip: { domains: ['sensor'], keys: ['ip_address'], patterns: [/_ip_address$/] },
    wifi: { domains: ['sensor'], keys: ['wifi_signal'], patterns: [/_wi_?fi_signal$/] },
    lan_mode: { domains: ['binary_sensor'], keys: ['developer_lan_mode'], patterns: [/_developer_lan_mode$/] },
    mqtt_encryption: { domains: ['binary_sensor'], keys: ['mqtt_encryption'], patterns: [/_mqtt_encryption$/] },
    mqtt_mode: { domains: ['sensor'], keys: ['mqtt_mode'], patterns: [/_mqtt_(connection_)?mode$/] },
    sdcard: { domains: ['sensor'], keys: ['sdcard_status'], patterns: [/_sd_?card(_status)?$/] },
    refresh: { domains: ['button'], keys: ['refresh'], patterns: [/_force_refresh$/] },
    // a P1's firmware blocks control while Bambu Cloud has it and the integration connects locally
    hybrid_blocked: { domains: ['binary_sensor'], keys: ['hybrid_mode_blocks_control'], patterns: [/_hybrid_mqtt_control_blocked$/, /_hybrid_mode_blocks_control$/] },
    // the 2.4 releases' filament inventory, a sensor on the printer (later ones give it a device of its own)
    inventory: { domains: ['sensor'], keys: ['filament_inventory'], patterns: [/_filament_inventory$/] },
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
  /** The menu open under the controls: the integration's actions, or the printer's diagnostics. */
  private openMenu?: 'actions' | 'diagnostics';
  /** How far each tap of Move goes (mm). */
  private moveStep = 10;
  /** The drying picked for each AMS that dries (by device): temperature (°C), hours, whether its spools turn. */
  private drySet = new Map<string, { temp: number; hours: number; rotate: boolean }>();
  /** The G-code typed to send, and Send waiting for its second tap. */
  private gcode = '';
  private gcodeArmed = 0;
  /** What Clear empties of the integration's file cache, and Clear waiting for its second tap. */
  private cacheType = 'all';
  private cacheArmed = 0;
  /** What an action came back with, shown under it for a while (its words made as it's shown, in the language of the moment). */
  private note?: { key: string; text: () => string; tone: 'ok' | 'warn'; until: number };
  /** Whether the integration keeps a Bambu Cloud filament inventory (force_filament_sync refreshes it). */
  private inventory = false;
  /** The plate's pick image, once loaded. */
  private pick?: PickImage;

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
    // the account's filament inventory is a device of its own ("Filament Manager"), not linked to the printer
    this.inventory = Object.values(h.devices ?? {}).some(
      (d) =>
        (d.identifiers ?? []).some(([dom, id]) => dom === 'bambu_lab' && String(id).startsWith('filament_inventory_')) ||
        (d.model === 'Filament Manager' && /bambu/i.test(d.manufacturer ?? '')),
    );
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
      const bins = ents.filter((e) => e.id.startsWith('binary_sensor.'));
      this.amsUnits.push({
        device: d.id,
        index: idx,
        model,
        trays,
        humidityIndex: find('humidity_index', /_humidity_index$/),
        humidity: find('humidity', /_humidity$/),
        temp: find('ams_temp', /_temperature$/),
        status: find('ams_status', /_status$/),
        // the integration names an AMS's device after its printer and keeps its serial number as the device's identifier
        serial: d.serial_number || d.identifiers?.find(([dom]) => dom === 'bambu_lab')?.[1] || undefined,
        drying: (bins.find((e) => e.key === 'drying') ?? bins.find((e) => /_drying$/.test(e.obj)))?.id,
        dryLeft: find('remaining_drying_time', /_remaining_drying_time$/),
      });
    }
    this.amsUnits.sort((a, b) => a.index - b.index);
  }

  protected extraWatched(): string[] {
    const out: string[] = [];
    for (const u of this.amsUnits)
      out.push(...u.trays, ...[u.humidityIndex, u.humidity, u.temp, u.status, u.drying, u.dryLeft].filter((x): x is string => !!x));
    if (this.extId) out.push(this.extId);
    return out;
  }

  /** "AMS 1", "AMS 2 Pro 2": a unit as the card names it. */
  private unitName(u: AmsUnit): string {
    return u.model && u.model !== 'AMS' ? `${u.model} ${u.index}` : t('AMS {n}', { n: u.index });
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
    let busy: string | undefined;
    if (e && !AMS_QUIET.has(e.state) && (all || e.state !== 'filament_loaded')) {
      const f = this.h?.formatEntityState?.(e);
      busy = f && f !== e.state ? f : AMS_WORDS[e.state] ? t(AMS_WORDS[e.state]) : sentence(e.state);
    }
    // the unit's status has no word for drying: its own sensors tell
    const dry = this.unitDrying(u);
    const drying = dry.on ? (dry.left ? t('Drying, {time} left', { time: duration(dry.left) }) : t('Drying')) : undefined;
    return [busy, drying].filter(Boolean).join(' · ') || undefined;
  }

  /** Whether a unit that dries its filament is drying it, and the minutes it has left. */
  private unitDrying(u: AmsUnit): { on: boolean; left?: number } {
    const left = u.dryLeft ? entityMinutes(this.h?.states[u.dryLeft]) : undefined;
    return { on: u.drying ? this.h?.states[u.drying]?.state === 'on' : (left ?? 0) > 0, left };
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
    return u.trays.map((id, i) => this.spool(id, `${t('AMS {n}', { n: u.index })} · ${i + 1}`));
  }

  private ext(): Spool | undefined {
    return this.extId ? this.spool(this.extId, t('External')) : undefined;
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
    // the integration refuses to load or unload while the printer wants signed commands
    if (this.blocked() || !this.offers('load_filament')) return false;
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
    const names = raw.map(([id, n]) => (typeof n === 'string' && n.trim() ? n.trim() : t('Object {n}', { n: id })));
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

  /** Pick an object on the plate to skip, or unpick it. */
  private toggleSkip(id: string): void {
    const next = new Set(this.skipSel);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.skipSel = next;
    this.skipArmed = 0;
    this.requestUpdate();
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
  private enumText(role: Role): string | undefined {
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

  /** The stage's name, Home Assistant's or the card's (in English with `english`, for the printer's screen). */
  private stageName(english = false): string | undefined {
    const e = this.ent('stage');
    if (!e || !isAvailable(e) || e.state === 'idle' || e.state === 'printing' || e.state === 'offline') return undefined;
    const f = this.h?.formatEntityState?.(e);
    return f && f !== e.state ? f : stageText(e.state, english);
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

  /** What the plate shows printing (toys.ts): the configured shape, else the toy the job's name picks. */
  private shape(): PrintShape {
    return printShape(this._config?.print_shape, this.st('task') || this.st('gcode_file') || undefined);
  }

  /**
   * How tall what's printing stands when it's done, and how much of it is printed (mm): as tall as the
   * print (its layers × layer_height, 90 mm if the layers aren't known), a toy at least TOY_MIN_H. A toy is
   * printed as far as the job's percentage (its layers if there's none); the vase as far as its layers (its
   * percentage if there are none), as the card always drew it.
   */
  private heights(): { full: number; done: number } {
    const total = this.num('total_layers') ?? 0;
    let lh = this.layerH();
    if (total * lh > BUILD_H - 6) lh = (BUILD_H - 6) / total;
    const real = total > 0 ? total * lh : 90;
    const full = this.shape() === 'vase' ? real : Math.min(BUILD_H - 6, Math.max(real, TOY_MIN_H));
    const p = this.phase();
    if (p === 'finished') return { full, done: full };
    const pct = this.num('progress');
    const layer = this.num('layer');
    const byLayer = layer !== undefined ? (layer * lh) / real : undefined;
    const byPct = pct !== undefined ? pct / 100 : undefined;
    const frac = (this.shape() === 'vase' ? byLayer ?? byPct : byPct ?? byLayer) ?? 0;
    return { full, done: full * Math.min(1, Math.max(0, frac)) };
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
    if (this.blocked()) return false;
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
    return on ? t('Pause print') : t('Resume print');
  }

  protected togglePower(): void {
    this.press(this.isOn() ? 'pause' : 'resume');
  }

  /** A button entity's state is when it was last pressed, `unknown` if never: only `unavailable` means it can't be pressed now. */
  private pressable(role: 'pause' | 'resume' | 'stop'): boolean {
    const s = this.st(role);
    return s !== undefined && s !== 'unavailable' && !this.blocked();
  }

  private press(role: 'pause' | 'resume' | 'stop'): void {
    const id = this.eid(role);
    if (!id) return;
    this.setPending('job', role, 8000);
    void this.call('button', 'press', { entity_id: id });
  }

  /**
   * The integration names a printer "<model>_<serial>" (X1C_00M09A…) until it's renamed: then the name it
   * has in Bambu Studio, which the integration reports when it's set up through Bambu Cloud, or else what
   * it is. A name set in Home Assistant or the card's `name` wins.
   */
  protected cardTitle(): string {
    const title = super.cardTitle();
    if (this._config?.name || !/^[A-Z0-9]{2,8}_[0-9A-Z]{10,}$/i.test(title)) return title;
    const own = this.ownName();
    if (own) return own;
    const model = `${(this.deviceId && this.h?.devices?.[this.deviceId]?.model) || title.split('_')[0]}`.toUpperCase();
    const MODELS: Record<string, string> = { X1C: 'X1-Carbon', X1: 'X1', X1E: 'X1E', P1S: 'P1S', P1P: 'P1P', A1: 'A1', A1MINI: 'A1 mini', H2D: 'H2D' };
    return MODELS[model] ? `Bambu Lab ${MODELS[model]}` : t(this.defaultName);
  }

  protected statusText(): string {
    const p = this.phase();
    const pct = this.num('progress');
    switch (p) {
      case 'missing':
        return t('Not found');
      case 'offline':
        return t('Offline');
      case 'printing': {
        const sg = this.stageName();
        return [t('Printing'), pct !== undefined ? `${this.fmt(pct)} %` : '', sg ?? ''].filter(Boolean).join(' · ');
      }
      case 'preparing':
        return this.stageName() ?? t('Preparing');
      case 'paused':
        return this.stageName() ?? t('Paused');
      case 'finished':
        return t('Finished');
      case 'failed':
        return t('Failed');
      default:
        return t('Idle');
    }
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    const p = this.phase();
    if (p === 'offline') {
      out.push({ icon: mdiWifiOff, tone: 'warn', text: t("Home Assistant can't reach the printer: it's switched off, asleep or off the network.") });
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
      if (!out.length) out.push({ icon: ICON_WARN, tone: 'warn', text: t('The printer reports a problem (HMS). Check its screen or Bambu Handy.') });
    }
    const err = this.ent('error');
    if (err?.state === 'on') {
      const error = err.attributes.error as string | undefined;
      out.push({ icon: ICON_WARN, tone: 'error', text: error ? t('Print error: {error}', { error }) : t('The printer reports a print error.') });
    }
    if (p === 'paused') {
      const sg = this.st('stage') ?? '';
      if (sg === 'paused_filament_runout') out.push({ icon: ICON_WARN, tone: 'warn', text: t('Paused: the filament ran out. Load more, then resume.') });
      else if (sg && sg !== 'paused_user' && sg.startsWith('paused_')) out.push({ icon: ICON_WARN, tone: 'warn', text: `${this.stageName() ?? stageText(sg)}.` });
    }
    if (p === 'failed' && err?.state !== 'on') out.push({ icon: ICON_WARN, tone: 'warn', text: t('The last print failed or was stopped.') });
    if (this.isTrue('door') && (p === 'printing' || p === 'preparing')) out.push({ icon: mdiDoorOpen, tone: 'info', text: t('The door is open.') });
    for (const u of this.amsUnits) {
      const hi = u.humidityIndex ? Number(this.h?.states[u.humidityIndex]?.state) : NaN;
      if (hi >= 4) out.push({ icon: mdiWaterPercent, tone: 'warn', text: t('AMS {n} is damp (humidity {level} of 5): dry or change its desiccant.', { n: u.index, level: hi }) });
    }
    // the integration's own repair says the same
    if (this.blocked())
      out.push({
        icon: mdiLockAlertOutline,
        tone: 'info',
        text: t('MQTT encryption is on and developer LAN mode is off, so Home Assistant can only switch the light. Turn on developer LAN mode on the printer to control it.'),
      });
    else if (this.hybrid())
      out.push({
        icon: mdiLockAlertOutline,
        tone: 'info',
        text: t('Bambu Cloud has the printer while the integration connects to it locally (hybrid mode), which blocks setting temperatures and reprinting from history. Switch the integration’s connection to Bambu Cloud for full control.'),
      });
    if (this.st('firmware') === 'on') out.push({ icon: mdiUpdate, tone: 'info', text: t('A firmware update is available for the printer.') });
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
    const target = this.num(role);
    if (target === undefined) return undefined;
    return this.isOff(target, unit) ? t('Off') : t('Target {temp}', { temp: `${this.fmt(target, 0)} ${unit}` });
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
        label: t('Progress'),
        icon: mdiProgressClock,
        value: p === 'idle' ? '—' : this.fmt(p === 'finished' ? 100 : this.num('progress'), 0),
        unit: p === 'idle' ? undefined : '%',
        sub: total && (job || p === 'finished' || p === 'failed') ? t('Layer {n} of {total}', { n: this.fmt(layer, 0), total: this.fmt(total, 0) }) : undefined,
        entity: this.eid('progress'),
      });
    }
    if (this.ent('remaining')) {
      const left = this.left();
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
    if (this.ent('nozzle')) {
      const [v, u] = this.temp('nozzle');
      out.push({ key: 'nozzle', label: t('Nozzle'), icon: mdiPrinter3dNozzleHeat, value: v, unit: u, sub: this.targetText('nozzle_target', u), entity: this.eid('nozzle') });
    }
    if (this.ent('bed')) {
      const [v, u] = this.temp('bed');
      out.push({ key: 'bed', label: t('Bed'), icon: mdiRadiator, value: v, unit: u, sub: this.targetText('bed_target', u), entity: this.eid('bed') });
    }
    if (this.ent('chamber')) {
      const [v, u] = this.temp('chamber');
      out.push({ key: 'chamber', label: t('Chamber'), icon: mdiHomeThermometerOutline, value: v, unit: u, entity: this.eid('chamber') });
    }
    if (this.ent('weight')) {
      // in the units Home Assistant shows them in (grams or ounces, metres or feet…)
      const w = measured(this.ent('weight'), WEIGHT_DIGITS, 1);
      const len = measured(this.ent('length'), LENGTH_DIGITS, 2);
      const shown = p !== 'idle' && !!w;
      out.push({
        key: 'weight',
        label: t('Filament'),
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

  private fanChip(role: 'cooling_fan' | 'aux_fan' | 'chamber_fan', label: string, title: string) {
    const e = this.ent(role);
    if (!e) return nothing;
    const on = e.state === 'on';
    const pct = e.attributes.percentage as number | undefined;
    return html`<button class="chip ${on ? 'on' : ''}" ?disabled=${!isAvailable(e) || this.blocked()} title=${title} @click=${() => this.moreInfo(e.entity_id)}>
      ${icon(mdiFan)} ${label} <span class="state">${on ? (pct !== undefined ? `${this.fmt(pct, 0)} %` : t('On')) : t('Off')}</span>
    </button>`;
  }

  private trayButton(s: Spool, picking: boolean) {
    const pct = s.remain;
    const ring = s.empty || !s.color ? '' : pct !== undefined ? `background: conic-gradient(${s.color} ${pct * 3.6}deg, color-mix(in srgb, ${s.color} 28%, transparent) 0)` : `background: ${s.color}`;
    // picking a spool to load: an empty slot, or the spool already in the extruder, can't be picked
    const loaded = s.active && !!this.loadedDevice();
    const off = picking && (s.empty || loaded);
    const title = s.empty
      ? t('{slot}: empty', { slot: s.label })
      : picking
        ? loaded
          ? t('{slot}: already loaded', { slot: s.label })
          : t('Load {name}', { name: s.name ?? s.type ?? s.label })
        : `${s.label}: ${s.name ?? ''}`;
    return html`<button
      class="tray ${s.active ? 'active' : ''} ${s.empty ? 'empty' : ''}"
      ?disabled=${off}
      title=${title}
      @click=${() => (picking ? this.load(s) : this.moreInfo(s.id))}
    >
      <span class="sw" style=${ring}></span>
      <span>
        <div class="t">${s.empty ? tx('state', 'Empty') : s.type || s.name || '—'}</div>
        <div class="s">${s.empty ? s.label : pct !== undefined ? `${this.fmt(pct, 0)} %` : s.label}</div>
      </span>
    </button>`;
  }

  private unitHead(u: AmsUnit) {
    const hi = u.humidityIndex ? this.h?.states[u.humidityIndex]?.state : undefined;
    const rh = u.humidity ? this.h?.states[u.humidity]?.state : undefined;
    const bits = [
      rh && isFinite(Number(rh)) ? t('{pct} % RH', { pct: this.fmt(Number(rh), 0) }) : '',
      hi && isFinite(Number(hi)) ? t('humidity {level}/5', { level: hi }) : '',
      this.unitReading(u.temp) ?? '',
    ].filter(Boolean);
    const status = this.unitStatus(u, true);
    return html`<div class="row-head unit">
      <span>${this.unitName(u)}${status ? html` · <span class="val">${status}</span>` : nothing}</span>
      <span>${bits.join(' · ')}</span>
    </div>`;
  }

  private unitTrays(u: AmsUnit, picking: boolean) {
    return html`<div class="trays ${u.trays.length === 1 ? 'one' : ''} ${picking ? 'picking' : ''}">
      ${u.trays.map((id, i) => this.trayButton(this.spool(id, u.trays.length === 1 ? t('AMS {n}', { n: u.index }) : t('Slot {n}', { n: i + 1 })), picking))}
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
            <div class="row-head"><span>${t('External spool')}</span></div>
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
                    ${icon(mdiClose)} ${t('Cancel')}
                  </button>`
                : html`<button
                      class="chip"
                      ?disabled=${!any || !!busy}
                      title=${t('Load a spool into the extruder')}
                      @click=${() => {
                        this.picking = true;
                        this.unloadArmed = 0;
                        this.requestUpdate();
                      }}
                    >
                      ${icon(mdiTrayArrowDown)} ${t('Load')}
                    </button>
                    <button
                      class="chip ${armed ? 'confirm' : ''}"
                      ?disabled=${!loaded || !!busy}
                      title=${t('Unload the filament in the extruder')}
                      @click=${() => {
                        if (Date.now() - this.unloadArmed < 4000) this.unload();
                        else {
                          this.unloadArmed = Date.now();
                          setTimeout(() => this.requestUpdate(), 4100);
                        }
                        this.requestUpdate();
                      }}
                    >
                      ${icon(mdiTrayArrowUp)} ${armed ? t('Tap again to unload') : t('Unload')}
                    </button>`}
            </div>
            ${picking
              ? html`<div class="hint">${t('Tap the spool to load. The printer heats the nozzle for it, and unloads the filament in the extruder first.')}</div>`
              : busy
                ? html`<div class="hint">${busy === 'load' ? t('Loading: the printer heats the nozzle first.') : t('Unloading: the printer heats the nozzle first.')}</div>`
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
        const name = this.unitName(u);
        const rh = u.humidity ? Number(this.h?.states[u.humidity]?.state) : NaN;
        // what it's busy with, else its humidity and temperature
        const status = this.unitStatus(u);
        const bits = status ? [status] : [Number.isFinite(rh) ? t('{pct} % RH', { pct: this.fmt(rh, 0) }) : '', this.unitReading(u.temp) ?? ''].filter(Boolean);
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
    const speedOk = this.has('speed_select') && p === 'printing' && !this.blocked();
    const speed = this.pending('speed', this.speedName());
    const opts: SegmentOption[] = SPEEDS.map((s) => ({ value: s, label: speedLabel(s) }));
    const light = this.ent('light');
    const lightOn = this.pending('light', light?.state === 'on');
    const armed = Date.now() - this.stopArmed < 4000;
    // objects can be skipped while printing, as long as one is left to print
    const objs = this.plateObjects();
    const skippable = (p === 'printing' || p === 'paused') && !!this.deviceId && !this.blocked() && this.offers('skip_objects') && objs.all.length - objs.skipped.size >= 2;
    const skipOpen = this.skipOpen && skippable;
    return html`
      ${job && (this.eid('pause') || this.eid('resume') || this.eid('stop') || skippable)
        ? html`<div class="chips">
            ${p === 'paused'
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
              : nothing}
            ${skippable
              ? html`<button
                  class="chip ${skipOpen ? 'on' : ''}"
                  title=${t('Pick objects on the plate to stop printing')}
                  @click=${() => {
                    this.skipOpen = !skipOpen;
                    this.skipSel = new Set();
                    this.skipArmed = 0;
                    this.requestUpdate();
                  }}
                >
                  ${icon(mdiCubeOffOutline)} ${t('Skip objects')}
                </button>`
              : nothing}
          </div>`
        : nothing}
      ${skipOpen ? this.renderSkip(objs) : nothing}
      ${this.renderTargets()}
      ${this.ent('speed_select') || this.ent('speed')
        ? html`<div class="row">
            <div class="row-head">
              <span>${t('Speed')}</span>
              <span class="val">${p === 'printing' || !this.ent('speed_select') || this.blocked() ? speedLabel(speed) : t('While printing')}</span>
            </div>
            <aa-segmented
              .options=${opts}
              .value=${speed}
              label=${t('Printing speed')}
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
              ${icon(lightOn ? mdiLightbulbOn : mdiLightbulbOutline)} ${t('Light')} <span class="state">${lightOn ? t('On') : t('Off')}</span>
            </button>`
          : nothing}
        ${this.fanChip('cooling_fan', t('Part'), t('Part fan'))}${this.fanChip('aux_fan', t('Aux'), t('Aux fan'))}${this.fanChip('chamber_fan', t('Chamber'), t('Chamber fan'))}
        ${this.cameraChips()}
      </div>
      ${this.renderFilament()}
      ${this.renderFacts()}
      ${this.renderMenus()}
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
    if (!sw) return live(t('Camera'));
    const on = this.pending('camera_switch', sw.state === 'on');
    return html`<button
        class="chip ${on ? 'on' : ''}"
        ?disabled=${!isAvailable(sw)}
        title=${t("Turn the camera's feed into Home Assistant on or off")}
        @click=${() => {
          this.setPending('camera_switch', !on);
          void this.call('switch', on ? 'turn_off' : 'turn_on', { entity_id: sw.entity_id });
        }}
      >
        ${icon(on ? mdiVideo : mdiVideoOff)} ${t('Camera')} <span class="state">${on ? t('On') : t('Off')}</span>
      </button>
      ${on ? live(t('Live view')) : nothing}`;
  }

  /**
   * The nozzle's and the plate's targets, set through the integration's
   * number entities: a slider each (5° steps; the actual temperature marked
   * on it), up to what the X1-Carbon allows.
   */
  private renderTargets() {
    const sliders = [
      this.targetSlider('nozzle_set', t('Nozzle target'), NOZZLE_MAX, 'nozzle'),
      this.targetSlider('bed_set', t('Bed target'), BED_MAX, 'bed'),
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
    const ok = isAvailable(e) && this.phase() !== 'offline' && !this.gcodeBlocked();
    return html`<div class="row">
      <div class="row-head"><span>${label}</span><span class="val">${this.isOff(v, unit) ? t('Off') : `${this.fmt(v, 0)} ${unit}`}</span></div>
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
    const pick = this.renderPick(objs);
    const total = this.fmt(objs.all.length, 0);
    const count = objs.skipped.size
      ? tn('{n} of {total} skipped', '{n} of {total} skipped', objs.skipped.size, { n: this.fmt(objs.skipped.size, 0), total })
      : tn('{n} on the plate', '{n} on the plate', objs.all.length, { n: total });
    return html`<div class="row">
      <div class="row-head">
        <span>${t('Skip objects')}</span>
        <span class="val">${count}</span>
      </div>
      ${pick}
      <div class="objects">
        ${objs.all.map(({ id, name, n: k }) => {
          const done = objs.skipped.has(id);
          const sel = this.skipSel.has(id);
          const label = k ? `${name} ${k}` : name;
          const skipped = t('{name}: skipped', { name: label });
          return html`<button
            class="object ${sel ? 'sel' : ''}"
            ?disabled=${done}
            title=${done ? skipped : label}
            aria-label=${done ? skipped : label}
            aria-pressed=${sel ? 'true' : 'false'}
            @click=${() => this.toggleSkip(id)}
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
          ${icon(mdiCubeOffOutline)} ${armed ? tn('Tap again to skip {n}', 'Tap again to skip {n}', n) : n ? tn('Skip {n}', 'Skip {n}', n) : t('Skip')}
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
          ${icon(mdiClose)} ${t('Cancel')}
        </button>
      </div>
      <div class="hint">
        ${tooMany
          ? t('Leave at least one object to print: to skip them all, stop the print.')
          : pick === nothing
            ? t("The printer stops printing the objects you pick, for the rest of the print. It can't print them again.")
            : t("The printer stops printing the objects you pick, in the picture or the list, for the rest of the print. It can't print them again.")}
      </div>
    </div>`;
  }

  /** The job's and the printer's other facts, each opening its entity. */
  private renderFacts() {
    const p = this.phase();
    const job = p === 'printing' || p === 'paused' || p === 'preparing';
    const items: Fact[] = [];
    const add = (k: string, v: string | undefined, id?: string, title?: string) => v && items.push({ k, v, id, title });
    if (job || p === 'finished' || p === 'failed') {
      add(t('Started'), clockText(this.h, entityDate(this.ent('start_time')), true), this.eid('start_time'));
      const dl = this.downloading();
      if (job && dl !== undefined) add(t('Model download'), `${this.fmt(dl, 0)} %`, this.eid('download'));
      const { all, skipped } = this.plateObjects();
      if (all.length)
        add(
          t('Objects'),
          skipped.size ? `${this.fmt(all.length, 0)} · ${tn('{n} skipped', '{n} skipped', skipped.size, { n: this.fmt(skipped.size, 0) })}` : this.fmt(all.length, 0),
          this.eid('objects'),
        );
      // how the job reached the printer, as the printer reports it: local, or through Bambu Cloud
      const pt = this.st('print_type');
      if (pt === 'local' || pt === 'cloud') add(t('Print type'), this.enumText('print_type'), this.eid('print_type'));
      const file = this.fileText('gcode_file');
      if (file) add(t('G-code file'), file.name, this.eid('gcode_file'), file.full);
    }
    add(t('Plate'), this.enumText('plate'), this.eid('plate'));
    const size = measured(this.ent('nozzle_size'), { mm: 1 }, 2);
    if (size && size.value > 0) {
      // a nozzle's size is named in millimetres (0.4 mm) even where Home Assistant shows lengths in inches
      const mm = size.unit === 'in' ? size.value * 25.4 : size.unit === 'cm' ? size.value * 10 : !size.unit || size.unit === 'mm' ? size.value : undefined;
      add(t('Nozzle'), mm !== undefined ? `${this.fmt(mm, 1)} mm` : `${this.fmt(size.value, size.digits)} ${size.unit}`, this.eid('nozzle_size'));
    }
    add(t('Nozzle type'), this.enumText('nozzle_type'), this.eid('nozzle_type'));
    const ex = this.ent('extruder');
    if (ex && isAvailable(ex)) add(t('Extruder'), ex.state === 'on' ? t('Filament in') : t('No filament'), ex.entity_id);
    const hb = this.num('heatbreak_fan');
    if (hb !== undefined) add(t('Heatbreak fan'), hb > 0 ? `${this.fmt(hb, 0)} %` : t('Off'), this.eid('heatbreak_fan'));
    const tl = this.ent('timelapse');
    if (tl && isAvailable(tl)) add(t('Timelapse'), tl.state === 'on' ? (p === 'printing' ? t('Recording') : t('On')) : t('Off'), tl.entity_id);
    const used = entityMinutes(this.ent('usage'));
    if (used !== undefined) add(t('Total usage'), t('{h} h', { h: this.fmt(used / 60, 0) }), this.eid('usage'));
    const fw = this.deviceId ? this.h?.devices?.[this.deviceId]?.sw_version : undefined;
    if (fw) add(t('Firmware'), fw, this.eid('firmware'));
    return factsRow(items, this._config?.demo ? undefined : (id) => this.moreInfo(id));
  }

  // ---- actions and diagnostics -------------------------------------------------------------------

  /**
   * The printer wants signed MQTT commands (its firmware has MQTT encryption, and developer LAN mode is
   * off): the integration then sets up no controls but the light, and refuses every action that the
   * printer would carry out (clearing its file cache and syncing the filament inventory still work).
   */
  private blocked(): boolean {
    return this.st('mqtt_encryption') === 'on' && this.st('lan_mode') === 'off';
  }

  /**
   * The integration reports that its local connection blocks control, as a P1's firmware does while
   * Bambu Cloud has the printer too (its "Hybrid MQTT control blocked" sensor). Setting temperatures
   * fails then: the integration sets them with G-code, as moving, extruding and the G-code box do.
   */
  private hybrid(): boolean {
    return this.st('hybrid_blocked') === 'on';
  }

  /** Whether the printer ignores the integration's G-code: while it wants signed commands, or in hybrid mode. */
  private gcodeBlocked(): boolean {
    return this.blocked() || this.hybrid();
  }

  /** Whether the installed integration has an action: its 2.4 releases have no clear_file_cache, for one. */
  private offers(service: (typeof ACTIONS)[number] | 'load_filament' | 'unload_filament' | 'skip_objects' | 'stop_filament_drying'): boolean {
    return !!this.h?.services?.bambu_lab?.[service];
  }

  /** Whether the account's filament inventory is set up: a device of its own, or (in the 2.4 releases) a sensor on the printer. */
  private hasInventory(): boolean {
    return this.inventory || !!this.ent('inventory');
  }

  /** A text sensor's value, if it holds one. */
  private text(role: Role): string | undefined {
    const e = this.ent(role);
    const s = e && isAvailable(e) ? e.state.trim() : '';
    return s && s !== 'none' && s !== 'null' ? s : undefined;
  }

  /** A file sensor's file: its name, and its whole path to hover. */
  private fileText(role: 'gcode_file' | 'gcode_downloaded'): { name: string; full: string } | undefined {
    const s = this.text(role);
    if (!s) return undefined;
    // the integration's word for a model file it couldn't unpack
    if (s === 'ERROR') return { name: t('Failed'), full: t("The integration couldn't extract the G-code from the model file") };
    return { name: s.split(/[\\/]/).pop() || s, full: s };
  }

  /** A binary sensor as On or Off (a running sensor's own words would be Running or Not running). */
  private onOff(role: Role): string | undefined {
    const e = this.ent(role);
    return e && isAvailable(e) ? (e.state === 'on' ? t('On') : t('Off')) : undefined;
  }

  /** The name the printer has in Bambu Studio and Bambu Handy, which the integration reports when it's set up through Bambu Cloud. */
  private ownName(): string | undefined {
    return this.text('printer_name');
  }

  /** The printer's serial number: its sensor's, else its device's. */
  private printerSerial(): string | undefined {
    const d = this.deviceId ? this.h?.devices?.[this.deviceId] : undefined;
    return this.text('serial') ?? (d?.serial_number || d?.identifiers?.find(([dom]) => dom === 'bambu_lab')?.[1] || undefined);
  }

  /** The nozzle's temperature in °C, whatever unit Home Assistant shows it in. */
  private nozzleC(): number | undefined {
    const v = this.num('nozzle');
    if (v === undefined) return undefined;
    const u = this.ent('nozzle')?.attributes.unit_of_measurement;
    return u === '°F' ? ((v - 32) * 5) / 9 : u === 'K' ? v - 273.15 : v;
  }

  /** Say how an action went, under it, for a while: `text` makes the words each time the note is drawn. */
  private showNote(key: string, text: () => string, tone: 'ok' | 'warn', ms = 6000): void {
    this.note = { key, text, tone, until: Date.now() + ms };
    setTimeout(() => this.requestUpdate(), ms + 50);
    this.requestUpdate();
  }

  private noteFor(key: string) {
    const n = this.note;
    return n && n.key === key && Date.now() < n.until ? html`<div class="hint ${n.tone}" role="status">${n.text()}</div>` : undefined;
  }

  /** The printer's and its AMS units' diagnostics, each opening its entity. */
  private diagnostics(): Fact[] {
    const items: Fact[] = [];
    const add = (k: string, v: string | undefined, id?: string, title?: string) => v && items.push({ k, v, id, title });
    // the name the printer has in Bambu Studio, when the card goes by another
    const own = this.ownName();
    if (own && own !== this.cardTitle()) add(t('Printer name'), own, this.eid('printer_name'));
    add(t('Serial number'), this.printerSerial(), this.eid('serial'));
    for (const u of this.amsUnits) add(t('{unit} serial', { unit: this.unitName(u) }), u.serial);
    add(t('IP address'), this.text('ip'), this.eid('ip'));
    const w = this.num('wifi');
    if (w !== undefined) {
      const unit = (this.ent('wifi')?.attributes.unit_of_measurement as string | undefined) ?? 'dBm';
      // the usual grades of a Wi-Fi signal
      const grade = unit !== 'dBm' ? '' : w >= -50 ? t('excellent') : w >= -60 ? t('good') : w >= -70 ? t('fair') : t('weak');
      add(t('Wi-Fi signal'), [`${this.fmt(w, 0)} ${unit}`, grade].filter(Boolean).join(' · '), this.eid('wifi'));
    }
    add(t('Developer LAN mode'), this.onOff('lan_mode'), this.eid('lan_mode'));
    add(t('MQTT encryption'), this.onOff('mqtt_encryption'), this.eid('mqtt_encryption'));
    add(t('MQTT connection'), this.enumText('mqtt_mode'), this.eid('mqtt_mode'));
    add(t('SD card'), this.enumText('sdcard'), this.eid('sdcard'));
    const dl = this.fileText('gcode_downloaded');
    if (dl) add(t('Last download'), dl.name, this.eid('gcode_downloaded'), dl.full);
    return items;
  }

  /** Two menus under the controls, one open at a time: the integration's actions, and the printer's diagnostics. */
  private renderMenus() {
    const acts = this.actionParts().length > 0;
    const diag = !!this.ent('refresh') || this.diagnostics().length > 0;
    if (!acts && !diag) return nothing;
    const open = this.openMenu;
    const chip = (m: 'actions' | 'diagnostics', path: string, label: string, title: string) =>
      html`<button
        class="chip ${open === m ? 'on' : ''}"
        aria-expanded=${open === m ? 'true' : 'false'}
        title=${title}
        @click=${() => {
          this.openMenu = open === m ? undefined : m;
          this.requestUpdate();
        }}
      >
        ${icon(path)} ${label}
      </button>`;
    return html`<div class="chips">
        ${acts ? chip('actions', mdiTools, t('Actions'), t('Move the toolhead and the bed, extrude, the AMS, G-code and the file cache')) : nothing}
        ${diag ? chip('diagnostics', mdiStethoscope, t('Diagnostics'), t('Serial numbers, the network and the connection')) : nothing}
      </div>
      ${open === 'actions' && acts ? this.renderActions() : open === 'diagnostics' && diag ? this.renderDiagnostics() : nothing}`;
  }

  private renderDiagnostics() {
    const refresh = this.ent('refresh');
    const busy = this.pending('refresh', false);
    return html`<div class="menu">
      ${factsRow(this.diagnostics(), this._config?.demo ? undefined : (id) => this.moreInfo(id), '', true)}
      ${refresh
        ? html`<div class="chips">
            <button
              class="chip"
              ?disabled=${refresh.state === 'unavailable' || busy}
              title=${t('Ask the printer to report everything again now')}
              @click=${() => {
                this.setPending('refresh', true, 4000);
                void this.call('button', 'press', { entity_id: refresh.entity_id });
              }}
            >
              ${icon(mdiRefresh)} ${busy ? t('Refreshing…') : t('Force refresh')}
            </button>
          </div>`
        : nothing}
    </div>`;
  }

  /** The integration's actions that the controls above don't cover. */
  private renderActions() {
    const p = this.phase();
    const offline = p === 'offline' || p === 'missing';
    // what still works while the printer wants signed commands: neither is a command to the printer
    const sync = this.hasInventory() && this.offers('force_filament_sync');
    const cache = this.offers('clear_file_cache');
    return html`<div class="menu">
      ${this.blocked()
        ? html`<div class="hint warn">
            ${sync && cache
              ? t('MQTT encryption is on and developer LAN mode is off, so the integration refuses everything here but the filament sync and the file cache. Turn on developer LAN mode on the printer to use the rest.')
              : sync
                ? t('MQTT encryption is on and developer LAN mode is off, so the integration refuses everything here but the filament sync. Turn on developer LAN mode on the printer to use the rest.')
                : cache
                  ? t('MQTT encryption is on and developer LAN mode is off, so the integration refuses everything here but the file cache. Turn on developer LAN mode on the printer to use the rest.')
                  : t('MQTT encryption is on and developer LAN mode is off, so the integration refuses all of these. Turn on developer LAN mode on the printer to use them.')}
          </div>`
        : offline
          ? html`<div class="hint warn">${t('The printer is out of reach.')}</div>`
          : this.hybrid()
            ? html`<div class="hint warn">
                ${t('In hybrid mode the printer ignores the G-code the integration sets temperatures with, so Move, the extruder and G-code, which send G-code too, are off. Switch the integration’s connection to Bambu Cloud to use them.')}
              </div>`
            : nothing}
      ${this.actionParts()}
    </div>`;
  }

  /** The actions the installed integration has, each off where the printer can't take it now. */
  private actionParts(): Array<TemplateResult> {
    if (!this.deviceId) return [];
    const p = this.phase();
    const offline = p === 'offline' || p === 'missing';
    const job = p === 'printing' || p === 'preparing' || p === 'paused';
    const gcodeOff = offline || this.gcodeBlocked();
    const out: TemplateResult[] = [];
    if (this.offers('move_axis')) out.push(this.renderMove(gcodeOff || job, job));
    if (this.offers('extrude_retract')) out.push(this.renderExtruder(gcodeOff || job, job));
    for (const u of this.amsUnits.filter((x) => x.trays.length)) {
      const t = this.renderUnitTools(u, offline || this.blocked(), job);
      if (t) out.push(t);
    }
    if (this.hasInventory() && this.offers('force_filament_sync')) out.push(this.renderInventory());
    if (this.offers('send_command')) out.push(this.renderGcode(gcodeOff));
    if (this.offers('clear_file_cache')) out.push(this.renderCache());
    return out;
  }

  /** Move: the toolhead across the plate (X and Y), the bed up and down (Z), and home every axis (the integration's move_axis). */
  private renderMove(off: boolean, job: boolean) {
    const d = this.moveStep;
    const pad = (label: string, path: string, axis: 'X' | 'Y' | 'Z' | 'Home', distance: number, cls = '') =>
      html`<button class="pad ${cls}" ?disabled=${off} title=${label} aria-label=${label} @click=${() => this.move(axis, distance)}>${icon(path)}</button>`;
    const steps: SegmentOption[] = [1, 10].map((s) => ({ value: String(s), label: `${s} mm` }));
    // the integration moves X left, Y to the front and Z (the bed) up for a negative distance
    return html`<div class="row">
      <div class="row-head"><span>${t('Move')}</span><span class="val">${job ? t('While not printing') : t('{n} mm a tap', { n: d })}</span></div>
      <div class="move">
        <div class="dpad" role="group" aria-label=${t('Toolhead')}>
          <span></span>${pad(t('Toolhead back {n} mm', { n: d }), mdiChevronUp, 'Y', d)}<span></span>
          ${pad(t('Toolhead left {n} mm', { n: d }), mdiChevronLeft, 'X', -d)}${pad(t('Home every axis'), mdiHomeOutline, 'Home', 0, 'home')}${pad(
            t('Toolhead right {n} mm', { n: d }),
            mdiChevronRight,
            'X',
            d,
          )}
          <span></span>${pad(t('Toolhead forward {n} mm', { n: d }), mdiChevronDown, 'Y', -d)}<span></span>
        </div>
        <div class="zpad" role="group" aria-label=${t('Bed')}>
          ${pad(t('Bed up {n} mm', { n: d }), mdiArrowUpBold, 'Z', -d)}
          <span class="zl">${t('Bed')}</span>
          ${pad(t('Bed down {n} mm', { n: d }), mdiArrowDownBold, 'Z', d)}
        </div>
      </div>
      <aa-segmented
        class="steps"
        .options=${steps}
        .value=${String(d)}
        label=${t('How far each tap moves')}
        ?disabled=${off}
        @value-changed=${(e: CustomEvent) => {
          this.moveStep = Number(e.detail.value) || 10;
          this.requestUpdate();
        }}
      ></aa-segmented>
    </div>`;
  }

  private move(axis: 'X' | 'Y' | 'Z' | 'Home', distance: number): void {
    if (!this.deviceId) return;
    void this.call('bambu_lab', 'move_axis', axis === 'Home' ? { device_id: this.deviceId, axis } : { device_id: this.deviceId, axis, distance });
  }

  /** Extrude or retract 10 mm of filament once the nozzle is hot enough (the integration's extrude_retract). */
  private renderExtruder(off: boolean, job: boolean) {
    const c = this.nozzleC();
    const hot = c !== undefined && c >= EXTRUDE_MIN;
    const busy = this.pending<string | undefined>('extrude', undefined);
    const f = this.ent('nozzle')?.attributes.unit_of_measurement === '°F';
    const min = f ? `${this.fmt((EXTRUDE_MIN * 9) / 5 + 32, 0)} °F` : `${EXTRUDE_MIN} °C`;
    const chip = (type: 'Extrude' | 'Retract', label: string, busyLabel: string, path: string, title: string) =>
      html`<button class="chip" ?disabled=${off || !hot || !!busy} title=${title} @click=${() => void this.extrude(type)}>
        ${icon(path)} ${busy === type ? busyLabel : label}
      </button>`;
    return html`<div class="row">
      <div class="row-head"><span>${t('Extruder')}</span><span class="val">${job ? t('While not printing') : hot ? t('{n} mm a tap', { n: 10 }) : t('From {temp}', { temp: min })}</span></div>
      <div class="chips">
        ${chip('Extrude', t('Extrude'), t('Extruding…'), mdiArrowExpandDown, t('Push 10 mm of filament through the nozzle'))}
        ${chip('Retract', t('Retract'), t('Retracting…'), mdiArrowExpandUp, t('Pull the filament back 10 mm'))}
      </div>
      ${this.noteFor('extrude') ?? (!hot && !off ? html`<div class="hint">${t('Heat the nozzle to {temp} first: set its target above.', { temp: min })}</div>` : nothing)}
    </div>`;
  }

  private async extrude(type: 'Extrude' | 'Retract'): Promise<void> {
    if (!this.deviceId) return;
    this.setPending('extrude', type, 10000);
    const r = await this.call('bambu_lab', 'extrude_retract', { device_id: this.deviceId, type }, { response: true });
    this.clearPending('extrude');
    const res = r.response as { Success?: boolean; Error?: string } | undefined;
    const error = res?.Error;
    // the integration answers whether it did, and why not
    if (res?.Success) this.showNote('extrude', () => (type === 'Extrude' ? t('Extruded 10 mm.') : t('Retracted 10 mm.')), 'ok');
    else if (r.ok)
      this.showNote(
        'extrude',
        () => (error ? error.replace(/\.?$/, '.') : type === 'Extrude' ? t("The printer didn't extrude.") : t("The printer didn't retract.")),
        'warn',
      );
    else this.requestUpdate();
  }

  /** An AMS's tools: read a spool's RFID tag again (the integration's read_rfid), and drying on a unit that dries. */
  private renderUnitTools(u: AmsUnit, off: boolean, job: boolean): TemplateResult | undefined {
    const name = this.unitName(u);
    const rfid = this.offers('read_rfid');
    const dries = !!DRYING_MAX[u.model] && !!(u.drying || u.dryLeft) && this.offers('start_filament_drying') && this.offers('stop_filament_drying');
    if (!rfid && !dries) return undefined;
    if (!rfid) return this.renderDrying(u, off);
    return html`<div class="row">
        <div class="row-head"><span>${name} · RFID</span><span class="val">${job ? t('While not printing') : t('Read a tag again')}</span></div>
        <div class="chips">
          ${u.trays.map((id, i) => {
            const s = this.spool(id, '');
            const busy = this.pending(`rfid:${id}`, false);
            const slot = t('Slot {n}', { n: i + 1 });
            return html`<button
              class="chip"
              ?disabled=${off || job || s.empty || busy}
              title=${s.empty ? t('{slot}: empty', { slot }) : t("Read the RFID tag on slot {n}'s spool again", { n: i + 1 })}
              @click=${() => {
                this.setPending(`rfid:${id}`, true, 6000);
                void this.call('bambu_lab', 'read_rfid', { entity_id: id });
              }}
            >
              ${icon(mdiNfcVariant)} ${busy ? t('Reading…') : slot}
            </button>`;
          })}
        </div>
      </div>
      ${dries ? this.renderDrying(u, off) : nothing}`;
  }

  /** An AMS that dries its filament: how long it has left, or the temperature, the hours and the spools turning to start with. */
  private renderDrying(u: AmsUnit, off: boolean) {
    const { on, left } = this.unitDrying(u);
    const drying = this.pending(`dry:${u.device}`, on);
    const set = this.drySettings(u);
    const change = (next: Partial<typeof set>) => {
      this.drySet.set(u.device, { ...set, ...next });
      this.requestUpdate();
    };
    return html`<div class="row">
      <div class="row-head">
        <span>${this.unitName(u)} · ${t('Drying')}</span><span class="val">${drying ? (left ? t('{time} left', { time: duration(left) }) : t('Drying')) : t('Off')}</span>
      </div>
      ${drying
        ? html`<div class="chips">
            <button class="chip" ?disabled=${off} @click=${() => this.dry(u, false)}>${icon(mdiStop)} ${t('Stop drying')}</button>
          </div>`
        : html`<div class="targets">
              <aa-slider
                inline
                label=${t('Temperature')}
                unit=" °C"
                .min=${45}
                .max=${DRYING_MAX[u.model] ?? 65}
                .step=${5}
                .value=${set.temp}
                ?disabled=${off}
                @value-changed=${(e: CustomEvent) => change({ temp: Number(e.detail.value) })}
              ></aa-slider>
              <aa-slider
                inline
                label=${t('Time')}
                unit=${` ${t('h')}`}
                .min=${1}
                .max=${24}
                .step=${1}
                .value=${set.hours}
                ?disabled=${off}
                @value-changed=${(e: CustomEvent) => change({ hours: Number(e.detail.value) })}
              ></aa-slider>
            </div>
            <div class="chips">
              <button
                class="chip ${set.rotate ? 'on' : ''}"
                ?disabled=${off}
                aria-pressed=${set.rotate ? 'true' : 'false'}
                title=${t('Turn the spools while drying, so they dry evenly')}
                @click=${() => change({ rotate: !set.rotate })}
              >
                ${icon(mdiRotate3dVariant)} ${t('Turn spools')} <span class="state">${set.rotate ? t('On') : t('Off')}</span>
              </button>
              <button class="chip" ?disabled=${off} @click=${() => this.dry(u, true)}>${icon(mdiHeatWave)} ${t('Start drying')}</button>
            </div>`}
    </div>`;
  }

  private drySettings(u: AmsUnit): { temp: number; hours: number; rotate: boolean } {
    return this.drySet.get(u.device) ?? { temp: 55, hours: 8, rotate: false };
  }

  /** Start or stop an AMS drying (the integration's start_filament_drying and stop_filament_drying). */
  private dry(u: AmsUnit, start: boolean): void {
    const s = this.drySettings(u);
    this.setPending(`dry:${u.device}`, start, 15000);
    void this.call(
      'bambu_lab',
      start ? 'start_filament_drying' : 'stop_filament_drying',
      start ? { device_id: u.device, temp: s.temp, duration: s.hours, rotate_tray: s.rotate } : { device_id: u.device },
    );
  }

  /** The account's filament inventory in Bambu Cloud: fetch it now (the integration's force_filament_sync). */
  private renderInventory() {
    const busy = this.pending('sync', false);
    return html`<div class="row">
      <div class="row-head"><span>${t('Filament inventory')}</span><span class="val">Bambu Cloud</span></div>
      <div class="chips">
        <button
          class="chip"
          ?disabled=${busy}
          title=${t('Fetch your filament inventory from Bambu Cloud now, not at the next scheduled poll')}
          @click=${() => {
            this.setPending('sync', true, 5000);
            void this.call('bambu_lab', 'force_filament_sync', { device_id: this.deviceId });
          }}
        >
          ${icon(mdiCloudSyncOutline)} ${busy ? t('Syncing…') : t('Sync now')}
        </button>
      </div>
    </div>`;
  }

  /** Send a line of G-code as typed (the integration's send_command): Send asks for a second tap. */
  private renderGcode(off: boolean) {
    const armed = Date.now() - this.gcodeArmed < 4000;
    const line = this.gcode.trim();
    const send = async () => {
      if (off || !line || !this.deviceId) return;
      if (Date.now() - this.gcodeArmed >= 4000) {
        this.gcodeArmed = Date.now();
        setTimeout(() => this.requestUpdate(), 4100);
        this.requestUpdate();
        return;
      }
      this.gcodeArmed = 0;
      this.requestUpdate();
      const r = await this.call('bambu_lab', 'send_command', { device_id: this.deviceId, command: line });
      if (!r.ok) return;
      if (this.gcode.trim() === line) this.gcode = '';
      this.showNote('gcode', () => t('Sent to the printer: {command}', { command: line }), 'ok');
    };
    return html`<div class="row">
      <div class="row-head"><span>G-code</span></div>
      <div class="gcode">
        <input
          type="text"
          .value=${this.gcode}
          placeholder="M104 S200"
          spellcheck="false"
          autocomplete="off"
          aria-label=${t('G-code to send')}
          ?disabled=${off}
          @input=${(e: Event) => {
            this.gcode = (e.target as HTMLInputElement).value;
            this.gcodeArmed = 0;
            this.requestUpdate();
          }}
          @keydown=${(e: KeyboardEvent) => {
            if (e.key === 'Enter') void send();
          }}
        />
        <button class="chip ${armed ? 'confirm' : ''}" ?disabled=${off || !line} @click=${() => void send()}>
          ${icon(mdiSend)} ${armed ? t('Tap again to send') : t('Send')}
        </button>
      </div>
      ${this.noteFor('gcode') ?? html`<div class="hint">${t('The printer runs it as typed, even mid-print: check it before the second tap.')}</div>`}
    </div>`;
  }

  /** Empty the files the integration keeps in Home Assistant for the printer (its clear_file_cache): Clear asks for a second tap. */
  private renderCache() {
    const armed = Date.now() - this.cacheArmed < 4000;
    const opts: SegmentOption[] = [
      // short enough for a narrow card: the hint below says what each holds
      { value: 'all', label: t('All') },
      { value: 'prints', label: t('Prints') },
      { value: 'timelapse', label: t('Timelapses') },
    ];
    // a sentence for each, made as it's shown (the note after clearing stays a while)
    const cleared = (k: string) =>
      k === 'all'
        ? t('Cleared the print history (its models and pictures) and the timelapses.')
        : k === 'prints'
          ? t('Cleared the print history (its models and pictures).')
          : k === 'timelapse'
            ? t('Cleared the timelapses.')
            : t('Cleared the cache.');
    const deletes = (k: string) =>
      k === 'all'
        ? t('Deletes the print history (its models and pictures) and the timelapses the integration keeps in Home Assistant. Nothing on the printer is deleted.')
        : k === 'prints'
          ? t('Deletes the print history (its models and pictures) the integration keeps in Home Assistant. Nothing on the printer is deleted.')
          : k === 'timelapse'
            ? t('Deletes the timelapses the integration keeps in Home Assistant. Nothing on the printer is deleted.')
            : t('Deletes the files the integration keeps in Home Assistant. Nothing on the printer is deleted.');
    const type = this.cacheType;
    return html`<div class="row">
      <div class="row-head"><span>${t('File cache')}</span><span class="val">${t('In Home Assistant')}</span></div>
      <aa-segmented
        .options=${opts}
        .value=${type}
        label=${t('What to clear')}
        @value-changed=${(e: CustomEvent) => {
          this.cacheType = String(e.detail.value);
          this.cacheArmed = 0;
          this.requestUpdate();
        }}
      ></aa-segmented>
      <div class="chips">
        <button
          class="chip ${armed ? 'confirm' : ''}"
          @click=${async () => {
            if (Date.now() - this.cacheArmed >= 4000) {
              this.cacheArmed = Date.now();
              setTimeout(() => this.requestUpdate(), 4100);
              this.requestUpdate();
              return;
            }
            this.cacheArmed = 0;
            this.requestUpdate();
            const r = await this.call('bambu_lab', 'clear_file_cache', { device_id: this.deviceId, file_type: type });
            if (r.ok) this.showNote('cache', () => cleared(type), 'ok');
          }}
        >
          ${icon(mdiDeleteOutline)} ${armed ? t('Tap again to clear') : tx('action', 'Clear')}
        </button>
      </div>
      ${this.noteFor('cache') ?? html`<div class="hint">${deletes(type)}</div>`}
    </div>`;
  }

  // ---- the plate's pick image ----------------------------------------------------------------------

  /**
   * The plate's pick image (pick_N.png in the model file, which the integration shows as an image
   * entity): each object a flat colour that is its identify id, red its lowest byte, on a transparent
   * background. Loaded once per image.
   */
  private pickImage(): PickImage | undefined {
    const e = this.ent('pick_image');
    const url = e && isAvailable(e) ? (e.attributes.entity_picture as string | undefined) : undefined;
    if (!e || !url) return undefined;
    // its address carries a token that changes every few minutes; the image changes with the state
    const key = `${e.entity_id}|${e.state}|${url.startsWith('data:') ? url.length : url.replace(/([?&])token=[^&]*/, '$1')}`;
    if (this.pick?.key !== key) {
      this.pick = { key, state: 'loading', w: 0, h: 0 };
      void this.loadPick(key, url);
    }
    return this.pick;
  }

  private async loadPick(key: string, url: string): Promise<void> {
    let next: PickImage = { key, state: 'failed', w: 0, h: 0 };
    try {
      const res = await fetch(url, { credentials: 'same-origin' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      // its colours are ids: decode it as it is, with no colour management or premultiplied alpha
      const bmp = await createImageBitmap(await res.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
      const W = bmp.width;
      const H = bmp.height;
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const g = W && H && W * H <= 4e6 ? c.getContext('2d', { willReadFrequently: true }) : null;
      if (g) {
        g.drawImage(bmp, 0, 0);
        const d = g.getImageData(0, 0, W, H).data;
        // cropped to the objects, with a margin
        let x0 = W;
        let y0 = H;
        let x1 = -1;
        let y1 = -1;
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++)
            if (d[(y * W + x) * 4 + 3]) {
              if (x < x0) x0 = x;
              if (x > x1) x1 = x;
              if (y < y0) y0 = y;
              if (y > y1) y1 = y;
            }
        if (x1 >= 0) {
          const m = Math.round(Math.max(x1 - x0, y1 - y0) * 0.05) + 2;
          x0 = Math.max(0, x0 - m);
          y0 = Math.max(0, y0 - m);
          x1 = Math.min(W - 1, x1 + m);
          y1 = Math.min(H - 1, y1 + m);
          const w = x1 - x0 + 1;
          const h = y1 - y0 + 1;
          const ids = new Int32Array(w * h).fill(-1);
          const alpha = new Uint8ClampedArray(w * h);
          const present = new Set<number>();
          for (let y = 0; y < h; y++)
            for (let x = 0; x < w; x++) {
              const i = ((y + y0) * W + x + x0) * 4;
              const a = d[i + 3];
              if (!a) continue;
              const id = (d[i + 2] << 16) | (d[i + 1] << 8) | d[i];
              ids[y * w + x] = id;
              alpha[y * w + x] = a;
              present.add(id);
            }
          next = { key, state: 'ready', w, h, ids, alpha, present };
        }
      }
      bmp.close();
    } catch {
      // no picture, then: the list of objects stays
    }
    if (this.pick?.key !== key) return;
    this.pick = next;
    this.requestUpdate();
  }

  /** The pick image above the plate's objects, once it has loaded and shows some of them. */
  private renderPick(objs: { all: PlateObject[]; skipped: Set<string> }) {
    const pk = this.pickImage();
    if (pk?.state !== 'ready' || !objs.all.some((o) => pk.present?.has(Number(o.id)))) return nothing;
    return html`<canvas
      class="pick"
      width=${pk.w}
      height=${pk.h}
      role="img"
      aria-label=${t("The plate's objects as the slicer drew them: tap one to pick it")}
      @click=${(e: MouseEvent) => this.pickAt(e, objs)}
    ></canvas>`;
  }

  /** The pick image's colours, from the theme: an object to print, one picked to skip, one skipped, and any other. */
  private pickColors(): { key: string; base: number[]; sel: number[]; skip: number[]; other: number[] } {
    const cs = getComputedStyle(this);
    const fg = cs.getPropertyValue('--aa-fg').trim() || '#1c1c1e';
    const err = cs.getPropertyValue('--aa-error').trim() || '#e5484d';
    const f = cssRgb(fg);
    const e = cssRgb(err);
    return { key: `${fg}|${err}`, base: [...f, 0.55], sel: [...e, 1], skip: [...f, 0.14], other: [...f, 0.3] };
  }

  /** Paint the pick image: the objects picked to skip in the error colour, those skipped faint. */
  private paintPick(): void {
    const c = this.renderRoot.querySelector<HTMLCanvasElement>('canvas.pick');
    const pk = this.pick;
    if (!c || !pk?.ids || !pk.alpha) return;
    const { all, skipped } = this.plateObjects();
    const col = this.pickColors();
    const key = `${pk.key}|${[...this.skipSel].sort().join(',')}|${[...skipped].sort().join(',')}|${col.key}`;
    if (c.dataset.painted === key) return;
    const g = c.getContext('2d');
    if (!g) return;
    const byId = new Map<number, number[]>();
    for (const o of all) byId.set(Number(o.id), this.skipSel.has(o.id) ? col.sel : skipped.has(o.id) ? col.skip : col.base);
    const img = g.createImageData(pk.w, pk.h);
    const d = img.data;
    for (let p = 0; p < pk.ids.length; p++) {
      const id = pk.ids[p];
      if (id < 0) continue;
      const k = byId.get(id) ?? col.other;
      const i = p * 4;
      d[i] = k[0];
      d[i + 1] = k[1];
      d[i + 2] = k[2];
      d[i + 3] = Math.round(k[3] * pk.alpha[p]);
    }
    g.putImageData(img, 0, 0);
    c.dataset.painted = key;
  }

  /** A tap on the pick image picks (or unpicks) the object under it, or else the nearest within a fingertip. */
  private pickAt(e: MouseEvent, objs: { all: PlateObject[]; skipped: Set<string> }): void {
    const pk = this.pick;
    const r = (e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    if (!pk?.ids || !r.width || !r.height) return;
    const sx = pk.w / r.width;
    const px = (e.clientX - r.left) * sx;
    const py = (e.clientY - r.top) * (pk.h / r.height);
    const known = new Set(objs.all.map((o) => Number(o.id)));
    const open = new Set(objs.all.filter((o) => !objs.skipped.has(o.id)).map((o) => Number(o.id)));
    const under = pk.ids[Math.min(pk.h - 1, Math.floor(py)) * pk.w + Math.min(pk.w - 1, Math.floor(px))];
    // an object already skipped can't be picked
    if (known.has(under)) {
      if (open.has(under)) this.toggleSkip(String(under));
      return;
    }
    const reach = Math.max(1, Math.round(12 * sx));
    let best = -1;
    let bd = reach * reach;
    for (let y = Math.max(0, Math.floor(py - reach)); y <= Math.min(pk.h - 1, Math.ceil(py + reach)); y++)
      for (let x = Math.max(0, Math.floor(px - reach)); x <= Math.min(pk.w - 1, Math.ceil(px + reach)); x++) {
        const id = pk.ids[y * pk.w + x];
        if (!open.has(id)) continue;
        const dd = (x + 0.5 - px) ** 2 + (y + 0.5 - py) ** 2;
        if (dd <= bd) {
          bd = dd;
          best = id;
        }
      }
    if (best >= 0) this.toggleSkip(String(best));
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
      // the printer's own screen: its words stay English
      stage: p === 'preparing' || p === 'paused' || p === 'failed' ? this.stageName(true) ?? (p === 'failed' ? 'Failed' : undefined) : undefined,
      cover: pic,
      color: this.lastColor ?? this.printColor() ?? '#9aa0a6',
      shape: this.shape(),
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
        cap = total ? t('Layer {n} of {total}', { n: this.fmt(layer, 0), total: this.fmt(total, 0) }) : t('Printing');
        cap2 = [left !== undefined ? t('{time} left', { time: duration(left) }) : '', end ? t('done {time}', { time: end }) : ''].filter(Boolean);
        break;
      case 'preparing':
        big = t('Preparing');
        cap = this.stageName() ?? t('Getting ready');
        break;
      case 'paused':
        big = t('Paused');
        cap =
          pct !== undefined
            ? [`${this.fmt(pct, 0)} %`, total ? t('layer {n} of {total}', { n: this.fmt(layer, 0), total: this.fmt(total, 0) }) : ''].filter(Boolean).join(' · ')
            : t('Paused');
        break;
      case 'finished':
        big = t('Done');
        cap = end ? t('Finished {time}', { time: end }) : t('Finished');
        break;
      case 'failed':
        big = t('Failed');
        cls = 'dim';
        cap = pct !== undefined ? t('Stopped at {pct} %', { pct: this.fmt(pct, 0) }) : t('Stopped');
        break;
      case 'offline':
        big = t('Offline');
        cls = 'dim';
        cap = t('Out of reach');
        break;
      default: {
        big = t('Idle');
        const [nz, u] = this.temp('nozzle');
        const [bd] = this.temp('bed');
        cap = t('Ready to print');
        cap2 = this.ent('nozzle') ? [t('Nozzle {temp}', { temp: `${nz} ${u}` }), t('bed {temp}', { temp: `${bd} ${u}` })] : [];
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
      shape: this.shape(),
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
    const shape = this.shape();
    const r0 = full < 12 ? 56 : full > 70 ? 36 : 56 - ((full - 12) / 58) * 20;
    const r = shape === 'vase' ? r0 * (0.8 + 0.3 * Math.sin(Math.PI * Math.min(t * 1.08, 1)) - 0.1 * t) : toyHalfWidth(shape, t) * full;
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
    this.paintPick();
  }
}

