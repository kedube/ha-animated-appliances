import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues } from 'lit';
import { ApplianceCard, ICON_INFO, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { deviceCandidates, type Candidate, type RoleSpecs } from '../../shared/discovery';
import type { DeviceRegistryEntry, HomeAssistant } from '../../ha-types';
import { cardStyles } from '../../shared/styles';
import { icon } from '../../shared/controls';
import { stubFor } from '../../shared/stub';
import {
  mdiApps,
  mdiArrowLeft,
  mdiChevronDown,
  mdiChevronLeft,
  mdiChevronRight,
  mdiChevronUp,
  mdiDotsHorizontal,
  mdiHome,
  mdiInformationOutline,
  mdiMenu,
  mdiPause,
  mdiPlay,
  mdiPlayPause,
  mdiRemote,
  mdiSkipNext,
  mdiSkipPrevious,
  mdiTelevisionClassic,
  mdiVideoInputHdmi,
  mdiVolumeHigh,
  mdiVolumeMinus,
  mdiVolumeOff,
  mdiVolumePlus,
} from '../../shared/icons';
import { VB, renderTv, tvStageStyles, type Scene, type TvSize, type TvView } from './render';
import { findApp, inputLabel } from './apps';
import { tvFixture } from './fixture';
import { msg, t, tx } from '../../i18n';

type Role = 'media' | 'remote' | 'picture_mode' | 'channel' | 'channel_name' | 'st_media' | 'power_sensor';

export interface TvConfig extends BaseConfig {
  /** S95BA or S95BD (the BD ships with the Slim Fit camera). */
  model?: 'S95BA' | 'S95BD';
  /** Screen size class in inches (55 or 65); read from the model number when not set. */
  size?: TvSize | '55' | '65';
  show_camera?: boolean;
  /** Extra quick-launch apps: [{ name, id }] (samsungtv / samsungtv_smart). */
  apps?: Array<{ name: string; id: string }>;
  /** MAC for Wake-on-LAN when the integration can't power the TV on. */
  mac?: string;
}

const PLATFORMS = ['samsungtv', 'samsungtv_smart', 'smartthings'];
const F = { PAUSE: 1, VOLUME_SET: 4, VOLUME_MUTE: 8, PREVIOUS: 16, NEXT: 32, TURN_ON: 128, VOLUME_STEP: 1024, SELECT_SOURCE: 2048, PLAY: 16384, SELECT_SOUND_MODE: 65536 };

/** Common US Tizen (2022) app IDs, offered as quick-launch chips on core `samsungtv`. */
const DEFAULT_APPS: Array<{ name: string; id: string }> = [
  { name: 'Netflix', id: '3201907018807' },
  { name: 'YouTube', id: '111299001912' },
  { name: 'Prime Video', id: '3201910019365' },
  { name: 'Disney+', id: '3201901017640' },
  { name: 'Max', id: '3202301029760' },
  { name: 'Hulu', id: '3201601007625' },
  { name: 'Apple TV', id: '3201807016597' },
  { name: 'Plex', id: '3201512006963' },
  { name: 'Spotify', id: '3201606009684' },
];

const ART: Scene = { kind: 'art', bg: ['#06121f', '#06121f'], accent: '#fff', glow: ['#2fd4ff', '#ff3d9e'] };

function normModel(d?: DeviceRegistryEntry): string {
  return String(d?.model_id || d?.model || '')
    .split(' (')[0]
    .trim()
    .toUpperCase();
}

export class SamsungS95bCard extends ApplianceCard<Role, TvConfig> {
  static styles = [
    cardStyles,
    css`${unsafeCSS(tvStageStyles)}`,
    css`
      :host {
        --aa-accent: #4c7dff;
      }
      .sources {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
        padding-bottom: 2px;
        mask-image: linear-gradient(90deg, #000 92%, transparent);
      }
      .sources::-webkit-scrollbar {
        display: none;
      }
      .app-dot {
        width: 10px;
        height: 10px;
        border-radius: 3px;
        flex: none;
      }
      .vol {
        display: grid;
        grid-template-columns: 44px 1fr;
        gap: 10px;
        align-items: center;
      }
      .vol.steps {
        grid-template-columns: 44px 44px 44px 1fr;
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
      .transport {
        display: flex;
        justify-content: center;
        gap: 14px;
      }
      .remote {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 14px;
        padding: 6px 0 2px;
      }
      .remote .side {
        display: grid;
        gap: 10px;
        justify-items: center;
      }
      .dpad {
        position: relative;
        width: 150px;
        height: 150px;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--aa-fg) 9%, transparent), var(--aa-surface));
        box-shadow: inset 0 0 0 1px var(--aa-hairline);
      }
      .dpad button {
        position: absolute;
        border: none;
        background: none;
        color: var(--aa-fg);
        cursor: pointer;
        display: grid;
        place-items: center;
        border-radius: 50%;
      }
      .dpad button:active {
        background: color-mix(in srgb, var(--aa-accent) 20%, transparent);
      }
      .dpad .u {
        top: 6px;
        left: 50px;
        width: 50px;
        height: 42px;
      }
      .dpad .d {
        bottom: 6px;
        left: 50px;
        width: 50px;
        height: 42px;
      }
      .dpad .l {
        left: 6px;
        top: 50px;
        width: 42px;
        height: 50px;
      }
      .dpad .r {
        right: 6px;
        top: 50px;
        width: 42px;
        height: 50px;
      }
      .dpad .ok {
        left: 47px;
        top: 47px;
        width: 56px;
        height: 56px;
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
        font-weight: 700;
        font-size: 0.8rem;
      }
      .dpad svg {
        width: 24px;
        height: 24px;
      }
      .rocker {
        display: grid;
        border-radius: 22px;
        background: var(--aa-surface-strong);
        overflow: hidden;
      }
      .rocker button {
        width: 44px;
        height: 40px;
        border: none;
        background: none;
        color: var(--aa-fg);
        cursor: pointer;
        display: grid;
        place-items: center;
      }
      .rocker span {
        text-align: center;
        font-size: 0.65rem;
        color: var(--aa-fg2);
        letter-spacing: 0.5px;
      }
      .rocker svg {
        width: 20px;
        height: 20px;
      }
      select.chip {
        appearance: none;
        -webkit-appearance: none;
        padding-right: 28px;
        background-image: linear-gradient(45deg, transparent 50%, var(--aa-fg2) 50%), linear-gradient(135deg, var(--aa-fg2) 50%, transparent 50%);
        background-position: calc(100% - 15px) 16px, calc(100% - 10px) 16px;
        background-size: 5px 5px;
        background-repeat: no-repeat;
        background-color: var(--aa-surface);
      }
    `,
  ];

  protected readonly primaryRole = 'media' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = msg('Samsung S95B');
  protected readonly roleSpecs: RoleSpecs<Role> = {
    media: {
      domains: ['media_player'],
      keys: ['media_player'],
      anyOfDomain: true,
      filter: (c) => !this.deviceId || c.reg?.device_id === this.deviceId,
    },
    remote: { domains: ['remote'], anyOfDomain: true, nearby: true },
    picture_mode: { domains: ['select'], keys: ['picture_mode'], patterns: [/picture_mode$/] },
    channel: { domains: ['sensor'], keys: ['tv_channel'] },
    channel_name: { domains: ['sensor'], keys: ['tv_channel_name'] },
    st_media: { domains: ['media_player'], platforms: ['smartthings'], anyOfDomain: true },
    power_sensor: { domains: ['sensor'], deviceClasses: ['power'], platforms: ['smartthings'] },
  };

  private showRemote = false;
  private lastSource?: string;
  private lastVol?: string;
  private lastOn?: boolean;

  static getConfigElement() {
    return document.createElement('samsung-s95b-card-editor');
  }

  static getStubConfig(hass: HomeAssistant) {
    return stubFor(hass, PLATFORMS, (d) => /s95b/.test(d.model) || /s95b/.test(d.modelId) || /s95b/.test(d.name));
  }

  getCardSize(): number {
    return 9;
  }

  /** Core samsungtv names devices "<name> (<model>)"; drop the model from the title. */
  protected cardTitle(): string {
    const title = super.cardTitle();
    return this._config?.name ? title : title.replace(/\s*\((?:[A-Z]{2}\d{2}[A-Z0-9]+)\)\s*$/, '') || title;
  }

  protected demoFixture() {
    return tvFixture();
  }

  /** Same TV through other Samsung integrations (separate devices since HA 2026.8). */
  protected extraCandidates(h: HomeAssistant): Candidate[] {
    if (!this.deviceId) return [];
    const me = h.devices?.[this.deviceId];
    const model = normModel(me);
    const macs = new Set(((me as any)?.connections ?? []).filter((c: string[]) => c[0] === 'mac').map((c: string[]) => c[1].toLowerCase()));
    const siblings = new Set<string>();
    for (const e of Object.values(h.entities ?? {})) {
      if (!e.device_id || e.device_id === this.deviceId || !e.platform || !PLATFORMS.includes(e.platform)) continue;
      const d = h.devices?.[e.device_id];
      const dmacs: string[] = ((d as any)?.connections ?? []).filter((c: string[]) => c[0] === 'mac').map((c: string[]) => c[1].toLowerCase());
      if ((model && normModel(d) === model) || dmacs.some((m) => macs.has(m))) siblings.add(e.device_id);
    }
    return [...siblings].flatMap((id) => deviceCandidates(h, id));
  }

  // ---- state ---------------------------------------------------------------------

  private media() {
    return this.ent('media');
  }

  private features(): number {
    return Number(this.media()?.attributes.supported_features ?? 0);
  }

  private on(): boolean {
    return this.pending('power', this.isOn());
  }

  protected isOn(): boolean {
    const s = this.st('media');
    return !!s && !['off', 'unavailable', 'unknown', 'standby'].includes(s);
  }

  private platform(): string | undefined {
    const id = this.eid('media');
    return id ? this.h?.entities?.[id]?.platform : undefined;
  }

  private source(): string | undefined {
    return this.pending('source', this.attr<string>('media', 'source') ?? this.ent('st_media')?.attributes.source);
  }

  private volume(): number | undefined {
    const v = this.pending('vol', this.num('media', 'volume_level') ?? this.ent('st_media')?.attributes.volume_level);
    return v === undefined || v === null ? undefined : Number(v);
  }

  private muted(): boolean {
    return !!this.pending('mute', this.attr<boolean>('media', 'is_volume_muted'));
  }

  private scene(): Scene {
    const a = this.media()?.attributes ?? {};
    const channel = this.st('channel');
    const channelName = this.st('channel_name');
    let app =
      findApp(a.app_id && a.app_id !== 'TV/HDMI' ? a.app_id : undefined) ??
      findApp(a.app_name) ??
      findApp(this.source()) ??
      findApp(this.pending<string | undefined>('launched', undefined));
    if (!app && channelName && !channel) app = findApp(channelName);
    if (app) {
      const title = a.media_title && a.media_title !== app.name ? a.media_title : undefined;
      const pic = a.entity_picture as string | undefined;
      return { kind: 'app', title: app.name, subtitle: title, bg: app.bg, accent: app.accent, image: pic, glow: app.glow };
    }
    if (channel && channel !== 'unknown') {
      return { ...ART, kind: 'live', title: `${channel}${channelName && channelName !== 'unknown' ? ` · ${channelName}` : ''}`, subtitle: a.media_title };
    }
    if (a.media_content_type === 'channel' && a.media_title) return { ...ART, kind: 'live', title: a.media_title };
    return ART;
  }

  // ---- lifecycle: transitions for boot / OSD / banners ---------------------------------

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    const on = this.isOn();
    if (this.lastOn === false && on) this.setPending('boot', true, 1200);
    this.lastOn = on;
    const src = this.attr<string>('media', 'source');
    if (on && src && src !== this.lastSource) {
      if (this.lastSource !== undefined) this.setPending('banner', true, 3500);
      this.lastSource = src;
    }
    const vol = `${this.attr('media', 'volume_level')}|${this.attr('media', 'is_volume_muted')}`;
    if (this.lastVol !== undefined && vol !== this.lastVol && on) this.setPending('osd', true, 2500);
    this.lastVol = vol;
  }

  // ---- header / stats / alerts -------------------------------------------------------

  protected statusText(): string {
    const m = this.media();
    if (!m || m.state === 'unavailable') return t('Unavailable');
    if (!this.on()) return t('Off');
    const s = this.scene();
    const where = s.kind === 'app' ? s.title : s.kind === 'live' ? s.title : inputLabel(this.source()) ?? t('On');
    const extra = m.state === 'playing' ? t('Playing') : m.state === 'paused' ? t('Paused') : undefined;
    return [where, extra].filter(Boolean).join(' · ');
  }

  protected alerts(): AlertItem[] {
    if (this.on() || this.canTurnOn()) return [];
    return [
      {
        icon: ICON_INFO,
        tone: 'info',
        // The action is code, and the setting is the TV's own menu, as the TV shows it.
        text: t('To power the TV on, add the Wake on LAN integration (the card then wakes the TV itself) or a "{action}" automation. On the TV, enable {setting}.', {
          action: 'samsungtv.turn_on',
          setting: 'Settings › General › Network › Expert Settings › Power On with Mobile',
        }),
      },
    ];
  }

  protected stats(): StatItem[] {
    const p = this.num('power_sensor');
    return p !== undefined && p > 0 ? [{ key: 'p', label: t('Power'), value: this.fmt(p), unit: 'W', entity: this.eid('power_sensor') }] : [];
  }

  // ---- stage ------------------------------------------------------------------------------

  private view(): TvView {
    const on = this.on();
    const src = this.source();
    const showBanner = this.pending('banner', false) as boolean;
    const modelNo = normModel(this.deviceId ? this.h?.devices?.[this.deviceId] : undefined);
    const model = this._config?.model ?? (/s95bd/i.test(modelNo) ? 'S95BD' : 'S95BA');
    // QN65S95BDFXZA, QE55S95BATXXU, QA65S95BAKXXS … → 55 or 65
    const want = Number(this._config?.size ?? /^[A-Z]{2}(55|65)S95B/.exec(modelNo)?.[1]);
    const size: TvSize = want === 55 ? 55 : 65;
    return {
      on,
      booting: !!this.pending('boot', false),
      scene: this.scene(),
      volume: this.volume(),
      muted: this.muted(),
      showVolume: !!this.pending('osd', false),
      banner: showBanner ? inputLabel(src) : undefined,
      camera: this._config?.show_camera ?? model === 'S95BD',
      size,
      dark: this.dark,
    };
  }

  protected renderStage() {
    return renderTv(this.view(), this.uid);
  }

  // ---- actions --------------------------------------------------------------------------------

  private canTurnOn(): boolean {
    return (this.features() & F.TURN_ON) === F.TURN_ON || !!this.wolMac();
  }

  private wolMac(): string | undefined {
    if (this._config?.mac) return this._config.mac;
    if (!this.h?.services?.wake_on_lan) return undefined;
    const d: any = this.deviceId ? this.h?.devices?.[this.deviceId] : undefined;
    return d?.connections?.find((c: string[]) => c[0] === 'mac')?.[1];
  }

  protected togglePower(): void {
    const id = this.eid('media');
    if (!id) return;
    if (this.on()) {
      this.setPending('power', false, 20000);
      void this.call('media_player', 'turn_off', { entity_id: id });
      return;
    }
    this.setPending('power', true, 20000);
    if ((this.features() & F.TURN_ON) === F.TURN_ON) void this.call('media_player', 'turn_on', { entity_id: id });
    else {
      const mac = this.wolMac();
      if (mac) void this.call('wake_on_lan', 'send_magic_packet', { mac });
      else this.clearPending('power');
    }
  }

  private send(key: string): void {
    const remote = this.eid('remote');
    const media = this.eid('media');
    if (remote) void this.call('remote', 'send_command', { entity_id: remote, command: key });
    else if (media && this.platform() === 'samsungtv_smart') {
      void this.call('media_player', 'play_media', { entity_id: media, media_content_type: 'send_key', media_content_id: key });
    }
  }

  private canSendKeys(): boolean {
    return !!this.eid('remote') || this.platform() === 'samsungtv_smart';
  }

  private selectSource(source: string): void {
    const id = this.eid('media');
    if (!id) return;
    this.setPending('source', source, 15000);
    this.setPending('banner', true, 3500);
    void this.call('media_player', 'select_source', { entity_id: id, source });
  }

  private apps(): Array<{ name: string; id: string }> {
    if (this._config?.apps) return this._config.apps;
    if (this.platform() !== 'samsungtv') return [];
    const sources = this.attr<string[]>('media', 'source_list') ?? [];
    return DEFAULT_APPS.filter((a) => !sources.some((s) => findApp(s)?.name === a.name));
  }

  private launchApp(app: { name: string; id: string }): void {
    const id = this.eid('media');
    if (!id) return;
    this.setPending('source', app.name, 15000);
    // The built-in integration can't tell what's running; show the app briefly as feedback.
    this.setPending('launched', app.name, 12000);
    void this.call('media_player', 'play_media', { entity_id: id, media_content_type: 'app', media_content_id: app.id });
  }

  private setVolume(pct: number): void {
    const id = this.eid('media');
    if (!id) return;
    this.setPending('vol', pct / 100);
    this.setPending('osd', true, 2500);
    void this.call('media_player', 'volume_set', { entity_id: id, volume_level: pct / 100 });
  }

  private stepVolume(up: boolean): void {
    const id = this.eid('media');
    if (!id) return;
    this.setPending('osd', true, 2500);
    void this.call('media_player', up ? 'volume_up' : 'volume_down', { entity_id: id });
  }

  private toggleMute(): void {
    const id = this.eid('media');
    if (!id) return;
    const next = !this.muted();
    this.setPending('mute', next);
    this.setPending('osd', true, 2500);
    void this.call('media_player', 'volume_mute', { entity_id: id, is_volume_muted: next });
  }

  /**
   * The media player that takes play, pause and skip: the TV's own when it offers them, else
   * SmartThings' media player for the same TV.
   */
  private transportPlayer(): { id: string; f: number } | undefined {
    const id = this.eid('media');
    const f = this.features();
    if (id && (f & (F.PAUSE | F.PLAY)) !== 0) return { id, f };
    const st = this.ent('st_media');
    const sf = Number(st?.attributes.supported_features ?? 0);
    if (st && (sf & (F.PAUSE | F.PLAY)) !== 0) return { id: st.entity_id, f: sf };
    return undefined;
  }

  private transport(cmd: 'media_previous_track' | 'media_play_pause' | 'media_next_track'): void {
    const p = this.transportPlayer();
    if (p) void this.call('media_player', cmd, { entity_id: p.id });
    // No media player offers it: the remote's play and pause keys (the TV doesn't say which applies, so alternate).
    else if (cmd === 'media_play_pause' && this.canSendKeys()) {
      const paused = !!this.pending('keyPaused', false);
      this.send(paused ? 'KEY_PLAY' : 'KEY_PAUSE');
      this.setPending('keyPaused', !paused, 30 * 60 * 1000);
    }
  }

  private setPictureMode(mode: string): void {
    const sel = this.eid('picture_mode');
    const media = this.eid('media');
    if (sel) void this.call('select', 'select_option', { entity_id: sel, option: mode });
    else if (media && this.platform() === 'samsungtv_smart') void this.call('samsungtv_smart', 'select_picture_mode', { entity_id: media, picture_mode: mode });
  }

  private setSoundMode(mode: string): void {
    const id = (this.attr<string[]>('media', 'sound_mode_list') ? this.eid('media') : this.eid('st_media')) ?? this.eid('media');
    if (id) void this.call('media_player', 'select_sound_mode', { entity_id: id, sound_mode: mode });
  }

  // ---- controls -------------------------------------------------------------------------------------

  protected renderControls() {
    const on = this.on();
    const a = this.media()?.attributes ?? {};
    const f = this.features();
    const sources: string[] = a.source_list ?? this.ent('st_media')?.attributes.source_list ?? [];
    const cur = this.source();
    const apps = this.apps();
    const vol = this.volume();
    const pictureOpts: string[] = this.ent('picture_mode')?.attributes.options ?? a.picture_mode_list ?? [];
    const picture: string | undefined = this.st('picture_mode') ?? a.picture_mode;
    const soundOpts: string[] = a.sound_mode_list ?? this.ent('st_media')?.attributes.sound_mode_list ?? [];
    const sound: string | undefined = a.sound_mode ?? this.ent('st_media')?.attributes.sound_mode;
    // Play, pause and skip stay on the card (disabled while the TV is off), like the volume. Core samsungtv only
    // reports on or off, not playing or paused, so then the button shows both.
    const tp = this.transportPlayer();
    const tf = tp?.f ?? 0;
    const hasTransport = !!tp || this.canSendKeys();
    const playState = tp ? this.h?.states[tp.id]?.state : undefined;
    const playIcon = playState === 'playing' ? mdiPause : playState === 'paused' ? mdiPlay : mdiPlayPause;
    const playTitle = playState === 'playing' ? t('Pause') : playState === 'paused' ? t('Play') : t('Play / pause');
    const fmtSrc = (s: string) => {
      const st = this.media();
      return (st && this.h?.formatEntityAttributeValue?.(st, 'source', s)) || inputLabel(s) || s;
    };
    return html`
      ${sources.length || apps.length
        ? html`<div class="sources" role="listbox" aria-label=${t('Inputs and apps')}>
            ${sources.map((s) => {
              const app = findApp(s);
              const sel = on && cur === s;
              return html`<button class="chip ${sel ? 'on' : ''}" role="option" aria-selected=${sel} @click=${() => this.selectSource(s)}>
                ${app
                  ? html`<span class="app-dot" style="background:${app.accent === '#ffffff' ? app.bg[1] : app.accent}"></span>`
                  : icon(/hdmi/i.test(s) ? mdiVideoInputHdmi : /tv/i.test(s) ? mdiTelevisionClassic : mdiApps)}
                ${fmtSrc(s)}
              </button>`;
            })}
            ${apps.map((app) => {
              const info = findApp(app.id) ?? findApp(app.name);
              return html`<button class="chip ${on && cur === app.name ? 'on' : ''}" @click=${() => this.launchApp(app)}>
                ${info
                  ? html`<span class="app-dot" style="background:${info.accent === '#ffffff' ? info.bg[1] : info.accent}"></span>`
                  : icon(mdiApps)}
                ${app.name}
              </button>`;
            })}
          </div>`
        : nothing}
      ${(f & F.VOLUME_SET) === F.VOLUME_SET && vol !== undefined
        ? html`<div class="vol">
            <button class="round ${this.muted() ? 'on' : ''}" title=${t('Mute')} @click=${() => this.toggleMute()} ?disabled=${!on}>
              ${icon(this.muted() ? mdiVolumeOff : mdiVolumeHigh)}
            </button>
            <aa-slider
              label=${t('Volume')}
              .min=${0}
              .max=${100}
              .step=${1}
              .value=${Math.round(vol * 100)}
              ?disabled=${!on}
              @value-changing=${() => this.setPending('osd', true, 2500)}
              @value-changed=${(e: CustomEvent) => this.setVolume(e.detail.value)}
            ></aa-slider>
          </div>`
        : (f & F.VOLUME_STEP) === F.VOLUME_STEP
          ? html`<div class="vol steps">
              <button class="round ${this.muted() ? 'on' : ''}" title=${t('Mute')} @click=${() => this.toggleMute()}>${icon(this.muted() ? mdiVolumeOff : mdiVolumeHigh)}</button>
              <button class="round" title=${t('Volume down')} @click=${() => this.stepVolume(false)}>${icon(mdiVolumeMinus)}</button>
              <button class="round" title=${t('Volume up')} @click=${() => this.stepVolume(true)}>${icon(mdiVolumePlus)}</button>
            </div>`
          : nothing}
      ${hasTransport
        ? html`<div class="transport" role="group" aria-label=${t('Playback')}>
            ${(tf & F.PREVIOUS) === F.PREVIOUS
              ? html`<button class="round" title=${t('Previous')} aria-label=${t('Previous')} ?disabled=${!on} @click=${() => this.transport('media_previous_track')}>${icon(mdiSkipPrevious)}</button>`
              : nothing}
            <button class="round" title=${playTitle} aria-label=${playTitle} ?disabled=${!on} @click=${() => this.transport('media_play_pause')}>${icon(playIcon)}</button>
            ${(tf & F.NEXT) === F.NEXT
              ? html`<button class="round" title=${t('Next')} aria-label=${t('Next')} ?disabled=${!on} @click=${() => this.transport('media_next_track')}>${icon(mdiSkipNext)}</button>`
              : nothing}
          </div>`
        : nothing}
      <div class="chips">
        ${this.canSendKeys()
          ? html`<button class="chip ${this.showRemote ? 'on' : ''}" @click=${() => {
              this.showRemote = !this.showRemote;
              this.requestUpdate();
            }}>${icon(mdiRemote)} ${t('Remote')}</button>`
          : nothing}
        ${pictureOpts.length
          ? html`<select class="chip" title=${t('Picture mode')} .value=${picture ?? ''} @change=${(e: Event) => this.setPictureMode((e.target as HTMLSelectElement).value)}>
              ${pictureOpts.map((o) => html`<option value=${o} ?selected=${o === picture}>${t('Picture: {mode}', { mode: o })}</option>`)}
            </select>`
          : nothing}
        ${soundOpts.length
          ? html`<select class="chip" title=${t('Sound mode')} .value=${sound ?? ''} @change=${(e: Event) => this.setSoundMode((e.target as HTMLSelectElement).value)}>
              ${soundOpts.map((o) => html`<option value=${o} ?selected=${o === sound}>${t('Sound: {mode}', { mode: o })}</option>`)}
            </select>`
          : nothing}
      </div>
      ${this.showRemote && this.canSendKeys() ? this.renderRemote() : nothing}
    `;
  }

  private renderRemote() {
    const k = (key: string) => () => this.send(key);
    return html`<div class="remote">
      <div class="side">
        <button class="round" title=${t('Back')} @click=${k('KEY_RETURN')}>${icon(mdiArrowLeft)}</button>
        <button class="round" title=${t('Home')} @click=${k('KEY_HOME')}>${icon(mdiHome)}</button>
        <button class="round" title=${t('Menu')} @click=${k('KEY_MENU')}>${icon(mdiMenu)}</button>
      </div>
      <div class="dpad">
        <button class="u" title=${t('Up')} @click=${k('KEY_UP')}>${icon(mdiChevronUp)}</button>
        <button class="l" title=${t('Left')} @click=${k('KEY_LEFT')}>${icon(mdiChevronLeft)}</button>
        <button class="ok" title=${tx('action', 'OK')} @click=${k('KEY_ENTER')}>OK</button>
        <button class="r" title=${t('Right')} @click=${k('KEY_RIGHT')}>${icon(mdiChevronRight)}</button>
        <button class="d" title=${t('Down')} @click=${k('KEY_DOWN')}>${icon(mdiChevronDown)}</button>
      </div>
      <div class="side">
        <div class="rocker">
          <button title=${t('Channel up')} @click=${k('KEY_CHUP')}>${icon(mdiChevronUp)}</button>
          <span>CH</span>
          <button title=${t('Channel down')} @click=${k('KEY_CHDOWN')}>${icon(mdiChevronDown)}</button>
        </div>
        <button class="round" title=${t('Info')} @click=${k('KEY_INFO')}>${icon(mdiInformationOutline)}</button>
        <button class="round" title=${t('Tools')} @click=${k('KEY_TOOLS')}>${icon(mdiDotsHorizontal)}</button>
      </div>
    </div>`;
  }
}
