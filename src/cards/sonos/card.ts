import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import type { HassEntity, HomeAssistant } from '../../ha-types';
import { isAvailable } from '../../ha-types';
import { ApplianceCard, ICON_WARN, type AlertItem, type BaseConfig } from '../../shared/base-card';
import { findDevices, type RoleSpecs } from '../../shared/discovery';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { factStyles, factsRow, type Fact } from '../../shared/printer';
import { icon } from '../../shared/controls';
import { stubFor } from '../../shared/stub';
import { MP, clock, livePosition, supports } from '../../shared/media';
import { locale, t, tn, tx } from '../../i18n';
import {
  mdiAlarm,
  mdiBullhornVariant,
  mdiCancel,
  mdiClose,
  mdiCog,
  mdiDeleteSweep,
  mdiGestureTap,
  mdiInformationOutline,
  mdiLedOn,
  mdiLinkVariantOff,
  mdiMicrophoneOff,
  mdiOpenInNew,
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
  mdiSleep,
  mdiSpeaker,
  mdiSpeakerMultiple,
  mdiStarOutline,
  mdiSwapHorizontal,
  mdiTuneVertical,
  mdiVolumeHigh,
  mdiVolumeLow,
  mdiVolumeMedium,
  mdiVolumeOff,
} from '../../shared/icons';
import { sonosFixture } from './fixture';
import { VB, renderSpeaker, speakerStageStyles, type Finish, type SpeakerKind, type SpeakerView, type StatusLight } from './render';
import { SpeakerStage } from './stage';
import { glAvailable, onRestore } from './gl';

type Role =
  | 'player'
  | 'bass'
  | 'treble'
  | 'balance'
  | 'loudness'
  | 'crossfade'
  | 'status_light'
  | 'touch_controls'
  | 'microphone'
  | 'cancel_announcement';

export interface SonosConfig extends BaseConfig {
  /** The speaker's colour: white (the default) or black. */
  finish?: Finish;
}

type Menu = 'favorites' | 'group' | 'queue' | 'sound' | 'sleep' | 'alarms' | 'settings' | 'details';

interface QueueItem {
  media_title?: string | null;
  media_artist?: string | null;
  media_album_name?: string | null;
  media_content_id?: string | null;
}

const PLATFORMS = ['sonos'];

type DeviceInfo = Parameters<Parameters<typeof findDevices>[2]>[0];
const isOne = (d: DeviceInfo) => d.manufacturer.includes('sonos') && /^(sonos )?one( sl)?$/.test(d.model);
const isEra300 = (d: DeviceInfo) => d.manufacturer.includes('sonos') && /^(sonos )?era 300$/.test(d.model);

/** Sleep timer lengths offered (minutes). */
const SLEEP_MINUTES = [15, 30, 45, 60, 90, 120];

/** An alarm's days, from Sonos's recurrence ("WEEKDAYS", "ON_135"), in the user's language. */
export function recurrenceText(r: string | undefined): string {
  if (!r) return '';
  const fixed: Record<string, string> = { DAILY: t('Every day'), WEEKDAYS: t('Weekdays'), WEEKENDS: t('Weekends'), ONCE: t('Once') };
  if (fixed[r]) return fixed[r];
  const m = /^ON_(\d+)$/.exec(r);
  if (!m) return r.charAt(0) + r.slice(1).toLowerCase();
  // the days' short names ("Sun", "Mon"…) in the user's language: 1 January 2023 was a Sunday
  const weekday = new Intl.DateTimeFormat(locale(), { weekday: 'short', timeZone: 'UTC' });
  const name = (d: number) => weekday.format(new Date(Date.UTC(2023, 0, 1 + d)));
  // Sonos counts Sunday as 0 (or 7); list them Monday first.
  const days = [...new Set([...m[1]].map((d) => Number(d) % 7))].sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7));
  return days.map(name).join(', ');
}

/**
 * A Sonos speaker, from Home Assistant's Sonos integration: its media player
 * and everything the integration gives the speaker (sound settings, its
 * lights and touch controls, the microphone, its alarms), drawn as the
 * speaker itself. Subclasses say which speaker.
 */
