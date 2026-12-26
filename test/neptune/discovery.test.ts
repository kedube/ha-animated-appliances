// Finding a Neptune meter's sensors as rtlamr2mqtt, amr2mqtt, rtl_433 and hand-written YAML publish them,
// among other meters a software radio hears and other things that measure water.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { HomeAssistant } from '../../src/ha-types';
import { DemoHass, demoDevice, type DemoEntity, type DemoFixture } from '../../src/shared/demo';
import { deviceCandidates, resolveRoles } from '../../src/shared/discovery';
import { ROLE_SPECS, findMeterDevice, findMeterEntity, siblings } from '../../src/cards/neptune/discovery';
import { NEPTUNE_DEVICE, neptuneFixture, neptuneIds } from '../../src/cards/neptune/fixture';

const sensor = (entity_id: string, state: string, attributes: Record<string, unknown> = {}): DemoEntity => ({ entity_id, state, attributes });
const device = (id: string, maker: string, model: string, name: string, platform: string, entities: DemoEntity[]): DemoFixture => ({ device: demoDevice(id, maker, model, name), platform, entities });

/** Other things in the house: an electric and a gas meter by the same radio, a water valve, a softener. */
const others = (): DemoFixture[] => [
  device('scm_electric', 'RTLAMR2MQTT', 'Smart Meter', 'Electric Meter', 'mqtt', [
    sensor('sensor.electric_meter_reading', '48213.0', { unit_of_measurement: 'kWh', device_class: 'energy', state_class: 'total_increasing', protocol: 'scm' }),
    sensor('sensor.electric_meter_last_seen', '2026-12-25T10:00:00+00:00', { device_class: 'timestamp' }),
  ]),
  device('scm_gas', 'RTLAMR2MQTT', 'Smart Meter', 'Gas Meter', 'mqtt', [
    sensor('sensor.gas_meter_reading', '4521.0', { unit_of_measurement: 'ft³', device_class: 'gas', state_class: 'total_increasing', protocol: 'scm' }),
  ]),
  device('valve', 'Zooz', 'ZAC36', 'Main Water Valve', 'zwave_js', [
    { entity_id: 'switch.main_water_valve', state: 'on' },
    sensor('sensor.main_water_valve_temperature', '61', { unit_of_measurement: '°F', device_class: 'temperature' }),
  ]),
  device('z2m_valve', 'SONOFF', 'SWV', 'Garden Water Valve', 'mqtt', [
    sensor('sensor.garden_water_valve_total', '120', { unit_of_measurement: 'gal', device_class: 'water', state_class: 'total_increasing' }),
    sensor('sensor.garden_water_valve_flow', '0', { unit_of_measurement: 'gal/min', device_class: 'volume_flow_rate' }),
  ]),
  device('softener', 'EcoWater', 'Softener', 'Water Softener', 'ecowater_softener', [
    sensor('sensor.water_softener_water_used_today', '80', { unit_of_measurement: 'gal', device_class: 'water', state_class: 'total_increasing' }),
  ]),
];

function house(...fixtures: DemoFixture[]): HomeAssistant {
  const h = new DemoHass();
  for (const f of fixtures) h.add(f);
  return h.snapshot();
}
const rolesOf = (h: HomeAssistant, id: string) => resolveRoles(h, deviceCandidates(h, id), ROLE_SPECS);

for (const via of ['rtlamr2mqtt', 'amr2mqtt', 'rtl_433'] as const) {
  test(`${via}: the meter is found among the rest, with its own sensors`, () => {
    const h = house(...others(), neptuneFixture({ via }));
    assert.equal(findMeterDevice(h), NEPTUNE_DEVICE);
    const id = neptuneIds(via);
    const want =
      via === 'rtlamr2mqtt'
        ? { reading: id.reading, last_seen: id.lastSeen }
        : via === 'amr2mqtt'
          ? { reading: id.reading, last_seen: id.lastSeen, leak_now: id.leakNow, leak: id.leak, backflow: id.backflow, no_use: id.noUse }
          : { reading: id.reading };
    assert.deepEqual({ ...rolesOf(h, NEPTUNE_DEVICE) }, want);
  });
}

test('amr2mqtt with its flag sensors left disabled is known by its name for a water meter', () => {
  const fx = neptuneFixture({ via: 'amr2mqtt' });
  fx.entities = fx.entities.filter((e) => /consumption$/.test(e.entity_id));
  const h = house(...others(), fx);
  assert.equal(findMeterDevice(h), NEPTUNE_DEVICE);
  assert.deepEqual({ ...rolesOf(h, NEPTUNE_DEVICE) }, { reading: 'sensor.water_meter_consumption' });
});

