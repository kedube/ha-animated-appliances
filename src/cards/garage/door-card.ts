/**
 * One garage door: its scene or camera, controls, status chips, activity, and entity details.
 * Carried over from the MyQ integration's door card, and made to work with any garage door:
 * a door that can stop gets Stop while it moves, a door with a light gets a light switch (and
 * its garage lights up in the picture), and ratgdo's obstruction, motion and vehicle sensors
 * show as chips.
 */
import type { HassEntity, HomeAssistant } from '../../ha-types';
import { CameraView, CLOUD_REFRESH_MS, REFRESH_MS } from './camera';
import { canCheck, COVER_STOP, type DoorInfo, type Role } from './discovery';
import {
  entityLabel,
  formatDuration,
  formatEventTime,
  formatPercent,
  formatState,
  h,
  haptic,
  icon,
  moreInfo,
  readPreference,
  relativeTime,
  setIcon,
  supportsFeature,
  toast,
  writePreference,
} from './dom';
import { currentLocale, t } from './i18n';
import { DoorScene, type Appearance } from './scene';

/** What a DoorCard needs from the card that shows it, which also dispatches Home Assistant's UI events. */
export interface DoorCardHost extends HTMLElement {
  readonly confirmCommands: boolean;
  /** Minutes before an open door is highlighted; 0 turns it off. */
  readonly openWarning: number;
}

const CONFIRM_MS = 4000;
/** "Check now" asks the door right away, then rests so repeated taps cannot flood the service. */
const CHECK_COOLDOWN_MS = 15000;
/** Wait for the camera to catch up after the door reports that it stopped. */
const SETTLE_MS = 1500;
/** How long the snapshot taken after a move stays over the door picture. */
const PEEK_MS = 20000;
/** The recorder writes events about once a second; reload activity after that. */
const LOGBOOK_DELAY_MS = 2000;
const ACTIVITY_DAYS = 7;
const ACTIVITY_ROWS = 5;
/** A move is credited to the command that started it if the door stopped within this time. */
const MOVE_MS = 3 * 60000;
/** Minutes a door may stay open before it is highlighted, unless the card says otherwise. */
export const DEFAULT_OPEN_WARNING = 30;

const OPEN_STATES = new Set(['open', 'opening']);
const MOVING = new Set(['opening', 'closing']);
const SETTLED = new Set(['open', 'closed']);

type Action = 'open' | 'close' | 'stop';
type States = Partial<Record<Role, HassEntity>>;

/** Where the cover says the door is (0 closed, 1 open), or null if it doesn't say. */
function coverPosition(cover: HassEntity | undefined): number | null {
  const value = cover?.attributes?.current_position;
  const n = typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : NaN;
  return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) / 100 : null;
}

/**
 * A door stopped partway. Home Assistant shows it as open: MyQ says so in the cover's door_state,
 * a door that reports its position by being neither fully open nor closed.
 */
function stoppedPartway(cover: HassEntity | undefined): boolean {
  if (cover?.state !== 'open') return false;
  if (cover.attributes?.door_state === 'stopped') return true;
  const position = coverPosition(cover);
  return position !== null && position > 0 && position < 1;
}

/** Whether a remote lockout is on: a lock is locked, a switch or sensor is on. */
function remotesOff(stateObj: HassEntity | undefined): boolean {
  if (!stateObj) return false;
  return stateObj.entity_id.startsWith('lock.') ? stateObj.state === 'locked' : stateObj.state === 'on';
}

const remotesIcon = (stateObj: HassEntity | undefined) => (remotesOff(stateObj) ? 'mdi:remote-off' : 'mdi:remote');
const onOff = (on: string, off: string) => (stateObj: HassEntity | undefined) => (stateObj?.state === 'on' ? on : off);

/** Entity roles listed under Details, in display order, with an icon for each state. */
const DETAILS: Array<[Role, (stateObj: HassEntity | undefined) => string]> = [
  ['cover', (s) => (OPEN_STATES.has(s?.state ?? '') ? 'mdi:garage-open-variant' : 'mdi:garage-variant')],
  ['light', onOff('mdi:lightbulb-on', 'mdi:lightbulb-outline')],
  ['remotes', remotesIcon],
  ['remotes_state', remotesIcon],
  ['obstruction', onOff('mdi:alert-octagon-outline', 'mdi:check-circle-outline')],
  ['motion', () => 'mdi:motion-sensor'],
  ['motor', () => 'mdi:engine'],
  ['wall_button', () => 'mdi:gesture-tap-button'],
  ['vehicle', () => 'mdi:car'],
  ['fault', onOff('mdi:alert-circle', 'mdi:check-circle-outline')],
  ['battery_backup', () => 'mdi:car-battery'],
  ['openings', () => 'mdi:counter'],
  ['camera', () => 'mdi:cctv'],
];
/** Backup battery states that need attention (MyQ's BatteryBackupState: bad, disconnected). */
const BATTERY_PROBLEMS = new Set(['bad', 'disconnected']);

