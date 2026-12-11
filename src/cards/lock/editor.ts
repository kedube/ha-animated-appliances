/*
 * Visual editor for the door lock card, carried over from Door Lock Card. It is
 * its own ha-form (the card has more options than the shared editor covers).
 */
import type { HomeAssistant } from '../../ha-types';
import { FINISHES, LOCK_TYPES, drawnAs, normalizeType, type LockType } from './render';
import { DEFAULTS, IMAGE_STATES, LAYOUT_ART_SIZE, cssColor, detectLockType, deviceLock, fire, type LockCardConfig, type LockLayout } from './card';
import { hassLanguage, msg, setLanguage, t } from '../../i18n';

// The form's labels and help, translated where the form asks for them.
const LABELS: Record<string, string> = {
  entity: msg('Lock entity'),
  name: msg('Name'),
  lock_type: msg('Lock model'),
  lock_style: msg('Style'),
  view: msg('View'),
  finish: msg('Finish'),
  color: msg('Custom finish color'),
  layout: msg('Layout'),
  art_size: msg('Lock height (px)'),
  show_indicator: msg('Show status ring'),
  show_name: msg('Show name'),
  show_status: msg('Show lock status'),
  show_battery: msg('Show battery level'),
  battery_entity: msg('Battery entity (auto-detected if empty)'),
  battery_low_threshold: msg('Low battery threshold (%)'),
  show_last_changed: msg('Show last changed'),
  last_changed_format: msg('Last changed format'),
  show_changed_by: msg('Show who/what changed it'),
  show_buttons: msg('Show lock / unlock buttons'),
  confirm: msg('Require confirmation'),
  animation_duration: msg('Animation duration (ms)'),
  animations: msg('Animations'),
  tap_action: msg('Tap action'),
  hold_action: msg('Hold action'),
  double_tap_action: msg('Double tap action'),
  locked_color: msg('Locked color'),
  unlocked_color: msg('Unlocked color'),
  pending_color: msg('Locking / unlocking color'),
  jammed_color: msg('Jammed color'),
  image_transition: msg('Image transition'),
  image_fit: msg('Image fit'),
  locked: msg('Locked image'),
  unlocked: msg('Unlocked image'),
  locking: msg('Locking image (optional)'),
  unlocking: msg('Unlocking image (optional)'),
  jammed: msg('Jammed image (optional)'),
  open: msg('Open image (optional)'),
  opening: msg('Opening image (optional)'),
  unavailable: msg('Unavailable image (optional)'),
  demo: msg('Demo mode (simulated lock)'),
};

const HELPERS: Record<string, string> = {
  images:
    msg('Use your own pictures instead of the built-in lock. Enter a URL or a /local/… path (files in config/www). PNG, JPG, SVG, WebP, animated GIF, MP4 and WebM all work. Missing states fall back to the locked/unlocked image.'),
  battery_entity: msg("Leave empty to find the battery sensor on the lock's device automatically."),
  art_size: msg('Defaults: 190 vertical, 150 horizontal, 60 compact.'),
  animations: msg('Off draws a still picture: the lock turns at once and nothing pulses or shakes.'),
};

const COLOR_KEYS = ['color', 'locked_color', 'unlocked_color', 'pending_color', 'jammed_color'];

const hexToRgb = (hex: unknown): number[] | null => {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex).trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};

// The catalog's labels (render.ts) are marked with msg(); product names aren't, so t() leaves them as they are.
const opts = (obj: Record<string, string | { label: string }>) =>
  Object.entries(obj).map(([value, label]) => ({ value, label: t(typeof label === 'string' ? label : label.label) }));

/** The model the card will draw for this config. */
function typeOf(config: LockCardConfig, hass?: HomeAssistant): LockType {
  const type = normalizeType(config.lock_type);
  if (type) return type;
  // The simulated lock is a Level Lock Pro unless another model is chosen.
  if (config.demo) return 'level_lock_pro';
  return detectLockType(hass, config.entity || deviceLock(hass, config.device));
}

