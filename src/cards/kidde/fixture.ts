import { demoDevice, type DemoFixture } from '../../shared/demo';

/** HD135F trip point (user guide: "135ºF fixed temperature only"). */
const TRIP_F = 135;

/**
 * A Kidde HD135F in a garage, seen through Home Assistant the way most people
 * connect one (the alarm itself has no radio):
 *
 *  - A Kidde SM120X relay module on the red interconnect wire closes whenever
 *    any alarm on the interconnect sounds, tests included. Its normally-open
 *    contact goes to input 1 of a Zooz ZEN17 relay set to Input Type 5
 *    ("Heat alarm"). Z-Wave JS turns that into a Heat Alarm notification
 *    sensor, `binary_sensor.<device>_overheat_detected` (device class heat).
 *    It has no translation key, its name is the notification state label, and
 *    on a relay (generic class Binary Switch) Home Assistant files it as
 *    diagnostic. The ZEN17's two relays, node status and ping button come along.
 *  - A separate Zooz ZSE44 temperature/humidity sensor on the garage wall, in
 *    the same area: the "nearby" temperature the card reads against 135 °F.
 *
 * Behaviour, with time compressed for the demo: standby; somebody holds TEST
 * for 5 s every couple of minutes (every alarm on the interconnect sounds, so
 * the relay closes for ~7 s), often enough that the card's guided test, which
 * waits 2 minutes, sees one; and now and then the garage heats past 135 °F,
 * trips the alarm, and clears once the air cools below 135 °F again (the
 * HD135F resets itself, there is no latch).
 */
export function kiddeFixture(): DemoFixture {
  const dev = 'demo_kidde_zen17';
  const env = 'demo_garage_zse44';
  const b = 'garage_heat_alarm';
  const s = 'garage_sensor';
  const alarmId = `binary_sensor.${b}_overheat_detected`;
  const tempId = `sensor.${s}_air_temperature`;

  let t = 0;
  let phase: 'idle' | 'test' | 'rise' | 'fall' = 'idle';
  let until = 0;
  let nextTest = 30;
  let nextHeat = 130;
  /** The alarm state this simulation last asked for, so manual overrides stick until its next change. */
  let want = false;
  /** Air temperature kept unrounded (the entity shows one decimal), and the value last written to the entity. */
  let air = NaN;
  let shown = '';

  return {
    platform: 'zwave_js',
    device: demoDevice(dev, 'Zooz', 'ZEN17', 'Garage Heat Alarm', {
      model_id: 'ZEN17',
      sw_version: '1.30',
      hw_version: '2',
      area_id: 'garage',
    }),
    extraDevices: [
      demoDevice(env, 'Zooz', 'ZSE44', 'Garage Sensor', { model_id: 'ZSE44', sw_version: '1.20', area_id: 'garage' }),
    ],
    entities: [
      {
        entity_id: alarmId,
        state: 'off',
        attributes: { friendly_name: 'Garage Heat Alarm Overheat detected', device_class: 'heat' },
        reg: { entity_category: 'diagnostic' },
      },
      { entity_id: `switch.${b}`, state: 'off', attributes: { friendly_name: 'Garage Heat Alarm' } },
      { entity_id: `switch.${b}_2`, state: 'off', attributes: { friendly_name: 'Garage Heat Alarm (2)' } },
      {
        entity_id: `sensor.${b}_node_status`,
        state: 'alive',
        attributes: {
          friendly_name: 'Garage Heat Alarm Node status',
          device_class: 'enum',
          options: ['alive', 'asleep', 'awake', 'dead', 'unknown'],
        },
        reg: { translation_key: 'node_status', entity_category: 'diagnostic' },
      },
      {
        entity_id: `button.${b}_ping`,
        state: 'unknown',
        attributes: { friendly_name: 'Garage Heat Alarm Ping' },
        reg: { translation_key: 'ping', entity_category: 'diagnostic' },
      },
      // Zooz ZSE44 on the garage wall (a separate device in the same area).
      {
        entity_id: tempId,
        state: '68.9',
        attributes: {
          friendly_name: 'Garage Sensor Air temperature',
          device_class: 'temperature',
          unit_of_measurement: '°F',
          state_class: 'measurement',
        },
        reg: { device_id: env },
      },
      {
        entity_id: `sensor.${s}_humidity`,
        state: '47',
        attributes: { friendly_name: 'Garage Sensor Humidity', device_class: 'humidity', unit_of_measurement: '%', state_class: 'measurement' },
        reg: { device_id: env },
      },
      {
        entity_id: `sensor.${s}_battery_level`,
        state: '92',
        attributes: { friendly_name: 'Garage Sensor Battery level', device_class: 'battery', unit_of_measurement: '%', state_class: 'measurement' },
        reg: { device_id: env, entity_category: 'diagnostic' },
      },
    ],
    service(ctx, domain, service, data) {
      const id = String(data.entity_id ?? '');
      if (domain === 'switch') {
        const cur = ctx.get(id)?.state === 'on';
        ctx.set(id, service === 'turn_on' ? 'on' : service === 'turn_off' ? 'off' : cur ? 'off' : 'on');
      } else if (domain === 'button' && service === 'press') {
        // Button entities report the time of their last press.
        ctx.set(id, new Date().toISOString());
      }
      return true;
    },
    tick(ctx, dt) {
      t += dt;
      const state = ctx.get(tempId)?.state ?? '69';
      // Start from the entity, and follow it if something else (the demo page, a review tile) changed it.
      if (state !== shown || !Number.isFinite(air)) air = Number(state);
      if (!Number.isFinite(air)) return;
      const cur = air;
      const ambient = 69 + 1.5 * Math.sin(t / 140);
      const ease = (tau: number) => 1 - Math.exp(-dt / tau);
      let next = cur;
      switch (phase) {
        case 'idle':
          next = cur + (ambient - cur) * ease(60);
          if (t >= nextHeat) {
            phase = 'rise';
            until = t + 85;
          } else if (t >= nextTest) {
            // Someone holds TEST for 5 s: every unit on the interconnect sounds and the relay closes.
            phase = 'test';
            until = t + 7;
            want = true;
            ctx.set(alarmId, 'on');
          }
          break;
        case 'test':
          if (t >= until) {
            phase = 'idle';
            nextTest = t + 110;
            want = false;
            ctx.set(alarmId, 'off');
          }
          break;
        case 'rise':
          // Hot gas collects under the ceiling and the garage air climbs well past the trip point.
          next = cur + (158 - cur) * ease(26);
          if (t >= until) phase = 'fall';
          break;
        case 'fall':
          next = cur + (ambient - cur) * ease(38);
          if (next < ambient + 2) {
            phase = 'idle';
            nextHeat = t + 480;
            nextTest = Math.max(nextTest, t + 60);
          }
          break;
      }
      air = next;
      shown = next.toFixed(1);
      if (shown !== state) ctx.set(tempId, shown);
      if (phase === 'rise' || phase === 'fall') {
        // Fixed-temperature element: sounds above 135 °F, stops once the air falls back below it.
        const hot = next >= TRIP_F;
        if (hot !== want) {
          want = hot;
          ctx.set(alarmId, hot ? 'on' : 'off');
        }
      }
    },
  };
}