export function unavailableText(hass: HomeAssistant | null | undefined): string {
  return hass?.localize?.('state.default.unavailable') || 'Unavailable';
}

function faultCodes(stateObj: HassEntity | undefined): string {
  const faults = stateObj?.attributes?.faults;
  if (Array.isArray(faults)) return faults.map((fault: { code?: unknown }) => fault.code).filter((code) => code != null).join(', ');
  const codes = stateObj?.attributes?.fault_codes;
  return Array.isArray(codes) ? codes.join(', ') : '';
}

interface LogEntry {
  when: number | string;
  state?: string;
  context_user_id?: string;
  context_event_type?: string;
  context_name?: string;
  context_entity_id?: string;
  context_entity_id_name?: string;
}

interface Change {
  state: string;
  time: number;
  cause: LogEntry | null;
}

function eventTime(entry: LogEntry): number {
  return typeof entry.when === 'number' ? entry.when * 1000 : Date.parse(entry.when);
}

function hasCause(entry: LogEntry): boolean {
  return Boolean(
    entry.context_user_id || entry.context_event_type === 'automation_triggered' || entry.context_event_type === 'script_started',
  );
}

/**
 * Turn logbook entries into the latest open and closed changes, newest first. A change that
 * finished a move is credited to whoever started the move, since the door reports the end later.
 */
function summarizeActivity(entries: LogEntry[]): Change[] {
  const sorted = entries
    .map((entry) => ({ ...entry, time: eventTime(entry) }))
    .filter((entry) => Number.isFinite(entry.time))
    .sort((a, b) => a.time - b.time);
  const changes: Change[] = [];
  let started: (LogEntry & { time: number }) | null = null;
  // The last state listed, so a door coming back online after an outage does not count as a change.
  let settled: string | null = null;
  for (const entry of sorted) {
    const state = entry.state ?? '';
    if (MOVING.has(state)) {
      started = entry;
      settled = null;
      continue;
    }
    if (SETTLED.has(state) && state !== settled) {
      const startedRecently = started && entry.time - started.time < MOVE_MS && hasCause(started);
      changes.push({ state, time: entry.time, cause: hasCause(entry) ? entry : startedRecently ? started : null });
      settled = state;
    }
    started = null;
  }
  return changes.reverse().slice(0, ACTIVITY_ROWS);
}

/** The person, automation, or script behind a logbook entry, if Home Assistant knows it. */
function causeName(hass: HomeAssistant, cause: LogEntry): string {
  if (cause.context_event_type === 'automation_triggered' || cause.context_event_type === 'script_started') {
    return (
      cause.context_name ||
      cause.context_entity_id_name ||
      (cause.context_entity_id ? hass.states[cause.context_entity_id]?.attributes?.friendly_name : '') ||
      ''
    );
  }
  if (cause.context_user_id) {
    const person = Object.values(hass.states).find(
      (stateObj) => stateObj.entity_id.startsWith('person.') && stateObj.attributes?.user_id === cause.context_user_id,
    );
    if (person) return person.attributes.friendly_name ?? '';
    if (hass.user?.id === cause.context_user_id) return hass.user.name ?? '';
  }
  return '';
}

interface ActionButton extends HTMLButtonElement {
  labelElement: HTMLSpanElement;
  iconElement: SVGSVGElement;
}

export class DoorCard {
  readonly el: HTMLElement;
  readonly scene = new DoorScene();
  camera: CameraView | null = null;
  view: 'door' | 'camera' = 'door';
  compact = false;
  door: DoorInfo | null = null;
  hass: HomeAssistant | null = null;
  private _states: States = {};
  private _confirm: { action: Action; timer: ReturnType<typeof setTimeout> } | null = null;
  private _busy: Action | 'light' | null = null;
  private _detailsOpen = false;
  private _checking = false;
  private _checkedUntil = 0;
  private _activity: Change[] | null = null;
  private _activityToken = 0;
  private _peekToken = 0;
  private _openSince: number | null = null;
  private _onScreen = true;
  private readonly _observer: IntersectionObserver;
  private _settleTimer: ReturnType<typeof setTimeout> | undefined;
  private _peekTimer: ReturnType<typeof setTimeout> | undefined;
  private _activityTimer: ReturnType<typeof setTimeout> | undefined;
  private _checkTimer: ReturnType<typeof setTimeout> | undefined;

