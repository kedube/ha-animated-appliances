/**
 * Camera snapshots with on-demand live video through Home Assistant's own camera player, and
 * talking through the camera, carried over from the MyQ card. Talking uses Home Assistant's
 * WebRTC (a live view of the card's own, whose audio sender carries silence until the first
 * press brings in the microphone), so it works with any camera whose live view takes sound back.
 */
import type { HassEntity, HomeAssistant } from '../../ha-types';
import { h, icon, moreInfo, relativeTime, setIcon, supportsFeature, toast } from './dom';
import { currentLocale, t } from './i18n';

/** Snapshot interval: MyQ's cameras share a 30-second cloud cache; a local camera can go faster. */
export const REFRESH_MS = 10000;
export const CLOUD_REFRESH_MS = 30000;
const STREAM_FEATURE = 2;
/** One press talks for at most this long, as MyQ's own limit. */
const TALK_MS = 30000;
const START_MS = 45000;
let playerReady: Promise<boolean> | undefined;

interface Connection {
  subscribeMessage<T>(callback: (message: T) => void, msg: Record<string, unknown>, options?: Record<string, unknown>): Promise<() => Promise<void> | void>;
}

/** The buttons pressed around talking (MyQ cameras' microphone on and off), if the camera has them. */
export interface TalkOptions {
  on?: string;
  off?: string;
}

/** Load Home Assistant's camera player element if no other page has loaded it yet. */
function ensureCameraPlayer(): Promise<boolean> {
  if (customElements.get('ha-camera-stream')) return Promise.resolve(true);
  playerReady ??= (async () => {
    try {
      const helpers = await (window as unknown as { loadCardHelpers?: () => Promise<any> }).loadCardHelpers?.();
      await helpers?.importMoreInfoControl?.('camera');
    } catch {
      // The timeout below decides whether the player became available.
    }
    const defined = await Promise.race([
      customElements.whenDefined('ha-camera-stream').then(() => true),
      new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 8000)),
    ]);
    if (!defined) playerReady = undefined;
    return defined;
  })();
  return playerReady;
}

/** Why talking failed: "unsupported" (no microphone here), "blocked" (not allowed), or "failed". */
export class TalkError extends Error {
  constructor(
    readonly code: 'unsupported' | 'blocked' | 'failed',
    readonly detail = '',
  ) {
    super(detail || code);
  }
}

/**
 * Ask for the microphone, with the browser's echo cancellation so the camera's own sound is not
 * sent back to it. Browsers offer it only over HTTPS or on localhost.
 */
async function openMicrophone(): Promise<MediaStream> {
  if (!navigator.mediaDevices?.getUserMedia) throw new TalkError('unsupported');
  try {
    return await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      video: false,
    });
  } catch (error) {
    const name = (error as { name?: string })?.name;
    if (name === 'NotAllowedError' || name === 'SecurityError') throw new TalkError('blocked');
    throw new TalkError('failed', (error as Error)?.message ?? '');
  }
}

function stopTracks(stream: MediaStream | null | undefined): void {
  stream?.getTracks().forEach((track) => track.stop());
}

/**
 * A camera's live view with a microphone: Home Assistant's own player only receives. Over WebRTC,
 * so only for a camera Home Assistant streams that way.
 */
export class WebRtcView {
  readonly el: HTMLVideoElement;
  closed = false;
  private _peer: RTCPeerConnection | null = null;
  private _sender: RTCRtpSender | null = null;
  private _context: AudioContext | null = null;
  private _microphone: MediaStream | null = null;
  private _session: string | null = null;
  private _candidates: RTCIceCandidateInit[] = [];
  private _remoteCandidates: RTCIceCandidateInit[] = [];
  private _messages: Promise<void> = Promise.resolve();
  private _unsubscribe: (() => Promise<void> | void) | null = null;
  private _timer: ReturnType<typeof setTimeout> | undefined;
  private _grace: ReturnType<typeof setTimeout> | undefined;
  private _talking = false;
  private _talkGeneration = 0;

  constructor(
    private readonly hass: HomeAssistant,
    private readonly entityId: string,
    private readonly buttons: TalkOptions,
    private readonly onFailed: () => void,
  ) {
    this.el = document.createElement('video');
    this.el.className = 'camera-player';
    this.el.autoplay = true;
    this.el.playsInline = true;
    this.el.controls = true;
    this.el.setAttribute('playsinline', '');
  }

