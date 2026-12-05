// Minimal Home Assistant frontend types used by these cards.
// Mirrors the shapes the HA frontend passes to custom cards (hass object).

export interface HassEntityAttributes {
  friendly_name?: string;
  unit_of_measurement?: string;
  device_class?: string;
  icon?: string;
  entity_picture?: string;
  supported_features?: number;
  [key: string]: any;
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: HassEntityAttributes;
  last_changed: string;
  last_updated: string;
  context?: { id: string; parent_id?: string | null; user_id?: string | null };
}

export type HassEntities = Record<string, HassEntity>;

/** Entry of hass.entities (entity registry "display" list). */
export interface EntityRegistryDisplayEntry {
  entity_id: string;
  name?: string | null;
  icon?: string;
  device_id?: string;
  area_id?: string;
  labels?: string[];
  hidden?: boolean;
  entity_category?: 'config' | 'diagnostic';
  translation_key?: string;
  platform?: string;
  display_precision?: number;
  has_entity_name?: boolean;
}

/** Entry of hass.devices (device registry). */
export interface DeviceRegistryEntry {
  id: string;
  name: string | null;
  name_by_user: string | null;
  manufacturer: string | null;
  model: string | null;
  model_id?: string | null;
  sw_version?: string | null;
  hw_version?: string | null;
  serial_number?: string | null;
  area_id?: string | null;
  via_device_id?: string | null;
  identifiers?: Array<[string, string]>;
  connections?: Array<[string, string]>;
  config_entries?: string[];
  /** Per config entry, the subentries the device belongs to (null: the entry itself, not a subentry). */
  config_entries_subentries?: Record<string, Array<string | null>>;
  /** The config entry that set the device up, where it has several. */
  primary_config_entry?: string | null;
  /** The device's own web page, which the integration gives it. */
  configuration_url?: string | null;
  entry_type?: string | null;
  disabled_by?: string | null;
}

export interface HassServiceTarget {
  entity_id?: string | string[];
  device_id?: string | string[];
  area_id?: string | string[];
}

export interface HomeAssistant {
  states: HassEntities;
  entities: Record<string, EntityRegistryDisplayEntry>;
  devices: Record<string, DeviceRegistryEntry>;
  areas?: Record<string, { area_id: string; name: string }>;
  services?: Record<string, Record<string, unknown>>;
  config: {
    unit_system: { temperature: string; length: string; volume: string; mass: string };
    currency?: string;
    time_zone: string;
    version?: string;
  };
  locale?: { language: string; number_format?: string; time_format?: string; time_zone?: string };
  language?: string;
  themes?: { darkMode?: boolean; theme?: string };
  user?: { id: string; name: string; is_admin: boolean };
  connection?: unknown;
  /**
   * Call an action. With `returnResponse`, it resolves to `{ context, response }`: an action that only
   * answers (Bambu Lab's extrude_retract) refuses a call without it.
   */
  callService(
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: HassServiceTarget,
    notifyOnError?: boolean,
    returnResponse?: boolean,
  ): Promise<unknown>;
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  formatEntityState?(stateObj: HassEntity, state?: string): string;
  formatEntityAttributeValue?(stateObj: HassEntity, attribute: string, value?: unknown): string;
  /** Home Assistant's own translations, e.g. localize('ui.card.lock.unlock'). */
  localize?(key: string, ...args: unknown[]): string;
}

export interface LovelaceCardConfig {
  type: string;
  [key: string]: any;
}

export interface LovelaceCardEditor extends HTMLElement {
  hass?: HomeAssistant;
  setConfig(config: LovelaceCardConfig): void;
}

declare global {
  interface Window {
    customCards?: Array<{
      type: string;
      name: string;
      description?: string;
      preview?: boolean;
      documentationURL?: string;
    }>;
  }
  interface HTMLElementEventMap {
    'hass-more-info': CustomEvent<{ entityId: string | null }>;
    'config-changed': CustomEvent<{ config: LovelaceCardConfig }>;
  }
}

export const UNAVAILABLE = 'unavailable';
export const UNKNOWN = 'unknown';

export function isAvailable(e?: HassEntity): e is HassEntity {
  return !!e && e.state !== UNAVAILABLE && e.state !== UNKNOWN;
}
