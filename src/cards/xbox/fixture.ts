import { demoDevice, type DemoCtx, type DemoEntity, type DemoFixture } from '../../shared/demo';
import { MP } from '../../shared/media';

/**
 * An Xbox Series X and its owner's Xbox network account, as Home Assistant's
 * Xbox integration (core, 2026.12) sets them up:
 *  - the console's device: its media player and its remote (both named after
 *    the console), and for each of its storage devices a Total space and a
 *    Free space sensor (diagnostic, in GiB);
 *  - the signed-in gamer's device (an "Xbox Network" service): the online
 *    binary sensor (named after the gamertag, the gamerpic its picture), In
 *    game, the Status, Gamerscore, Last online, Following, Followers,
 *    Friends, In party, Party join restrictions and Now playing sensors, and
 *    the pictures as image entities;
 *  - a friend added to the integration (a "friend" subentry), with the same
 *    presence entities.
 * The console's name, the gamertags, the games, the apps and their art are
 * made up.
 */
export const XBOX_DEVICE = 'demo_xbox_series_x';
export const XBOX_ACCOUNT_DEVICE = 'demo_xbox_account';
export const XBOX_FRIEND_DEVICE = 'demo_xbox_friend';
const ENTRY = 'demo_xbox_entry';

/** What the Xbox media player supports (TURN_ON … PLAY_MEDIA); PREVIOUS and NEXT only while media plays or pauses. */
export const XBOX_FEATURES = MP.TURN_ON | MP.TURN_OFF | MP.PLAY | MP.PAUSE | MP.VOLUME_STEP | MP.VOLUME_MUTE | MP.BROWSE_MEDIA | MP.PLAY_MEDIA;
const SKIP = MP.PREVIOUS_TRACK | MP.NEXT_TRACK;

interface Title {
  id: string;
  name: string;
  kind: 'Game' | 'App';
  /** The art's two colours and its motif. */
  art: [string, string, number];
  /** Rich presence while it runs (what the Status sensor says). */
  presence?: string;
  detail?: { description: string; genres: string; developer: string; publisher: string; released: string; minAge: number; achievements: [number, number]; score: [number, number] };
}

/** The installed games and apps (made up), in the order the console lists them. */
export const XBOX_TITLES: Title[] = [
  {
    id: '9PSTARFALL01',
    name: 'Starfall Odyssey',
    kind: 'Game',
    art: ['#141b3d', '#f4b942', 0],
    presence: 'Charting the Shattered Belt',
    detail: {
      description: 'Captain a salvage ship across a broken star system.',
      genres: 'Action & adventure, Role playing',
      developer: 'Lantern Forge',
      publisher: 'Lantern Forge',
      released: '2025-03-14',
      minAge: 12,
      achievements: [34, 50],
      score: [720, 1000],
    },
  },
  {
    id: '9PKARTRALLY2',
    name: 'Kart Rally Turbo',
    kind: 'Game',
    art: ['#d7263d', '#ffe066', 1],
    presence: 'Racing in Cup mode',
    detail: {
      description: 'Sixteen tracks, four-player split screen.',
      genres: 'Racing & flying, Family & kids',
      developer: 'Pit Lane',
      publisher: 'Pit Lane',
      released: '2024-06-02',
      minAge: 3,
      achievements: [12, 40],
      score: [210, 1000],
    },
  },
  {
    id: '9PDEEPBLUE03',
    name: 'Deep Blue Explorer',
    kind: 'Game',
    art: ['#05668d', '#a8e6cf', 2],
    presence: 'Diving the coral shelf',
    detail: {
      description: 'Map an ocean nobody has charted.',
      genres: 'Simulation, Action & adventure',
      developer: 'Tidewater',
      publisher: 'Tidewater',
      released: '2023-09-21',
      minAge: 7,
      achievements: [50, 50],
      score: [1000, 1000],
    },
  },
  {
    id: '9PCASTLESG04',
    name: 'Castle Siege Tactics',
    kind: 'Game',
    art: ['#3d2c1e', '#e07a5f', 3],
    presence: 'Defending the north gate',
    detail: {
      description: 'Turn-based sieges, one wall at a time.',
      genres: 'Strategy',
      developer: 'Keepstone',
      publisher: 'Keepstone',
      released: '2025-11-07',
      minAge: 12,
      achievements: [3, 45],
      score: [40, 1000],
    },
  },
  { id: '9PCINESTRM05', name: 'CineStream', kind: 'App', art: ['#2b2d42', '#ef233c', 4] },
  { id: '9PTUNEWAVE06', name: 'TuneWave', kind: 'App', art: ['#0b3954', '#bfd7ea', 1] },
  { id: '9PPHOTOREL07', name: 'PhotoReel', kind: 'App', art: ['#f4f1de', '#3d405b', 3] },
];