  /** Open the view. Call from the click that asked for it, so the browser lets sound play. */
  async start(): Promise<void> {
    this._timer = setTimeout(() => this._fail(), START_MS);
    try {
      // A silent track holds the audio sender's place until the microphone is wanted.
      this._context = new AudioContext();
      const silence = this._context.createMediaStreamDestination();
      const config = await this.hass.callWS<{ configuration?: RTCConfiguration }>({
        type: 'camera/webrtc/get_client_config',
        entity_id: this.entityId,
      });
      if (this.closed) return;
      const peer = (this._peer = new RTCPeerConnection(config?.configuration || {}));
      peer.addTransceiver('video', { direction: 'recvonly' });
      const [track] = silence.stream.getAudioTracks();
      this._sender = peer.addTransceiver(track, { direction: 'sendrecv', streams: [silence.stream] }).sender;
      const output = new MediaStream();
      this.el.srcObject = output;
      peer.ontrack = (event) => {
        if (this.closed) event.track.stop();
        else output.addTrack(event.track);
      };
      peer.onicecandidate = (event) => {
        if (this.closed || !event.candidate) return;
        const candidate = event.candidate.toJSON();
        if (this._session) void this._sendCandidate(candidate);
        else if (this._candidates.length < 128) this._candidates.push(candidate);
        else this._fail();
      };
      peer.onconnectionstatechange = () => {
        clearTimeout(this._grace);
        if (['failed', 'closed'].includes(peer.connectionState)) this._fail();
        // "disconnected" often recovers by itself (Wi-Fi roam, brief loss); allow 5 s.
        else if (peer.connectionState === 'disconnected')
          this._grace = setTimeout(() => {
            if (peer.connectionState !== 'connected') this._fail();
          }, 5000);
      };
      await peer.setLocalDescription(await peer.createOffer());
      if (this.closed) return;
      const connection = this.hass.connection as Connection;
      const unsubscribe = await connection.subscribeMessage<Record<string, any>>(
        (message) => {
          this._messages = this._messages.then(() => this._message(message)).catch(() => this._fail());
        },
        { type: 'camera/webrtc/offer', entity_id: this.entityId, offer: peer.localDescription?.sdp },
      );
      // Closing meanwhile must still end Home Assistant's side of the session.
      if (this.closed) Promise.resolve(unsubscribe()).catch(() => {});
      else this._unsubscribe = unsubscribe;
    } catch {
      this._fail();
    }
  }

  private async _message(message: Record<string, any>): Promise<void> {
    const peer = this._peer;
    if (this.closed || !peer) return;
    if (message.type === 'session') {
      this._session = message.session_id;
      for (const candidate of this._candidates.splice(0)) await this._sendCandidate(candidate);
    } else if (message.type === 'answer') {
      await peer.setRemoteDescription({ type: 'answer', sdp: message.answer });
      for (const candidate of this._remoteCandidates.splice(0)) await peer.addIceCandidate(candidate);
      clearTimeout(this._timer);
      try {
        Promise.resolve(this.el.play?.()).catch(() => {});
      } catch {
        // The controls let the person start it.
      }
    } else if (message.type === 'candidate') {
      if (peer.remoteDescription) await peer.addIceCandidate(message.candidate);
      else if (this._remoteCandidates.length < 128) this._remoteCandidates.push(message.candidate);
      else throw new Error('Too many candidates');
    } else if (message.type === 'error') {
      throw new Error('Camera session failed');
    }
  }

  private async _sendCandidate(candidate: RTCIceCandidateInit): Promise<void> {
    try {
      await this.hass.callWS({ type: 'camera/webrtc/candidate', entity_id: this.entityId, session_id: this._session, candidate });
    } catch {
      this._fail();
    }
  }

