import { demoDevice, type DemoEntity, type DemoFixture } from '../../shared/demo';
import type { HassEntity } from '../../ha-types';
import type { StatRow } from '../../shared/stats';

/**
 * Simulated Withings integration (HA core `withings`) for one user with a
 * Body+ scale, as it really appears:
 *  - an account device named after the config entry title ("Withings"), with
 *    every measurement, activity and goal sensor (entity ids
 *    sensor.withings_<key>; hydration and height are disabled by default in HA
 *    and shown here as if the user enabled them);
 *  - a "Body+" device (model "Body+", via_device = the account) whose only
 *    entity is the battery enum, sensor.body_battery;
 *  - a met.no weather entity for the Weather screen.
 * A weigh-in arrives every minute or so with small, plausible changes, and
 * recorder statistics are answered from the same weigh-in history.
 */
export const WITHINGS_ACCOUNT = 'demo_withings_account';
export const WITHINGS_SCALE = 'demo_withings_bodyplus';
const WEATHER_DEV = 'demo_met_home';
export const WEATHER_ENTITY = 'weather.forecast_home';

const S = 'sensor.withings_';
export const WEIGHT_ID = `${S}weight`;
export const BATTERY_ID = 'sensor.body_battery';
const KG_PER_LB = 0.45359237;

function hash(n: number): number {
  const s = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return s - Math.floor(s);
}

const r2 = (n: number) => (Math.round(n * 100) / 100).toFixed(2);

/** Body composition for a 1.78 m adult at a given weight and fat ratio (kg). */
function composition(kg: number, fatPct: number) {
  const fat = (kg * fatPct) / 100;
  const lean = kg - fat;
  const bone = 0.049 * lean;
  return { fat, lean, bone, muscle: lean - bone, water: 0.728 * lean };
}

interface Point {
  t: number;
  kg: number;
}

/** Sixty days of morning weigh-ins drifting gently down to today's. */
function history(now: number): Point[] {
  const out: Point[] = [];
  const day0 = new Date(now);
  day0.setHours(0, 0, 0, 0);
  for (let i = 60; i >= 0; i--) {
    if (i > 0 && hash(i * 3.1) < 0.16) continue; // missed a day
    const t = day0.getTime() - i * 86_400_000 + (6.5 + hash(i * 7.7) * 1.4) * 3_600_000;
    if (t > now - 15 * 60_000) continue;
    const kg = 72.43 + i * 0.03 + (hash(i * 1.37) - 0.5) * 0.55 + Math.sin(i / 6) * 0.18;
    out.push({ t, kg: Math.round(kg * 100) / 100 });
  }
  return out;
}

/** Hourly mean/min/max of a sensor that holds each weigh-in until the next. */
function hourly(points: Point[], start: number, end: number, toUnit: (kg: number) => number): StatRow[] {
  const rows: StatRow[] = [];
  const h0 = Math.ceil(start / 3_600_000) * 3_600_000;
  let i = 0;
  let cur: number | undefined;
  for (let h = h0; h + 3_600_000 <= end; h += 3_600_000) {
    while (i < points.length && points[i].t <= h) cur = points[i++].kg;
    if (cur === undefined) continue;
    let lo = cur;
    let hi = cur;
    let acc = 0;
    let at = h;
    let v = cur;
    while (i < points.length && points[i].t < h + 3_600_000) {
      acc += v * (points[i].t - at);
      at = points[i].t;
      v = points[i].kg;
      lo = Math.min(lo, v);
      hi = Math.max(hi, v);
      i++;
    }
    acc += v * (h + 3_600_000 - at);
    cur = v;
    rows.push({ start: h, end: h + 3_600_000, mean: toUnit(acc / 3_600_000), min: toUnit(lo), max: toUnit(hi) });
  }
  return rows;
}

/** An hourly forecast: cool, partly cloudy mornings and sunnier afternoons (°F). */
function forecast(now: number): Array<Record<string, unknown>> {
  const out: Array<Record<string, unknown>> = [];
  const h0 = Math.floor(now / 3_600_000) * 3_600_000;
  for (let k = 0; k < 48; k++) {
    const t = new Date(h0 + k * 3_600_000);
    const hr = t.getHours();
    const temp = 52 + 9 * Math.sin(((hr - 9) / 24) * 2 * Math.PI) + (hash(k) - 0.5) * 2;
    const condition = hr >= 6 && hr < 12 ? (hr < 9 ? 'cloudy' : 'partlycloudy') : hr >= 12 && hr < 19 ? 'sunny' : 'clear-night';
    out.push({ datetime: t.toISOString(), condition, temperature: Math.round(temp), precipitation_probability: 5, humidity: 60 });
  }
  return out;
}

