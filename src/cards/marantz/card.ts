import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import type { HassEntity, HomeAssistant } from '../../ha-types';
import { isAvailable } from '../../ha-types';
import { ApplianceCard, ICON_WARN, type AlertItem, type BaseConfig } from '../../shared/base-card';
import type { RoleSpecs } from '../../shared/discovery';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { factStyles, factsRow, type Fact } from '../../shared/printer';
import { icon } from '../../shared/controls';
import { stubFor } from '../../shared/stub';
import { MP, clock, livePosition, supports } from '../../shared/media';
import { t, tn } from '../../i18n';
import {
  mdiClose,
  mdiDeleteSweep,
  mdiInformationOutline,
  mdiLinkVariantOff,
  mdiAudioInputRca,
  mdiPause,
  mdiPlay,
  mdiPlaylistMusic,
  mdiRefresh,
  mdiRepeat,
  mdiRepeatOff,
  mdiRepeatOnce,
  mdiShuffleDisabled,
  mdiShuffleVariant,
  mdiSkipNext,
  mdiSkipPrevious,
  mdiSpeaker,
  mdiSpeakerMultiple,
  mdiStarOutline,
  mdiStop,
  mdiVolumeHigh,
  mdiVolumeLow,
  mdiVolumeMedium,
  mdiVolumeOff,
} from '../../shared/icons';
import { marantzFixture } from './fixture';
import { VB, marantzStageStyles, renderPlayer, type Finish, type PlayerView } from './render';
import { PlayerStage } from './stage';
import { glAvailable, onRestore } from './gl';
import { displayFor, inputName, isInput } from './display';
import { PLATFORMS, defaultPlayer, heosPlayers, isNa6006 } from './discovery';

type Role = 'player';

export interface MarantzConfig extends BaseConfig {
  /** The player's finish: silver-gold (the default; `silver` means it too) or black. */
  finish?: Finish | 'silver';
}

type Menu = 'favorites' | 'inputs' | 'group' | 'queue' | 'details';

/** A track in a HEOS player's queue, as heos.get_queue returns it. */
interface QueueItem {
  queue_id: number;
  song?: string | null;
  album?: string | null;
  artist?: string | null;
}


/**
 * A Marantz NA6006 network audio player, from Home Assistant's HEOS
 * integration: its media player, drawn as the player itself with its display
 * showing what it plays as the player lays it out.
 */
