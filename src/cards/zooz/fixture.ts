import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';

/**
 * Simulated Zooz Titan ZAC36 (LR, firmware 2.10) as Home Assistant's core
 * Z-Wave JS integration exposes it. Entity names follow zwave_js: the valve is
 * the node's Binary Switch, notification states become binary sensors named
 * after the state label ("On / Open", "Water leak detected", "Valve jammed"…),
 * and configuration parameters become select/number entities in the config
 * category (HA disables those by default; here the user has enabled three of
 * them). The device was renamed "Main Water Valve" and its entity ids updated.
 *
 * Behaviour: a command or a leak takes about 6 s to move the valve (measured
 * from Zooz's install video) and the device reports the new position when it
 * gets there. A wet probe closes the valve on its own when setting 51 is on
 * (the default) and blocks every other command until the alarm is reset; the
 * valve does not reopen by itself. Setting 17 flips what the switch reports.
 */
export interface ZoozFixtureOptions {
  /** Run the scripted leak events (on by default for the live demo). */
  leaks?: boolean;
  /** Fit the optional ZAC92 backup battery. */
  battery?: boolean;
}

export const ZOOZ_TRAVEL_S = 6;

export function zoozFixture(opts: ZoozFixtureOptions = {}): DemoFixture {
  const dev = 'demo_zooz_zac36';
  const b = 'main_water_valve';
  const id = {
    sw: `switch.${b}`,
    open: `binary_sensor.${b}_on_open`,
    leak: `binary_sensor.${b}_water_leak_detected`,
    temp: `sensor.${b}_air_temperature`,
    over: `binary_sensor.${b}_overheat_detected`,
    under: `binary_sensor.${b}_underheat_detected`,
    jam: `binary_sensor.${b}_valve_jammed`,
    mains: `binary_sensor.${b}_ac_mains_re_connected`,
    mainsLost: `binary_sensor.${b}_ac_mains_disconnected`,
    batLow: `binary_sensor.${b}_back_up_battery_is_low`,
    batGone: `binary_sensor.${b}_back_up_battery_disconnected`,
    bat: `sensor.${b}_battery_level`,
    invert: `select.${b}_invert_water_valve_report`,
    autoClose: `select.${b}_allow_valve_control_water_leak_detected`,
    led: `number.${b}_led_brightness_level`,
  };
  const battery = !!opts.battery;
  const name = (n: string) => `Main Water Valve ${n}`;
  const diag = { entity_category: 'diagnostic' as const };
  const cfg = { entity_category: 'config' as const };
  const enableDisable = ['Disable', 'Enable'];

  const entities: DemoEntity[] = [
    { entity_id: id.sw, state: 'on', attributes: { friendly_name: 'Main Water Valve' } },
    { entity_id: id.open, state: 'on', attributes: { friendly_name: name('On / Open') } },
    { entity_id: id.leak, state: 'off', attributes: { friendly_name: name('Water leak detected'), device_class: 'moisture' } },
    {
      entity_id: id.temp,
      state: '61.4',
      attributes: { friendly_name: name('Air temperature'), device_class: 'temperature', state_class: 'measurement', unit_of_measurement: '°F' },
    },
    { entity_id: id.over, state: 'off', attributes: { friendly_name: name('Overheat detected'), device_class: 'heat' }, reg: diag },
    { entity_id: id.under, state: 'off', attributes: { friendly_name: name('Underheat detected'), device_class: 'heat' }, reg: diag },
    { entity_id: id.jam, state: 'off', attributes: { friendly_name: name('Valve jammed'), device_class: 'problem' }, reg: diag },
    { entity_id: id.mains, state: 'on', attributes: { friendly_name: name('AC mains re-connected'), device_class: 'plug' }, reg: diag },
    { entity_id: id.mainsLost, state: 'off', attributes: { friendly_name: name('AC mains disconnected') }, reg: diag },
    { entity_id: `binary_sensor.${b}_power_has_been_applied`, state: 'off', attributes: { friendly_name: name('Power has been applied') }, reg: diag },
    { entity_id: id.batLow, state: 'off', attributes: { friendly_name: name('Back-up battery is low') }, reg: diag },
    { entity_id: id.batGone, state: battery ? 'off' : 'on', attributes: { friendly_name: name('Back-up battery disconnected') }, reg: diag },
    {
      entity_id: id.bat,
      state: battery ? '100' : '0',
      attributes: { friendly_name: name('Battery level'), device_class: 'battery', state_class: 'measurement', unit_of_measurement: '%' },
      reg: diag,
    },
    { entity_id: `binary_sensor.${b}_low_battery_level`, state: 'off', attributes: { friendly_name: name('Low battery level'), device_class: 'battery' }, reg: diag },
    { entity_id: `button.${b}_identify`, state: 'unknown', attributes: { friendly_name: name('Identify') }, reg: cfg },
    { entity_id: `button.${b}_ping`, state: 'unknown', attributes: { friendly_name: name('Ping') }, reg: { ...cfg, translation_key: 'ping' } },
    {
      entity_id: `sensor.${b}_node_status`,
      state: 'alive',
      attributes: { friendly_name: name('Node status'), device_class: 'enum', options: ['alive', 'dead', 'unknown', 'asleep', 'awake'] },
      reg: { ...diag, translation_key: 'node_status' },
    },
    {
      entity_id: `update.${b}_firmware`,
      state: 'off',
      attributes: { friendly_name: name('Firmware'), installed_version: '2.10.0', latest_version: '2.10.0' },
      reg: cfg,
    },
    // Configuration parameters (disabled by default in HA; enabled here).
    { entity_id: id.invert, state: 'Disable', attributes: { friendly_name: name('Invert Water Valve Report'), options: enableDisable }, reg: cfg },
    {
      entity_id: id.autoClose,
      state: 'Enable',
      attributes: { friendly_name: name('Allow Valve Control - Water Leak Detected'), options: enableDisable },
      reg: cfg,
    },
    {
      entity_id: id.led,
      state: '80',
      attributes: { friendly_name: name('LED Brightness Level'), min: 0, max: 99, step: 1, mode: 'slider', unit_of_measurement: '%' },
      reg: cfg,
    },
  ];

  // ---- simulation state ---------------------------------------------------
  let t = 0;
  /** Valve travel in progress: where it is going and when it gets there. */
  let travel: { open: boolean; at: number } | undefined;
  let nextLeak = opts.leaks === false ? Infinity : 24;
  let leakClear = Infinity;
  let reopen = Infinity;

  const st = (ctx: DemoCtx, e: string) => ctx.get(e)?.state;
  const inverted = (ctx: DemoCtx) => st(ctx, id.invert) === 'Enable';
  const isOpen = (ctx: DemoCtx) => st(ctx, id.open) === 'on';
  /** Report a finished move the way the device does: the Binary Switch (polarity per setting 17) and the Water Valve notification. */
  const report = (ctx: DemoCtx, open: boolean) => {
    ctx.set(id.sw, open !== inverted(ctx) ? 'on' : 'off');
    ctx.set(id.open, open ? 'on' : 'off');
  };
  const alarmLatched = (ctx: DemoCtx) => st(ctx, id.leak) === 'on' && st(ctx, id.autoClose) !== 'Disable';
  const move = (ctx: DemoCtx, open: boolean) => {
    if (travel?.open === open) return;
    if (!travel && isOpen(ctx) === open) {
      report(ctx, open); // already there: the device just re-reports
      return;
    }
    // A reversal mid-travel takes as long as the distance already covered.
    const left = travel ? ZOOZ_TRAVEL_S - Math.max(0, travel.at - t) : ZOOZ_TRAVEL_S;
    travel = { open, at: t + Math.max(0.5, left) };
  };

  return {
    platform: 'zwave_js',
    device: demoDevice(dev, 'Zooz', 'ZAC36', 'Titan Water Valve Actuator', {
      name_by_user: 'Main Water Valve',
      sw_version: '2.10.0',
    }),
    entities,
    service(ctx, domain, service, data) {
      const eid = data.entity_id as string;
      if (eid === id.sw && domain === 'switch') {
        // The leak alarm blocks every operation until it is reset at the valve.
        if (alarmLatched(ctx)) return true;
        const on = service === 'turn_on' ? true : service === 'turn_off' ? false : st(ctx, id.sw) !== 'on';
        move(ctx, on !== inverted(ctx));
        return true;
      }
      if (domain === 'select' && service === 'select_option') {
        const option = String(data.option);
        ctx.set(eid, option);
        // Setting 17 changes what the switch reports from now on.
        if (eid === id.invert) report(ctx, isOpen(ctx));
        return true;
      }
      if (domain === 'number' && service === 'set_value') {
        ctx.set(eid, String(Math.round(Number(data.value))));
        return true;
      }
      if (domain === 'button' && service === 'press') {
        ctx.set(eid, new Date().toISOString());
        return true;
      }
      return false;
    },
    tick(ctx, dt) {
      t += dt;
      // Air temperature at the valve drifts slowly (reported in 0.1 °F steps).
      const temp = 61.4 + 1.6 * Math.sin((t / 420) * Math.PI * 2) + 0.35 * Math.sin(t / 37);
      const cur = Number(st(ctx, id.temp));
      if (!Number.isFinite(cur) || Math.abs(cur - temp) >= 0.1) ctx.set(id.temp, temp.toFixed(1));

      if (travel && t >= travel.at) {
        report(ctx, travel.open);
        travel = undefined;
      }

      // Scripted leak: the probe gets wet, the Titan closes the valve on its own,
      // the floor is mopped dry about half a minute later, and the owner reopens it.
      if (t >= nextLeak) {
        nextLeak = Infinity;
        ctx.set(id.leak, 'on');
        if (st(ctx, id.autoClose) !== 'Disable') move(ctx, false);
        leakClear = t + 34;
      }
      if (t >= leakClear) {
        leakClear = Infinity;
        ctx.set(id.leak, 'off');
        reopen = t + 14;
      }
      if (t >= reopen) {
        reopen = Infinity;
        if (!isOpen(ctx) || travel?.open === false) move(ctx, true);
        nextLeak = t + 150;
      }
    },
  };
}
