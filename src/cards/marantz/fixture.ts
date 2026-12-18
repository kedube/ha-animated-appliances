import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';
import { livePosition, MP } from '../../shared/media';
import { demoCover } from '../sonos/fixture';

/**
 * A HEOS household as Home Assistant's HEOS integration (core, 2026.12) sets
 * it up: a Marantz NA6006 in the lounge and a Denon Home 150 in the study, one media player each (named after the player, as the HEOS app
 * names it; no other entities). Each player's device has HEOS's model split
 * into manufacturer and model ("Marantz" / "NA6006"), its serial number,
 * firmware and HEOS player id.
 *
 * Signed in to a HEOS account, the source list is the account's favorites
 * and then every HEOS player's inputs ("Lounge - Optical In 1"). The
 * NA6006 plays its queue from a music server; a favorite here is a TuneIn
 * station. The tracks, artists, favorites and the station are made up, and
 * the covers drawn here.
 */
export interface MarantzFixtureOptions {
  /** Play on its own (the next track at the end of each); otherwise only service calls change it. */
  simulate?: boolean;
}

export const NA6006_DEVICE = 'demo_heos_na6006';
export const HEOS_STUDY_DEVICE = 'demo_heos_home150';
export const NA6006_PLAYER = 'media_player.lounge';
export const STUDY_PLAYER = 'media_player.study';

/** What every HEOS media player supports. */
const BASE =
  MP.VOLUME_MUTE | MP.VOLUME_SET | MP.VOLUME_STEP | MP.CLEAR_PLAYLIST | MP.SELECT_SOURCE | MP.PLAY_MEDIA | MP.GROUPING | MP.BROWSE_MEDIA | MP.MEDIA_ENQUEUE;
/** And what it adds from what the source playing allows: a track from the queue… */
export const HEOS_TRACK_FEATURES = BASE | MP.PLAY | MP.PAUSE | MP.STOP | MP.PREVIOUS_TRACK | MP.NEXT_TRACK | MP.REPEAT_SET | MP.SHUFFLE_SET;
/** …a station (no skipping, so no shuffle or repeat either)… */
export const HEOS_STATION_FEATURES = BASE | MP.PLAY | MP.PAUSE | MP.STOP;
/** …or an input. */
export const HEOS_INPUT_FEATURES = BASE | MP.PLAY | MP.STOP;

interface Track {
  title: string;
  artist: string;
  album: string;
  /** Seconds. */
  length: number;
  art: [string, string, number];
}

/** The NA6006's queue (made up). */
export const NA_QUEUE: Track[] = [
  { title: 'Quiet Harbour', artist: 'Mara Velde', album: 'Tidewater', length: 272, art: ['#203a43', '#d9c27a', 2] },
  { title: 'Paper Moons', artist: 'The Linden Trio', album: 'Small Hours', length: 318, art: ['#3d2c4e', '#f0c38e', 3] },
  { title: 'Glass Orchard', artist: 'Ines Halvorsen', album: 'Orchard', length: 241, art: ['#6b8f71', '#f4efe6', 1] },
  { title: 'After the Rain', artist: 'Mara Velde', album: 'Tidewater', length: 296, art: ['#203a43', '#d9c27a', 2] },
  { title: 'Lantern Street', artist: 'Okon & Reyes', album: 'City Lights at Dusk', length: 355, art: ['#a23b2a', '#f6d8a8', 0] },
  { title: 'Slow Current', artist: 'The Linden Trio', album: 'Small Hours', length: 263, art: ['#3d2c4e', '#f0c38e', 3] },
];

/** The HEOS account's favorites (made up). */
export const NA_FAVORITES = ['Evening Radio', 'Late Night Jazz', 'Sunday Classics'];

/** The players' inputs, as the source list names them. */
export const NA_INPUTS = ['Lounge - Optical In 1', 'Lounge - Coaxial In 1', 'Study - AUX In 1'];

/** A favorite that's a station: its name, and what's on it now. */
const STATION = { name: 'Evening Radio', song: 'Night Swim', artist: 'Lena Ashby', album: 'Shorelines', art: ['#22223b', '#f2e9e4', 4] as [string, string, number] };

/** HEOS's music sources (media_source_id). */
const SID = { tunein: 3, server: 1024, inputs: 1027 };

