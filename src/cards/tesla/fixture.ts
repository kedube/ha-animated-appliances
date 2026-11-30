import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';

/**
 * A Tesla Universal Wall Connector as Home Assistant's core Tesla Wall
 * Connector integration (`tesla_wall_connector`, local polling every 30 s)
 * exposes it: one device named "Tesla Wall Connector" (manufacturer Tesla,
 * model "Wall Connector", the part number as the model id) with the
 * integration's entities, translation keys, device classes and categories.
 * The "Status code" sensor (the raw EVSE state) is disabled by default and
 * left out, as on a fresh install. Power is shown in kW and energy in kWh,
 * the integration's suggested units; temperatures in °F, as Home Assistant
 * converts them on a US-customary system.
 *
 * A North American install: 240 V split phase, a 60 A breaker, so the car can
 * draw up to 48 A (11.5 kW).
 */
export interface WallConnectorFixtureOptions {
  /** Run the charging sessions (on for the live demo). */
  simulate?: boolean;
  /** Part number reported as the model id. */
  partNumber?: string;
}

/** A Universal Wall Connector's part number, as one real unit reports it over its local API (the family is 1734412-…). */
export const UWC_PART = '1734412-52-F';

export const wcIds = (base = 'tesla_wall_connector') => ({
  status: `sensor.${base}_status`,
  connected: `binary_sensor.${base}_vehicle_connected`,
  contactor: `binary_sensor.${base}_contactor_closed`,
  power: `sensor.${base}_total_power`,
  session: `sensor.${base}_session_energy`,
  lifetime: `sensor.${base}_energy`,
  current: `sensor.${base}_vehicle_current`,
  gridV: `sensor.${base}_grid_voltage`,
  gridHz: `sensor.${base}_grid_frequency`,
  handleT: `sensor.${base}_handle_temperature`,
  pcbT: `sensor.${base}_pcb_temperature`,
  mcuT: `sensor.${base}_mcu_temperature`,
  ia: `sensor.${base}_phase_a_current`,
  ib: `sensor.${base}_phase_b_current`,
  ic: `sensor.${base}_phase_c_current`,
  va: `sensor.${base}_phase_a_voltage`,
  vb: `sensor.${base}_phase_b_voltage`,
  vc: `sensor.${base}_phase_c_voltage`,
  rssi: `sensor.${base}_wifi_rssi`,
});

const STATES = ['booting', 'not_connected', 'connected', 'ready', 'negotiating', 'error', 'charging_finished', 'waiting_car', 'charging_reduced', 'charging'];


