import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import type { EntityRegistryDisplayEntry, HassEntity, HomeAssistant } from '../../ha-types';
import { isAvailable } from '../../ha-types';
import { ApplianceCard, ICON_INFO, ICON_WARN, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { deviceCandidates, findDevices, type Candidate, type RoleSpecs } from '../../shared/discovery';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { clockText, entityDate, factStyles, factsRow, type Fact } from '../../shared/printer';
import { icon } from '../../shared/controls';
import { stubFor } from '../../shared/stub';
import { MP, supports } from '../../shared/media';
import type { ParticleField } from '../../shared/particles';
import { project } from '../../shared/space';
import {
  mdiAccountCircleOutline,
  mdiApps,
  mdiArrowLeft,
  mdiChevronDown,
  mdiChevronLeft,
  mdiChevronRight,
  mdiChevronUp,
  mdiHarddisk,
  mdiHomeOutline,
  mdiInformationOutline,
  mdiKeyboardOutline,
  mdiMicrosoftXbox,
  mdiMicrosoftXboxController,
  mdiMicrosoftXboxControllerMenu,
  mdiMicrosoftXboxControllerView,
  mdiPause,
  mdiPlay,
  mdiPower,
  mdiRefresh,
  mdiRestart,
  mdiSend,
  mdiSkipNext,
  mdiSkipPrevious,
  mdiTrophyOutline,
  mdiVolumeHigh,
  mdiVolumeMinus,
  mdiVolumeOff,
  mdiVolumePlus,
} from '../../shared/icons';
import { xboxFixture } from './fixture';
import { VB, consoleStageStyles, renderConsole, type ConsoleView } from './render';
import { ConsoleStage } from './stage';
import { glAvailable, onRestore } from './gl';
import { STAGE_CAM, XSX } from './model';
import { msg, t, tn, tx } from '../../i18n';

type Role =
  | 'player'
  | 'remote'
  | 'online'
  | 'in_game'
  | 'status'
  | 'gamerscore'
  | 'now_playing'
  | 'last_online'
  | 'following'
  | 'followers'
  | 'friends'
  | 'in_party'
  | 'join_restrictions';

export interface XboxConfig extends BaseConfig {
  /** The Xbox network account (its device) whose gamer the card shows: the account Home Assistant signed in with, if not set. */
  account?: string;
}

type Menu = 'games' | 'controller' | 'keyboard' | 'account' | 'storage' | 'details';

/** A game or an app the console can start, from the integration's media browser. */
interface Tile {
  id: string;
  type: string;
  title: string;
  thumb?: string;
}

/** What Home Assistant's media browser answers (the part the card reads). */
interface BrowseNode {
  title?: string;
  media_content_id?: string;
  media_content_type?: string;
  children_media_class?: string | null;
  can_play?: boolean;
  can_expand?: boolean;
  thumbnail?: string | null;
  children?: BrowseNode[];
}

/** One of the console's storage devices: its Total space and Free space sensors. */
interface Drive {
  name: string;
  total: string;
  free?: string;
}

/** A friend added to the integration (a device of its own), and their presence. */
interface Friend {
  device: string;
  online?: string;
  status?: string;
}

const PLATFORMS = ['xbox'];

/** The consoles the integration knows (its devices' models). */
export const XBOX_CONSOLE_MODELS = ['Xbox Series X', 'Xbox Series S', 'Xbox One X', 'Xbox One S', 'Xbox One S All-Digital', 'Xbox One'];
/** The model the integration gives a gamer's device: the account it signed in with, and each friend added to it. */
export const XBOX_ACCOUNT_MODEL = 'Xbox Network';

type DeviceInfo = Parameters<Parameters<typeof findDevices>[2]>[0];
const isAccount = (d: DeviceInfo) => d.model === XBOX_ACCOUNT_MODEL.toLowerCase();
/** Every Xbox device but a gamer is a console (its model is missing when the integration doesn't know the console). */
const isConsole = (d: DeviceInfo) => !isAccount(d);
const isSeriesX = (d: DeviceInfo) => d.model === 'xbox series x';

/** The pictures the integration gives a gamer (image entities, by translation key): theirs, then the game's. Their labels are t()'d where shown. */
const PICTURES: Array<{ key: string; label: string; title: boolean }> = [
  { key: 'gamerpic', label: msg('Gamerpic'), title: false },
  { key: 'avatar', label: msg('Avatar'), title: false },
  { key: 'now_playing', label: msg('Now playing'), title: true },
  { key: 'box_art', label: msg('Box art'), title: true },
  { key: 'poster', label: msg('Poster'), title: true },
  { key: 'feature_promotional_square_art', label: msg('Promo square'), title: true },
  { key: 'branded_key_art', label: msg('Key art'), title: true },
  { key: 'titled_hero_art', label: msg('Titled hero art'), title: true },
  { key: 'super_hero_art', label: msg('Superhero art'), title: true },
];

/** GiB in a unit of information, for adding up drives whose sensors were set to different units. */
const GIB: Record<string, number> = {
  B: 2 ** -30,
  kB: 1e3 / 2 ** 30,
  KB: 1e3 / 2 ** 30,
  KiB: 2 ** -20,
  MB: 1e6 / 2 ** 30,
  MiB: 2 ** -10,
  GB: 1e9 / 2 ** 30,
  GiB: 1,
  TB: 1e12 / 2 ** 30,
  TiB: 2 ** 10,
  PB: 1e15 / 2 ** 30,
  PiB: 2 ** 20,
};

/** Under this share free, a drive is nearly full. */
const LOW_SPACE = 0.1;

/** Where the top's vent lands on the stage, its middle and half its extent: the warm air rises from it. */
const VENT = (() => {
  const r = XSX.half - 8;
  const pts = [
    [-r, -r],
    [r, -r],
    [r, r],
    [-r, r],
  ].map(([x, z]) => project(STAGE_CAM, [x, XSX.h, z]));
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, sx: (x1 - x0) / 2, sy: (y1 - y0) / 2 };
})();

/** The rich presence in a gamer's status after the game's name ("Starfall Odyssey - Charting the Belt" → "Charting the Belt"). */
export function presenceDetail(status: string | undefined, title: string | undefined): string | undefined {
  if (!status || !title) return undefined;
  const s = status.trim();
  if (s.toLowerCase() === title.toLowerCase()) return undefined;
  for (const sep of [' - ', ' – ', ': ']) {
    if (s.toLowerCase().startsWith(`${title.toLowerCase()}${sep.trimEnd()}`)) {
      const rest = s.slice(title.length + sep.trimEnd().length).trim();
      return rest || undefined;
    }
  }
  return undefined;
}

/**
 * The storage device's name in a sensor's name ("Game Room Total space - Internal" → "Internal"); empty when it has
 * none, which shows as "Storage" in the user's language.
 */
function driveName(e: HassEntity | undefined, entityId: string): string {
  const n = String(e?.attributes.friendly_name ?? '');
  const i = n.lastIndexOf(' - ');
  if (i >= 0 && n.slice(i + 3).trim()) return n.slice(i + 3).trim();
  const m = /_(?:total|free)_space_(.+)$/.exec(entityId);
  const raw = m?.[1] ?? '';
  return raw ? raw.charAt(0).toUpperCase() + raw.slice(1).replace(/_/g, ' ') : '';
}

/**
 * An Xbox Series X, from Home Assistant's Xbox integration: the console's
 * media player and remote, its storage, and the Xbox network account that
 * signed in (the gamer's presence, Gamerscore, friends, party and pictures),
 * drawn as the console itself.
 */
