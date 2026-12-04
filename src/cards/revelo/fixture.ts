import { demoDevice, type DemoEntity, type DemoFixture } from '../../shared/demo';
import type { StatRow } from '../../shared/stats';

/**
 * Simulated National Grid US account (virtitnerd/ha_nationalgrid, platform
 * `national_grid_us`) with electric + gas AMI meters, and a Leviton LDATA
 * panel (rwoldberg/ldata-ha, platform `ldata`) with named smart breakers.
 *
 * Options, for the other setups the cards meet:
 *  - `ami: false`: standard meters, read only for the bill. National Grid then imports no interval
 *    data, only the bills, spread evenly over each billing period's days.
 *  - `ldata: false`: no panel.
 *  - `vicare`: 'full' (burner, modulation and gas used today), 'burner' (a boiler that doesn't
 *    report its gas use) or 'none'.
 */
export interface EnergyOptions {
  ami?: boolean;
  ldata?: boolean;
  vicare?: 'full' | 'burner' | 'none';
}
const ACCT = '1234567890';
const NG_ELEC = 'demo_ng_electric';
const NG_GAS = 'demo_ng_gas';
const NG_ACCT = 'demo_ng_account';
const PANEL = 'demo_ldata_panel';
/** Price per kWh set for the panel's daily consumption in the Energy dashboard. */
const ENERGY_PRICE = 0.2911;

const BREAKERS: Array<[string, number, number, number, number]> = [
  // name, position, poles, rating, typical watts
  ['Furnace Blower', 1, 1, 15, 420],
  ['Kitchen Fridge', 2, 1, 20, 150],
  ['Heat Pump', 3, 2, 40, 1850],
  ['Dishwasher', 4, 1, 20, 0],
  ['Office', 6, 1, 15, 210],
  ['Living Room', 8, 1, 15, 95],
  ['Clothes Dryer', 9, 2, 30, 0],
  ['Water Heater', 10, 2, 30, 0],
  ['Basement Outlets', 12, 1, 20, 530],
];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_');

