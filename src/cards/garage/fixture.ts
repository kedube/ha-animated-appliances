import type { EntityRegistryDisplayEntry } from '../../ha-types';
import { demoDevice, type DemoCtx, type DemoFixture } from '../../shared/demo';

/**
 * Simulated garage doors for the card picker preview, `demo: true` cards and the demo pages,
 * with their integrations' own entities:
 *
 *  - A ratgdo32disco on ESPHome, as its firmware names its entities (Door, Light, Lock remotes,
 *    Obstruction, Motion, Motor, Openings, Vehicle detected / arriving / leaving, Query status…).
 *    Its cover reports where the door is while it moves, and can stop and go to a position. The
 *    garage's camera is on a device of its own, in the same area.
 *  - A MyQ opener on the MyQ integration, known by translation keys (Disable remotes, Fault, Safety
 *    sensor alignment, Backup battery, Door cycles). It reports only open, closed, opening and
 *    closing, with `door_state: stopped` for a door stopped partway. Its camera's device is linked
 *    to the opener's, as the integration links them.
 */
export const GARAGE_DEVICE = 'demo_ratgdo32disco';
export const MYQ_DEVICE = 'demo_myq_opener';
export const MYQ_COVER = 'cover.detached_garage';
const GARAGE_CAMERA_DEVICE = 'demo_garage_camera';
const MYQ_CAMERA_DEVICE = 'demo_myq_camera';

/** Seconds a door takes to open or close (ratgdo's Opening duration and Closing duration). */
const TRAVEL_S = 12;
/** Openers turn their light on when the door moves and off a while later (4.5 minutes; shorter here). */
const LIGHT_HOLD_S = 45;

/**
 * A garage camera's picture: the door seen from inside, as far open as it is, the garage lit or
 * dim, and the car parked or gone.
 */