  /**
   * Unmute or mute the microphone. A camera's microphone button (if it has one) is pressed before
   * the microphone is turned on, and the microphone off before the other button is pressed.
   * Resolves true once talking, false if released meanwhile; rejects with a TalkError if talking
   * is not possible.
   */
  async talk(on: boolean): Promise<boolean> {
    const generation = ++this._talkGeneration;
    if (!on) {
      const was = this._talking;
      this._talking = false;
      this._microphone?.getTracks().forEach((track) => (track.enabled = false));
      if (was) await this._press(this.buttons.off).catch(() => {});
      return false;
    }
    if (this.closed || !this._sender) throw new TalkError('failed');
    if (!this._microphone) {
      const microphone = await openMicrophone();
      const [track] = microphone.getAudioTracks();
      track.enabled = false;
      if (this.closed) {
        stopTracks(microphone);
        return false;
      }
      this._microphone = microphone;
      await this._sender.replaceTrack(track);
    }
    if (generation !== this._talkGeneration) return false;
    this._talking = true;
    try {
      await this._press(this.buttons.on);
    } catch (error) {
      this._talking = false;
      throw new TalkError('failed', (error as Error)?.message ?? '');
    }
    if (generation !== this._talkGeneration || this.closed) {
      // Released while the camera was asked: never turn the microphone on afterwards.
      await this._press(this.buttons.off).catch(() => {});
      return false;
    }
    this._microphone.getTracks().forEach((track) => (track.enabled = true));
    return true;
  }

  private async _press(entityId: string | undefined): Promise<void> {
    if (entityId) await this.hass.callService('button', 'press', { entity_id: entityId });
  }

  private _fail(): void {
    if (this.closed) return;
    this.close();
    this.onFailed();
  }

  /** Stop the view and close the microphone. */
  close(): void {
    if (this.closed) return;
    this.closed = true;
    this._talkGeneration++;
    clearTimeout(this._timer);
    clearTimeout(this._grace);
    if (this._talking) this._press(this.buttons.off).catch(() => {});
    this._talking = false;
    stopTracks(this._microphone);
    this._microphone = null;
    this._peer?.close();
    this._context?.close().catch(() => {});
    this.el.srcObject = null;
    this.el.remove();
    // Home Assistant closes the camera session when the offer subscription ends.
    const unsubscribe = this._unsubscribe;
    this._unsubscribe = null;
    if (unsubscribe) Promise.resolve().then(unsubscribe).catch(() => {});
  }
}

export class CameraView {
  readonly el: HTMLDivElement;
  readonly controls: HTMLSpanElement;
  readonly liveButton: HTMLButtonElement;
  readonly talkButton: HTMLButtonElement;
  readonly expandButton: HTMLButtonElement;
  entityId: string | null = null;
  stateObj: HassEntity | undefined = undefined;
  hass: HomeAssistant | null = null;
  active = false;
  live = false;
  /** How often to fetch a new snapshot. */
  refreshMs = REFRESH_MS;
  /** Talking through the camera, and its buttons; null if the card doesn't offer it. */
  talk: TalkOptions | null = null;
  private _liveFailed = false;
  private _liveRequest = 0;
  private _visible = true;
  private _timer: ReturnType<typeof setTimeout> | 0 = 0;
  private _capturedAt = 0;
  private _attemptedAt = 0;
  private _loading = false;
  /** Home Assistant's camera player element while live video plays. */
  private _player: (HTMLElement & Record<string, any>) | null = null;
  private _image: HTMLImageElement;
  private readonly _message: HTMLDivElement;
  private readonly _updated: HTMLSpanElement;
  private readonly _liveLabel: HTMLSpanElement;
  private readonly _liveIcon: SVGSVGElement;
  private readonly _talkLabel: HTMLSpanElement;
  private _talking = false;
  private _talkGeneration = 0;
  private _talkTimer: ReturnType<typeof setTimeout> | undefined;
  /** The live view of a camera that talks, in place of Home Assistant's player. */
  private _webrtc: WebRtcView | null = null;
  /** Whether Home Assistant streams the camera over WebRTC, which talking needs. */
  private _webrtcCapable: boolean | null = null;
  private readonly _observer: IntersectionObserver;
  private readonly _onVisibility: () => void;
  private readonly _onBlur: () => void;

