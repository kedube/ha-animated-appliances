import { demoDevice, type DemoCtx, type DemoFixture } from '../../shared/demo';

/**
 * Simulated locks for the card picker preview, `demo: true` cards and the demo
 * pages. Each copies its integration's real entities and timing:
 *
 *  - A Level Lock Pro on Matter. Matter locks report `locking` / `unlocking`
 *    while the motor turns, so the card can follow the bolt directly.
 *  - A Schlage Encode Plus on the Schlage cloud integration. It reports only
 *    the new state, a few seconds after the command, with `changed_by` as
 *    pyschlage words it ("keypad - Guest", "thumbturn", "1-touch locking").
 *  - A Yale deadbolt on Z-Wave JS, drawn as the generic deadbolt (seen from
 *    inside, a thumbturn looks much the same on any deadbolt).
 */
export type LockDemoKind = 'level' | 'schlage' | 'deadbolt';

const SERVICE_STATE: Record<string, string> = { lock: 'locked', unlock: 'unlocked', open: 'open' };
const MOVING_STATE: Record<string, string> = { lock: 'locking', unlock: 'unlocking', open: 'opening' };

/** Answer lock.lock / lock.unlock / lock.open the way the integration does, after its usual delay. */
function lockService(lockId: string, opts: { transitional: boolean; delay: number; by?: (svc: string) => string | undefined }) {
  return (ctx: DemoCtx, domain: string, service: string, data: Record<string, any>) => {
    const id = String(data.entity_id ?? '');
    if (domain === 'lock' && id === lockId && SERVICE_STATE[service]) {
      if (opts.transitional) setTimeout(() => ctx.set(id, MOVING_STATE[service]), 250);
      setTimeout(() => {
        const by = opts.by?.(service);
        ctx.set(id, SERVICE_STATE[service], by === undefined ? undefined : { changed_by: by });
      }, opts.delay);
      return true;
    }
    if (domain === 'switch') {
      ctx.set(id, service === 'turn_on' ? 'on' : service === 'turn_off' ? 'off' : ctx.get(id)?.state === 'on' ? 'off' : 'on');
      return true;
    }
    if (domain === 'select' && service === 'select_option') {
      ctx.set(id, String(data.option ?? ''));
      return true;
    }
    return false;
  };
}

/** Level Lock Pro on the inside of the front door, through Matter. */
export function levelLockFixture(): DemoFixture {
  const dev = 'demo_level_lock';
  const lock = 'lock.front_door';
  return {
    platform: 'matter',
    device: demoDevice(dev, 'Level Home Inc.', 'Level Lock Pro', 'Front Door', { sw_version: '1.6.0', area_id: 'entry' }),
    entities: [
      { entity_id: lock, state: 'locked', attributes: { friendly_name: 'Front Door', supported_features: 0 } },
      {
        entity_id: 'sensor.front_door_battery',
        state: '86',
        attributes: { friendly_name: 'Front Door Battery', device_class: 'battery', unit_of_measurement: '%', state_class: 'measurement' },
        reg: { entity_category: 'diagnostic' },
      },
      {
        entity_id: 'sensor.front_door_battery_voltage',
        state: '3.06',
        attributes: { friendly_name: 'Front Door Battery voltage', device_class: 'voltage', unit_of_measurement: 'V', state_class: 'measurement' },
        reg: { entity_category: 'diagnostic', translation_key: 'battery_voltage' },
      },
    ],
    service: lockService(lock, { transitional: true, delay: 1600 }),
  };
}

/** Schlage Encode Plus on the back door, through the Schlage cloud integration. */
export function schlageLockFixture(): DemoFixture {
  const dev = 'demo_schlage_lock';
  const lock = 'lock.back_door';
  const b = 'back_door';
  return {
    platform: 'schlage',
    device: demoDevice(dev, 'Schlage', 'BE499WB', 'Back Door', { sw_version: '10.00.00264744', area_id: 'kitchen' }),
    entities: [
      { entity_id: lock, state: 'unlocked', attributes: { friendly_name: 'Back Door', supported_features: 0, changed_by: 'keypad - Guest' } },
      {
        entity_id: `sensor.${b}_battery`,
        state: '34',
        attributes: { friendly_name: 'Back Door Battery', device_class: 'battery', unit_of_measurement: '%', state_class: 'measurement' },
        reg: { entity_category: 'diagnostic' },
      },
      {
        entity_id: `binary_sensor.${b}_keypad_disabled`,
        state: 'off',
        attributes: { friendly_name: 'Back Door Keypad disabled', device_class: 'problem' },
        reg: { entity_category: 'diagnostic', translation_key: 'keypad_disabled' },
      },
      {
        entity_id: `switch.${b}_beeper`,
        state: 'on',
        attributes: { friendly_name: 'Back Door Keypress Beep', device_class: 'switch' },
        reg: { entity_category: 'config', translation_key: 'beeper' },
      },
      {
        entity_id: `switch.${b}_1_touch_locking`,
        state: 'on',
        attributes: { friendly_name: 'Back Door 1-Touch Locking', device_class: 'switch' },
        reg: { entity_category: 'config', translation_key: 'lock_and_leave' },
      },
      {
        entity_id: `select.${b}_auto_lock_time`,
        state: '0',
        attributes: { friendly_name: 'Back Door Auto-lock time', options: ['0', '15', '30', '60', '120', '240', '300'] },
        reg: { entity_category: 'config', translation_key: 'auto_lock_time' },
      },
    ],
    // The Schlage cloud only reports the new state on its next update, a few seconds later.
    service: lockService(lock, { transitional: false, delay: 2600, by: () => 'mobile device - Guest' }),
  };
}

/** A Z-Wave deadbolt on the side door, through Z-Wave JS, drawn as the generic deadbolt. */
export function deadboltFixture(): DemoFixture {
  const dev = 'demo_zwave_deadbolt';
  const lock = 'lock.side_door';
  return {
    platform: 'zwave_js',
    device: demoDevice(dev, 'Yale', 'Assure Lock SL, Touchscreen Deadbolt', 'Side Door', { model_id: 'YRD256', sw_version: '1.2', area_id: 'mudroom' }),
    entities: [
      { entity_id: lock, state: 'locked', attributes: { friendly_name: 'Side Door', supported_features: 0 } },
      {
        entity_id: 'sensor.side_door_battery_level',
        state: '58',
        attributes: { friendly_name: 'Side Door Battery level', device_class: 'battery', unit_of_measurement: '%', state_class: 'measurement' },
        reg: { entity_category: 'diagnostic' },
      },
    ],
    service: lockService(lock, { transitional: false, delay: 1200 }),
  };
}

export function lockFixture(kind: LockDemoKind): DemoFixture {
  return kind === 'schlage' ? schlageLockFixture() : kind === 'deadbolt' ? deadboltFixture() : levelLockFixture();
}

/** The lock entity a fixture simulates. */
export function fixtureLock(fx: DemoFixture): string {
  return fx.entities.find((e) => e.entity_id.startsWith('lock.'))?.entity_id ?? 'lock.front_door';
}