export class MarantzNa6006Card extends ApplianceCard<Role, MarantzConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    factStyles,
    css`${unsafeCSS(marantzStageStyles)}`,
    css`
      :host {
        --aa-accent: #b08d57;
      }
      /* now playing, over the wall above the player: the cover beside the title, the artist, the album */
      .hero.np {
        gap: 1px;
        max-width: 78%;
      }
      .hero.np.with-art {
        grid-template-columns: auto minmax(0, 1fr);
        column-gap: 12px;
        align-items: center;
        align-content: start;
      }
      .np .art {
        grid-row: 1 / span 3;
        width: clamp(52px, 16cqi, 88px);
        aspect-ratio: 1;
        border-radius: 6px;
        object-fit: cover;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.22);
        background: var(--aa-surface-strong);
      }
      .np.with-art .ttl,
      .np.with-art .cap2,
      .np.with-art .cap {
        grid-column: 2;
      }
      .np .ttl {
        font-size: clamp(0.95rem, 4.2cqi, 1.25rem);
        font-weight: 600;
        line-height: 1.2;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        overflow-wrap: anywhere;
      }
      .np .cap2,
      .np .cap {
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
          width: clamp(52px, 9cqi, 88px);
        }
        .shell.split .np .ttl {
          font-size: clamp(0.95rem, 2.3cqi, 1.25rem);
        }
      }
      @container (max-width: 400px) {
        .hero.np {
          max-width: 84%;
        }
        .np .art {
          width: 48px;
        }
      }
      /* the track's position (the player can't be told to jump: shown, not set) */
      .seek .times {
        display: flex;
        justify-content: space-between;
        font-size: 0.75rem;
        color: var(--aa-fg2);
        font-variant-numeric: tabular-nums;
        margin-top: -2px;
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
      .round.flat {
        background: none;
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
      .vol {
        display: grid;
        grid-template-columns: 44px 1fr;
        gap: 10px;
        align-items: center;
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
      /* the queue: one line a track, the one playing marked */
      .queue {
        display: grid;
        max-height: 264px;
        overflow-y: auto;
        margin: 0 -4px;
        scrollbar-width: thin;
      }
      .qi {
        display: grid;
        grid-template-columns: 26px 1fr 34px;
        align-items: center;
        gap: 6px;
        min-height: 40px;
        padding: 0 4px;
        border-radius: 10px;
      }
      .qi.cur {
        background: color-mix(in srgb, var(--aa-accent) 14%, transparent);
      }
      .qi .n {
        font-size: 0.72rem;
        color: var(--aa-fg2);
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      .qi .n svg {
        width: 16px;
        height: 16px;
        color: var(--aa-accent);
      }
      .qi .t {
        display: grid;
        min-width: 0;
        border: none;
        background: none;
        padding: 4px 2px;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .qi .t b,
      .qi .t span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .qi .t b {
        font-size: 0.84rem;
        font-weight: 500;
      }
      .qi .t span {
        font-size: 0.74rem;
        color: var(--aa-fg2);
      }
      .qi .x {
        width: 32px;
        height: 32px;
        border: none;
        border-radius: 50%;
        background: none;
        color: var(--aa-fg2);
        cursor: pointer;
        display: grid;
        place-items: center;
      }
      .qi .x:hover {
        background: var(--aa-surface-strong);
      }
      .qi .x svg {
        width: 18px;
        height: 18px;
      }
    `,
  ];

  protected readonly defaultName = 'Marantz NA6006';
  protected readonly primaryRole = 'player' as const;
  protected readonly viewBox = VB;
  protected readonly roleSpecs: RoleSpecs<Role> = {
    player: {
      domains: ['media_player'],
      anyOfDomain: true,
      filter: (c) => !this.deviceId || c.reg?.device_id === this.deviceId,
    },
  };

  /** Every other HEOS player's media player: what this one can group with. */
  private players: string[] = [];

  private menu?: Menu;
  private queue?: { key: string; items?: QueueItem[]; loading: boolean; failed?: boolean };
  /** An action waiting for its second tap ("clear queue"). */
  private armed?: string;
  private armTimer?: ReturnType<typeof setTimeout>;
  private ticker?: ReturnType<typeof setInterval>;
  private stage?: PlayerStage;
  private unRestore?: () => void;
  private ro?: ResizeObserver;

  static getConfigElement() {
    return document.createElement('marantz-na6006-card-editor');
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    return stubFor(hass, PLATFORMS, isNa6006);
  }

  getCardSize(): number {
    return 8;
  }

  protected demoFixture() {
    return marantzFixture({ simulate: true });
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    return defaultPlayer(h);
  }

  protected afterResolve(h: HomeAssistant): void {
    this.players = heosPlayers(h, this.roles.player, (id) => this.nameOf(id));
  }

  protected extraWatched(): string[] {
    return this.players;
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.ticker);
    this.ticker = undefined;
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

  private can(feature: number): boolean {
    return this.online() && supports(this.p, feature);
  }

  private playing(): boolean {
    return this.pending('power', this.st('player') === 'playing');
  }

  private finish(): Finish {
    return this._config?.finish === 'black' ? 'black' : 'silver_gold';
  }

  private nameOf(id: string | undefined): string {
    if (!id) return '';
    const h = this.h;
    const reg = h?.entities?.[id];
    const dev = reg?.device_id ? h?.devices?.[reg.device_id] : undefined;
    return (dev?.name_by_user || dev?.name || (h?.states[id]?.attributes.friendly_name as string) || id.split('.')[1]) ?? id;
  }

  /** The players playing together, the one leading first (only this one when it plays alone). */
  private group(): string[] {
    const me = this.eid('player');
    const g = this.attr<string[]>('player', 'group_members');
    if (Array.isArray(g) && g.length) return g;
    return me ? [me] : [];
  }

  private leader(): string | undefined {
    return this.group()[0] ?? this.eid('player');
  }

  private volume(): number | undefined {
    const v = this.attr<number>('player', 'volume_level');
    return typeof v === 'number' ? this.pending('volume', Math.round(v * 100)) : undefined;
  }

  private muted(): boolean {
    return this.pending('mute', !!this.attr<boolean>('player', 'is_volume_muted'));
  }

  private duration(): number | undefined {
    const d = this.attr<number>('player', 'media_duration');
    return typeof d === 'number' && d > 0 ? d : undefined;
  }

  /** Something loaded to play: a track, a station or an input. */
  private hasMedia(): boolean {
    const a = this.p?.attributes;
    return !!a && !!(a.media_title || a.media_station);
  }

  /** A station or an input: nothing to skip to. */
  private live(): boolean {
    const a = this.p?.attributes;
    return !!a && (a.media_type === 'station' || !this.duration());
  }

  /** The source list split as HEOS makes it: the account's favorites, then every player's inputs. */
  private sources(): { favorites: string[]; inputs: string[] } {
    const list = (this.p?.attributes.source_list as string[] | undefined) ?? [];
    return { favorites: list.filter((s) => !isInput(s)), inputs: list.filter(isInput) };
  }

  private view(): PlayerView {
    const e = this.p;
    const on = this.online();
    return {
      dark: this.dark,
      finish: this.finish(),
      power: on ? 'on' : 'off',
      display: on && e ? displayFor(this.playing() ? 'playing' : e.state === 'playing' ? 'paused' : e.state, e.attributes, this.cardTitle()) : undefined,
    };
  }

  // ---- header --------------------------------------------------------------------------------------

  protected isOn(): boolean {
    return this.st('player') === 'playing';
  }

  protected hasPower(): boolean {
    return this.online() && (this.can(MP.PLAY) || this.can(MP.PAUSE));
  }

  protected powerIcon(on: boolean): string {
    return on ? mdiPause : mdiPlay;
  }

  protected powerLabel(on: boolean): string {
    return on ? t('Pause') : t('Play');
  }

  protected togglePower(): void {
    const id = this.eid('player');
    if (!id) return;
    const on = this.playing();
    // a station or an input can't pause: it stops
    const stop = on && !this.can(MP.PAUSE);
    this.setPending('power', !on);
    void this.call('media_player', on ? (stop ? 'media_stop' : 'media_pause') : 'media_play', { entity_id: id });
  }

  protected statusText(): string {
    const e = this.p;
    if (!e) return t('Not found');
    if (!isAvailable(e)) return t('Offline');
    const playing = this.playing();
    const word = playing ? t('Playing') : e.state === 'paused' ? t('Paused') : e.state === 'idle' ? t('Idle') : (this.h?.formatEntityState?.(e) ?? e.state);
    const others = this.group().filter((g) => g !== e.entity_id);
    const src = e.attributes.source as string | undefined;
    const extra = others.length
      ? others.length === 1
        ? t('with {room}', { room: this.nameOf(others[0]) })
        : tn('with {n} room', 'with {n} rooms', others.length)
      : (playing || e.state === 'paused') && src
        ? inputName(src)
        : undefined;
    return [word, extra, this.muted() ? t('Muted') : undefined].filter(Boolean).join(' · ');
  }

  protected alerts(): AlertItem[] {
    const e = this.p;
    if (!e) return [];
    if (!isAvailable(e)) return [{ icon: ICON_WARN, text: t('Home Assistant can’t reach the player. Is it plugged in and on the network?') }];
    const out: AlertItem[] = [];
    if (this.muted()) out.push({ icon: mdiVolumeOff, text: t('Muted'), tone: 'info' });
    return out;
  }

  // ---- stage ---------------------------------------------------------------------------------------

  protected renderStage() {
    return renderPlayer(this.view(), this.uid, glAvailable());
  }

  protected renderOverlay() {
    const e = this.p;
    if (!e) return nothing;
    if (!isAvailable(e)) {
      return html`<div class="hero left">
        <div class="big dim">${t('Offline')}</div>
        <div class="cap">${this.cardTitle()}</div>
      </div>`;
    }
    const a = e.attributes;
    if (!this.hasMedia()) {
      return html`<div class="hero left">
        <div class="big dim">${e.state === 'idle' ? t('Idle') : (this.h?.formatEntityState?.(e) ?? e.state)}</div>
        <div class="cap">${t('Nothing playing')}</div>
      </div>`;
    }
    const pic = a.entity_picture as string | undefined;
    const title = (a.media_title as string | undefined) || (a.media_station as string);
    const line1 = a.media_artist as string | undefined;
    const source = a.source as string | undefined;
    const line2 = (a.media_album_name as string | undefined) || (a.media_station !== title ? (a.media_station as string | undefined) : undefined) || (source && source !== title && !isInput(source) ? source : undefined);
    return html`<div class="hero left np ${pic ? 'with-art' : ''}">
      ${pic ? html`<img class="art" src=${pic} alt="" loading="lazy" />` : nothing}
      <div class="ttl" title=${title}>${title}</div>
      ${line1 ? html`<div class="cap2" title=${line1}>${line1}</div>` : nothing}
      ${line2 ? html`<div class="cap" title=${line2}>${line2}</div>` : nothing}
    </div>`;
  }

  private paint(): void {
    this.stage?.paint({ finish: this.finish(), dark: this.dark });
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    if (!this.stage) {
      this.stage = new PlayerStage(this.renderRoot);
      this.unRestore = onRestore(() => {
        this.stage?.reset();
        this.paint();
      });
      const cv = this.renderRoot.querySelector('canvas.na-obj');
      if (cv && typeof ResizeObserver !== 'undefined') {
        this.ro = new ResizeObserver(() => this.paint());
        this.ro.observe(cv);
      }
    }
    this.paint();
    // The track's time moves on by itself (on the display too): redraw it each second while it plays.
    const tick = this.isConnected && this.online() && this.playing() && this.duration() !== undefined;
    if (tick && !this.ticker) this.ticker = setInterval(() => this.requestUpdate(), 1000);
    else if (!tick && this.ticker) {
      clearInterval(this.ticker);
      this.ticker = undefined;
    }
    if (this.menu === 'queue') this.loadQueue();
  }

  // ---- actions -------------------------------------------------------------------------------------

  private media(service: string, data: Record<string, unknown> = {}, target = this.eid('player')): Promise<{ ok: boolean }> {
    if (!target) return Promise.resolve({ ok: false });
    return this.call('media_player', service, { entity_id: target, ...data });
  }

  private setVolume(v: number): void {
    this.setPending('volume', v);
    void this.media('volume_set', { volume_level: Math.round(v) / 100 });
  }

  private toggleMute(): void {
    const m = !this.muted();
    this.setPending('mute', m);
    void this.media('volume_mute', { is_volume_muted: m });
  }

  private toggleShuffle(): void {
    const s = !this.pending('shuffle', !!this.attr<boolean>('player', 'shuffle'));
    this.setPending('shuffle', s);
    void this.media('shuffle_set', { shuffle: s });
  }

  private repeat(): 'off' | 'all' | 'one' {
    const r = this.pending('repeat', this.attr<string>('player', 'repeat') ?? 'off');
    return r === 'all' || r === 'one' ? r : 'off';
  }

  private cycleRepeat(): void {
    const next = { off: 'all', all: 'one', one: 'off' }[this.repeat()];
    this.setPending('repeat', next);
    void this.media('repeat_set', { repeat: next });
  }

  /** Ask once more before something that can't be undone; true on the second tap. */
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
    if (this.menu === 'queue') this.queue = undefined;
    this.requestUpdate();
  }

  /** Fetch the queue (heos.get_queue) when it's shown and whenever what's playing changes. */
  private loadQueue(force = false): void {
    const id = this.eid('player');
    const a = this.p?.attributes;
    if (!id || !a || !this.online()) return;
    const key = `${this.leader()}|${a.media_queue_id ?? ''}|${a.media_content_id ?? ''}`;
    if (!force && this.queue && (this.queue.key === key || this.queue.loading)) return;
    this.queue = { key, items: this.queue?.items, loading: true };
    void this.call('heos', 'get_queue', { entity_id: id }, { response: true }).then((r) => {
      // an entity's action answers for each entity it was given
      const res = r.response as Record<string, unknown> | undefined;
      const mine = (res?.[id] ?? res) as { queue?: QueueItem[] } | undefined;
      const items = mine?.queue;
      this.queue = { key, items: Array.isArray(items) ? items : this.queue?.items, loading: false, failed: !r.ok };
      this.requestUpdate();
    });
  }

  private playFromQueue(item: QueueItem): void {
    void this.media('play_media', { media_content_type: 'queue', media_content_id: String(item.queue_id) });
  }

  private removeFromQueue(item: QueueItem): void {
    void this.call('heos', 'remove_from_queue', { entity_id: this.eid('player'), queue_ids: [item.queue_id] }).then(() => this.loadQueue(true));
  }

  private toggleGroup(other: string): void {
    const inGroup = this.group().includes(other);
    if (inGroup) void this.media('unjoin', {}, other);
    else void this.media('join', { group_members: [other] }, this.leader());
  }

  // ---- controls ------------------------------------------------------------------------------------

  protected renderControls() {
    if (!this.online()) {
      return html`<div class="chips">${this.menuChip('details', mdiInformationOutline, t('Details'))}</div>
        ${this.menu === 'details' ? this.renderDetails() : nothing}`;
    }
    return html`${this.renderPosition()}${this.renderTransport()}${this.renderVolume()}
      <div class="chips">${this.renderChips()}</div>
      ${this.renderMenu()}`;
  }

  /** Where the track is, as a bar: HEOS can't jump to a point in it, so it only shows. */
  private renderPosition(): TemplateResult | typeof nothing {
    const dur = this.duration();
    const e = this.p;
    if (dur === undefined || !e || !this.hasMedia()) return nothing;
    const pos = Math.min(dur, livePosition(e.attributes, this.playing()) ?? 0);
    return html`<div class="row seek">
      <aa-slider label=${t('Position')} novalue .min=${0} .max=${Math.round(dur)} .step=${1} .value=${Math.round(pos)} disabled></aa-slider>
      <div class="times"><span>${clock(pos)}</span><span>${clock(dur)}</span></div>
    </div>`;
  }

  private renderTransport(): TemplateResult {
    const playing = this.playing();
    const shuffle = this.pending('shuffle', !!this.attr<boolean>('player', 'shuffle'));
    const rep = this.repeat();
    const live = this.live();
    const stop = playing && !this.can(MP.PAUSE);
    return html`<div class="transport">
      ${this.can(MP.SHUFFLE_SET)
        ? html`<button class="round flat ${shuffle ? 'on' : ''}" title=${shuffle ? t('Shuffle on') : t('Shuffle off')} aria-label=${t('Shuffle')}
            aria-pressed=${shuffle ? 'true' : 'false'} ?disabled=${live} @click=${() => this.toggleShuffle()}>
            ${icon(shuffle ? mdiShuffleVariant : mdiShuffleDisabled)}
          </button>`
        : nothing}
      <button class="round" title=${t('Previous')} aria-label=${t('Previous')} ?disabled=${!this.can(MP.PREVIOUS_TRACK) || !this.hasMedia() || live}
        @click=${() => this.media('media_previous_track')}>${icon(mdiSkipPrevious)}</button>
      <button class="round big" title=${playing ? (stop ? t('Stop') : t('Pause')) : t('Play')} aria-label=${playing ? (stop ? t('Stop') : t('Pause')) : t('Play')}
        ?disabled=${!this.can(playing ? (stop ? MP.STOP : MP.PAUSE) : MP.PLAY)} @click=${() => this.togglePower()}>
        ${icon(playing ? (stop ? mdiStop : mdiPause) : mdiPlay)}
      </button>
      <button class="round" title=${t('Next')} aria-label=${t('Next')} ?disabled=${!this.can(MP.NEXT_TRACK) || !this.hasMedia() || live}
        @click=${() => this.media('media_next_track')}>${icon(mdiSkipNext)}</button>
      ${this.can(MP.REPEAT_SET)
        ? html`<button class="round flat ${rep !== 'off' ? 'on' : ''}" title=${rep === 'one' ? t('Repeat one') : rep === 'all' ? t('Repeat all') : t('Repeat off')}
            aria-label=${t('Repeat')} ?disabled=${live} @click=${() => this.cycleRepeat()}>
            ${icon(rep === 'one' ? mdiRepeatOnce : rep === 'all' ? mdiRepeat : mdiRepeatOff)}
          </button>`
        : nothing}
    </div>`;
  }

  private renderVolume(): TemplateResult | typeof nothing {
    const vol = this.volume();
    if (vol === undefined || !this.can(MP.VOLUME_SET)) return nothing;
    const muted = this.muted();
    const glyph = muted ? mdiVolumeOff : vol < 34 ? mdiVolumeLow : vol < 67 ? mdiVolumeMedium : mdiVolumeHigh;
    return html`<div class="vol">
      <button class="round ${muted ? 'on' : ''}" title=${muted ? t('Unmute') : t('Mute')} aria-label=${muted ? t('Unmute') : t('Mute')}
        aria-pressed=${muted ? 'true' : 'false'} ?disabled=${!this.can(MP.VOLUME_MUTE)} @click=${() => this.toggleMute()}>
        ${icon(glyph)}
      </button>
      <aa-slider label=${t('Volume')} .min=${0} .max=${100} .step=${1} .value=${vol}
        @value-changed=${(e: CustomEvent) => this.setVolume(e.detail.value)}></aa-slider>
    </div>`;
  }

  private menuChip(m: Menu, glyph: string, label: string, state?: string): TemplateResult {
    return html`<button class="chip ${this.menu === m ? 'on' : ''}" aria-expanded=${this.menu === m ? 'true' : 'false'} @click=${() => this.openMenu(m)}>
      ${icon(glyph)}${label}${state ? html`<span class="state">${state}</span>` : nothing}
    </button>`;
  }

  private renderChips(): TemplateResult {
    const { favorites, inputs } = this.sources();
    const grp = this.group();
    const qn = this.queue?.items?.length;
    const pick = this.can(MP.SELECT_SOURCE);
    return html`${favorites.length && pick ? this.menuChip('favorites', mdiStarOutline, t('Favorites')) : nothing}
    ${inputs.length && pick ? this.menuChip('inputs', mdiAudioInputRca, t('Inputs')) : nothing}
    ${this.can(MP.GROUPING) && (this.players.length || grp.length > 1)
      ? this.menuChip('group', mdiSpeakerMultiple, t('Group'), grp.length > 1 ? String(grp.length) : undefined)
      : nothing}
    ${this.menuChip('queue', mdiPlaylistMusic, t('Queue'), qn ? String(qn) : undefined)}
    ${this.menuChip('details', mdiInformationOutline, t('Details'))}`;
  }

  private renderMenu(): TemplateResult | typeof nothing {
    switch (this.menu) {
      case 'favorites':
        return this.renderFavorites();
      case 'inputs':
        return this.renderInputs();
      case 'group':
        return this.renderGroup();
      case 'queue':
        return this.renderQueue();
      case 'details':
        return this.renderDetails();
      default:
        return nothing;
    }
  }

  private renderFavorites(): TemplateResult {
    const src = this.p?.attributes.source;
    return html`<div class="menu">
      <div class="chips">
        ${this.sources().favorites.map(
          (f) => html`<button class="chip ${src === f ? 'on' : ''}" @click=${() => this.media('select_source', { source: f })}>
            ${icon(mdiStarOutline)}${f}
          </button>`,
        )}
      </div>
      <div class="hint">
        ${t('Your HEOS favorites: add them in the HEOS app.')}
        ${this.players.length || this.group().length > 1 ? t('A favorite plays on the whole group.') : nothing}
      </div>
    </div>`;
  }

  /** Every HEOS player's inputs: one of another player's plays here too. */
  private renderInputs(): TemplateResult {
    const src = this.p?.attributes.source;
    const mine = this.cardTitle();
    return html`<div class="menu">
      <div class="chips">
        ${this.sources().inputs.map((s) => {
          const on = s.slice(0, s.lastIndexOf(' - '));
          return html`<button class="chip ${src === s ? 'on' : ''}" title=${s} @click=${() => this.media('select_source', { source: s })}>
            ${icon(mdiAudioInputRca)}${inputName(s)}${on && on !== mine ? html`<span class="state">${on}</span>` : nothing}
          </button>`;
        })}
      </div>
    </div>`;
  }

  private renderGroup(): TemplateResult {
    const me = this.eid('player')!;
    const grp = this.group();
    const lead = grp[0];
    const all = [me, ...this.players];
    return html`<div class="menu">
      <div class="chips">
        ${all.map((id) => {
          const inGroup = grp.includes(id);
          const st = this.h?.states[id];
          const off = !st || !isAvailable(st);
          return html`<button class="chip ${inGroup ? 'on' : ''}" ?disabled=${id === me || off}
            aria-pressed=${inGroup ? 'true' : 'false'} @click=${() => this.toggleGroup(id)}>
            ${icon(mdiSpeaker)}${this.nameOf(id)}${id === lead && grp.length > 1 ? html`<span class="state">${t('leads')}</span>` : nothing}
          </button>`;
        })}
      </div>
      <div class="hint">
        ${grp.length > 1
          ? t('Playing together: {rooms}. Tap a room to add it or let it go.', { rooms: grp.map((g) => this.nameOf(g)).join(', ') })
          : t('Tap a room to play the same music there too.')}
      </div>
      ${grp.length > 1
        ? html`<div class="chips">
            <button class="chip" @click=${() => this.media('unjoin')}>${icon(mdiLinkVariantOff)}${t('Leave the group')}</button>
          </div>`
        : nothing}
    </div>`;
  }

  private renderQueue(): TemplateResult {
    const a = this.p?.attributes ?? {};
    const q = this.queue;
    const cur = a.media_type === 'song' && typeof a.media_queue_id === 'number' ? a.media_queue_id : undefined;
    const items = q?.items ?? [];
    return html`<div class="menu">
      ${!items.length
        ? html`<div class="hint">${q?.loading ? t('Loading the queue…') : q?.failed ? t('Couldn’t read the queue.') : t('The queue is empty.')}</div>`
        : html`<div class="queue" role="list">
            ${items.slice(0, 200).map((item, i) => {
              const by = [item.artist, item.album].filter(Boolean).join(' · ');
              const here = item.queue_id === cur;
              return html`<div class="qi ${here ? 'cur' : ''}" role="listitem">
                <span class="n">${here ? icon(this.playing() ? mdiPlay : mdiPause) : i + 1}</span>
                <button class="t" title=${t('Play this')} @click=${() => this.playFromQueue(item)}>
                  <b>${item.song || t('Untitled')}</b>${by ? html`<span>${by}</span>` : nothing}
                </button>
                <button class="x" title=${t('Remove from the queue')} aria-label=${item.song ? t('Remove {title}', { title: item.song }) : t('Remove')}
                  @click=${() => this.removeFromQueue(item)}>
                  ${icon(mdiClose)}
                </button>
              </div>`;
            })}
          </div>`}
      <div class="chips">
        <button class="chip" @click=${() => this.loadQueue(true)}>${icon(mdiRefresh)}${t('Refresh')}</button>
        ${items.length && this.can(MP.CLEAR_PLAYLIST)
          ? html`<button class="chip ${this.armed === 'clear' ? 'confirm' : ''}"
              @click=${() => this.confirm('clear') && this.media('clear_playlist').then(() => this.loadQueue(true))}>
              ${icon(mdiDeleteSweep)}${this.armed === 'clear' ? t('Tap again to clear') : t('Clear the queue')}
            </button>`
          : nothing}
      </div>
    </div>`;
  }

  private renderDetails(): TemplateResult {
    const h = this.h;
    const dev = h && this.deviceId ? h.devices?.[this.deviceId] : undefined;
    const facts: Fact[] = [];
    if (dev?.model) facts.push({ k: t('Model'), v: [dev.manufacturer, dev.model].filter(Boolean).join(' ') });
    if (dev?.sw_version) facts.push({ k: t('Software'), v: dev.sw_version });
    const a = this.p?.attributes ?? {};
    if (a.source) facts.push({ k: t('Source'), v: inputName(String(a.source)) });
    const serial = dev?.serial_number;
    const pid = dev?.identifiers?.find((i) => i[0] === 'heos')?.[1];
    return html`<div class="menu">
      ${factsRow(facts, undefined, '')}
      ${serial || pid
        ? factsRow(
            [...(serial ? [{ k: t('Serial number'), v: serial }] : []), ...(pid ? [{ k: t('HEOS player ID'), v: pid }] : [])],
            undefined,
            '',
            true,
          )
        : nothing}
    </div>`;
  }
}