/** Every media attribute a now-playing change sets (cleared when it's not given). */
const MEDIA_KEYS = [
  'media_content_id',
  'media_content_type',
  'media_duration',
  'media_position',
  'media_position_updated_at',
  'media_title',
  'media_artist',
  'media_album_name',
  'entity_picture',
  'source',
  'media_album_id',
  'media_queue_id',
  'media_source_id',
  'media_station',
  'media_type',
  'supported_features',
];

const cleared = () => Object.fromEntries(MEDIA_KEYS.map((k) => [k, undefined]));

/** Nothing to play (a stopped player with an empty queue): what a lone HEOS player supports then. */
export const heosIdleAttrs = (): Record<string, unknown> => ({ ...cleared(), supported_features: BASE | MP.PLAY | MP.STOP });

const mediaId = (t: Track) => `demo-${t.title.toLowerCase().replace(/\W+/g, '-')}`;

/** A track from the queue (queue_id from 1) at a position. */
export function heosTrackAttrs(queue: Track[], qid: number, position: number): Record<string, unknown> {
  const t = queue[qid - 1];
  return {
    ...cleared(),
    media_content_id: mediaId(t),
    media_content_type: 'music',
    media_duration: t.length,
    media_position: Math.max(0, Math.min(t.length, Math.round(position))),
    media_position_updated_at: new Date().toISOString(),
    media_title: t.title,
    media_artist: t.artist,
    media_album_name: t.album,
    entity_picture: demoCover(t.art),
    media_album_id: `demo-album-${t.album.toLowerCase().replace(/\W+/g, '-')}`,
    media_queue_id: qid,
    media_source_id: SID.server,
    media_station: undefined,
    media_type: 'song',
    supported_features: HEOS_TRACK_FEATURES,
  };
}

/** The station favorite as it plays: what's on as the song, the station's name as the source. */
export function heosStationAttrs(): Record<string, unknown> {
  return {
    ...cleared(),
    media_content_id: 's24940',
    media_content_type: 'music',
    media_title: STATION.song,
    media_artist: STATION.artist,
    media_album_name: STATION.album,
    entity_picture: demoCover(STATION.art, STATION.name),
    source: STATION.name,
    media_source_id: SID.tunein,
    media_station: STATION.name,
    media_type: 'station',
    supported_features: HEOS_STATION_FEATURES,
  };
}

/** An input as it plays. */
export function heosInputAttrs(source: string): Record<string, unknown> {
  const name = source.slice(source.lastIndexOf(' - ') + 3);
  return {
    ...cleared(),
    media_content_id: `inputs/${name.toLowerCase().replace(/\s+/g, '_')}`,
    media_content_type: 'music',
    media_title: name,
    source,
    media_source_id: SID.inputs,
    media_type: 'station',
    supported_features: HEOS_INPUT_FEATURES,
  };
}

interface Player {
  device: string;
  entity: string;
  room: string;
  manufacturer: string;
  model: string;
  serial: string;
  version: string;
  pid: number;
}

const PLAYERS: Player[] = [
  {
    device: NA6006_DEVICE,
    entity: NA6006_PLAYER,
    room: 'Lounge',
    manufacturer: 'Marantz',
    model: 'NA6006',
    serial: 'AKK21190314765',
    version: '3.84.425',
    pid: -1426789311,
  },
  {
    device: HEOS_STUDY_DEVICE,
    entity: STUDY_PLAYER,
    room: 'Study',
    manufacturer: 'Denon',
    model: 'Home 150',
    serial: 'BME28210511042',
    version: '3.84.425',
    pid: 1874425208,
  },
];