function editorSchema(config: LockCardConfig, hass?: HomeAssistant) {
  const info = LOCK_TYPES[typeOf(config, hass)];
  const styles = opts(info.styles);
  const custom = (config.finish || (cssColor(config.color) ? 'custom' : info.finish)) === 'custom';
  const select = (options: Array<{ value: string; label: string }>) => ({ select: { mode: 'dropdown', options } });
  const bool = { boolean: {} };
  const finishes = Object.fromEntries(Object.entries(FINISHES).map(([k, v]) => [k, v.label ?? k]));
  return [
    { name: 'entity', required: !config.demo && !config.device, selector: { entity: { domain: 'lock' } } },
    { name: 'name', selector: { text: {} } },
    {
      name: 'appearance',
      type: 'expandable',
      flatten: true,
      expanded: true,
      title: t('Lock appearance'),
      icon: 'mdi:lock-smart',
      schema: [
        {
          name: '',
          type: 'grid',
          schema: [
            { name: 'lock_type', selector: select(opts(LOCK_TYPES)) },
            ...(styles.length > 1 ? [{ name: 'lock_style', selector: select(styles) }] : []),
            {
              name: 'view',
              selector: select([
                { value: 'exterior', label: t('Exterior (outside)') },
                { value: 'interior', label: t('Interior (inside)') },
              ]),
            },
            { name: 'finish', selector: select([...opts(finishes), { value: 'custom', label: t('Custom color…') }]) },
          ],
        },
        ...(custom ? [{ name: 'color', selector: { color_rgb: {} } }] : []),
        { name: 'show_indicator', selector: bool },
      ],
    },
    {
      name: 'layout_section',
      type: 'expandable',
      flatten: true,
      title: t('Layout & information'),
      icon: 'mdi:view-dashboard-outline',
      schema: [
        {
          name: '',
          type: 'grid',
          schema: [
            {
              name: 'layout',
              selector: select([
                { value: 'vertical', label: t('Vertical') },
                { value: 'horizontal', label: t('Horizontal') },
                { value: 'compact', label: t('Compact') },
              ]),
            },
            { name: 'art_size', selector: { number: { min: 40, max: 400, step: 5, mode: 'box', unit_of_measurement: 'px' } } },
            { name: 'show_name', selector: bool },
            { name: 'show_status', selector: bool },
            { name: 'show_last_changed', selector: bool },
            { name: 'show_changed_by', selector: bool },
            {
              name: 'last_changed_format',
              selector: select([
                { value: 'relative', label: t('Relative (5 minutes ago)') },
                { value: 'absolute', label: t('Time (3:42 PM)') },
                { value: 'both', label: t('Both') },
              ]),
            },
            { name: 'show_buttons', selector: bool },
            { name: 'show_battery', selector: bool },
            { name: 'battery_low_threshold', selector: { number: { min: 1, max: 99, mode: 'box', unit_of_measurement: '%' } } },
          ],
        },
        { name: 'battery_entity', selector: { entity: { domain: ['sensor', 'binary_sensor'], device_class: 'battery' } } },
      ],
    },
    {
      name: 'colors_section',
      type: 'expandable',
      flatten: true,
      title: t('Status colors'),
      icon: 'mdi:palette-outline',
      schema: [
        {
          name: '',
          type: 'grid',
          schema: [
            { name: 'locked_color', selector: { color_rgb: {} } },
            { name: 'unlocked_color', selector: { color_rgb: {} } },
            { name: 'pending_color', selector: { color_rgb: {} } },
            { name: 'jammed_color', selector: { color_rgb: {} } },
          ],
        },
      ],
    },
    {
      name: 'behavior_section',
      type: 'expandable',
      flatten: true,
      title: t('Interactions & animation'),
      icon: 'mdi:gesture-tap',
      schema: [
        {
          name: '',
          type: 'grid',
          schema: [
            {
              name: 'confirm',
              selector: select([
                { value: 'none', label: t('Never') },
                { value: 'unlock', label: t('Before unlocking') },
                { value: 'lock', label: t('Before locking') },
                { value: 'both', label: t('Always') },
              ]),
            },
            { name: 'animation_duration', selector: { number: { min: 0, max: 3000, step: 50, mode: 'box', unit_of_measurement: 'ms' } } },
            { name: 'animations', selector: bool },
          ],
        },
        { name: 'tap_action', selector: { ui_action: { default_action: 'toggle' } } },
        { name: 'hold_action', selector: { ui_action: { default_action: 'more-info' } } },
        { name: 'double_tap_action', selector: { ui_action: { default_action: 'none' } } },
      ],
    },
    {
      name: 'images_section',
      type: 'expandable',
      flatten: true,
      title: t('Custom images'),
      icon: 'mdi:image-multiple-outline',
      schema: [
        {
          name: 'images',
          type: 'expandable',
          expanded: true,
          title: t('Image per state'),
          schema: IMAGE_STATES.map((s) => ({ name: s, selector: { text: {} } })),
        },
        {
          name: '',
          type: 'grid',
          schema: [
            {
              name: 'image_transition',
              selector: select([
                { value: 'fade', label: t('Cross-fade') },
                { value: 'slide', label: t('Slide') },
                { value: 'zoom', label: t('Zoom') },
                { value: 'flip', label: t('Flip') },
                { value: 'none', label: t('None') },
              ]),
            },
            {
              name: 'image_fit',
              selector: select([
                { value: 'contain', label: t('Contain') },
                { value: 'cover', label: t('Cover') },
                { value: 'fill', label: t('Stretch') },
                { value: 'scale-down', label: t('Scale down') },
              ]),
            },
          ],
        },
      ],
    },
    { name: 'demo', selector: bool },
  ];
}