export class XboxSeriesXCard extends ApplianceCard<Role, XboxConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    factStyles,
    css`${unsafeCSS(consoleStageStyles)}`,
    css`
      /* Xbox green; lighter on a dark theme, where the brand's green on dark is hard to see (3:1 or more either way) */
      :host {
        --aa-accent: #107c10;
      }
      :host([dark]) {
        --aa-accent: #2f9e2f;
      }
      /* what's running, over the stage: its art, its name, the gamer's progress */
      .hero.np {
        gap: 3px;
        max-width: 44%;
      }
      .np .art {
        width: clamp(64px, 26cqi, 132px);
        aspect-ratio: 1;
        border-radius: 8px;
        object-fit: cover;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.22);
        background: var(--aa-surface-strong);
        margin-bottom: 6px;
      }
      .np .ttl {
        font-size: clamp(0.95rem, 4.4cqi, 1.3rem);
        font-weight: 600;
        line-height: 1.2;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        overflow-wrap: anywhere;
      }
      .hero .cap2,
      .hero .cap {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
      @container (min-width: 620px) {
        .shell.split .np .art {
          width: clamp(64px, 15cqi, 132px);
        }
        .shell.split .np .ttl {
          font-size: clamp(0.95rem, 2.4cqi, 1.3rem);
        }
      }
      @container (max-width: 400px) {
        .hero.np {
          max-width: 40%;
        }
        .np .art {
          width: 56px;
          margin-bottom: 4px;
        }
      }
      .transport {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 12px;
      }
      .round {
        width: 44px;
        height: 42px;
        border-radius: 13px;
        border: none;
        cursor: pointer;
        display: grid;
        place-items: center;
        background: var(--aa-surface-strong);
        color: var(--aa-fg);
      }
      .round.big {
        width: 54px;
        height: 50px;
        border-radius: 16px;
        background: var(--aa-accent);
        color: #fff;
      }
      .round:active {
        transform: scale(0.95);
      }
      .round:disabled {
        opacity: 0.4;
        cursor: default;
        transform: none;
      }
      .round.on {
        background: color-mix(in srgb, var(--aa-accent) 22%, transparent);
        color: var(--aa-accent);
      }
      .round svg {
        width: 22px;
        height: 22px;
      }
      .round.big svg {
        width: 26px;
        height: 26px;
      }
      .chip.confirm {
        background: color-mix(in srgb, var(--aa-error) 18%, transparent);
      }
      .menu {
        display: grid;
        gap: 14px;
        padding: 12px;
        border-radius: 14px;
        border: 1px solid var(--aa-hairline);
      }
      .hint.ok,
      .hint.warn {
        color: var(--aa-fg);
        padding-left: 8px;
        border-left: 3px solid var(--aa-ok);
      }
      .hint.warn {
        border-left-color: var(--aa-warn);
      }
      .sec {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        font-size: 0.78rem;
        font-weight: 600;
        color: var(--aa-fg2);
        margin-bottom: -6px;
      }
      /* games and apps: their tiles */
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
        gap: 10px 8px;
      }
      .tile {
        display: grid;
        gap: 4px;
        align-content: start;
        border: none;
        background: none;
        padding: 0;
        color: inherit;
        font: inherit;
        cursor: pointer;
        text-align: left;
        min-width: 0;
      }
      .tile img,
      .tile .ph {
        width: 100%;
        aspect-ratio: 1;
        border-radius: 10px;
        object-fit: cover;
        background: var(--aa-surface-strong);
        box-sizing: border-box;
      }
      .tile .ph {
        display: grid;
        place-items: center;
        font-size: 1.4rem;
        font-weight: 600;
        color: var(--aa-fg2);
      }
      .tile.cur img,
      .tile.cur .ph {
        outline: 3px solid var(--aa-accent);
        outline-offset: -3px;
      }
      .tile .nm {
        font-size: 0.74rem;
        line-height: 1.2;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        overflow-wrap: anywhere;
      }
      .tile:active img,
      .tile:active .ph {
        transform: scale(0.96);
      }
      /* the controller: the d-pad, View / Xbox / Menu, the face buttons */
      .pad {
        display: grid;
        grid-template-columns: minmax(0, 132px) auto minmax(0, 132px);
        justify-content: space-between;
        align-items: center;
        gap: 10px;
      }
      .dpad,
      .face {
        position: relative;
        width: 100%;
        aspect-ratio: 1;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--aa-fg) 9%, transparent), var(--aa-surface));
        box-shadow: inset 0 0 0 1px var(--aa-hairline);
      }
      .dpad button,
      .face button {
        position: absolute;
        border: none;
        cursor: pointer;
        display: grid;
        place-items: center;
        padding: 0;
        font: inherit;
      }
      .dpad button {
        background: none;
        color: var(--aa-fg);
        border-radius: 30%;
        width: 34%;
        height: 34%;
      }
      .dpad button:active {
        background: color-mix(in srgb, var(--aa-accent) 20%, transparent);
      }
      .dpad .u {
        top: 3%;
        left: 33%;
      }
      .dpad .d {
        bottom: 3%;
        left: 33%;
      }
      .dpad .l {
        left: 3%;
        top: 33%;
      }
      .dpad .r {
        right: 3%;
        top: 33%;
      }
      .dpad svg {
        width: 24px;
        height: 24px;
      }
      .dpad::after {
        content: '';
        position: absolute;
        left: 44%;
        top: 44%;
        width: 12%;
        height: 12%;
        border-radius: 50%;
        background: var(--aa-hairline);
      }
      .face button {
        width: 30%;
        height: 30%;
        border-radius: 50%;
        background: #1d1d20;
        box-shadow:
          inset 0 -2px 0 rgba(0, 0, 0, 0.35),
          0 1px 3px rgba(0, 0, 0, 0.25);
        font-weight: 700;
        font-size: 1rem;
      }
      .face button:active {
        transform: scale(0.93);
      }
      .face .y {
        top: 5%;
        left: 35%;
        color: #ffcf3f;
      }
      .face .x {
        left: 5%;
        top: 35%;
        color: #4ca5ff;
      }
      .face .b {
        right: 5%;
        top: 35%;
        color: #ff6b6b;
      }
      .face .a {
        bottom: 5%;
        left: 35%;
        color: #6ccb5f;
      }
      .mid {
        display: grid;
        gap: 10px;
        justify-items: center;
      }
      .mid .round {
        width: 40px;
        height: 40px;
        border-radius: 50%;
      }
      .mid .nexus {
        width: 48px;
        height: 48px;
        background: var(--aa-accent);
        color: #fff;
      }
      .mid .nexus svg {
        width: 26px;
        height: 26px;
      }
      /* the keyboard */
      .kbd {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 8px;
      }
      .kbd input {
        min-width: 0;
        height: 36px;
        box-sizing: border-box;
        padding: 0 12px;
        border-radius: 12px;
        border: 1px solid var(--aa-hairline);
        background: var(--aa-surface);
        color: var(--aa-fg);
        font: inherit;
        font-size: 0.88rem;
      }
      /* the gamer */
      .gamer {
        display: grid;
        grid-template-columns: 56px 1fr;
        gap: 12px;
        align-items: center;
      }
      .pic {
        position: relative;
        width: 100%;
        aspect-ratio: 1;
      }
      .pic img,
      .pic .ph {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
        background: var(--aa-surface-strong);
        display: grid;
        place-items: center;
        color: var(--aa-fg2);
      }
      .pic .ph svg {
        width: 60%;
        height: 60%;
      }
      .pic i {
        position: absolute;
        right: 0;
        bottom: 0;
        width: 26%;
        height: 26%;
        border-radius: 50%;
        background: var(--aa-fg2);
        box-shadow: 0 0 0 2px var(--card-background-color, #fff);
      }
      .pic i.on {
        background: #3dbb3d;
      }
      .who {
        display: grid;
        gap: 2px;
        min-width: 0;
      }
      .who b {
        font-size: 1.05rem;
        font-weight: 600;
      }
      .who span {
        font-size: 0.8rem;
        color: var(--aa-fg2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .game {
        display: grid;
        grid-template-columns: 48px 1fr;
        gap: 10px;
        align-items: center;
      }
      .game img {
        width: 48px;
        height: 48px;
        border-radius: 8px;
        object-fit: cover;
        background: var(--aa-surface-strong);
      }
      .bar {
        height: 6px;
        border-radius: 3px;
        background: var(--aa-surface-strong);
        overflow: hidden;
      }
      .bar i {
        display: block;
        height: 100%;
        border-radius: 3px;
        background: var(--aa-accent);
      }
      .bar.low i {
        background: var(--aa-warn);
      }
      .pics {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: thin;
        padding-bottom: 2px;
      }
      .pics button {
        flex: none;
        display: grid;
        gap: 3px;
        width: 72px;
        border: none;
        background: none;
        padding: 0;
        color: inherit;
        font: inherit;
        cursor: pointer;
        text-align: left;
      }
      .pics img {
        width: 72px;
        height: 72px;
        border-radius: 8px;
        object-fit: cover;
        background: var(--aa-surface-strong);
      }
      .pics span {
        font-size: 0.7rem;
        color: var(--aa-fg2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* a translated caption is often longer than the English: two lines, captions level under their pictures */
      .pics:not(:lang(en)) button {
        align-content: start;
      }
      .pics:not(:lang(en)) span {
        white-space: normal;
        hyphens: auto;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
      }
      .friends {
        display: grid;
        gap: 6px;
      }
      .friend {
        display: grid;
        grid-template-columns: 34px 1fr;
        gap: 10px;
        align-items: center;
        border: none;
        background: none;
        padding: 2px 0;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .drive {
        display: grid;
        gap: 6px;
        border: none;
        background: none;
        padding: 0;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
    `,
  ];

  protected readonly primaryRole = 'player' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Xbox Series X');
  protected readonly roleSpecs: RoleSpecs<Role> = (() => {
    const console = (c: Candidate) => !this.deviceId || c.reg?.device_id === this.deviceId;
    const gamer = (c: Candidate) => !!this.accountId && c.reg?.device_id === this.accountId;
    return {
      player: { domains: ['media_player'], keys: ['xbox'], anyOfDomain: true, filter: console },
      remote: { domains: ['remote'], anyOfDomain: true, filter: console },
      online: { domains: ['binary_sensor'], keys: ['online'], filter: gamer },
      in_game: { domains: ['binary_sensor'], keys: ['in_game'], patterns: [/_in_game$/], filter: gamer },
      status: { domains: ['sensor'], keys: ['status'], patterns: [/_status$/], filter: gamer },
      gamerscore: { domains: ['sensor'], keys: ['gamer_score'], patterns: [/_gamerscore$/], filter: gamer },
      now_playing: { domains: ['sensor'], keys: ['now_playing'], patterns: [/_now_playing$/], filter: gamer },
      last_online: { domains: ['sensor'], keys: ['last_online'], patterns: [/_last_online$/], filter: gamer },
      following: { domains: ['sensor'], keys: ['following'], patterns: [/_following$/], filter: gamer },
      followers: { domains: ['sensor'], keys: ['follower'], patterns: [/_followers?$/], filter: gamer },
      friends: { domains: ['sensor'], keys: ['friends'], patterns: [/_friends$/], filter: gamer },
      in_party: { domains: ['sensor'], keys: ['in_party'], patterns: [/_in_party$/], filter: gamer },
      join_restrictions: { domains: ['sensor'], keys: ['join_restrictions'], patterns: [/_join_restrictions$/], filter: gamer },
    };
  })();

  /** The gamer's device (an Xbox network account). */
  private accountId?: string;
  /** Friends added to the integration: their devices. */
  private friendIds: string[] = [];
  private drives: Drive[] = [];
  /** The gamer's pictures (image entities). */
  private pictures: Array<{ key: string; label: string; title: boolean; id: string }> = [];
  private friends: Friend[] = [];

  private menu?: Menu;
  /** What's installed, read from the media browser when Games & apps opens. */
  private library?: { key: string; loading: boolean; failed?: boolean; home?: Tile; games: Tile[]; apps: Tile[] };
  /** The last text typed on the console from the card. */
  private sent?: string;
  /** An action waiting for its second tap (a restart). */
  private armed?: string;
  private armTimer?: ReturnType<typeof setTimeout>;
  private stage?: ConsoleStage;
  private unRestore?: () => void;
  private ro?: ResizeObserver;

  getCardSize(): number {
    return 8;
  }

  protected demoFixture() {
    return xboxFixture();
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    return findDevices(h, PLATFORMS, isSeriesX)[0] ?? findDevices(h, PLATFORMS, isConsole)[0];
  }

  /**
   * The gamer's entities live on a device of their own (an Xbox network
   * account), not on the console's: find it, and the friends beside it. The
   * account Home Assistant signed in with belongs to the config entry itself;
   * a friend belongs to one of its subentries.
   */
  protected extraCandidates(h: HomeAssistant): Candidate[] {
    const devices = h.devices ?? {};
    // Bound to an account rather than a console (its device in YAML, or the demo's first device): there's no
    // console, and that account is the gamer unless `account` names another.
    const isAccountDevice = (id: string) => (devices[id]?.model ?? '').toLowerCase() === XBOX_ACCOUNT_MODEL.toLowerCase();
    const bound = this.deviceId && isAccountDevice(this.deviceId) ? this.deviceId : undefined;
    if (bound) this.deviceId = undefined;
    const via = bound ?? this.deviceId;
    const entries = new Set(via ? (devices[via]?.config_entries ?? []) : []);
    const accounts = findDevices(h, PLATFORMS, isAccount).filter(
      (id) => !entries.size || (devices[id]?.config_entries ?? []).some((e) => entries.has(e)),
    );
    const owner = (id: string) =>
      Object.entries(devices[id]?.config_entries_subentries ?? {}).some(([e, subs]) => (!entries.size || entries.has(e)) && subs.includes(null));
    const want = this._config?.account;
    this.accountId = want && devices[want] ? want : (bound ?? accounts.find(owner) ?? accounts[0]);
    const name = (id: string) => (devices[id]?.name_by_user || devices[id]?.name || '').toLowerCase();
    this.friendIds = accounts.filter((id) => id !== this.accountId && !owner(id)).sort((a, b) => name(a).localeCompare(name(b)));
    return this.accountId ? deviceCandidates(h, this.accountId) : [];
  }

  protected afterResolve(h: HomeAssistant): void {
    const regs = Object.values(h.entities ?? {});
    const of = (dev: string | undefined): EntityRegistryDisplayEntry[] => (dev ? regs.filter((r) => r.device_id === dev && h.states[r.entity_id]) : []);
    // the storage devices, in the console's order: a Total space and a Free space sensor each, paired by the drive's name
    const sensors = of(this.deviceId).filter((r) => r.entity_id.startsWith('sensor.'));
    const totals = sensors.filter((r) => r.translation_key === 'total_storage' || /_total_space_/.test(r.entity_id));
    const frees = sensors.filter((r) => r.translation_key === 'free_storage' || /_free_space_/.test(r.entity_id));
    const named = (r: EntityRegistryDisplayEntry) => driveName(h.states[r.entity_id], r.entity_id);
    this.drives = totals.map((t, i) => {
      const name = named(t);
      const free = frees.find((f) => named(f) === name) ?? (frees.length === totals.length ? frees[i] : undefined);
      return { name, total: t.entity_id, free: free?.entity_id };
    });
    // the gamer's pictures
    const images = of(this.accountId).filter((r) => r.entity_id.startsWith('image.'));
    this.pictures = PICTURES.flatMap((p) => {
      const r = images.find((x) => x.translation_key === p.key) ?? images.find((x) => !x.translation_key && x.entity_id.endsWith(`_${p.key}`));
      return r ? [{ ...p, id: r.entity_id }] : [];
    });
    // friends: their presence
    this.friends = this.friendIds.map((dev) => {
      const ents = of(dev);
      const bin = ents.filter((r) => r.entity_id.startsWith('binary_sensor.'));
      const sen = ents.filter((r) => r.entity_id.startsWith('sensor.'));
      // Online is the one named after the gamer (In game and Game Pass are the others).
      const online = bin.find((r) => r.translation_key === 'online') ?? bin.find((r) => !r.translation_key && !/_(in_game|game_pass)$/.test(r.entity_id));
      const status = sen.find((r) => r.translation_key === 'status') ?? sen.find((r) => /_status$/.test(r.entity_id));
      return { device: dev, online: online?.entity_id, status: status?.entity_id };
    });
  }

  /** The console, or without one the account: the gamer's presence and Gamerscore show all the same. */
  protected isFound(): boolean {
    return super.isFound() || this.accountOnly();
  }

  protected extraWatched(): string[] {
    return [
      ...this.drives.flatMap((d) => [d.total, ...(d.free ? [d.free] : [])]),
      ...this.pictures.map((p) => p.id),
      ...this.friends.flatMap((f) => [f.online, f.status].filter((x): x is string => !!x)),
    ];
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.armTimer);
    this.unRestore?.();
    this.unRestore = undefined;
    this.ro?.disconnect();
    this.ro = undefined;
    this.stage = undefined;
  }

  // ---- state ---------------------------------------------------------------------------------------

  private get p(): HassEntity | undefined {
    return this.ent('player');
  }

  private online(): boolean {
    const e = this.p;
    return !!e && isAvailable(e);
  }

  /** The integration has the account but no console (it finds one only with the console's remote features on). */
  private accountOnly(): boolean {
    return !this.p && !!this.ent('online');
  }

  private can(feature: number): boolean {
    return this.online() && supports(this.p, feature);
  }

  /** On: at Home, in a game or an app (standby and off are both off to the integration). */
  private running(): boolean {
    return this.online() && ['on', 'playing', 'paused', 'idle', 'buffering'].includes(this.st('player') ?? '');
  }

  /** Off, on, or on its way from one to the other after a tap. */
  private power(): 'off' | 'on' | 'starting' | 'stopping' {
    if (!this.online()) return 'off';
    const on = this.running();
    const want = this.pending('power', on);
    if (want === on) return on ? 'on' : 'off';
    return want ? 'starting' : 'stopping';
  }

  /** What the console's running, as its media player says. */
  private focused(): { name?: string; kind: 'game' | 'app'; id?: string; pic?: string } | undefined {
    const a = this.p?.attributes;
    if (!a || !this.running()) return undefined;
    return {
      name: (a.media_title as string | undefined) || undefined,
      kind: a.media_content_type === 'game' ? 'game' : 'app',
      id: (a.media_content_id as string | undefined) || undefined,
      pic: (a.entity_picture as string | undefined) || undefined,
    };
  }

  /** At the console's Home screen (nothing else has the focus). */
  private atHome(): boolean {
    const t = this.focused();
    return !t?.name || /^home$/i.test(t.name);
  }

  private muted(): boolean {
    return this.pending('mute', !!this.attr<boolean>('player', 'is_volume_muted'));
  }

  private modelName(): string {
    const dev = this.h && this.deviceId ? this.h.devices?.[this.deviceId] : undefined;
    return dev?.model || t(this.defaultName);
  }

  private gamertag(): string | undefined {
    const h = this.h;
    const dev = h && this.accountId ? h.devices?.[this.accountId] : undefined;
    return dev?.name_by_user || dev?.name || (this.attr<string>('online', 'display_name') ?? undefined);
  }

  /** The gamer's progress in the game the console runs ("34 / 50 achievements · 68 %"). */
  private progress(title: string | undefined): string | undefined {
    const np = this.ent('now_playing');
    if (!title || !np || !isAvailable(np) || np.state.toLowerCase() !== title.toLowerCase()) return undefined;
    const ach = np.attributes.achievements as string | undefined;
    const pct = np.attributes.progress as string | undefined;
    // the integration's "34 / 50" (not one count: the sentence is the translator's to shape)
    return [ach ? t('{count} achievements', { count: ach }) : undefined, pct].filter(Boolean).join(' · ') || undefined;
  }

  /** "just now", "4 min ago", "2 h ago", "3 days ago". */
  private agoText(d: Date | undefined): string | undefined {
    if (!d) return undefined;
    const m = Math.floor((Date.now() - d.getTime()) / 60000);
    if (m < 1) return t('just now');
    if (m < 60) return t('{n} min ago', { n: m });
    const h = Math.floor(m / 60);
    if (h < 24) return t('{n} h ago', { n: h });
    const days = Math.floor(h / 24);
    return days < 7 ? tn('{n} day ago', '{n} days ago', days) : clockText(this.h, d, true);
  }

  /** Each storage device's space, in its Total space sensor's unit. */
  private space(): Array<{ name: string; free: number; total: number; unit: string; low: boolean; id: string }> {
    const h = this.h;
    if (!h) return [];
    const out = [];
    for (const d of this.drives) {
      const te = h.states[d.total];
      const f = d.free ? h.states[d.free] : undefined;
      if (!isAvailable(te) || !isAvailable(f)) continue;
      const unit = String(te.attributes.unit_of_measurement ?? 'GiB');
      const fu = String(f.attributes.unit_of_measurement ?? unit);
      const total = parseFloat(te.state);
      const free = (parseFloat(f.state) * (GIB[fu] ?? 1)) / (GIB[unit] ?? 1);
      if (!Number.isFinite(total) || !Number.isFinite(free) || total <= 0) continue;
      out.push({ name: d.name || t('Storage'), free, total, unit, low: free / total < LOW_SPACE, id: f.entity_id });
    }
    return out;
  }

  private view(): ConsoleView {
    const p = this.power();
    return { dark: this.dark, power: p === 'starting' ? 'starting' : p === 'off' ? 'off' : 'on' };
  }

  // ---- header --------------------------------------------------------------------------------------

  protected isOn(): boolean {
    return this.running();
  }

  protected hasPower(): boolean {
    return this.can(MP.TURN_ON) || this.can(MP.TURN_OFF);
  }

  protected togglePower(): void {
    const id = this.eid('player');
    if (!id) return;
    const on = this.pending('power', this.running());
    // The console reports every 10 s, and takes a few more to wake.
    this.setPending('power', !on, on ? 15000 : 30000);
    void this.call('media_player', on ? 'turn_off' : 'turn_on', { entity_id: id });
  }

  protected statusText(): string {
    const e = this.p;
    if (!e) return this.accountOnly() ? t('No console') : t('Not found');
    if (!isAvailable(e)) return t('Offline');
    const p = this.power();
    if (p === 'starting') return t('Turning on…');
    if (p === 'stopping') return t('Turning off…');
    if (p === 'off') return t('Off');
    const cur = this.focused();
    const word =
      e.state === 'playing' ? t('Playing') : e.state === 'paused' ? t('Paused') : cur?.kind === 'game' && !this.atHome() ? t('In game') : t('On');
    return [word, this.atHome() ? t('Home') : cur?.name, this.muted() ? t('Muted') : undefined].filter(Boolean).join(' · ');
  }

  protected alerts(): AlertItem[] {
    const e = this.p;
    if (!e) {
      if (!this.accountOnly()) return [];
      return [
        {
          icon: ICON_INFO,
          tone: 'info',
          // the path through the console's menus, as in the alert below (the console shows it in its owner's language)
          text: t('The Xbox integration has found no console for this account. On the Xbox, turn on remote features (Settings › Devices & connections › Remote features).'),
        },
      ];
    }
    if (!isAvailable(e)) {
      return [
        {
          icon: ICON_WARN,
          // the path through the console's menus, which the console shows in its owner's language
          text: t('Home Assistant can’t reach the console. Is it on the network, with remote features on (Settings › Devices & connections › Remote features)?'),
        },
      ];
    }
    const out: AlertItem[] = [];
    for (const d of this.space()) {
      if (d.low) {
        out.push({
          icon: mdiHarddisk,
          text: t('{name} is nearly full: {free} {unit} free of {total} {unit}.', { name: d.name, free: this.fmt(d.free), total: this.fmt(d.total), unit: d.unit }),
        });
      }
    }
    if (this.running() && this.muted()) out.push({ icon: mdiVolumeOff, text: t('Muted'), tone: 'info' });
    return out;
  }

  protected stats(): StatItem[] {
    const out: StatItem[] = [];
    const gs = this.num('gamerscore');
    if (gs !== undefined) out.push({ key: 'gamerscore', icon: mdiTrophyOutline, label: 'Gamerscore', value: this.fmt(gs), entity: this.eid('gamerscore') });
    const drives = this.space();
    if (drives.length) {
      const unit = drives[0].unit;
      const k = (u: string) => (GIB[u] ?? 1) / (GIB[unit] ?? 1);
      const free = drives.reduce((s, d) => s + d.free * k(d.unit), 0);
      const total = drives.reduce((s, d) => s + d.total * k(d.unit), 0);
      out.push({
        key: 'space',
        icon: mdiHarddisk,
        label: t('Free space'),
        value: this.fmt(free),
        unit,
        sub: t('of {total} {unit}', { total: this.fmt(total), unit }),
        tone: drives.some((d) => d.low) ? 'warn' : undefined,
        entity: drives[0].id,
      });
    }
    return out;
  }

  // ---- stage ---------------------------------------------------------------------------------------

  protected renderStage() {
    return renderConsole(this.view(), this.uid, glAvailable());
  }

  protected renderOverlay() {
    const e = this.p;
    if (!e) {
      if (!this.accountOnly()) return nothing;
      // no console: the gamer, and where they are on Xbox network
      const status = this.ent('status');
      const where = status && isAvailable(status) ? status.state : undefined;
      const tag = this.gamertag();
      return html`<div class="hero left">
        <div class="big dim">${t('No console')}</div>
        ${where ? html`<div class="cap2" title=${where}>${where}</div>` : nothing}
        ${tag ? html`<div class="cap" title=${tag}>${tag}</div>` : nothing}
      </div>`;
    }
    if (!isAvailable(e)) {
      return html`<div class="hero left">
        <div class="big dim">${t('Offline')}</div>
        <div class="cap">${this.modelName()}</div>
      </div>`;
    }
    const p = this.power();
    const status = this.ent('status');
    if (p === 'off' || p === 'starting') {
      // Off, the gamer may still be about: on another console, a PC, a phone.
      const where = status && isAvailable(status) ? status.state : undefined;
      return html`<div class="hero left">
        <div class="big dim">${p === 'starting' ? t('Starting') : t('Off')}</div>
        ${where ? html`<div class="cap2" title=${where}>${where}</div>` : nothing}
        <div class="cap">${this.modelName()}</div>
      </div>`;
    }
    const cur = this.focused();
    if (!cur || this.atHome()) {
      const tag = this.gamertag();
      return html`<div class="hero left">
        <div class="big">${t('Home')}</div>
        ${tag ? html`<div class="cap2" title=${tag}>${tag}</div>` : nothing}
        <div class="cap">${this.modelName()}</div>
      </div>`;
    }
    const detail = cur.kind === 'game' ? presenceDetail(status && isAvailable(status) ? status.state : undefined, cur.name) : undefined;
    const cap = (cur.kind === 'game' ? this.progress(cur.name) : undefined) ?? (e.state === 'paused' ? t('Paused') : cur.kind === 'game' ? t('Game') : t('App'));
    return html`<div class="hero left np">
      ${cur.pic ? html`<img class="art" src=${cur.pic} alt="" loading="lazy" />` : nothing}
      <div class="ttl" title=${cur.name ?? ''}>${cur.name}</div>
      ${detail ? html`<div class="cap2" title=${detail}>${detail}</div>` : nothing}
      <div class="cap" title=${cap}>${cap}</div>
    </div>`;
  }

  /**
   * Warm air rising off the top while the console's on: the fan runs slow at
   * Home or in an app, faster in a game.
   */
  protected syncEffects(field: ParticleField): void {
    const p = this.power();
    if (p !== 'on' && p !== 'stopping') {
      field.set('warm', null);
      return;
    }
    const game = this.focused()?.kind === 'game' && !this.atHome();
    const dark = this.dark;
    field.set('warm', {
      kind: 'puff',
      x: VENT.x,
      y: VENT.y - 2,
      spreadX: VENT.sx * 0.75,
      spreadY: VENT.sy * 0.6,
      rate: game ? 9 : 4,
      angle: -Math.PI / 2,
      cone: 0.25,
      speed: game ? [14, 22] : [9, 15],
      life: [2.4, 3.4],
      size: [8, 30],
      alpha: dark ? 0.045 : 0.05,
      color: dark ? '255,206,160' : '236,160,104',
      drag: 0.3,
      gravity: [0, -4],
      turbulence: 8,
      fadeIn: 0.35,
    });
  }

  private paint(): void {
    this.stage?.paint({ dark: this.dark });
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    this.toggleAttribute('dark', this.dark);
    if (!this.stage) {
      this.stage = new ConsoleStage(this.renderRoot);
      this.unRestore = onRestore(() => {
        this.stage?.reset();
        this.paint();
      });
      const cv = this.renderRoot.querySelector('canvas.xb-obj');
      if (cv && typeof ResizeObserver !== 'undefined') {
        this.ro = new ResizeObserver(() => this.paint());
        this.ro.observe(cv);
      }
    }
    this.paint();
    if (this.menu === 'games') this.loadLibrary();
  }

  // ---- actions -------------------------------------------------------------------------------------

  private media(service: string, data: Record<string, unknown> = {}): Promise<{ ok: boolean }> {
    const id = this.eid('player');
    if (!id) return Promise.resolve({ ok: false });
    return this.call('media_player', service, { entity_id: id, ...data });
  }

  /** A button on the controller, or one of the integration's commands (GoHome, Reboot…), through the remote. */
  private send(command: string): Promise<{ ok: boolean }> {
    const id = this.eid('remote');
    if (!id) return Promise.resolve({ ok: false });
    return this.call('remote', 'send_command', { entity_id: id, command });
  }

  private playPause(): void {
    const playing = this.pending('play', this.st('player') === 'playing');
    this.setPending('play', !playing);
    void this.media(playing ? 'media_pause' : 'media_play');
  }

  private toggleMute(): void {
    const m = !this.muted();
    this.setPending('mute', m);
    void this.media('volume_mute', { is_volume_muted: m });
  }

  private goHome(): void {
    // The remote's GoHome; the media player's "Home" also asks the console to start an app called Home.
    if (this.eid('remote')) void this.send('GoHome');
    else void this.media('play_media', { media_content_type: 'app', media_content_id: 'Home' });
  }

  private launch(t: Tile): void {
    void this.media('play_media', { media_content_type: t.type, media_content_id: t.id });
  }

  /**
   * Type on the console. The remote reads a command it doesn't know as text,
   * but "A" or "Menu" alone would press that button: "text:" before it says
   * it's text.
   */
  private sendText(): void {
    const input = this.renderRoot.querySelector<HTMLInputElement>('.kbd input');
    const text = input?.value ?? '';
    if (!text) return;
    void this.send(`text:${text}`).then((r) => {
      if (!r.ok) return;
      this.sent = text;
      if (input) input.value = '';
      this.requestUpdate();
    });
  }

  /** Ask once more before something that interrupts a game; true on the second tap. */
  private confirm(key: string): boolean {
    if (this.armed === key) {
      this.armed = undefined;
      clearTimeout(this.armTimer);
      return true;
    }
    this.armed = key;
    clearTimeout(this.armTimer);
    this.armTimer = setTimeout(() => {
      this.armed = undefined;
      this.requestUpdate();
    }, 4000);
    this.requestUpdate();
    return false;
  }

  private openMenu(m: Menu): void {
    this.menu = this.menu === m ? undefined : m;
    this.armed = undefined;
    if (this.menu === 'keyboard') this.sent = undefined;
    this.requestUpdate();
  }

  /** Read what's installed (the media browser's library, then its games and its apps) once Games & apps opens. */
  private loadLibrary(force = false): void {
    const id = this.eid('player');
    const h = this.h;
    if (!id || !h || !this.can(MP.BROWSE_MEDIA)) return;
    if (!force && this.library && (this.library.key === id || this.library.loading)) return;
    const prev = this.library;
    this.library = { key: id, loading: true, home: prev?.home, games: prev?.games ?? [], apps: prev?.apps ?? [] };
    const browse = (more: Record<string, unknown> = {}) => h.callWS<BrowseNode>({ type: 'media_player/browse_media', entity_id: id, ...more });
    const tiles = (n: BrowseNode | undefined): Tile[] =>
      (n?.children ?? [])
        .filter((c) => c.can_play && c.media_content_id)
        .map((c) => ({ id: c.media_content_id!, type: c.media_content_type ?? 'app', title: c.title ?? c.media_content_id!, thumb: c.thumbnail || undefined }));
    void (async () => {
      try {
        const root = await browse();
        const kids = root?.children ?? [];
        const home = kids.find((c) => c.can_play && !c.can_expand);
        const dirs = kids.filter((c) => c.can_expand && c.media_content_id);
        const lists = await Promise.all(
          dirs.map((d) => browse({ media_content_type: d.media_content_type, media_content_id: d.media_content_id }).catch(() => undefined)),
        );
        const pick = (kind: string) => dirs.flatMap((d, i) => ((d.children_media_class ?? d.media_content_type ?? '').toLowerCase() === kind ? tiles(lists[i]) : []));
        this.library = {
          key: id,
          loading: false,
          home: home?.media_content_id ? { id: home.media_content_id, type: home.media_content_type ?? 'app', title: home.title ?? 'Home', thumb: home.thumbnail || undefined } : undefined,
          games: pick('game'),
          apps: pick('app'),
        };
      } catch {
        this.library = { key: id, loading: false, failed: true, home: prev?.home, games: prev?.games ?? [], apps: prev?.apps ?? [] };
      }
      this.requestUpdate();
    })();
  }

  // ---- controls ------------------------------------------------------------------------------------

  protected renderControls() {
    if (!this.online()) {
      // without a console, its details have nothing to show: the account alone
      return html`<div class="chips">${this.accountChip()}${this.p ? this.menuChip('details', mdiInformationOutline, t('Details')) : nothing}</div>
        ${this.renderMenu()}`;
    }
    const on = this.running();
    return html`${on ? this.renderTransport() : nothing}${on ? this.renderVolume() : nothing}
      <div class="chips">${this.renderChips(on)}</div>
      ${this.renderMenu()}`;
  }

  private renderTransport(): TemplateResult | typeof nothing {
    const s = this.st('player');
    if (s !== 'playing' && s !== 'paused') return nothing;
    const playing = this.pending('play', s === 'playing');
    return html`<div class="transport">
      <button class="round" title=${t('Previous')} aria-label=${t('Previous')} ?disabled=${!this.can(MP.PREVIOUS_TRACK)} @click=${() => this.media('media_previous_track')}>
        ${icon(mdiSkipPrevious)}
      </button>
      <button class="round big" title=${playing ? t('Pause') : t('Play')} aria-label=${playing ? t('Pause') : t('Play')}
        ?disabled=${!this.can(playing ? MP.PAUSE : MP.PLAY)} @click=${() => this.playPause()}>
        ${icon(playing ? mdiPause : mdiPlay)}
      </button>
      <button class="round" title=${t('Next')} aria-label=${t('Next')} ?disabled=${!this.can(MP.NEXT_TRACK)} @click=${() => this.media('media_next_track')}>
        ${icon(mdiSkipNext)}
      </button>
    </div>`;
  }

  /** Volume: a step down or up, and mute. The console can't say how loud it is, and only knows it's muted once muted from here. */
  private renderVolume(): TemplateResult | typeof nothing {
    if (!this.can(MP.VOLUME_STEP) && !this.can(MP.VOLUME_MUTE)) return nothing;
    const muted = this.muted();
    return html`<div class="transport">
      <button class="round" title=${t('Volume down')} aria-label=${t('Volume down')} ?disabled=${!this.can(MP.VOLUME_STEP)} @click=${() => this.media('volume_down')}>
        ${icon(mdiVolumeMinus)}
      </button>
      <button class="round ${muted ? 'on' : ''}" title=${muted ? t('Unmute') : t('Mute')} aria-label=${muted ? t('Unmute') : t('Mute')}
        aria-pressed=${muted ? 'true' : 'false'} ?disabled=${!this.can(MP.VOLUME_MUTE)} @click=${() => this.toggleMute()}>
        ${icon(muted ? mdiVolumeOff : mdiVolumeHigh)}
      </button>
      <button class="round" title=${t('Volume up')} aria-label=${t('Volume up')} ?disabled=${!this.can(MP.VOLUME_STEP)} @click=${() => this.media('volume_up')}>
        ${icon(mdiVolumePlus)}
      </button>
    </div>`;
  }

  private menuChip(m: Menu, glyph: string, label: string, state?: string): TemplateResult {
    return html`<button class="chip ${this.menu === m ? 'on' : ''}" aria-expanded=${this.menu === m ? 'true' : 'false'} @click=${() => this.openMenu(m)}>
      ${icon(glyph)}${label}${state ? html`<span class="state">${state}</span>` : nothing}
    </button>`;
  }

  private accountChip(): TemplateResult | typeof nothing {
    const on = this.ent('online');
    if (!on) return nothing;
    const state = isAvailable(on) ? (on.state === 'on' ? t('online') : t('offline')) : undefined;
    return this.menuChip('account', mdiAccountCircleOutline, this.gamertag() ?? t('Account'), state);
  }

  private renderChips(on: boolean): TemplateResult {
    const remote = !!this.eid('remote');
    const space = this.space();
    const free = space.length === 1 ? t('{free} {unit} free', { free: this.fmt(space[0].free), unit: space[0].unit }) : undefined;
    // the gamepad: "Controller" names something else on other cards (Rachio's irrigation controller)
    return html`${on && this.can(MP.BROWSE_MEDIA) ? this.menuChip('games', mdiApps, t('Games & apps')) : nothing}
    ${on && remote ? this.menuChip('controller', mdiMicrosoftXboxController, tx('gamepad', 'Controller')) : nothing}
    ${on && remote ? this.menuChip('keyboard', mdiKeyboardOutline, t('Keyboard')) : nothing}
    ${this.accountChip()}
    ${this.drives.length ? this.menuChip('storage', mdiHarddisk, t('Storage'), free) : nothing}
    ${this.menuChip('details', mdiInformationOutline, t('Details'))}`;
  }

  private renderMenu(): TemplateResult | typeof nothing {
    const on = this.running();
    switch (this.menu) {
      case 'games':
        return on ? this.renderGames() : nothing;
      case 'controller':
        return on && this.eid('remote') ? this.renderController() : nothing;
      case 'keyboard':
        return on && this.eid('remote') ? this.renderKeyboard() : nothing;
      case 'account':
        return this.ent('online') ? this.renderAccount() : nothing;
      case 'storage':
        return this.renderStorage();
      case 'details':
        return this.p ? this.renderDetails() : nothing;
      default:
        return nothing;
    }
  }

  private renderGames(): TemplateResult {
    const lib = this.library;
    const cur = this.atHome() ? undefined : this.focused()?.id;
    const tile = (item: Tile) => html`<button class="tile ${item.id === cur ? 'cur' : ''}" title=${t('Start {title}', { title: item.title })} @click=${() => this.launch(item)}>
      ${item.thumb ? html`<img src=${item.thumb} alt="" loading="lazy" />` : html`<span class="ph">${item.title.slice(0, 1)}</span>`}
      <span class="nm">${item.title}</span>
    </button>`;
    const empty = !lib?.games.length && !lib?.apps.length;
    return html`<div class="menu">
      ${lib?.games.length
        ? html`<div class="sec"><span>${t('Games')}</span><span>${lib.games.length}</span></div>
            <div class="tiles">${lib.games.map(tile)}</div>`
        : nothing}
      ${lib?.apps.length
        ? html`<div class="sec"><span>${t('Apps')}</span><span>${lib.apps.length}</span></div>
            <div class="tiles">${lib.apps.map(tile)}</div>`
        : nothing}
      ${empty
        ? html`<div class="hint ${lib?.failed ? 'warn' : ''}">
            ${!lib || lib.loading ? t('Reading what’s installed…') : lib.failed ? t('Couldn’t read what’s installed.') : t('Nothing installed to start.')}
          </div>`
        : nothing}
      <div class="chips">
        <button class="chip ${this.atHome() ? 'on' : ''}" @click=${() => this.goHome()}>${icon(mdiHomeOutline)}${t('Home')}</button>
        <button class="chip" ?disabled=${!!lib?.loading} @click=${() => this.loadLibrary(true)}>${icon(mdiRefresh)}${t('Refresh')}</button>
      </div>
    </div>`;
  }

  private renderController(): TemplateResult {
    const k = (command: string) => () => void this.send(command);
    return html`<div class="menu">
      <div class="pad">
        <div class="dpad" role="group" aria-label=${t('D-pad')}>
          <button class="u" title=${t('Up')} aria-label=${t('Up')} @click=${k('Up')}>${icon(mdiChevronUp)}</button>
          <button class="l" title=${t('Left')} aria-label=${t('Left')} @click=${k('Left')}>${icon(mdiChevronLeft)}</button>
          <button class="r" title=${t('Right')} aria-label=${t('Right')} @click=${k('Right')}>${icon(mdiChevronRight)}</button>
          <button class="d" title=${t('Down')} aria-label=${t('Down')} @click=${k('Down')}>${icon(mdiChevronDown)}</button>
        </div>
        <div class="mid">
          <button class="round" title=${t('View')} aria-label=${t('View')} @click=${k('View')}>${icon(mdiMicrosoftXboxControllerView)}</button>
          <button class="round nexus" title=${t('Xbox button: the guide')} aria-label=${t('Xbox button')} @click=${k('Nexus')}>${icon(mdiMicrosoftXbox)}</button>
          <button class="round" title=${t('Menu')} aria-label=${t('Menu')} @click=${k('Menu')}>${icon(mdiMicrosoftXboxControllerMenu)}</button>
        </div>
        <div class="face" role="group" aria-label=${t('Face buttons')}>
          <button class="y" title="Y" @click=${k('Y')}>Y</button>
          <button class="x" title="X" @click=${k('X')}>X</button>
          <button class="b" title=${t('{button}: back', { button: 'B' })} @click=${k('B')}>B</button>
          <button class="a" title=${t('{button}: select', { button: 'A' })} @click=${k('A')}>A</button>
        </div>
      </div>
      <div class="chips">
        <button class="chip" @click=${k('GoBack')}>${icon(mdiArrowLeft)}${t('Back')}</button>
        <button class="chip" @click=${() => this.goHome()}>${icon(mdiHomeOutline)}${t('Home')}</button>
      </div>
    </div>`;
  }

  private renderKeyboard(): TemplateResult {
    return html`<div class="menu">
      <form
        class="kbd"
        @submit=${(e: Event) => {
          e.preventDefault();
          this.sendText();
        }}
      >
        <input type="text" placeholder=${t('Type here')} aria-label=${t('Text to type on the console')} autocomplete="off" enterkeyhint="send" />
        <button class="chip" type="submit">${icon(mdiSend)}${t('Send')}</button>
      </form>
      <div class="hint ${this.sent ? 'ok' : ''}">
        ${this.sent ? t('Typed “{text}” on the console.', { text: this.sent }) : t('Types into the box on the console’s screen: a search, a message, a sign-in.')}
      </div>
    </div>`;
  }

  private renderAccount(): TemplateResult {
    const on = this.ent('online')!;
    const a = on.attributes;
    const online = on.state === 'on';
    const pic = a.entity_picture as string | undefined;
    const status = this.ent('status');
    const facts: Fact[] = [];
    const add = (role: Role, k: string, v: (e: HassEntity) => string | undefined) => {
      const e = this.ent(role);
      const text = e && isAvailable(e) ? v(e) : undefined;
      if (e && text) facts.push({ k, v: text, id: e.entity_id });
    };
    const count = (e: HassEntity) => this.fmt(parseFloat(e.state));
    add('gamerscore', 'Gamerscore', count);
    add('friends', t('Friends'), count);
    add('followers', t('Followers'), count);
    add('following', t('Following'), count);
    add('in_party', t('Party'), (e) => (Number(e.state) > 0 ? tn('{n} person', '{n} people', Number(e.state), { n: e.state }) : t('Not in one')));
    add(
      'join_restrictions',
      t('Party joining'),
      (e) => this.h?.formatEntityState?.(e) ?? ({ invite_only: t('Invite-only'), joinable: t('Joinable') } as Record<string, string>)[e.state] ?? e.state,
    );
    add('last_online', t('Last online'), (e) => (online ? t('Now') : this.agoText(entityDate(e))));
    const who = [a.real_name, a.location].filter(Boolean).join(' · ');
    const titlePics = this.ent('now_playing') && isAvailable(this.ent('now_playing'));
    const pics = this.pictures.filter((p) => !p.title || titlePics);
    return html`<div class="menu">
      <div class="gamer">
        <div class="pic">
          ${pic ? html`<img src=${pic} alt="" loading="lazy" />` : html`<span class="ph">${icon(mdiAccountCircleOutline)}</span>`}
          <i class=${online ? 'on' : ''} title=${online ? t('Online') : t('Offline')}></i>
        </div>
        <div class="who">
          <b>${this.gamertag() ?? (a.display_name as string | undefined) ?? t('Gamer')}</b>
          ${who ? html`<span title=${who}>${who}</span>` : nothing}
          <span title=${status?.state ?? ''}>${status && isAvailable(status) ? status.state : online ? t('Online') : t('Offline')}</span>
        </div>
      </div>
      ${a.bio ? html`<div class="hint">${a.bio}</div>` : nothing}
      ${factsRow(facts, (id) => this.moreInfo(id), '')}
      ${this.renderNowPlaying()}
      ${pics.length
        ? html`<div class="sec"><span>${t('Pictures')}</span></div>
            <div class="pics">
              ${pics.map((p) => {
                const e = this.h?.states[p.id];
                const src = e?.attributes.entity_picture as string | undefined;
                const label = t(p.label);
                return src
                  ? html`<button title=${label} @click=${() => this.moreInfo(p.id)}><img src=${src} alt="" loading="lazy" /><span>${label}</span></button>`
                  : nothing;
              })}
            </div>`
        : nothing}
      ${this.renderFriends()}
    </div>`;
  }

  /** The game the gamer's in (wherever they play it): its details and their progress. */
  private renderNowPlaying(): TemplateResult | typeof nothing {
    const np = this.ent('now_playing');
    if (!np || !isAvailable(np)) return nothing;
    const a = np.attributes;
    const pct = parseFloat(String(a.progress ?? ''));
    const year = typeof a.release_date === 'string' ? a.release_date.slice(0, 4) : undefined;
    const by = [a.developer, a.publisher !== a.developer ? a.publisher : undefined].filter(Boolean).join(', ');
    const about = [a.genres, by, year, a.min_age !== null && a.min_age !== undefined ? t('ages {age}+', { age: String(a.min_age) }) : undefined]
      .filter(Boolean)
      .join(' · ');
    const facts: Fact[] = [];
    if (a.achievements) facts.push({ k: t('Achievements'), v: String(a.achievements) });
    if (a.gamerscore) facts.push({ k: 'Gamerscore', v: String(a.gamerscore) });
    if (a.progress) facts.push({ k: t('Progress'), v: String(a.progress) });
    return html`<div class="sec"><span>${t('Now playing')}</span>${a.platform ? html`<span>${a.platform}</span>` : nothing}</div>
      <div class="game">
        ${a.entity_picture ? html`<img src=${a.entity_picture} alt="" loading="lazy" />` : html`<span></span>`}
        <div class="who">
          <b>${np.state}</b>
          ${about ? html`<span title=${about}>${about}</span>` : nothing}
        </div>
      </div>
      ${a.short_description ? html`<div class="hint">${a.short_description}</div>` : nothing}
      ${Number.isFinite(pct)
        ? html`<div class="bar" role="img" aria-label=${t('{pct} % of the achievements', { pct })}><i style=${`width:${Math.max(0, Math.min(100, pct))}%`}></i></div>`
        : nothing}
      ${factsRow(facts, undefined, '')}`;
  }

  private renderFriends(): TemplateResult | typeof nothing {
    const h = this.h;
    if (!h || !this.friends.length) return nothing;
    return html`<div class="sec"><span>${t('Friends in Home Assistant')}</span><span>${this.friends.length}</span></div>
      <div class="friends">
        ${this.friends.map((f) => {
          const dev = h.devices?.[f.device];
          const on = f.online ? h.states[f.online] : undefined;
          const st = f.status ? h.states[f.status] : undefined;
          const online = on?.state === 'on';
          const pic = on?.attributes.entity_picture as string | undefined;
          const name = dev?.name_by_user || dev?.name || (on?.attributes.friendly_name as string | undefined) || t('Friend');
          return html`<button class="friend" title=${name} @click=${() => this.moreInfo(f.online ?? f.status)}>
            <div class="pic">
              ${pic ? html`<img src=${pic} alt="" loading="lazy" />` : html`<span class="ph">${icon(mdiAccountCircleOutline)}</span>`}
              <i class=${online ? 'on' : ''}></i>
            </div>
            <div class="who"><b>${name}</b><span>${st && isAvailable(st) ? st.state : online ? t('Online') : t('Offline')}</span></div>
          </button>`;
        })}
      </div>`;
  }

  private renderStorage(): TemplateResult {
    const drives = this.space();
    return html`<div class="menu">
      ${drives.map(
        (d) => html`<button class="drive" @click=${() => this.moreInfo(d.id)}>
          <div class="row-head"><span>${d.name}</span><span class="val">${t('{free} of {total} {unit} free', { free: this.fmt(d.free), total: this.fmt(d.total), unit: d.unit })}</span></div>
          <div class="bar ${d.low ? 'low' : ''}" role="img" aria-label=${t('{pct} % used', { pct: Math.round((1 - d.free / d.total) * 100) })}>
            <i style=${`width:${Math.max(0, Math.min(100, (1 - d.free / d.total) * 100)).toFixed(1)}%`}></i>
          </div>
        </button>`,
      )}
      ${drives.length < this.drives.length ? html`<div class="hint">${t('Home Assistant has no reading for some of the drives just now.')}</div>` : nothing}
      ${!this.drives.length ? html`<div class="hint">${t('No storage readings from this console.')}</div>` : nothing}
    </div>`;
  }

  private renderDetails(): TemplateResult {
    const h = this.h;
    const dev = h && this.deviceId ? h.devices?.[this.deviceId] : undefined;
    const facts: Fact[] = [];
    if (dev?.model) facts.push({ k: t('Model'), v: dev.model });
    if (dev?.name) facts.push({ k: t('Console name'), v: dev.name });
    const tag = this.gamertag();
    if (tag) facts.push({ k: t('Signed in'), v: tag, id: this.eid('online') });
    const people = (['online', 'in_game', 'status', 'gamerscore'] as Role[]).filter((r) => this.ent(r)).length;
    const id = dev?.identifiers?.find((i) => i[0] === 'xbox')?.[1];
    const on = this.running();
    const remote = !!this.eid('remote');
    return html`<div class="menu">
      ${factsRow(facts, (eid) => this.moreInfo(eid), '')}
      ${id ? factsRow([{ k: t('Console ID'), v: id }], undefined, '', true) : nothing}
      ${remote || this.hasPower()
        ? html`<div class="chips">
            ${on && remote
              ? html`<button class="chip ${this.armed === 'reboot' ? 'confirm' : ''}" @click=${() => this.confirm('reboot') && this.send('Reboot')}>
                  ${icon(mdiRestart)}${this.armed === 'reboot' ? t('Tap again to restart') : t('Restart')}
                </button>`
              : nothing}
            ${this.hasPower()
              ? html`<button class="chip" @click=${() => this.togglePower()}>${icon(mdiPower)}${this.pending('power', on) ? t('Turn off') : t('Turn on')}</button>`
              : nothing}
          </div>`
        : nothing}
      <div class="hint">
        ${on
          ? t('Turning off follows the console’s power mode: in Sleep, Home Assistant can wake it again.')
          : t('Turning on from here needs the console’s Sleep power mode (Settings › General › Power options).')}
        ${!people ? t('No Xbox network account found: its presence, Gamerscore and friends show once the integration adds it.') : ''}
      </div>
    </div>`;
  }

  static getConfigElement() {
    return document.createElement('xbox-series-x-card-editor');
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    const stub = stubFor(hass, PLATFORMS, isSeriesX);
    return stub.device ? stub : stubFor(hass, PLATFORMS, isConsole);
  }
}