export abstract class SonosSpeakerCard extends ApplianceCard<Role, SonosConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    factStyles,
    css`${unsafeCSS(speakerStageStyles)}`,
    css`
      :host {
        --aa-accent: #d4a24c;
      }
      /* now playing, over the stage: the cover, the title, the artist */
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
      /* the track's position */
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
      a.chip {
        text-decoration: none;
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
      /* an alarm: its time and days, on or off, then its time and volume to change */
      .alarm {
        display: grid;
        gap: 8px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--aa-hairline);
      }
      .alarm:last-of-type {
        border-bottom: none;
        padding-bottom: 0;
      }
      .alarm .top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .alarm .when {
        display: grid;
        border: none;
        background: none;
        padding: 0;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .alarm .when b {
        font-size: 1.35rem;
        font-weight: 400;
        font-variant-numeric: tabular-nums;
      }
      .alarm .when span {
        font-size: 0.76rem;
        color: var(--aa-fg2);
      }
      .alarm .set {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 10px;
        align-items: center;
      }
      .alarm input[type='time'] {
        height: 36px;
        box-sizing: border-box;
        padding: 0 10px;
        border-radius: 12px;
        border: 1px solid var(--aa-hairline);
        background: var(--aa-surface);
        color: var(--aa-fg);
        font: inherit;
        font-size: 0.84rem;
        font-variant-numeric: tabular-nums;
      }
      .alarm.off .when b {
        color: var(--aa-fg2);
      }
    `,
  ];

  /** Which speaker this card draws. */
  protected abstract readonly speaker: SpeakerKind;

  protected readonly primaryRole = 'player' as const;
  protected readonly viewBox = VB;
  protected readonly roleSpecs: RoleSpecs<Role> = {
    player: {
      domains: ['media_player'],
      deviceClasses: ['speaker'],
      anyOfDomain: true,
      filter: (c) => !this.deviceId || c.reg?.device_id === this.deviceId,
    },
    bass: { domains: ['number'], keys: ['bass'], patterns: [/_bass$/] },
    treble: { domains: ['number'], keys: ['treble'], patterns: [/_treble$/] },
    balance: { domains: ['number'], keys: ['balance'], patterns: [/_balance$/] },
    loudness: { domains: ['switch'], keys: ['loudness'], patterns: [/_loudness$/] },
    crossfade: { domains: ['switch'], keys: ['cross_fade'], patterns: [/_crossfade$/, /_cross_fade$/] },
    status_light: { domains: ['switch'], keys: ['status_light'], patterns: [/_status_light$/] },
    touch_controls: { domains: ['switch'], keys: ['buttons_enabled'], patterns: [/_touch_controls$/, /_buttons_enabled$/] },
    microphone: { domains: ['binary_sensor'], keys: ['microphone'], patterns: [/_microphone$/] },
    cancel_announcement: { domains: ['button'], keys: ['cancel_announcement'], patterns: [/_cancel_announcement$/] },
  };

  /** The alarms that play on this speaker (their switches). */
  private alarms: string[] = [];
  /** The household's Sonos favorites sensor (it has no device). */
  private favoritesSensor?: string;
  /** Every Sonos speaker's media player but this one's: what it can group with. */
  private speakers: string[] = [];

  private menu?: Menu;
  private queue?: { key: string; items?: QueueItem[]; loading: boolean; failed?: boolean };
  /** Where the seek bar is being dragged to (s). */
  private seekDrag?: number;
  /** When the sleep timer set from this card runs out (Home Assistant can't read it back). */
  private sleepUntil?: number;
  /** An action waiting for its second tap ("clear queue"). */
  private armed?: string;
  private armTimer?: ReturnType<typeof setTimeout>;
  private ticker?: ReturnType<typeof setInterval>;
  private stage?: SpeakerStage;
  private unRestore?: () => void;
  private ro?: ResizeObserver;

  getCardSize(): number {
    return 8;
  }

  protected demoFixture() {
    return sonosFixture({ main: this.speaker === 'era300' ? 'era300' : 'one', simulate: true });
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    return findDevices(h, PLATFORMS, this.speaker === 'era300' ? isEra300 : isOne)[0];
  }

  protected afterResolve(h: HomeAssistant): void {
    const dev = this.deviceId;
    const regs = Object.values(h.entities ?? {});
    this.alarms = dev
      ? regs
          .filter((r) => r.device_id === dev && r.entity_id.startsWith('switch.') && h.states[r.entity_id]?.attributes.alarm_id !== undefined)
          .map((r) => r.entity_id)
      : [];
    this.favoritesSensor =
      regs.find((r) => r.platform === 'sonos' && r.translation_key === 'favorites' && r.entity_id.startsWith('sensor.'))?.entity_id ??
      (h.states['sensor.sonos_favorites'] ? 'sensor.sonos_favorites' : undefined);
    const me = this.roles.player;
    this.speakers = regs
      .filter((r) => r.platform === 'sonos' && r.entity_id.startsWith('media_player.') && r.entity_id !== me && h.states[r.entity_id])
      .map((r) => r.entity_id)
      .sort((a, b) => this.nameOf(a).localeCompare(this.nameOf(b)));
  }

  protected extraWatched(): string[] {
    return [...this.alarms, ...this.speakers, ...(this.favoritesSensor ? [this.favoritesSensor] : [])];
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
    return this._config?.finish === 'black' ? 'black' : 'white';
  }

  private nameOf(id: string | undefined): string {
    if (!id) return '';
    const h = this.h;
    const reg = h?.entities?.[id];
    const dev = reg?.device_id ? h?.devices?.[reg.device_id] : undefined;
    return (dev?.name_by_user || dev?.name || (h?.states[id]?.attributes.friendly_name as string) || id.split('.')[1]) ?? id;
  }

  /** The speakers playing together, the one leading first (only this one when it plays alone). */
  private group(): string[] {
    const me = this.eid('player');
    const g = this.attr<string[]>('player', 'group_members');
    if (Array.isArray(g) && g.length) return g;
    return me ? [me] : [];
  }

  private coordinator(): string | undefined {
    return this.group()[0] ?? this.eid('player');
  }

  private volume(): number | undefined {
    const v = this.attr<number>('player', 'volume_level');
    return typeof v === 'number' ? this.pending('volume', Math.round(v * 100)) : undefined;
  }

  private muted(): boolean {
    return this.pending('mute', !!this.attr<boolean>('player', 'is_volume_muted'));
  }

  private position(): number | undefined {
    const e = this.p;
    if (!e) return undefined;
    return this.pending('seek', livePosition(e.attributes, e.state === 'playing'));
  }

  private duration(): number | undefined {
    const d = this.attr<number>('player', 'media_duration');
    return typeof d === 'number' && d > 0 ? d : undefined;
  }

  /** Something loaded to play: a track, or a station. */
  private hasMedia(): boolean {
    const a = this.p?.attributes;
    return !!a && !!(a.media_title || a.media_channel);
  }

  private alarmEntities(): HassEntity[] {
    const h = this.h;
    if (!h) return [];
    return this.alarms
      .map((id) => h.states[id])
      .filter((e): e is HassEntity => !!e)
      .sort((a, b) => String(a.attributes.time).localeCompare(String(b.attributes.time)));
  }

  /**
   * The status light, as Sonos describes it: solid white while the speaker's
   * on and working, playing or not; solid green while it's muted, which shows
   * even with the light turned off in its settings (Home Assistant's Status
   * light switch); otherwise nothing once it's turned off. Home Assistant
   * can't see the speaker while it's offline, so it's drawn off then.
   */
  private statusLight(): StatusLight {
    if (!this.online()) return 'off';
    if (this.muted()) return 'muted';
    if (this.has('status_light') && this.st('status_light') === 'off') return 'off';
    return 'on';
  }

  /**
   * The microphone's light: white while the microphone's on (Sonos wires it
   * to the microphones, so the status light's setting can't turn it off). The
   * One SL has no microphone, and nothing to draw.
   */
  private micLight(): SpeakerView['mic'] {
    const mic = this.ent('microphone');
    const dev = this.h && this.deviceId ? this.h.devices?.[this.deviceId] : undefined;
    if (!mic && / sl$/i.test(dev?.model ?? '')) return 'none';
    return mic && this.online() && mic.state === 'on' ? 'on' : 'off';
  }

  private view(): SpeakerView {
    const vol = this.volume() ?? 0;
    return {
      kind: this.speaker,
      finish: this.finish(),
      dark: this.dark,
      light: this.statusLight(),
      mic: this.micLight(),
      sound: this.online() && this.playing() && !this.muted() ? Math.max(0.25, Math.min(1, vol / 60)) : 0,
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
    this.setPending('power', !on);
    void this.call('media_player', on ? 'media_pause' : 'media_play', { entity_id: id });
  }

  protected statusText(): string {
    const e = this.p;
    if (!e) return t('Not found');
    if (!isAvailable(e)) return t('Offline');
    const playing = this.playing();
    const word = playing ? t('Playing') : e.state === 'paused' ? t('Paused') : e.state === 'idle' ? t('Idle') : (this.h?.formatEntityState?.(e) ?? e.state);
    const others = this.group().filter((g) => g !== e.entity_id);
    const extra = others.length
      ? others.length === 1
        ? t('with {room}', { room: this.nameOf(others[0]) })
        : tn('with {n} room', 'with {n} rooms', others.length)
      : playing || e.state === 'paused'
        ? (e.attributes.source as string | undefined)
        : undefined;
    return [word, extra, this.muted() ? t('Muted') : undefined].filter(Boolean).join(' · ');
  }

  protected alerts(): AlertItem[] {
    const e = this.p;
    if (!e) return [];
    if (!isAvailable(e)) return [{ icon: ICON_WARN, text: t('Home Assistant can’t reach the speaker. Is it plugged in and on the network?') }];
    const out: AlertItem[] = [];
    if (this.muted()) out.push({ icon: mdiVolumeOff, text: t('Muted'), tone: 'info' });
    return out;
  }

  // ---- stage ---------------------------------------------------------------------------------------

  protected renderStage() {
    return renderSpeaker(this.view(), this.uid, glAvailable());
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
    // A station shows its name as the channel and what's on as the title.
    const title = (a.media_title as string | undefined) ?? (a.media_channel as string);
    const line1 = (a.media_artist as string | undefined) ?? (a.media_title ? (a.media_channel as string | undefined) : undefined);
    const line2 = (a.media_album_name as string | undefined) ?? (a.media_artist ? (a.media_channel as string | undefined) : undefined) ?? (a.source as string | undefined);
    return html`<div class="hero left np">
      ${pic ? html`<img class="art" src=${pic} alt="" loading="lazy" />` : nothing}
      <div class="ttl" title=${title}>${title}</div>
      ${line1 ? html`<div class="cap2" title=${line1}>${line1}</div>` : nothing}
      ${line2 ? html`<div class="cap" title=${line2}>${line2}</div>` : nothing}
    </div>`;
  }

  private paint(): void {
    this.stage?.paint({ kind: this.speaker, finish: this.finish(), dark: this.dark });
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    if (!this.stage) {
      this.stage = new SpeakerStage(this.renderRoot);
      this.unRestore = onRestore(() => {
        this.stage?.reset();
        this.paint();
      });
      const cv = this.renderRoot.querySelector('canvas.sn-obj');
      if (cv && typeof ResizeObserver !== 'undefined') {
        this.ro = new ResizeObserver(() => this.paint());
        this.ro.observe(cv);
      }
    }
    this.paint();
    // The track's time moves on by itself: redraw it each second while it plays.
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

  private seek(to: number): void {
    this.seekDrag = undefined;
    this.setPending('seek', to, 4000);
    void this.media('media_seek', { seek_position: to });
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

  private toggleSwitch(role: Role | string): void {
    const id = (this.roles as Record<string, string | undefined>)[role] ?? role;
    const e = this.h?.states[id];
    if (!e || !isAvailable(e)) return;
    const on = this.pending(`sw:${id}`, e.state === 'on');
    this.setPending(`sw:${id}`, !on);
    void this.call('switch', on ? 'turn_off' : 'turn_on', { entity_id: id });
  }

  private setNumber(role: Role, v: number): void {
    const id = this.eid(role);
    if (!id) return;
    this.setPending(`num:${role}`, v);
    void this.call('number', 'set_value', { entity_id: id, value: v });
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

  /** Fetch the queue (sonos.get_queue) when it's shown and whenever it may have changed. */
  private loadQueue(force = false): void {
    const id = this.eid('player');
    const a = this.p?.attributes;
    if (!id || !a || !this.online()) return;
    const key = `${this.coordinator()}|${a.queue_size ?? ''}|${a.media_content_id ?? ''}`;
    if (!force && this.queue && (this.queue.key === key || this.queue.loading)) return;
    this.queue = { key, items: this.queue?.items, loading: true };
    void this.call('sonos', 'get_queue', { entity_id: id }, { response: true }).then((r) => {
      const res = r.response as Record<string, QueueItem[]> | undefined;
      const items = res?.[id] ?? (res ? Object.values(res)[0] : undefined);
      this.queue = { key, items: Array.isArray(items) ? items : this.queue?.items, loading: false, failed: !r.ok };
      this.requestUpdate();
    });
  }

  private playFromQueue(i: number): void {
    // Only the speaker leading a group plays from its queue.
    void this.call('sonos', 'play_queue', { entity_id: this.coordinator(), queue_position: i });
  }

  private removeFromQueue(i: number): void {
    void this.call('sonos', 'remove_from_queue', { entity_id: this.eid('player'), queue_position: i }).then(() => this.loadQueue(true));
  }

  private setSleep(minutes: number | undefined): void {
    const id = this.eid('player');
    if (!id) return;
    if (minutes === undefined) {
      this.sleepUntil = undefined;
      void this.call('sonos', 'clear_sleep_timer', { entity_id: id });
    } else {
      this.sleepUntil = Date.now() + minutes * 60_000;
      void this.call('sonos', 'set_sleep_timer', { entity_id: id, sleep_time: minutes * 60 });
    }
    this.requestUpdate();
  }

  private updateAlarm(e: HassEntity, data: Record<string, unknown>): void {
    const alarmId = Number(e.attributes.alarm_id);
    if (!Number.isFinite(alarmId)) return;
    void this.call('sonos', 'update_alarm', { entity_id: this.eid('player'), alarm_id: alarmId, ...data });
  }

  private toggleGroup(other: string): void {
    const inGroup = this.group().includes(other);
    if (inGroup) void this.media('unjoin', {}, other);
    else void this.media('join', { group_members: [other] }, this.coordinator());
  }

  // ---- controls ------------------------------------------------------------------------------------

  protected renderControls() {
    if (!this.online()) {
      return html`<div class="chips">${this.menuChip('details', mdiInformationOutline, t('Details'))}</div>
        ${this.menu === 'details' ? this.renderDetails() : nothing}`;
    }
    return html`${this.renderSeek()}${this.renderTransport()}${this.renderVolume()}
      <div class="chips">${this.renderChips()}</div>
      ${this.renderMenu()}`;
  }

  private renderSeek(): TemplateResult | typeof nothing {
    const dur = this.duration();
    if (dur === undefined || !this.hasMedia()) return nothing;
    const pos = Math.min(dur, this.seekDrag ?? this.position() ?? 0);
    return html`<div class="row seek">
      <aa-slider
        label=${t('Position')}
        novalue
        .min=${0}
        .max=${Math.round(dur)}
        .step=${1}
        .value=${Math.round(pos)}
        ?disabled=${!this.can(MP.SEEK)}
        @value-changing=${(e: CustomEvent) => {
          this.seekDrag = e.detail.value;
          this.requestUpdate();
        }}
        @value-changed=${(e: CustomEvent) => this.seek(e.detail.value)}
      ></aa-slider>
      <div class="times"><span>${clock(pos)}</span><span>${clock(dur)}</span></div>
    </div>`;
  }

  private renderTransport(): TemplateResult {
    const playing = this.playing();
    const shuffle = this.pending('shuffle', !!this.attr<boolean>('player', 'shuffle'));
    const rep = this.repeat();
    const station = !this.duration() && !!this.attr('player', 'media_channel');
    return html`<div class="transport">
      ${this.can(MP.SHUFFLE_SET)
        ? html`<button class="round flat ${shuffle ? 'on' : ''}" title=${shuffle ? t('Shuffle on') : t('Shuffle off')} aria-label=${t('Shuffle')}
            aria-pressed=${shuffle ? 'true' : 'false'} ?disabled=${station} @click=${() => this.toggleShuffle()}>
            ${icon(shuffle ? mdiShuffleVariant : mdiShuffleDisabled)}
          </button>`
        : nothing}
      <button class="round" title=${t('Previous')} aria-label=${t('Previous')} ?disabled=${!this.can(MP.PREVIOUS_TRACK) || !this.hasMedia() || station}
        @click=${() => this.media('media_previous_track')}>${icon(mdiSkipPrevious)}</button>
      <button class="round big" title=${playing ? t('Pause') : t('Play')} aria-label=${playing ? t('Pause') : t('Play')}
        ?disabled=${!this.can(playing ? MP.PAUSE : MP.PLAY)} @click=${() => this.togglePower()}>
        ${icon(playing ? mdiPause : mdiPlay)}
      </button>
      <button class="round" title=${t('Next')} aria-label=${t('Next')} ?disabled=${!this.can(MP.NEXT_TRACK) || !this.hasMedia() || station}
        @click=${() => this.media('media_next_track')}>${icon(mdiSkipNext)}</button>
      ${this.can(MP.REPEAT_SET)
        ? html`<button class="round flat ${rep !== 'off' ? 'on' : ''}" title=${rep === 'one' ? t('Repeat one') : rep === 'all' ? t('Repeat all') : t('Repeat off')}
            aria-label=${t('Repeat')} ?disabled=${station} @click=${() => this.cycleRepeat()}>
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
    const a = this.p?.attributes ?? {};
    const favs = (a.source_list as string[] | undefined) ?? [];
    const grp = this.group();
    const alarms = this.alarmEntities();
    const alarmsOn = alarms.filter((x) => x.state === 'on').length;
    const sleeping = this.sleepUntil && this.sleepUntil > Date.now();
    const qn = Number(a.queue_size) || 0;
    const sound = (['bass', 'treble', 'balance', 'loudness'] as Role[]).some((r) => this.has(r));
    const settings = (['crossfade', 'status_light', 'touch_controls', 'cancel_announcement'] as Role[]).some((r) => this.has(r));
    return html`${favs.length && this.can(MP.SELECT_SOURCE) ? this.menuChip('favorites', mdiStarOutline, t('Favorites')) : nothing}
    ${this.can(MP.GROUPING) && (this.speakers.length || grp.length > 1)
      ? this.menuChip('group', mdiSpeakerMultiple, t('Group'), grp.length > 1 ? String(grp.length) : undefined)
      : nothing}
    ${this.menuChip('queue', mdiPlaylistMusic, t('Queue'), qn ? String(qn) : undefined)}
    ${sound ? this.menuChip('sound', mdiTuneVertical, t('Sound')) : nothing}
    ${this.menuChip('sleep', mdiSleep, tx('action', 'Sleep'), sleeping ? this.clockAt(this.sleepUntil!) : undefined)}
    ${alarms.length ? this.menuChip('alarms', mdiAlarm, t('Alarms'), alarmsOn ? tn('{n} on', '{n} on', alarmsOn) : t('off')) : nothing}
    ${settings ? this.menuChip('settings', mdiCog, t('Settings')) : nothing}
    ${this.menuChip('details', mdiInformationOutline, t('Details'))}`;
  }

  private renderMenu(): TemplateResult | typeof nothing {
    switch (this.menu) {
      case 'favorites':
        return this.renderFavorites();
      case 'group':
        return this.renderGroup();
      case 'queue':
        return this.renderQueue();
      case 'sound':
        return this.renderSound();
      case 'sleep':
        return this.renderSleep();
      case 'alarms':
        return this.renderAlarms();
      case 'settings':
        return this.renderSettings();
      case 'details':
        return this.renderDetails();
      default:
        return nothing;
    }
  }

  private renderFavorites(): TemplateResult {
    const a = this.p?.attributes ?? {};
    const favs = (a.source_list as string[] | undefined) ?? [];
    const now = [a.media_channel, a.media_playlist, a.source].filter(Boolean);
    const sensor = this.favoritesSensor ? this.h?.states[this.favoritesSensor] : undefined;
    const count = sensor && isAvailable(sensor) ? Number(sensor.state) : undefined;
    return html`<div class="menu">
      <div class="chips">
        ${favs.map(
          (f) => html`<button class="chip ${now.includes(f) ? 'on' : ''}" @click=${() => this.media('select_source', { source: f })}>
            ${icon(mdiStarOutline)}${f}
          </button>`,
        )}
      </div>
      <div class="hint">
        ${count !== undefined && Number.isFinite(count)
          ? t('Your Sonos favorites ({n}): add them in the Sonos app.', { n: count })
          : t('Your Sonos favorites: add them in the Sonos app.')}
        ${this.speakers.length || this.group().length > 1 ? t('A favorite plays on the whole group.') : nothing}
      </div>
    </div>`;
  }

  private renderGroup(): TemplateResult {
    const me = this.eid('player')!;
    const grp = this.group();
    const lead = grp[0];
    const all = [me, ...this.speakers];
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
    const cur = typeof a.queue_position === 'number' && a.media_title ? a.queue_position : undefined;
    const items = q?.items ?? [];
    return html`<div class="menu">
      ${!items.length
        ? html`<div class="hint">${q?.loading ? t('Loading the queue…') : q?.failed ? t('Couldn’t read the queue.') : t('The queue is empty.')}</div>`
        : html`<div class="queue" role="list">
            ${items.slice(0, 200).map((item, i) => {
              const by = [item.media_artist, item.media_album_name].filter(Boolean).join(' · ');
              return html`<div class="qi ${i === cur ? 'cur' : ''}" role="listitem">
                <span class="n">${i === cur ? icon(this.playing() ? mdiPlay : mdiPause) : i + 1}</span>
                <button class="t" title=${t('Play this')} @click=${() => this.playFromQueue(i)}>
                  <b>${item.media_title || t('Untitled')}</b>${by ? html`<span>${by}</span>` : nothing}
                </button>
                <button class="x" title=${t('Remove from the queue')} aria-label=${item.media_title ? t('Remove {title}', { title: item.media_title }) : t('Remove')}
                  @click=${() => this.removeFromQueue(i)}>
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

  private renderSound(): TemplateResult {
    const level = (role: Role, label: string, unit = '') => {
      const e = this.ent(role);
      if (!e) return nothing;
      const ok = isAvailable(e);
      const min = Number(e.attributes.min ?? -10);
      const max = Number(e.attributes.max ?? 10);
      const step = Number(e.attributes.step ?? 1) || 1;
      const v = this.pending(`num:${role}`, Number(e.state));
      const shown = !ok || !Number.isFinite(v) ? '—' : role === 'balance' ? balanceText(v) : `${v > 0 ? '+' : ''}${v}${unit}`;
      return html`<div class="row">
        <div class="row-head"><span>${label}</span><span class="val">${shown}</span></div>
        <aa-slider label=${label} novalue .min=${min} .max=${max} .step=${step} .value=${Number.isFinite(v) ? v : 0}
          .marker=${(min + max) / 2} ?disabled=${!ok}
          @value-changed=${(ev: CustomEvent) => this.setNumber(role, ev.detail.value)}></aa-slider>
      </div>`;
    };
    const loud = this.ent('loudness');
    return html`<div class="menu">
      ${level('bass', t('Bass'))} ${level('treble', t('Treble'))} ${level('balance', t('Balance'))}
      ${loud ? html`<div class="chips">${this.switchChip('loudness', mdiBullhornVariant, t('Loudness'))}</div>` : nothing}
    </div>`;
  }

  private switchChip(role: Role, glyph: string, label: string): TemplateResult | typeof nothing {
    const e = this.ent(role);
    if (!e) return nothing;
    const ok = isAvailable(e);
    const on = this.pending(`sw:${e.entity_id}`, e.state === 'on');
    return html`<button class="chip ${on && ok ? 'on' : ''}" ?disabled=${!ok} aria-pressed=${on ? 'true' : 'false'} @click=${() => this.toggleSwitch(role)}>
      ${icon(glyph)}${label}<span class="state">${ok ? (on ? t('on') : t('off')) : t('unavailable')}</span>
    </button>`;
  }

  private clockAt(t: number): string {
    const d = new Date(t);
    try {
      return d.toLocaleTimeString(this.h?.locale?.language, { hour: 'numeric', minute: '2-digit' });
    } catch {
      return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
    }
  }

  private renderSleep(): TemplateResult {
    const left = this.sleepUntil ? this.sleepUntil - Date.now() : 0;
    return html`<div class="menu">
      <div class="chips">
        ${SLEEP_MINUTES.map(
          (m) => html`<button class="chip" @click=${() => this.setSleep(m)}>${m < 60 ? t('{m} min', { m }) : t('{h} h', { h: m / 60 })}</button>`,
        )}
        <button class="chip" @click=${() => this.setSleep(undefined)}>${icon(mdiCancel)}${t('Off')}</button>
      </div>
      <div class="hint ${left > 0 ? 'ok' : ''}">
        ${left > 0
          ? this.group().length > 1
            ? t('Stops playing at {time}, with the whole group.', { time: this.clockAt(this.sleepUntil!) })
            : t('Stops playing at {time}.', { time: this.clockAt(this.sleepUntil!) })
          : t('Stop playing after a while. Home Assistant can’t read a sleep timer back, so only one set here shows.')}
      </div>
    </div>`;
  }

  private renderAlarms(): TemplateResult {
    const alarms = this.alarmEntities();
    return html`<div class="menu">
      ${alarms.map((e) => {
        const a = e.attributes;
        const ok = isAvailable(e);
        const on = this.pending(`sw:${e.entity_id}`, e.state === 'on');
        const time = String(a.time ?? '').slice(0, 5);
        const vol = Math.round(Number(a.volume ?? 0) * 100);
        const days = recurrenceText(a.recurrence as string | undefined);
        const today = on && a.scheduled_today ? ` · ${t('today')}` : '';
        const linked = a.include_linked_zones ? ` · ${t('with its group')}` : '';
        return html`<div class="alarm ${on ? '' : 'off'}">
          <div class="top">
            <button class="when" title=${t('Open the alarm')} @click=${() => this.moreInfo(e.entity_id)}>
              <b>${time}</b><span>${days}${today}${linked}</span>
            </button>
            <button class="chip ${on && ok ? 'on' : ''}" ?disabled=${!ok} aria-pressed=${on ? 'true' : 'false'}
              @click=${() => this.toggleSwitch(e.entity_id)}>${icon(mdiAlarm)}${on ? t('On') : t('Off')}</button>
          </div>
          <div class="set">
            <input type="time" aria-label=${t('Alarm time')} .value=${time} ?disabled=${!ok}
              @change=${(ev: Event) => {
                const v = (ev.target as HTMLInputElement).value;
                if (/^\d\d:\d\d$/.test(v)) this.updateAlarm(e, { time: `${v}:00` });
              }} />
            <aa-slider label=${t('Alarm volume')} .min=${0} .max=${100} .step=${1} .value=${vol} ?disabled=${!ok}
              @value-changed=${(ev: CustomEvent) => this.updateAlarm(e, { volume: ev.detail.value / 100 })}></aa-slider>
          </div>
        </div>`;
      })}
      <div class="hint">${t('Alarms that play on {name}. Make new ones in the Sonos app.', { name: this.cardTitle() })}</div>
    </div>`;
  }

  private renderSettings(): TemplateResult {
    const missing = (['status_light', 'touch_controls', 'cancel_announcement'] as Role[]).filter((r) => !this.has(r));
    const labels: Record<string, string> = { status_light: t('Status light'), touch_controls: t('Touch controls'), cancel_announcement: t('Cancel announcement') };
    const cancel = this.ent('cancel_announcement');
    return html`<div class="menu">
      <div class="chips">
        ${this.switchChip('crossfade', mdiSwapHorizontal, t('Crossfade'))}
        ${this.switchChip('status_light', mdiLedOn, t('Status light'))}
        ${this.switchChip('touch_controls', mdiGestureTap, t('Touch controls'))}
        ${cancel
          ? html`<button class="chip" ?disabled=${!isAvailable(cancel)} @click=${() => this.call('button', 'press', { entity_id: cancel.entity_id })}>
              ${icon(mdiMicrophoneOff)}${t('Cancel announcement')}
            </button>`
          : nothing}
      </div>
      ${missing.length
        ? html`<div class="hint">
            ${tn(
              '{names}: Home Assistant leaves this off until you enable it in the speaker’s device page.',
              '{names}: Home Assistant leaves these off until you enable them in the speaker’s device page.',
              missing.length,
              { names: missing.map((r) => labels[r]).join(', ') },
            )}
          </div>`
        : nothing}
    </div>`;
  }

  private renderDetails(): TemplateResult {
    const h = this.h;
    const dev = h && this.deviceId ? h.devices?.[this.deviceId] : undefined;
    const facts: Fact[] = [];
    if (dev?.model) facts.push({ k: t('Model'), v: `Sonos ${dev.model}${dev.model_id ? ` (${dev.model_id})` : ''}` });
    if (dev?.sw_version) facts.push({ k: t('Software'), v: dev.sw_version });
    let ip: string | undefined;
    try {
      ip = dev?.configuration_url ? new URL(dev.configuration_url).hostname : undefined;
    } catch {
      ip = undefined;
    }
    if (ip) facts.push({ k: t('IP address'), v: ip });
    const mac = dev?.connections?.find((c) => c[0] === 'mac')?.[1];
    if (mac) facts.push({ k: t('MAC address'), v: mac.toUpperCase() });
    const mic = this.ent('microphone');
    if (mic) facts.push({ k: t('Microphone'), v: !isAvailable(mic) ? t('Unavailable') : mic.state === 'on' ? t('On') : t('Off'), id: mic.entity_id });
    const sensor = this.favoritesSensor ? h?.states[this.favoritesSensor] : undefined;
    if (sensor && isAvailable(sensor)) facts.push({ k: t('Sonos favorites'), v: `${sensor.state} ${sensor.attributes.unit_of_measurement ?? ''}`.trim(), id: sensor.entity_id });
    const a = this.p?.attributes ?? {};
    if (a.source) facts.push({ k: t('Source'), v: String(a.source) });
    const id = dev?.identifiers?.find((i) => i[0] === 'sonos')?.[1];
    const open = (eid: string) => this.moreInfo(eid);
    return html`<div class="menu">
      ${factsRow(facts, open, '')}
      ${id ? factsRow([{ k: t('Sonos ID'), v: id }], undefined, '', true) : nothing}
      ${dev?.configuration_url
        ? html`<div class="chips">
            <a class="chip" href=${dev.configuration_url} target="_blank" rel="noreferrer">${icon(mdiOpenInNew)}${t('The speaker’s own page')}</a>
          </div>`
        : nothing}
    </div>`;
  }
}

/** Balance as Sonos shows it: centred, or leaning left or right. */
function balanceText(v: number): string {
  if (!v) return t('Centre');
  return v < 0 ? t('{balance} left', { balance: Math.abs(v) }) : t('{balance} right', { balance: Math.abs(v) });
}

export class SonosOneCard extends SonosSpeakerCard {
  protected readonly speaker = 'one' as const;
  protected readonly defaultName = 'Sonos One';

  static getConfigElement() {
    return document.createElement('sonos-one-card-editor');
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    return stubFor(hass, PLATFORMS, isOne);
  }
}

export class SonosEra300Card extends SonosSpeakerCard {
  protected readonly speaker = 'era300' as const;
  protected readonly defaultName = 'Sonos Era 300';

  static getConfigElement() {
    return document.createElement('sonos-era-300-card-editor');
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    return stubFor(hass, PLATFORMS, isEra300);
  }
}
