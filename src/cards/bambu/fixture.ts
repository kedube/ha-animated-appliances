import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';

/**
 * A Bambu Lab X1-Carbon Combo as the Bambu Lab integration
 * (greghesp/ha-bambulab, `bambu_lab`) exposes it: three devices, as the
 * integration registers them —
 *  - the printer, named "<model>_<serial>" (X1C_…), with its sensors,
 *    controls and diagnostics;
 *  - AMS 1, "<printer>_AMS_1", linked to the printer (via_device): a sensor
 *    per tray whose attributes carry the filament (colour as #RRGGBBAA, type,
 *    name, what's left in %, whether it's the one feeding), its humidity
 *    index (1 dry – 5 wet), humidity and temperature; with an AMS hub, more
 *    units the same way ("<printer>_AMS_2"…);
 *  - the external spool, "<printer>_ExternalSpool", linked the same way.
 * Translation keys, units, device classes and the buttons' and speed
 * select's availability are the integration's (pause only while printing,
 * resume only while paused, the speed only while printing).
 */
export interface X1cFixtureOptions {
  /** Run prints on its own (the live demo); otherwise only service calls change it. */
  simulate?: boolean;
  /** How many AMS units (1–4; 0 for none). */
  ams?: number;
  /** Each unit's model, in order ("AMS" unless set): an AMS 2 Pro, AMS HT or AMS 3H dries its filament. */
  amsModels?: string[];
  /** The name the printer has in Bambu Studio: the integration's Printer name sensor, which only a printer set up through Bambu Cloud has. */
  printerName?: string;
  /**
   * The printer wants signed MQTT commands (MQTT encryption on, developer LAN mode off): the integration
   * then sets up none of its controls but the light (and the camera switch), and of its actions only
   * the file cache's and the filament sync's do anything.
   */
  signed?: boolean;
  /**
   * The integration's local connection blocks control while Bambu Cloud has the printer too ("Hybrid MQTT
   * control blocked", as a P1's firmware does): it then sets up no temperature targets, and the printer
   * ignores its G-code.
   */
  hybrid?: boolean;
  /**
   * The integration's release: '3.0' (its betas and main, the default) or '2.4', which has no
   * clear_file_cache and keeps the filament inventory in a sensor on the printer, not a device of its own.
   */
  release?: '2.4' | '3.0';
}

/** The integration's actions in each release. */
const ACTIONS_24 = [
  'send_command',
  'print_project_file',
  'skip_objects',
  'move_axis',
  'unload_filament',
  'load_filament',
  'retry_load_filament',
  'done_load_filament',
  'extrude_retract',
  'set_filament',
  'get_filament_data',
  'read_rfid',
  'start_filament_drying',
  'stop_filament_drying',
  'force_filament_sync',
];
const ACTIONS_30 = [...ACTIONS_24, 'clear_file_cache', 'delete_cached_file'];
/** The actions that go to the printer as G-code, which it ignores in hybrid mode. */
const GCODE_ACTIONS = new Set(['send_command', 'move_axis', 'extrude_retract']);

const SERIAL = '00M09A350100123';
const P = `x1c_${SERIAL.toLowerCase()}`;
const E = `${P}_externalspool`;

/** The AMS units that dry their filament, and the hottest each dries at (°C), as the integration allows. */
const DRYING_MAX: Record<string, number> = { 'AMS 2 Pro': 65, 'AMS HT': 85, 'AMS 3H': 65 };

/** One AMS unit's entities (k from 1); a unit that dries also has the two drying ones. */
export const amsIds = (k: number) => {
  const A = `${P}_ams_${k}`;
  return {
    trays: [1, 2, 3, 4].map((i) => `sensor.${A}_tray_${i}`),
    humidityIndex: `sensor.${A}_humidity_index`,
    humidity: `sensor.${A}_humidity`,
    temp: `sensor.${A}_temperature`,
    status: `sensor.${A}_status`,
    active: `binary_sensor.${A}_active`,
    drying: `binary_sensor.${A}_drying`,
    dryLeft: `sensor.${A}_remaining_drying_time`,
  };
};

/** Each AMS unit's serial number, as the integration keeps it in the unit's device's identifiers. */
export const amsSerial = (k: number) => `006E0B2A160044${k}`;
const A1 = amsIds(1);

export const x1cIds = () => ({
  status: `sensor.${P}_print_status`,
  stage: `sensor.${P}_current_stage`,
  progress: `sensor.${P}_print_progress`,
  remaining: `sensor.${P}_remaining_time`,
  start: `sensor.${P}_start_time`,
  end: `sensor.${P}_end_time`,
  layer: `sensor.${P}_current_layer`,
  layers: `sensor.${P}_total_layer_count`,
  nozzle: `sensor.${P}_nozzle_temperature`,
  nozzleT: `sensor.${P}_nozzle_target_temperature`,
  bed: `sensor.${P}_bed_temperature`,
  bedT: `sensor.${P}_bed_target_temperature`,
  chamber: `sensor.${P}_chamber_temperature`,
  speed: `sensor.${P}_speed_profile`,
  speedSel: `select.${P}_printing_speed`,
  task: `sensor.${P}_task_name`,
  file: `sensor.${P}_gcode_filename`,
  weight: `sensor.${P}_print_weight`,
  length: `sensor.${P}_print_length`,
  activeTray: `sensor.${P}_active_tray`,
  coolingFan: `fan.${P}_cooling_fan`,
  auxFan: `fan.${P}_aux_fan`,
  chamberFan: `fan.${P}_chamber_fan`,
  light: `light.${P}_chamber_light`,
  pause: `button.${P}_pause`,
  resume: `button.${P}_resume`,
  stop: `button.${P}_stop`,
  door: `binary_sensor.${P}_door`,
  hms: `binary_sensor.${P}_hms_errors`,
  error: `binary_sensor.${P}_print_error`,
  online: `binary_sensor.${P}_online`,
  firmware: `binary_sensor.${P}_firmware`,
  cover: `image.${P}_cover_image`,
  camera: `camera.${P}_camera`,
  nozzleSet: `number.${P}_nozzle_target_temperature`,
  bedSet: `number.${P}_bed_target_temperature`,
  cameraSwitch: `switch.${P}_camera`,
  download: `sensor.${P}_model_download`,
  objects: `sensor.${P}_printable_objects`,
  skipped: `sensor.${P}_skipped_objects`,
  nozzleType: `sensor.${P}_nozzle_type`,
  nozzleSize: `sensor.${P}_nozzle_diameter`,
  plate: `sensor.${P}_print_bed_type`,
  extruder: `binary_sensor.${P}_extruder_filament`,
  heatbreak: `sensor.${P}_heatbreak_fan_speed`,
  timelapse: `binary_sensor.${P}_timelapse`,
  usage: `sensor.${P}_total_usage`,
  printerName: `sensor.${P}_printer_name`,
  printType: `sensor.${P}_print_type`,
  downloaded: `sensor.${P}_gcode_file_downloaded`,
  pick: `image.${P}_pick_image`,
  serial: `sensor.${P}_serial_number`,
  ip: `sensor.${P}_ip_address`,
  wifi: `sensor.${P}_wi_fi_signal`,
  lanMode: `binary_sensor.${P}_developer_lan_mode`,
  mqttEncryption: `binary_sensor.${P}_mqtt_encryption`,
  hybrid: `binary_sensor.${P}_hybrid_mqtt_control_blocked`,
  inventory: `sensor.${P}_filament_inventory`,
  mqttMode: `sensor.${P}_mqtt_connection_mode`,
  sdcard: `sensor.${P}_sd_card_status`,
  refresh: `button.${P}_force_refresh`,
  trays: A1.trays,
  humidityIndex: A1.humidityIndex,
  humidity: A1.humidity,
  amsTemp: A1.temp,
  amsStatus: A1.status,
  amsActive: A1.active,
  ext: `sensor.${E}_external_spool`,
  extActive: `binary_sensor.${E}_active`,
});

