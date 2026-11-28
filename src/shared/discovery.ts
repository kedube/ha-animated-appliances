import type { EntityRegistryDisplayEntry, HassEntity, HomeAssistant } from '../ha-types';

/**
 * Describes how to find one "role" (e.g. the mist-level number) among the
 * entities of a device. Matching is scored so the most specific evidence wins:
 * translation_key (set by the integration) > device_class > object_id suffix.
 */
export interface RoleSpec {
  /** Allowed entity domains, e.g. ['number']. */
  domains: string[];
  /** Integration translation keys that identify this role. */
  keys?: string[];
  /** Regexes matched against the object id (part after the dot). */
  patterns?: RegExp[];
  /** Regexes matched against the friendly name / registry name. */
  names?: RegExp[];
  /** Accepted device_class values. */
  deviceClasses?: string[];
  /** Accepted units of measurement. */
  units?: string[];
  /** Extra predicate that must hold for a candidate. */
  filter?: (c: Candidate) => boolean;
  /** Restrict to these integration platforms (hass.entities[].platform). */
  platforms?: string[];
  /** If true, the role may reuse an entity already claimed by another role. */
  shared?: boolean;
  /** Accept any entity of the domain as a last resort (for primary entities). */
  anyOfDomain?: boolean;
  /**
   * Also look outside the device, at entities sharing the primary entity's
   * object-id prefix (e.g. a smart plug named like the appliance).
   */
  nearby?: boolean;
}

export interface Candidate {
  entityId: string;
  domain: string;
  objectId: string;
  reg?: EntityRegistryDisplayEntry;
  state?: HassEntity;
}

export type RoleSpecs<R extends string> = Record<R, RoleSpec>;
export type RoleMap<R extends string> = Partial<Record<R, string>>;

export function domainOf(entityId: string): string {
  return entityId.split('.', 1)[0];
}

function candidateFor(hass: HomeAssistant, entityId: string): Candidate {
  const [domain, objectId] = entityId.split('.', 2);
  return { entityId, domain, objectId: objectId ?? '', reg: hass.entities?.[entityId], state: hass.states[entityId] };
}

/** Find the device a card should bind to from its config. */
export function resolveDeviceId(hass: HomeAssistant, config: { device?: string; entity?: string }): string | undefined {
  if (config.device && hass.devices?.[config.device]) return config.device;
  if (config.entity) return hass.entities?.[config.entity]?.device_id;
  return undefined;
}

/** Entities attached to a device (hidden/disabled ones that have no state are skipped). */
export function deviceCandidates(hass: HomeAssistant, deviceId: string): Candidate[] {
  const out: Candidate[] = [];
  for (const reg of Object.values(hass.entities ?? {})) {
    if (reg.device_id !== deviceId) continue;
    if (!hass.states[reg.entity_id]) continue;
    out.push(candidateFor(hass, reg.entity_id));
  }
  return out;
}

/**
 * Fallback for entities without a device (YAML / template entities): every
 * entity whose object id shares the primary entity's object-id prefix.
 */
export function prefixCandidates(hass: HomeAssistant, primaryEntityId: string): Candidate[] {
  const prefix = primaryEntityId.split('.', 2)[1];
  if (!prefix) return [];
  return Object.keys(hass.states)
    .filter((id) => id.split('.', 2)[1]?.startsWith(prefix))
    .map((id) => candidateFor(hass, id));
}

function score(c: Candidate, spec: RoleSpec): number {
  if (!spec.domains.includes(c.domain)) return 0;
  if (spec.platforms && c.reg?.platform && !spec.platforms.includes(c.reg.platform)) return 0;
  if (spec.filter && !spec.filter(c)) return 0;
  let s = 0;
  const tk = c.reg?.translation_key;
  if (tk && spec.keys?.includes(tk)) s += 100;
  const dc = c.state?.attributes.device_class;
  if (dc && spec.deviceClasses?.includes(dc)) s += 30;
  if (spec.patterns?.some((re) => re.test(c.objectId))) s += 40;
  const name = (c.reg?.name ?? c.state?.attributes.friendly_name ?? '') as string;
  if (name && spec.names?.some((re) => re.test(name))) s += 20;
  const unit = c.state?.attributes.unit_of_measurement;
  if (s > 0 && unit && spec.units?.includes(unit)) s += 5;
  if (s === 0 && spec.anyOfDomain) s = 1;
  // Hidden or diagnostic entities are less likely to be the intended binding.
  if (s > 0 && c.reg?.hidden) s -= 2;
  return s;
}

/**
 * Resolve every role to an entity id. Roles are assigned greedily in
 * declaration order, so declare the most specific roles first. Explicit
 * overrides from the card config always win.
 */
export function resolveRoles<R extends string>(
  hass: HomeAssistant,
  candidates: Candidate[],
  specs: RoleSpecs<R>,
  overrides: Partial<Record<R, string>> = {},
): RoleMap<R> {
  const result: RoleMap<R> = {};
  const claimed = new Set<string>();
  for (const [role, id] of Object.entries(overrides) as Array<[R, string | undefined]>) {
    if (id) {
      result[role] = id;
      claimed.add(id);
    }
  }
  for (const role of Object.keys(specs) as R[]) {
    if (result[role]) continue;
    const spec = specs[role];
    let best: Candidate | undefined;
    let bestScore = 0;
    for (const c of candidates) {
      if (!spec.shared && claimed.has(c.entityId)) continue;
      const s = score(c, spec);
      if (s > bestScore) {
        best = c;
        bestScore = s;
      }
    }
    if (best) {
      result[role] = best.entityId;
      if (!spec.shared) claimed.add(best.entityId);
    }
  }
  void hass;
  return result;
}

/** Devices whose entities come from one of the platforms and match a model test. */
export function findDevices(
  hass: HomeAssistant,
  platforms: string[],
  test: (dev: { manufacturer: string; model: string; name: string; modelId: string }) => boolean,
): string[] {
  const byDevice = new Map<string, boolean>();
  for (const reg of Object.values(hass.entities ?? {})) {
    if (!reg.device_id || !reg.platform || !platforms.includes(reg.platform)) continue;
    byDevice.set(reg.device_id, true);
  }
  const out: string[] = [];
  for (const id of byDevice.keys()) {
    const d = hass.devices?.[id];
    if (!d) continue;
    const info = {
      manufacturer: (d.manufacturer ?? '').toLowerCase(),
      model: (d.model ?? '').toLowerCase(),
      modelId: (d.model_id ?? '').toLowerCase(),
      name: (d.name_by_user ?? d.name ?? '').toLowerCase(),
    };
    if (test(info)) out.push(id);
  }
  return out;
}

export function deviceName(hass: HomeAssistant, deviceId?: string): string | undefined {
  if (!deviceId) return undefined;
  const d = hass.devices?.[deviceId];
  return d ? d.name_by_user || d.name || undefined : undefined;
}