/**
 * The other common route: a Kidde HomeSafe hardwired smart alarm on the same
 * interconnect, through the tache/homeassistant-kidde custom integration
 * (domain `kidde`). Its entities have plain English names and no translation
 * keys. Kidde's guide says the smart alarm passes on only smoke and CO
 * signals from wired alarms, so an HD135F trip shows up as "Hardwire Smoke
 * Alarm". Its Test and Hush buttons act on the smart alarm; a test there
 * sounds every alarm on the interconnect, the HD135F included. The smart
 * alarm hangs in the hallway, so its own temperature is not the garage's.
 */
export function kiddeHomeSafeFixture(): DemoFixture {
  const dev = 'demo_kidde_homesafe';
  const b = 'hallway_alarm';
  return {
    platform: 'kidde',
    device: demoDevice(dev, 'Kidde', 'Smoke + Carbon Monoxide Detector (EssWFAC)', 'Hallway Alarm', {
      serial_number: 'P4010ACSCOWF-0042',
      hw_version: '3',
      area_id: 'hallway',
    }),
    entities: [
      { entity_id: `binary_sensor.${b}_smoke_alarm`, state: 'off', attributes: { friendly_name: 'Hallway Alarm Smoke Alarm', device_class: 'smoke' } },
      { entity_id: `binary_sensor.${b}_co_alarm`, state: 'off', attributes: { friendly_name: 'Hallway Alarm CO Alarm', device_class: 'carbon_monoxide' } },
      {
        entity_id: `binary_sensor.${b}_hardwire_smoke_alarm`,
        state: 'off',
        attributes: { friendly_name: 'Hallway Alarm Hardwire Smoke Alarm', device_class: 'smoke' },
      },
      { entity_id: `binary_sensor.${b}_smoke_hushed`, state: 'off', attributes: { friendly_name: 'Hallway Alarm Smoke Hushed' } },
      { entity_id: `binary_sensor.${b}_online`, state: 'on', attributes: { friendly_name: 'Hallway Alarm Online', device_class: 'connectivity' } },
      { entity_id: `binary_sensor.${b}_battery_state`, state: 'off', attributes: { friendly_name: 'Hallway Alarm Battery State', device_class: 'battery' } },
      {
        entity_id: `sensor.${b}_temperature`,
        state: '71',
        attributes: { friendly_name: 'Hallway Alarm Temperature', device_class: 'temperature', unit_of_measurement: '°F', state_class: 'measurement' },
      },
      {
        entity_id: `sensor.${b}_last_test_time`,
        state: new Date(Date.now() - 6 * 86_400_000).toISOString(),
        attributes: { friendly_name: 'Hallway Alarm Last Test Time', device_class: 'timestamp' },
      },
      {
        entity_id: `sensor.${b}_end_of_life_status`,
        state: 'Normal',
        attributes: { friendly_name: 'Hallway Alarm End of Life Status', device_class: 'enum', options: ['Normal', 'Warning', 'Critical'] },
      },
      { entity_id: `button.${b}_test`, state: 'unknown', attributes: { friendly_name: 'Hallway Alarm Test' } },
      { entity_id: `button.${b}_hush`, state: 'unknown', attributes: { friendly_name: 'Hallway Alarm Hush' } },
    ],
    service(ctx, domain, service, data) {
      const id = String(data.entity_id ?? '');
      if (domain === 'button' && service === 'press') {
        const now = new Date().toISOString();
        ctx.set(id, now);
        if (id.endsWith('_test')) ctx.set(`sensor.${b}_last_test_time`, now);
        if (id.endsWith('_hush')) ctx.set(`binary_sensor.${b}_smoke_hushed`, 'on');
      }
      return true;
    },
  };
}