export function cameraFrame(position: number, light: boolean, car: boolean, label: string): string {
  const top = 74;
  const height = 214;
  const shown = Math.round(height * (1 - Math.min(1, Math.max(0, position))));
  const panels = Array.from({ length: 4 }, (_, i) => {
    const y = top + shown - (height / 4) * (4 - i);
    return `<rect x="152" y="${y.toFixed(1)}" width="336" height="${(height / 4 - 3).toFixed(1)}" rx="2" fill="url(#panel)"/>`;
  }).join('');
  const vehicle = car
    ? `<g transform="translate(320 352)"><path d="M-150 0 q6-62 46-78 l26-38 q10-12 26-12 h104 q16 0 26 12 l26 38 q40 16 46 78 z" fill="#20262d"/>
       <path d="M-82 -84 l18-30 q6-8 16-8 h96 q10 0 16 8 l18 30 z" fill="#6c7e8f" opacity="0.75"/>
       <rect x="-128" y="-40" width="34" height="12" rx="5" fill="#d8dde2" opacity="0.6"/><rect x="94" y="-40" width="34" height="12" rx="5" fill="#d8dde2" opacity="0.6"/></g>`
    : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
<defs>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a9e9f"/><stop offset="1" stop-color="#76797a"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8c877d"/><stop offset="1" stop-color="#5f5b54"/></linearGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd7ee"/><stop offset="0.55" stop-color="#e6eef2"/><stop offset="0.56" stop-color="#7e8b6a"/><stop offset="0.66" stop-color="#9a9a94"/><stop offset="1" stop-color="#b7b5ae"/></linearGradient>
<linearGradient id="panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0efe9"/><stop offset="0.85" stop-color="#d9d7d0"/><stop offset="1" stop-color="#bdbab2"/></linearGradient>
<radialGradient id="lamp" cx="0.5" cy="0.08" r="0.9"><stop offset="0" stop-color="#fff3cf" stop-opacity="0.55"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient>
<clipPath id="opening"><rect x="152" y="${top}" width="336" height="${height}"/></clipPath>
</defs>
<rect width="640" height="360" fill="url(#wall)"/>
<path d="M0 300 L120 288 H520 L640 300 V360 H0 Z" fill="url(#floor)"/>
<rect x="140" y="62" width="360" height="232" fill="#5d6061"/>
<rect x="152" y="${top}" width="336" height="${height}" fill="url(#sky)"/>
<g clip-path="url(#opening)">${panels}</g>
<rect x="270" y="20" width="100" height="16" rx="3" fill="#4a4d50"/>
<rect x="316" y="36" width="8" height="26" fill="#4a4d50"/>
${vehicle}
${light ? '<rect width="640" height="360" fill="url(#lamp)"/>' : '<rect width="640" height="360" fill="#0b0d12" opacity="0.38"/>'}
<text x="622" y="344" text-anchor="end" font-family="ui-monospace, Menlo, monospace" font-size="17" fill="#fff" opacity="0.9" style="letter-spacing:1px">${label}</text>
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** Move a cover toward a position, as ratgdo reports it (opening or closing with current_position). */
function coverService(ctx: DemoCtx, cover: string, service: string, data: Record<string, any>, sim: { target: number | null }): boolean {
  const now = ctx.get(cover);
  if (!now) return false;
  const position = Number(now.attributes.current_position ?? (now.state === 'closed' ? 0 : 100));
  let target: number | null;
  if (service === 'open_cover') target = 100;
  else if (service === 'close_cover') target = 0;
  else if (service === 'set_cover_position') target = Math.min(100, Math.max(0, Number(data.position)));
  else if (service === 'toggle') target = now.state === 'closed' || now.state === 'closing' ? 100 : 0;
  else if (service === 'stop_cover') target = null;
  else return false;
  if (target === null || target === position) {
    sim.target = null;
    if (now.state === 'opening' || now.state === 'closing') ctx.set(cover, position > 0 ? 'open' : 'closed');
    return true;
  }
  sim.target = target;
  ctx.set(cover, target > position ? 'opening' : 'closing');
  return true;
}

/** A ratgdo32disco on ESPHome, with the garage's own camera. */
export function ratgdoFixture(): DemoFixture {
  const p = 'ratgdo32disco';
  const cover = `cover.${p}_door`;
  const light = `light.${p}_light`;
  const lock = `lock.${p}_lock_remotes`;
  const motion = `binary_sensor.${p}_motion`;
  const motor = `binary_sensor.${p}_motor`;
  const vehicle = `binary_sensor.${p}_vehicle_detected`;
  const arriving = `binary_sensor.${p}_vehicle_arriving`;
  const leaving = `binary_sensor.${p}_vehicle_leaving`;
  const openings = `sensor.${p}_openings`;
  const camera = 'camera.garage_camera';
  const sim = { target: null as number | null, lightOffAt: 0, motionOffAt: 0, vehicleAt: 0, vehicleEnd: 0, frame: '' };
  const name = (n: string) => `Garage ${n}`;
  const diagnostic = { entity_category: 'diagnostic' as const };
  const config = { entity_category: 'config' as const };
  const frame = (ctx: DemoCtx) => {
    const pos = Number(ctx.get(cover)?.attributes.current_position ?? 0) / 100;
    const key = `${Math.round(pos * 20)}:${ctx.get(light)?.state}:${ctx.get(vehicle)?.state}`;
    if (key === sim.frame) return;
    sim.frame = key;
    ctx.set(camera, undefined, {
      entity_picture: cameraFrame(Math.round(pos * 20) / 20, ctx.get(light)?.state === 'on', ctx.get(vehicle)?.state === 'on', 'GARAGE'),
    });
  };
  return {
    platform: 'esphome',
    device: demoDevice(GARAGE_DEVICE, 'ratgdo', 'v32disco_secplus2', 'ratgdo32disco', {
      name_by_user: 'Garage',
      sw_version: '2026.11.2 (ESPHome 2026.11.2)',
      hw_version: '32disco',
      area_id: 'garage',
    }),
    extraDevices: [demoDevice(GARAGE_CAMERA_DEVICE, 'Generic', 'IP camera', 'Garage Camera', { area_id: 'garage' })],
    entities: [
      {
        entity_id: cover,
        state: 'closed',
        attributes: { friendly_name: name('Door'), device_class: 'garage', current_position: 0, supported_features: 15 },
      },
      {
        entity_id: light,
        state: 'off',
        attributes: { friendly_name: name('Light'), supported_color_modes: ['onoff'], color_mode: null, supported_features: 0 },
      },
      { entity_id: lock, state: 'unlocked', attributes: { friendly_name: name('Lock remotes'), supported_features: 0 } },
      { entity_id: motion, state: 'off', attributes: { friendly_name: name('Motion'), device_class: 'motion' } },
      { entity_id: `binary_sensor.${p}_obstruction`, state: 'off', attributes: { friendly_name: name('Obstruction'), device_class: 'problem' } },
      { entity_id: `binary_sensor.${p}_button`, state: 'off', attributes: { friendly_name: name('Button') }, reg: diagnostic },
      { entity_id: motor, state: 'off', attributes: { friendly_name: name('Motor'), device_class: 'running' }, reg: diagnostic },
      { entity_id: `binary_sensor.${p}_dry_contact_open`, state: 'off', attributes: { friendly_name: name('Dry contact open') }, reg: diagnostic },
      { entity_id: `binary_sensor.${p}_dry_contact_close`, state: 'off', attributes: { friendly_name: name('Dry contact close') }, reg: diagnostic },
      { entity_id: `binary_sensor.${p}_dry_contact_light`, state: 'off', attributes: { friendly_name: name('Dry contact light') }, reg: diagnostic },
      { entity_id: vehicle, state: 'on', attributes: { friendly_name: name('Vehicle detected'), device_class: 'occupancy' } },
      { entity_id: arriving, state: 'off', attributes: { friendly_name: name('Vehicle arriving'), device_class: 'motion' } },
      { entity_id: leaving, state: 'off', attributes: { friendly_name: name('Vehicle leaving'), device_class: 'motion' } },
      {
        entity_id: openings,
        state: '2114',
        attributes: { friendly_name: name('Openings'), unit_of_measurement: 'openings', state_class: 'measurement' },
        reg: diagnostic,
      },
      { entity_id: `sensor.${p}_paired_devices`, state: '4', attributes: { friendly_name: name('Paired Devices') }, reg: diagnostic },
      {
        entity_id: `sensor.${p}_wifi_signal`,
        state: '-58',
        attributes: { friendly_name: name('WiFi Signal'), unit_of_measurement: 'dBm', device_class: 'signal_strength', state_class: 'measurement' },
        reg: diagnostic,
      },
      {
        entity_id: `sensor.${p}_vehicle_distance_actual_filtered`,
        state: '86',
        attributes: { friendly_name: name('Vehicle distance actual filtered'), unit_of_measurement: 'cm', device_class: 'distance' },
      },
      {
        entity_id: `sensor.${p}_voltage`,
        state: '12.1',
        attributes: { friendly_name: name('Voltage'), unit_of_measurement: 'V', device_class: 'voltage', state_class: 'measurement' },
      },
      { entity_id: `sensor.${p}_firmware_version`, state: 'v32disco 2026.11.2', attributes: { friendly_name: name('Firmware Version') }, reg: diagnostic },
      {
        entity_id: `number.${p}_opening_duration`,
        state: String(TRAVEL_S),
        attributes: { friendly_name: name('Opening duration'), unit_of_measurement: 's', min: 0, max: 60, step: 0.1 },
        reg: config,
      },
      {
        entity_id: `number.${p}_closing_duration`,
        state: String(TRAVEL_S),
        attributes: { friendly_name: name('Closing duration'), unit_of_measurement: 's', min: 0, max: 60, step: 0.1 },
        reg: config,
      },
      { entity_id: `switch.${p}_learn`, state: 'off', attributes: { friendly_name: name('Learn') }, reg: config },
      { entity_id: `switch.${p}_led`, state: 'off', attributes: { friendly_name: name('LED') } },
      { entity_id: `switch.${p}_laser`, state: 'off', attributes: { friendly_name: name('LASER') } },
      { entity_id: `button.${p}_restart`, state: 'unknown', attributes: { friendly_name: name('Restart'), device_class: 'restart' }, reg: config },
      { entity_id: `button.${p}_safe_mode_boot`, state: 'unknown', attributes: { friendly_name: name('Safe mode boot') }, reg: diagnostic },
      { entity_id: `button.${p}_query_status`, state: 'unknown', attributes: { friendly_name: name('Query status') }, reg: diagnostic },
      { entity_id: `button.${p}_query_openings`, state: 'unknown', attributes: { friendly_name: name('Query openings') }, reg: diagnostic },
      { entity_id: `button.${p}_sync`, state: 'unknown', attributes: { friendly_name: name('Sync') }, reg: diagnostic },
      { entity_id: `button.${p}_toggle_door`, state: 'unknown', attributes: { friendly_name: name('Toggle door') } },
      {
        entity_id: camera,
        state: 'idle',
        // No stream: the card shows snapshots, refreshed as the picture changes.
        attributes: { friendly_name: 'Garage Camera', supported_features: 0, entity_picture: cameraFrame(0, false, true, 'GARAGE') },
        reg: { device_id: GARAGE_CAMERA_DEVICE, platform: 'generic', has_entity_name: false },
      },
    ],
    services: {
      cover: ['open_cover', 'close_cover', 'stop_cover', 'set_cover_position', 'toggle'],
      light: ['turn_on', 'turn_off', 'toggle'],
      lock: ['lock', 'unlock'],
      button: ['press'],
      switch: ['turn_on', 'turn_off', 'toggle'],
    },
    service(ctx, domain, service, data) {
      const id = String(data.entity_id ?? '');
      if (domain === 'cover' && id === cover) {
        const before = sim.target;
        const handled = coverService(ctx, cover, service, data, sim);
        // A door that starts moving turns on the opener's light and wakes the wall control's motion sensor.
        if (sim.target !== null && before === null) {
          if (ctx.get(light)?.state !== 'on') ctx.set(light, 'on', { color_mode: 'onoff' });
          sim.lightOffAt = ctx.time + TRAVEL_S + LIGHT_HOLD_S;
          ctx.set(motion, 'on');
          sim.motionOffAt = ctx.time + 8;
          ctx.set(motor, 'on');
          if (ctx.get(cover)?.state === 'opening') ctx.set(openings, String(Number(ctx.get(openings)?.state ?? 0) + 1));
        }
        frame(ctx);
        return handled;
      }
      if (domain === 'light' && id === light) {
        const on = service === 'turn_on' || (service === 'toggle' && ctx.get(light)?.state !== 'on');
        ctx.set(light, on ? 'on' : 'off', { color_mode: on ? 'onoff' : null });
        // Switched by hand, the light stays as it is.
        sim.lightOffAt = 0;
        frame(ctx);
        return true;
      }
      if (domain === 'lock' && id === lock) {
        ctx.set(lock, service === 'lock' ? 'locked' : 'unlocked');
        return true;
      }
      if (domain === 'switch') {
        const on = service === 'turn_on' || (service === 'toggle' && ctx.get(id)?.state !== 'on');
        ctx.set(id, on ? 'on' : 'off');
        return true;
      }
      if (domain === 'button' && service === 'press') {
        ctx.set(id, new Date().toISOString());
        if (id.endsWith('_toggle_door')) {
          const state = ctx.get(cover)?.state;
          return coverService(ctx, cover, state === 'opening' || state === 'closing' ? 'stop_cover' : 'toggle', {}, sim);
        }
        return true;
      }
      return false;
    },
    tick(ctx, dt) {
      const now = ctx.get(cover);
      if (now && sim.target !== null) {
        const position = Number(now.attributes.current_position ?? 0);
        const step = (100 / TRAVEL_S) * dt;
        const next = sim.target > position ? Math.min(sim.target, position + step) : Math.max(sim.target, position - step);
        const rounded = Math.round(next);
        if (rounded === sim.target) {
          ctx.set(cover, sim.target > 0 ? 'open' : 'closed', { current_position: sim.target });
          ctx.set(motor, 'off');
          // Opening for the car: it drives out or in a little later, as the vehicle sensor sees it.
          if (sim.target === 100) {
            sim.vehicleAt = ctx.time + 3;
            sim.vehicleEnd = sim.vehicleAt + 7;
          }
          sim.target = null;
        } else {
          ctx.set(cover, undefined, { current_position: rounded });
        }
      }
      if (sim.vehicleAt && ctx.time >= sim.vehicleAt) {
        sim.vehicleAt = 0;
        ctx.set(ctx.get(vehicle)?.state === 'on' ? leaving : arriving, 'on');
      }
      if (sim.vehicleEnd && ctx.time >= sim.vehicleEnd) {
        sim.vehicleEnd = 0;
        const wasLeaving = ctx.get(leaving)?.state === 'on';
        ctx.set(leaving, 'off');
        ctx.set(arriving, 'off');
        ctx.set(vehicle, wasLeaving ? 'off' : 'on');
      }
      if (sim.motionOffAt && ctx.time >= sim.motionOffAt) {
        sim.motionOffAt = 0;
        ctx.set(motion, 'off');
      }
      if (sim.lightOffAt && ctx.time >= sim.lightOffAt && sim.target === null) {
        sim.lightOffAt = 0;
        ctx.set(light, 'off', { color_mode: null });
      }
      frame(ctx);
    },
  };
}

/** A MyQ opener on the MyQ integration, with its linked camera. */
export function myqFixture(): DemoFixture {
  const p = 'detached_garage';
  const cover = MYQ_COVER;
  const camera = `camera.${p}_camera`;
  const cycles = `sensor.${p}_door_cycles`;
  const sim = { until: 0, to: '' as '' | 'open' | 'closed' };
  const key = (translation_key: string, extra: Partial<EntityRegistryDisplayEntry> = {}) => ({ translation_key, ...extra });
  const picture = (open: boolean) => cameraFrame(open ? 1 : 0, true, false, 'DETACHED GARAGE');
  return {
    platform: 'myq',
    device: demoDevice(MYQ_DEVICE, 'LiftMaster', 'Wi-Fi Garage Door Opener', 'Detached Garage', { area_id: 'detached_garage' }),
    extraDevices: [
      demoDevice(MYQ_CAMERA_DEVICE, 'LiftMaster', 'Smart Garage Camera', 'Detached Garage Camera', {
        area_id: 'detached_garage',
        via_device_id: MYQ_DEVICE,
      }),
    ],
    entities: [
      {
        entity_id: cover,
        state: 'closed',
        attributes: { friendly_name: 'Detached Garage', device_class: 'garage', supported_features: 3, door_state: 'closed' },
        reg: key('door'),
      },
      { entity_id: `switch.${p}_disable_remotes`, state: 'off', attributes: { friendly_name: 'Detached Garage Disable remotes' }, reg: key('lock_mode') },
      {
        entity_id: `binary_sensor.${p}_remotes_disabled`,
        state: 'off',
        attributes: { friendly_name: 'Detached Garage Remotes disabled' },
        reg: key('in_vacation_mode'),
      },
      {
        entity_id: `binary_sensor.${p}_fault`,
        state: 'off',
        attributes: { friendly_name: 'Detached Garage Fault', device_class: 'problem', faults: [] },
        reg: key('faults'),
      },
      {
        entity_id: `binary_sensor.${p}_safety_sensor_alignment`,
        state: 'off',
        attributes: { friendly_name: 'Detached Garage Safety sensor alignment', device_class: 'problem' },
        reg: key('safety_sensors'),
      },
      {
        entity_id: `binary_sensor.${p}_connectivity`,
        state: 'on',
        attributes: { friendly_name: 'Detached Garage Connectivity', device_class: 'connectivity' },
        reg: key('online', { entity_category: 'diagnostic' }),
      },
      {
        entity_id: `sensor.${p}_backup_battery`,
        state: 'charging',
        attributes: {
          friendly_name: 'Detached Garage Backup battery',
          device_class: 'enum',
          options: ['idle', 'charging', 'bad', 'disconnected', 'none', 'unknown'],
        },
        reg: key('battery_backup_state'),
      },
      {
        entity_id: cycles,
        state: '5873',
        attributes: { friendly_name: 'Detached Garage Door cycles', state_class: 'total_increasing' },
        reg: key('absolute_cycle_count', { entity_category: 'diagnostic' }),
      },
      {
        entity_id: `sensor.${p}_wi_fi_signal`,
        state: '-61',
        attributes: { friendly_name: 'Detached Garage Wi-Fi signal', unit_of_measurement: 'dBm', device_class: 'signal_strength' },
        reg: key('wifi_signal_strength', { entity_category: 'diagnostic' }),
      },
      {
        entity_id: camera,
        state: 'idle',
        attributes: { friendly_name: 'Detached Garage Camera', supported_features: 0, entity_picture: picture(false) },
        reg: { device_id: MYQ_CAMERA_DEVICE, translation_key: 'camera' },
      },
      {
        entity_id: `light.${p}_camera_light_1`,
        state: 'off',
        attributes: { friendly_name: 'Detached Garage Camera Camera light 1', supported_color_modes: ['onoff'] },
        reg: { device_id: MYQ_CAMERA_DEVICE, translation_key: 'camera_light' },
      },
    ],
    services: { cover: ['open_cover', 'close_cover'], switch: ['turn_on', 'turn_off'] },
    service(ctx, domain, service, data) {
      const id = String(data.entity_id ?? '');
      if (domain === 'cover' && id === cover && (service === 'open_cover' || service === 'close_cover')) {
        const open = service === 'open_cover';
        const state = ctx.get(cover)?.state;
        if ((open && (state === 'open' || state === 'opening')) || (!open && (state === 'closed' || state === 'closing'))) return true;
        // MyQ's cloud answers a few seconds later, and reports the door moving, then where it stopped.
        setTimeout(() => {
          ctx.set(cover, open ? 'opening' : 'closing', { door_state: open ? 'opening' : 'closing' });
          sim.to = open ? 'open' : 'closed';
          sim.until = ctx.time + TRAVEL_S;
          if (open) ctx.set(cycles, String(Number(ctx.get(cycles)?.state ?? 0) + 1));
        }, 1500);
        return true;
      }
      if (domain === 'switch') {
        ctx.set(id, service === 'turn_on' ? 'on' : 'off');
        if (id.endsWith('_disable_remotes')) ctx.set(`binary_sensor.${p}_remotes_disabled`, service === 'turn_on' ? 'on' : 'off');
        return true;
      }
      return false;
    },
    tick(ctx) {
      if (sim.to && ctx.time >= sim.until) {
        ctx.set(cover, sim.to, { door_state: sim.to });
        ctx.set(camera, undefined, { entity_picture: picture(sim.to === 'open') });
        sim.to = '';
      }
    },
  };
}
