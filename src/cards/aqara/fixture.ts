import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';

/**
 * Simulated Aqara water leak sensors, as Home Assistant's integrations expose
 * them. Leaks come and go on a schedule: water arrives, stays a while, then is
 * wiped up and the sensor reports dry again.
 *
 * ZHA (quirk zhaquirks.xiaomi.aqara.wleak_aq1): the IAS-zone moisture sensor
 * is the device's primary entity, so it has no suffix on pairings since HA
 * 2025.3; battery % carries the cell voltage as an attribute (linear 2.82 →
 * 3.10 V); the device temperature is the chip's; RSSI/LQI are disabled by
 * default. No last-seen entity.
 */
export function aqaraZhaFixture(): DemoFixture {
  const dev = 'demo_aqara_leak_zha';
  const b = 'kitchen_sink_leak_sensor';
  const name = 'Kitchen Sink Leak Sensor';
  return {
    platform: 'zha',
    device: demoDevice(dev, 'LUMI', 'lumi.sensor_wleak.aq1', 'LUMI lumi.sensor_wleak.aq1', {
      name_by_user: name,
      sw_version: '0x00000005',
      identifiers: [['zha', '00:15:8d:00:02:4a:7b:19']],
    }),
    entities: [
      { entity_id: `binary_sensor.${b}`, state: 'off', attributes: { friendly_name: name, device_class: 'moisture' }, reg: { name: null } },
      {
        entity_id: `sensor.${b}_battery`,
        state: '77',
        attributes: {
          friendly_name: `${name} Battery`,
          device_class: 'battery',
          unit_of_measurement: '%',
          state_class: 'measurement',
          battery_size: 'CR2032',
          battery_quantity: 1,
          battery_voltage: 3.035,
        },
        reg: { entity_category: 'diagnostic' },
      },
      {
        entity_id: `sensor.${b}_device_temperature`,
        state: '70',
        attributes: { friendly_name: `${name} Device temperature`, device_class: 'temperature', unit_of_measurement: '°F', state_class: 'measurement' },
        reg: { translation_key: 'device_temperature', entity_category: 'diagnostic' },
      },
      {
        entity_id: `button.${b}_identify`,
        state: 'unknown',
        attributes: { friendly_name: `${name} Identify`, device_class: 'identify' },
        reg: { entity_category: 'diagnostic' },
      },
      {
        entity_id: `update.${b}_firmware`,
        state: 'off',
        attributes: { friendly_name: `${name} Firmware`, device_class: 'firmware', installed_version: '0x00000005', latest_version: '0x00000005' },
        reg: { entity_category: 'config' },
      },
    ],
    service: (ctx, domain, service, data) => pressIdentify(ctx, domain, service, data),
    tick: leakSchedule({
      leak: `binary_sensor.${b}`,
      wetFrom: 22,
      wetFor: 46,
      period: 110,
      checkIn: (ctx, t) => {
        // The hourly heartbeat: battery and temperature are re-reported (the demo compresses an hour to a minute).
        const v = 3.035 - 0.004 * Math.sin(t / 40);
        ctx.set(`sensor.${b}_battery`, String(Math.round(((v - 2.82) / 0.28) * 100)), { battery_voltage: Math.round(v * 1000) / 1000 });
        ctx.set(`sensor.${b}_device_temperature`, String(Math.round(70 + Math.sin(t / 90))));
      },
    }),
  };
}

/**
 * Zigbee2MQTT (device SJCGQ11LM, vendor Aqara) through MQTT discovery: entity
 * ids are the friendly name plus the exposed property. linkquality and
 * last_seen are disabled by default; enabled here, as many users do.
 */