  constructor(private readonly host: HTMLElement) {
    this._image = h('img', { class: 'camera-image', alt: '' });
    this._message = h('div', { class: 'camera-message' });
    this._updated = h('span', { class: 'camera-updated' });
    this.el = h('div', { class: 'camera' }, this._image, this._message, this._updated);
    this._liveLabel = h('span');
    this._liveIcon = icon('mdi:play');
    this.liveButton = h('button', { class: 'glass-button wide live-button', type: 'button', onclick: () => this.toggleLive() }, this._liveIcon, this._liveLabel);
    this.expandButton = h(
      'button',
      { class: 'glass-button', type: 'button', onclick: () => moreInfo(this.host, this.entityId) },
      icon('mdi:arrow-expand'),
    );
    this._talkLabel = h('span');
    this.talkButton = h(
      'button',
      {
        class: 'glass-button wide talk',
        type: 'button',
        'aria-pressed': 'false',
        onpointerdown: (event: PointerEvent) => {
          event.preventDefault();
          if (event.button !== 0) return;
          this.talkButton.setPointerCapture?.(event.pointerId);
          void this._talkStart();
        },
        onpointerup: () => this._talkEnd(),
        onpointercancel: () => this._talkEnd(),
        onlostpointercapture: () => this._talkEnd(),
        onkeydown: (event: KeyboardEvent) => {
          if (event.key !== ' ' && event.key !== 'Enter') return;
          event.preventDefault();
          if (!event.repeat) void this._talkStart();
        },
        onkeyup: (event: KeyboardEvent) => {
          if (event.key !== ' ' && event.key !== 'Enter') return;
          event.preventDefault();
          this._talkEnd();
        },
        oncontextmenu: (event: Event) => event.preventDefault(),
      },
      icon('mdi:microphone'),
      this._talkLabel,
    );
    /** Buttons for the host to place in its own toolbar. */
    this.controls = h('span', { class: 'camera-controls' }, this.liveButton, this.talkButton, this.expandButton);
    this._observer = new IntersectionObserver((entries) => {
      this._visible = entries.some((entry) => entry.isIntersecting);
      this._schedule();
    });
    this._onVisibility = () => {
      if (document.hidden) this._talkEnd();
      this._schedule();
    };
    this._onBlur = () => this._talkEnd();
  }

  setEntity(entityId: string): void {
    if (entityId === this.entityId) return;
    this.entityId = entityId;
    this.stateObj = undefined;
    this._capturedAt = 0;
    this._attemptedAt = 0;
    this._webrtcCapable = null;
    this.el.classList.remove('has-image');
    this._stopLive();
  }

  setTalk(talk: TalkOptions | null | undefined): void {
    const next = talk ?? null;
    if (JSON.stringify(next) === JSON.stringify(this.talk)) return;
    // A view opened for the old way of talking is no use for the new one.
    if (this.live) this._stopLive();
    this.talk = next;
    this._render();
    if (this.active) void this._checkWebRtc();
  }

  update(hass: HomeAssistant): void {
    this.hass = hass;
    const stateObj = this.entityId ? hass.states[this.entityId] : undefined;
    const changed = stateObj !== this.stateObj;
    this.stateObj = stateObj;
    if (this._player) {
      this._player.hass = hass;
      if (changed) this._player.stateObj = stateObj;
    }
    if (changed) {
      if (!this.available && this.live) this._stopLive();
      this._render();
      // A fresh access token arrives with the state; use it for the first image.
      if (this.active && !this._timer) this._schedule();
    }
    if (this.active) void this._checkWebRtc();
  }

  get available(): boolean {
    return Boolean(this.stateObj) && this.stateObj!.state !== 'unavailable';
  }

  get canStream(): boolean {
    return this.available && supportsFeature(this.stateObj, STREAM_FEATURE);
  }

  activate(): void {
    if (this.active) return;
    this.active = true;
    this._observer.observe(this.el);
    document.addEventListener('visibilitychange', this._onVisibility);
    window.addEventListener('blur', this._onBlur);
    this._render();
    this._schedule();
    void this._checkWebRtc();
  }

  deactivate(): void {
    if (!this.active) return;
    this.active = false;
    this._observer.disconnect();
    document.removeEventListener('visibilitychange', this._onVisibility);
    window.removeEventListener('blur', this._onBlur);
    clearTimeout(this._timer || undefined);
    this._timer = 0;
    this._stopLive();
  }

  destroy(): void {
    this.deactivate();
    this.el.remove();
  }

  tick(): void {
    this._renderTime();
  }