  // Parts of the card.
  private pill!: HTMLSpanElement;
  private pillText!: HTMLSpanElement;
  private cameraSlot!: HTMLSpanElement;
  private cameraButton!: HTMLButtonElement;
  private offline!: HTMLDivElement;
  private offlineText!: HTMLSpanElement;
  private peek!: HTMLButtonElement;
  private peekImage!: HTMLImageElement;
  private media!: HTMLDivElement;
  private name!: HTMLHeadingElement;
  private checkIcon!: SVGSVGElement;
  private checkButton!: HTMLButtonElement;
  private cameraMoreButton!: HTMLButtonElement;
  private status!: HTMLSpanElement;
  private statusText!: HTMLSpanElement;
  private statusSeparator!: HTMLSpanElement;
  private alertIcon!: SVGSVGElement;
  private subtitle!: HTMLDivElement;
  private subtitleText!: HTMLSpanElement;
  private openButton!: ActionButton;
  private closeButton!: ActionButton;
  private lightButton!: HTMLButtonElement;
  private lightIcon!: SVGSVGElement;
  private actions!: HTMLDivElement;
  private chips!: HTMLDivElement;
  private detailsLabel!: HTMLSpanElement;
  private detailsToggle!: HTMLButtonElement;
  private detailRows!: HTMLDivElement;
  private activity!: HTMLElement;
  private details!: HTMLDivElement;

  constructor(private readonly host: DoorCardHost) {
    this.el = this._build();
    // Only a card on screen fetches a snapshot after its door moves.
    this._observer = new IntersectionObserver((entries) => {
      this._onScreen = entries.some((entry) => entry.isIntersecting);
    });
    this._observer.observe(this.el);
  }

  private _build(): HTMLElement {
    this.pillText = h('span');
    this.pill = h('span', { class: 'pill' }, h('span', { class: 'dot' }), this.pillText);
    this.cameraSlot = h('span', { class: 'camera-slot' });
    this.cameraButton = h('button', {
      class: 'glass-button camera-toggle',
      type: 'button',
      hidden: true,
      onclick: () => this.setView(this.view === 'camera' ? 'door' : 'camera'),
    });
    this.offlineText = h('span');
    this.offline = h('div', { class: 'offline', hidden: true }, icon('mdi:cloud-off-outline'), this.offlineText);
    this.peekImage = h('img', { class: 'peek-image', alt: '' });
    this.peek = h(
      'button',
      { class: 'peek', type: 'button', hidden: true, onclick: () => this._openPeek() },
      this.peekImage,
      h('span', { class: 'peek-badge' }, icon('mdi:cctv')),
    );
    this.media = h(
      'div',
      { class: 'media' },
      this.scene.el,
      this.peek,
      this.offline,
      h('div', { class: 'media-top' }, this.pill, h('span', { class: 'spacer' }), this.cameraSlot, this.cameraButton),
    );
    this.name = h('h2', { class: 'name' });
    this.checkIcon = icon('mdi:refresh');
    this.checkButton = h('button', { class: 'icon-button small check', type: 'button', onclick: () => this._check() }, this.checkIcon);
    this.cameraMoreButton = h(
      'button',
      { class: 'icon-button small', type: 'button', hidden: true, onclick: () => moreInfo(this.host, this.door?.entities.camera) },
      icon('mdi:cctv'),
    );
    this.statusText = h('span', { class: 'status-text' });
    this.statusSeparator = h('span', { class: 'separator', text: '·' });
    this.status = h('span', { class: 'status', hidden: true }, h('span', { class: 'dot' }), this.statusText, this.statusSeparator);
    this.alertIcon = icon('mdi:clock-alert-outline', 'alert-icon');
    this.subtitleText = h('span');
    this.subtitle = h('div', { class: 'subtitle' }, this.status, this.alertIcon, this.subtitleText);
    this.openButton = this._actionButton('open', 'mdi:arrow-up');
    this.closeButton = this._actionButton('close', 'mdi:arrow-down');
    this.lightIcon = icon('mdi:lightbulb-outline');
    this.lightButton = h(
      'button',
      { class: 'action light', type: 'button', hidden: true, 'aria-pressed': 'false', onclick: () => this._toggleLight() },
      this.lightIcon,
    );
    this.actions = h('div', { class: 'actions' }, this.openButton, this.closeButton, this.lightButton);
    this.chips = h('div', { class: 'chips', hidden: true });
    this.detailsLabel = h('span');
    this.detailsToggle = h(
      'button',
      { class: 'details-toggle', type: 'button', 'aria-expanded': 'false', onclick: () => this._toggleDetails() },
      this.detailsLabel,
      icon('mdi:chevron-down', 'chevron'),
    );
    this.detailRows = h('div', { class: 'detail-rows' });
    this.activity = h('section', { class: 'activity', hidden: true });
    this.details = h('div', { class: 'details', hidden: true }, this.detailRows, this.activity);
    return h(
      'article',
      { class: 'door-card' },
      this.media,
      h(
        'div',
        { class: 'body' },
        h('div', { class: 'heading' }, h('div', { class: 'heading-row' }, this.name, this.cameraMoreButton, this.checkButton), this.subtitle),
        this.actions,
        this.chips,
        this.detailsToggle,
        this.details,
      ),
    );
  }