export interface WithingsFixtureOptions {
  /** Display unit the user picked for the mass sensors in HA. */
  unit?: 'kg' | 'lb';
  /** Seconds before the first simulated weigh-in (0 disables them). */
  firstWeighIn?: number;
}

export function withingsFixture(opts: WithingsFixtureOptions = {}): DemoFixture {
  const unit = opts.unit ?? 'kg';
  const toUnit = (kg: number) => (unit === 'lb' ? kg / KG_PER_LB : kg);
  const now = Date.now();
  const points = history(now);
  let kg = points[points.length - 1].kg;
  let fatPct = 19.2;
  const c = composition(kg, fatPct);

  const account = demoDevice(WITHINGS_ACCOUNT, 'Withings', '', 'Withings', { model: null, identifiers: [['withings', '12345678']] });
  const scale = demoDevice(WITHINGS_SCALE, 'Withings', 'Body+', 'Body+', {
    via_device_id: WITHINGS_ACCOUNT,
    identifiers: [['withings', 'f998be4b9ccc9e136fd8cd8e8e344c31ec3b271d']],
  });
  const met = demoDevice(WEATHER_DEV, 'Met.no', 'Forecast', 'Forecast Home', { entry_type: 'service' });

  const mass = (key: string, name: string, value: number, tk?: string, extra: Record<string, unknown> = {}): DemoEntity => ({
    entity_id: `${S}${key}`,
    state: r2(toUnit(value)),
    attributes: { friendly_name: `Withings ${name}`, unit_of_measurement: unit, device_class: 'weight', state_class: 'measurement', ...extra },
    reg: { device_id: WITHINGS_ACCOUNT, translation_key: tk },
  });

  const entities: DemoEntity[] = [
    mass('weight', 'Weight', kg),
    mass('fat_mass', 'Fat mass', c.fat, 'fat_mass'),
    mass('fat_free_mass', 'Fat free mass', c.lean, 'fat_free_mass'),
    mass('muscle_mass', 'Muscle mass', c.muscle, 'muscle_mass'),
    mass('bone_mass', 'Bone mass', c.bone, 'bone_mass'),
    mass('hydration', 'Hydration', c.water, 'hydration'),
    mass('weight_goal', 'Weight goal', 70, 'weight_goal'),
    {
      entity_id: `${S}fat_ratio`,
      state: r2(fatPct),
      attributes: { friendly_name: 'Withings Fat ratio', unit_of_measurement: '%', state_class: 'measurement' },
      reg: { device_id: WITHINGS_ACCOUNT, translation_key: 'fat_ratio' },
    },
    {
      entity_id: `${S}height`,
      state: '1.78',
      attributes: { friendly_name: 'Withings Height', unit_of_measurement: 'm', device_class: 'distance', state_class: 'measurement' },
      reg: { device_id: WITHINGS_ACCOUNT, translation_key: 'height' },
    },
    {
      entity_id: `${S}steps_today`,
      state: '6412',
      attributes: { friendly_name: 'Withings Steps today', unit_of_measurement: 'steps', state_class: 'total' },
      reg: { device_id: WITHINGS_ACCOUNT, translation_key: 'activity_steps_today' },
    },
    {
      entity_id: `${S}step_goal`,
      state: '10000',
      attributes: { friendly_name: 'Withings Step goal', unit_of_measurement: 'steps', state_class: 'measurement' },
      reg: { device_id: WITHINGS_ACCOUNT, translation_key: 'step_goal' },
    },
    {
      entity_id: BATTERY_ID,
      state: 'high',
      attributes: { friendly_name: 'Body+ Battery', device_class: 'enum', options: ['low', 'medium', 'high'] },
      reg: { device_id: WITHINGS_SCALE, translation_key: 'battery' },
    },
    {
      entity_id: WEATHER_ENTITY,
      state: 'partlycloudy',
      attributes: { friendly_name: 'Forecast Home', temperature: 51, temperature_unit: '°F', humidity: 62, supported_features: 3 },
      reg: { device_id: WEATHER_DEV, platform: 'met' },
    },
  ];

  let t = 0;
  let next = opts.firstWeighIn ?? 6;
  let steps = 6412;
  let n = 0;
  return {
    platform: 'withings',
    device: scale,
    extraDevices: [account, met],
    entities,
    tick(ctx, dt) {
      t += dt;
      steps += dt * (0.6 + hash(Math.floor(t)) * 1.6);
      ctx.set(`${S}steps_today`, String(Math.round(steps)));
      if (next > 0 && t >= next) {
        next = t + 70 + hash(++n) * 30;
        // Small day-to-day changes: a gentle downward drift and a few hundred grams of noise.
        kg = Math.round((kg - 0.04 + (hash(n * 5.3) - 0.5) * 0.5) * 100) / 100;
        fatPct = Math.round((fatPct - 0.03 + (hash(n * 9.1) - 0.5) * 0.4) * 100) / 100;
        applyWeighIn((id, s) => ctx.set(id, s), kg, fatPct, toUnit);
        points.push({ t: Date.now(), kg });
      }
    },
    ws(_ctx, msg) {
      if (msg.type === 'recorder/statistics_during_period') {
        const start = new Date(msg.start_time).getTime();
        const out: Record<string, StatRow[]> = {};
        for (const id of msg.statistic_ids as string[]) {
          if (id === WEIGHT_ID) {
            const target = msg.units?.mass === 'lb' ? (k: number) => k / KG_PER_LB : (k: number) => k;
            out[id] = hourly(points, start, Date.now(), target);
          } else if (id === `${S}steps_today`) {
            const rows: StatRow[] = [];
            const d = new Date(start);
            d.setHours(0, 0, 0, 0);
            for (let day = d.getTime(); day < Date.now(); day += 86_400_000) {
              const isToday = day + 86_400_000 > Date.now();
              rows.push({ start: day, end: day + 86_400_000, change: isToday ? steps : Math.round(6200 + hash(day / 86_400_000) * 5200) });
            }
            out[id] = rows;
          }
        }
        // Leave other fixtures' statistics to them.
        return Object.keys(out).length ? out : undefined;
      }
      if (msg.type === 'call_service' && msg.domain === 'weather' && msg.service === 'get_forecasts') {
        if (msg.service_data?.type !== 'hourly') throw new Error('not supported');
        const id = ([] as string[]).concat(msg.target?.entity_id ?? [])[0];
        return { context: { id: 'demo' }, response: { [id]: { forecast: forecast(Date.now()) } } };
      }
      return undefined;
    },
  };
}