export function energyFixture(primary: 'electric' | 'gas' = 'electric', opts: EnergyOptions = {}): DemoFixture {
  const ami = opts.ami ?? true;
  const withPanel = opts.ldata ?? true;
  const vicareMode = opts.vicare ?? 'full';
  const meterType = ami ? 'AMI Smart Meter' : 'Standard Meter';
  const account = demoDevice(NG_ACCT, 'National Grid', '', `National Grid ${ACCT}`, {
    model: null,
    entry_type: 'service',
    identifiers: [['national_grid_us', ACCT]],
  });
  const elec = demoDevice(NG_ELEC, 'National Grid', `Electric ${meterType}`, `Electric Meter ${ACCT}-100`, {
    serial_number: '58213907',
    via_device_id: NG_ACCT,
    identifiers: [['national_grid_us', `${ACCT}_100`]],
  });
  const gas = demoDevice(NG_GAS, 'National Grid', `Gas ${meterType}`, `Gas Meter ${ACCT}-200`, {
    serial_number: '03017744',
    via_device_id: NG_ACCT,
    identifiers: [['national_grid_us', `${ACCT}_200`]],
  });
  const panel = demoDevice(PANEL, 'Leviton', 'DAU', 'Main Panel', { hw_version: 'LDATA' });
  const boiler = demoDevice('demo_vicare', 'Viessmann', 'E3 Vitodens 100 0421', 'Vitodens 100', { serial_number: '7735400000000000' });
  const vicareAll: DemoEntity[] = [
    { entity_id: 'binary_sensor.vitodens_100_burner', state: 'on', attributes: { friendly_name: 'Vitodens 100 Burner', device_class: 'running' }, reg: { device_id: 'demo_vicare', platform: 'vicare', translation_key: 'burner' } },
    { entity_id: 'sensor.vitodens_100_burner_modulation', state: '46', attributes: { friendly_name: 'Vitodens 100 Burner modulation', unit_of_measurement: '%', state_class: 'measurement' }, reg: { device_id: 'demo_vicare', platform: 'vicare', translation_key: 'burner_modulation' } },
    { entity_id: 'binary_sensor.vitodens_100_dhw_charging', state: 'off', attributes: { friendly_name: 'Vitodens 100 DHW charging', device_class: 'running' }, reg: { device_id: 'demo_vicare', platform: 'vicare', translation_key: 'domestic_hot_water_charging' } },
    { entity_id: 'sensor.vitodens_100_heating_gas_consumption_today', state: '4.6', attributes: { friendly_name: 'Vitodens 100 Heating gas consumption today', unit_of_measurement: 'm³', device_class: 'gas', state_class: 'total_increasing' }, reg: { device_id: 'demo_vicare', platform: 'vicare', translation_key: 'gas_consumption_heating_today' } },
    { entity_id: 'sensor.vitodens_100_dhw_gas_consumption_today', state: '0.8', attributes: { friendly_name: 'Vitodens 100 DHW gas consumption today', unit_of_measurement: 'm³', device_class: 'gas', state_class: 'total_increasing' }, reg: { device_id: 'demo_vicare', platform: 'vicare', translation_key: 'hotwater_gas_consumption_today' } },
  ];
  // A boiler that doesn't report its gas use has only the burner and its modulation.
  const vicare = vicareMode === 'none' ? [] : vicareMode === 'burner' ? vicareAll.filter((e) => !e.entity_id.includes('gas_consumption')) : vicareAll;
  const breakerDevices = BREAKERS.map(([name, pos]) =>
    demoDevice(`demo_breaker_${pos}`, 'Leviton', 'LB120-ST', name, { via_device_id: PANEL }),
  );

  const ng = (device: string, prefix: string, fuel: 'electric' | 'gas'): DemoEntity[] => {
    const unit = fuel === 'electric' ? 'kWh' : 'thm';
    const usage = fuel === 'electric' ? '742' : '78';
    const cost = fuel === 'electric' ? '213.48' : '121.06';
    const rate = fuel === 'electric' ? '0.2877' : '1.5521';
    const avg = fuel === 'electric' ? '23.9' : '2.5';
    return [
      { entity_id: `sensor.${prefix}_last_billing_usage`, state: usage, attributes: { unit_of_measurement: unit, device_class: 'energy', friendly_name: 'Last Billing Usage' }, reg: { device_id: device, translation_key: 'energy_usage' } },
      { entity_id: `sensor.${prefix}_last_billing_cost`, state: cost, attributes: { unit_of_measurement: 'USD', device_class: 'monetary', friendly_name: 'Last Billing Cost' }, reg: { device_id: device, translation_key: 'energy_cost' } },
      { entity_id: `sensor.${prefix}_avg_cost_per_unit`, state: rate, attributes: { unit_of_measurement: `USD/${unit}`, friendly_name: 'Avg Cost per Unit' }, reg: { device_id: device, translation_key: 'cost_per_unit' } },
      { entity_id: `sensor.${prefix}_last_bill_avg_daily_usage`, state: avg, attributes: { unit_of_measurement: unit, device_class: 'energy', friendly_name: 'Last Bill Avg Daily Usage' }, reg: { device_id: device, translation_key: 'last_bill_avg_daily_usage' } },
      { entity_id: `binary_sensor.${prefix}_smart_meter`, state: ami ? 'on' : 'off', attributes: { friendly_name: 'Smart Meter' }, reg: { device_id: device, translation_key: 'has_smart_meter', entity_category: 'diagnostic' } },
    ];
  };

  const ldata: DemoEntity[] = [
    ['watts', '0', 'W', 'power'],
    ['amps', '0', 'A', 'current'],
    ['watts_leg_1', '0', 'W', 'power'],
    ['watts_leg_2', '0', 'W', 'power'],
    ['volts_leg_1', '121.4', 'V', 'voltage'],
    ['volts_leg_2', '120.9', 'V', 'voltage'],
    ['frequency_leg_1', '60.00', 'Hz', 'frequency'],
    ['frequency_leg_2', '60.00', 'Hz', 'frequency'],
    ['daily_consumption', '14.62', 'kWh', 'energy'],
  ].map(([sfx, state, unit, dc]) => ({
    entity_id: `sensor.main_panel_${sfx}`,
    state,
    attributes: { unit_of_measurement: unit, device_class: dc, friendly_name: `Main Panel ${sfx.replace(/_/g, ' ')}` },
    reg: { device_id: PANEL, translation_key: undefined },
  }));
  ldata.push({ entity_id: 'binary_sensor.main_panel_cloud_connected', state: 'on', attributes: { device_class: 'connectivity' }, reg: { device_id: PANEL } });
  // The Energy dashboard prices the panel's daily kWh at a fixed rate and keeps its cost beside it (no device).
  ldata.push({
    entity_id: 'sensor.main_panel_daily_consumption_cost',
    state: (14.62 * ENERGY_PRICE).toFixed(2),
    attributes: { unit_of_measurement: 'USD', device_class: 'monetary', state_class: 'total', friendly_name: 'Main Panel daily consumption cost' },
    reg: { device_id: undefined, platform: 'energy' },
  });
  for (const [name, pos, poles, rating, w] of BREAKERS) {
    const s = slug(name);
    const dev = `demo_breaker_${pos}`;
    ldata.push(
      { entity_id: `binary_sensor.${s}_status`, state: 'on', attributes: { friendly_name: `${name} Status`, position: pos, poles, rating, model: 'LB120-ST', leg: String(1 + (Math.floor((pos - 1) / 2) % 2)) }, reg: { device_id: dev, entity_category: 'diagnostic' } },
      { entity_id: `sensor.${s}_watts`, state: String(w), attributes: { friendly_name: `${name} Watts`, unit_of_measurement: 'W', device_class: 'power' }, reg: { device_id: dev } },
      { entity_id: `sensor.${s}_daily_consumption`, state: (w / 400).toFixed(2), attributes: { friendly_name: `${name} Daily consumption`, unit_of_measurement: 'kWh', device_class: 'energy' }, reg: { device_id: dev } },
    );
  }

  const acctEntities: DemoEntity[] = [
    {
      entity_id: `sensor.national_grid_${ACCT}_current_bill`,
      state: '334.54',
      attributes: { unit_of_measurement: 'USD', device_class: 'monetary', due_date: isoDays(13), statement_date: isoDays(-8), status: 'UNPAID', total_due: 334.54 },
      reg: { device_id: NG_ACCT, translation_key: 'current_bill_amount' },
    },
    {
      entity_id: `sensor.national_grid_${ACCT}_next_reading_date`,
      state: isoDays(21),
      attributes: { device_class: 'date' },
      reg: { device_id: NG_ACCT, translation_key: 'next_reading_date', entity_category: 'diagnostic' },
    },
  ];

  const thermostat: DemoEntity = {
    entity_id: 'climate.hallway_thermostat',
    state: 'heat',
    attributes: { friendly_name: 'Furnace', hvac_action: 'heating', current_temperature: 67.5, temperature: 69, hvac_modes: ['off', 'heat'] },
    reg: { device_id: 'demo_thermostat', platform: 'ecobee' },
  };
  const entities = [
    thermostat,
    ...vicare,
    ...ng(NG_ELEC, `electric_meter_${ACCT}_100`, 'electric'),
    ...ng(NG_GAS, `gas_meter_${ACCT}_200`, 'gas'),
    ...acctEntities,
    ...(withPanel ? ldata : []),
  ].map((e) => ({ ...e, reg: { ...e.reg } }));

  let t = 0;
  return {
    platform: 'national_grid_us',
    device: primary === 'electric' ? elec : gas,
    extraDevices: [
      account,
      primary === 'electric' ? gas : elec,
      ...(withPanel ? [panel, ...breakerDevices] : []),
      ...(vicareMode === 'none' ? [] : [boiler]),
    ],
    entities: entities.map((e) => ({
      ...e,
      // LDATA entities belong to the ldata platform.
      reg: {
        ...e.reg,
        platform:
          e.reg?.platform ??
          (e.entity_id.includes('main_panel') || BREAKERS.some(([n]) => e.entity_id.includes(slug(n))) ? 'ldata' : 'national_grid_us'),
      },
    })),
    tick(ctx, dt) {
      t += dt;
      // Furnace cycles: ~40 s on, ~25 s off.
      const heating = t % 65 < 40;
      ctx.set('climate.hallway_thermostat', undefined, { hvac_action: heating ? 'heating' : 'idle' });
      // The boiler fires with the thermostat and modulates; hot water every few minutes.
      const dhw = t % 180 > 150;
      const firing = heating || dhw;
      const mod = firing ? (dhw ? 78 : 30 + 18 * Math.sin(t / 11) + 8) : 0;
      ctx.set('binary_sensor.vitodens_100_burner', firing ? 'on' : 'off');
      ctx.set('binary_sensor.vitodens_100_dhw_charging', dhw ? 'on' : 'off');
      ctx.set('sensor.vitodens_100_burner_modulation', mod.toFixed(0));
      if (firing) {
        const m3 = ((120000 * (mod / 100)) / 1037 / 35.3147 / 3600) * dt;
        const id = dhw ? 'sensor.vitodens_100_dhw_gas_consumption_today' : 'sensor.vitodens_100_heating_gas_consumption_today';
        ctx.set(id, (Number(ctx.get(id)?.state ?? 0) + m3).toFixed(3));
      }
      let total = 0;
      let leg1 = 0;
      let leg2 = 0;
      for (const [name, pos, poles, , base] of BREAKERS) {
        const s = slug(name);
        let w = base;
        if (name === 'Heat Pump') w = Math.sin(t / 50) > -0.2 ? 1700 + Math.sin(t / 3) * 120 : 0;
        if (name === 'Kitchen Fridge') w = Math.sin(t / 23) > 0 ? 145 + Math.random() * 10 : 4;
        if (name === 'Clothes Dryer') w = Math.sin(t / 37) > 0.55 ? 5200 + Math.random() * 80 : 0;
        if (name === 'Dishwasher') w = Math.sin(t / 29 + 1) > 0.7 ? 1150 : 2;
        if (name === 'Furnace Blower') w = 380 + Math.sin(t / 5) * 30;
        if (name === 'Office') w = 190 + Math.random() * 40;
        ctx.set(`sensor.${s}_watts`, w.toFixed(0));
        total += w;
        if (poles === 2) {
          leg1 += w / 2;
          leg2 += w / 2;
        } else if (Math.floor((pos - 1) / 2) % 2 === 0) leg1 += w;
        else leg2 += w;
      }
      ctx.set('sensor.main_panel_watts', total.toFixed(0));
      ctx.set('sensor.main_panel_watts_leg_1', leg1.toFixed(0));
      ctx.set('sensor.main_panel_watts_leg_2', leg2.toFixed(0));
      ctx.set('sensor.main_panel_amps', (total / 240).toFixed(1));
      ctx.set('sensor.main_panel_volts_leg_1', (121.2 + Math.sin(t / 7) * 0.4).toFixed(1));
      ctx.set('sensor.main_panel_volts_leg_2', (120.8 + Math.cos(t / 9) * 0.4).toFixed(1));
      const daily = Number(ctx.get('sensor.main_panel_daily_consumption')?.state ?? 0) + (total * dt) / 3_600_000;
      ctx.set('sensor.main_panel_daily_consumption', daily.toFixed(2));
      ctx.set('sensor.main_panel_daily_consumption_cost', (daily * ENERGY_PRICE).toFixed(2));
    },
    ws(_ctx, msg) {
      if (msg.type !== 'recorder/statistics_during_period') return undefined;
      const out: Record<string, StatRow[]> = {};
      const start = new Date(msg.start_time).getTime();
      const days = Math.max(1, Math.round((Date.now() - start) / 86_400_000));
      for (const id of msg.statistic_ids as string[]) {
        // the meters', the boiler's and the panel's: other fixtures answer for their own sensors
        if (!id.startsWith('national_grid_us:') && !id.startsWith('sensor.vitodens_100_') && !id.endsWith('_daily_consumption')) continue;
        // A standard meter has no interval data, only its bills.
        if (id.startsWith('national_grid_us:') && ami === id.includes('_billed_')) out[id] = [];
        else if (id.includes('_billed_')) out[id] = synthBills(id, start);
        else out[id] = synthStats(id, start, days);
      }
      return Object.keys(out).length ? out : undefined;
    },
  };
}

