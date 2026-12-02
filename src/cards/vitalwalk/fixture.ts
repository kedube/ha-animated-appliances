import { approach, demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';

/**
 * A VitalWalk Apollo 11 Vibe as the FTMS integration (`ftms`,
 * michaelw/hassio-ftms, on pyftms) exposes a treadmill over Bluetooth: one
 * device, named "Treadmill" after the machine type, with the integration's
 * entities, translation keys, units and categories:
 *  - sensors for the Treadmill Data fields the machine sends (the set is
 *    chosen when the integration is set up; this one is a walking pad's:
 *    speed, average speed, distance, incline, elevation gain, energy, MET,
 *    elapsed time and steps; no heart rate, no programme time remaining);
 *  - Start/resume, Pause, Stop and Reset buttons (the FTMS Control Point);
 *  - Speed and Inclination numbers (target speed and incline), their range
 *    and step from the machine's Supported Speed / Inclination Range;
 *  - the Connection switch (a config entity), which stays available while
 *    the rest go unavailable when it is off or the machine is out of reach.
 * As on a US-customary Home Assistant: the speed sensors in mph, distance
 * and elevation in ft (the integration's km/h and m, converted). The numbers
 * stay in km/h: Home Assistant converts no number units but temperature.
 *
 * VitalWalk lists the Vibe at 0.6–3.8 mph (1.0–6.1 km/h) and 0–15 % incline.
 */
export interface WalkFixtureOptions {
  /** Run a walk on its own (the live demo); otherwise only service calls change it. */
  simulate?: boolean;
}

export const vwIds = (base = 'treadmill') => ({
  speed: `sensor.${base}_speed`,
  speedAvg: `sensor.${base}_speed_average`,
  distance: `sensor.${base}_distance_total`,
  incline: `sensor.${base}_inclination`,
  elevUp: `sensor.${base}_elevation_gain_positive`,
  energy: `sensor.${base}_energy_total`,
  energyH: `sensor.${base}_energy_per_hour`,
  met: `sensor.${base}_metabolic_equivalent`,
  elapsed: `sensor.${base}_time_elapsed`,
  steps: `sensor.${base}_step_count`,
  targetSpeed: `number.${base}_speed`,
  targetIncline: `number.${base}_inclination`,
  start: `button.${base}_start_resume`,
  pause: `button.${base}_pause`,
  stop: `button.${base}_stop`,
  reset: `button.${base}_reset`,
  connection: `switch.${base}_connection`,
});

/** The Vibe's speed range and step (km/h), and its incline range (%). */
export const VIBE = { minKmh: 1.0, maxKmh: 6.1, stepKmh: 0.1, maxIncline: 15 };

const KMH_PER_MPH = 1.609344;
const FT_PER_M = 3.28084;

type Phase = 'stopped' | 'starting' | 'running' | 'paused';

export function vitalwalkFixture(opts: WalkFixtureOptions = {}): DemoFixture {
  const ids = vwIds();
  const n = (s: string) => `Treadmill ${s}`;
  const meas = { state_class: 'measurement' };
  const sensor = (id: string, key: string, name: string, state: string, attrs: Record<string, unknown>): DemoEntity => ({
    entity_id: id,
    state,
    attributes: { friendly_name: n(name), ...attrs },
    reg: { translation_key: key },
  });
  const button = (id: string, key: string, name: string): DemoEntity => ({
    entity_id: id,
    state: 'unknown',
    attributes: { friendly_name: n(name) },
    reg: { translation_key: key },
  });

  // ---- the walk in progress when the demo opens: 23 min 41 s at 2.0 mph ----
  let phase: Phase = opts.simulate ? 'running' : 'stopped';
  let kmh = opts.simulate ? 3.22 : 0;
  let target = 3.22;
  let incline = 0;
  let inclineTarget = 0;
  let elapsed = opts.simulate ? 1421 : 0;
  let meters = opts.simulate ? 1270 : 0;
  let climbed = 0;
  let kcal = opts.simulate ? 79 : 0;
  let steps = opts.simulate ? 2232 : 0;
  let countdown = 0;
  let connected = true;
  /** Seconds the scripted walk waits after someone uses a control. */
  let hands = 0;

  const entities: DemoEntity[] = [
    sensor(ids.speed, 'speed_instant', 'Speed', (kmh / KMH_PER_MPH).toFixed(2), { device_class: 'speed', unit_of_measurement: 'mph', ...meas }),
    sensor(ids.speedAvg, 'speed_average', 'Speed average', (kmh / KMH_PER_MPH).toFixed(2), { device_class: 'speed', unit_of_measurement: 'mph', ...meas }),
    sensor(ids.distance, 'distance_total', 'Distance total', (meters * FT_PER_M).toFixed(0), { device_class: 'distance', unit_of_measurement: 'ft', state_class: 'total' }),
    sensor(ids.incline, 'inclination', 'Inclination', '0.0', { unit_of_measurement: '%', ...meas }),
    sensor(ids.elevUp, 'elevation_gain_positive', 'Elevation gain positive', '0', { device_class: 'distance', unit_of_measurement: 'ft', state_class: 'total' }),
    sensor(ids.energy, 'energy_total', 'Energy total', String(kcal), { device_class: 'energy', unit_of_measurement: 'kcal', state_class: 'total' }),
    sensor(ids.energyH, 'energy_per_hour', 'Energy per hour', '0', { unit_of_measurement: 'kcal/h', ...meas }),
    sensor(ids.met, 'metabolic_equivalent', 'Metabolic equivalent', '0.0', { unit_of_measurement: 'MET', ...meas }),
    sensor(ids.elapsed, 'time_elapsed', 'Time elapsed', String(elapsed), { device_class: 'duration', unit_of_measurement: 's', state_class: 'total' }),
    sensor(ids.steps, 'step_count', 'Step count', String(steps), { state_class: 'total' }),
    {
      entity_id: ids.targetSpeed,
      state: target.toFixed(2),
      attributes: { friendly_name: n('Speed'), device_class: 'speed', unit_of_measurement: 'km/h', min: VIBE.minKmh, max: VIBE.maxKmh, step: VIBE.stepKmh, mode: 'auto' },
      reg: { translation_key: 'target_speed' },
    },
    {
      entity_id: ids.targetIncline,
      state: '0.0',
      attributes: { friendly_name: n('Inclination'), unit_of_measurement: '%', min: 0, max: VIBE.maxIncline, step: 1, mode: 'auto' },
      reg: { translation_key: 'target_inclination' },
    },
    button(ids.start, 'start', 'Start/resume'),
    button(ids.pause, 'pause', 'Pause'),
    button(ids.stop, 'stop', 'Stop'),
    button(ids.reset, 'reset', 'Reset'),
    {
      entity_id: ids.connection,
      state: 'on',
      attributes: { friendly_name: n('Connection'), device_class: 'switch' },
      reg: { translation_key: 'connection', entity_category: 'config' },
    },
  ];
  const sensors = [ids.speed, ids.speedAvg, ids.distance, ids.incline, ids.elevUp, ids.energy, ids.energyH, ids.met, ids.elapsed, ids.steps];
  const controls = [ids.targetSpeed, ids.targetIncline, ids.start, ids.pause, ids.stop, ids.reset];

  /** Walking cadence (steps per minute) at a speed in km/h. */
  const cadence = (v: number) => (v > 0.3 ? 78 + 6.5 * v : 0);
  /** ACSM walking equation: oxygen uptake (ml/kg/min) → MET, for speed in km/h and grade in %. */
  const metAt = (v: number, grade: number) => {
    const mpm = (v * 1000) / 60;
    return (3.5 + 0.1 * mpm + 1.8 * mpm * (grade / 100)) / 3.5;
  };
  /** A walker of 75 kg. */
  const KG = 75;

  const press = (ctx: DemoCtx, id: string) => ctx.set(id, new Date().toISOString());

  const publish = (ctx: DemoCtx) => {
    if (!connected) return;
    const mph = kmh / KMH_PER_MPH;
    const met = phase === 'running' && kmh > 0.3 ? metAt(kmh, incline) : 0;
    ctx.set(ids.speed, mph.toFixed(2));
    ctx.set(ids.speedAvg, (elapsed > 0 ? meters / elapsed / 0.44704 : 0).toFixed(2));
    ctx.set(ids.distance, (meters * FT_PER_M).toFixed(0));
    ctx.set(ids.incline, incline.toFixed(1));
    ctx.set(ids.elevUp, (climbed * FT_PER_M).toFixed(0));
    ctx.set(ids.energy, Math.floor(kcal).toFixed(0));
    ctx.set(ids.energyH, ((met * 3.5 * KG) / 200 * 60).toFixed(0));
    ctx.set(ids.met, met.toFixed(1));
    ctx.set(ids.elapsed, Math.floor(elapsed).toFixed(0));
    ctx.set(ids.steps, Math.floor(steps).toFixed(0));
  };

  const setConnected = (ctx: DemoCtx, on: boolean) => {
    connected = on;
    ctx.set(ids.connection, on ? 'on' : 'off');
    // Every entity but the switch goes unavailable with the connection.
    for (const id of [...sensors, ...controls]) ctx.set(id, on ? (id.startsWith('button.') ? 'unknown' : '0') : 'unavailable');
    if (on) {
      ctx.set(ids.targetSpeed, target.toFixed(2));
      ctx.set(ids.targetIncline, inclineTarget.toFixed(1));
      publish(ctx);
    } else {
      // Out of reach of Home Assistant, the pad stops on its own safety timeout.
      phase = 'stopped';
      kmh = 0;
    }
  };

  const start = () => {
    if (phase === 'running' || phase === 'starting') return;
    if (phase === 'stopped') {
      // A new walk: the counters start again, after the pad's 3-2-1.
      elapsed = 0;
      meters = 0;
      climbed = 0;
      kcal = 0;
      steps = 0;
    }
    phase = 'starting';
    countdown = 3;
  };

  /** The scripted walk (the live demo): what happens, and when, in a loop. */
  const script: Array<{ at: number; act: () => void }> = [
    { at: 8, act: () => (target = 4.02) }, // 2.5 mph
    { at: 20, act: () => (inclineTarget = 6) },
    { at: 34, act: () => (inclineTarget = 12) },
    { at: 50, act: () => (target = 4.83) }, // 3.0 mph
    { at: 62, act: () => (inclineTarget = 0) },
    { at: 78, act: () => (phase = 'paused') },
    { at: 86, act: start },
    { at: 96, act: () => (target = 3.22) }, // 2.0 mph
  ];
  const LOOP = 110;
  let clock = 0;
  let next = 0;

  return {
    platform: 'ftms',
    device: demoDevice('demo_vitalwalk_vibe', 'VitalWalk', 'TM12GY', 'Treadmill', {
      serial_number: 'TM12GY2508001462',
      sw_version: '1.0.6',
      hw_version: 'V2.1',
      area_id: 'office',
    }),
    entities,
    service(ctx, domain, service, data) {
      const id = data.entity_id as string;
      hands = 45;
      if (domain === 'switch' && id === ids.connection) {
        setConnected(ctx, service === 'turn_on' || (service === 'toggle' && !connected));
        return true;
      }
      if (!connected) return true;
      if (domain === 'button' && service === 'press') {
        press(ctx, id);
        if (id === ids.start) start();
        else if (id === ids.pause && (phase === 'running' || phase === 'starting')) phase = 'paused';
        else if (id === ids.stop) phase = 'stopped';
        else if (id === ids.reset) {
          // FTMS Reset: the session and the targets go back to their defaults, and the pad stops.
          phase = 'stopped';
          elapsed = meters = climbed = kcal = steps = 0;
          target = VIBE.minKmh;
          inclineTarget = 0;
          ctx.set(ids.targetSpeed, target.toFixed(2));
          ctx.set(ids.targetIncline, '0.0');
        }
        publish(ctx);
        return true;
      }
      if (domain === 'number' && service === 'set_value') {
        const v = Number(data.value);
        if (!Number.isFinite(v)) return true;
        if (id === ids.targetSpeed) {
          // pyftms sends hundredths of km/h, truncated; the pad keeps its own 0.1 km/h step.
          target = Math.min(VIBE.maxKmh, Math.max(VIBE.minKmh, Math.round(Math.floor(v * 100) / 10) / 10));
          ctx.set(ids.targetSpeed, (Math.floor(v * 100) / 100).toFixed(2));
        } else if (id === ids.targetIncline) {
          inclineTarget = Math.min(VIBE.maxIncline, Math.max(0, Math.round(Math.floor(v * 10) / 10)));
          ctx.set(ids.targetIncline, (Math.floor(v * 10) / 10).toFixed(1));
        }
        return true;
      }
      return false;
    },
    tick(ctx, dt) {
      if (opts.simulate && connected) {
        if (hands > 0) hands -= dt;
        else {
          clock += dt;
          while (next < script.length && clock >= script[next].at) {
            const step = script[next++];
            step.act();
            ctx.set(ids.targetSpeed, target.toFixed(2));
            ctx.set(ids.targetIncline, inclineTarget.toFixed(1));
          }
          if (clock >= LOOP) {
            clock = 0;
            next = 0;
          }
        }
      }
      if (!connected) return;
      if (phase === 'starting') {
        countdown -= dt;
        if (countdown <= 0) phase = 'running';
      }
      // The motor ramps about 0.5 km/h a second; the lift about 0.6 % a second (0 to 15 % in 25 s).
      const want = phase === 'running' ? target : 0;
      kmh = approach(kmh, want, phase === 'running' ? 0.5 : 1.2, dt);
      if (kmh < 0.05) kmh = 0;
      incline = approach(incline, inclineTarget, 0.6, dt);
      if (phase === 'running' || (phase === 'paused' && kmh > 0)) {
        const ms = (kmh * 1000) / 3600;
        if (phase === 'running') elapsed += dt;
        meters += ms * dt;
        climbed += ms * dt * (incline / 100);
        steps += (cadence(kmh) / 60) * dt;
        kcal += (metAt(kmh, incline) * 3.5 * KG) / 200 / 60 * dt;
      }
      publish(ctx);
    },
  };
}
