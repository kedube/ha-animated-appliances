import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';

/**
 * A Rachio 3 (8 zones) as Home Assistant's Rachio integration (core, 2026.12)
 * sets it up:
 *  - the controller's device: model GENERATION3_8ZONE, its serial number as
 *    the identifier, its MAC as a connection, app.rach.io to configure it;
 *  - Connectivity (binary sensor, connectivity: named by its device class)
 *    and Rain (binary sensor, moisture: the rain sensor tripped);
 *  - the Standby and Rain delay switches (a rain delay of 24 h when on);
 *  - a switch for each enabled zone, named after the zone (not after the
 *    controller: these don't take the device's name, so their ids and names
 *    start with it under Home Assistant's entity naming), with the zone's
 *    number, the last webhook's summary, its shade (Rachio's code, such as
 *    LOTS_OF_SUN), plant type and slope, and
 *    its picture;
 *  - a switch for each schedule, fixed and Flex ("<name> Schedule"): its
 *    summary, whether it's enabled, how long it runs and its type.
 * The controller's name, serial number and MAC, the zones and the schedules
 * are made up.
 */
export const RACHIO_DEVICE = 'demo_rachio_3';
const NAME = 'Garden';
const SLUG = 'garden';

interface Zone {
  n: number;
  name: string;
  type: string;
  /** Rachio's code, as the integration passes it on. */
  shade: string;
  slope: string;
  /** The picture's sky and ground. */
  art: [string, string];
}

/** The enabled zones (the integration adds no entity for a disabled one). */
export const RACHIO_ZONES: Zone[] = [
  { n: 1, name: 'Front Lawn', type: 'Cool Season Grass', shade: 'LOTS_OF_SUN', slope: 'Flat', art: ['#9fd4f2', '#4f9a3c'] },
  { n: 2, name: 'Back Lawn', type: 'Cool Season Grass', shade: 'SOME_SHADE', slope: 'Slight', art: ['#b6dcf0', '#3f8a35'] },
  { n: 3, name: 'Side Yard', type: 'Cool Season Grass', shade: 'SOME_SHADE', slope: 'Flat', art: ['#c3d6e0', '#5b8a45'] },
  { n: 4, name: 'Vegetable Beds', type: 'Annuals', shade: 'LOTS_OF_SUN', slope: 'Flat', art: ['#a7d8f0', '#7a5a3a'] },
  { n: 5, name: 'Flower Beds', type: 'Perennials', shade: 'SOME_SHADE', slope: 'Moderate', art: ['#bfe0f2', '#c45a8a'] },
  { n: 6, name: 'Hedges', type: 'Shrubs', shade: 'LOTS_OF_SUN', slope: 'Flat', art: ['#b0d8ee', '#2f6a3a'] },
];

interface Schedule {
  name: string;
  type: 'FIXED' | 'FLEX';
  enabled: boolean;
  summary: string;
  /** Its zones and their minutes, in the order it runs them. */
  runs: Array<[number, number]>;
}

export const RACHIO_SCHEDULES: Schedule[] = [
  { name: 'Morning Lawns', type: 'FIXED', enabled: true, summary: 'Mon, Wed and Fri at 5:30 AM', runs: [[1, 14], [2, 16], [3, 12]] },
  { name: 'Beds & Drip', type: 'FLEX', enabled: true, summary: 'Flex Daily: when the soil needs it, before sunrise', runs: [[4, 10], [5, 8], [6, 10]] },
  { name: 'Spring Deep Soak', type: 'FIXED', enabled: false, summary: 'Every 14 days at 4:00 AM', runs: [[1, 20], [2, 20], [3, 20]] },
];

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');

export const rachioIds = () => ({
  online: `binary_sensor.${SLUG}_connectivity`,
  rain: `binary_sensor.${SLUG}_rain`,
  standby: `switch.${SLUG}_standby`,
  rain_delay: `switch.${SLUG}_rain_delay`,
  zone: (n: number) => `switch.${SLUG}_${slug(RACHIO_ZONES.find((z) => z.n === n)?.name ?? `zone_${n}`)}`,
  schedule: (name: string) => `switch.${SLUG}_${slug(name)}_schedule`,
});

