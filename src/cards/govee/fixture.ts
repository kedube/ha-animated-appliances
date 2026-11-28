import { approach, demoDevice, type DemoFixture } from '../../shared/demo';

/**
 * Simulated Govee H7152 as exposed by lasswellt/govee-homeassistant
 * ("Govee Cloud Integration", platform `govee`), plus a companion smart plug
 * that reports power the way many users monitor the compressor.
 */
export function goveeFixture(): DemoFixture {
  const dev = 'demo_govee_h7152';
  const b = 'basement_dehumidifier';
  let pumpTimer = 0;
  return {
    platform: 'govee',
    device: demoDevice(dev, 'Govee', 'H7152', 'Basement Dehumidifier'),
    entities: [
      {
        entity_id: `humidifier.${b}`,
        state: 'on',
        attributes: {
          friendly_name: 'Basement Dehumidifier',
          device_class: 'dehumidifier',
          available_modes: ['low', 'medium', 'high', 'auto', 'dryer'],
          min_humidity: 30,
          max_humidity: 80,
          humidity: 45,
          mode: 'auto',
          supported_features: 1,
        },
        reg: { translation_key: 'govee_humidifier' },
      },
      {
        entity_id: `sensor.${b}_humidity`,
        state: '58.4',
        attributes: { friendly_name: 'Basement Dehumidifier Humidity', device_class: 'humidity', unit_of_measurement: '%', state_class: 'measurement' },
        reg: { translation_key: 'sensor_humidity' },
      },
      {
        entity_id: `sensor.${b}_temperature`,
        state: '64.2',
        attributes: { friendly_name: 'Basement Dehumidifier Temperature', device_class: 'temperature', unit_of_measurement: '°F', state_class: 'measurement' },
        reg: { translation_key: 'sensor_temperature' },
      },
      {
        entity_id: `sensor.${b}_mode`,
        state: 'pump',
        attributes: { friendly_name: 'Basement Dehumidifier Mode', device_class: 'enum', options: ['pump', 'tank'] },
        reg: { translation_key: 'govee_dehumidifier_mode' },
      },
      {
        entity_id: `binary_sensor.${b}_pump_state`,
        state: 'off',
        attributes: { friendly_name: 'Basement Dehumidifier Pump state', device_class: 'problem' },
        reg: { translation_key: 'govee_pump_state' },
      },
      {
        entity_id: `binary_sensor.${b}_water_tank_full`,
        state: 'off',
        attributes: { friendly_name: 'Basement Dehumidifier Water tank full', device_class: 'problem' },
        reg: { translation_key: 'govee_water_full' },
      },
      {
        entity_id: `button.${b}_clear_water_alert`,
        state: 'unknown',
        attributes: { friendly_name: 'Basement Dehumidifier Clear water alert' },
        reg: { translation_key: 'clear_water_full' },
      },
      {
        entity_id: `binary_sensor.${b}_connectivity`,
        state: 'on',
        attributes: { friendly_name: 'Basement Dehumidifier Connectivity', device_class: 'connectivity' },
        reg: { translation_key: 'device_connectivity', entity_category: 'diagnostic' },
      },
      // Companion smart plug (separate device in real life; same entity-id prefix).
      {
        entity_id: `sensor.${b}_power`,
        state: '512',
        attributes: { friendly_name: 'Basement Dehumidifier Power', device_class: 'power', unit_of_measurement: 'W', state_class: 'measurement' },
        reg: { device_id: 'demo_plug' },
      },
      {
        entity_id: `sensor.${b}_energy`,
        state: '412.7',
        attributes: { friendly_name: 'Basement Dehumidifier Energy', device_class: 'energy', unit_of_measurement: 'kWh', state_class: 'total_increasing' },
        reg: { device_id: 'demo_plug' },
      },
    ],
    service(ctx, domain, service, data) {
      const hum = `humidifier.${b}`;
      if (domain === 'humidifier') {
        if (service === 'turn_on') ctx.set(hum, 'on');
        else if (service === 'turn_off') ctx.set(hum, 'off');
        else if (service === 'toggle') ctx.set(hum, ctx.get(hum)?.state === 'on' ? 'off' : 'on');
        else if (service === 'set_mode') ctx.set(hum, 'on', { mode: data.mode });
        else if (service === 'set_humidity') ctx.set(hum, undefined, { humidity: Number(data.humidity) });
      }
      if (domain === 'button' && service === 'press') {
        ctx.set(`binary_sensor.${b}_water_tank_full`, 'off');
        ctx.set(data.entity_id, new Date().toISOString());
      }
      return true;
    },
    tick(ctx, dt) {
      const hum = ctx.get(`humidifier.${b}`);
      if (!hum) return;
      const full = ctx.get(`binary_sensor.${b}_water_tank_full`)?.state === 'on';
      const cur = Number(ctx.get(`sensor.${b}_humidity`)?.state ?? 58);
      const target = Number(hum.attributes.humidity ?? 45);
      const mode = hum.attributes.mode;
      const running = hum.state === 'on' && !full && (mode !== 'auto' || cur > target);
      const speed = mode === 'low' ? 0.6 : mode === 'high' || mode === 'dryer' ? 1.4 : 1;
      const next = approach(cur, running ? 30 : 64, running ? 0.06 * speed : 0.03, dt);
      if (Math.abs(next - cur) >= 0.1) ctx.set(`sensor.${b}_humidity`, next.toFixed(1));
      const watts = hum.state !== 'on' ? 0.8 : running ? 480 + speed * 40 + Math.random() * 20 : 46;
      ctx.set(`sensor.${b}_power`, watts.toFixed(0));
      pumpTimer += dt;
      if (pumpTimer > 3600) pumpTimer = 0;
    },
  };
}