function isoDays(d: number): string {
  const x = new Date(Date.now() + d * 86_400_000);
  return x.toISOString().slice(0, 10);
}

/**
 * National Grid's billed statistics: each bill spread evenly over its days (readFromDate up to, not
 * including, readDate), one row per day at local midnight. The last reading was 9 days ago, and the
 * readings before it about a month apart.
 */
function synthBills(id: string, start: number): StatRow[] {
  const gas = id.includes('gas');
  const cost = id.endsWith('_cost');
  const reads: Date[] = [];
  let read = new Date();
  read.setHours(0, 0, 0, 0);
  read.setDate(read.getDate() - 9);
  for (let i = 0; i < 16; i++) {
    reads.unshift(new Date(read));
    read = new Date(read);
    read.setDate(read.getDate() - [30, 29, 32, 31][i % 4]);
  }
  const rows: StatRow[] = [];
  let sum = gas ? 3810 : 41260;
  for (let i = 0; i + 1 < reads.length; i++) {
    const from = reads[i];
    const to = reads[i + 1];
    const n = Math.round((to.getTime() - from.getTime()) / 86_400_000);
    // Season at the middle of the bill: 1 in mid-January, 0 in mid-July.
    const mid = new Date((from.getTime() + to.getTime()) / 2);
    const winter = (1 + Math.cos(((mid.getMonth() + mid.getDate() / 31 - 0.5) / 12) * 2 * Math.PI)) / 2;
    const perDay = gas ? 0.7 + 5.4 * winter : 19 + 7 * (1 - winter) * (1 - winter) + 3 * winter;
    const value = cost ? perDay * (gas ? 1.55 : 0.288) : perDay;
    for (let d = 0; d < n; d++) {
      const day = new Date(from);
      day.setDate(day.getDate() + d);
      sum += value;
      if (day.getTime() >= start) rows.push({ start: day.getTime(), end: day.getTime() + 86_400_000, change: value, sum });
    }
  }
  return rows;
}

