import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';
import { livePosition, MP } from '../../shared/media';

/**
 * A Sonos household as Home Assistant's Sonos integration (core, 2026.12)
 * sets it up: a Sonos One in the kitchen and an Era 300 in the living room.
 * Each speaker gets what the integration gives a speaker with a microphone
 * and no battery, sub or TV input:
 *  - its media player (the room's name; device class speaker), whose source
 *    list is the household's Sonos favorites;
 *  - Bass, Treble and Balance numbers (configuration);
 *  - Crossfade and Loudness switches, and Status light and Touch controls,
 *    which the integration leaves off until they're turned on (they're on here);
 *  - a Microphone binary sensor (diagnostic: on while the microphone is on);
 *  - a Cancel announcement button (off by default; on here);
 *  - a switch for each alarm that plays on it ("Weekdays alarm 07:00").
 * The household's favorites sensor (no device; off by default) is on here too.
 *
 * Both cards share this one household (the demo page adds it once): the One's
 * card binds the kitchen, the Era 300's the living room. Album art is drawn
 * here, and the tracks, artists and favorites are made up.
 */
export interface SonosFixtureOptions {
  /** The speaker the fixture's device is (the other one is an extra device). */
  main?: 'one' | 'era300';
  /** Play on its own (track changes at the end of each one); otherwise only service calls change it. */
  simulate?: boolean;
}

export const SONOS_ONE_DEVICE = 'demo_sonos_one';
export const SONOS_ERA_DEVICE = 'demo_sonos_era300';

/** What the Sonos media player supports (with favorites, so a source list). */
export const SONOS_FEATURES =
  MP.BROWSE_MEDIA |
  MP.CLEAR_PLAYLIST |
  MP.GROUPING |
  MP.MEDIA_ANNOUNCE |
  MP.MEDIA_ENQUEUE |
  MP.NEXT_TRACK |
  MP.PAUSE |
  MP.PLAY |
  MP.PLAY_MEDIA |
  MP.PREVIOUS_TRACK |
  MP.REPEAT_SET |
  MP.SEARCH_MEDIA |
  MP.SEEK |
  MP.SHUFFLE_SET |
  MP.STOP |
  MP.VOLUME_MUTE |
  MP.VOLUME_SET |
  MP.SELECT_SOURCE;

interface Track {
  title: string;
  artist: string;
  album: string;
  /** Seconds. */
  length: number;
  /** The cover's two colours and its motif. */
  art: [string, string, number];
}

/** The queue both speakers play from (made up). */
export const DEMO_QUEUE: Track[] = [
  { title: 'Golden Hour Drive', artist: 'Coastline Radio', album: 'Postcards', length: 214, art: ['#f6a04d', '#b8325b', 0] },
  { title: 'Paper Lanterns', artist: 'Juniper & Vale', album: 'Night Market', length: 247, art: ['#1f3b73', '#e8b04a', 1] },
  { title: 'Low Tide', artist: 'The Harbor Sessions', album: 'Saltwater', length: 198, art: ['#2f8f9d', '#e9f1ee', 2] },
  { title: 'Morning Static', artist: 'Ada Lindqvist', album: 'Signals', length: 231, art: ['#6a4c93', '#ffcad4', 3] },
  { title: 'Slow Dance in the Kitchen', artist: 'Marlowe', album: 'Rooms', length: 226, art: ['#2d6a4f', '#f4d58d', 1] },
  { title: 'Northern Lights', artist: 'Ivory Coast Line', album: 'Aurora', length: 262, art: ['#0b132b', '#5bc0be', 2] },
  { title: 'Sunday Paper', artist: 'Coastline Radio', album: 'Postcards', length: 189, art: ['#f6a04d', '#b8325b', 0] },
  { title: 'Little Victories', artist: 'June Arcade', album: 'Pocket Change', length: 205, art: ['#ef476f', '#ffd166', 3] },
];

/** The household's favorites (made up): the media players' source list. */
export const DEMO_FAVORITES = ['Morning Coffee', 'Dinner Jazz', 'Focus', 'Classic Soul', 'Evening Radio'];

/** A radio station, for the favorites that are stations. */
const STATIONS: Record<string, { show: string; art: [string, string, number] }> = {
  'Evening Radio': { show: 'The Late Set', art: ['#22223b', '#f2e9e4', 4] },
};

