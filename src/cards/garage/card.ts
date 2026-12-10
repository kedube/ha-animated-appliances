/**
 * Garage door card, carried over from the MyQ integration's dashboard card and made to work with
 * any garage door: MyQ, ratgdo and Konnected's blaQ on ESPHome, or any other cover.
 *
 *   type: custom:garage-door-card
 *   entity: cover.garage_door
 *
 * The door's light, remote lockout, obstruction and motion sensors, cycle count, vehicle sensors
 * and camera are found from the cover's device (and a camera from the door's area); the card's
 * options name any that aren't. The door's look (style, color, windows, trim) is set in the card
 * editor and kept in the card's config, where the MyQ card kept it in the integration.
 */
import type { HomeAssistant } from '../../ha-types';
import { DemoHass } from '../../shared/demo';
import { configuredCover, discoverDoor, garageCovers, type DiscoveryConfig, type DoorInfo } from './discovery';
import { DEFAULT_OPEN_WARNING, DoorCard, type DoorCardHost } from './door-card';
import { h, icon } from './dom';
import { GARAGE_DEVICE, MYQ_COVER, myqFixture, ratgdoFixture } from './fixture';
import { setLanguage, t } from './i18n';
import type { Appearance } from './scene';
import { cardStyles } from './styles';

export const CARD_TYPE = 'garage-door-card';
const TICK_MS = 30000;

export interface GarageDoorCardConfig extends DiscoveryConfig {
  type?: string;
  /** A short row with the door picture beside the controls. */
  compact?: boolean;
  /** Doors move only after a second tap. */
  confirm?: boolean;
  /** Minutes before an open door is highlighted; 0 turns it off. */
  open_warning?: number;
  /** Seconds between camera snapshots. */
  camera_refresh?: number;
  /** The door's look: width, style, color, windows, glass, hardware, trim. */
  appearance?: Partial<Appearance>;
  /** A simulated door (a ratgdo with its garage camera, or `myq` for a MyQ opener). */
  demo?: boolean | 'myq';
}

