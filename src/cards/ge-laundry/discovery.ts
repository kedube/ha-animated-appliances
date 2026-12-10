import type { HomeAssistant } from '../../ha-types';
import type { RoleSpec, RoleSpecs } from '../../shared/discovery';
import type { Kind } from './model';

/**
 * Every entity the GE Home (SmartHQ) integration gives a washer or a dryer.
 * Each is found by the end of its entity id (the integration names them
 * "<identifier> <ERD name>", with no translation keys), or by its name.
 */
export type Role =
  // both
  | 'machine'
  | 'cycle'
  | 'sub'
  | 'remaining'
  | 'delay'
  | 'end'
  | 'door'
  | 'remote'
  | 'start'
  | 'sabbath'
  | 'clock'
  | 'energy'
  | 'energy_wh'
  | 'power'
  | 'hot_water'
  | 'cold_water'
  | 'gas'
  | 'gas_type'
  | 'demand'
  // washer
  | 'lock'
  | 'soil'
  | 'wash_temp'
  | 'spin'
  | 'rinse'
  | 'timesaver'
  | 'powersteam'
  | 'prewash'
  | 'tumblecare'
  | 'tank'
  | 'tank_selected'
  | 'loads_left'
  | 'dispense_tank'
  // dryer
  | 'vent'
  | 'dryness'
  | 'dryness_new'
  | 'dry_temp'
  | 'dry_temp_new'
  | 'tumble'
  | 'wrinkle'
  | 'washerlink'
  | 'level_disabled'
  | 'sheet_config'
  | 'sheets'
  | 'ecodry';

const PLATFORMS = ['ge_home'];

export const WASHER_TYPE = 'ge-gfw650-washer-card';
export const DRYER_TYPE = 'ge-gfd65-dryer-card';

/** A role by the end of its entity id (and its name, for one renamed). */
const by = (domains: string[], suffix: string, extra: Partial<RoleSpec> = {}): RoleSpec => ({
  domains,
  platforms: PLATFORMS,
  patterns: [new RegExp(`_${suffix}$`)],
  names: [new RegExp(`\\b${suffix.replace(/_/g, ' ')}$`, 'i')],
  ...extra,
});

