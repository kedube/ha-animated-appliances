// How the garage door card finds a door's entities: ratgdo (ESPHome) by entity names, MyQ by
// translation keys, cameras by device, linked device or area, and the card's own overrides.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { HomeAssistant } from '../../src/ha-types';
import { DemoHass } from '../../src/shared/demo';
import { canCheck, configuredCover, discoverDoor, garageCovers } from '../../src/cards/garage/discovery';
import { GARAGE_DEVICE, MYQ_COVER, myqFixture, ratgdoFixture } from '../../src/cards/garage/fixture';

const RATGDO = 'cover.ratgdo32disco_door';

function hass(): HomeAssistant {
  return new DemoHass().add(ratgdoFixture()).add(myqFixture()).snapshot();
}

/** A copy of hass with more entities (and their states) added to the registry. */
function withEntities(base: HomeAssistant, extra: Array<{ entity_id: string; reg: Record<string, unknown>; attributes?: Record<string, unknown> }>): HomeAssistant {
  const entities = { ...base.entities };
  const states = { ...base.states };
  for (const e of extra) {
    entities[e.entity_id] = { entity_id: e.entity_id, ...e.reg };
    states[e.entity_id] = { entity_id: e.entity_id, state: 'unknown', attributes: e.attributes ?? {}, last_changed: '', last_updated: '' };
  }
  return { ...base, entities, states };
}

test('a ratgdo door gets its light, remote lock, sensors, vehicle sensors and Query status by name', () => {
  const door = discoverDoor(hass(), RATGDO);
  assert.equal(door.name, 'Garage');
  assert.equal(door.platform, 'esphome');
  assert.deepEqual(door.entities, {
    cover: RATGDO,
    light: 'light.ratgdo32disco_light',
    remotes: 'lock.ratgdo32disco_lock_remotes',
    motion: 'binary_sensor.ratgdo32disco_motion',
    obstruction: 'binary_sensor.ratgdo32disco_obstruction',
    wall_button: 'binary_sensor.ratgdo32disco_button',
    motor: 'binary_sensor.ratgdo32disco_motor',
    vehicle: 'binary_sensor.ratgdo32disco_vehicle_detected',
    vehicle_arriving: 'binary_sensor.ratgdo32disco_vehicle_arriving',
    vehicle_leaving: 'binary_sensor.ratgdo32disco_vehicle_leaving',
    openings: 'sensor.ratgdo32disco_openings',
    query: 'button.ratgdo32disco_query_status',
    // On a device of its own, the only camera in the garage's area.
    camera: 'camera.garage_camera',
  });
  assert.equal(door.talk, null);
  // ESPHome pushes its state, but Query status asks the opener.
  assert.equal(canCheck(door), true);
});

test('a MyQ door gets its entities by translation key and its linked camera, not the camera light', () => {
  const door = discoverDoor(hass(), MYQ_COVER);
  assert.equal(door.name, 'Detached Garage');
  assert.deepEqual(door.entities, {
    cover: MYQ_COVER,
    remotes: 'switch.detached_garage_disable_remotes',
    remotes_state: 'binary_sensor.detached_garage_remotes_disabled',
    fault: 'binary_sensor.detached_garage_fault',
    obstruction: 'binary_sensor.detached_garage_safety_sensor_alignment',
    battery_backup: 'sensor.detached_garage_backup_battery',
    openings: 'sensor.detached_garage_door_cycles',
    camera: 'camera.detached_garage_camera',
  });
  assert.equal(canCheck(door), true);
});

test("a MyQ camera with microphone buttons talks; another camera talks only when asked", () => {
  const base = withEntities(hass(), [
    { entity_id: 'button.detached_garage_camera_talk_on', reg: { device_id: 'demo_myq_camera', platform: 'myq', translation_key: 'talkback_on' } },
    { entity_id: 'button.detached_garage_camera_talk_off', reg: { device_id: 'demo_myq_camera', platform: 'myq', translation_key: 'talkback_off' } },
  ]);
  assert.deepEqual(discoverDoor(base, MYQ_COVER).talk, {
    on: 'button.detached_garage_camera_talk_on',
    off: 'button.detached_garage_camera_talk_off',
  });
  assert.equal(discoverDoor(base, MYQ_COVER, { talk: false }).talk, null);
  assert.equal(discoverDoor(base, RATGDO).talk, null);
  assert.deepEqual(discoverDoor(base, RATGDO, { talk: true }).talk, { on: undefined, off: undefined });
});

test('the card can name, replace or turn off any of them', () => {
  const h = hass();
  const door = discoverDoor(h, RATGDO, {
    name: 'Workshop',
    camera: 'none',
    light: false,
    entities: { motion: 'binary_sensor.hallway_motion', vehicle: 'off', cover: 'cover.other' } as never,
  });
  assert.equal(door.name, 'Workshop');
  assert.equal(door.entities.camera, undefined);
  assert.equal(door.entities.light, undefined);
  assert.equal(door.entities.motion, 'binary_sensor.hallway_motion');
  assert.equal(door.entities.vehicle, undefined);
  // The door itself is the card's entity, not an override.
  assert.equal(door.entities.cover, RATGDO);
  assert.equal(discoverDoor(h, RATGDO, { camera: 'camera.driveway' }).entities.camera, 'camera.driveway');
});

test('two cameras in the area are too many to guess between', () => {
  const h = withEntities(hass(), [{ entity_id: 'camera.garage_side', reg: { area_id: 'garage', platform: 'generic' } }]);
  assert.equal(discoverDoor(h, RATGDO).entities.camera, undefined);
});

test('the card picker offers garage doors, then gates, and never blinds', () => {
  const h = withEntities(hass(), [
    { entity_id: 'cover.front_gate', reg: { platform: 'template' }, attributes: { device_class: 'gate' } },
    { entity_id: 'cover.living_room_blinds', reg: { platform: 'zha' }, attributes: { device_class: 'blind' } },
  ]);
  const covers = garageCovers(h);
  assert.deepEqual(covers.slice(-1), ['cover.front_gate']);
  assert.ok(covers.includes(RATGDO) && covers.includes(MYQ_COVER));
  assert.ok(!covers.includes('cover.living_room_blinds'));
});

test("a device names its garage door cover", () => {
  assert.equal(configuredCover(hass(), { device: GARAGE_DEVICE }), RATGDO);
  assert.equal(configuredCover(hass(), { entity: MYQ_COVER, device: GARAGE_DEVICE }), MYQ_COVER);
  assert.equal(configuredCover(hass(), {}), undefined);
});
