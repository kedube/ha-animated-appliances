import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';
import type { StatRow } from '../../shared/stats';

/**
 * An ELEGOO Saturn 4 Ultra 16K as the Elegoo integration
 * (danielcherubini/elegoo-homeassistant, `elegoo_printer`) exposes it: one
 * device, named as the printer names itself, whose entities take their ids
 * from it and their English names (sensor.saturn_4_ultra_16k_print_status…).
 * Only the print status, current status, print error and error reason carry
 * translation keys; the rest are found by their ids. The durations are
 * milliseconds shown in minutes; the buttons are there only when they can be
 * pressed (pause while printing, resume while paused, stop while either).
 * The device carries the printer's mainboard id as its serial number and its
 * web page as its configuration URL; the integration's four actions are
 * registered (only update_ip applies to a resin printer), and the
 * temperatures have a day of statistics behind them.
 */
export interface SaturnFixtureOptions {
  /** Run prints on its own (the live demo); otherwise only service calls change it. */
  simulate?: boolean;
}

const P = 'saturn_4_ultra_16k';

export const saturnIds = () => ({
  status: `sensor.${P}_print_status`,
  machine: `sensor.${P}_current_status`,
  total: `sensor.${P}_total_print_time`,
  elapsed: `sensor.${P}_current_print_time`,
  remaining: `sensor.${P}_remaining_print_time`,
  end: `sensor.${P}_end_time`,
  begin: `sensor.${P}_begin_time`,
  layers: `sensor.${P}_total_layers`,
  layer: `sensor.${P}_current_layer`,
  layersLeft: `sensor.${P}_remaining_layers`,
  progress: `sensor.${P}_percent_complete`,
  file: `sensor.${P}_file_name`,
  task: `sensor.${P}_task_id`,
  error: `sensor.${P}_print_error`,
  reason: `sensor.${P}_error_status_reason`,
  uv: `sensor.${P}_uv_led_temp`,
  film: `sensor.${P}_release_film`,
  filmMax: `sensor.${P}_release_film_max`,
  vat: `sensor.${P}_vat_temp`,
  vatT: `sensor.${P}_target_vat_temp`,
  heating: `binary_sensor.${P}_vat_heating`,
  usb: `binary_sensor.${P}_usb_disk_status`,
  // the integration's firmware check (every 12 hours), and the update entity, which has the printer's own version
  firmwareCheck: `binary_sensor.${P}_firmware_update_available`,
  firmware: `update.${P}_firmware`,
  pause: `button.${P}_pause_print`,
  resume: `button.${P}_resume_print`,
  stop: `button.${P}_stop_print`,
  camera: `camera.${P}_chamber_camera`,
  cover: `image.${P}_cover_image`,
  memory: `sensor.${P}_remaining_memory`,
  sdcp: `binary_sensor.${P}_sdcp_status`,
  videoConn: `sensor.${P}_video_stream_connected`,
  videoMax: `sensor.${P}_video_stream_max`,
  cloudConn: `sensor.${P}_cloud_services_connected`,
  cloudMax: `sensor.${P}_max_cloud_services`,
  ip: `sensor.${P}_ip_address`,
  mac: `sensor.${P}_mac_address`,
  url: `sensor.${P}_printer_url`,
});

/** The demo printer's mainboard id (its serial number) and its config entry. */
const MAINBOARD = '3f9c0b2e8a1d4c57';
const ENTRY = 'demo_elegoo_entry';
const DEMO_IP = '192.168.1.62';
/** The integration's printer page: port 3030 at the printer's address. */
const webPage = (ip: string) => `http://${ip}:3030`;