export const LAUNDRY_ROLES: RoleSpecs<Role> = {
  machine: by(['sensor'], 'laundry_machine_state'),
  cycle: by(['sensor'], 'laundry_cycle'),
  sub: by(['sensor'], 'laundry_sub_cycle'),
  remaining: by(['sensor'], 'laundry_time_remaining'),
  delay: by(['sensor'], 'laundry_delay_time_remaining'),
  end: by(['binary_sensor'], 'laundry_end_of_cycle'),
  door: by(['binary_sensor'], 'laundry_door', { deviceClasses: ['door'] }),
  remote: by(['binary_sensor'], 'laundry_remote_status'),
  start: by(['button'], 'start_cycle'),
  sabbath: by(['switch'], 'sabbath_mode'),
  clock: by(['sensor'], 'clock_time'),
  energy: by(['sensor'], 'resource_cumulative_energy'),
  energy_wh: by(['sensor'], 'resource_cumulative_energy_wh'),
  power: by(['sensor'], 'resource_dsm_power_usage_instantaneous_power_w'),
  hot_water: { ...by(['sensor'], 'resource_cumulative_hot_water_liters'), patterns: [/_resource_cumulative_hot_water_(liters|ml)$/] },
  cold_water: { ...by(['sensor'], 'resource_cumulative_cold_water_liters'), patterns: [/_resource_cumulative_cold_water_(liters|ml)$/] },
  gas: by(['sensor'], 'resource_cumulative_gas_cubic_feet'),
  gas_type: by(['sensor'], 'resource_gas_type'),
  demand: by(['sensor'], 'resource_demand_response_state'),
  lock: by(['binary_sensor'], 'laundry_washer_door_lock'),
  soil: by(['sensor'], 'laundry_washer_soil_level'),
  wash_temp: by(['sensor'], 'laundry_washer_washtemp_level'),
  spin: by(['sensor'], 'laundry_washer_spintime_level'),
  rinse: by(['sensor'], 'laundry_washer_rinse_option'),
  timesaver: by(['binary_sensor'], 'laundry_washer_timesaver'),
  powersteam: by(['binary_sensor'], 'laundry_washer_powersteam'),
  prewash: by(['binary_sensor'], 'laundry_washer_prewash'),
  tumblecare: by(['binary_sensor'], 'laundry_washer_tumblecare'),
  tank: by(['sensor'], 'laundry_washer_tank_status'),
  tank_selected: by(['sensor'], 'laundry_washer_tank_selected'),
  loads_left: by(['sensor'], 'laundry_washer_smart_dispense_loads_left'),
  dispense_tank: by(['sensor'], 'laundry_washer_smart_dispense_tank_status'),
  vent: by(['binary_sensor'], 'laundry_dryer_blocked_vent_fault'),
  dryness: by(['sensor'], 'laundry_dryer_dryness_level'),
  dryness_new: by(['sensor'], 'laundry_dryer_drynessnew_level'),
  dry_temp: by(['sensor'], 'laundry_dryer_temperature_option'),
  dry_temp_new: by(['sensor'], 'laundry_dryer_temperaturenew_option'),
  tumble: by(['sensor'], 'laundry_dryer_tumble_status'),
  wrinkle: by(['sensor'], 'laundry_dryer_extended_tumble_option_selection'),
  washerlink: by(['binary_sensor'], 'laundry_dryer_washerlink_status'),
  level_disabled: by(['binary_sensor'], 'laundry_dryer_level_sensor_disabled'),
  sheet_config: by(['sensor'], 'laundry_dryer_sheet_usage_configuration'),
  sheets: by(['sensor'], 'laundry_dryer_sheet_inventory'),
  ecodry: by(['sensor'], 'laundry_dryer_ecodry_option_selection'),
};

/**
 * The integration's washers or dryers: devices with its laundry entities, a
 * washer's (laundry_washer_…) or a dryer's (laundry_dryer_…) and not both (a
 * combination washer-dryer), GE's GFW650/GFD65 first.
 */
export function findLaundry(h: HomeAssistant, kind: Kind): string[] {
  const seen = new Map<string, { washer: boolean; dryer: boolean; laundry: boolean }>();
  for (const reg of Object.values(h.entities ?? {})) {
    if (!reg.device_id || reg.platform !== 'ge_home') continue;
    const o = reg.entity_id.split('.', 2)[1] ?? '';
    const s = seen.get(reg.device_id) ?? { washer: false, dryer: false, laundry: false };
    if (/_laundry_washer_/.test(o)) s.washer = true;
    if (/_laundry_dryer_/.test(o)) s.dryer = true;
    if (/_laundry_machine_state$/.test(o)) s.laundry = true;
    seen.set(reg.device_id, s);
  }
  const model = (id: string) => (h.devices?.[id]?.model ?? '').toLowerCase();
  const name = (id: string) => `${h.devices?.[id]?.name ?? ''}`.toLowerCase();
  const out: string[] = [];
  for (const [id, s] of seen) {
    if (!s.laundry) continue;
    const isW = s.washer && !s.dryer;
    const isD = s.dryer && !s.washer;
    // a device whose options didn't come through: by its name ("GE Washer …") or model
    const guessW = !s.washer && !s.dryer && (/\bwasher\b/.test(name(id)) || /^[a-z]{0,2}[ft]w/.test(model(id))) && !/dryer/.test(name(id));
    const guessD = !s.washer && !s.dryer && (/\bdryer\b/.test(name(id)) || /^[a-z]{0,2}[ft]d/.test(model(id))) && !/washer/.test(name(id));
    if (kind === 'washer' ? isW || guessW : isD || guessD) out.push(id);
  }
  const exact = kind === 'washer' ? /^gfw65/ : /^gfd65/;
  return out.sort((a, b) => Number(exact.test(model(b))) - Number(exact.test(model(a))));
}