/** A spool as the integration describes it in a tray sensor's attributes. */
export interface Filament {
  name: string;
  type: string;
  color: string;
  colorName?: string;
  /** What's left, %: -1 when the AMS can't tell (a spool without Bambu's RFID tag). */
  remain: number;
}

export const DEMO_TRAYS: Array<Filament | undefined> = [
  { name: 'Bambu PLA Basic', type: 'PLA', color: '#FFFFFFFF', colorName: 'Jade White', remain: 82 },
  { name: 'Bambu PLA Basic', type: 'PLA', color: '#00AE42FF', colorName: 'Bambu Green', remain: 64 },
  { name: 'Bambu PLA Matte', type: 'PLA', color: '#0A2989FF', colorName: 'Marine Blue', remain: 35 },
  { name: 'Bambu PETG HF', type: 'PETG', color: '#C12E1FFF', colorName: 'Red', remain: 96 },
];
/** What's in AMS units 2, 3 and 4, when there are more. */
export const DEMO_TRAYS_MORE: Array<Array<Filament | undefined>> = [
  [
    { name: 'Bambu PLA Basic', type: 'PLA', color: '#000000FF', colorName: 'Black', remain: 71 },
    { name: 'Bambu PLA Silk+', type: 'PLA', color: '#E4BD68FF', colorName: 'Gold', remain: 48 },
    { name: 'Bambu PETG Translucent', type: 'PETG', color: '#8FB4CCFF', colorName: 'Translucent Light Blue', remain: 88 },
    undefined,
  ],
  [
    { name: 'Bambu PLA Matte', type: 'PLA', color: '#9D432CFF', colorName: 'Terracotta', remain: 57 },
    { name: 'Bambu PLA Matte', type: 'PLA', color: '#61C680FF', colorName: 'Grass Green', remain: 22 },
    { name: 'Bambu PLA Basic', type: 'PLA', color: '#F4EE2AFF', colorName: 'Yellow', remain: 90 },
    { name: 'Bambu PLA Basic', type: 'PLA', color: '#8E9089FF', colorName: 'Gray', remain: 64 },
  ],
  [
    { name: 'Bambu ABS', type: 'ABS', color: '#FFFFFFFF', colorName: 'White', remain: 79 },
    { name: 'Bambu ABS', type: 'ABS', color: '#000000FF', colorName: 'Black', remain: 33 },
    undefined,
    undefined,
  ],
];
/** Every unit's trays, for `n` units. */
export const demoTrays = (n: number): Array<Array<Filament | undefined>> => [DEMO_TRAYS, ...DEMO_TRAYS_MORE].slice(0, Math.max(0, Math.min(4, n)));

export const DEMO_EXT: Filament = { name: 'Generic TPU', type: 'TPU', color: '#FF6A13FF', colorName: 'Orange', remain: -1 };

/** The demo print's plate: its objects as the printable objects sensor lists them (identify id → name). */
export const DEMO_OBJECTS: Record<string, string> = { '409': 'Twisted hex vase' };

type P2 = [number, number];

/** The convex hull of some points, in order round it. */
function hull(pts: P2[]): P2[] {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list: P2[]) => {
    const out: P2[] = [];
    for (const q of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], q) <= 0) out.pop();
      out.push(q);
    }
    return out.slice(0, -1);
  };
  return [...half(p), ...half([...p].reverse())];
}

/**
 * A pick image as Bambu Studio puts one in a model file (Metadata/pick_1.png): the plate's objects seen
 * from the front and above, as in its thumbnail, each filled flat with the colour that is its identify id
 * (red its lowest byte) on a transparent background. Drawn pixel by pixel, so no edge blends two ids. A
 * vase is a twisted hexagonal prism, anything else a low block. Only in a browser.
 */