  private _actionButton(action: Action, iconName: string): ActionButton {
    const label = h('span', { class: 'label' });
    const iconElement = icon(iconName, 'action-icon');
    const button = h(
      'button',
      { class: `action ${action}`, type: 'button', onclick: () => this._press(button.dataset.action as Action) },
      h('span', { class: 'spinner', 'aria-hidden': 'true' }),
      iconElement,
      label,
      h('span', { class: 'countdown', 'aria-hidden': 'true' }),
    ) as ActionButton;
    button.dataset.action = action;
    button.labelElement = label;
    button.iconElement = iconElement;
    return button;
  }

  /** Apply the door's entities and look; rendering happens on update(). */
  setDoor(door: DoorInfo, appearance: Partial<Appearance> | undefined, cameraRefreshMs?: number): void {
    const before = this.door;
    this.door = door;
    this.scene.setAppearance(appearance);
    this.el.dataset.width = this.scene.appearance.width;
    this.name.textContent = door.name;
    const cameraId = door.entities.camera;
    if (cameraId) {
      this.camera ??= new CameraView(this.host);
      this.camera.setEntity(cameraId);
      this.camera.setTalk(door.talk);
      const cloud = this.hass?.entities?.[cameraId]?.platform === 'myq';
      this.camera.refreshMs = cameraRefreshMs ?? (cloud ? CLOUD_REFRESH_MS : REFRESH_MS);
      if (!before || before.entities.camera !== cameraId || this._viewKey(before) !== this._viewKey(door)) {
        this.view = readPreference<string>(`view:${this._viewKey(door)}`, 'door') === 'camera' ? 'camera' : 'door';
      }
    } else {
      this.camera?.destroy();
      this.camera = null;
      this.view = 'door';
      this._hidePeek();
    }
    this._applyView();
    this._states = {};
  }

  /** The door's preferences are kept by device, as the MyQ card kept them, or by cover without one. */
  private _viewKey(door: DoorInfo): string {
    return door.deviceId ?? door.entities.cover ?? '';
  }

  setView(view: 'door' | 'camera'): void {
    this.view = view;
    if (this.door) writePreference(`view:${this._viewKey(this.door)}`, view);
    this._hidePeek();
    this._applyView();
    if (this.hass) this.update(this.hass, true);
  }

  /** Switch between the full card and a short row with the door picture beside the controls. */
  setCompact(compact: boolean): void {
    if (compact === this.compact) return;
    this.compact = compact;
    this.el.classList.toggle('compact', compact);
    this._applyView();
    if (this.hass) this._render();
  }

  /** Start or stop camera activity when the card is shown or hidden. */
  setActive(active: boolean): void {
    if (!this.camera) return;
    if (active && this._cameraShown()) this.camera.activate();
    else this.camera.deactivate();
  }

  private _cameraShown(): boolean {
    return this.view === 'camera' && Boolean(this.camera) && !this.compact;
  }

  private _applyView(): void {
    const camera = this._cameraShown() ? this.camera : null;
    if (this.camera && !this.camera.el.isConnected) this.scene.el.after(this.camera.el);
    // Keep the hidden scene's space, since it sets the height of the media.
    this.scene.el.classList.toggle('covered', Boolean(camera));
    if (this.camera) {
      this.camera.el.hidden = !camera;
      if (camera && this.host.isConnected) this.camera.activate();
      else this.camera.deactivate();
    }
    this.cameraSlot.replaceChildren(...(camera ? [camera.controls] : []));
    this.cameraButton.replaceChildren(icon(camera ? 'mdi:garage-variant' : 'mdi:cctv'));
    this.cameraButton.setAttribute('aria-pressed', String(Boolean(camera)));
    this.el.classList.toggle('camera-view', Boolean(camera));
  }

  /** Re-render if any of this door's entities changed. Returns the new cover state if it changed. */
  update(hass: HomeAssistant, force = false): string | null {
    this.hass = hass;
    if (!this.door) return null;
    const states: States = {};
    let changed = force;
    for (const [role, entityId] of Object.entries(this.door.entities) as Array<[Role, string]>) {
      states[role] = hass.states[entityId];
      if (states[role] !== this._states[role]) changed = true;
    }
    if (!changed) return null;
    const previous = this._states.cover?.state;
    this._states = states;
    this._trackOpenSince(states.cover);
    this._render();
    this.camera?.update(hass);
    const current = states.cover?.state;
    if (previous === undefined || previous === current || current === undefined) return null;
    if (MOVING.has(current)) {
      // A door moving again drops the snapshot that was to show where it stopped.
      clearTimeout(this._settleTimer);
      this._peekToken += 1;
      this._hidePeek();
    }
    if (SETTLED.has(current) && (SETTLED.has(previous) || MOVING.has(previous))) this._afterMove();
    if (this._detailsOpen) this._scheduleActivity(LOGBOOK_DELAY_MS);
    return current;
  }