/** An album cover for the demo (an SVG data URI): two colours and a motif. */
export function demoCover([a, b, motif]: [string, string, number], label = ''): string {
  const shapes = [
    `<circle cx="150" cy="170" r="86" fill="${b}" opacity="0.9"/><rect x="0" y="210" width="300" height="90" fill="${a}" opacity="0.55"/>`,
    `<g fill="${b}">${[0, 1, 2, 3, 4].map((i) => `<rect x="${40 + i * 48}" y="${60 + (i % 2) * 30}" width="28" height="${150 - (i % 3) * 25}" rx="14"/>`).join('')}</g>`,
    `<path d="M0 190 Q75 150 150 190 T300 190 V300 H0Z" fill="${b}" opacity="0.85"/><path d="M0 230 Q75 195 150 230 T300 230 V300 H0Z" fill="${b}" opacity="0.6"/>`,
    `<g fill="none" stroke="${b}" stroke-width="10">${[30, 60, 90, 120].map((r) => `<circle cx="150" cy="150" r="${r}"/>`).join('')}</g>`,
    `<g fill="${b}"><rect x="40" y="120" width="220" height="10" rx="5"/><rect x="70" y="150" width="160" height="10" rx="5"/><rect x="100" y="180" width="100" height="10" rx="5"/></g>`,
  ];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${a}" stop-opacity="0.7"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/>${shapes[motif % shapes.length]}${label ? `<text x="20" y="40" font-family="sans-serif" font-size="20" font-weight="700" fill="${b}">${label}</text>` : ''}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

interface Speaker {
  key: 'one' | 'era300';
  device: string;
  room: string;
  slug: string;
  model: string;
  modelId: string;
  uid: string;
  mac: string;
  ip: string;
}

const SPEAKERS: Speaker[] = [
  {
    key: 'one',
    device: SONOS_ONE_DEVICE,
    room: 'Kitchen',
    slug: 'kitchen',
    model: 'One',
    modelId: 'S18',
    uid: 'RINCON_48A6B8C2D1E401400',
    mac: '48:a6:b8:c2:d1:e4',
    ip: '192.168.1.41',
  },
  {
    key: 'era300',
    device: SONOS_ERA_DEVICE,
    room: 'Living Room',
    slug: 'living_room',
    model: 'Era 300',
    modelId: 'S41',
    uid: 'RINCON_C43875A9F02B01400',
    mac: 'c4:38:75:a9:f0:2b',
    ip: '192.168.1.42',
  },
];

/** The entity ids of a speaker in the demo household. */
export const sonosIds = (key: 'one' | 'era300' = 'one') => {
  const s = SPEAKERS.find((x) => x.key === key)!.slug;
  return {
    player: `media_player.${s}`,
    bass: `number.${s}_bass`,
    treble: `number.${s}_treble`,
    balance: `number.${s}_balance`,
    crossfade: `switch.${s}_crossfade`,
    loudness: `switch.${s}_loudness`,
    statusLight: `switch.${s}_status_light`,
    touch: `switch.${s}_touch_controls`,
    mic: `binary_sensor.${s}_microphone`,
    cancel: `button.${s}_cancel_announcement`,
  };
};
export const SONOS_FAVORITES_SENSOR = 'sensor.sonos_favorites';

/** An alarm switch's entity id, from the name it had when the integration set it up. */
export const sonosAlarmEntity = (slug: string, recurrence: string, time: string) =>
  `switch.${slug}_${alarmName(recurrence, time).toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;

const RECURRENCE: Record<string, string> = { DAILY: 'Daily', WEEKDAYS: 'Weekdays', WEEKENDS: 'Weekends', ONCE: 'Once' };
/** The alarm switch's name, as the integration gives it: "Weekdays alarm 07:00". */
export const alarmName = (recurrence: string, time: string) =>
  `${RECURRENCE[recurrence] ?? recurrence.charAt(0) + recurrence.slice(1).toLowerCase()} alarm ${time.slice(0, 5)}`;

/** Whether an alarm with this recurrence goes off today (as the integration works it out). */
function scheduledToday(recurrence: string): boolean {
  const day = new Date().getDay();
  return (
    recurrence === 'DAILY' ||
    recurrence === 'ONCE' ||
    (recurrence === 'WEEKENDS' && (day === 0 || day === 6)) ||
    (recurrence === 'WEEKDAYS' && day !== 0 && day !== 6) ||
    (recurrence.startsWith('ON_') && recurrence.includes(String(day)))
  );
}

/** The media attributes of a track (or a station) at a position, as the media player shows them. */
export function mediaAttrs(i: number, position: number): Record<string, unknown> {
  const t = DEMO_QUEUE[((i % DEMO_QUEUE.length) + DEMO_QUEUE.length) % DEMO_QUEUE.length];
  return {
    media_content_id: `x-sonos-http:demo%2f${encodeURIComponent(t.title.toLowerCase().replace(/\s+/g, '-'))}.flac`,
    media_content_type: 'music',
    media_duration: t.length,
    media_position: Math.max(0, Math.min(t.length, Math.round(position))),
    media_position_updated_at: new Date().toISOString(),
    media_title: t.title,
    media_artist: t.artist,
    media_album_name: t.album,
    media_channel: undefined,
    media_playlist: undefined,
    entity_picture: demoCover(t.art),
    queue_position: i % DEMO_QUEUE.length,
    queue_size: DEMO_QUEUE.length,
    source: undefined,
  };
}

/** A favorite that's a station, as it plays: the station's name as the channel, the show as the title. */
function stationAttrs(name: string): Record<string, unknown> {
  const st = STATIONS[name];
  return {
    media_content_id: `x-sonosapi-stream:demo_${name.toLowerCase().replace(/\s+/g, '_')}?sid=254&flags=8224&sn=0`,
    media_content_type: 'music',
    media_duration: undefined,
    media_position: undefined,
    media_position_updated_at: undefined,
    media_title: st.show,
    media_artist: undefined,
    media_album_name: undefined,
    media_channel: name,
    media_playlist: undefined,
    entity_picture: demoCover(st.art, name),
    queue_position: undefined,
    queue_size: undefined,
    source: undefined,
  };
}

const MEDIA_KEYS = [
  'media_content_id',
  'media_content_type',
  'media_duration',
  'media_position',
  'media_position_updated_at',
  'media_title',
  'media_artist',
  'media_album_name',
  'media_channel',
  'media_playlist',
  'entity_picture',
  'queue_position',
  'queue_size',
  'source',
];

export function sonosFixture(opts: SonosFixtureOptions = {}): DemoFixture {
  const main = SPEAKERS.find((s) => s.key === (opts.main ?? 'one'))!;
  const other = SPEAKERS.find((s) => s !== main)!;
  const entities: DemoEntity[] = [];
  const devices = SPEAKERS.map((s) =>
    demoDevice(s.device, 'Sonos', s.model, s.room, {
      model_id: s.modelId,
      sw_version: '18.2',
      identifiers: [['sonos', s.uid]],
      connections: [
        ['mac', s.mac],
        ['upnp', `uuid:${s.uid}`],
      ],
      config_entries: ['demo_sonos_entry'],
      primary_config_entry: 'demo_sonos_entry',
      configuration_url: `http://${s.ip}:1400/support/review`,
    }),
  );
  const cfg = { entity_category: 'config' as const };
  for (const s of SPEAKERS) {
    const ids = sonosIds(s.key);
    const reg = (extra: Record<string, unknown> = {}) => ({ device_id: s.device, ...extra });
    const n = (x: string) => `${s.room} ${x}`;
    const playing = s.key === 'one';
    entities.push(
      {
        entity_id: ids.player,
        state: playing ? 'playing' : 'idle',
        attributes: {
          friendly_name: s.room,
          device_class: 'speaker',
          supported_features: SONOS_FEATURES,
          volume_level: playing ? 0.28 : 0.2,
          is_volume_muted: false,
          shuffle: false,
          repeat: 'off',
          source_list: [...DEMO_FAVORITES],
          group_members: [ids.player],
          ...(playing ? mediaAttrs(0, 73) : { media_content_type: 'music' }),
        },
        reg: reg(),
      },
      { entity_id: ids.bass, state: playing ? '2' : '0', attributes: { friendly_name: n('Bass'), min: -10, max: 10, step: 1, mode: 'auto' }, reg: reg({ ...cfg, translation_key: 'bass' }) },
      { entity_id: ids.treble, state: '0', attributes: { friendly_name: n('Treble'), min: -10, max: 10, step: 1, mode: 'auto' }, reg: reg({ ...cfg, translation_key: 'treble' }) },
      { entity_id: ids.balance, state: '0', attributes: { friendly_name: n('Balance'), min: -100, max: 100, step: 1, mode: 'auto' }, reg: reg({ ...cfg, translation_key: 'balance' }) },
      { entity_id: ids.crossfade, state: 'off', attributes: { friendly_name: n('Crossfade'), icon: 'mdi:swap-horizontal' }, reg: reg({ ...cfg, translation_key: 'cross_fade' }) },
      { entity_id: ids.loudness, state: 'on', attributes: { friendly_name: n('Loudness'), icon: 'mdi:bullhorn-variant' }, reg: reg({ ...cfg, translation_key: 'loudness' }) },
      { entity_id: ids.statusLight, state: 'on', attributes: { friendly_name: n('Status light'), icon: 'mdi:led-on' }, reg: reg({ ...cfg, translation_key: 'status_light' }) },
      { entity_id: ids.touch, state: 'on', attributes: { friendly_name: n('Touch controls'), icon: 'mdi:gesture-tap' }, reg: reg({ ...cfg, translation_key: 'buttons_enabled' }) },
      { entity_id: ids.mic, state: 'on', attributes: { friendly_name: n('Microphone'), icon: 'mdi:microphone' }, reg: reg({ entity_category: 'diagnostic', translation_key: 'microphone' }) },
      { entity_id: ids.cancel, state: 'unknown', attributes: { friendly_name: n('Cancel announcement'), icon: 'mdi:cancel' }, reg: reg({ translation_key: 'cancel_announcement' }) },
    );
  }
  // The kitchen's alarms: weekday mornings (on) and Saturday's (off).
  const alarms: Array<[string, number, string, string, number, boolean]> = [
    ['kitchen', 3, 'WEEKDAYS', '07:00:00', 0.25, true],
    ['kitchen', 4, 'WEEKENDS', '09:30:00', 0.18, false],
  ];
  for (const [slug, id, rec, time, vol, on] of alarms) {
    const s = SPEAKERS.find((x) => x.slug === slug)!;
    entities.push({
      // named when it's set up, from its name then ("Kitchen Weekdays alarm 07:00"): it keeps that id
      entity_id: sonosAlarmEntity(slug, rec, time),
      state: on ? 'on' : 'off',
      attributes: {
        friendly_name: `${s.room} ${alarmName(rec, time)}`,
        icon: 'mdi:alarm',
        alarm_id: String(id),
        time,
        duration: '01:00:00',
        recurrence: rec,
        volume: vol,
        play_mode: 'SHUFFLE_NOREPEAT',
        scheduled_today: scheduledToday(rec),
        include_linked_zones: false,
      },
      reg: { device_id: s.device, entity_category: 'config' },
    });
  }
  entities.push({
    entity_id: SONOS_FAVORITES_SENSOR,
    state: String(DEMO_FAVORITES.length),
    attributes: {
      friendly_name: 'Sonos favorites',
      unit_of_measurement: 'items',
      icon: 'mdi:star',
      items: Object.fromEntries(DEMO_FAVORITES.map((f, i) => [`FV:2/${10 + i}`, f])),
    },
    reg: { device_id: undefined, translation_key: 'favorites' },
  });

  // Where each speaker's queue is (index), and the coordinator each speaker follows.
  const qi: Record<string, number> = { [sonosIds('one').player]: 0, [sonosIds('era300').player]: 0 };
  const players = SPEAKERS.map((s) => sonosIds(s.key).player);
  const groupOf = (ctx: DemoCtx, id: string): string[] => (ctx.get(id)?.attributes.group_members as string[]) ?? [id];
  const coordinatorOf = (ctx: DemoCtx, id: string) => groupOf(ctx, id)[0] ?? id;
  /** Set the group's playback (state and media) from its coordinator's. */
  const syncGroup = (ctx: DemoCtx, coord: string) => {
    const c = ctx.get(coord);
    if (!c) return;
    const media = Object.fromEntries(MEDIA_KEYS.map((k) => [k, c.attributes[k]]));
    for (const m of groupOf(ctx, coord)) {
      if (m === coord) continue;
      ctx.set(m, c.state, { ...media, shuffle: c.attributes.shuffle, repeat: c.attributes.repeat });
    }
  };
  const playTrack = (ctx: DemoCtx, coord: string, i: number, position = 0, state = 'playing') => {
    qi[coord] = ((i % DEMO_QUEUE.length) + DEMO_QUEUE.length) % DEMO_QUEUE.length;
    ctx.set(coord, state, mediaAttrs(qi[coord], position));
    syncGroup(ctx, coord);
  };
  const setState = (ctx: DemoCtx, coord: string, state: string) => {
    const c = ctx.get(coord);
    if (!c) return;
    const pos = livePosition(c.attributes, c.state === 'playing');
    ctx.set(coord, state, pos !== undefined ? { media_position: Math.round(pos), media_position_updated_at: new Date().toISOString() } : {});
    syncGroup(ctx, coord);
  };
  const svcPlayer = (data: Record<string, any>): string[] => {
    const e = data.entity_id;
    return (Array.isArray(e) ? e : [e]).filter((x: string) => players.includes(x));
  };

  const fx: DemoFixture = {
    device: devices.find((d) => d.id === main.device)!,
    extraDevices: devices.filter((d) => d.id === other.device),
    platform: 'sonos',
    entities,
    services: {
      media_player: [
        'media_play',
        'media_pause',
        'media_play_pause',
        'media_stop',
        'media_next_track',
        'media_previous_track',
        'media_seek',
        'volume_set',
        'volume_mute',
        'volume_up',
        'volume_down',
        'shuffle_set',
        'repeat_set',
        'select_source',
        'play_media',
        'clear_playlist',
        'join',
        'unjoin',
      ],
      sonos: ['snapshot', 'restore', 'set_sleep_timer', 'clear_sleep_timer', 'play_queue', 'remove_from_queue', 'get_queue', 'update_alarm'],
      number: ['set_value'],
      switch: ['turn_on', 'turn_off', 'toggle'],
      button: ['press'],
    },
    service(ctx, domain, service, data) {
      if (domain === 'number' && service === 'set_value') {
        ctx.set(data.entity_id, String(Math.round(Number(data.value))));
        return true;
      }
      if (domain === 'switch') {
        const id = data.entity_id as string;
        const cur = ctx.get(id);
        if (!cur) return false;
        const on = service === 'toggle' ? cur.state !== 'on' : service === 'turn_on';
        ctx.set(id, on ? 'on' : 'off');
        return true;
      }
      if (domain === 'button' && service === 'press') {
        ctx.set(data.entity_id, new Date().toISOString());
        return true;
      }
      if (domain === 'sonos') {
        const [id] = svcPlayer(data);
        if (!id) return false;
        const coord = coordinatorOf(ctx, id);
        switch (service) {
          case 'get_queue':
            return {
              response: {
                [id]: DEMO_QUEUE.map((t) => ({
                  media_title: t.title,
                  media_album_name: t.album,
                  media_artist: t.artist,
                  media_content_id: `x-sonos-http:demo%2f${encodeURIComponent(t.title.toLowerCase().replace(/\s+/g, '-'))}.flac`,
                })),
              },
            };
          case 'play_queue':
            playTrack(ctx, coord, Number(data.queue_position ?? 0));
            return true;
          case 'update_alarm': {
            const alarm = entities.find((e) => e.attributes?.alarm_id === String(data.alarm_id));
            const cur = alarm && ctx.get(alarm.entity_id);
            if (!alarm || !cur) throw new Error(`Alarm ${data.alarm_id} not found`);
            const time = data.time ? `${String(data.time).slice(0, 5)}:00` : cur.attributes.time;
            const room = SPEAKERS.find((s) => s.device === alarm.reg?.device_id)?.room ?? '';
            ctx.set(alarm.entity_id, data.enabled === undefined ? cur.state : data.enabled ? 'on' : 'off', {
              time,
              friendly_name: `${room} ${alarmName(cur.attributes.recurrence, time)}`,
              ...(data.volume !== undefined ? { volume: Number(data.volume) } : {}),
              ...(data.include_linked_zones !== undefined ? { include_linked_zones: !!data.include_linked_zones } : {}),
            });
            return true;
          }
          default:
            // set_sleep_timer, clear_sleep_timer, snapshot, restore, remove_from_queue: nothing the entities show
            return true;
        }
      }
      if (domain !== 'media_player') return false;
      const ids = svcPlayer(data);
      if (!ids.length) return false;
      for (const id of ids) {
        const coord = coordinatorOf(ctx, id);
        const c = ctx.get(coord);
        if (!c) continue;
        const pos = livePosition(c.attributes, c.state === 'playing') ?? 0;
        switch (service) {
          case 'media_play':
            if (c.attributes.media_title) setState(ctx, coord, 'playing');
            else playTrack(ctx, coord, qi[coord] ?? 0);
            break;
          case 'media_pause':
          case 'media_stop':
            setState(ctx, coord, 'paused');
            break;
          case 'media_play_pause':
            if (c.state === 'playing') setState(ctx, coord, 'paused');
            else if (c.attributes.media_title) setState(ctx, coord, 'playing');
            else playTrack(ctx, coord, qi[coord] ?? 0);
            break;
          case 'media_next_track':
            playTrack(ctx, coord, (qi[coord] ?? 0) + 1, 0, c.state === 'paused' ? 'paused' : 'playing');
            break;
          case 'media_previous_track':
            // As Sonos does: back to the start, unless it's only just begun.
            playTrack(ctx, coord, pos > 3 ? (qi[coord] ?? 0) : (qi[coord] ?? 0) - 1, 0, c.state === 'paused' ? 'paused' : 'playing');
            break;
          case 'media_seek':
            ctx.set(coord, undefined, { media_position: Math.round(Number(data.seek_position)), media_position_updated_at: new Date().toISOString() });
            syncGroup(ctx, coord);
            break;
          case 'volume_set':
            ctx.set(id, undefined, { volume_level: Math.max(0, Math.min(1, Number(data.volume_level))) });
            break;
          case 'volume_up':
          case 'volume_down': {
            const v = Number(ctx.get(id)?.attributes.volume_level ?? 0) + (service === 'volume_up' ? 0.02 : -0.02);
            ctx.set(id, undefined, { volume_level: Math.max(0, Math.min(1, Math.round(v * 100) / 100)) });
            break;
          }
          case 'volume_mute':
            ctx.set(id, undefined, { is_volume_muted: !!data.is_volume_muted });
            break;
          case 'shuffle_set':
            ctx.set(coord, undefined, { shuffle: !!data.shuffle });
            syncGroup(ctx, coord);
            break;
          case 'repeat_set':
            ctx.set(coord, undefined, { repeat: data.repeat });
            syncGroup(ctx, coord);
            break;
          case 'select_source': {
            const name = String(data.source);
            if (!DEMO_FAVORITES.includes(name)) throw new Error(`Could not find a Sonos favorite: ${name}`);
            if (STATIONS[name]) ctx.set(coord, 'playing', stationAttrs(name));
            else playTrack(ctx, coord, DEMO_FAVORITES.indexOf(name) * 2);
            syncGroup(ctx, coord);
            break;
          }
          case 'clear_playlist':
            ctx.set(coord, 'idle', Object.fromEntries(MEDIA_KEYS.map((k) => [k, undefined])));
            syncGroup(ctx, coord);
            break;
          case 'join': {
            const add = (Array.isArray(data.group_members) ? data.group_members : [data.group_members]).filter(
              (m: string) => players.includes(m) && m !== coord,
            );
            const group = [coord, ...groupOf(ctx, coord).filter((m) => m !== coord), ...add.filter((m: string) => !groupOf(ctx, coord).includes(m))];
            for (const m of group) ctx.set(m, undefined, { group_members: group });
            syncGroup(ctx, coord);
            break;
          }
          case 'unjoin': {
            const group = groupOf(ctx, id).filter((m) => m !== id);
            for (const m of group) ctx.set(m, undefined, { group_members: group });
            // Left on its own, a speaker stops: it has nothing of its own queued.
            ctx.set(id, 'idle', { group_members: [id], ...Object.fromEntries(MEDIA_KEYS.map((k) => [k, undefined])), media_content_type: 'music' });
            break;
          }
          default:
            break;
        }
      }
      return true;
    },
    tick(ctx) {
      if (!opts.simulate) return;
      // The next track when one ends (a coordinator's queue only; stations run on).
      for (const id of players) {
        const c = ctx.get(id);
        if (!c || c.state !== 'playing' || coordinatorOf(ctx, id) !== id) continue;
        const a = c.attributes;
        const pos = livePosition(a, true);
        if (pos !== undefined && typeof a.media_duration === 'number' && pos >= a.media_duration - 0.5) {
          const rep = a.repeat;
          playTrack(ctx, id, rep === 'one' ? (qi[id] ?? 0) : (qi[id] ?? 0) + 1);
        }
      }
    },
  };
  return fx;
}