export function marantzFixture(opts: MarantzFixtureOptions = {}): DemoFixture {
  const devices = PLAYERS.map((p) =>
    demoDevice(p.device, p.manufacturer, p.model, p.room, {
      serial_number: p.serial,
      sw_version: p.version,
      identifiers: [['heos', String(p.pid)]],
      config_entries: ['demo_heos_entry'],
      primary_config_entry: 'demo_heos_entry',
    }),
  );
  const sources = [...NA_FAVORITES, ...NA_INPUTS];
  // each player's own queue (HEOS numbers it from 1) and the queue entry it's on
  const queues: Record<string, Track[]> = { [NA6006_PLAYER]: [...NA_QUEUE], [STUDY_PLAYER]: [] };
  const at: Record<string, number> = { [NA6006_PLAYER]: 1, [STUDY_PLAYER]: 0 };
  const entities: DemoEntity[] = PLAYERS.map((p) => {
    const main = p.entity === NA6006_PLAYER;
    return {
      entity_id: p.entity,
      state: main ? 'playing' : 'idle',
      attributes: {
        friendly_name: p.room,
        supported_features: main ? HEOS_TRACK_FEATURES : BASE | MP.PLAY | MP.STOP,
        volume_level: main ? 0.34 : 0.2,
        is_volume_muted: false,
        shuffle: false,
        repeat: 'off',
        source_list: [...sources],
        group_members: [p.entity],
        ...(main ? heosTrackAttrs(queues[p.entity], 1, 29) : {}),
      },
      reg: { device_id: p.device },
    };
  });

  const players = PLAYERS.map((p) => p.entity);
  const groupOf = (ctx: DemoCtx, id: string): string[] => (ctx.get(id)?.attributes.group_members as string[]) ?? [id];
  const leaderOf = (ctx: DemoCtx, id: string) => groupOf(ctx, id)[0] ?? id;
  /** The group plays what its leader plays. */
  const syncGroup = (ctx: DemoCtx, lead: string) => {
    const c = ctx.get(lead);
    if (!c) return;
    const media = Object.fromEntries(MEDIA_KEYS.map((k) => [k, c.attributes[k]]));
    for (const m of groupOf(ctx, lead)) {
      if (m !== lead) ctx.set(m, c.state, { ...media, shuffle: c.attributes.shuffle, repeat: c.attributes.repeat });
    }
  };
  const playQueue = (ctx: DemoCtx, lead: string, qid: number, position = 0, state = 'playing') => {
    const q = queues[lead];
    if (!q.length) {
      ctx.set(lead, 'idle', cleared());
    } else {
      at[lead] = ((((qid - 1) % q.length) + q.length) % q.length) + 1;
      ctx.set(lead, state, heosTrackAttrs(q, at[lead], position));
    }
    syncGroup(ctx, lead);
  };
  const setState = (ctx: DemoCtx, lead: string, state: string) => {
    const c = ctx.get(lead);
    if (!c) return;
    const pos = livePosition(c.attributes, c.state === 'playing');
    ctx.set(lead, state, pos !== undefined ? { media_position: Math.round(pos), media_position_updated_at: new Date().toISOString() } : {});
    syncGroup(ctx, lead);
  };
  const targets = (data: Record<string, any>): string[] => {
    const e = data.entity_id;
    return (Array.isArray(e) ? e : [e]).filter((x: string) => players.includes(x));
  };
  const unable = (action: string, error: string) => new Error(`Unable to ${action}: ${error}`);

  return {
    device: devices[0],
    extraDevices: devices.slice(1),
    platform: 'heos',
    entities,
    services: {
      media_player: [
        'media_play',
        'media_pause',
        'media_play_pause',
        'media_stop',
        'media_next_track',
        'media_previous_track',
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
      heos: ['get_queue', 'remove_from_queue', 'move_queue_item', 'group_volume_set', 'group_volume_up', 'group_volume_down'],
    },
    service(ctx, domain, service, data) {
      const [id] = targets(data);
      if (!id) return false;
      if (domain === 'heos') {
        const q = queues[id];
        switch (service) {
          case 'get_queue':
            return {
              response: {
                [id]: {
                  queue: q.map((t, i) => ({
                    queue_id: i + 1,
                    song: t.title,
                    album: t.album,
                    artist: t.artist,
                    image_url: '',
                    media_id: mediaId(t),
                    album_id: `demo-album-${t.album.toLowerCase().replace(/\W+/g, '-')}`,
                  })),
                },
              },
            };
          case 'remove_from_queue': {
            const gone = new Set((data.queue_ids as number[]).map(Number));
            const cur = at[id];
            const before = [...gone].filter((g) => g < cur).length;
            queues[id] = q.filter((_, i) => !gone.has(i + 1));
            if (gone.has(cur)) playQueue(ctx, id, cur - before, 0, ctx.get(id)?.state === 'playing' ? 'playing' : 'paused');
            else if (cur) {
              at[id] = cur - before;
              ctx.set(id, undefined, { media_queue_id: at[id] });
            }
            return true;
          }
          default:
            return true;
        }
      }
      if (domain !== 'media_player') return false;
      for (const t of targets(data)) {
        const l = leaderOf(ctx, t);
        const c = ctx.get(l);
        if (!c) continue;
        const queued = c.attributes.media_type === 'song';
        switch (service) {
          case 'media_play':
            if (c.attributes.media_title) setState(ctx, l, 'playing');
            else playQueue(ctx, l, at[l] || 1);
            break;
          case 'media_pause':
            setState(ctx, l, 'paused');
            break;
          case 'media_stop':
            setState(ctx, l, 'idle');
            break;
          case 'media_play_pause':
            if (c.state === 'playing') setState(ctx, l, 'paused');
            else if (c.attributes.media_title) setState(ctx, l, 'playing');
            else playQueue(ctx, l, at[l] || 1);
            break;
          case 'media_next_track':
          case 'media_previous_track':
            if (!queued) throw unable(service === 'media_next_track' ? 'skip to next track' : 'skip to previous track', 'Command not supported');
            playQueue(ctx, l, at[l] + (service === 'media_next_track' ? 1 : -1), 0, c.state === 'paused' ? 'paused' : 'playing');
            break;
          case 'volume_set':
            ctx.set(t, undefined, { volume_level: Math.max(0, Math.min(1, Number(data.volume_level))) });
            break;
          case 'volume_up':
          case 'volume_down': {
            const v = Number(ctx.get(t)?.attributes.volume_level ?? 0) + (service === 'volume_up' ? 0.05 : -0.05);
            ctx.set(t, undefined, { volume_level: Math.max(0, Math.min(1, Math.round(v * 100) / 100)) });
            break;
          }
          case 'volume_mute':
            ctx.set(t, undefined, { is_volume_muted: !!data.is_volume_muted });
            break;
          case 'shuffle_set':
            ctx.set(l, undefined, { shuffle: !!data.shuffle });
            syncGroup(ctx, l);
            break;
          case 'repeat_set':
            ctx.set(l, undefined, { repeat: data.repeat });
            syncGroup(ctx, l);
            break;
          case 'select_source': {
            const s = String(data.source);
            if (s === STATION.name) ctx.set(l, 'playing', heosStationAttrs());
            else if (NA_FAVORITES.includes(s)) playQueue(ctx, l, NA_FAVORITES.indexOf(s) * 2 + 1);
            else if (NA_INPUTS.includes(s)) ctx.set(l, 'playing', heosInputAttrs(s));
            else throw unable('select source', `Unknown source: ${s}`);
            syncGroup(ctx, l);
            break;
          }
          case 'play_media':
            if (data.media_content_type !== 'queue') throw unable('play media', `Unsupported media type '${data.media_content_type}'`);
            playQueue(ctx, l, Number(data.media_content_id));
            break;
          case 'clear_playlist':
            queues[l] = [];
            at[l] = 0;
            ctx.set(l, 'idle', cleared());
            syncGroup(ctx, l);
            break;
          case 'join': {
            const add = (Array.isArray(data.group_members) ? data.group_members : [data.group_members]).filter(
              (m: string) => players.includes(m) && !groupOf(ctx, l).includes(m),
            );
            const group = [...groupOf(ctx, l), ...add];
            for (const m of group) ctx.set(m, undefined, { group_members: group });
            syncGroup(ctx, l);
            break;
          }
          case 'unjoin': {
            const g = groupOf(ctx, t);
            if (g.length < 2) break;
            // a player leaves the group; the leader leaving ends it. One that followed the group stops, the leader plays on.
            const leaving = t === g[0] ? g.slice(1) : [t];
            const stay = g.filter((m) => !leaving.includes(m));
            for (const m of stay) ctx.set(m, undefined, { group_members: stay });
            for (const m of leaving) ctx.set(m, 'idle', { ...heosIdleAttrs(), group_members: [m] });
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
      for (const id of players) {
        const c = ctx.get(id);
        if (!c || c.state !== 'playing' || leaderOf(ctx, id) !== id || c.attributes.media_type !== 'song') continue;
        const a = c.attributes;
        const pos = livePosition(a, true);
        if (pos !== undefined && typeof a.media_duration === 'number' && pos >= a.media_duration - 0.5) {
          playQueue(ctx, id, a.repeat === 'one' ? at[id] : at[id] + 1);
        }
      }
    },
  };
}