/** A zone's picture: its sky and its ground, a few blades of grass or plants (made up; Rachio's are photos of the yard). */
function zonePicture([sky, ground]: [string, string]): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
    `<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky}"/><stop offset="1" stop-color="#eef6fb"/></linearGradient></defs>` +
    `<rect width="64" height="64" fill="url(#s)"/>` +
    `<path d="M0 40 Q16 34 32 38 T64 36 V64 H0Z" fill="${ground}"/>` +
    `<path d="M8 44 l2 -7 l2 7 M20 46 l2 -8 l2 8 M34 45 l2 -7 l2 7 M48 46 l2 -8 l2 8" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.4" fill="none"/>` +
    `</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/**
 * Put the demo controller in a state for a review picture, bypassing the
 * simulation: a zone watering (alone, or as part of a schedule), or nothing.
 */
export function rachioShow(ctx: Pick<DemoCtx, 'set'>, zone: number | undefined, schedule?: string): void {
  const ids = rachioIds();
  for (const z of RACHIO_ZONES) ctx.set(ids.zone(z.n), z.n === zone ? 'on' : 'off');
  for (const s of RACHIO_SCHEDULES) ctx.set(ids.schedule(s.name), s.name === schedule ? 'on' : 'off');
}

export function rachioFixture(opts: { zones16?: boolean } = {}): DemoFixture {
  const ids = rachioIds();
  const zones = opts.zones16
    ? [
        ...RACHIO_ZONES,
        ...['Parkway', 'Orchard', 'Back Hedges', 'Patio Pots', 'Rose Garden', 'Slope Drip'].map((name, i) => ({
          n: 9 + i,
          name,
          type: i === 1 ? 'Fruit Trees' : i === 3 ? 'Annuals' : 'Shrubs',
          shade: 'LOTS_OF_SUN',
          slope: i === 5 ? 'Steep' : 'Flat',
          art: ['#a9d6ef', '#47803c'] as [string, string],
        })),
      ]
    : RACHIO_ZONES;
  const zoneId = (n: number) => ids.zone(n);

  // the simulation: what's watering, for how long, what follows it; a pause
  let run: { zone: number; ends: number; schedule?: string } | undefined;
  let queue: Array<{ zone: number; minutes: number }> = [];
  let paused: { zone: number; left: number; until: number; schedule?: string } | undefined;
  const first = RACHIO_SCHEDULES[0];

  const entities: DemoEntity[] = [
    {
      entity_id: ids.online,
      state: 'on',
      attributes: { friendly_name: `${NAME} Connectivity`, device_class: 'connectivity' },
      reg: { entity_category: 'diagnostic' as const },
    },
    {
      entity_id: ids.rain,
      state: 'off',
      attributes: { friendly_name: `${NAME} Rain`, device_class: 'moisture' },
      reg: { translation_key: 'rain' },
    },
    { entity_id: ids.standby, state: 'off', attributes: { friendly_name: `${NAME} Standby` }, reg: { translation_key: 'standby' } },
    { entity_id: ids.rain_delay, state: 'off', attributes: { friendly_name: `${NAME} Rain delay` }, reg: { translation_key: 'rain_delay' } },
    ...zones.map((z) => ({
      entity_id: zoneId(z.n),
      // the morning schedule's second zone, watering when the demo starts
      state: z.n === first.runs[1][0] && !opts.zones16 ? 'on' : 'off',
      attributes: {
        friendly_name: `${NAME} ${z.name}`,
        icon: 'mdi:water',
        entity_picture: zonePicture(z.art),
        'Zone number': z.n,
        Summary: z.n === first.runs[0][0] && !opts.zones16 ? `${z.name} completed watering at 5:44 AM.` : '',
        Shade: z.shade,
        Type: z.type,
        Slope: z.slope,
      },
      reg: { has_entity_name: false },
    })),
    ...RACHIO_SCHEDULES.map((s) => ({
      entity_id: ids.schedule(s.name),
      state: s === first && !opts.zones16 ? 'on' : 'off',
      attributes: {
        friendly_name: `${NAME} ${s.name} Schedule`,
        icon: s.enabled ? 'mdi:water' : 'mdi:water-off',
        Summary: s.summary,
        Enabled: s.enabled,
        Duration: `${s.runs.reduce((t, [, m]) => t + m, 0)} minutes`,
        Type: s.type,
      },
      reg: { has_entity_name: false },
    })),
  ];
  if (!opts.zones16) run = { zone: first.runs[1][0], ends: first.runs[1][1] * 60 - 4 * 60, schedule: first.name };
  if (!opts.zones16) queue = first.runs.slice(2).map(([zone, minutes]) => ({ zone, minutes }));

  const show = (ctx: DemoCtx) => {
    const on = run?.zone;
    for (const z of zones) ctx.set(zoneId(z.n), z.n === on ? 'on' : 'off');
    for (const s of RACHIO_SCHEDULES) ctx.set(ids.schedule(s.name), s.name === run?.schedule ? 'on' : 'off');
  };
  const startNext = (ctx: DemoCtx, schedule?: string) => {
    const next = queue.shift();
    run = next ? { zone: next.zone, ends: ctx.time + next.minutes * 60, schedule } : undefined;
    show(ctx);
  };
  const stop = (ctx: DemoCtx) => {
    run = undefined;
    queue = [];
    paused = undefined;
    show(ctx);
  };
  const zoneOf = (id: string) => zones.find((z) => zoneId(z.n) === id)?.n;
  const scheduleOf = (id: string) => RACHIO_SCHEDULES.find((s) => ids.schedule(s.name) === id);
  const online = (ctx: DemoCtx) => ctx.get(ids.online)?.state === 'on';
  /** The controller-wide actions name controllers (any whose name is in `devices`), or all of them. */
  const named = (data: Record<string, any>) => data.devices === undefined || String(data.devices).includes(NAME);

  return {
    device: demoDevice(RACHIO_DEVICE, 'Rachio', opts.zones16 ? 'GENERATION3_16ZONE' : 'GENERATION3_8ZONE', NAME, {
      identifiers: [['rachio', 'R3DEMO8Z0001']],
      connections: [['mac', '00:1d:c9:4a:7e:12']],
      configuration_url: 'https://app.rach.io',
    }),
    platform: 'rachio',
    entities,
    services: {
      switch: ['turn_on', 'turn_off', 'toggle'],
      rachio: ['start_watering', 'start_multiple_zone_schedule', 'set_zone_moisture_percent', 'pause_watering', 'resume_watering', 'stop_watering'],
    },
    service(ctx, domain, service, data) {
      const id = String(data.entity_id ?? '');
      if (!online(ctx) && (domain === 'rachio' || zoneOf(id) || scheduleOf(id))) throw new Error('The controller is offline');
      if (domain === 'switch') {
        const on = service === 'turn_on' || (service === 'toggle' && ctx.get(id)?.state !== 'on');
        if (id === ids.standby || id === ids.rain_delay) {
          ctx.set(id, on ? 'on' : 'off');
          if (on && id === ids.standby) stop(ctx);
          return true;
        }
        const z = zoneOf(id);
        const s = scheduleOf(id);
        if (!on && (z || s)) {
          // a zone's or a schedule's off stops all watering on the controller
          stop(ctx);
          return true;
        }
        if (z) {
          stop(ctx);
          run = { zone: z, ends: ctx.time + 10 * 60 };
          show(ctx);
          return true;
        }
        if (s) {
          stop(ctx);
          queue = s.runs.map(([zone, minutes]) => ({ zone, minutes }));
          startNext(ctx, s.name);
          return true;
        }
        return false;
      }
      if (domain !== 'rachio') return false;
      switch (service) {
        case 'start_watering': {
          const z = zoneOf(id);
          const s = scheduleOf(id);
          stop(ctx);
          if (z) {
            const minutes = Math.min(180, Number(data.duration ?? 10));
            run = { zone: z, ends: ctx.time + minutes * 60 };
            show(ctx);
          } else if (s) {
            queue = s.runs.map(([zone, minutes]) => ({ zone, minutes }));
            startNext(ctx, s.name);
          }
          return true;
        }
        case 'start_multiple_zone_schedule': {
          const list = ([] as string[]).concat(data.entity_ids ?? data.entity_id ?? []);
          const mins = String(data.duration ?? '10')
            .split(',')
            .map((m) => Number(m.trim()));
          const picked = list.flatMap((e, i) => {
            const z = zoneOf(e);
            return z ? [{ zone: z, minutes: mins[i] ?? mins[0] ?? 10 }] : [];
          });
          if (!picked.length) throw new Error('No matching zones found in given entity_ids');
          stop(ctx);
          queue = picked;
          startNext(ctx);
          return true;
        }
        case 'pause_watering':
          if (run && named(data)) {
            paused = { zone: run.zone, left: Math.max(0, run.ends - ctx.time), until: ctx.time + Number(data.duration ?? 60) * 60, schedule: run.schedule };
            run = undefined;
            // the zone's paused webhook turns its switch off
            show(ctx);
          }
          return true;
        case 'resume_watering':
          if (paused && named(data)) {
            run = { zone: paused.zone, ends: ctx.time + paused.left, schedule: paused.schedule };
            paused = undefined;
            show(ctx);
          }
          return true;
        case 'stop_watering':
          if (named(data)) stop(ctx);
          return true;
        case 'set_zone_moisture_percent':
          // the zone's moisture balance, kept in Rachio's cloud: nothing to read back
          if (!zoneOf(id)) throw new Error('Moisture can only be set on a zone');
          return true;
        default:
          return false;
      }
    },
    tick(ctx) {
      // a review picture set the switches itself: let it be
      if (run && ctx.get(zoneId(run.zone))?.state !== 'on') {
        run = undefined;
        queue = [];
      }
      if (run && ctx.time >= run.ends) startNext(ctx, run.schedule);
      if (paused && ctx.time >= paused.until) {
        run = { zone: paused.zone, ends: ctx.time + paused.left, schedule: paused.schedule };
        paused = undefined;
        show(ctx);
      }
    },
  };
}
