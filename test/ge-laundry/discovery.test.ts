// How the GE washer and dryer cards find their machines and every entity the GE Home (SmartHQ)
// integration gives them, as the demo fixtures mock it; and the demo dryer's remote start.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { HomeAssistant } from '../../src/ha-types';
import { DemoHass, type DemoCtx } from '../../src/shared/demo';
import { deviceCandidates, resolveRoles } from '../../src/shared/discovery';
import { LAUNDRY_ROLES, findLaundry } from '../../src/cards/ge-laundry/discovery';
import { DRYER_DEVICE, WASHER_DEVICE, dryerFixture, washerFixture } from '../../src/cards/ge-laundry/fixture';

function hass(): HomeAssistant {
  return new DemoHass().add(washerFixture()).add(dryerFixture()).snapshot();
}

test('each card finds its own machine', () => {
  const h = hass();
  assert.deepEqual(findLaundry(h, 'washer'), [WASHER_DEVICE]);
  assert.deepEqual(findLaundry(h, 'dryer'), [DRYER_DEVICE]);
});

test('the washer’s entities, each in its role', () => {
  const h = hass();
  const roles = resolveRoles(h, deviceCandidates(h, WASHER_DEVICE), LAUNDRY_ROLES);
  const id = (d: string, s: string) => `${d}.ms410276g_${s}`;
  assert.deepEqual(roles, {
    machine: id('sensor', 'laundry_machine_state'),
    cycle: id('sensor', 'laundry_cycle'),
    sub: id('sensor', 'laundry_sub_cycle'),
    remaining: id('sensor', 'laundry_time_remaining'),
    delay: id('sensor', 'laundry_delay_time_remaining'),
    end: id('binary_sensor', 'laundry_end_of_cycle'),
    door: id('binary_sensor', 'laundry_door'),
    remote: id('binary_sensor', 'laundry_remote_status'),
    start: id('button', 'start_cycle'),
    sabbath: id('switch', 'sabbath_mode'),
    clock: id('sensor', 'clock_time'),
    energy: id('sensor', 'resource_cumulative_energy'),
    power: id('sensor', 'resource_dsm_power_usage_instantaneous_power_w'),
    hot_water: id('sensor', 'resource_cumulative_hot_water_liters'),
    cold_water: id('sensor', 'resource_cumulative_cold_water_liters'),
    lock: id('binary_sensor', 'laundry_washer_door_lock'),
    soil: id('sensor', 'laundry_washer_soil_level'),
    wash_temp: id('sensor', 'laundry_washer_washtemp_level'),
    spin: id('sensor', 'laundry_washer_spintime_level'),
    rinse: id('sensor', 'laundry_washer_rinse_option'),
    timesaver: id('binary_sensor', 'laundry_washer_timesaver'),
    powersteam: id('binary_sensor', 'laundry_washer_powersteam'),
    prewash: id('binary_sensor', 'laundry_washer_prewash'),
    tumblecare: id('binary_sensor', 'laundry_washer_tumblecare'),
    loads_left: id('sensor', 'laundry_washer_smart_dispense_loads_left'),
    dispense_tank: id('sensor', 'laundry_washer_smart_dispense_tank_status'),
  });
});

test('the dryer’s entities, each in its role', () => {
  const h = hass();
  const roles = resolveRoles(h, deviceCandidates(h, DRYER_DEVICE), LAUNDRY_ROLES);
  const id = (d: string, s: string) => `${d}.ms410281g_${s}`;
  assert.equal(roles.machine, id('sensor', 'laundry_machine_state'));
  assert.equal(roles.start, id('button', 'start_cycle'));
  assert.equal(roles.vent, id('binary_sensor', 'laundry_dryer_blocked_vent_fault'));
  assert.equal(roles.dryness_new, id('sensor', 'laundry_dryer_drynessnew_level'));
  assert.equal(roles.dry_temp_new, id('sensor', 'laundry_dryer_temperaturenew_option'));
  assert.equal(roles.tumble, id('sensor', 'laundry_dryer_tumble_status'));
  assert.equal(roles.wrinkle, id('sensor', 'laundry_dryer_extended_tumble_option_selection'));
  assert.equal(roles.washerlink, id('binary_sensor', 'laundry_dryer_washerlink_status'));
  assert.equal(roles.level_disabled, id('binary_sensor', 'laundry_dryer_level_sensor_disabled'));
  assert.equal(roles.ecodry, id('sensor', 'laundry_dryer_ecodry_option_selection'));
  assert.equal(roles.gas, id('sensor', 'resource_cumulative_gas_cubic_feet'));
  // no older dryness or temperature entities, and nothing of the washer's
  for (const r of ['dryness', 'dry_temp', 'lock', 'loads_left', 'soil', 'sheets'] as const) assert.equal(roles[r], undefined, r);
});

test('a combination washer-dryer is neither; a machine with only the common entities goes by its name', () => {
  const base = hass();
  const entities = { ...base.entities };
  const devices = { ...base.devices };
  const add = (device: string, ids: string[]) => {
    for (const e of ids) entities[e] = { entity_id: e, device_id: device, platform: 'ge_home' };
  };
  devices.combo = { ...devices[WASHER_DEVICE], id: 'combo', name: 'GE Washer Dryer ZZ1', model: 'PFQ97HSPVDS' };
  add('combo', ['sensor.zz1_laundry_machine_state', 'sensor.zz1_laundry_washer_soil_level', 'sensor.zz1_laundry_dryer_drynessnew_level']);
  devices.plain = { ...devices[DRYER_DEVICE], id: 'plain', name: 'GE Dryer ZZ2', model: 'GFD55ESSNWW' };
  add('plain', ['sensor.zz2_laundry_machine_state', 'sensor.zz2_laundry_cycle']);
  const h = { ...base, entities, devices };
  assert.deepEqual(findLaundry(h, 'washer'), [WASHER_DEVICE]);
  // GE's GFD65 first
  assert.deepEqual(findLaundry(h, 'dryer'), [DRYER_DEVICE, 'plain']);
});

test('the demo dryer’s remote start: AP, then Start runs it', () => {
  const fx = dryerFixture();
  const demo = new DemoHass().add(fx);
  const ctx = (time: number): DemoCtx => ({
    get: (e) => demo.states[e],
    set: (e, s, a) => demo.set(e, s, a),
    backdate: (e, ms) => demo.backdate(e, ms),
    time,
  });
  const st = (s: string) => demo.states[`${s.split('.')[0]}.ms410281g_${s.split('.')[1]}`]?.state;
  // in its day, the remote start's beat: 155–175 s
  fx.tick!(ctx(160), 1);
  assert.equal(st('sensor.laundry_machine_state'), 'Delay Run');
  assert.equal(st('binary_sensor.laundry_remote_status'), 'on');
  assert.notEqual(st('button.start_cycle'), 'unavailable');
  fx.service!(ctx(161), 'button', 'press', { entity_id: 'button.ms410281g_start_cycle' });
  assert.equal(st('sensor.laundry_machine_state'), 'Run');
  assert.equal(st('sensor.laundry_sub_cycle'), 'Drying');
  assert.equal(st('binary_sensor.laundry_remote_status'), 'off');
  assert.equal(st('button.start_cycle'), 'unavailable');
  // a press with remote start off fails, as the integration's button isn't there then
  assert.throws(() => fx.service!(ctx(162), 'button', 'press', { entity_id: 'button.ms410281g_start_cycle' }));
});
