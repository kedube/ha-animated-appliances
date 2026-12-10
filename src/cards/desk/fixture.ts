import { approach, demoDevice, type DemoEntity, type DemoFixture } from '../../shared/demo';
import { DESK_SPEED_CM_S } from './motion';

/**
 * A simulated DeskUp Pro (RJ12) controller on an UPLIFT V2 frame, for the card picker's
 * preview, `demo: true` cards and the demo page. The entity ids are the ones the
 * controller's firmware gives them (common/base.yaml): set_value travels to a height,
 * M1–M4 recall the presets, Set M1–M4 store the current height, a nudge moves about
 * 1 cm and nudges add up while ▲/▼ is held, and Stop halts the desk.
 */
export const DESK_DEVICE = 'demo_deskup_pro';
const PREFIX = 'deskup_pro_controller';

export const deskIds = () => ({
  height: `number.${PREFIX}_desk_height`,
  heightSensor: `sensor.${PREFIX}_desk_height`,
  status: `sensor.${PREFIX}_desk_status`,
  min: `number.${PREFIX}_min_height`,
  max: `number.${PREFIX}_max_height`,
  idle: `sensor.${PREFIX}_idle_time`,
});

export function deskFixture(): DemoFixture {
  const id = deskIds();
  const presets = [72.4, 113.0, 95.3, 66.0];
  const range = { min: 64.3, max: 129.3 };
  let height = 74.2;
  let target: number | null = null;
  let idle = 0;
  const round = (cm: number) => Math.round(cm * 10) / 10;

  const button = (name: string, label: string): DemoEntity => ({
    entity_id: `button.${PREFIX}_${name}`,
    state: 'unknown',
    attributes: { friendly_name: `DeskUp Pro Controller ${label}` },
  });
  const entities: DemoEntity[] = [
    {
      entity_id: id.height,
      state: String(height),
      attributes: { friendly_name: 'DeskUp Pro Controller Desk Height', min: 58, max: 131, step: 0.1, mode: 'box', unit_of_measurement: 'cm' },
    },
    {
      entity_id: id.heightSensor,
      state: String(height),
      attributes: { friendly_name: 'DeskUp Pro Controller Desk Height', unit_of_measurement: 'cm', device_class: 'distance' },
    },
    { entity_id: id.status, state: 'Idle', attributes: { friendly_name: 'DeskUp Pro Controller Desk Status' } },
    {
      entity_id: id.min,
      state: String(range.min),
      attributes: { friendly_name: 'DeskUp Pro Controller Min Height', min: 58, max: 131, step: 0.1, unit_of_measurement: 'cm' },
      reg: { entity_category: 'config' },
    },
    {
      entity_id: id.max,
      state: String(range.max),
      attributes: { friendly_name: 'DeskUp Pro Controller Max Height', min: 58, max: 131, step: 0.1, unit_of_measurement: 'cm' },
      reg: { entity_category: 'config' },
    },
    {
      entity_id: id.idle,
      state: '0',
      attributes: { friendly_name: 'DeskUp Pro Controller Idle Time', unit_of_measurement: 's', device_class: 'duration' },
      reg: { entity_category: 'diagnostic' },
    },
    button('desk_nudge_up', 'Desk Nudge Up'),
    button('desk_nudge_down', 'Desk Nudge Down'),
    button('desk_stop', 'Desk Stop'),
    ...[1, 2, 3, 4].flatMap((n): DemoEntity[] => [
      button(`desk_m${n}`, `Desk M${n}`),
      { ...button(`set_desk_m${n}`, `Set Desk M${n}`), reg: { entity_category: 'config' } },
      {
        entity_id: `sensor.${PREFIX}_desk_m${n}_height`,
        state: String(presets[n - 1]),
        attributes: { friendly_name: `DeskUp Pro Controller Desk M${n} Height`, unit_of_measurement: 'cm', device_class: 'distance' },
      },
    ]),
  ];

  return {
    platform: 'esphome',
    device: demoDevice(DESK_DEVICE, 'Espressif', 'DeskUp Pro (RJ12)', 'DeskUp Pro Controller', { sw_version: 'ESPHome 2026.11.2', area_id: 'office' }),
    entities,
    services: { button: ['press'], number: ['set_value'] },
    service(ctx, domain, service, data) {
      const entityId = String(data.entity_id ?? '');
      const name = entityId.slice(entityId.indexOf('.') + 1 + PREFIX.length + 1);
      if (domain === 'number' && service === 'set_value') {
        const value = Number(data.value);
        if (!Number.isFinite(value)) throw new Error('Invalid value');
        if (name === 'desk_height') target = Math.min(range.max, Math.max(range.min, value));
        else if (name === 'min_height' || name === 'max_height') {
          range[name === 'min_height' ? 'min' : 'max'] = value;
          ctx.set(entityId, String(value));
        }
        return true;
      }
      if (domain === 'button' && service === 'press') {
        const preset = /^desk_m([1-4])$/.exec(name);
        const save = /^set_desk_m([1-4])$/.exec(name);
        if (preset) target = presets[Number(preset[1]) - 1];
        else if (save) {
          const n = Number(save[1]);
          presets[n - 1] = round(height);
          ctx.set(`sensor.${PREFIX}_desk_m${n}_height`, String(presets[n - 1]));
        } else if (name === 'desk_nudge_up') target = Math.min(range.max, (target ?? height) + 1);
        else if (name === 'desk_nudge_down') target = Math.max(range.min, (target ?? height) - 1);
        else if (name === 'desk_stop') target = null;
        ctx.set(entityId, new Date().toISOString());
        return true;
      }
      return false;
    },
    tick(ctx, dt) {
      if (target === null) {
        idle += dt;
        ctx.set(id.status, 'Idle');
        ctx.set(id.idle, String(Math.floor(idle)));
        return;
      }
      idle = 0;
      const next = approach(height, target, DESK_SPEED_CM_S, dt);
      ctx.set(id.status, next > height ? 'Raising' : next < height ? 'Lowering' : 'Idle');
      height = round(next);
      if (height === round(target)) target = null;
      ctx.set(id.height, String(height));
      ctx.set(id.heightSensor, String(height));
      ctx.set(id.idle, '0');
    },
  };
}
