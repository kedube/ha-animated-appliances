// Finding the meters the ESP32 SDR meter reader publishes, their names and their radio IDs.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { HomeAssistant } from '../../src/ha-types';
import { DemoHass, type DemoFixture } from '../../src/shared/demo';
import { deviceCandidates, resolveRoles } from '../../src/shared/discovery';
import { findReading, heardAt, isReading, meterId, meterIdEntity, meterName, type MeterKind } from '../../src/shared/radio-meter';
import { meterReaderFixture, meterReaderIds, type ReaderOptions } from '../../src/shared/meter-reader-fixture';
import { energyFixture } from '../../src/cards/revelo/fixture';
import { neptuneFixture } from '../../src/cards/neptune/fixture';
import { ROLE_SPECS, findMeterDevice, withoutLeakNow } from '../../src/cards/neptune/discovery';
import { flagsFrom } from '../../src/cards/neptune/model';

const house = (...f: DemoFixture[]): HomeAssistant => {
  const h = new DemoHass();
  for (const x of f) h.add(x);
  return h.snapshot();
};
const KINDS: MeterKind[] = ['energy', 'gas', 'water'];
const VERSIONS: Array<NonNullable<ReaderOptions['version']>> = ['0.4.0', '0.3.0'];

for (const version of VERSIONS) {
  test(`${version}: each card finds its own meter among the board's, National Grid's, a panel's and a boiler's sensors`, () => {
    const h = house(energyFixture('electric'), meterReaderFixture({ version }));
    for (const kind of KINDS) {
      const want = meterReaderIds({ kind }, version);
      assert.equal(findReading(h, kind), want.reading);
      assert.equal(meterId(h, want.reading), { energy: '70412286', gas: '41907352', water: '1553208074' }[kind]);
      assert.equal(meterIdEntity(h, want.reading), want.id);
      assert.ok(heardAt(h, h.states[want.reading], h.states[want.lastSeen]?.state));
    }
  });

  test(`${version}: the water card binds the Neptune's own sensors, not the other meters' or the board's`, () => {
    const h = house(meterReaderFixture({ version }));
    const id = meterReaderIds({ kind: 'water' }, version);
    const device = findMeterDevice(h)!;
    assert.equal(device, h.entities[id.reading].device_id);
    const roles = withoutLeakNow(h, resolveRoles(h, deviceCandidates(h, device), ROLE_SPECS));
    assert.deepEqual({ ...roles }, version === '0.4.0' ? { reading: id.reading, last_seen: id.lastSeen } : { reading: id.reading });
    // Leaks come from the message: the board's own yes-or-no sensor isn't the radio's count of days with one.
    const flags = flagsFrom(h.states[id.reading].attributes);
    assert.deepEqual(flags, version === '0.4.0' ? { leakNow: 0, leak: 1, backflow: 0, noUse: 1 } : { leakNow: 0, backflow: 0 });
  });
}

test('a meter goes by its own name: its device’s, or its sensor’s on the board’s device', () => {
  const name = 'Upstairs meter';
  const now = house(meterReaderFixture({ meters: [{ kind: 'gas', name }] }));
  assert.equal(meterName(now, 'sensor.upstairs_meter'), name);
  const before = house(meterReaderFixture({ version: '0.3.0', meters: [{ kind: 'gas', name }] }));
  assert.equal(meterName(before, 'sensor.sdr_meter_reader_upstairs_meter'), name);
});

test('while the board is offline its sensors keep only what they measure, and are still found', () => {
  for (const version of VERSIONS) {
    const h = house(meterReaderFixture({ version }));
    for (const [id, e] of Object.entries(h.states)) {
      const { state_class, device_class, unit_of_measurement, friendly_name } = e.attributes;
      h.states[id] = { ...e, state: 'unavailable', attributes: { state_class, device_class, unit_of_measurement, friendly_name } };
    }
    for (const kind of KINDS) assert.equal(findReading(h, kind), meterReaderIds({ kind }, version).reading);
    // 0.4.0 has the ID on the device too.
    if (version === '0.4.0') assert.equal(meterId(h, 'sensor.gas_meter'), '41907352');
  }
});

test('of two electric meters, the one picked for the card is read', () => {
  const h = house(meterReaderFixture({ meters: [{ kind: 'energy', name: 'House' }, { kind: 'energy', name: 'Barn', id: 70412299, protocol: 'IDM' }] }));
  assert.equal(findReading(h, 'energy'), 'sensor.house');
  assert.equal(findReading(h, 'energy', h.entities['sensor.barn'].device_id), 'sensor.barn');
});

test('nothing is found in a house without the board', () => {
  const h = house(energyFixture('electric'), neptuneFixture());
  for (const kind of KINDS) assert.equal(findReading(h, kind), undefined);
  // National Grid's billed usage isn't a reading, though it's a total of energy or gas.
  assert.equal(Object.keys(h.states).filter((id) => id.includes('billing') && isReading(h, id, 'energy')).length, 0);
});

test('the ID of a meter another program hears', () => {
  for (const via of ['rtlamr2mqtt', 'amr2mqtt', 'rtl_433'] as const) {
    const h = house(neptuneFixture({ via }));
    const reading = Object.keys(h.states).find((id) => /_(reading|consumption|consumption_value)$/.test(id));
    assert.equal(meterId(h, reading), '1553208074', via);
  }
});
