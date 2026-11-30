import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';

/**
 * A Nest Protect (2nd gen) through the Nest Protect custom integration
 * (iMicknl/ha-nest-protect, domain `nest_protect`), with its real entities:
 * translation keys, device classes, entity categories and the device the
 * integration creates ("Nest Protect (<room>)", manufacturer Google, model
 * Topaz-2.x, hardware version Wired or Battery). Entities Home Assistant
 * disables by default (the component self-tests, battery voltage, the last
 * manual test) are left out, as they would be on a fresh install.
 *
 * The smoke and CO "status" binary sensors are on for any non-zero status
 * (testing, warning or emergency); the "alarm state" enum sensors tell them
 * apart: ok, testing, warning (Heads-Up) or emergency.
 */
export interface NestFixtureOptions {
  /** Wired (120 V with AA backup) or battery-only. */
  wired?: boolean;
  /** Room label: the device is "Nest Protect (<room>)". */
  room?: string;
  /** Run the event loop (Heads-Up, alarms, a manual test). */
  simulate?: boolean;
}

export const nestIds = (room = 'Hallway') => {
  const b = `nest_protect_${room.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
  return {
    smoke: `binary_sensor.${b}_smoke_status`,
    co: `binary_sensor.${b}_co_status`,
    heat: `binary_sensor.${b}_heat_status`,
    hushed: `binary_sensor.${b}_alarm_hushed`,
    batteryHealth: `binary_sensor.${b}_battery_health`,
    online: `binary_sensor.${b}_online`,
    occupancy: `binary_sensor.${b}_occupancy`,
    linePower: `binary_sensor.${b}_line_power`,
    battery: `sensor.${b}_battery_level`,
    replaceBy: `sensor.${b}_replace_by`,
    smokeState: `sensor.${b}_smoke_alarm_state`,
    coState: `sensor.${b}_co_alarm_state`,
    coPeak: `sensor.${b}_co_previous_peak`,
    pathlight: `switch.${b}_pathlight`,
    pathlightAlways: `switch.${b}_pathlight_always_on`,
    nightlyPromise: `switch.${b}_nightly_promise`,
    headsUp: `switch.${b}_heads_up`,
    steamCheck: `switch.${b}_steam_check`,
    brightness: `select.${b}_night_light_brightness`,
  };
};

const STATES = ['ok', 'testing', 'warning', 'emergency'];

export function nestProtectFixture(opts: NestFixtureOptions = {}): DemoFixture {
  const wired = opts.wired ?? true;
  const room = opts.room ?? 'Hallway';
  const ids = nestIds(room);
  const dev = `demo_nest_protect_${room.toLowerCase()}`;
  const name = `Nest Protect (${room})`;
  const n = (s: string) => `${name} ${s}`;
  // Ten years from the date it was made: this one was made in March 2021.
  const replaceBy = '2031-03-14';

  const entities: DemoEntity[] = [
    { entity_id: ids.co, state: 'off', attributes: { friendly_name: n('CO status'), device_class: 'carbon_monoxide' }, reg: { translation_key: 'co_status' } },
    { entity_id: ids.smoke, state: 'off', attributes: { friendly_name: n('Smoke status'), device_class: 'smoke' }, reg: { translation_key: 'smoke_status' } },
    { entity_id: ids.heat, state: 'off', attributes: { friendly_name: n('Heat status'), device_class: 'heat' }, reg: { translation_key: 'heat_status' } },
    { entity_id: ids.hushed, state: 'off', attributes: { friendly_name: n('Alarm hushed'), icon: 'mdi:bell-sleep' }, reg: { translation_key: 'hushed_state' } },
    {
      entity_id: ids.batteryHealth,
      state: 'off',
      attributes: { friendly_name: n('Battery health'), device_class: 'battery' },
      reg: { translation_key: 'battery_health_state', entity_category: 'diagnostic' },
    },
    {
      entity_id: ids.online,
      state: 'on',
      attributes: { friendly_name: n('Online'), device_class: 'connectivity' },
      reg: { translation_key: 'is_online', entity_category: 'diagnostic' },
    },
    {
      entity_id: ids.battery,
      state: wired ? '100' : '87',
      attributes: { friendly_name: n('Battery level'), device_class: 'battery', unit_of_measurement: '%', state_class: 'measurement' },
      reg: { translation_key: 'battery_level', entity_category: 'diagnostic' },
    },
    {
      entity_id: ids.replaceBy,
      state: replaceBy,
      attributes: { friendly_name: n('Replace by'), device_class: 'date' },
      reg: { translation_key: 'replace_by_date_utc_secs', entity_category: 'diagnostic' },
    },
    {
      entity_id: ids.smokeState,
      state: 'ok',
      attributes: { friendly_name: n('Smoke alarm state'), device_class: 'enum', options: STATES, icon: 'mdi:smoke' },
      reg: { translation_key: 'smoke_status_sensor' },
    },
    {
      entity_id: ids.coState,
      state: 'ok',
      attributes: { friendly_name: n('CO alarm state'), device_class: 'enum', options: STATES, icon: 'mdi:molecule-co' },
      reg: { translation_key: 'co_status_sensor' },
    },
    {
      entity_id: ids.coPeak,
      state: '0',
      attributes: { friendly_name: n('CO previous peak'), device_class: 'carbon_monoxide', unit_of_measurement: 'ppm' },
      reg: { translation_key: 'co_previous_peak', entity_category: 'diagnostic' },
    },
    {
      entity_id: ids.pathlight,
      state: 'on',
      attributes: { friendly_name: n('Pathlight'), icon: 'mdi:weather-night' },
      reg: { translation_key: 'night_light_enable', entity_category: 'config' },
    },
    {
      entity_id: ids.pathlightAlways,
      state: 'off',
      attributes: { friendly_name: n('Pathlight always on'), icon: 'mdi:lightbulb-night' },
      reg: { translation_key: 'night_light_continuous', entity_category: 'config' },
    },
    {
      entity_id: ids.nightlyPromise,
      state: 'on',
      attributes: { friendly_name: n('Nightly promise'), icon: 'mdi:led-off' },
      reg: { translation_key: 'ntp_green_led_enable', entity_category: 'config' },
    },
    {
      entity_id: ids.headsUp,
      state: 'on',
      attributes: { friendly_name: n('Heads-Up'), icon: 'mdi:exclamation-thick' },
      reg: { translation_key: 'heads_up_enable', entity_category: 'config' },
    },
    {
      entity_id: ids.steamCheck,
      state: 'on',
      attributes: { friendly_name: n('Steam check'), icon: 'mdi:pot-steam' },
      reg: { translation_key: 'steam_detection_enable', entity_category: 'config' },
    },
    {
      entity_id: ids.brightness,
      state: 'medium',
      attributes: { friendly_name: n('Night light brightness'), options: ['low', 'medium', 'high'], icon: 'mdi:lightbulb-on' },
      reg: { translation_key: 'night_light_brightness', entity_category: 'config' },
    },
  ];
  if (wired) {
    // Wired Protects only: motion (the integration's "Occupancy", from the Protect's auto-away) and line power.
    entities.push(
      { entity_id: ids.occupancy, state: 'off', attributes: { friendly_name: n('Occupancy'), device_class: 'occupancy' }, reg: { translation_key: 'auto_away' } },
      {
        entity_id: ids.linePower,
        state: 'on',
        attributes: { friendly_name: n('Line power'), device_class: 'power' },
        reg: { translation_key: 'line_power_present', entity_category: 'diagnostic' },
      },
    );
  }

  // ---- simulation: a Heads-Up from a little smoke, a smoke alarm, a CO alarm and a manual test, time compressed ----
  type Phase = { at: number; smoke?: string; co?: string; hushed?: boolean; peak?: string };
  const scripts: Record<string, Phase[]> = {
    // Burnt toast: smoke rises to a Heads-Up, someone hushes it, it clears.
    headsUp: [{ at: 0, smoke: 'warning' }, { at: 9, hushed: true }, { at: 22, smoke: 'ok', hushed: false }],
    // A real fire: Heads-Up first, then the alarm; it clears once the smoke is gone.
    smoke: [{ at: 0, smoke: 'warning' }, { at: 8, smoke: 'emergency' }, { at: 40, smoke: 'ok' }],
    // Carbon monoxide from a boiler: the alarm sounds, the peak is kept.
    co: [{ at: 0, co: 'warning' }, { at: 10, co: 'emergency', peak: '128' }, { at: 42, co: 'ok' }],
    // Someone presses and holds the button: the Protect tests itself and every Protect in the home sounds.
    test: [{ at: 0, smoke: 'testing', co: 'testing' }, { at: 9, smoke: 'ok', co: 'ok' }],
  };
  const order = ['test', 'headsUp', 'smoke', 'test', 'co'];
  let t = 0;
  let next = 35;
  let k = 0;
  let run: { name: string; start: number; step: number } | undefined;

  const apply = (ctx: DemoCtx, p: Phase) => {
    if (p.smoke) {
      ctx.set(ids.smokeState, p.smoke);
      ctx.set(ids.smoke, p.smoke === 'ok' ? 'off' : 'on');
    }
    if (p.co) {
      ctx.set(ids.coState, p.co);
      ctx.set(ids.co, p.co === 'ok' ? 'off' : 'on');
    }
    if (p.hushed !== undefined) ctx.set(ids.hushed, p.hushed ? 'on' : 'off');
    if (p.peak) ctx.set(ids.coPeak, p.peak);
  };

  return {
    platform: 'nest_protect',
    device: demoDevice(dev, 'Google', 'Topaz-2.7', name, {
      hw_version: wired ? 'Wired' : 'Battery',
      sw_version: '3.6rc8',
      area_id: room.toLowerCase(),
    }),
    entities,
    service(ctx, domain, service, data) {
      const id = String(data.entity_id ?? '');
      if (domain === 'switch') {
        const on = service === 'turn_on' ? true : service === 'turn_off' ? false : ctx.get(id)?.state !== 'on';
        ctx.set(id, on ? 'on' : 'off');
        // Always-on is a mode of the Pathlight: turning it on turns the Pathlight on too (as the integration does).
        if (id === ids.pathlightAlways && on) ctx.set(ids.pathlight, 'on');
        return true;
      }
      if (domain === 'select' && service === 'select_option') {
        ctx.set(id, String(data.option ?? ''));
        return true;
      }
      return false;
    },
    tick(ctx, dt) {
      if (!opts.simulate) return;
      t += dt;
      if (!run && t >= next) {
        run = { name: order[k % order.length], start: t, step: 0 };
        k++;
      }
      if (run) {
        const phases = scripts[run.name];
        while (run && run.step < phases.length && t - run.start >= phases[run.step].at) {
          apply(ctx, phases[run.step]);
          run.step++;
        }
        if (run.step >= phases.length) {
          run = undefined;
          next = t + 70;
        }
      }
    },
  };
}

/**
 * The same Protect through a Starling Home Hub and Home Assistant's HomeKit
 * Device integration: the hub bridges each Protect as a HomeKit smoke sensor
 * and CO sensor with a low-battery flag (and, on wired Protects, occupancy).
 * Heads-Up warnings and button tests don't come through this way.
 */
export function nestHomeKitFixture(): DemoFixture {
  const dev = 'demo_nest_protect_homekit';
  const b = 'bedroom_nest_protect';
  return {
    platform: 'homekit_controller',
    device: demoDevice(dev, 'Google', 'Nest Protect', 'Bedroom Nest Protect', { sw_version: '3.6rc8', area_id: 'bedroom' }),
    entities: [
      { entity_id: `binary_sensor.${b}_smoke`, state: 'off', attributes: { friendly_name: 'Bedroom Nest Protect Smoke', device_class: 'smoke' } },
      {
        entity_id: `binary_sensor.${b}_carbon_monoxide`,
        state: 'off',
        attributes: { friendly_name: 'Bedroom Nest Protect Carbon Monoxide', device_class: 'carbon_monoxide' },
      },
      {
        entity_id: `binary_sensor.${b}_battery_low`,
        state: 'off',
        attributes: { friendly_name: 'Bedroom Nest Protect Battery low', device_class: 'battery' },
        reg: { entity_category: 'diagnostic' },
      },
      {
        entity_id: `sensor.${b}_battery`,
        state: '81',
        attributes: { friendly_name: 'Bedroom Nest Protect Battery', device_class: 'battery', unit_of_measurement: '%', state_class: 'measurement' },
        reg: { entity_category: 'diagnostic' },
      },
    ],
  };
}

/**
 * A Nest Protect through the Starling Home Hub's own integration
 * (ThomasLomas/ha-starlinghomehub, domain `starling_home_hub`), with the
 * entities it makes for a smoke and CO detector: plain names, no translation
 * keys. Starling names the device "Room(label)": the room Nest knows it by,
 * then the label you gave it. It reports smoke and CO as on or off (no
 * Heads-Up), the CO level now in ppm, a silenced alarm, the battery's status,
 * whether the Protect is online and, on wired Protects, occupancy.
 */
export interface StarlingFixtureOptions {
  /** Nest's room for it (spoken by the Protect). */
  room?: string;
  /** Your label for it. */
  label?: string;
  wired?: boolean;
}

export const starlingIds = (room = 'Hallway', label = 'Front Hallway') => {
  const b = `${room}_${label}`.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  return {
    smoke: `binary_sensor.${b}_smoke_detected`,
    co: `binary_sensor.${b}_carbon_monoxide_detected`,
    silenced: `binary_sensor.${b}_alarm_silenced`,
    coLevel: `sensor.${b}_carbon_monoxide_concentration`,
    battery: `binary_sensor.${b}_battery_status`,
    online: `binary_sensor.${b}_is_online`,
    occupancy: `binary_sensor.${b}_occupancy_detected`,
  };
};

export function nestStarlingFixture(opts: StarlingFixtureOptions = {}): DemoFixture {
  const room = opts.room ?? 'Hallway';
  const label = opts.label ?? 'Front Hallway';
  const ids = starlingIds(room, label);
  const name = `${room}(${label})`;
  const n = (s: string) => `${name} ${s}`;
  const diag = { entity_category: 'diagnostic' as const };
  const entities: DemoEntity[] = [
    { entity_id: ids.smoke, state: 'off', attributes: { friendly_name: n('Smoke Detected'), device_class: 'smoke' } },
    { entity_id: ids.co, state: 'off', attributes: { friendly_name: n('Carbon Monoxide Detected'), device_class: 'carbon_monoxide' } },
    { entity_id: ids.silenced, state: 'off', attributes: { friendly_name: n('Alarm Silenced'), device_class: 'safety' } },
    {
      entity_id: ids.coLevel,
      state: '0',
      attributes: { friendly_name: n('Carbon Monoxide Concentration'), device_class: 'carbon_monoxide', unit_of_measurement: 'ppm', state_class: 'measurement' },
    },
    { entity_id: ids.battery, state: 'off', attributes: { friendly_name: n('Battery Status'), device_class: 'battery' }, reg: diag },
    { entity_id: ids.online, state: 'on', attributes: { friendly_name: n('Is Online'), device_class: 'connectivity' }, reg: diag },
  ];
  if (opts.wired ?? true) {
    entities.push({ entity_id: ids.occupancy, state: 'off', attributes: { friendly_name: n('Occupancy Detected'), device_class: 'occupancy' } });
  }
  return {
    platform: 'starling_home_hub',
    device: demoDevice(`demo_starling_${room}_${label}`.toLowerCase().replace(/[^a-z0-9]+/g, '_'), 'Google', 'Nest Protect', name, {
      serial_number: '06AA01AC000000AB',
      area_id: label.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
    }),
    entities,
  };
}