export function demoPickImage(objects: Record<string, string>): string | undefined {
  if (typeof document === 'undefined') return undefined;
  const list = Object.entries(objects)
    .map(([id, name]) => ({ id: Number(id), vase: /vase/i.test(name) }))
    .filter((o) => Number.isInteger(o.id) && o.id > 0);
  if (!list.length) return undefined;
  const S = 256;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  if (!g) return undefined;
  const img = g.createImageData(S, S);
  // the objects in rows across the plate (mm), two to a row for three or four, else three; the vases behind
  const sorted = [...list].sort((a, b) => Number(b.vase) - Number(a.vase));
  const per = sorted.length <= 2 ? sorted.length : sorted.length <= 4 ? 2 : 3;
  const rows = Math.ceil(sorted.length / per);
  const k = 1.4;
  const at = (x: number, y: number, z: number): P2 => [S / 2 + x * k, S * 0.6 - y * k * 0.42 - z * k * 0.82];
  sorted.forEach((o, i) => {
    const row = Math.floor(i / per);
    const inRow = Math.min(per, sorted.length - row * per);
    const cx = ((i % per) - (inRow - 1) / 2) * 62;
    const cy = ((rows - 1) / 2 - row) * 70;
    const pts: P2[] = [];
    if (o.vase)
      for (let j = 0; j < 6; j++) {
        const a0 = (j * Math.PI) / 3;
        const a1 = a0 + Math.PI / 6;
        pts.push(at(cx + 22 * Math.cos(a0), cy + 22 * Math.sin(a0), 0), at(cx + 22 * Math.cos(a1), cy + 22 * Math.sin(a1), 64));
      }
    else for (const [dx, dy, z] of [[-17, -6, 0], [17, -6, 0], [17, 6, 0], [-17, 6, 0], [-17, -6, 10], [17, -6, 10], [17, 6, 10], [-17, 6, 10]]) pts.push(at(cx + dx, cy + dy, z));
    const h = hull(pts);
    const xs = h.map((p) => p[0]);
    const ys = h.map((p) => p[1]);
    for (let y = Math.max(0, Math.floor(Math.min(...ys))); y < Math.min(S, Math.ceil(Math.max(...ys))); y++)
      for (let x = Math.max(0, Math.floor(Math.min(...xs))); x < Math.min(S, Math.ceil(Math.max(...xs))); x++) {
        const px = x + 0.5;
        const py = y + 0.5;
        const side = h.map((a, n) => {
          const b = h[(n + 1) % h.length];
          return (b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0]);
        });
        if (!side.every((s) => s >= 0) && !side.every((s) => s <= 0)) continue;
        const p = (y * S + x) * 4;
        img.data[p] = o.id & 255;
        img.data[p + 1] = (o.id >> 8) & 255;
        img.data[p + 2] = (o.id >> 16) & 255;
        img.data[p + 3] = 255;
      }
  });
  g.putImageData(img, 0, 0);
  return c.toDataURL('image/png');
}

const EMPTY = { name: 'Empty', type: 'Empty', color: '#00000000', remain: -1 };

/** Tray sensor attributes for a spool (or an empty slot). */
export function trayAttrs(slot: number, f: Filament | undefined, active: boolean): Record<string, unknown> {
  const s = f ?? EMPTY;
  return {
    slot,
    active,
    empty: !f,
    color: s.color,
    color_name: f?.colorName ?? '',
    name: s.name,
    type: s.type,
    remain: s.remain,
    remain_enabled: true,
    remaining_weight_g: f && f.remain >= 0 ? Math.round(f.remain * 10) : null,
    tray_weight: f ? 1000 : 0,
    nozzle_temp_min: f ? (f.type === 'PETG' ? 230 : 190) : 0,
    nozzle_temp_max: f ? (f.type === 'PETG' ? 260 : 230) : 0,
    filament_diameter: 1.75,
  };
}

type Phase = 'printing' | 'paused' | 'finish' | 'failed' | 'idle' | 'prepare';

/** The stages a print goes through before its first layer, and how long the demo spends in each (s). */
const PREP: Array<[string, number]> = [
  ['heatbed_preheating', 6],
  ['auto_bed_leveling', 9],
  ['heating_hotend', 5],
  ['changing_filament', 6],
];

const SPEED_RATE: Record<string, number> = { silent: 0.5, standard: 1, sport: 1.24, ludicrous: 1.66 };