function synthStats(id: string, start: number, days: number): StatRow[] {
  const rows: StatRow[] = [];
  if (id.startsWith('sensor.vitodens_100_')) {
    const dhw = id.includes('dhw');
    const day0 = new Date(start);
    day0.setHours(0, 0, 0, 0);
    let sum = 0;
    for (let i = 0; i < days + 1; i++) {
      const d = new Date(day0.getTime() + i * 86_400_000);
      if (d.getTime() > Date.now()) break;
      const seed = Math.sin(d.getDate() * 7.13) * 4375.5453;
      const noise = seed - Math.floor(seed);
      let change = dhw ? 0.6 + noise * 0.7 : 4.2 + noise * 7.5;
      if (d.toDateString() === new Date().toDateString()) change *= (new Date().getHours() + 1) / 24;
      sum += change;
      rows.push({ start: d.getTime(), end: d.getTime() + 86_400_000, change, sum });
    }
    return rows;
  }
  const gas = id.includes('gas');
  const interval = id.includes('interval');
  let sum = interval ? 0 : gas ? 4122 : 45210;
  const day0 = new Date(start);
  day0.setHours(0, 0, 0, 0);
  for (let i = 0; i < days + 1; i++) {
    const d = new Date(day0.getTime() + i * 86_400_000);
    const age = Math.floor((Date.now() - d.getTime()) / 86_400_000);
    // Verified AMI history lags ~2 days; the near-real-time interval series covers the gap.
    const isRecent = age < 2;
    if (interval !== isRecent) continue;
    if (gas && isRecent) continue;
    const seed = Math.sin(d.getDate() * 12.9898) * 43758.5453;
    const noise = seed - Math.floor(seed);
    let change = gas ? 1.6 + noise * 3.4 + (d.getDay() % 6 === 0 ? 1 : 0) : 17 + noise * 13 + (d.getDay() % 6 === 0 ? 5 : 0);
    if (age === 0) change *= (new Date().getHours() + new Date().getMinutes() / 60) / 24;
    sum += change;
    rows.push({ start: d.getTime(), end: d.getTime() + 86_400_000, change, sum });
  }
  return rows;
}