/** Write one weigh-in to every measurement sensor at once, as a coordinator refresh does. */
function applyWeighIn(set: (id: string, state: string) => void, kg: number, fatPct: number, toUnit: (kg: number) => number): void {
  const c = composition(kg, fatPct);
  set(`${S}weight`, r2(toUnit(kg)));
  set(`${S}fat_ratio`, r2(fatPct));
  set(`${S}fat_mass`, r2(toUnit(c.fat)));
  set(`${S}fat_free_mass`, r2(toUnit(c.lean)));
  set(`${S}muscle_mass`, r2(toUnit(c.muscle)));
  set(`${S}bone_mass`, r2(toUnit(c.bone)));
  set(`${S}hydration`, r2(toUnit(c.water)));
}

/**
 * A new weigh-in for a frozen review tile: a few hundred grams either side of
 * the current weight. `get`/`set` are the simulated Home Assistant's.
 */
export function simulateWeighIn(get: (id: string) => HassEntity | undefined, set: (id: string, state: string) => void, n: number): void {
  const w = get(WEIGHT_ID);
  if (!w) return;
  const lb = w.attributes.unit_of_measurement === 'lb';
  const toUnit = (kg: number) => (lb ? kg / KG_PER_LB : kg);
  const kg0 = Number(w.state) * (lb ? KG_PER_LB : 1);
  const kg = Math.round((kg0 + (hash(n * 3.7) - 0.55) * 0.6) * 100) / 100;
  const fat = Math.round((Number(get(`${S}fat_ratio`)?.state ?? 19.2) + (hash(n * 1.9) - 0.5) * 0.4) * 100) / 100;
  applyWeighIn(set, kg, fat, toUnit);
}
