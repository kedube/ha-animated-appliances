/**
 * Finds a garage door's entities from its cover: the opener's light, remote lockout, obstruction
 * and motion sensors, cycle counter, vehicle sensors and camera. It knows the MyQ integration's
 * entities by their translation keys, and openers on ESPHome (ratgdo, Konnected's blaQ) and other
 * integrations by their entity names, so renamed entity IDs still work. Anything else can be
 * named in the card's `entities`.
 */
import type { EntityRegistryDisplayEntry, HassEntity, HomeAssistant } from '../../ha-types';

export type Role =
  | 'cover'
  | 'camera'
  | 'light'
  /** A lock (ratgdo's Lock remotes: locked = remotes off) or switch (MyQ's Disable remotes: on = off). */
  | 'remotes'
  /** A sensor that only shows the remote lockout (MyQ's Remotes disabled), used where there's no control. */
  | 'remotes_state'
  | 'obstruction'
  | 'motion'
  | 'motor'
  | 'wall_button'
  | 'openings'
  | 'fault'
  | 'battery_backup'
  | 'vehicle'
  | 'vehicle_arriving'
  | 'vehicle_leaving'
  /** A button that asks the opener for its state now (ratgdo's Query status). */
  | 'query'
  /** Buttons pressed around talking through the camera (MyQ cameras' microphone on and off). */
  | 'talk_on'
  | 'talk_off';

export const ROLES: Role[] = [
  'cover',
  'camera',
  'light',
  'remotes',
  'remotes_state',
  'obstruction',
  'motion',
  'motor',
  'wall_button',
  'openings',
  'fault',
  'battery_backup',
  'vehicle',
  'vehicle_arriving',
  'vehicle_leaving',
  'query',
  'talk_on',
  'talk_off',
];

export type DoorEntities = Partial<Record<Role, string>>;

export interface DoorInfo {
  /** The opener's device, when the cover has one (a template cover has none). */
  deviceId: string | null;
  name: string;
  model: string | null;
  /** The cover's integration: myq, esphome (ratgdo, blaQ), tailwind, … */
  platform: string;
  entities: DoorEntities;
  /** Talk through the camera, and the buttons pressed around it; null if the card doesn't offer it. */
  talk: { on?: string; off?: string } | null;
}

export interface DiscoveryConfig {
  entity?: string;
  device?: string;
  name?: string;
  camera?: string | false | null;
  light?: string | false | null;
  talk?: boolean;
  entities?: Partial<Record<Role, string>>;
}

/** Cover features (CoverEntityFeature). */
export const COVER_OPEN = 1;
export const COVER_CLOSE = 2;
export const COVER_SET_POSITION = 4;
export const COVER_STOP = 8;

/** MyQ's entities, by translation key. */
const MYQ_KEYS: Record<string, Record<string, Role>> = {
  cover: { door: 'cover' },
  camera: { camera: 'camera' },
  switch: { lock_mode: 'remotes' },
  binary_sensor: { in_vacation_mode: 'remotes_state', faults: 'fault', safety_sensors: 'obstruction' },
  sensor: { battery_backup_state: 'battery_backup', absolute_cycle_count: 'openings' },
  button: { talkback_on: 'talk_on', talkback_off: 'talk_off' },
};

/** The object ID without the domain or Home Assistant's "_2" de-duplication suffix. */
const objectId = (entityId: string) => entityId.slice(entityId.indexOf('.') + 1).replace(/_\d+$/, '');

/** The other integrations' entities, by domain, device class and name. */
function genericRole(entry: EntityRegistryDisplayEntry, stateObj: HassEntity | undefined): Role | undefined {
  const domain = entry.entity_id.split('.')[0];
  const id = objectId(entry.entity_id);
  const name = `${entry.name ?? ''} ${stateObj?.attributes?.friendly_name ?? ''}`.toLowerCase();
  const cls = stateObj?.attributes?.device_class;
  const has = (re: RegExp) => re.test(id) || re.test(name);
  switch (domain) {
    case 'cover':
      return 'cover';
    case 'camera':
      return 'camera';
    case 'light':
      // MyQ cameras' floodlights are lights too, but not the garage's.
      return entry.translation_key === 'camera_light' ? undefined : 'light';
    case 'lock':
      return 'remotes';
    case 'switch':
      return has(/lock_?remotes|remotes|lock_mode|lockout/) ? 'remotes' : undefined;
    case 'binary_sensor':
      if (has(/obstruct/)) return 'obstruction';
      if (has(/vehicle_?arriv|arriving/)) return 'vehicle_arriving';
      if (has(/vehicle_?leav|leaving/)) return 'vehicle_leaving';
      if (has(/vehicle|car_?(detected|present|parked)/)) return 'vehicle';
      if (cls === 'motion' || has(/motion/)) return 'motion';
      if (has(/(^|_)motor$/) || /\bmotor\b/.test(name)) return 'motor';
      if (/(^|_)button$/.test(id)) return 'wall_button';
      return undefined;
    case 'sensor':
      return has(/openings|cycle/) ? 'openings' : undefined;
    case 'button':
      return has(/query_?status/) ? 'query' : undefined;
    default:
      return undefined;
  }
}

function roleOf(entry: EntityRegistryDisplayEntry, stateObj: HassEntity | undefined): Role | undefined {
  if (entry.platform === 'myq') {
    const byKey = MYQ_KEYS[entry.entity_id.split('.')[0]]?.[entry.translation_key ?? ''];
    if (byKey) return byKey;
    // MyQ's other entities (diagnostics, a camera's pan and tilt…) have no part in the card.
    return undefined;
  }
  return genericRole(entry, stateObj);
}