export function aqaraZ2mFixture(): DemoFixture {
  const dev = 'demo_aqara_leak_z2m';
  const b = 'laundry_leak_sensor';
  const name = 'Laundry Leak Sensor';
  /** One exposed property: `binary:` marks a binary sensor; `label` is Zigbee2MQTT's entity name. */
  const ent = (sfx: string, label: string, state: string, attrs: Record<string, unknown>, diag = true): DemoEntity => ({
    entity_id: `${sfx.startsWith('binary:') ? 'binary_sensor' : 'sensor'}.${b}_${sfx.replace('binary:', '')}`,
    state,
    attributes: { friendly_name: `${name} ${label}`, ...attrs },
    reg: diag ? { entity_category: 'diagnostic' } : {},
  });
  return {
    platform: 'mqtt',
    device: demoDevice(dev, 'Aqara', 'Water leak sensor', name, {
      model_id: 'SJCGQ11LM',
      sw_version: null,
      identifiers: [['mqtt', 'zigbee2mqtt_0x00158d0002c4f1a2']],
    }),
    entities: [
      ent('binary:water_leak', 'Water leak', 'off', { device_class: 'moisture' }, false),
      ent('battery', 'Battery', '91', { device_class: 'battery', unit_of_measurement: '%', state_class: 'measurement' }),
      ent('binary:battery_low', 'Battery low', 'off', { device_class: 'battery' }),
      ent('voltage', 'Voltage', '2985', { device_class: 'voltage', unit_of_measurement: 'mV', state_class: 'measurement' }),
      ent('device_temperature', 'Device temperature', '68', { device_class: 'temperature', unit_of_measurement: '°F', state_class: 'measurement' }),
      ent('linkquality', 'Linkquality', '132', { unit_of_measurement: 'lqi', state_class: 'measurement', icon: 'mdi:signal' }),
      ent('last_seen', 'Last seen', new Date(Date.now() - 140_000).toISOString(), { device_class: 'timestamp' }),
    ],
    tick: leakSchedule({
      leak: `binary_sensor.${b}_water_leak`,
      wetFrom: 70,
      wetFor: 40,
      period: 130,
      onReport: (ctx) => {
        ctx.set(`sensor.${b}_last_seen`, new Date().toISOString());
        ctx.set(`sensor.${b}_linkquality`, String(118 + Math.round(Math.random() * 30)));
      },
      checkIn: (ctx) => ctx.set(`sensor.${b}_last_seen`, new Date().toISOString()),
    }),
  };
}

/**
 * Through an Aqara hub's Matter bridge, some firmware shows the leak sensor as
 * a contact sensor: a `door` binary sensor that reads closed (off) when wet.
 * Used with `invert: true`.
 */
export function aqaraMatterFixture(): DemoFixture {
  const dev = 'demo_aqara_leak_matter';
  const b = 'bathroom_leak_sensor';
  const name = 'Bathroom Leak Sensor';
  return {
    platform: 'matter',
    device: demoDevice(dev, 'Aqara', 'Water Leak Sensor T1', name, { via_device_id: null }),
    entities: [
      { entity_id: `binary_sensor.${b}_door`, state: 'on', attributes: { friendly_name: `${name} Door`, device_class: 'door' } },
      {
        entity_id: `sensor.${b}_battery`,
        state: '64',
        attributes: { friendly_name: `${name} Battery`, device_class: 'battery', unit_of_measurement: '%', state_class: 'measurement' },
        reg: { entity_category: 'diagnostic', translation_key: 'battery' },
      },
      {
        entity_id: `sensor.${b}_battery_voltage`,
        state: '2.96',
        attributes: { friendly_name: `${name} Battery voltage`, device_class: 'voltage', unit_of_measurement: 'V', state_class: 'measurement' },
        reg: { entity_category: 'diagnostic', translation_key: 'battery_voltage' },
      },
      {
        entity_id: `button.${b}_identify`,
        state: 'unknown',
        attributes: { friendly_name: `${name} Identify`, device_class: 'identify' },
        reg: { entity_category: 'config' },
      },
    ],
    service: (ctx, domain, service, data) => pressIdentify(ctx, domain, service, data),
  };
}

/** A button press only records when it happened (the button's state is the timestamp). */
function pressIdentify(ctx: DemoCtx, domain: string, service: string, data: Record<string, any>): boolean {
  if (domain === 'button' && service === 'press') ctx.set(data.entity_id, new Date().toISOString());
  return true;
}

/** Wet for `wetFor` s starting `wetFrom` s into every `period`; reports the change immediately, like the real sensor. */
function leakSchedule(o: {
  leak: string;
  wetFrom: number;
  wetFor: number;
  period: number;
  onReport?: (ctx: DemoCtx) => void;
  checkIn?: (ctx: DemoCtx, t: number) => void;
}): (ctx: DemoCtx, dt: number) => void {
  let t = 0;
  let beat = 0;
  return (ctx, dt) => {
    t += dt;
    const phase = t % o.period;
    const wet = phase >= o.wetFrom && phase < o.wetFrom + o.wetFor;
    const cur = ctx.get(o.leak)?.state;
    if (cur === 'on' || cur === 'off') {
      const next = wet ? 'on' : 'off';
      if (next !== cur) {
        ctx.set(o.leak, next);
        o.onReport?.(ctx);
      }
    }
    beat += dt;
    if (beat >= 60) {
      beat = 0;
      o.checkIn?.(ctx, t);
    }
  };
}
