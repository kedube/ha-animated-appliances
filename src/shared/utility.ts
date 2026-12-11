import type { HomeAssistant } from '../ha-types';
import { locale, t } from '../i18n';

/**
 * Discovery helpers for the utility-meter cards:
 *  - Leviton LDATA (rwoldberg/ldata-ha, platform `ldata`): entities are named
 *    "<device> <suffix>" without translation keys, so we match suffixes.
 *  - National Grid US (virtitnerd/ha_nationalgrid, platform `national_grid_us`):
 *    translation keys plus external statistics named from the meter identifier.
 */

export interface Breaker {
  deviceId: string;
  name: string;
  power?: string;
  daily?: string;
  status?: string;
  state?: string;
  position?: number;
  poles?: number;
  rating?: number;
}

export interface LdataPanel {
  deviceId: string;
  name: string;
  power?: string; // whole-house live W (grid CT if present, else panel total)
  powerSource: 'ct' | 'panel' | 'none';
  daily?: string; // kWh today
  volts1?: string;
  volts2?: string;
  freq?: string;
  watts1?: string;
  watts2?: string;
  gridConsumption?: string; // lifetime kWh from a grid CT
  breakers: Breaker[];
}

const tail = '(?:_\\d+)?$';
const suffix = (s: string) => new RegExp(`_${s}${tail}`);

function entitiesOf(hass: HomeAssistant, deviceId: string): string[] {
  return Object.values(hass.entities ?? {})
    .filter((e) => e.device_id === deviceId && hass.states[e.entity_id])
    .map((e) => e.entity_id);
}

function pick(ids: string[], domain: string, sfx: string): string | undefined {
  const re = suffix(sfx);
  return ids.find((id) => id.startsWith(`${domain}.`) && re.test(id));
}

export function findLdataPanels(hass: HomeAssistant): string[] {
  const devices = new Set<string>();
  for (const e of Object.values(hass.entities ?? {})) {
    if (e.platform === 'ldata' && e.device_id) devices.add(e.device_id);
  }
  return [...devices].filter((id) => {
    const d = hass.devices?.[id];
    if (!d || d.via_device_id) return false;
    const ids = entitiesOf(hass, id);
    return ids.some((x) => /_frequency_leg_1(?:_\d+)?$/.test(x) || /_cloud_connected(?:_\d+)?$/.test(x));
  });
}

export function describeLdataPanel(hass: HomeAssistant, panelId: string): LdataPanel {
  const dev = hass.devices?.[panelId];
  const ids = entitiesOf(hass, panelId);
  const panel: LdataPanel = {
    deviceId: panelId,
    name: dev?.name_by_user || dev?.name || t('Panel'),
    powerSource: 'none',
    breakers: [],
    daily: pick(ids, 'sensor', 'daily_consumption'),
    volts1: pick(ids, 'sensor', 'volts_leg_1'),
    volts2: pick(ids, 'sensor', 'volts_leg_2'),
    freq: pick(ids, 'sensor', 'frequency_leg_1'),
    watts1: pick(ids, 'sensor', 'watts_leg_1'),
    watts2: pick(ids, 'sensor', 'watts_leg_2'),
  };
  const panelWatts = ids.find((x) => x.startsWith('sensor.') && /_watts(?:_\d+)?$/.test(x) && !/_leg_\d/.test(x));
  if (panelWatts) {
    panel.power = panelWatts;
    panel.powerSource = 'panel';
  }
  for (const d of Object.values(hass.devices ?? {})) {
    if (d.via_device_id !== panelId) continue;
    const childIds = entitiesOf(hass, d.id);
    const status = pick(childIds, 'binary_sensor', 'status');
    const watts = childIds.find((x) => x.startsWith('sensor.') && /_watts(?:_\d+)?$/.test(x));
    const name = d.name_by_user || d.name || '';
    if (status) {
      const a = hass.states[status]?.attributes ?? {};
      panel.breakers.push({
        deviceId: d.id,
        name,
        power: watts,
        daily: pick(childIds, 'sensor', 'daily_consumption'),
        status,
        state: pick(childIds, 'sensor', 'breaker_state'),
        position: Number(a.position) || undefined,
        poles: Number(a.poles) || undefined,
        rating: Number(a.rating) || undefined,
      });
    } else if (watts && /grid/i.test(name)) {
      // LWHEM current transformer on the service entrance: the best whole-house figure.
      panel.power = watts;
      panel.powerSource = 'ct';
      panel.gridConsumption = childIds.find((x) => x.startsWith('sensor.') && /_consumption(?:_\d+)?$/.test(x) && !/daily/.test(x));
    }
  }
  return panel;
}

// ---- National Grid -----------------------------------------------------------

export type Fuel = 'electric' | 'gas';

export function findNgMeters(hass: HomeAssistant, fuel: Fuel): string[] {
  const devices = new Set<string>();
  for (const e of Object.values(hass.entities ?? {})) {
    if (e.platform === 'national_grid_us' && e.device_id) devices.add(e.device_id);
  }
  return [...devices].filter((id) => {
    const d = hass.devices?.[id];
    const text = `${d?.model ?? ''} ${d?.name ?? ''}`.toLowerCase();
    return !!d && text.includes(fuel) && text.includes('meter');
  });
}

/** "<acct>_<sp>" from the meter device identifier. */
export function ngMeterKey(hass: HomeAssistant, deviceId: string): string | undefined {
  const ident = hass.devices?.[deviceId]?.identifiers?.find(([domain]) => domain === 'national_grid_us');
  return ident?.[1];
}

export function ngStatId(key: string, series: string): string {
  return `national_grid_us:${key}_${series}`.toLowerCase();
}

/** Account-level device (bill amount, due date) for a meter. */
export function ngAccountDevice(hass: HomeAssistant, meterId: string): string | undefined {
  return hass.devices?.[meterId]?.via_device_id ?? undefined;
}

/**
 * Status for a meter National Grid only reads for the bill, from the account's Next Reading Date
 * sensor (YYYY-MM-DD): "Read monthly · next read Dec 19".
 */
export function nextReadText(nextRead?: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(nextRead ?? '');
  if (!m) return t('Read monthly · usage from bills');
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return t('Read monthly · next read {date}', { date: d.toLocaleDateString(locale(), { month: 'short', day: 'numeric' }) });
}
