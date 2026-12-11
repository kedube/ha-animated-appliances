import type { HomeAssistant } from '../../ha-types';
import { findDevices, type Candidate, type RoleSpecs } from '../../shared/discovery';

/**
 * How the Xbox card finds what it shows, from Home Assistant's Xbox integration: the console (its device), the
 * gamer (an Xbox network account's device), the friends added to the integration, and each one's entities.
 */

export type XboxRole =
  | 'player'
  | 'remote'
  | 'online'
  | 'in_game'
  | 'status'
  | 'gamerscore'
  | 'now_playing'
  | 'last_online'
  | 'following'
  | 'followers'
  | 'friends'
  | 'in_party'
  | 'join_restrictions';

export const XBOX_PLATFORMS = ['xbox'];

/** The consoles the integration knows (its devices' models). */
export const XBOX_CONSOLE_MODELS = ['Xbox Series X', 'Xbox Series S', 'Xbox One X', 'Xbox One S', 'Xbox One S All-Digital', 'Xbox One'];
/** The model the integration gives a gamer's device: the account it signed in with, and each friend added to it. */
export const XBOX_ACCOUNT_MODEL = 'Xbox Network';

type DeviceInfo = Parameters<Parameters<typeof findDevices>[2]>[0];
export const isAccount = (d: DeviceInfo) => d.model === XBOX_ACCOUNT_MODEL.toLowerCase();
/** Every Xbox device but a gamer is a console (its model is missing when the integration doesn't know the console). */
export const isConsole = (d: DeviceInfo) => !isAccount(d);
export const isSeriesX = (d: DeviceInfo) => d.model === 'xbox series x';

/** A gamer's binary sensors other than Online, by the ends of their ids: In game and the deprecated Game Pass one (and older versions' In party and In multiplayer). */
const NOT_ONLINE = /_(in_game|in_party|in_multiplayer|game_pass)$/;

/** Whether a gamer's binary sensor without a translation key is their Online one: it's named after the gamertag, so known by what it isn't. */
export const isOnlineSensor = (entityId: string) => entityId.startsWith('binary_sensor.') && !NOT_ONLINE.test(entityId);

/**
 * The card's roles: the console's entities on its device, the gamer's on theirs. `ids` gives the two devices as the card
 * has found them (read at each match, as the card finds them again).
 */
export function xboxRoleSpecs(ids: () => { console?: string; account?: string }): RoleSpecs<XboxRole> {
  const console = (c: Candidate) => {
    const id = ids().console;
    return !id || c.reg?.device_id === id;
  };
  const gamer = (c: Candidate) => {
    const id = ids().account;
    return !!id && c.reg?.device_id === id;
  };
  return {
    player: { domains: ['media_player'], keys: ['xbox'], anyOfDomain: true, filter: console },
    remote: { domains: ['remote'], anyOfDomain: true, filter: console },
    // by its translation key, or without one (older versions of the integration) as the one that's none of the others
    online: { domains: ['binary_sensor'], keys: ['online'], anyOfDomain: true, filter: (c) => gamer(c) && isOnlineSensor(c.entityId) },
    in_game: { domains: ['binary_sensor'], keys: ['in_game'], patterns: [/_in_game$/], filter: gamer },
    status: { domains: ['sensor'], keys: ['status'], patterns: [/_status$/], filter: gamer },
    gamerscore: { domains: ['sensor'], keys: ['gamer_score'], patterns: [/_gamerscore$/], filter: gamer },
    now_playing: { domains: ['sensor'], keys: ['now_playing'], patterns: [/_now_playing$/], filter: gamer },
    last_online: { domains: ['sensor'], keys: ['last_online'], patterns: [/_last_online$/], filter: gamer },
    following: { domains: ['sensor'], keys: ['following'], patterns: [/_following$/], filter: gamer },
    followers: { domains: ['sensor'], keys: ['follower'], patterns: [/_followers?$/], filter: gamer },
    friends: { domains: ['sensor'], keys: ['friends'], patterns: [/_friends$/], filter: gamer },
    in_party: { domains: ['sensor'], keys: ['in_party'], patterns: [/_in_party$/], filter: gamer },
    join_restrictions: { domains: ['sensor'], keys: ['join_restrictions'], patterns: [/_join_restrictions$/], filter: gamer },
  };
}

/** The console to show when a card names none: a Series X first, then any other; in these config entries, if given. */
export function defaultConsole(h: HomeAssistant, entries?: ReadonlySet<string>): string | undefined {
  const inEntries = (id: string) => !entries?.size || (h.devices?.[id]?.config_entries ?? []).some((e) => entries.has(e));
  return findDevices(h, XBOX_PLATFORMS, isSeriesX).find(inEntries) ?? findDevices(h, XBOX_PLATFORMS, isConsole).find(inEntries);
}

export interface XboxDevices {
  /** The console the card shows; none when the integration has the account alone. */
  console?: string;
  /** The gamer: an Xbox network account's device. */
  account?: string;
  /** Friends added to the integration, by name. */
  friends: string[];
}

/**
 * The console, the gamer and their friends for a card bound to `bound`: a console, an account (its device in YAML, or the
 * demo's first device), or nothing (no console found). Bound to an account, the card finds the console as it would with
 * none named, and that account is the gamer. Otherwise the gamer is `account` when it names a device, or else the account
 * Home Assistant signed in with (it belongs to the config entry itself, a friend to one of its subentries), in the
 * console's config entry. With no console and several Microsoft accounts signed in, the first by gamertag.
 */
export function findXbox(h: HomeAssistant, bound: string | undefined, account?: string): XboxDevices {
  const devices = h.devices ?? {};
  const entries = new Set(bound ? (devices[bound]?.config_entries ?? []) : []);
  const boundAccount = bound && (devices[bound]?.model ?? '').toLowerCase() === XBOX_ACCOUNT_MODEL.toLowerCase() ? bound : undefined;
  const console = boundAccount ? defaultConsole(h, entries) : bound;
  const accounts = findDevices(h, XBOX_PLATFORMS, isAccount).filter(
    (id) => !entries.size || (devices[id]?.config_entries ?? []).some((e) => entries.has(e)),
  );
  const owner = (id: string) =>
    Object.entries(devices[id]?.config_entries_subentries ?? {}).some(([e, subs]) => (!entries.size || entries.has(e)) && subs.includes(null));
  const name = (id: string) => (devices[id]?.name_by_user || devices[id]?.name || '').toLowerCase();
  const byName = (a: string, b: string) => name(a).localeCompare(name(b));
  const gamer = account && devices[account] ? account : (boundAccount ?? accounts.filter(owner).sort(byName)[0] ?? accounts[0]);
  const friends = accounts.filter((id) => id !== gamer && !owner(id)).sort(byName);
  return { console, account: gamer, friends };
}