test('nothing is picked in a house without a Neptune meter', () => {
  const h = house(...others());
  assert.equal(findMeterDevice(h), undefined);
  assert.equal(findMeterEntity(h), undefined);
});

test('another brand’s water meter by the same radio isn’t taken for one', () => {
  const h = house(
    device('scm_water', 'RTLAMR2MQTT', 'Smart Meter', 'Water Meter', 'mqtt', [
      sensor('sensor.water_meter_reading', '9000.0', { unit_of_measurement: 'gal', device_class: 'water', state_class: 'total_increasing', protocol: 'scm' }),
    ]),
  );
  assert.equal(findMeterDevice(h), undefined);
});

test('of several Neptune meters in range, the one given a name or an area is taken for the home’s', () => {
  const near = (n: number, extra = {}): DemoFixture => ({
    device: demoDevice(`n${n}`, 'rtl_433', 'Neptune-R900', `Neptune-R900-${n}`, extra),
    platform: 'mqtt',
    entities: [sensor(`sensor.neptune_r900_${n}_consumption_value`, String(1000 * n), { state_class: 'total_increasing' })],
  });
  assert.equal(findMeterDevice(house(near(1), near(2, { area_id: 'basement' }), near(3))), 'n2');
  assert.equal(findMeterDevice(house(near(1), near(2), near(3, { name_by_user: 'Our water' }))), 'n3');
});

test('a meter set up in YAML, without a device, is found by its message and brings the sensors named like it', () => {
  const h = new DemoHass().add(others()[3]).snapshot();
  const add = (e: DemoEntity) => {
    h.states = { ...h.states, [e.entity_id]: { entity_id: e.entity_id, state: e.state, attributes: e.attributes ?? {}, last_changed: '', last_updated: '' } };
  };
  add(sensor('sensor.town_water_reading', '84213.7', { unit_of_measurement: 'gal', device_class: 'water', state_class: 'total_increasing', NoUse: 0, BackFlow: 0, Leak: 0, LeakNow: 1 }));
  add(sensor('sensor.town_water_last_seen', '2026-12-25T10:00:00+00:00', { device_class: 'timestamp' }));
  add(sensor('sensor.town_water_leak_now', '1'));
  add(sensor('sensor.town_waterfront_temperature', '40', { unit_of_measurement: '°F', device_class: 'temperature' }));
  const id = findMeterEntity(h)!;
  assert.equal(id, 'sensor.town_water_reading');
  const cands = siblings(h, id);
  assert.deepEqual(
    cands.map((c) => c.entityId).sort(),
    ['sensor.town_water_last_seen', 'sensor.town_water_leak_now', 'sensor.town_water_reading'],
  );
  assert.deepEqual({ ...resolveRoles(h, cands, ROLE_SPECS) }, { reading: id, last_seen: 'sensor.town_water_last_seen', leak_now: 'sensor.town_water_leak_now' });
});

test('a YAML sensor named for the meter is found by that name', () => {
  const h = new DemoHass().snapshot();
  h.states = { 'sensor.neptune_water': { entity_id: 'sensor.neptune_water', state: '84213.7', attributes: { unit_of_measurement: 'gal', state_class: 'total_increasing' }, last_changed: '', last_updated: '' } };
  assert.equal(findMeterEntity(h), 'sensor.neptune_water');
});

test('a renamed reading is still found: the only number left on the device', () => {
  const fx = neptuneFixture();
  fx.entities[0].entity_id = 'sensor.house_water';
  const h = house(fx);
  assert.equal(rolesOf(h, NEPTUNE_DEVICE).reading, 'sensor.house_water');
});

test('the demo’s history and statistics are its own and agree with each other', () => {
  const fx = neptuneFixture();
  const ctx = {} as any;
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - 6);
  const id = neptuneIds().reading;
  assert.equal(fx.ws!(ctx, { type: 'recorder/statistics_during_period', statistic_ids: ['sensor.other'], start_time: start.toISOString() }), undefined);
  assert.equal(fx.ws!(ctx, { type: 'history/history_during_period', entity_ids: ['sensor.other'], start_time: start.toISOString() }), undefined);
  const stats = (fx.ws!(ctx, { type: 'recorder/statistics_during_period', statistic_ids: [id], start_time: start.toISOString() }) as any)[id];
  const rows = (fx.ws!(ctx, { type: 'history/history_during_period', entity_ids: [id], start_time: start.toISOString() }) as any)[id];
  assert.equal(stats.length, 7);
  const total = stats.reduce((s: number, r: any) => s + r.change, 0);
  const seen = Number(rows[rows.length - 1].s) - Number(rows[0].s);
  assert.ok(Math.abs(total - seen) < 0.2, `${total} by statistics, ${seen} by history`);
  assert.ok(stats.every((r: any) => r.change >= 0));
});