const HOME_ART: [string, string, number] = ['#107c10', '#ffffff', 5];

/** A game's or an app's tile for the demo (an SVG data URI): two colours, a motif and its name. */
export function demoTile([a, b, motif]: [string, string, number], label = ''): string {
  const shapes = [
    `<circle cx="210" cy="90" r="46" fill="${b}"/><g fill="${b}" opacity="0.7">${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${30 + i * 47}" cy="${40 + ((i * 37) % 70)}" r="2.5"/>`).join('')}</g><path d="M0 240 L90 150 L150 200 L220 130 L300 210 V300 H0Z" fill="${b}" opacity="0.35"/>`,
    `<path d="M-20 260 Q150 120 320 260" fill="none" stroke="${b}" stroke-width="26"/><path d="M-20 260 Q150 120 320 260" fill="none" stroke="${a}" stroke-width="4" stroke-dasharray="18 14"/>`,
    `<path d="M0 170 Q75 130 150 170 T300 170 V300 H0Z" fill="${b}" opacity="0.6"/><path d="M0 215 Q75 180 150 215 T300 215 V300 H0Z" fill="${b}" opacity="0.85"/>`,
    `<g fill="${b}"><rect x="60" y="120" width="180" height="120"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${60 + i * 40}" y="100" width="20" height="24"/>`).join('')}</g><rect x="130" y="180" width="40" height="60" rx="20" fill="${a}"/>`,
    `<g fill="none" stroke="${b}" stroke-width="12"><rect x="70" y="80" width="160" height="110" rx="14"/><path d="M130 115 L175 135 L130 155Z" fill="${b}" stroke="none"/></g>`,
    `<circle cx="150" cy="140" r="70" fill="none" stroke="${b}" stroke-width="16"/><path d="M110 100 Q150 140 190 100 M110 180 Q150 140 190 180" fill="none" stroke="${b}" stroke-width="14" stroke-linecap="round"/>`,
  ];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${a}" stop-opacity="0.75"/></linearGradient></defs><rect width="300" height="300" fill="#111"/><rect width="300" height="300" fill="url(#g)"/>${shapes[motif % shapes.length]}${label ? `<text x="150" y="282" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="700" fill="${b}">${label.replace(/&/g, '&amp;')}</text>` : ''}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** A gamerpic for the demo: initials on a coloured disc. */
