// How the Xbox card picks its console, its gamer and their friends from the Xbox integration's devices, and finds the
// gamer's Online sensor.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { HomeAssistant } from '../../src/ha-types';
import { DemoHass, demoDevice, type DemoFixture } from '../../src/shared/demo';
import { deviceCandidates, resolveRoles } from '../../src/shared/discovery';
import { defaultConsole, findXbox, xboxRoleSpecs } from '../../src/cards/xbox/discovery';
import { XBOX_ACCOUNT_DEVICE, XBOX_DEVICE, XBOX_FRIEND_DEVICE, xboxFixture } from '../../src/cards/xbox/fixture';

/** The demo's console, its owner's account and a friend. */
function hass(): HomeAssistant {
  return new DemoHass().add(xboxFixture()).snapshot();
}

/** The integration with the account and the friend, but no console (its remote features off), as the review page has it. */
function noConsole(): DemoFixture {
  const fx = xboxFixture();
  const [account, ...friends] = fx.extraDevices ?? [];
  fx.device = account;
  fx.extraDevices = friends;
  fx.entities = fx.entities.filter((e) => e.reg?.device_id);
  return fx;
}

/** Another Microsoft account signed in to the integration (a config entry of its own), with no console. */
function secondAccount(): DemoFixture {
  const entry = 'demo_xbox_entry_2';
  return {
    device: demoDevice('demo_xbox_account_2', 'Microsoft', 'Xbox Network', 'AceRunner', {
      config_entries: [entry],
      config_entries_subentries: { [entry]: [null] },
      primary_config_entry: entry,
      entry_type: 'service',
    }),
    platform: 'xbox',
    entities: [{ entity_id: 'binary_sensor.acerunner', state: 'off', attributes: { friendly_name: 'AceRunner' }, reg: { translation_key: 'online' } }],
  };
}

test('bound to the console: its owner is the gamer, the other account a friend', () => {
  const h = hass();
  assert.equal(defaultConsole(h), XBOX_DEVICE);
  assert.deepEqual(findXbox(h, XBOX_DEVICE), { console: XBOX_DEVICE, account: XBOX_ACCOUNT_DEVICE, friends: [XBOX_FRIEND_DEVICE] });
  assert.deepEqual(findXbox(h, XBOX_DEVICE, XBOX_FRIEND_DEVICE), { console: XBOX_DEVICE, account: XBOX_FRIEND_DEVICE, friends: [] });
});

test('bound to the account while there is a console: the console is found all the same', () => {
  const h = hass();
  assert.deepEqual(findXbox(h, XBOX_ACCOUNT_DEVICE), { console: XBOX_DEVICE, account: XBOX_ACCOUNT_DEVICE, friends: [XBOX_FRIEND_DEVICE] });
  // account: still says whose presence the card shows
  assert.deepEqual(findXbox(h, XBOX_ACCOUNT_DEVICE, XBOX_FRIEND_DEVICE), { console: XBOX_DEVICE, account: XBOX_FRIEND_DEVICE, friends: [] });
});

test('no console: the signed-in account alone, however the card is bound', () => {
  const h = new DemoHass().add(noConsole()).snapshot();
  assert.equal(defaultConsole(h), undefined);
  const want = { console: undefined, account: XBOX_ACCOUNT_DEVICE, friends: [XBOX_FRIEND_DEVICE] };
  assert.deepEqual(findXbox(h, undefined), want);
  assert.deepEqual(findXbox(h, XBOX_ACCOUNT_DEVICE), want);
});

test('two accounts signed in and no console: the first by gamertag, whichever was added first', () => {
  const first = new DemoHass().add(noConsole()).add(secondAccount()).snapshot();
  const second = new DemoHass().add(secondAccount()).add(noConsole()).snapshot();
  for (const h of [first, second]) assert.equal(findXbox(h, undefined).account, 'demo_xbox_account_2');
  // a console narrows it to its own config entry's account
  const withConsole = new DemoHass().add(secondAccount()).add(xboxFixture()).snapshot();
  assert.equal(findXbox(withConsole, XBOX_DEVICE).account, XBOX_ACCOUNT_DEVICE);
});

test("the gamer's Online sensor, with its translation key or (older versions) without one", () => {
  const specs = xboxRoleSpecs(() => ({ console: XBOX_DEVICE, account: XBOX_ACCOUNT_DEVICE }));
  const roles = (h: HomeAssistant) => resolveRoles(h, deviceCandidates(h, XBOX_ACCOUNT_DEVICE), specs);
  const keyed = roles(hass());
  assert.equal(keyed.online, 'binary_sensor.pixelvoyager');
  assert.equal(keyed.in_game, 'binary_sensor.pixelvoyager_in_game');

  // No translation keys on the binary sensors, and the deprecated Game Pass one listed first.
  const base = hass();
  const entities = { ...base.entities };
  const states = { ...base.states };
  const pass = 'binary_sensor.pixelvoyager_subscribed_to_xbox_game_pass';
  entities[pass] = { entity_id: pass, device_id: XBOX_ACCOUNT_DEVICE, platform: 'xbox' };
  states[pass] = { entity_id: pass, state: 'off', attributes: {}, last_changed: '', last_updated: '' };
  const ordered = Object.fromEntries([[pass, entities[pass]], ...Object.entries(entities).filter(([id]) => id !== pass)]);
  for (const id of ['binary_sensor.pixelvoyager', 'binary_sensor.pixelvoyager_in_game']) ordered[id] = { ...ordered[id], translation_key: undefined };
  const bare = roles({ ...base, entities: ordered, states });
  assert.equal(bare.online, 'binary_sensor.pixelvoyager');
  assert.equal(bare.in_game, 'binary_sensor.pixelvoyager_in_game');
});