export class GarageDoorCard extends HTMLElement implements DoorCardHost {
  private _config?: GarageDoorCardConfig;
  private _liveHass?: HomeAssistant;
  private _demo?: DemoHass;
  private _demoHass?: HomeAssistant;
  private _demoUnsub?: () => void;
  private _card: DoorCard | null = null;
  private _language?: string;
  private _timer?: ReturnType<typeof setInterval>;
  private readonly _content: HTMLDivElement;
  /** The registries and config the door was found from, so it's found again only when they change. */
  private _found: { entities: unknown; devices: unknown; config: unknown; cover: string; present: boolean; door: DoorInfo } | null = null;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    this._content = h('div', { class: 'card-root' });
    root.append(h('style', { text: cardStyles }), this._content);
    // A simulated door has no entities in Home Assistant to open a dialog for.
    this.addEventListener('hass-more-info', (event) => {
      if (this._demo) event.stopPropagation();
    });
  }

  static getConfigElement(): HTMLElement {
    return document.createElement(`${CARD_TYPE}-editor`);
  }

  static getStubConfig(hass?: HomeAssistant): GarageDoorCardConfig {
    const cover = garageCovers(hass)[0];
    return cover ? { entity: cover } : { demo: true };
  }

  setConfig(config: GarageDoorCardConfig): void {
    if (!config || typeof config !== 'object') throw new Error(t('card.choose'));
    const entity = config.entity ?? '';
    if (typeof entity !== 'string' || (entity && !entity.startsWith('cover.'))) throw new Error(t('card.choose'));
    if (config.appearance !== undefined && (typeof config.appearance !== 'object' || config.appearance === null)) {
      throw new Error('appearance must be a mapping, e.g. appearance: { style: carriage, color: walnut }');
    }
    if (config.entities !== undefined && (typeof config.entities !== 'object' || config.entities === null)) {
      throw new Error('entities must be a mapping of roles to entity IDs, e.g. entities: { motion: binary_sensor.garage_motion }');
    }
    const demoChanged = String(config.demo ?? false) !== String(this._config?.demo ?? false);
    this._config = { ...config };
    this._found = null;
    if (demoChanged) this._setupDemo();
    this._render();
  }

  set hass(hass: HomeAssistant) {
    this._liveHass = hass;
    if (this._demo) {
      // The simulation follows the dashboard's theme.
      const dark = Boolean(hass.themes?.darkMode);
      if (dark !== this._demo.darkMode) this._demo.setDarkMode(dark);
      return;
    }
    this._apply(hass);
  }

  get hass(): HomeAssistant | undefined {
    return this._demo ? this._demoHass : this._liveHass;
  }

  connectedCallback(): void {
    clearInterval(this._timer);
    this._timer = setInterval(() => this._card?.tick(), TICK_MS);
    if (this._demo && !this._demoUnsub) this._subscribeDemo();
    this._card?.setActive(true);
    this._render();
  }

  disconnectedCallback(): void {
    clearInterval(this._timer);
    this._timer = undefined;
    this._demoUnsub?.();
    this._demoUnsub = undefined;
    this._card?.setActive(false);
  }

  getCardSize(): number {
    return this._config?.compact ? 3 : 8;
  }

  getGridOptions(): Record<string, number> {
    return { columns: 12, min_columns: 6 };
  }

  /* -------------------------------------------------------------- host interface for DoorCard */

  get confirmCommands(): boolean {
    return Boolean(this._config?.confirm);
  }

  get openWarning(): number {
    const minutes = Number(this._config?.open_warning);
    return this._config?.open_warning !== undefined && Number.isFinite(minutes) && minutes >= 0 ? minutes : DEFAULT_OPEN_WARNING;
  }

  /* -------------------------------------------------------------- demo mode */

  private _setupDemo(): void {
    this._demoUnsub?.();
    this._demoUnsub = undefined;
    this._demo = undefined;
    this._demoHass = undefined;
    const demo = this._config?.demo;
    if (!demo) {
      if (this._liveHass) this._apply(this._liveHass);
      return;
    }
    this._demo = new DemoHass().add(demo === 'myq' ? myqFixture() : ratgdoFixture());
    this._demo.darkMode = Boolean(this._liveHass?.themes?.darkMode);
    this._demoHass = this._demo.snapshot();
    if (this.isConnected) this._subscribeDemo();
  }

  private _subscribeDemo(): void {
    const demo = this._demo;
    if (!demo) return;
    this._demoUnsub = demo.subscribe((snap) => {
      if (this._demo !== demo) return;
      this._demoHass = snap;
      this._apply(snap);
    });
  }

  /** The config the door is found from: a simulated door is the fixture's own. */
  private _doorConfig(): GarageDoorCardConfig {
    const config = this._config ?? {};
    if (!this._demo) return config;
    const { entity: _entity, device: _device, ...rest } = config;
    return config.demo === 'myq' ? { ...rest, entity: MYQ_COVER } : { ...rest, device: GARAGE_DEVICE };
  }

  /* -------------------------------------------------------------- rendering */

  private _apply(hass: HomeAssistant): void {
    // A simulated door still speaks the dashboard's language.
    const source = this._liveHass ?? hass;
    const language = source.locale?.language ?? source.language ?? 'en';
    if (language !== this._language) {
      this._language = language;
      setLanguage(language);
      this._found = null;
      this._card?.destroy();
      this._card = null;
    }
    this.toggleAttribute('dark', Boolean(hass.themes?.darkMode));
    this._render();
  }

  private _render(): void {
    const hass = this.hass;
    const config = this._config;
    if (!config || !hass) return;
    // The strings are shared by every card on the page; set this card's language before rendering.
    if (this._language) setLanguage(this._language);
    const doorConfig = this._doorConfig();
    const cover = configuredCover(hass, doorConfig);
    if (!cover) {
      this._message('mdi:garage-variant', t('card.choose'));
      return;
    }
    const present = Boolean(hass.states[cover]);
    if (!present && !hass.entities?.[cover]) {
      this._message('mdi:garage-alert-variant', t('card.not_found', { entity: cover }));
      return;
    }
    const found = this._found;
    let door: DoorInfo;
    if (
      found &&
      found.entities === hass.entities &&
      found.devices === hass.devices &&
      found.config === config &&
      found.cover === cover &&
      found.present === present
    ) {
      door = found.door;
    } else {
      door = discoverDoor(hass, cover, doorConfig);
      this._found = { entities: hass.entities, devices: hass.devices, config, cover, present, door };
    }
    // Another door gets a new DoorCard, so a pending confirmation, activity, or camera image cannot carry over.
    const sameDoor = this._card?.door && this._card.door.entities.cover === door.entities.cover;
    if (this._card && !sameDoor) {
      this._card.destroy();
      this._card = null;
    }
    const fresh = !this._card;
    this._card ??= new DoorCard(this);
    if (fresh || found?.door !== door) {
      const refresh = Number(config.camera_refresh);
      this._card.hass = hass;
      this._card.setDoor(door, config.appearance, Number.isFinite(refresh) && refresh > 0 ? Math.max(1, refresh) * 1000 : undefined);
      this._card.setCompact(Boolean(config.compact));
      if (this._content.firstChild !== this._card.el) this._content.replaceChildren(this._card.el);
      this._card.setActive(this.isConnected);
      this._card.update(hass, true);
    } else {
      this._card.update(hass);
    }
  }

  private _message(iconName: string, message: string): void {
    this._card?.destroy();
    this._card = null;
    this._content.replaceChildren(h('div', { class: 'card-message' }, icon(iconName), h('span', { text: message })));
  }
}