  /** Fetch a new snapshot now instead of waiting for the next scheduled one. */
  refreshNow(): void {
    this._attemptedAt = 0;
    this._schedule();
  }

  /** Load one snapshot outside the schedule; resolves to a decoded image, or null if none came. */
  async snapshot(): Promise<HTMLImageElement | null> {
    if (!this.available) return null;
    const image = this._newImage();
    if (!image) return null;
    try {
      await image.decode();
      return image;
    } catch {
      return null;
    }
  }

  private _newImage(): HTMLImageElement | null {
    const picture: string | undefined = this.stateObj?.attributes?.entity_picture;
    if (!picture) return null;
    // A picture that is already data (the demo's) can't take a cache-buster.
    const inline = /^(data|blob):/.test(picture);
    const path = inline ? picture : `${picture}${picture.includes('?') ? '&' : '?'}_=${Date.now()}`;
    const image = new Image();
    image.alt = '';
    const hassUrl = (this.hass as unknown as { hassUrl?: (path: string) => string })?.hassUrl;
    image.src = !inline && typeof hassUrl === 'function' ? hassUrl.call(this.hass, path) : path;
    return image;
  }

  /** Ask Home Assistant how it streams the camera; talking needs WebRTC. */
  private async _checkWebRtc(): Promise<void> {
    if (!this.talk || this._webrtcCapable !== null || this._askingWebRtc || !this.hass || !this.entityId) return;
    const entityId = this.entityId;
    this._askingWebRtc = true;
    try {
      const caps = await this.hass.callWS<{ frontend_stream_types?: string[] }>({ type: 'camera/capabilities', entity_id: entityId });
      if (entityId !== this.entityId) return;
      this._webrtcCapable = !!caps?.frontend_stream_types?.includes('web_rtc');
    } catch {
      if (entityId === this.entityId) this._webrtcCapable = false;
    } finally {
      this._askingWebRtc = false;
    }
    this._render();
  }

  private _askingWebRtc = false;

  async toggleLive(): Promise<void> {
    if (this.live) {
      this._stopLive();
      this._schedule();
      return;
    }
    if (!this.canStream) return;
    const request = ++this._liveRequest;
    this._liveFailed = false;
    this._render();
    if (this.talk && this._webrtcCapable) {
      // Started within the click, so the browser lets its sound play.
      this._startWebRtc(this.talk);
      return;
    }
    const ready = await ensureCameraPlayer();
    if (request !== this._liveRequest || !this.active || this.live || !this.canStream) return;
    if (!ready) {
      moreInfo(this.host, this.entityId);
      return;
    }
    const player = document.createElement('ha-camera-stream') as HTMLElement & Record<string, any>;
    player.className = 'camera-player';
    // Older frontends read hass directly; newer ones use context from the page.
    player.hass = this.hass;
    player.stateObj = this.stateObj;
    // Not muted, as in HA's own camera dialog: HA's WebRTC player drops the audio track
    // of a player created muted, leaving no sound to unmute. Live video starts from a click.
    player.muted = false;
    player.controls = true;
    player.allowExoPlayer = true;
    player.fitMode = 'contain';
    player.setAttribute('controls', '');
    player.setAttribute('allow-exoplayer', '');
    player.addEventListener('stream-type-changed', (event: Event) => {
      // HA may fall back to snapshots after live video fails. Undefined means setup is pending.
      if (this._player !== player || (event as CustomEvent).detail?.type !== 'mjpeg') return;
      this._stopLive(true);
      this._schedule();
    });
    this._player = player;
    this.live = true;
    // update() restarts snapshots only while no timer is set, so clear the ID along with the timer.
    clearTimeout(this._timer || undefined);
    this._timer = 0;
    this.el.append(player);
    this._render();
  }

  /** Home Assistant's player only receives, so a camera that talks gets a view of its own. */
  private _startWebRtc(talk: TalkOptions): void {
    if (!this.hass || !this.entityId) return;
    const view = new WebRtcView(this.hass, this.entityId, talk, () => {
      if (this._webrtc !== view) return;
      this._stopLive(true);
      this._schedule();
    });
    this._webrtc = view;
    this.live = true;
    clearTimeout(this._timer || undefined);
    this._timer = 0;
    this.el.append(view.el);
    this._render();
    void view.start();
  }