function editorDefaults(config: LockCardConfig, hass?: HomeAssistant): Record<string, unknown> {
  const type = typeOf(config, hass);
  const info = LOCK_TYPES[type];
  const layout = (config.layout || DEFAULTS.layout) as LockLayout;
  return {
    ...DEFAULTS,
    animations: true,
    demo: false,
    lock_type: type,
    lock_style: Object.keys(info.styles)[0],
    view: info.view,
    finish: cssColor(config.color) ? 'custom' : info.finish,
    art_size: LAYOUT_ART_SIZE[layout] || LAYOUT_ART_SIZE.vertical,
  };
}

export class DoorLockCardEditor extends HTMLElement {
  private _config?: LockCardConfig;
  private _hass?: HomeAssistant;
  private _form?: HTMLElement & Record<string, any>;
  /** The language the form was last built in (Home Assistant's code for it). */
  private _language?: string;

  setConfig(config: LockCardConfig): void {
    this._config = { ...config };
    this._render();
  }

  set hass(hass: HomeAssistant) {
    this._hass = hass;
    // A new language rebuilds the form: its options and section titles are words.
    if (this._form && hassLanguage(hass) === this._language) this._form.hass = hass;
    else this._render();
  }

  connectedCallback(): void {
    this._render();
  }

  /** Home Assistant loads ha-form lazily; ask a built-in card's editor to bring it in. */
  private async _loadForm(): Promise<void> {
    if (customElements.get('ha-form') || this._loading) return;
    this._loading = true;
    try {
      const helpers = await (window as any).loadCardHelpers?.();
      const card = await helpers?.createCardElement({ type: 'tile', entity: 'sun.sun' });
      await card?.constructor?.getConfigElement?.();
    } catch {
      /* ignore – the form usually loads with the dialog anyway */
    }
    await Promise.race([customElements.whenDefined('ha-form'), new Promise((r) => setTimeout(r, 5000))]);
    this._loading = false;
    this._render();
  }

  private _loading = false;

  private _render(): void {
    if (!this._config || !this._hass) return;
    this._language = hassLanguage(this._hass);
    setLanguage(this._language);
    if (!customElements.get('ha-form')) {
      void this._loadForm();
      return;
    }
    if (!this._form) {
      const form = document.createElement('ha-form') as HTMLElement & Record<string, any>;
      form.computeLabel = (s: { name: string; title?: string }) => (LABELS[s.name] ? t(LABELS[s.name]) : s.title || s.name);
      form.computeHelper = (s: { name: string }) => (HELPERS[s.name] ? t(HELPERS[s.name]) : undefined);
      form.addEventListener('value-changed', (ev) => this._changed(ev as CustomEvent));
      this.appendChild(form);
      this._form = form;
    }
    const defaults = editorDefaults(this._config, this._hass);
    const data: Record<string, any> = { ...defaults, ...this._config };
    // HA's color picker only understands [r, g, b]. Convert hex strings and
    // hide anything else (CSS variables, named colors) so it can't break the
    // form; hidden values are preserved because _changed merges onto the config.
    for (const k of COLOR_KEYS) {
      if (typeof data[k] === 'string') {
        const rgb = hexToRgb(data[k]);
        if (rgb) data[k] = rgb;
        else delete data[k];
      }
    }
    this._form.hass = this._hass;
    this._form.data = data;
    this._form.schema = editorSchema(this._config, this._hass);
  }

  private _changed(ev: CustomEvent): void {
    ev.stopPropagation();
    const config = this._config!;
    const value: LockCardConfig = { ...config, ...ev.detail.value };
    // Picking a real lock ends the simulation.
    if (value.demo && value.entity && value.entity !== config.entity) delete value.demo;
    const prevType = typeOf(config, this._hass);
    const nextType = normalizeType(value.lock_type) || prevType;
    // Switching models resets model-specific choices to that model's defaults (not between the
    // Level Lock Pro and Lock+, which look the same).
    if (drawnAs(nextType) !== drawnAs(prevType)) {
      delete value.lock_style;
      delete value.view;
      if (!cssColor(value.color)) delete value.finish;
    }
    if (value.finish && value.finish !== 'custom') delete value.color;
    const defaults = editorDefaults({ ...value, lock_type: nextType }, this._hass);
    const keep = new Set(['type', 'entity', 'lock_type']);
    for (const [k, v] of Object.entries(value)) {
      if (keep.has(k)) continue;
      const empty = v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length);
      if (empty || (k in defaults && defaults[k] === v && !(k in config && config[k] === v))) delete value[k];
    }
    if (value.images && typeof value.images === 'object') {
      const imgs = Object.fromEntries(Object.entries(value.images).filter(([, v]) => typeof v === 'string' && v.trim()));
      if (Object.keys(imgs).length) value.images = imgs;
      else delete value.images;
    }
    this._config = value;
    fire(this, 'config-changed', { config: value });
    this._render();
  }
}
