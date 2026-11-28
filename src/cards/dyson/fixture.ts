import { approach, demoDevice, type DemoFixture } from '../../shared/demo';
import type { StatRow } from '../../shared/stats';

/** Hourly PM2.5 for the last day: low overnight, a breakfast and a dinner bump, cleaned down by the purifier. */
function pmHistory(hours: number, from: number): StatRow[] {
  const rows: StatRow[] = [];
  for (let i = 0; i < hours; i++) {
    const start = from + i * 3_600_000;
    const h = new Date(start).getHours();
    const bump = (at: number, peak: number, width: number) => peak * Math.exp(-(((h - at + 24) % 24) ** 2) / (2 * width * width));
    const mean = 4 + bump(7.5, 9, 1.2) + bump(18.5, 22, 1.4) + 1.5 * Math.sin(start / 5_000_000);
    rows.push({ start, end: start + 3_600_000, mean: Math.max(1.5, mean) });
  }
  return rows;
}

/**
 * Simulated Dyson Pure Cool Tower (TP04, type 438) as exposed by cmgrayb/hass-dyson.
 *  - default: the card works out the AQI from PM2.5/PM10, and outdoor air comes from a WAQI station.
 *  - `cloud`: hass-dyson signed in to the Dyson cloud, so the purifier carries its own Air Quality Index,
 *    Dominant Pollutant and Outdoor AQI sensors, and there is no other air-quality integration.
 */