function gamerpic(initials: string, bg: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="${bg}"/><circle cx="100" cy="78" r="38" fill="#fff" opacity="0.9"/><path d="M28 200 Q100 110 172 200Z" fill="#fff" opacity="0.9"/><text x="100" y="92" text-anchor="middle" font-family="sans-serif" font-size="34" font-weight="700" fill="${bg}">${initials}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

interface Gamer {
  device: string;
  gamertag: string;
  slug: string;
  xuid: string;
  pic: string;
  realName: string | null;
  score: number;
  counts: { following: number; followers: number; friends: number };
  bio: string | null;
  location: string | null;
  /** The friend subentry this gamer was added as (none for the signed-in account). */
  subentry: string | null;
}

const ME: Gamer = {
  device: XBOX_ACCOUNT_DEVICE,
  gamertag: 'PixelVoyager',
  slug: 'pixelvoyager',
  xuid: '2533274900000001',
  pic: gamerpic('PV', '#107c10'),
  realName: 'Sam Rivera',
  score: 48210,
  counts: { following: 41, followers: 57, friends: 23 },
  bio: 'Completionist. Mostly space games.',
  location: 'Lakeside',
  subentry: null,
};

const FRIEND: Gamer = {
  device: XBOX_FRIEND_DEVICE,
  gamertag: 'NovaKnight',
  slug: 'novaknight',
  xuid: '2533274900000002',
  pic: gamerpic('NK', '#5c2d91'),
  realName: null,
  score: 31875,
  counts: { following: 18, followers: 22, friends: 16 },
  bio: null,
  location: null,
  subentry: 'demo_xbox_friend_sub',
};

/** The demo console's entity ids. */
export const xboxIds = () => ({
  player: 'media_player.game_room',
  remote: 'remote.game_room',
  online: `binary_sensor.${ME.slug}`,
  in_game: `binary_sensor.${ME.slug}_in_game`,
  status: `sensor.${ME.slug}_status`,
  now_playing: `sensor.${ME.slug}_now_playing`,
});

const iso = (msAgo: number) => new Date(Date.now() - msAgo).toISOString();

/** The media player's attributes for a title running on the console (or none). */
function titleAttrs(t: Title | undefined, playing = false): Record<string, unknown> {
  return {
    media_content_type: t ? (t.kind === 'Game' ? 'game' : 'app') : null,
    media_content_id: t?.id ?? null,
    media_title: t?.name ?? null,
    entity_picture: t ? demoTile(t.art) : null,
    supported_features: XBOX_FEATURES | (playing ? SKIP : 0),
  };
}

const HOME: Title = { id: '9PDEMOHOME00', name: 'Home', kind: 'App', art: HOME_ART };

/** The gamer's presence while the console runs a title (or is off). */
function presenceAttrs(g: Gamer, t: Title | undefined, on: boolean) {
  const game = t?.kind === 'Game' ? t : undefined;
  const d = game?.detail;
  return {
    online: on ? 'on' : 'off',
    inGame: game ? 'on' : 'off',
    status: !on ? 'Last seen 2h ago: Home' : game ? `${game.name} - ${game.presence ?? 'Playing'}` : t && t !== HOME ? t.name : 'Home',
    // Now playing is the game the gamer's in (the integration reads games only)
    nowPlaying: game?.name ?? 'unknown',
    nowAttrs: {
      short_description: d?.description ?? null,
      genres: d?.genres ?? null,
      developer: d?.developer ?? null,
      publisher: d?.publisher ?? null,
      release_date: d?.released ?? null,
      min_age: d?.minAge ?? null,
      achievements: d ? `${d.achievements[0]} / ${d.achievements[1]}` : null,
      gamerscore: d ? `${d.score[0]} / ${d.score[1]}` : null,
      progress: d ? `${Math.round((d.achievements[0] / d.achievements[1]) * 100)} %` : null,
      platform: on && t ? 'Xbox Series X|S' : null,
      entity_picture: game ? demoTile(game.art) : undefined,
    },
  };
}

function gamerEntities(g: Gamer, t: Title | undefined, on: boolean, full: boolean): DemoEntity[] {
  const p = presenceAttrs(g, t, on);
  const reg = (key: string) => ({ device_id: g.device, platform: 'xbox', translation_key: key });
  const ents: DemoEntity[] = [
    {
      entity_id: `binary_sensor.${g.slug}`,
      state: p.online,
      attributes: { friendly_name: g.gamertag, entity_picture: g.pic, display_name: g.gamertag, real_name: g.realName, bio: g.bio, location: g.location, icon: 'mdi:account' },
      reg: reg('online'),
    },
    { entity_id: `binary_sensor.${g.slug}_in_game`, state: p.inGame, attributes: { friendly_name: `${g.gamertag} In game` }, reg: reg('in_game') },
    { entity_id: `sensor.${g.slug}_status`, state: p.status, attributes: { friendly_name: `${g.gamertag} Status` }, reg: reg('status') },
    {
      entity_id: `sensor.${g.slug}_now_playing`,
      state: p.nowPlaying,
      attributes: { friendly_name: `${g.gamertag} Now playing`, ...p.nowAttrs },
      reg: reg('now_playing'),
    },
    {
      entity_id: `sensor.${g.slug}_gamerscore`,
      state: String(g.score),
      attributes: { friendly_name: `${g.gamertag} Gamerscore`, unit_of_measurement: 'points', state_class: 'measurement' },
      reg: reg('gamer_score'),
    },
  ];
  if (!full) return ents;
  return [
    ...ents,
    {
      entity_id: `sensor.${g.slug}_last_online`,
      state: iso(on ? 60_000 : 2 * 3_600_000),
      attributes: { friendly_name: `${g.gamertag} Last online`, device_class: 'timestamp' },
      reg: reg('last_online'),
    },
    ...(['following', 'follower', 'friends'] as const).map((k) => ({
      entity_id: `sensor.${g.slug}_${k === 'follower' ? 'followers' : k}`,
      state: String(k === 'follower' ? g.counts.followers : g.counts[k]),
      attributes: { friendly_name: `${g.gamertag} ${k === 'follower' ? 'Followers' : k === 'following' ? 'Following' : 'Friends'}`, unit_of_measurement: 'people', state_class: 'measurement' },
      reg: reg(k),
    })),
    { entity_id: `sensor.${g.slug}_in_party`, state: '0', attributes: { friendly_name: `${g.gamertag} In party`, unit_of_measurement: 'people' }, reg: reg('in_party') },
    {
      entity_id: `sensor.${g.slug}_party_join_restrictions`,
      state: 'unknown',
      attributes: { friendly_name: `${g.gamertag} Party join restrictions`, device_class: 'enum', options: ['invite_only', 'joinable'] },
      reg: reg('join_restrictions'),
    },
    ...(
      [
        ['gamerpic', 'Gamerpic'],
        ['avatar', 'Avatar'],
        ['now_playing', 'Now playing'],
        ['poster', 'Poster'],
        ['branded_key_art', 'Branded key art'],
        ['titled_hero_art', 'Titled hero art'],
        ['super_hero_art', 'Superhero art'],
        ['box_art', 'Box art'],
        ['feature_promotional_square_art', 'Feature promotional square art'],
      ] as const
    ).map(([key, name]) => ({
      entity_id: `image.${g.slug}_${key}`,
      state: iso(600_000),
      attributes: {
        friendly_name: `${g.gamertag} ${name}`,
        entity_picture: key === 'gamerpic' || key === 'avatar' ? g.pic : demoTile(t?.kind === 'Game' ? t.art : XBOX_TITLES[0].art, key === 'box_art' || key === 'poster' ? (t?.name ?? '') : ''),
      },
      reg: reg(key),
    })),
  ];
}

/** The browse_media answer the integration gives: the library, then its games or its apps. */
function browse(msg: Record<string, any>): unknown {
  const id = msg.media_content_id;
  const item = (t: Title) => ({
    title: t.name,
    media_class: t.kind === 'Game' ? 'game' : 'app',
    media_content_id: t.id,
    media_content_type: t.kind === 'Game' ? 'game' : 'app',
    can_play: true,
    can_expand: false,
    thumbnail: demoTile(t.art, t.name),
    children_media_class: null,
  });
  if (id === 'Game' || id === 'App') {
    return {
      title: `${id}s`,
      media_class: 'directory',
      media_content_id: id,
      media_content_type: id === 'Game' ? 'game' : 'app',
      can_play: false,
      can_expand: true,
      children_media_class: id === 'Game' ? 'game' : 'app',
      thumbnail: null,
      children: XBOX_TITLES.filter((t) => t.kind === id).map(item),
    };
  }
  return {
    title: 'Installed Applications',
    media_class: 'directory',
    media_content_id: 'library',
    media_content_type: 'library',
    can_play: false,
    can_expand: true,
    children_media_class: null,
    thumbnail: null,
    children: [
      { ...item(HOME), media_content_id: 'Home', thumbnail: demoTile(HOME_ART, 'Home') },
      ...(['App', 'Game'] as const).map((c) => ({
        title: `${c}s`,
        media_class: 'directory',
        media_content_id: c,
        media_content_type: c === 'Game' ? 'game' : 'app',
        can_play: false,
        can_expand: true,
        children_media_class: c === 'Game' ? 'game' : 'app',
        thumbnail: null,
      })),
    ],
  };
}

/** A title by its id or name ('Home': the Home screen). */
const titleBy = (id: string): Title | undefined => (id === 'Home' ? HOME : XBOX_TITLES.find((t) => t.id === id || t.name === id));

/**
 * Report the console running a title (none: it's off), with media playing or
 * paused in an app, as the integration does: the media player and the remote,
 * and the signed-in gamer's presence. Muted only once muted from Home
 * Assistant (the console can't say), and only while it's on.
 */
function report(ctx: Pick<DemoCtx, 'set'>, t: Title | undefined, playing?: 'playing' | 'paused', muted?: boolean): void {
  const ids = xboxIds();
  const on = !!t;
  ctx.set(ids.player, on ? (playing ?? 'on') : 'off', { ...titleAttrs(t, on && !!playing), is_volume_muted: on ? muted : undefined });
  ctx.set(ids.remote, on ? 'on' : 'off');
  const p = presenceAttrs(ME, t, on);
  ctx.set(ids.online, p.online);
  ctx.set(ids.in_game, p.inGame);
  ctx.set(ids.status, p.status);
  ctx.set(ids.now_playing, p.nowPlaying, p.nowAttrs);
  if (on) ctx.set(`sensor.${ME.slug}_last_online`, iso(0));
}

/** For the review page: the console at Home, in a game or an app (by id or name), or off (undefined). */
export function xboxShow(ctx: Pick<DemoCtx, 'set'>, title: string | undefined, playing?: 'playing' | 'paused', muted?: boolean): void {
  report(ctx, title === undefined ? undefined : titleBy(title), playing, muted);
}

export function xboxFixture(): DemoFixture {
  const ids = xboxIds();
  const console0: Title = XBOX_TITLES[0];
  const storage = [
    { name: 'Internal', slug: 'internal', total: 802.2, free: 214.6 },
    { name: 'Games drive', slug: 'games_drive', total: 931.5, free: 377.9 },
  ];
  const entities: DemoEntity[] = [
    {
      entity_id: ids.player,
      state: 'on',
      attributes: { friendly_name: 'Game Room', icon: 'mdi:microsoft-xbox', ...titleAttrs(console0) },
      reg: { translation_key: 'xbox' },
    },
    { entity_id: ids.remote, state: 'on', attributes: { friendly_name: 'Game Room', supported_features: 0 } },
    ...storage.flatMap((s) => [
      {
        entity_id: `sensor.game_room_total_space_${s.slug}`,
        state: String(s.total),
        attributes: { friendly_name: `Game Room Total space - ${s.name}`, device_class: 'data_size', unit_of_measurement: 'GiB', state_class: 'measurement' },
        reg: { translation_key: 'total_storage', entity_category: 'diagnostic' as const, display_precision: 0 },
      },
      {
        entity_id: `sensor.game_room_free_space_${s.slug}`,
        state: String(s.free),
        attributes: { friendly_name: `Game Room Free space - ${s.name}`, device_class: 'data_size', unit_of_measurement: 'GiB', state_class: 'measurement' },
        reg: { translation_key: 'free_storage', entity_category: 'diagnostic' as const, display_precision: 0 },
      },
    ]),
    ...gamerEntities(ME, console0, true, true),
    ...gamerEntities(FRIEND, XBOX_TITLES[1], true, false),
  ];

  /** What runs on the console (undefined: it's off), and whether media plays in it. */
  let running: Title | undefined = console0;
  let playing: 'playing' | 'paused' | undefined;
  let muted: boolean | undefined;
  /** Seconds until it's up: waking from standby, or back from a restart. */
  let starting = 0;

  const apply = (ctx: DemoCtx) => report(ctx, starting > 0 ? undefined : running, playing, muted);
  const launch = (ctx: DemoCtx, id: string) => {
    running = titleBy(id) ?? running;
    playing = running?.kind === 'App' && running !== HOME ? 'playing' : undefined;
    apply(ctx);
  };
  const off = (ctx: DemoCtx) => {
    running = undefined;
    playing = undefined;
    starting = 0;
    apply(ctx);
  };
  /** From standby the console takes a few seconds to wake and report, at Home. */
  const wake = (ctx: DemoCtx) => {
    if (running || starting > 0) return;
    running = HOME;
    playing = undefined;
    starting = 4;
    apply(ctx);
  };

  return {
    device: demoDevice(XBOX_DEVICE, 'Microsoft', 'Xbox Series X', 'Game Room', {
      identifiers: [['xbox', 'F4000DEMO0C0NS0LE']],
      config_entries: [ENTRY],
      config_entries_subentries: { [ENTRY]: [null] },
      primary_config_entry: ENTRY,
    }),
    extraDevices: [ME, FRIEND].map((g) =>
      demoDevice(g.device, 'Microsoft', 'Xbox Network', g.gamertag, {
        identifiers: [['xbox', g.xuid]],
        config_entries: [ENTRY],
        config_entries_subentries: { [ENTRY]: [g.subentry] },
        primary_config_entry: ENTRY,
        entry_type: 'service',
      }),
    ),
    platform: 'xbox',
    entities,
    services: {
      media_player: ['turn_on', 'turn_off', 'media_play', 'media_pause', 'media_play_pause', 'media_next_track', 'media_previous_track', 'volume_up', 'volume_down', 'volume_mute', 'play_media'],
      remote: ['turn_on', 'turn_off', 'toggle', 'send_command'],
    },
    service(ctx, domain, service, data) {
      const on = !!running && starting <= 0;
      if (domain === 'media_player' || (domain === 'remote' && service !== 'send_command')) {
        switch (service) {
          case 'turn_on':
            wake(ctx);
            return true;
          case 'turn_off':
            off(ctx);
            return true;
          case 'toggle':
            if (on) off(ctx);
            else wake(ctx);
            return true;
          case 'media_play':
          case 'media_pause':
          case 'media_play_pause':
            if (playing) {
              playing = service === 'media_play' ? 'playing' : service === 'media_pause' ? 'paused' : playing === 'playing' ? 'paused' : 'playing';
              apply(ctx);
            }
            return true;
          case 'volume_mute':
            if (on) {
              muted = !!data.is_volume_muted;
              apply(ctx);
            }
            return true;
          case 'play_media':
            if (!on) throw new Error('The console is off');
            launch(ctx, String(data.media_content_id));
            return true;
          default:
            // volume up and down, previous and next: nothing Home Assistant can read back
            return true;
        }
      }
      if (domain === 'remote' && service === 'send_command') {
        const cmds = ([] as string[]).concat(data.command ?? []);
        for (const c of cmds) {
          if (c === 'WakeUp') wake(ctx);
          else if (c === 'TurnOff') off(ctx);
          else if (c === 'Reboot' && on) {
            running = HOME;
            playing = undefined;
            starting = 6;
            apply(ctx);
          } else if (c === 'GoHome' && on) launch(ctx, 'Home');
          else if ((c === 'Mute' || c === 'Unmute') && on) {
            muted = c === 'Mute';
            apply(ctx);
          } else if ((c === 'Play' || c === 'Pause') && playing) {
            playing = c === 'Play' ? 'playing' : 'paused';
            apply(ctx);
          }
        }
        return true;
      }
      return false;
    },
    ws(_ctx, msg) {
      if (msg.type === 'media_player/browse_media' && msg.entity_id === ids.player) return browse(msg);
      return undefined;
    },
    tick(ctx, dt) {
      // waking, or restarting: off for a few seconds, then at Home
      if (starting > 0) {
        starting -= dt;
        if (starting <= 0) apply(ctx);
      }
    },
  };
}