  tick(): void {
    this._renderTime();
    this.camera?.tick();
  }

  /** When the door opened, or null while it is not open. */
  get openSince(): number | null {
    return this._states.cover?.state === 'open' ? this._openSince : null;
  }

  /**
   * Remember when the door opened. A failed poll makes the door unavailable for a moment and restarts
   * its last_changed time, so an open door keeps the time it opened through unavailable or unknown states.
   */
  private _trackOpenSince(cover: HassEntity | undefined): void {
    const state = cover?.state ?? 'unavailable';
    if (state === 'open') {
      const changed = Date.parse(cover!.last_changed);
      if (Number.isFinite(changed) && (this._openSince === null || changed < this._openSince)) this._openSince = changed;
    } else if (state !== 'unavailable' && state !== 'unknown') {
      this._openSince = null;
    }
  }

  destroy(): void {
    this._observer.disconnect();
    this._clearConfirm();
    for (const timer of [this._settleTimer, this._peekTimer, this._activityTimer, this._checkTimer]) clearTimeout(timer);
    this.scene.destroy();
    this.camera?.destroy();
    this.el.remove();
  }

  /** The door's state in words: Home Assistant's, or how far open a door stopped partway is. */
  private _stateText(): string {
    const { hass } = this;
    const cover = this._states.cover;
    if (!cover) return unavailableText(hass);
    if (stoppedPartway(cover)) {
      const position = coverPosition(cover);
      return position !== null && cover.attributes?.door_state !== 'stopped'
        ? t('door.percent_open', { percent: formatPercent(position, currentLocale()) })
        : t('door.partly_open');
    }
    return formatState(hass, cover);
  }

  private _render(): void {
    const door = this.door!;
    const states = this._states;
    const cover = states.cover;
    const state = cover?.state ?? 'unavailable';
    const available = Boolean(cover) && state !== 'unavailable';
    const partway = stoppedPartway(cover);
    const position = coverPosition(cover);
    const stateText = this._stateText();
    this.el.dataset.state = state;
    this.el.classList.toggle('unavailable', !available);
    this.pill.dataset.state = state;
    this.pillText.textContent = stateText;
    this.status.dataset.state = state;
    this.statusText.textContent = stateText;
    this.offline.hidden = available || this._cameraShown();
    this.offlineText.textContent = stateText;
    this.scene.setState(partway && position === null ? 'stopped' : state, position);
    this.scene.setLight(states.light?.state === 'on');
    this.scene.el.setAttribute('role', 'img');
    this.scene.el.setAttribute('aria-label', `${door.name}: ${stateText}`);

    const camera = this._cameraShown();
    const cameraLabel = camera ? t('door.door_view') : t('door.camera');
    this.cameraButton.hidden = !this.camera;
    this.cameraButton.title = cameraLabel;
    this.cameraButton.setAttribute('aria-label', cameraLabel);
    this.cameraMoreButton.hidden = !(this.compact && this.camera);
    this.cameraMoreButton.title = t('camera.expand');
    this.cameraMoreButton.setAttribute('aria-label', `${t('camera.expand')}: ${door.name}`);

    this._renderTime();
    this._renderCheck();
    this._renderButtons();
    this._renderChips();
    this.detailsLabel.textContent = t('door.details');
    if (this._detailsOpen) this._renderDetails();
  }

  /** "Open for 25 min" for open doors, highlighted once they pass the card's limit. */
  private _renderTime(): void {
    const door = this.door;
    if (!door) return;
    const cover = this._states.cover;
    const changed = cover?.last_changed ? Date.parse(cover.last_changed) : Number.NaN;
    const elapsed = Date.now() - (this.openSince ?? changed);
    let text = door.model ?? '';
    let openFor = false;
    let alert = false;
    if (cover?.state === 'open' && elapsed >= 60000) {
      text = t('door.open_for', { duration: formatDuration(elapsed, currentLocale()) });
      openFor = true;
      const limit = this.host.openWarning;
      alert = limit > 0 && elapsed >= limit * 60000;
    } else if (Number.isFinite(changed)) {
      // Compact cards name the state just before the time, so the time can stand alone.
      const time = relativeTime(changed, currentLocale());
      text = this.compact ? time : t('door.changed', { time });
    }
    this.subtitleText.textContent = text;
    this.subtitle.classList.toggle('alert', alert);
    this.alertIcon.style.display = alert ? '' : 'none';
    // Compact cards have no picture overlay, so they show the state here; the alert icon replaces it.
    this.status.hidden = !this.compact || alert;
    this.statusText.hidden = openFor;
    this.statusSeparator.hidden = openFor || !text;
    this.el.classList.toggle('left-open', alert);
  }