export function dysonFixture(opts: { cloud?: boolean } = {}): DemoFixture {
  const b = 'living_room_purifier';
  const fan = `fan.${b}`;
  const spans: Record<string, number> = { '45°': 45, '90°': 90, '180°': 180, '350°': 350 };
  let pm = 18;
  const waqi: DemoFixture['entities'] = [
    {
      entity_id: 'sensor.neighbourhood_air_quality_index',
      state: '42',
      attributes: { friendly_name: 'Neighbourhood Air quality index', device_class: 'aqi', state_class: 'measurement' },
      reg: { device_id: 'demo_waqi_station', platform: 'waqi', translation_key: 'air_quality' },
    },
    {
      entity_id: 'sensor.neighbourhood_dominant_pollutant',
      state: 'o3',
      attributes: { friendly_name: 'Neighbourhood Dominant pollutant', device_class: 'enum', options: ['co', 'no2', 'o3', 'so2', 'pm10', 'pm25'] },
      reg: { device_id: 'demo_waqi_station', platform: 'waqi', translation_key: 'dominant_pollutant' },
    },
  ];
  // hass-dyson's own index uses Dyson's bands (Good, Fair, Poor…) over PM2.5, PM10, VOC, NO₂ and HCHO.
  const cloud: DemoFixture['entities'] = [
    {
      entity_id: `sensor.${b}_air_quality_index`,
      state: '62',
      attributes: { friendly_name: 'Living Room Purifier Air Quality Index', device_class: 'aqi', state_class: 'measurement', category: 'Fair', dominant_pollutants: ['VOC'] },
      reg: { translation_key: 'aqi' },
    },
    {
      entity_id: `sensor.${b}_dominant_pollutant`,
      state: 'VOC',
      attributes: { friendly_name: 'Living Room Purifier Dominant Pollutant' },
      reg: { translation_key: 'dominant_pollutant' },
    },
    {
      entity_id: `sensor.${b}_outdoor_aqi`,
      state: '38',
      attributes: {
        friendly_name: 'Living Room Purifier Outdoor AQI',
        device_class: 'aqi',
        state_class: 'measurement',
        aqi_name: 'Good',
        aqi_description: 'Air quality is good',
        pm2_5: 6,
        pm10: 11,
        no2: 9,
        location: 'Springfield',
      },
      reg: { translation_key: 'outdoor_aqi' },
    },
  ];
  return {
    platform: 'hass_dyson',
    device: demoDevice('demo_dyson_tp04', 'Dyson', '438', 'Living Room Purifier', { sw_version: '0.21.0' }),
    // An outdoor air-quality station from another integration (WAQI), which the card finds by itself.
    extraDevices: opts.cloud ? [] : [demoDevice('demo_waqi_station', 'World Air Quality Index Project', 'Station', 'Neighbourhood air quality')],
    entities: [
      ...(opts.cloud ? cloud : waqi),
      {
        entity_id: fan,
        state: 'on',
        attributes: {
          friendly_name: 'Living Room Purifier',
          percentage: 40,
          percentage_step: 10,
          preset_mode: 'auto',
          preset_modes: ['auto', 'manual'],
          oscillating: true,
          direction: 'forward',
          supported_features: 63,
          angle_low: 135,
          angle_high: 225,
          oscillation_span: 90,
          night_mode: false,
          auto_mode: true,
          sleep_timer: 0,
          fan_speed_setting: 'AUTO',
        },
        reg: { translation_key: 'dyson_fan' },
      },
      ...(
        [
          ['pm25', 'pm2_5', '12', 'µg/m³', 'pm25'],
          ['pm10', 'pm10', '16', 'µg/m³', 'pm10'],
          ['voc', 'voc', '0.18', 'mg/m³', 'volatile_organic_compounds'],
          ['no2', 'no2', '3', 'µg/m³', 'nitrogen_dioxide'],
          ['temperature', 'temperature', '71.2', '°F', 'temperature'],
          ['humidity', 'humidity', '41', '%', 'humidity'],
        ] as const
      ).map(([key, suffix, state, unit, dc]) => ({
        entity_id: `sensor.${b}_${suffix}`,
        state,
        attributes: { friendly_name: `Living Room Purifier ${key}`, unit_of_measurement: unit, device_class: dc, state_class: 'measurement' },
        reg: { translation_key: key },
      })),
      {
        entity_id: `sensor.${b}_air_quality_category`,
        state: 'Good',
        attributes: { friendly_name: 'Living Room Purifier Air quality category' },
        reg: { translation_key: 'aqi_category' },
      },
      {
        entity_id: `sensor.${b}_hepa_filter_life`,
        state: '78',
        attributes: { friendly_name: 'Living Room Purifier HEPA filter life', unit_of_measurement: '%' },
        reg: { translation_key: 'hepa_filter_life', entity_category: 'diagnostic' },
      },
      {
        entity_id: `sensor.${b}_carbon_filter_life`,
        state: '64',
        attributes: { friendly_name: 'Living Room Purifier Carbon filter life', unit_of_measurement: '%' },
        reg: { translation_key: 'carbon_filter_life', entity_category: 'diagnostic' },
      },
      {
        entity_id: `switch.${b}_night_mode`,
        state: 'off',
        attributes: { friendly_name: 'Living Room Purifier Night mode' },
        reg: { translation_key: 'night_mode' },
      },
      {
        entity_id: `switch.${b}_continuous_monitoring`,
        state: 'on',
        attributes: { friendly_name: 'Living Room Purifier Continuous monitoring' },
        reg: { translation_key: 'continuous_monitoring', entity_category: 'config' },
      },
      {
        entity_id: `select.${b}_oscillation`,
        state: '90°',
        attributes: { friendly_name: 'Living Room Purifier Oscillation', options: ['45°', '90°', '180°', '350°', 'Custom'] },
        reg: { translation_key: 'oscillation_mode' },
      },
      {
        entity_id: `number.${b}_sleep_timer`,
        state: '0',
        attributes: { friendly_name: 'Living Room Purifier Sleep timer', min: 0, max: 540, step: 15, unit_of_measurement: 'min' },
        reg: { translation_key: 'sleep_timer' },
      },
      {
        entity_id: `binary_sensor.${b}_filter_replacement`,
        state: 'off',
        attributes: { friendly_name: 'Living Room Purifier Filter replacement', device_class: 'problem' },
        reg: { translation_key: 'filter_replacement' },
      },
    ],
    service(ctx, domain, service, data) {
      const id = data.entity_id as string;
      if (domain === 'fan') {
        const a = ctx.get(fan)?.attributes ?? {};
        if (service === 'turn_on') ctx.set(fan, 'on', data.percentage ? { percentage: data.percentage } : undefined);
        else if (service === 'turn_off') ctx.set(fan, 'off');
        else if (service === 'toggle') ctx.set(fan, ctx.get(fan)?.state === 'on' ? 'off' : 'on');
        else if (service === 'set_percentage') {
          if (Number(data.percentage) === 0) ctx.set(fan, 'off');
          else ctx.set(fan, 'on', { percentage: Number(data.percentage), preset_mode: 'manual', auto_mode: false, fan_speed_setting: String(Math.round(Number(data.percentage) / 10)).padStart(4, '0') });
        } else if (service === 'set_preset_mode') {
          ctx.set(fan, 'on', { preset_mode: data.preset_mode, auto_mode: data.preset_mode === 'auto' });
        } else if (service === 'oscillate') ctx.set(fan, undefined, { oscillating: !!data.oscillating });
        else if (service === 'set_direction') ctx.set(fan, undefined, { direction: data.direction });
        void a;
      }
      if (domain === 'select' && service === 'select_option') {
        ctx.set(id, String(data.option));
        const span = spans[data.option];
        if (span) ctx.set(fan, undefined, { oscillating: true, oscillation_span: span, angle_low: 180 - span / 2, angle_high: 180 + span / 2 });
      }
      if (domain === 'switch') {
        const next = service === 'turn_on' ? 'on' : service === 'turn_off' ? 'off' : ctx.get(id)?.state === 'on' ? 'off' : 'on';
        ctx.set(id, next);
        if (id.endsWith('night_mode')) ctx.set(fan, undefined, { night_mode: next === 'on' });
      }
      if (domain === 'number' && service === 'set_value') {
        ctx.set(id, String(data.value));
        if (id.endsWith('sleep_timer')) ctx.set(fan, undefined, { sleep_timer: Number(data.value) });
      }
      return true;
    },
    ws(_ctx, msg) {
      if (msg.type !== 'recorder/statistics_during_period') return undefined;
      const id = `sensor.${b}_pm2_5`;
      // Leave other sensors' statistics to the fixtures that own them.
      if (!(msg.statistic_ids as string[]).includes(id)) return undefined;
      const from = new Date(msg.start_time).getTime();
      const hours = Math.max(0, Math.floor((Date.now() - from) / 3_600_000));
      return { [id]: pmHistory(hours, from) };
    },
    tick(ctx, dt) {
      const f = ctx.get(fan);
      if (!f) return;
      const on = f.state === 'on';
      const auto = f.attributes.preset_mode === 'auto';
      const pct = Number(f.attributes.percentage ?? 40);
      // Air slowly dirties when idle and cleans faster at higher speeds.
      const clean = on ? pct / 100 : 0;
      pm = approach(pm, on ? 2 + (1 - clean) * 6 : 28, on ? 0.12 + clean * 0.5 : 0.05, dt);
      ctx.set(`sensor.${b}_pm2_5`, String(Math.round(pm)));
      ctx.set(`sensor.${b}_pm10`, String(Math.round(pm * 1.4)));
      const cat = pm <= 35 ? 'Good' : pm <= 53 ? 'Fair' : pm <= 70 ? 'Poor' : 'Very Poor';
      ctx.set(`sensor.${b}_air_quality_category`, cat);
      if (on && auto) {
        const want = Math.min(100, Math.max(10, Math.round(pm / 5) * 10 + 10));
        if (want !== pct) ctx.set(fan, undefined, { percentage: want });
      }
    },
  };
}