  private _stopLive(failed = false): void {
    ++this._liveRequest;
    this._talkEnd();
    const webrtc = this._webrtc;
    this._webrtc = null;
    webrtc?.close();
    this._player?.remove();
    this._player = null;
    this.live = false;
    this._liveFailed = failed;
    this._render();
  }

  private get _canTalk(): boolean {
    return this.live && Boolean(this.talk) && Boolean(this._webrtc);
  }

  /** Talk while the button is held: the camera listens until it is released. */
  private async _talkStart(): Promise<void> {
    if (this._talking || !this._canTalk || document.hidden) return;
    this._talking = true;
    const generation = ++this._talkGeneration;
    this._renderTalk('connecting');
    try {
      const started = await this._webrtc!.talk(true);
      if (!started || generation !== this._talkGeneration) return;
      this._renderTalk('talking');
      this._talkTimer = setTimeout(() => this._talkEnd(), TALK_MS);
    } catch (error) {
      if (generation !== this._talkGeneration) return;
      this._talkEnd();
      toast(this.host, talkMessage(error));
    }
  }

  private _talkEnd(): void {
    if (!this._talking) return;
    this._talking = false;
    this._talkGeneration++;
    clearTimeout(this._talkTimer);
    this._webrtc?.talk(false).catch(() => {});
    this._renderTalk('idle');
  }

  private _renderTalk(state: string): void {
    this.talkButton.dataset.state = state;
    this.talkButton.setAttribute('aria-pressed', String(state !== 'idle'));
  }

  private _schedule(): void {
    clearTimeout(this._timer || undefined);
    this._timer = 0;
    if (!this.active || this.live || document.hidden || !this._visible || !this.available) return;
    const due = Math.max(0, this._attemptedAt + this.refreshMs - Date.now());
    this._timer = setTimeout(() => {
      this._timer = 0;
      void this._refresh();
    }, due);
  }

  private async _refresh(): Promise<void> {
    if (this._loading) return;
    const image = this._newImage();
    if (!image) return;
    this._loading = true;
    this._attemptedAt = Date.now();
    image.className = 'camera-image';
    try {
      await image.decode();
      if (this.active && !this.live) {
        this._image.replaceWith(image);
        this._image = image;
        this.el.classList.add('has-image');
        this._capturedAt = Date.now();
      }
    } catch {
      // Keep the previous image and try again on the normal schedule.
    } finally {
      this._loading = false;
      this._render();
      this._schedule();
    }
  }

  private _render(): void {
    const hasImage = this.el.classList.contains('has-image');
    this.el.classList.toggle('live', this.live);
    this._message.textContent = !this.available
      ? t('camera.unavailable')
      : this._liveFailed
        ? t('camera.live_failed')
        : hasImage || this.live
          ? ''
          : t('camera.loading');
    this.liveButton.hidden = !this.canStream;
    this._liveLabel.textContent = this.live ? t('camera.stop_live') : t('camera.live');
    setIcon(this._liveIcon, this.live ? 'mdi:image-outline' : 'mdi:play');
    this.liveButton.setAttribute('aria-pressed', String(this.live));
    this.talkButton.hidden = !this._canTalk;
    this._talkLabel.textContent = t('camera.talk');
    if (!this._talking) this._renderTalk('idle');
    this.expandButton.title = t('camera.expand');
    this.expandButton.setAttribute('aria-label', t('camera.expand'));
    this.expandButton.disabled = !this.stateObj;
    this._renderTime();
  }

  private _renderTime(): void {
    const show = this._capturedAt && !this.live && this.el.classList.contains('has-image');
    this._updated.hidden = !show;
    if (show) this._updated.textContent = t('camera.updated', { time: relativeTime(this._capturedAt, currentLocale()) });
  }
}

/** What to tell the person when talking failed. */
function talkMessage(error: unknown): string {
  const code = (error as TalkError)?.code;
  if (code === 'unsupported') return t('camera.microphone_unavailable');
  if (code === 'blocked') return t('camera.microphone_blocked');
  const detail = (error as TalkError)?.detail;
  return detail ? `${t('camera.talk_failed')} ${detail}` : t('camera.talk_failed');
}
