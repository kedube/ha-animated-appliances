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
}

const SERIAL = '00M09A350100123';
const P = `x1c_${SERIAL.toLowerCase()}`;
const E = `${P}_externalspool`;

/** One AMS unit's entities (k from 1). */
export const amsIds = (k: number) => {
  const A = `${P}_ams_${k}`;
  return {
    trays: [1, 2, 3, 4].map((i) => `sensor.${A}_tray_${i}`),
    humidityIndex: `sensor.${A}_humidity_index`,
    humidity: `sensor.${A}_humidity`,
    temp: `sensor.${A}_temperature`,
    status: `sensor.${A}_status`,
    active: `binary_sensor.${A}_active`,
  };
};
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
          state: String([27.4, 26.8, 27.9, 26.5][u]),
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

  return {
    platform: 'bambu_lab',
    device: demoDevice('demo_bambu_x1c', 'Bambu Lab', 'X1C', printerName, { sw_version: '01.08.02.00', hw_version: 'AP05', area_id: 'workshop' }),
    extraDevices: [
      ...units.map((_, u) =>
        demoDevice(`demo_bambu_ams${u + 1}`, 'Bambu Lab', 'AMS', `${printerName}_AMS_${u + 1}`, { sw_version: '00.00.06.49', hw_version: 'AMS08', via_device_id: 'demo_bambu_x1c' }),
      ),
      demoDevice('demo_bambu_ext', 'Bambu Lab', 'External Spool', `${printerName}_ExternalSpool`, { via_device_id: 'demo_bambu_x1c' }),
    ],
    entities,
    service(ctx, domain, service, data) {
      const id = data.entity_id as string;
      hold = Math.max(hold, 0);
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
      } else if (phase === 'failed' && hold > 12) {
        phase = 'idle';
        hold = 0;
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
