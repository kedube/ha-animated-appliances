import { approach, demoDevice, type DemoFixture } from '../../shared/demo';

/** Simulated Levoit Classic 300S exactly as the HA core `vesync` integration exposes it. */
export function levoitFixture(): DemoFixture {
  const dev = 'demo_levoit_300s';
  const base = 'bedroom_humidifier';
  return {
    platform: 'vesync',
    device: demoDevice(dev, 'VeSync', 'Classic300S', 'Bedroom Humidifier', { sw_version: '1.0.07' }),
    entities: [
      {
        entity_id: `humidifier.${base}`,
        state: 'on',
        attributes: {
          friendly_name: 'Bedroom Humidifier',
          available_modes: ['auto', 'normal', 'sleep'],
          min_humidity: 30,
          max_humidity: 80,
          current_humidity: 41,
          humidity: 50,
          mode: 'auto',
          supported_features: 1,
          device_class: 'humidifier',
        },
        reg: { translation_key: 'vesync' },
      },
      {
        entity_id: `number.${base}_mist_level`,
        state: '5',
        attributes: { friendly_name: 'Bedroom Humidifier Mist level', min: 1, max: 9, step: 1, mode: 'slider' },
        reg: { translation_key: 'mist_level' },
      },
      {
        entity_id: `select.${base}_night_light_level`,
        state: 'off',
        attributes: { friendly_name: 'Bedroom Humidifier Night light level', options: ['bright', 'dim', 'off'] },
        reg: { translation_key: 'night_light_level', entity_category: 'config' },
      },
      {
        entity_id: `switch.${base}_display`,
        state: 'on',
        attributes: { friendly_name: 'Bedroom Humidifier Display' },
        reg: { translation_key: 'display', entity_category: 'config' },
      },
      {
        entity_id: `switch.${base}_auto_off`,
        state: 'off',
        attributes: { friendly_name: 'Bedroom Humidifier Auto Off' },
        reg: { translation_key: 'auto_off_config', entity_category: 'config' },
      },
      {
        entity_id: `binary_sensor.${base}_low_water`,
        state: 'off',
        attributes: { friendly_name: 'Bedroom Humidifier Low water', device_class: 'problem' },
        reg: { translation_key: 'water_lacks' },
      },
      {
        entity_id: `binary_sensor.${base}_water_tank_lifted`,
        state: 'off',
        attributes: { friendly_name: 'Bedroom Humidifier Water tank lifted', device_class: 'problem' },
        reg: { translation_key: 'water_tank_lifted' },
      },
      {
        entity_id: `sensor.${base}_humidity`,
        state: '41',
        attributes: {
          friendly_name: 'Bedroom Humidifier Humidity',
          device_class: 'humidity',
          unit_of_measurement: '%',
          state_class: 'measurement',
        },
      },
    ],
    service(ctx, domain, service, data) {
      const id = data.entity_id as string;
      const hum = `humidifier.${base}`;
      if (domain === 'humidifier') {
        if (service === 'turn_on') ctx.set(hum, 'on');
        else if (service === 'turn_off') ctx.set(hum, 'off');
        else if (service === 'toggle') ctx.set(hum, ctx.get(hum)?.state === 'on' ? 'off' : 'on');
        else if (service === 'set_mode') {
          ctx.set(hum, 'on', { mode: data.mode });
          if (data.mode === 'sleep') ctx.set(`switch.${base}_display`, 'off');
          else ctx.set(`switch.${base}_display`, 'on');
        } else if (service === 'set_humidity') ctx.set(hum, undefined, { humidity: Number(data.humidity) });
        return true;
      }
      if (domain === 'number' && service === 'set_value') ctx.set(id, String(data.value));
      if (domain === 'select' && service === 'select_option') ctx.set(id, String(data.option));
      if (domain === 'switch') ctx.set(id, service === 'turn_on' ? 'on' : service === 'turn_off' ? 'off' : ctx.get(id)?.state === 'on' ? 'off' : 'on');
      return true;
    },
    tick(ctx, dt) {
      const hum = ctx.get(`humidifier.${base}`);
      if (!hum) return;
      const cur = Number(hum.attributes.current_humidity ?? 41);
      const target = Number(hum.attributes.humidity ?? 50);
      const on = hum.state === 'on' && ctx.get(`binary_sensor.${base}_low_water`)?.state !== 'on';
      const level = Number(ctx.get(`number.${base}_mist_level`)?.state ?? 5);
      // Humidity drifts toward target while running, decays slowly when off.
      const goal = on ? (hum.attributes.mode === 'auto' ? target : 38 + level * 3) : 36;
      const next = approach(cur, goal, on ? 0.05 + level * 0.012 : 0.02, dt);
      if (Math.round(next * 10) !== Math.round(cur * 10)) {
        const shown = Math.round(next);
        ctx.set(`humidifier.${base}`, undefined, { current_humidity: Math.round(next * 10) / 10 });
        ctx.set(`sensor.${base}_humidity`, String(shown));
      }
    },
  };
}