  private _renderCheck(): void {
    const door = this.door!;
    const checked = this._checkedUntil > Date.now();
    this.checkButton.hidden = !canCheck(door);
    this.checkButton.disabled = this._checking || checked || !this._states.cover;
    this.checkButton.classList.toggle('busy', this._checking);
    setIcon(this.checkIcon, checked ? 'mdi:check' : 'mdi:refresh');
    const label = checked ? t('door.checked') : t('door.check');
    this.checkButton.title = label;
    this.checkButton.setAttribute('aria-label', `${label}: ${door.name}`);
  }

  private _renderButtons(): void {
    const cover = this._states.cover;
    const state = cover?.state ?? 'unavailable';
    const available = Boolean(cover) && state !== 'unavailable';
    // A door that can stop gets Stop on the button for the way it's already going.
    const stoppable = available && supportsFeature(cover, COVER_STOP);
    const openAction: Action = stoppable && state === 'opening' ? 'stop' : 'open';
    const closeAction: Action = stoppable && state === 'closing' ? 'stop' : 'close';
    let primary: Action | null = null;
    if (state === 'closed' || state === 'closing') primary = 'open';
    else if (OPEN_STATES.has(state)) primary = 'close';
    // A door stopped partway can still open the rest of the way.
    const canOpen = openAction === 'stop' || !OPEN_STATES.has(state) || stoppedPartway(cover);
    this._renderButton(this.openButton, openAction, available && canOpen, primary === 'open');
    this._renderButton(
      this.closeButton,
      closeAction,
      available && (closeAction === 'stop' || (state !== 'closed' && state !== 'closing')),
      primary === 'close',
    );
    // Only one of the two applies at a time; compact cards show just that one, so its label fits.
    // While a door that can stop moves, both apply: Stop, and the way back.
    const single = this.compact && primary !== null && openAction !== 'stop' && closeAction !== 'stop';
    this.openButton.hidden = single && primary !== 'open';
    this.closeButton.hidden = single && primary !== 'close';

    const light = this._states.light;
    const lightOn = light?.state === 'on';
    this.lightButton.hidden = !this.door?.entities.light;
    this.lightButton.disabled = !light || light.state === 'unavailable' || this._busy === 'light';
    this.lightButton.setAttribute('aria-pressed', String(lightOn));
    this.lightButton.classList.toggle('on', lightOn);
    setIcon(this.lightIcon, lightOn ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline');
    const lightLabel = light ? entityLabel(light, this.door?.name ?? '') || t('door.light') : t('door.light');
    this.lightButton.title = lightLabel;
    this.lightButton.setAttribute('aria-label', lightLabel);
    this.actions.classList.toggle('with-light', !this.lightButton.hidden);
  }

  private _renderButton(button: ActionButton, action: Action, enabled: boolean, primary: boolean): void {
    const confirming = this._confirm?.action === action;
    const busy = this._busy === action;
    button.dataset.action = action;
    button.disabled = !enabled || busy;
    button.classList.toggle('primary', primary && !confirming && action !== 'stop');
    button.classList.toggle('stop', action === 'stop');
    button.classList.toggle('confirming', confirming && enabled);
    button.classList.toggle('busy', busy);
    setIcon(button.iconElement, action === 'stop' ? 'mdi:stop' : action === 'open' ? 'mdi:arrow-up' : 'mdi:arrow-down');
    const text = confirming && enabled ? t('door.confirm') : t(`door.${action}`);
    button.labelElement.textContent = text;
    button.setAttribute('aria-label', `${text}: ${this.door?.name ?? ''}`);
  }

  private _renderChips(): void {
    const { hass } = this;
    const door = this.door!;
    const states = this._states;
    const chips: HTMLElement[] = [];
    const chip = (iconName: string, text: string, tone: string, role: Role, title?: string) =>
      h(
        'button',
        { class: `chip ${tone}`, type: 'button', title: title ?? text, onclick: () => moreInfo(this.host, door.entities[role]) },
        icon(iconName),
        h('span', { text }),
      );
    if (states.obstruction?.state === 'on') chips.push(chip('mdi:alert-octagon-outline', t('door.obstructed'), 'fault', 'obstruction'));
    const remotes = door.entities.remotes ? 'remotes' : 'remotes_state';
    if (remotesOff(states[remotes])) chips.push(chip('mdi:remote-off', t('door.remotes_disabled'), 'remotes', remotes));
    if (states.fault?.state === 'on') {
      const text = t('door.fault', { codes: faultCodes(states.fault) }).trim();
      chips.push(chip('mdi:alert-circle', text, 'fault', 'fault'));
    }
    const battery = states.battery_backup;
    // "none": the opener has no backup battery, so there is nothing to show.
    if (battery && !['unavailable', 'unknown', 'none'].includes(battery.state)) {
      const warning = BATTERY_PROBLEMS.has(battery.state);
      chips.push(
        chip(
          warning ? 'mdi:battery-alert-variant-outline' : 'mdi:car-battery',
          `${t('door.battery')} · ${formatState(hass, battery)}`,
          warning ? 'warning' : 'neutral',
          'battery_backup',
          t('door.battery'),
        ),
      );
    }
    if (states.vehicle_arriving?.state === 'on') chips.push(chip('mdi:car-arrow-right', t('door.vehicle_arriving'), 'remotes', 'vehicle_arriving'));
    else if (states.vehicle_leaving?.state === 'on') chips.push(chip('mdi:car-arrow-left', t('door.vehicle_leaving'), 'remotes', 'vehicle_leaving'));
    else if (states.vehicle?.state === 'on') chips.push(chip('mdi:car', t('door.vehicle'), 'neutral', 'vehicle'));
    if (states.motion?.state === 'on') chips.push(chip('mdi:motion-sensor', t('door.motion'), 'neutral', 'motion'));
    this.chips.replaceChildren(...chips);
    this.chips.hidden = chips.length === 0;
  }

  private _toggleDetails(): void {
    this._detailsOpen = !this._detailsOpen;
    this.detailsToggle.setAttribute('aria-expanded', String(this._detailsOpen));
    this.details.hidden = !this._detailsOpen;
    if (this._detailsOpen) {
      this._renderDetails();
      this._scheduleActivity(0);
    }
  }

  private _renderDetails(): void {
    const { hass } = this;
    const door = this.door!;
    const rows: HTMLElement[] = [];
    for (const [role, iconFor] of DETAILS) {
      const entityId = door.entities[role];
      // The sensor repeats the control's setting: it is listed only where there is no control.
      if (!entityId || (role === 'remotes_state' && door.entities.remotes)) continue;
      const stateObj = this._states[role];
      let value = stateObj ? formatState(hass, stateObj) : unavailableText(hass);
      if (role === 'cover' && stateObj) value = this._stateText();
      if (role === 'fault' && stateObj?.state === 'on' && faultCodes(stateObj)) value = `${value} · ${faultCodes(stateObj)}`;
      rows.push(
        h(
          'button',
          { class: 'detail-row', type: 'button', onclick: () => moreInfo(this.host, entityId) },
          icon(iconFor(stateObj), 'detail-icon'),
          h('span', { class: 'detail-label', text: stateObj ? entityLabel(stateObj, door.name) || entityId : entityId }),
          h('span', { class: 'detail-value', text: value }),
          icon('mdi:chevron-right', 'detail-chevron'),
        ),
      );
    }
    this.detailRows.replaceChildren(...rows);
    this._renderActivity();
  }

  /* -------------------------------------------------------------- recent activity */

  private _scheduleActivity(delay: number): void {
    clearTimeout(this._activityTimer);
    this._activityTimer = setTimeout(() => this._loadActivity(), delay);
  }

  private async _loadActivity(): Promise<void> {
    const { hass } = this;
    if (!this._detailsOpen || !hass || !this.door) return;
    const token = ++this._activityToken;
    let activity: Change[] | null = null;
    const components = (hass.config as { components?: string[] }).components;
    if (components?.includes('logbook')) {
      try {
        const entries = await hass.callWS<LogEntry[]>({
          type: 'logbook/get_events',
          start_time: new Date(Date.now() - ACTIVITY_DAYS * 86400000).toISOString(),
          entity_ids: [this.door.entities.cover],
        });
        activity = summarizeActivity(Array.isArray(entries) ? entries : []);
      } catch {
        // Without the logbook the section stays hidden.
      }
    }
    if (token !== this._activityToken) return;
    this._activity = activity;
    this._renderActivity();
  }

  private _renderActivity(): void {
    const entries = this._activity;
    this.activity.hidden = !entries;
    if (!entries || !this.hass) return;
    const { hass } = this;
    const cover = this._states.cover;
    const locale = currentLocale();
    const timeFormat = hass.locale?.time_format;
    const rows = entries.map((entry) => {
      const name = entry.cause ? causeName(hass, entry.cause) : '';
      const by = name ? t('door.by', { name }) : '';
      return h(
        'li',
        { class: 'activity-row' },
        icon(entry.state === 'open' ? 'mdi:garage-open-variant' : 'mdi:garage-variant', 'activity-icon'),
        h('span', { class: 'activity-state', text: formatState(hass, cover, entry.state) }),
        h('time', { class: 'activity-time', datetime: new Date(entry.time).toISOString(), text: formatEventTime(entry.time, locale, timeFormat) }),
        by ? h('span', { class: 'activity-by', text: by }) : null,
      );
    });
    this.activity.replaceChildren(
      h('h3', { class: 'activity-title', text: t('door.activity') }),
      rows.length ? h('ol', { class: 'activity-list' }, rows) : h('p', { class: 'activity-empty', text: t('door.no_activity') }),
    );
  }

  /* -------------------------------------------------------------- snapshot after a move */

  private _afterMove(): void {
    if (!this.camera?.available) return;
    clearTimeout(this._settleTimer);
    this._settleTimer = setTimeout(() => this._showFreshSnapshot(), SETTLE_MS);
  }

  /** Show a new camera image once a door stops, so you can see where it ended up. */
  private async _showFreshSnapshot(): Promise<void> {
    if (!this.camera || !this.host.isConnected || document.hidden) return;
    if (this._cameraShown()) {
      this.camera.refreshNow();
      return;
    }
    if (!this._onScreen) return;
    const token = this._peekToken;
    const image = await this.camera.snapshot();
    if (token !== this._peekToken || !image || !this.host.isConnected || this._cameraShown()) return;
    image.className = 'peek-image';
    this.peekImage.replaceWith(image);
    this.peekImage = image;
    const label = this.compact ? t('camera.expand') : t('door.camera');
    this.peek.title = label;
    this.peek.setAttribute('aria-label', `${label}: ${this.door?.name ?? ''}`);
    this.peek.hidden = false;
    clearTimeout(this._peekTimer);
    this._peekTimer = setTimeout(() => this._hidePeek(), PEEK_MS);
  }

  private _hidePeek(): void {
    clearTimeout(this._peekTimer);
    this.peek.hidden = true;
  }

  private _openPeek(): void {
    this._hidePeek();
    if (this.compact) moreInfo(this.host, this.door?.entities.camera);
    else this.setView('camera');
  }

  /* -------------------------------------------------------------- commands */

  private async _check(): Promise<void> {
    const door = this.door;
    if (!door || !this.hass || this._checking || this._checkedUntil > Date.now()) return;
    this._checking = true;
    this._renderCheck();
    let checked = false;
    try {
      // ratgdo's Query status asks the opener itself; otherwise the integration polls the door again.
      if (door.entities.query) await this.hass.callService('button', 'press', { entity_id: door.entities.query });
      else await this.hass.callService('homeassistant', 'update_entity', { entity_id: door.entities.cover });
      checked = true;
    } catch (error) {
      toast(this.host, t('door.check_failed', { name: door.name, error: (error as Error)?.message ?? String(error) }));
    }
    this._checking = false;
    if (checked) {
      this._checkedUntil = Date.now() + CHECK_COOLDOWN_MS;
      clearTimeout(this._checkTimer);
      this._checkTimer = setTimeout(() => this._renderCheck(), CHECK_COOLDOWN_MS + 50);
      if (this._cameraShown()) this.camera?.refreshNow();
      haptic('light');
    }
    this._renderCheck();
  }

  private _press(action: Action): void {
    // Stop never waits for a second tap.
    if (action !== 'stop' && this.host.confirmCommands && this._confirm?.action !== action) {
      this._clearConfirm();
      this._confirm = {
        action,
        timer: setTimeout(() => {
          this._confirm = null;
          this._renderButtons();
        }, CONFIRM_MS),
      };
      this._renderButtons();
      haptic('warning');
      return;
    }
    this._clearConfirm();
    void this._run(action);
  }

  private _clearConfirm(): void {
    if (this._confirm) clearTimeout(this._confirm.timer);
    this._confirm = null;
  }

  private async _run(action: Action): Promise<void> {
    const door = this.door;
    if (!door || !this.hass) return;
    this._busy = action;
    this._renderButtons();
    try {
      await this.hass.callService('cover', `${action}_cover`, { entity_id: door.entities.cover });
      haptic('success');
    } catch (error) {
      haptic('failure');
      toast(this.host, (error as Error)?.message || t('door.command_failed', { name: door.name }));
    } finally {
      this._busy = null;
      this._renderButtons();
    }
  }

  private async _toggleLight(): Promise<void> {
    const light = this.door?.entities.light;
    if (!light || !this.hass) return;
    this._busy = 'light';
    this._renderButtons();
    try {
      await this.hass.callService(light.split('.')[0] === 'switch' ? 'switch' : 'light', 'toggle', { entity_id: light });
      haptic('light');
    } catch (error) {
      haptic('failure');
      toast(this.host, (error as Error)?.message || t('door.command_failed', { name: this.door?.name ?? '' }));
    } finally {
      this._busy = null;
      this._renderButtons();
    }
  }
}