export function wallConnectorFixture(opts: WallConnectorFixtureOptions = {}): DemoFixture {
  const ids = wcIds();
  const n = (s: string) => `Tesla Wall Connector ${s}`;
  const diag = { entity_category: 'diagnostic' as const };
  const meas = { state_class: 'measurement' };
  const sensor = (id: string, key: string, name: string, state: string, attrs: Record<string, unknown>, category = true): DemoEntity => ({
    entity_id: id,
    state,
    attributes: { friendly_name: n(name), ...attrs },
    reg: { translation_key: key, ...(category ? diag : {}) },
  });
  const temp = { device_class: 'temperature', unit_of_measurement: '°F', ...meas };
  const ampere = { device_class: 'current', unit_of_measurement: 'A', ...meas };
  const volts = { device_class: 'voltage', unit_of_measurement: 'V', ...meas };

  const entities: DemoEntity[] = [
    sensor(ids.status, 'status', 'Status', 'not_connected', { device_class: 'enum', options: STATES }, false),
    {
      entity_id: ids.connected,
      state: 'off',
      attributes: { friendly_name: n('Vehicle connected'), device_class: 'plug' },
      reg: { translation_key: 'vehicle_connected', ...diag },
    },
    {
      entity_id: ids.contactor,
      state: 'off',
      attributes: { friendly_name: n('Contactor closed'), device_class: 'battery_charging' },
      reg: { translation_key: 'contactor_closed', ...diag },
    },
    sensor(ids.power, 'total_power_w', 'Total power', '0.0', { device_class: 'power', unit_of_measurement: 'kW', ...meas }, false),
    sensor(ids.session, 'session_energy_wh', 'Session energy', '18.62', { device_class: 'energy', unit_of_measurement: 'kWh', state_class: 'total_increasing' }, false),
    sensor(ids.lifetime, 'energy_kwh', 'Lifetime energy', '6417.85', { device_class: 'energy', unit_of_measurement: 'kWh', state_class: 'total_increasing' }, false),
    sensor(ids.current, 'vehicle_current_a', 'Vehicle current', '0.0', ampere),
    sensor(ids.gridV, 'grid_v', 'Grid voltage', '242.1', volts),
    sensor(ids.gridHz, 'grid_hz', 'Grid frequency', '59.996', { device_class: 'frequency', unit_of_measurement: 'Hz', ...meas }),
    sensor(ids.handleT, 'handle_temp_c', 'Handle temperature', '64.9', temp),
    sensor(ids.pcbT, 'pcba_temp_c', 'PCB temperature', '78.3', temp),
    sensor(ids.mcuT, 'mcu_temp_c', 'MCU temperature', '86.5', temp),
    sensor(ids.ia, 'current_a_a', 'Phase A current', '0.0', ampere),
    sensor(ids.ib, 'current_b_a', 'Phase B current', '0.0', ampere),
    sensor(ids.ic, 'current_c_a', 'Phase C current', '0.0', ampere),
    sensor(ids.va, 'voltage_a_v', 'Phase A voltage', '121.2', volts),
    sensor(ids.vb, 'voltage_b_v', 'Phase B voltage', '120.9', volts),
    sensor(ids.vc, 'voltage_c_v', 'Phase C voltage', '0.0', volts),
    sensor(ids.rssi, 'wifi_rssi', 'Wi-Fi RSSI', '-58', { device_class: 'signal_strength', unit_of_measurement: 'dBm', ...meas }),
  ];

  // ---- simulation: the car comes home, charges, tapers, finishes and leaves; time compressed ----
  // Each phase lasts `dur` seconds; `amps` is what the car draws (it ramps there over a few seconds).
  type Phase = { dur: number; status: string; plugged: boolean; amps: number };
  const phases: Phase[] = [
    { dur: 26, status: 'not_connected', plugged: false, amps: 0 },
    { dur: 3, status: 'connected', plugged: true, amps: 0 },
    { dur: 3, status: 'negotiating', plugged: true, amps: 0 },
    { dur: 40, status: 'charging', plugged: true, amps: 48 },
    { dur: 14, status: 'charging_reduced', plugged: true, amps: 24 },
    { dur: 22, status: 'charging_finished', plugged: true, amps: 0 },
  ];
  let i = 0;
  let left = phases[0].dur;
  let amps = 0;
  let session = 18.62;
  let lifetime = 6417.85;
  let handle = 64.9;
  let pcb = 78.3;

  const apply = (ctx: DemoCtx, p: Phase) => {
    ctx.set(ids.status, p.status);
    ctx.set(ids.connected, p.plugged ? 'on' : 'off');
    // A new session starts when the car is plugged in.
    if (p.status === 'connected') {
      session = 0;
      ctx.set(ids.session, '0.00');
    }
  };

  return {
    platform: 'tesla_wall_connector',
    device: demoDevice('demo_tesla_wall_connector', 'Tesla', 'Wall Connector', 'Tesla Wall Connector', {
      model_id: opts.partNumber ?? UWC_PART,
      serial_number: 'PGT23000000001',
      sw_version: '26.34.0',
      area_id: 'garage',
    }),
    entities,
    tick(ctx, dt) {
      if (!opts.simulate) return;
      left -= dt;
      if (left <= 0) {
        i = (i + 1) % phases.length;
        left = phases[i].dur;
        apply(ctx, phases[i]);
      }
      const p = phases[i];
      // The car ramps its draw up or down at about 8 A/s.
      amps += Math.max(-8 * dt, Math.min(8 * dt, p.amps - amps));
      if (p.amps === 0 && amps < 0.4) amps = 0;
      const on = amps > 0.05;
      ctx.set(ids.contactor, on ? 'on' : 'off');
      const v = 241.6 + Math.sin(ctx.time / 7) * 0.6 - amps * 0.035;
      const kw = (v * amps) / 1000;
      ctx.set(ids.current, amps.toFixed(1));
      ctx.set(ids.ia, amps.toFixed(1));
      ctx.set(ids.ib, amps.toFixed(1));
      ctx.set(ids.gridV, v.toFixed(1));
      ctx.set(ids.va, (v / 2 + 0.2).toFixed(1));
      ctx.set(ids.vb, (v / 2 - 0.2).toFixed(1));
      ctx.set(ids.power, kw.toFixed(2));
      // 60x time: a minute of charging per second, so the session visibly adds up.
      const kwh = (kw * dt * 60) / 3600;
      session += kwh;
      lifetime += kwh;
      if (on) {
        ctx.set(ids.session, session.toFixed(2));
        ctx.set(ids.lifetime, lifetime.toFixed(2));
      }
      // The handle warms with the square of the current and cools toward the garage's 64 °F.
      const handleTarget = 64.9 + (amps / 48) ** 2 * 41;
      handle += (handleTarget - handle) * Math.min(1, dt / 18);
      const pcbTarget = 78.3 + (amps / 48) ** 2 * 30;
      pcb += (pcbTarget - pcb) * Math.min(1, dt / 25);
      ctx.set(ids.handleT, handle.toFixed(1));
      ctx.set(ids.pcbT, pcb.toFixed(1));
      ctx.set(ids.mcuT, (pcb + 8.2).toFixed(1));
    },
  };
}