export function x1cFixture(opts: X1cFixtureOptions = {}): DemoFixture {
  const ids = x1cIds();
  const printerName = `X1C_${SERIAL}`;
  const n = (s: string) => `${printerName} ${s}`;
  const reg = (key: string, extra: Record<string, unknown> = {}) => ({ translation_key: key, ...extra });
  const diag = { entity_category: 'diagnostic' as const };
  const amsReg = (k: number, key: string, extra: Record<string, unknown> = {}) => ({ translation_key: key, device_id: `demo_bambu_ams${k}`, ...extra });
  const extReg = (key: string) => ({ translation_key: key, device_id: 'demo_bambu_ext' });
  const units = demoTrays(opts.ams ?? 1);
  const models = units.map((_, u) => opts.amsModels?.[u] ?? 'AMS');
  /** Each drying unit's minutes left (0 while it isn't), and when each unit's RFID read ends (s). */
  const dryLeft = units.map(() => 0);
  const rfidUntil = units.map(() => 0);
  /** Each unit's temperature (°C) while it isn't drying, and the temperature each drying unit holds. */
  const amsTemp = [27.4, 26.8, 27.9, 26.5];
  const dryTemp = units.map(() => 0);

  // ---- the print in progress when the demo opens ----
  const TOTAL = 432;
  let phase: Phase = opts.simulate ? 'printing' : 'idle';
  let layer = opts.simulate ? 187 : 0;
  let prep = 0;
  let prepAt = 0;
  let hold = 0;
  let speed = 'standard';
  /** The slot feeding the printer, counted across every unit (AMS 2's first slot is 4). */
  let activeSlot = 1;
  let light = true;
  let nozzle = opts.simulate ? 220 : 27;
  let bed = opts.simulate ? 55 : 25;
  const minutesLeft = () => Math.max(0, Math.round(((TOTAL - layer) * 11.6) / 60 / (SPEED_RATE[speed] ?? 1)));

  const entities: DemoEntity[] = [
    { entity_id: ids.status, state: phase === 'printing' ? 'running' : 'idle', attributes: { friendly_name: n('Print status'), icon: 'mdi:list-status' }, reg: reg('print_status') },
    {
      entity_id: ids.stage,
      state: phase === 'printing' ? 'printing' : 'idle',
      attributes: { friendly_name: n('Current stage'), device_class: 'enum', icon: 'mdi:file-tree' },
      reg: reg('stage'),
    },
    { entity_id: ids.progress, state: String(Math.round((layer / TOTAL) * 100)), attributes: { friendly_name: n('Print progress'), unit_of_measurement: '%', state_class: 'measurement' }, reg: reg('print_progress') },
    {
      entity_id: ids.remaining,
      state: String(minutesLeft()),
      attributes: { friendly_name: n('Remaining time'), device_class: 'duration', unit_of_measurement: 'min' },
      reg: reg('remaining_time'),
    },
    { entity_id: ids.start, state: new Date(Date.now() - 52 * 60000).toISOString(), attributes: { friendly_name: n('Start time'), device_class: 'timestamp' }, reg: reg('start_time') },
    { entity_id: ids.end, state: new Date(Date.now() + minutesLeft() * 60000).toISOString(), attributes: { friendly_name: n('End time'), device_class: 'timestamp' }, reg: reg('end_time') },
    { entity_id: ids.layer, state: String(layer), attributes: { friendly_name: n('Current layer'), state_class: 'measurement' }, reg: reg('current_layer') },
    { entity_id: ids.layers, state: String(TOTAL), attributes: { friendly_name: n('Total layer count'), state_class: 'measurement' }, reg: reg('total_layers') },
    ...(
      [
        [ids.nozzle, 'nozzle_temp', 'Nozzle temperature', nozzle],
        [ids.nozzleT, 'target_nozzle_temp', 'Nozzle target temperature', opts.simulate ? 220 : 0],
        [ids.bed, 'bed_temp', 'Bed temperature', bed],
        [ids.bedT, 'target_bed_temp', 'Bed target temperature', opts.simulate ? 55 : 0],
        [ids.chamber, 'chamber_temp', 'Chamber temperature', opts.simulate ? 34 : 24],
      ] as Array<[string, string, string, number]>
    ).map(([id, key, name, v]) => ({
      entity_id: id,
      state: String(v),
      attributes: { friendly_name: n(name), device_class: 'temperature', unit_of_measurement: '°C', state_class: 'measurement' },
      reg: reg(key),
    })),
    { entity_id: ids.speed, state: speed, attributes: { friendly_name: n('Speed profile'), device_class: 'enum', options: ['silent', 'standard', 'sport', 'ludicrous'] }, reg: reg('speed_profile') },
    {
      entity_id: ids.speedSel,
      state: opts.simulate ? speed : 'unavailable',
      attributes: { friendly_name: n('Printing speed'), options: ['silent', 'standard', 'sport', 'ludicrous'], icon: 'mdi:speedometer' },
      reg: reg('printing_speed'),
    },
    { entity_id: ids.task, state: opts.simulate ? 'Twisted hex vase' : '', attributes: { friendly_name: n('Task name') }, reg: reg('subtask_name') },
    { entity_id: ids.file, state: opts.simulate ? '/data/Metadata/plate_1.gcode' : '', attributes: { friendly_name: n('Gcode filename') }, reg: reg('gcode_file') },
    { entity_id: ids.weight, state: '86.4', attributes: { friendly_name: n('Print weight'), device_class: 'weight', unit_of_measurement: 'g', state_class: 'measurement' }, reg: reg('print_weight') },
    { entity_id: ids.length, state: '28.94', attributes: { friendly_name: n('Print length'), device_class: 'distance', unit_of_measurement: 'm', state_class: 'measurement' }, reg: reg('print_length') },
    { entity_id: ids.activeTray, state: 'none', attributes: { friendly_name: n('Active tray') }, reg: reg('active_tray') },
    { entity_id: ids.coolingFan, state: opts.simulate ? 'on' : 'off', attributes: { friendly_name: n('Cooling fan'), percentage: opts.simulate ? 100 : 0, percentage_step: 10 }, reg: reg('cooling_fan') },
    { entity_id: ids.auxFan, state: opts.simulate ? 'on' : 'off', attributes: { friendly_name: n('Aux fan'), percentage: opts.simulate ? 70 : 0, percentage_step: 10 }, reg: reg('aux_fan') },
    { entity_id: ids.chamberFan, state: opts.simulate ? 'on' : 'off', attributes: { friendly_name: n('Chamber fan'), percentage: opts.simulate ? 30 : 0, percentage_step: 10 }, reg: reg('chamber_fan') },
    { entity_id: ids.light, state: 'on', attributes: { friendly_name: n('Chamber light'), color_mode: 'onoff', supported_color_modes: ['onoff'] }, reg: reg('chamber_light') },
    { entity_id: ids.pause, state: opts.simulate ? 'unknown' : 'unavailable', attributes: { friendly_name: n('Pause'), icon: 'mdi:pause' }, reg: reg('pause') },
    { entity_id: ids.resume, state: 'unavailable', attributes: { friendly_name: n('Resume'), icon: 'mdi:play' }, reg: reg('resume') },
    { entity_id: ids.stop, state: opts.simulate ? 'unknown' : 'unavailable', attributes: { friendly_name: n('Stop'), icon: 'mdi:stop' }, reg: reg('stop') },
    { entity_id: ids.door, state: 'off', attributes: { friendly_name: n('Door'), device_class: 'door' }, reg: reg('door_open', diag) },
    { entity_id: ids.hms, state: 'off', attributes: { friendly_name: n('HMS errors'), device_class: 'problem', Count: 0 }, reg: reg('hms_errors', diag) },
    { entity_id: ids.error, state: 'off', attributes: { friendly_name: n('Print error'), device_class: 'problem' }, reg: reg('print_error', diag) },
    { entity_id: ids.online, state: 'on', attributes: { friendly_name: n('Online'), device_class: 'running' }, reg: reg('online', diag) },
    { entity_id: ids.firmware, state: 'off', attributes: { friendly_name: n('Firmware'), device_class: 'update' }, reg: reg('firmware_update', diag) },
    { entity_id: ids.cover, state: new Date().toISOString(), attributes: { friendly_name: n('Cover image') }, reg: reg('cover_image') },
    { entity_id: ids.camera, state: 'idle', attributes: { friendly_name: n('Camera'), frontend_stream_type: 'web_rtc' }, reg: reg('camera') },
    {
      entity_id: ids.nozzleSet,
      state: opts.simulate ? '220' : '0',
      attributes: { friendly_name: n('Nozzle target temperature'), min: 0, max: 320, step: 1, mode: 'box', unit_of_measurement: '°C', device_class: 'temperature' },
      reg: reg('target_nozzle_temperature'),
    },
    {
      entity_id: ids.bedSet,
      state: opts.simulate ? '55' : '0',
      attributes: { friendly_name: n('Bed target temperature'), min: 0, max: 120, step: 1, mode: 'box', unit_of_measurement: '°C', device_class: 'temperature' },
      reg: reg('target_bed_temperature'),
    },
    { entity_id: ids.cameraSwitch, state: 'on', attributes: { friendly_name: n('Camera'), icon: 'mdi:video' }, reg: reg('camera', { entity_category: 'config' }) },
    {
      entity_id: ids.download,
      state: '100',
      attributes: { friendly_name: n('Model download'), unit_of_measurement: '%', state_class: 'measurement', icon: 'mdi:percent' },
      reg: reg('model_download_percentage'),
    },
    {
      entity_id: ids.objects,
      state: String(opts.simulate ? Object.keys(DEMO_OBJECTS).length : 0),
      attributes: { friendly_name: n('Printable objects'), state_class: 'measurement', icon: 'mdi:cube-unfolded', objects: opts.simulate ? { ...DEMO_OBJECTS } : {} },
      reg: reg('printable_objects'),
    },
    {
      entity_id: ids.skipped,
      state: '0',
      attributes: { friendly_name: n('Skipped objects'), state_class: 'measurement', icon: 'mdi:cube-unfolded', objects: [] },
      reg: reg('skipped_objects'),
    },
    { entity_id: ids.nozzleType, state: 'hardened_steel', attributes: { friendly_name: n('Nozzle type'), icon: 'mdi:printer-3d-nozzle' }, reg: reg('nozzle_type') },
    {
      entity_id: ids.nozzleSize,
      state: '0.4',
      attributes: { friendly_name: n('Nozzle diameter'), device_class: 'distance', unit_of_measurement: 'mm', icon: 'mdi:printer-3d-nozzle' },
      reg: reg('nozzle_diameter'),
    },
    { entity_id: ids.plate, state: 'textured_plate', attributes: { friendly_name: n('Print bed type'), icon: 'mdi:file' }, reg: reg('print_bed_type') },
    { entity_id: ids.extruder, state: opts.simulate ? 'on' : 'off', attributes: { friendly_name: n('Extruder filament') }, reg: reg('extruder_filament_state') },
    {
      entity_id: ids.heatbreak,
      state: opts.simulate ? '100' : '0',
      attributes: { friendly_name: n('Heatbreak fan speed'), unit_of_measurement: '%', state_class: 'measurement', icon: 'mdi:fan' },
      reg: reg('heatbreak_fan_speed'),
    },
    { entity_id: ids.timelapse, state: 'off', attributes: { friendly_name: n('Timelapse'), device_class: 'running', icon: 'mdi:camera' }, reg: reg('timelapse') },
    {
      entity_id: ids.usage,
      state: '1286',
      attributes: { friendly_name: n('Total usage'), device_class: 'duration', unit_of_measurement: 'h', state_class: 'total_increasing', icon: 'mdi:clock' },
      reg: reg('total_usage_hours', diag),
    },
    // where the job came from, the model file the integration fetched for it, and its pick image
    {
      entity_id: ids.printType,
      state: opts.simulate ? 'local' : 'idle',
      attributes: { friendly_name: n('Print type'), device_class: 'enum', options: ['cloud', 'local', 'idle', 'unknown'], icon: 'mdi:file' },
      reg: reg('print_type'),
    },
    { entity_id: ids.downloaded, state: 'Twisted hex vase.gcode', attributes: { friendly_name: n('Gcode file downloaded'), icon: 'mdi:file' }, reg: reg('gcode_file_downloaded') },
    {
      entity_id: ids.pick,
      state: opts.simulate ? new Date().toISOString() : 'unavailable',
      attributes: { friendly_name: n('Pick image'), access_token: 'demo', entity_picture: opts.simulate ? demoPickImage(DEMO_OBJECTS) : undefined },
      reg: reg('pick_image'),
    },
    // diagnostics
    { entity_id: ids.serial, state: SERIAL, attributes: { friendly_name: n('Serial number'), icon: 'mdi:barcode' }, reg: reg('serial', diag) },
    { entity_id: ids.ip, state: '192.168.1.47', attributes: { friendly_name: n('IP address'), icon: 'mdi:ip-network' }, reg: reg('ip_address', diag) },
    {
      entity_id: ids.wifi,
      state: '-54',
      attributes: { friendly_name: n('Wi-Fi signal'), device_class: 'signal_strength', unit_of_measurement: 'dBm', state_class: 'measurement' },
      reg: reg('wifi_signal', diag),
    },
    { entity_id: ids.lanMode, state: opts.signed ? 'off' : 'on', attributes: { friendly_name: n('Developer LAN mode'), device_class: 'running' }, reg: reg('developer_lan_mode', diag) },
    { entity_id: ids.mqttEncryption, state: 'on', attributes: { friendly_name: n('MQTT encryption'), device_class: 'running' }, reg: reg('mqtt_encryption', diag) },
    {
      entity_id: ids.hybrid,
      state: opts.hybrid ? 'on' : 'off',
      attributes: { friendly_name: n('Hybrid MQTT control blocked'), device_class: 'running' },
      reg: reg('hybrid_mode_blocks_control', diag),
    },
    // the 2.4 releases keep the account's filament inventory in a sensor on the printer
    ...(opts.release === '2.4'
      ? [
          {
            entity_id: ids.inventory,
            state: '14',
            attributes: { friendly_name: n('Filament inventory'), state_class: 'measurement', icon: 'mdi:database', total_remaining_g: 9420 },
            reg: reg('filament_inventory'),
          },
        ]
      : []),
    {
      entity_id: ids.mqttMode,
      state: 'local',
      attributes: { friendly_name: n('MQTT connection mode'), device_class: 'enum', options: ['bambu_cloud', 'local'] },
      reg: reg('mqtt_mode', diag),
    },
    {
      entity_id: ids.sdcard,
      state: 'normal',
      attributes: { friendly_name: n('SD card status'), device_class: 'enum', options: ['missing', 'normal', 'abnormal', 'readonly', 'not_applicable'], icon: 'mdi:sd' },
      reg: reg('sdcard_status', diag),
    },
    { entity_id: ids.refresh, state: 'unknown', attributes: { friendly_name: n('Force refresh'), icon: 'mdi:refresh' }, reg: reg('refresh', diag) },
    ...(opts.printerName
      ? [{ entity_id: ids.printerName, state: opts.printerName, attributes: { friendly_name: n('Printer name') }, reg: reg('printer_name') }]
      : []),
    // the AMS units
    ...units.flatMap((trays, u) => {
      const k = u + 1;
      const a = amsIds(k);
      const dn = `${printerName}_AMS_${k}`;
      return [
        ...trays.map((f, i) => ({
          entity_id: a.trays[i],
          state: f ? f.name : 'Empty',
          attributes: { friendly_name: `${dn} Tray ${i + 1}`, icon: 'mdi:printer-3d-nozzle', ...trayAttrs(i + 1, f, opts.simulate === true && u * 4 + i === activeSlot) },
          reg: amsReg(k, 'tray', { translation_placeholders: { tray_number: String(i + 1) } }),
        })),
        { entity_id: a.humidityIndex, state: String([2, 1, 3, 2][u]), attributes: { friendly_name: `${dn} Humidity index`, state_class: 'measurement' }, reg: amsReg(k, 'humidity_index') },
        {
          entity_id: a.humidity,
          state: String([23, 17, 31, 26][u]),
          attributes: { friendly_name: `${dn} Humidity`, device_class: 'humidity', unit_of_measurement: '%', state_class: 'measurement' },
          reg: amsReg(k, 'humidity'),
        },
        {
          entity_id: a.temp,
          state: String(amsTemp[u]),
          attributes: { friendly_name: `${dn} Temperature`, device_class: 'temperature', unit_of_measurement: '°C', state_class: 'measurement' },
          reg: amsReg(k, 'ams_temp'),
        },
        {
          entity_id: a.status,
          state: opts.simulate && Math.floor(activeSlot / 4) === u ? 'filament_loaded' : 'idle',
          attributes: { friendly_name: `${dn} Status`, device_class: 'enum', icon: 'mdi:swap-horizontal' },
          reg: amsReg(k, 'ams_status'),
        },
        {
          entity_id: a.active,
          state: opts.simulate && Math.floor(activeSlot / 4) === u ? 'on' : 'off',
          attributes: { friendly_name: `${dn} Active`, device_class: 'running' },
          reg: amsReg(k, 'active_ams'),
        },
        // a unit that dries: whether it is, and how long it has left (Home Assistant shows hours)
        ...(DRYING_MAX[models[u]]
          ? [
              { entity_id: a.drying, state: 'off', attributes: { friendly_name: `${dn} Drying`, device_class: 'running', icon: 'mdi:heat-wave' }, reg: amsReg(k, 'drying') },
              {
                entity_id: a.dryLeft,
                state: '0.000',
                attributes: { friendly_name: `${dn} Remaining drying time`, device_class: 'duration', unit_of_measurement: 'h', icon: 'mdi:fan-clock' },
                reg: amsReg(k, 'remaining_drying_time'),
              },
            ]
          : []),
      ];
    }),
    // the external spool
    {
      entity_id: ids.ext,
      state: DEMO_EXT.name,
      attributes: { friendly_name: `${printerName}_ExternalSpool External spool`, icon: 'mdi:printer-3d-nozzle', ...trayAttrs(0, DEMO_EXT, false) },
      reg: extReg('external_spool'),
    },
    { entity_id: ids.extActive, state: 'off', attributes: { friendly_name: `${printerName}_ExternalSpool Active`, device_class: 'running' }, reg: extReg('active_ams') },
  ];

  /** The controls the integration doesn't set up while the printer wants signed commands, and those it doesn't in hybrid mode. */
  const controls = new Set([ids.coolingFan, ids.auxFan, ids.chamberFan, ids.pause, ids.resume, ids.stop, ids.refresh, ids.nozzleSet, ids.bedSet, ids.speedSel]);
  const temps = new Set([ids.nozzleSet, ids.bedSet]);
  const gone = (id: string) => (opts.signed && controls.has(id)) || (opts.hybrid && temps.has(id));

  const trays = units.map((t) => t.map((f) => (f ? { ...f } : undefined)));
  /** The slots with a spool in them, across every unit. */
  const loaded = trays.flatMap((t, u) => t.map((f, i) => (f ? u * 4 + i : -1))).filter((i) => i >= 0);

  /** The buttons and the speed select are only there in the states the integration allows them. */
  const availability = (ctx: DemoCtx) => {
    const running = phase === 'printing' || phase === 'prepare';
    ctx.set(ids.pause, running ? 'unknown' : 'unavailable');
    ctx.set(ids.resume, phase === 'paused' ? 'unknown' : 'unavailable');
    ctx.set(ids.stop, running || phase === 'paused' ? 'unknown' : 'unavailable');
    ctx.set(ids.speedSel, running ? speed : 'unavailable');
  };

  /** The filament in the extruder: a slot across every unit, the external spool, or none. */
  const setActive = (ctx: DemoCtx, slot: number | 'ext' | undefined) => {
    trays.forEach((t, u) => {
      const a = amsIds(u + 1);
      const mine = typeof slot === 'number' && Math.floor(slot / 4) === u;
      t.forEach((_, i) => ctx.set(a.trays[i], undefined, { active: slot === u * 4 + i }));
      ctx.set(a.active, mine ? 'on' : 'off');
      ctx.set(a.status, mine ? 'filament_loaded' : 'idle');
    });
    ctx.set(ids.ext, undefined, { active: slot === 'ext' });
    ctx.set(ids.extActive, slot === 'ext' ? 'on' : 'off');
    const f = slot === 'ext' ? DEMO_EXT : slot !== undefined ? trays[Math.floor(slot / 4)]?.[slot % 4] : undefined;
    if (f && slot !== undefined) {
      const [ams, tray] = slot === 'ext' ? [255, 0] : [Math.floor(slot / 4), slot % 4];
      ctx.set(ids.activeTray, f.name, { ams_index: ams, tray_index: tray, color: f.color, name: f.name, type: f.type, remain: f.remain, color_name: f.colorName });
    } else ctx.set(ids.activeTray, 'none', { ams_index: undefined, tray_index: undefined, color: undefined, name: undefined, type: undefined, remain: undefined });
    ctx.set(ids.extruder, f ? 'on' : 'off');
  };

  const publish = (ctx: DemoCtx) => {
    const status = phase === 'printing' ? 'running' : phase === 'paused' ? 'pause' : phase === 'prepare' ? 'prepare' : phase;
    ctx.set(ids.status, status);
    const stage =
      phase === 'printing'
        ? 'printing'
        : phase === 'prepare'
          ? PREP[prep][0]
          : phase === 'paused'
            ? 'paused_user'
            : 'idle';
    ctx.set(ids.stage, stage);
    ctx.set(ids.layer, String(layer));
    ctx.set(ids.progress, String(phase === 'finish' ? 100 : Math.floor((layer / TOTAL) * 100)));
    const left = phase === 'finish' || phase === 'idle' ? 0 : minutesLeft();
    ctx.set(ids.remaining, String(left));
    if (phase === 'printing' || phase === 'prepare') ctx.set(ids.end, new Date(Date.now() + left * 60000).toISOString());
    ctx.set(ids.nozzle, nozzle.toFixed(0));
    ctx.set(ids.bed, bed.toFixed(0));
    ctx.set(ids.speed, speed);
    availability(ctx);
  };

  const startPrint = (ctx: DemoCtx) => {
    phase = 'prepare';
    prep = 0;
    prepAt = 0;
    layer = 0;
    ctx.set(ids.task, 'Twisted hex vase');
    ctx.set(ids.file, '/data/Metadata/plate_1.gcode');
    ctx.set(ids.printType, 'local');
    ctx.set(ids.start, new Date().toISOString());
    ctx.set(ids.objects, String(Object.keys(DEMO_OBJECTS).length), { objects: { ...DEMO_OBJECTS } });
    ctx.set(ids.skipped, '0', { objects: [] });
    ctx.set(ids.nozzleT, '220');
    ctx.set(ids.bedT, '55');
    ctx.set(ids.nozzleSet, '220');
    ctx.set(ids.bedSet, '55');
    ctx.set(ids.coolingFan, 'off', { percentage: 0 });
    setActive(ctx, undefined);
  };

  const endPrint = (ctx: DemoCtx, how: 'finish' | 'failed' | 'idle') => {
    phase = how;
    hold = 0;
    ctx.set(ids.nozzleT, '0');
    ctx.set(ids.bedT, '0');
    ctx.set(ids.nozzleSet, '0');
    ctx.set(ids.bedSet, '0');
    ctx.set(ids.coolingFan, 'off', { percentage: 0 });
    ctx.set(ids.auxFan, 'off', { percentage: 0 });
    setActive(ctx, undefined);
  };

  /** A drying unit's state: drying or not, and the time it has left in hours, as Home Assistant shows it. */
  const publishDrying = (ctx: DemoCtx, u: number) => {
    if (!DRYING_MAX[models[u]]) return;
    const a = amsIds(u + 1);
    ctx.set(a.drying, dryLeft[u] > 0 ? 'on' : 'off');
    ctx.set(a.dryLeft, (dryLeft[u] / 60).toFixed(3));
    ctx.set(a.temp, String(dryLeft[u] > 0 ? dryTemp[u] : amsTemp[u]));
  };

  return {
    platform: 'bambu_lab',
    device: demoDevice('demo_bambu_x1c', 'Bambu Lab', 'X1C', printerName, {
      // the first X1 firmware with MQTT encryption was 01.08.50.32
      sw_version: '01.09.00.00',
      hw_version: 'AP05',
      area_id: 'workshop',
      serial_number: SERIAL,
      identifiers: [['bambu_lab', SERIAL]],
    }),
    extraDevices: [
      ...units.map((_, u) =>
        demoDevice(`demo_bambu_ams${u + 1}`, 'Bambu Lab', models[u], `${printerName}_AMS_${u + 1}`, {
          sw_version: '00.00.06.49',
          hw_version: 'AMS08',
          via_device_id: 'demo_bambu_x1c',
          identifiers: [['bambu_lab', amsSerial(u + 1)]],
        }),
      ),
      demoDevice('demo_bambu_ext', 'Bambu Lab', 'External Spool', `${printerName}_ExternalSpool`, {
        via_device_id: 'demo_bambu_x1c',
        identifiers: [['bambu_lab', `${SERIAL}_ExternalSpool`]],
      }),
      // the account's filament inventory in Bambu Cloud, a device of its own (from the 3.0 releases)
      ...(opts.release === '2.4'
        ? []
        : [demoDevice('demo_bambu_inventory', 'Bambu Lab', 'Filament Manager', 'Filament Inventory', { identifiers: [['bambu_lab', 'filament_inventory_demo']] })]),
    ],
    entities: entities.filter((e) => !gone(e.entity_id)),
    services: { bambu_lab: opts.release === '2.4' ? ACTIONS_24 : ACTIONS_30 },
    service(ctx, domain, service, data) {
      const id = data.entity_id as string;
      hold = Math.max(hold, 0);
      if (domain === 'button' && service === 'press' && id === ids.refresh) return true;
      if (domain === 'button' && service === 'press') {
        if (id === ids.pause && (phase === 'printing' || phase === 'prepare')) phase = 'paused';
        else if (id === ids.resume && phase === 'paused') phase = layer > 0 ? 'printing' : 'prepare';
        else if (id === ids.stop && (phase === 'printing' || phase === 'paused' || phase === 'prepare')) endPrint(ctx, 'failed');
        publish(ctx);
        return true;
      }
      if (domain === 'select' && id === ids.speedSel && service === 'select_option') {
        if (phase !== 'printing') return true;
        speed = String(data.option);
        publish(ctx);
        return true;
      }
      if (domain === 'light' && id === ids.light) {
        light = service === 'turn_on' || (service === 'toggle' && !light);
        ctx.set(ids.light, light ? 'on' : 'off');
        return true;
      }
      if (domain === 'fan') {
        const pct = service === 'set_percentage' ? Number(data.percentage) : service === 'turn_on' ? Number(data.percentage ?? 100) : 0;
        ctx.set(id, pct > 0 ? 'on' : 'off', { percentage: pct });
        return true;
      }
      if (domain === 'switch' && id === ids.cameraSwitch) {
        const on = service === 'turn_on' || (service === 'toggle' && ctx.get(ids.cameraSwitch)?.state !== 'on');
        ctx.set(ids.cameraSwitch, on ? 'on' : 'off');
        return true;
      }
      if (domain === 'bambu_lab') {
        // refused: the integration logs it and raises a repair, and the action returns as if it had run
        if (opts.signed && !['force_filament_sync', 'get_filament_data', 'clear_file_cache', 'delete_cached_file'].includes(service)) return true;
        // in hybrid mode the printer ignores the G-code the integration sends it
        if (opts.hybrid && GCODE_ACTIONS.has(service)) return true;
        const idle = phase === 'idle' || phase === 'finish' || phase === 'failed';
        if (service === 'load_filament' && idle) {
          if (id === ids.ext) setActive(ctx, 'ext');
          else {
            const u = trays.findIndex((_, k) => amsIds(k + 1).trays.includes(id));
            const i = u >= 0 ? amsIds(u + 1).trays.indexOf(id) : -1;
            if (u >= 0 && trays[u][i]) setActive(ctx, u * 4 + i);
          }
          return true;
        }
        if (service === 'unload_filament' && idle) {
          setActive(ctx, undefined);
          return true;
        }
        if (service === 'skip_objects' && (phase === 'printing' || phase === 'paused')) {
          const was = (ctx.get(ids.skipped)?.attributes.objects as number[] | undefined) ?? [];
          const add = String(data.objects ?? '')
            .split(',')
            .map((s) => Number(s.trim()))
            .filter((v) => Number.isFinite(v) && v > 0);
          const all = [...new Set([...was, ...add])];
          ctx.set(ids.skipped, String(all.length), { objects: all });
          return true;
        }
        // the toolhead and the bed move, G-code runs and the files go, out of the demo's sight
        if (['move_axis', 'send_command', 'clear_file_cache', 'force_filament_sync'].includes(service)) return true;
        // only answers, as the integration's does: whether it did, and why not
        if (service === 'extrude_retract') {
          const ok = nozzle >= 170 || data.force === true;
          return { response: ok ? { Success: true } : { Success: false, Error: `Nozzle temperature too low to perform extrusion: ${Math.round(nozzle)}ºC` } };
        }
        if (service === 'read_rfid') {
          const u = trays.findIndex((_, k) => amsIds(k + 1).trays.includes(id));
          if (u >= 0) {
            rfidUntil[u] = ctx.time + 4;
            ctx.set(amsIds(u + 1).status, 'rfid_identifying');
          }
          return true;
        }
        if (service === 'start_filament_drying' || service === 'stop_filament_drying') {
          const u = Number(/^demo_bambu_ams(\d+)$/.exec(String(data.device_id))?.[1]) - 1;
          const max = DRYING_MAX[models[u]];
          // as the integration refuses it
          if (!max) throw new Error('Select the AMS 2 Pro, AMS 3H or AMS HT device to dry, not the printer or another AMS.');
          if (service === 'start_filament_drying') {
            const t = Number(data.temp);
            const hrs = Number(data.duration);
            if (!(t >= 45 && t <= max) || !(hrs >= 1 && hrs <= 24)) return false;
            dryLeft[u] = hrs * 60;
            dryTemp[u] = t;
          } else dryLeft[u] = 0;
          publishDrying(ctx, u);
          return true;
        }
        return false;
      }
      if (domain === 'number' && service === 'set_value') {
        const v = Number(data.value);
        if (id === ids.nozzleSet) {
          ctx.set(ids.nozzleSet, String(v));
          ctx.set(ids.nozzleT, String(v));
        } else if (id === ids.bedSet) {
          ctx.set(ids.bedSet, String(v));
          ctx.set(ids.bedT, String(v));
        }
        return true;
      }
      return false;
    },
    tick(ctx, dt) {
      // an AMS drying counts down; one reading a tag goes back to what it was doing
      dryLeft.forEach((m, u) => {
        if (m <= 0) return;
        dryLeft[u] = Math.max(0, m - dt / 60);
        publishDrying(ctx, u);
      });
      rfidUntil.forEach((t, u) => {
        if (!t || ctx.time < t) return;
        rfidUntil[u] = 0;
        const loaded = phase === 'printing' && Math.floor(activeSlot / 4) === u;
        ctx.set(amsIds(u + 1).status, loaded ? 'filament_loaded' : 'idle');
      });
      const nT = Number(ctx.get(ids.nozzleT)?.state) || 0;
      const bT = Number(ctx.get(ids.bedT)?.state) || 0;
      // the heaters: the nozzle heats fast, the bed slowly; both cool slowly
      nozzle += Math.max(-1.5 * dt, Math.min(9 * dt, (Math.max(nT, 25) - nozzle) * 0.5));
      bed += Math.max(-0.5 * dt, Math.min(1.8 * dt, (Math.max(bT, 24) - bed) * 0.4));
      // the heatbreak's fan runs while the hotend is hot
      ctx.set(ids.heatbreak, nozzle > 50 ? '100' : '0');
      if (!opts.simulate) {
        ctx.set(ids.nozzle, nozzle.toFixed(0));
        ctx.set(ids.bed, bed.toFixed(0));
        return;
      }
      hold += dt;
      if (phase === 'prepare') {
        prepAt += dt;
        if (prepAt >= PREP[prep][1]) {
          prepAt = 0;
          prep++;
          if (prep === 3) setActive(ctx, activeSlot);
          if (prep >= PREP.length) {
            phase = 'printing';
            layer = 1;
            ctx.set(ids.coolingFan, 'on', { percentage: 100 });
            ctx.set(ids.auxFan, 'on', { percentage: 70 });
          }
        }
      } else if (phase === 'printing') {
        if (ctx.get(ids.activeTray)?.state === 'none') setActive(ctx, activeSlot);
        layer = Math.min(TOTAL, layer + 1.25 * dt * (SPEED_RATE[speed] ?? 1));
        if (layer >= TOTAL) {
          layer = TOTAL;
          endPrint(ctx, 'finish');
        }
      } else if (phase === 'finish' && hold > 16) {
        phase = 'idle';
        hold = 0;
        ctx.set(ids.printType, 'idle');
      } else if (phase === 'failed' && hold > 12) {
        phase = 'idle';
        hold = 0;
        ctx.set(ids.printType, 'idle');
      } else if (phase === 'idle' && hold > 8) {
        // the next print in the next spool along (across every unit)
        if (loaded.length) activeSlot = loaded[(loaded.indexOf(activeSlot) + 1) % loaded.length];
        startPrint(ctx);
      }
      layer = Math.round(layer * 100) / 100;
      const shown = Math.floor(layer);
      const saved = layer;
      layer = shown;
      publish(ctx);
      layer = saved;
    },
  };
}