/** The demo camera's picture: the vat and the platform as the camera inside the cover sees them, drawn plainly. */
function demoCameraPicture(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
<defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2730"/><stop offset="1" stop-color="#121116"/></linearGradient>
<linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9ccd1"/><stop offset="1" stop-color="#7d8188"/></linearGradient></defs>
<rect width="640" height="360" fill="url(#b)"/>
<rect x="300" y="0" width="40" height="170" fill="#3a3a40"/>
<path d="M170 150h300l-24 40H194z" fill="url(#p)"/>
<path d="M232 190h176l-10 60H242z" fill="#8a8f96" opacity="0.9"/>
<path d="M120 255h400l20 70H100z" fill="#1d1c22" stroke="#4a4852" stroke-width="3"/>
<path d="M140 262h360l12 40H128z" fill="#6f747b" opacity="0.55"/>
<text x="18" y="30" font-family="monospace" font-size="16" fill="#e8e6ee" opacity="0.8">demo camera</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * The vat's and the UV light's 5-minute statistics from `from`: a print
 * earlier in the day and the latest one (`job`, under way or just over), the
 * vat warming to 30 °C for each and the UV light while it works, ending at
 * the sensors' values now.
 */
function temperatureHistory(from: number, job: { start: number; end: number } | undefined, now: { vat?: number; uv?: number }): Record<'vat' | 'uv', StatRow[]> {
  const rows: Record<'vat' | 'uv', StatRow[]> = { vat: [], uv: [] };
  const step = 300_000;
  const to = Date.now();
  const earlier = { start: to - 20.5 * 3_600_000, end: to - 14 * 3_600_000 };
  let vat = 22.8;
  let uv = 26.5;
  const t0 = Math.floor((Math.min(from, to - 26 * 3_600_000)) / step) * step;
  for (let t = t0; t < to; t += step) {
    const printing = (t >= earlier.start && t < earlier.end) || (!!job && t >= job.start && t < job.end);
    // the room warms a little by day
    const room = 22.6 + 1.2 * Math.sin(((t / 3_600_000) % 24) / 24 * 2 * Math.PI - 2);
    vat += ((printing ? 30 : room) - vat) * (printing ? 0.22 : 0.05);
    uv += ((printing ? 41.8 : room + 3.5) - uv) * 0.35;
    const wobble = (k: number) => Math.sin(t / 997_000 + k) * 0.15;
    if (t < from - step) continue;
    rows.vat.push({ start: t, end: t + step, mean: Math.round((vat + wobble(1)) * 100) / 100 });
    rows.uv.push({ start: t, end: t + step, mean: Math.round((uv + wobble(2)) * 100) / 100 });
  }
  // the last five minutes end where the sensors are now
  const last = (r: StatRow[], v: number | undefined) => v !== undefined && Number.isFinite(v) && r.length && (r[r.length - 1].mean = v);
  last(rows.vat, now.vat);
  last(rows.uv, now.uv);
  return rows;
}

/** The demo's print: a twisted hex vase, 1800 layers of 0.05 mm. */
export const DEMO_LAYERS = 1800;
export const DEMO_FILE = 'Twisted_hex_vase.goo';
/** Seconds a layer takes (exposure, lift, drop), for the time left. */
export const LAYER_S = 3.1;

type Phase = 'printing' | 'paused' | 'pausing' | 'complete' | 'stopping' | 'stopped' | 'idle' | 'file_checking' | 'preheating' | 'homing' | 'dropping';

/** What the printer does before its first layer, and how long the demo spends on each (s). */
const PREP: Array<[Phase, number]> = [
  ['file_checking', 3],
  ['preheating', 7],
  ['homing', 3],
  ['dropping', 8],
];

export function saturnFixture(opts: SaturnFixtureOptions = {}): DemoFixture {
  const ids = saturnIds();
  const name = 'Saturn 4 Ultra 16K';
  const n = (s: string) => `${name} ${s}`;
  const key = (k: string, extra: Record<string, unknown> = {}) => ({ translation_key: k, ...extra });
  const diag = { entity_category: 'diagnostic' as const };
  const minutes = (ms: number) => (ms / 60000).toFixed(3);

  let phase: Phase = opts.simulate ? 'printing' : 'idle';
  let layer = opts.simulate ? 1100 : 0;
  let prep = 0;
  let prepAt = 0;
  let hold = 0;
  let film = 12480;
  let vat = opts.simulate ? 30.2 : 23.5;
  let uv = opts.simulate ? 41 : 27;
  let begun = Date.now() - layer * LAYER_S * 1000;
  const left = () => (DEMO_LAYERS - layer) * LAYER_S * 1000;
  const job = () => phase === 'printing' || phase === 'paused' || phase === 'pausing' || PREP.some(([p]) => p === phase);

  const dur = (id: string, label: string, ms: number): DemoEntity => ({
    entity_id: id,
    state: minutes(ms),
    attributes: { friendly_name: n(label), device_class: 'duration', unit_of_measurement: 'min', state_class: 'measurement' },
  });
  const temp = (id: string, label: string, v: number): DemoEntity => ({
    entity_id: id,
    state: v.toFixed(1),
    attributes: { friendly_name: n(label), device_class: 'temperature', unit_of_measurement: '°C', state_class: 'measurement' },
  });

  const entities: DemoEntity[] = [
    {
      entity_id: ids.status,
      state: phase,
      attributes: { friendly_name: n('Print Status'), device_class: 'enum', icon: 'mdi:file' },
      reg: key('print_status'),
    },
    {
      entity_id: ids.machine,
      state: opts.simulate ? 'printing' : 'idle',
      attributes: { friendly_name: n('Current Status'), device_class: 'enum', icon: 'mdi:file' },
      reg: key('current_status'),
    },
    dur(ids.total, 'Total Print Time', DEMO_LAYERS * LAYER_S * 1000),
    dur(ids.elapsed, 'Current Print Time', layer * LAYER_S * 1000),
    dur(ids.remaining, 'Remaining Print Time', opts.simulate ? left() : 0),
    { entity_id: ids.end, state: new Date(Date.now() + left()).toISOString(), attributes: { friendly_name: n('End Time'), device_class: 'timestamp', icon: 'mdi:clock' } },
    { entity_id: ids.begin, state: new Date(begun).toISOString(), attributes: { friendly_name: n('Begin Time'), device_class: 'timestamp', icon: 'mdi:clock-start' } },
    { entity_id: ids.layers, state: String(opts.simulate ? DEMO_LAYERS : 0), attributes: { friendly_name: n('Total Layers'), state_class: 'measurement', icon: 'mdi:eye' } },
    { entity_id: ids.layer, state: String(layer), attributes: { friendly_name: n('Current Layer'), state_class: 'measurement', icon: 'mdi:eye' } },
    { entity_id: ids.layersLeft, state: String(opts.simulate ? DEMO_LAYERS - layer : 0), attributes: { friendly_name: n('Remaining Layers'), state_class: 'measurement', icon: 'mdi:eye' } },
    {
      entity_id: ids.progress,
      state: ((layer / DEMO_LAYERS) * 100).toFixed(2),
      attributes: { friendly_name: n('Percent Complete'), unit_of_measurement: '%', state_class: 'measurement', icon: 'mdi:percent' },
    },
    { entity_id: ids.file, state: opts.simulate ? DEMO_FILE : 'unknown', attributes: { friendly_name: n('File Name'), icon: 'mdi:file' } },
    { entity_id: ids.task, state: opts.simulate ? '8e1f0c2a-5d3b-4f7e-9a61-2c4b7d9e0f13' : 'unknown', attributes: { friendly_name: n('Task ID'), icon: 'mdi:identifier' }, reg: diag },
    { entity_id: ids.error, state: 'none', attributes: { friendly_name: n('Print Error'), device_class: 'enum', icon: 'mdi:file' }, reg: key('print_error', diag) },
    {
      entity_id: ids.reason,
      state: 'ok',
      attributes: { friendly_name: n('Error Status Reason'), device_class: 'enum', icon: 'mdi:file' },
      reg: key('error_status_reason', diag),
    },
    temp(ids.uv, 'UV LED Temp', uv),
    { entity_id: ids.film, state: String(film), attributes: { friendly_name: n('Release Film'), state_class: 'measurement', icon: 'mdi:film' } },
    { entity_id: ids.filmMax, state: '60000', attributes: { friendly_name: n('Release Film Max'), state_class: 'measurement', icon: 'mdi:film' }, reg: diag },
    temp(ids.vat, 'Vat Temp', vat),
    temp(ids.vatT, 'Target Vat Temp', opts.simulate ? 30 : 0),
    { entity_id: ids.heating, state: 'off', attributes: { friendly_name: n('Vat Heating'), device_class: 'running', icon: 'mdi:heat-wave' } },
    { entity_id: ids.usb, state: 'off', attributes: { friendly_name: n('USB Disk Status') }, reg: diag },
    {
      entity_id: ids.firmwareCheck,
      state: 'off',
      attributes: { friendly_name: n('Firmware Update Available'), device_class: 'update', current_version: 'V1.1.6', latest_version: 'V1.1.6' },
      reg: diag,
    },
    // registered after the binary sensor, as where the integration added it in a later release
    {
      entity_id: ids.firmware,
      state: 'off',
      attributes: { friendly_name: n('Firmware'), device_class: 'firmware', installed_version: 'V1.1.6', latest_version: 'V1.1.6', in_progress: false, skipped_version: null, supported_features: 16 },
      reg: { entity_category: 'config' as const },
    },
    { entity_id: ids.sdcp, state: 'on', attributes: { friendly_name: n('SDCP Status'), icon: 'mdi:lan-connect' }, reg: diag },
    { entity_id: ids.videoConn, state: '0', attributes: { friendly_name: n('Video Stream Connected'), state_class: 'measurement', icon: 'mdi:camera' }, reg: diag },
    { entity_id: ids.videoMax, state: '1', attributes: { friendly_name: n('Video Stream Max'), state_class: 'measurement', icon: 'mdi:camera' }, reg: diag },
    { entity_id: ids.cloudConn, state: '0', attributes: { friendly_name: n('Cloud Services Connected'), state_class: 'measurement', icon: 'mdi:cloud-check' }, reg: diag },
    { entity_id: ids.cloudMax, state: '1', attributes: { friendly_name: n('Max Cloud Services'), state_class: 'measurement', icon: 'mdi:cloud-lock' }, reg: diag },
    { entity_id: ids.ip, state: DEMO_IP, attributes: { friendly_name: n('IP Address'), icon: 'mdi:ip-network' }, reg: diag },
    { entity_id: ids.mac, state: '38:a5:c9:4d:2e:71', attributes: { friendly_name: n('MAC Address'), icon: 'mdi:network' }, reg: diag },
    { entity_id: ids.url, state: webPage(DEMO_IP), attributes: { friendly_name: n('Printer URL'), icon: 'mdi:link-variant' }, reg: diag },
    { entity_id: ids.pause, state: opts.simulate ? 'unknown' : 'unavailable', attributes: { friendly_name: n('Pause Print'), icon: 'mdi:pause' } },
    { entity_id: ids.resume, state: 'unavailable', attributes: { friendly_name: n('Resume Print'), icon: 'mdi:play' } },
    { entity_id: ids.stop, state: opts.simulate ? 'unknown' : 'unavailable', attributes: { friendly_name: n('Stop Print'), icon: 'mdi:stop' } },
    {
      entity_id: ids.camera,
      state: 'idle',
      attributes: { friendly_name: n('Chamber Camera'), access_token: 'demo', entity_picture: demoCameraPicture() },
    },
    { entity_id: ids.cover, state: new Date().toISOString(), attributes: { friendly_name: n('Cover Image') } },
    {
      entity_id: ids.memory,
      state: '5132.4',
      attributes: { friendly_name: n('Remaining Memory'), device_class: 'data_size', unit_of_measurement: 'MB', state_class: 'measurement' },
      reg: diag,
    },
  ];

  /** The buttons are only there in the states the integration allows them. */
  const availability = (ctx: DemoCtx) => {
    const running = phase === 'printing' || PREP.some(([p]) => p === phase);
    ctx.set(ids.pause, running ? 'unknown' : 'unavailable');
    ctx.set(ids.resume, phase === 'paused' ? 'unknown' : 'unavailable');
    ctx.set(ids.stop, running || phase === 'paused' ? 'unknown' : 'unavailable');
  };

  const publish = (ctx: DemoCtx) => {
    ctx.set(ids.status, phase);
    ctx.set(ids.machine, phase === 'stopping' ? 'stopping' : job() ? 'printing' : 'idle');
    const shown = Math.floor(layer);
    ctx.set(ids.layer, String(shown));
    ctx.set(ids.layersLeft, String(Math.max(0, DEMO_LAYERS - shown)));
    ctx.set(ids.progress, (phase === 'complete' ? 100 : (shown / DEMO_LAYERS) * 100).toFixed(2));
    ctx.set(ids.remaining, minutes(job() ? left() : 0));
    ctx.set(ids.elapsed, minutes(job() || phase === 'complete' ? Date.now() - begun : 0));
    if (phase === 'printing') ctx.set(ids.end, new Date(Date.now() + left()).toISOString());
    ctx.set(ids.film, String(Math.floor(film)));
    ctx.set(ids.vat, vat.toFixed(1));
    ctx.set(ids.uv, uv.toFixed(1));
    const target = Number(ctx.get(ids.vatT)?.state) || 0;
    ctx.set(ids.heating, target > 0 && vat < target - 0.3 ? 'on' : 'off');
    availability(ctx);
  };

  const startPrint = (ctx: DemoCtx) => {
    phase = PREP[0][0];
    prep = 0;
    prepAt = 0;
    layer = 0;
    begun = Date.now();
    ctx.set(ids.file, DEMO_FILE);
    ctx.set(ids.layers, String(DEMO_LAYERS));
    ctx.set(ids.begin, new Date(begun).toISOString());
    ctx.set(ids.vatT, '30');
  };

  const endPrint = (ctx: DemoCtx, how: 'complete' | 'stopping') => {
    phase = how;
    hold = 0;
    ctx.set(ids.vatT, '0');
  };

  return {
    platform: 'elegoo_printer',
    device: demoDevice('demo_elegoo_s4u', 'ELEGOO', 'Saturn 4 Ultra 16K', name, {
      sw_version: 'V1.1.6',
      area_id: 'workshop',
      serial_number: MAINBOARD,
      identifiers: [['elegoo_printer', MAINBOARD]],
      config_entries: [ENTRY],
      primary_config_entry: ENTRY,
      configuration_url: webPage(DEMO_IP),
    }),
    entities,
    // all four are registered whatever the printer; only update_ip applies to a resin one
    services: { elegoo_printer: ['update_ip', 'start_print', 'upload_gcode', 'cleanup_files'] },
    service(ctx, domain, service, data) {
      if (domain === 'elegoo_printer' && service === 'update_ip') {
        if (data.entry_id !== ENTRY) return { response: { success: false, error: `Config entry ${data.entry_id} not found for elegoo_printer` } };
        const ip = String(data.ip_address ?? '').trim();
        // the demo's printer answers only at an address on its network
        if (!/^192\.168\.1\.\d{1,3}$/.test(ip)) {
          return { response: { success: false, error: `Printer unreachable at new address ${ip} (entry state: ConfigEntryState.SETUP_RETRY)` } };
        }
        ctx.set(ids.ip, ip);
        ctx.set(ids.url, webPage(ip));
        return { response: { success: true, message: `IP updated to ${ip} and entry reloaded` } };
      }
      const id = data.entity_id as string;
      if (domain === 'button' && service === 'press') {
        if (id === ids.pause && (phase === 'printing' || PREP.some(([p]) => p === phase))) {
          phase = 'pausing';
          hold = 0;
        } else if (id === ids.resume && phase === 'paused') phase = layer > 0 ? 'printing' : PREP[0][0];
        else if (id === ids.stop && (job() || phase === 'paused')) endPrint(ctx, 'stopping');
        publish(ctx);
        return true;
      }
      return false;
    },
    ws(ctx, msg) {
      if (msg.type !== 'recorder/statistics_during_period') return undefined;
      const want = msg.statistic_ids as string[];
      if (![ids.vat, ids.uv].some((id) => want.includes(id))) return undefined;
      // the print the sensors show: under way since it began, or over a few minutes ago
      const status = ctx.get(ids.status)?.state ?? 'idle';
      const began = Date.parse(ctx.get(ids.begin)?.state ?? '');
      const over = status === 'complete' || status === 'stopped' || status === 'stopping';
      const job = status === 'idle' || status === 'unavailable' || !Number.isFinite(began) ? undefined : { start: began, end: over ? Date.now() - 4 * 60_000 : Infinity };
      const num = (id: string) => Number(ctx.get(id)?.state);
      const h = temperatureHistory(new Date(msg.start_time).getTime(), job, { vat: num(ids.vat), uv: num(ids.uv) });
      const out: Record<string, StatRow[]> = {};
      if (want.includes(ids.vat)) out[ids.vat] = h.vat;
      if (want.includes(ids.uv)) out[ids.uv] = h.uv;
      return out;
    },
    tick(ctx, dt) {
      const target = Number(ctx.get(ids.vatT)?.state) || 0;
      // the vat warms slowly to 30 °C and cools slower; the UV LEDs warm while they work
      vat += target > 0 ? Math.min(0.6 * dt, Math.max(0, target - vat) * 0.25 * dt) : Math.max(-0.08 * dt, (23.5 - vat) * 0.02 * dt);
      uv += ((phase === 'printing' ? 42 : 27) - uv) * Math.min(1, 0.03 * dt);
      if (!opts.simulate) {
        ctx.set(ids.vat, vat.toFixed(1));
        ctx.set(ids.uv, uv.toFixed(1));
        ctx.set(ids.heating, target > 0 && vat < target - 0.3 ? 'on' : 'off');
        return;
      }
      hold += dt;
      const at = PREP.findIndex(([p]) => p === phase);
      if (at >= 0) {
        prepAt += dt;
        // it waits for the vat to warm before it homes
        const ready = phase !== 'preheating' || vat >= 29.5;
        if (prepAt >= PREP[at][1] && ready) {
          prepAt = 0;
          prep = at + 1;
          if (prep >= PREP.length) {
            phase = 'printing';
            layer = 1;
          } else phase = PREP[prep][0];
        }
      } else if (phase === 'printing') {
        // a few layers a second: the demo's print grows while you watch (the printer's take ~3 s each)
        const before = Math.floor(layer);
        layer = Math.min(DEMO_LAYERS, layer + 5 * dt);
        film += Math.floor(layer) - before;
        if (layer >= DEMO_LAYERS) {
          layer = DEMO_LAYERS;
          endPrint(ctx, 'complete');
        }
      } else if (phase === 'pausing' && hold > 1.2) {
        phase = 'paused';
      } else if (phase === 'stopping' && hold > 2.5) {
        phase = 'stopped';
        hold = 0;
      } else if ((phase === 'complete' && hold > 16) || (phase === 'stopped' && hold > 12)) {
        phase = 'idle';
        hold = 0;
        layer = 0;
        ctx.set(ids.file, 'unknown');
        ctx.set(ids.layers, '0');
      } else if (phase === 'idle' && hold > 8) {
        startPrint(ctx);
      }
      publish(ctx);
    },
  };
}