/** Entities of one device, in registry order, leaving out the ones hidden from the dashboard. */
function deviceEntries(hass: HomeAssistant, deviceId: string): EntityRegistryDisplayEntry[] {
  return Object.values(hass.entities ?? {}).filter((entry) => entry.device_id === deviceId && !entry.hidden);
}

/** The cover a card config names, directly or through its device. */
export function configuredCover(hass: HomeAssistant, config: DiscoveryConfig): string | undefined {
  if (config.entity) return config.entity;
  if (!config.device) return undefined;
  const covers = deviceEntries(hass, config.device).filter((e) => e.entity_id.startsWith('cover.'));
  const garage = covers.find((e) => hass.states[e.entity_id]?.attributes?.device_class === 'garage');
  return (garage ?? covers[0])?.entity_id;
}

/** Garage door covers, best first: those that say they're garage doors, then gates, then any. */
export function garageCovers(hass: HomeAssistant | undefined): string[] {
  if (!hass) return [];
  const rank = (id: string) => {
    const cls = hass.states[id]?.attributes?.device_class;
    const platform = hass.entities?.[id]?.platform;
    return cls === 'garage' || platform === 'myq' ? 0 : cls === 'gate' ? 1 : 2;
  };
  return Object.keys(hass.states)
    .filter((id) => id.startsWith('cover.') && rank(id) < 2)
    .sort((a, b) => rank(a) - rank(b));
}

/** The area an entity is in: its own, or its device's. */
function areaOf(hass: HomeAssistant, entityId: string): string | undefined {
  const entry = hass.entities?.[entityId];
  if (entry?.area_id) return entry.area_id;
  return entry?.device_id ? (hass.devices?.[entry.device_id]?.area_id ?? undefined) : undefined;
}

const NONE = new Set(['none', 'off', 'false', '']);
/** An entity a config names, or null where the config turns the role off (`camera: none`). */
function named(value: unknown): string | null | undefined {
  if (value === false || value === null) return null;
  if (typeof value !== 'string') return undefined;
  return NONE.has(value.trim().toLowerCase()) ? null : value.trim();
}

/** Everything the card shows of a door, from its cover. */
export function discoverDoor(hass: HomeAssistant, cover: string, config: DiscoveryConfig = {}): DoorInfo {
  const reg = hass.entities?.[cover];
  const deviceId = reg?.device_id ?? null;
  const device = deviceId ? hass.devices?.[deviceId] : undefined;
  const entities: DoorEntities = { cover };
  if (deviceId) {
    for (const entry of deviceEntries(hass, deviceId)) {
      if (entry.entity_id === cover) continue;
      const role = roleOf(entry, hass.states[entry.entity_id]);
      // Only one door per card: a second cover on the device (a two-door controller) is another card's.
      if (!role || role === 'cover' || entities[role]) continue;
      entities[role] = entry.entity_id;
    }
  }

  // A camera of its own; one linked to the opener (MyQ links a garage camera's device to its
  // opener's); or the only camera in the door's area (a garage camera on its own device).
  const camera = named(config.camera);
  if (camera !== undefined) {
    if (camera) entities.camera = camera;
    else delete entities.camera;
  } else if (!entities.camera) {
    const linked = deviceId
      ? Object.values(hass.entities ?? {}).find(
          (e) => e.entity_id.startsWith('camera.') && !e.hidden && !!e.device_id && hass.devices?.[e.device_id]?.via_device_id === deviceId,
        )
      : undefined;
    if (linked) entities.camera = linked.entity_id;
  }
  if (camera === undefined && !entities.camera) {
    const area = areaOf(hass, cover);
    if (area) {
      const cameras = Object.values(hass.entities ?? {}).filter(
        (e) => e.entity_id.startsWith('camera.') && !e.hidden && areaOf(hass, e.entity_id) === area,
      );
      if (cameras.length === 1) entities.camera = cameras[0].entity_id;
    }
  }
  const light = named(config.light);
  if (light !== undefined) {
    if (light) entities.light = light;
    else delete entities.light;
  }
  for (const [role, entityId] of Object.entries(config.entities ?? {})) {
    if (!ROLES.includes(role as Role) || role === 'cover') continue;
    const value = named(entityId);
    if (value) entities[role as Role] = value;
    else if (value === null) delete entities[role as Role];
  }

  // A MyQ camera's microphone buttons sit on the camera's own device, which may be the opener's.
  if (entities.camera && (!entities.talk_on || !entities.talk_off)) {
    const camDevice = hass.entities?.[entities.camera]?.device_id;
    if (camDevice && camDevice !== deviceId) {
      for (const entry of deviceEntries(hass, camDevice)) {
        const role = roleOf(entry, hass.states[entry.entity_id]);
        if ((role === 'talk_on' || role === 'talk_off') && !entities[role]) entities[role] = entry.entity_id;
      }
    }
  }
  const myqTalk = !!entities.talk_on && !!entities.talk_off && hass.entities?.[entities.camera ?? '']?.platform === 'myq';
  const talk =
    entities.camera && (config.talk === true || (config.talk !== false && myqTalk)) ? { on: entities.talk_on, off: entities.talk_off } : null;

  const stateObj = hass.states[cover];
  const name =
    config.name || device?.name_by_user || device?.name || (stateObj?.attributes?.friendly_name as string | undefined) || cover;
  return { deviceId, name, model: device?.model ?? null, platform: reg?.platform ?? cover.split('.')[0], entities, talk };
}

/** Integrations whose entities push their state, where "Check now" without a query button does nothing. */
const PUSHED = new Set(['esphome', 'mqtt', 'template', 'group', 'homekit_controller', 'zha', 'matter']);

/** Whether "Check now" can ask the door for its state: a query button, or an integration that polls. */
export function canCheck(door: DoorInfo): boolean {
  return !!door.entities.query || !PUSHED.has(door.platform);
}
