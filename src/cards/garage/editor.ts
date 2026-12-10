/**
 * Visual editor for the garage door card: the door and its entities in an ha-form, then the
 * door's look, with the controls of the MyQ card's Customize dialog and a live preview. The look
 * is saved in the card's `appearance`, keeping only what differs from the default door.
 */
import type { HomeAssistant } from '../../ha-types';
import type { GarageDoorCardConfig } from './card';
import { configuredCover, discoverDoor } from './discovery';
import { DEFAULT_OPEN_WARNING } from './door-card';
import { fire, h, icon } from './dom';
import { setLanguage, t } from './i18n';
import {
  DEFAULT_APPEARANCE,
  DOOR_COLORS,
  DoorScene,
  GLASS,
  HARDWARE_STYLES,
  STYLE_WINDOWS,
  STYLES,
  TRIM_COLORS,
  WIDTHS,
  doorThumbnail,
  normalizeAppearance,
  type Appearance,
} from './scene';
import { editorStyles } from './styles';

type Form = HTMLElement & Record<string, any>;
type Option = [value: string, label: string];

const LABELS: Record<string, string> = {
  entity: 'card.entity',
  name: 'editor.name',
  camera: 'editor.camera',
  light: 'door.light',
  compact: 'card.compact',
  confirm: 'settings.confirm',
  open_warning: 'settings.open_warning',
  talk: 'editor.talk',
  demo: 'editor.demo',
};
const HELPERS: Record<string, string> = {
  camera: 'editor.camera_help',
  light: 'editor.light_help',
  confirm: 'settings.confirm_help',
  open_warning: 'editor.open_warning_help',
  talk: 'editor.talk_help',
};
/** Options that may be cleared: an empty one is left out of the config. */
const CLEARABLE = ['entity', 'name', 'camera', 'light'];

function field(label: string, ...content: Node[]): HTMLElement {
  return h('div', { class: 'field' }, h('div', { class: 'field-label', text: label }), ...content);
}

function segmented(label: string, options: Option[], selected: string, onSelect: (value: string) => void, key: string): HTMLElement {
  return h(
    'div',
    { class: 'segmented', role: 'group', 'aria-label': label },
    options.map(([value, text]) =>
      h('button', {
        class: 'segment',
        type: 'button',
        text,
        'aria-pressed': String(value === selected),
        dataset: { focus: `${key}:${value}` },
        onclick: () => onSelect(value),
      }),
    ),
  );
}

function swatch(color: string, label: string, selected: boolean, onSelect: () => void, key: string, wood = false): HTMLElement {
  return h('button', {
    class: `swatch${wood ? ' wood' : ''}`,
    type: 'button',
    title: label,
    'aria-label': label,
    'aria-pressed': String(selected),
    style: { '--swatch': color },
    dataset: { focus: `${key}:${color}` },
    onclick: onSelect,
  });
}

/** The look as the config keeps it: only what differs from the default door, or nothing. */
function storedAppearance(look: Appearance): Partial<Appearance> | undefined {
  const diff: Partial<Record<keyof Appearance, unknown>> = {};
  for (const key of Object.keys(look) as Array<keyof Appearance>) {
    if (look[key] !== DEFAULT_APPEARANCE[key]) diff[key] = look[key];
  }
  return Object.keys(diff).length ? (diff as Partial<Appearance>) : undefined;
}

export class GarageDoorCardEditor extends HTMLElement {
  private _config?: GarageDoorCardConfig;
  private _hass?: HomeAssistant;
  private _form?: Form;
  private _loading = false;
  private _previewOpen = false;
  private _previewLight = false;
  private readonly _scene = new DoorScene();
  private readonly _formSlot: HTMLDivElement;
  private readonly _look: HTMLElement;
  private readonly _previewFrame: HTMLDivElement;
  private readonly _previewControls: HTMLDivElement;
  private readonly _controls: HTMLDivElement;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    this._formSlot = h('div', { class: 'form' });
    this._previewFrame = h('div', { class: 'preview-frame' }, this._scene.el);
    this._previewControls = h('div', { class: 'preview-controls' });
    this._controls = h('div', { class: 'look-controls' });
    this._look = h('section', { class: 'look' }, h('h3', { class: 'look-title' }), h('div', {}, this._previewFrame, this._previewControls), this._controls);
    root.append(h('style', { text: editorStyles }), this._formSlot, this._look);
  }

  setConfig(config: GarageDoorCardConfig): void {
    this._config = { ...config };
    this._render();
  }

  set hass(hass: HomeAssistant) {
    const first = !this._hass;
    this._hass = hass;
    this.toggleAttribute('dark', Boolean(hass.themes?.darkMode));
    if (this._form) this._form.hass = hass;
    if (first || !this._form) this._render();
  }

  connectedCallback(): void {
    this._render();
  }

  /** Home Assistant loads ha-form lazily; ask a built-in card's editor to bring it in. */
  private async _loadForm(): Promise<void> {
    if (customElements.get('ha-form') || this._loading) return;
    this._loading = true;
    try {
      const helpers = await (window as unknown as { loadCardHelpers?: () => Promise<any> }).loadCardHelpers?.();
      const card = await helpers?.createCardElement({ type: 'tile', entity: 'sun.sun' });
      await card?.constructor?.getConfigElement?.();
    } catch {
      // The form usually loads with the dialog anyway.
    }
    await Promise.race([customElements.whenDefined('ha-form'), new Promise((resolve) => setTimeout(resolve, 5000))]);
    this._loading = false;
    this._render();
  }

  private _render(): void {
    const config = this._config;
    const hass = this._hass;
    if (!config || !hass) return;
    setLanguage(hass.locale?.language ?? hass.language);
    this._renderForm(config, hass);
    this._renderLook();
  }

  /* -------------------------------------------------------------- entities and options */

  /** Whether the door has a camera, named or found, and whether it talks without being asked to. */
  private _camera(config: GarageDoorCardConfig, hass: HomeAssistant): { camera: boolean; talks: boolean } {
    const cover = configuredCover(hass, config);
    if (!cover || !hass.states[cover]) return { camera: Boolean(config.camera) && config.camera !== 'none', talks: false };
    const door = discoverDoor(hass, cover, { ...config, talk: undefined });
    return { camera: Boolean(door.entities.camera), talks: door.talk !== null };
  }

  private _renderForm(config: GarageDoorCardConfig, hass: HomeAssistant): void {
    if (!customElements.get('ha-form')) {
      void this._loadForm();
      return;
    }
    if (!this._form) {
      const form = document.createElement('ha-form') as Form;
      form.computeLabel = (schema: { name: string }) => (LABELS[schema.name] ? t(LABELS[schema.name]) : schema.name);
      form.computeHelper = (schema: { name: string }) => (HELPERS[schema.name] ? t(HELPERS[schema.name]) : undefined);
      form.addEventListener('value-changed', (event) => this._changed((event as CustomEvent).detail.value));
      this._formSlot.append(form);
      this._form = form;
    }
    const { camera, talks } = this._camera(config, hass);
    const data: Record<string, unknown> = {
      ...config,
      compact: Boolean(config.compact),
      confirm: Boolean(config.confirm),
      open_warning: config.open_warning ?? DEFAULT_OPEN_WARNING,
      talk: config.talk ?? talks,
      demo: Boolean(config.demo),
    };
    // A role turned off (camera: none, or false in YAML) shows as "none", which clearing turns back on.
    for (const key of ['camera', 'light'] as const) {
      if (config[key] === false || config[key] === null) data[key] = 'none';
    }
    const bool = { boolean: {} };
    this._form.hass = hass;
    this._form.data = data;
    this._form.schema = [
      { name: 'entity', required: !config.demo && !config.device, selector: { entity: { domain: 'cover' } } },
      { name: 'name', selector: { text: {} } },
      {
        name: '',
        type: 'grid',
        schema: [
          { name: 'camera', selector: { entity: { domain: 'camera' } } },
          { name: 'light', selector: { entity: { domain: ['light', 'switch'] } } },
        ],
      },
      {
        name: '',
        type: 'grid',
        schema: [
          { name: 'compact', selector: bool },
          { name: 'confirm', selector: bool },
          { name: 'open_warning', selector: { number: { min: 0, max: 1440, step: 5, mode: 'box', unit_of_measurement: 'min' } } },
          ...(camera ? [{ name: 'talk', selector: bool }] : []),
        ],
      },
      ...(config.demo ? [{ name: 'demo', selector: bool }] : []),
    ];
  }

  private _changed(next: Record<string, unknown>): void {
    const config = this._config!;
    const hass = this._hass!;
    const value: Record<string, unknown> = { ...config, ...next };
    for (const key of CLEARABLE) {
      const v = value[key];
      if (v === undefined || v === null || (typeof v === 'string' && !v.trim())) delete value[key];
    }
    // Picking a real door ends the simulation; so does turning it off.
    if (value.entity && value.entity !== config.entity) {
      delete value.demo;
      delete value.device;
    }
    if (!value.demo) delete value.demo;
    // Defaults stay out of the config, unless the config already said so.
    const { talks } = this._camera(value as GarageDoorCardConfig, hass);
    const defaults: Record<string, unknown> = { compact: false, confirm: false, open_warning: DEFAULT_OPEN_WARNING, talk: talks };
    for (const [key, fallback] of Object.entries(defaults)) {
      if (value[key] === fallback && config[key as keyof GarageDoorCardConfig] === undefined) delete value[key];
    }
    if (value.talk !== undefined && !this._camera(value as GarageDoorCardConfig, hass).camera) delete value.talk;
    this._commit(value as GarageDoorCardConfig);
  }

  private _commit(config: GarageDoorCardConfig): void {
    this._config = config;
    fire(this, 'config-changed', { config });
    this._render();
  }

  /* -------------------------------------------------------------- the door's look */

  private _appearance(): Appearance {
    return normalizeAppearance(this._config?.appearance);
  }

  private _setLook(changes: Partial<Appearance> | null): void {
    const look = changes ? normalizeAppearance({ ...this._appearance(), ...changes }) : normalizeAppearance(undefined);
    const config = { ...this._config! };
    const stored = storedAppearance(look);
    if (stored) config.appearance = stored;
    else delete config.appearance;
    this._commit(config);
  }

  private _renderPreview(look: Appearance): void {
    this._scene.setAppearance(look);
    this._scene.setState(this._previewOpen ? 'open' : 'closed');
    this._scene.setLight(this._previewLight);
    this._previewFrame.dataset.width = look.width;
  }

  private _renderLook(): void {
    const focused = (this.shadowRoot!.activeElement as HTMLElement | null)?.dataset?.focus;
    const look = this._appearance();
    (this._look.firstElementChild as HTMLElement).textContent = t('door.customize');
    this._renderPreview(look);
    this._previewControls.replaceChildren(
      segmented(
        t('customize.preview'),
        [
          ['closed', t('customize.preview_closed')],
          ['open', t('customize.preview_open')],
        ],
        this._previewOpen ? 'open' : 'closed',
        (value) => {
          this._previewOpen = value === 'open';
          this._renderLook();
        },
        'preview',
      ),
      h(
        'button',
        {
          class: 'segment-toggle',
          type: 'button',
          'aria-pressed': String(this._previewLight),
          dataset: { focus: 'preview:light' },
          onclick: () => {
            this._previewLight = !this._previewLight;
            this._renderLook();
          },
        },
        icon(this._previewLight ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline'),
        h('span', { text: t('customize.preview_light') }),
      ),
    );

    const sections: Node[] = [
      field(
        t('customize.size'),
        segmented(
          t('customize.size'),
          WIDTHS.map((width): Option => [width, t(`width.${width}`)]),
          look.width,
          (width) => this._setLook({ width }),
          'width',
        ),
      ),
      field(
        t('customize.style'),
        h(
          'div',
          { class: 'tiles' },
          STYLES.map((style) =>
            h(
              'button',
              {
                class: 'tile',
                type: 'button',
                'aria-pressed': String(style === look.style),
                dataset: { focus: `style:${style}` },
                onclick: () => this._setLook({ style }),
              },
              h('span', { class: 'tile-art' }, h('img', { src: doorThumbnail({ ...look, style, width: 'single' }), alt: '', draggable: 'false' })),
              h('span', { class: 'tile-label', text: t(`style.${style}`) }),
            ),
          ),
        ),
      ),
      field(t('customize.color'), this._colorPicker(look)),
    ];
    const windows = STYLE_WINDOWS[look.style];
    if (windows.length) {
      sections.push(
        field(
          t('customize.windows'),
          segmented(
            t('customize.windows'),
            windows.map((value): Option => [value, t(`windows.${value}`)]),
            look.windows,
            (value) => this._setLook({ windows: value }),
            'windows',
          ),
        ),
      );
    }
    if (look.style === 'glass' || look.windows !== 'none') {
      sections.push(
        field(
          t('customize.glass'),
          segmented(
            t('customize.glass'),
            GLASS.map((value): Option => [value, t(`glass.${value}`)]),
            look.glass,
            (glass) => this._setLook({ glass }),
            'glass',
          ),
        ),
      );
    }
    if (HARDWARE_STYLES.includes(look.style)) {
      sections.push(this._switch(t('customize.hardware'), look.hardware, (hardware) => this._setLook({ hardware }), 'hardware'));
    }
    sections.push(
      field(
        t('customize.trim'),
        h(
          'div',
          { class: 'swatches' },
          TRIM_COLORS.map((color) => swatch(color.hex, t(`color.${color.id}`), color.id === look.trim, () => this._setLook({ trim: color.id }), 'trim')),
        ),
      ),
      h('button', {
        class: 'text-button',
        type: 'button',
        text: t('customize.reset'),
        disabled: !this._config?.appearance,
        dataset: { focus: 'reset' },
        onclick: () => this._setLook(null),
      }),
    );
    this._controls.replaceChildren(...sections);
    if (focused) (this.shadowRoot!.querySelector(`[data-focus="${CSS.escape(focused)}"]`) as HTMLElement | null)?.focus();
  }

  private _colorPicker(look: Appearance): HTMLElement {
    const group = (label: string, colors: typeof DOOR_COLORS, extra?: Node) =>
      h(
        'div',
        { class: 'swatch-group' },
        h('div', { class: 'swatch-group-label', text: label }),
        h(
          'div',
          { class: 'swatches' },
          colors.map((color) =>
            swatch(color.hex, t(`color.${color.id}`), color.id === look.color, () => this._setLook({ color: color.id }), 'color', color.finish === 'wood'),
          ),
          extra ?? null,
        ),
      );
    const custom = look.color.startsWith('#');
    const input = h('input', {
      type: 'color',
      value: custom ? look.color : '#7a8590',
      'aria-label': t('customize.custom_color'),
      dataset: { focus: 'color:custom' },
    });
    const customSwatch = h(
      'label',
      {
        class: `swatch custom${custom ? ' filled' : ''}`,
        title: t('customize.custom_color'),
        'aria-pressed': String(custom),
        style: custom ? { '--swatch': look.color } : {},
      },
      input,
      icon('mdi:eyedropper-variant'),
    );
    // While the native picker is open, update only the preview: re-rendering would replace the
    // input and close the picker. The config changes once a color is chosen.
    input.addEventListener('input', () => {
      const color = input.value.toLowerCase();
      customSwatch.classList.add('filled');
      customSwatch.style.setProperty('--swatch', color);
      this._renderPreview(normalizeAppearance({ ...this._appearance(), color }));
    });
    input.addEventListener('change', () => this._setLook({ color: input.value.toLowerCase() }));
    return h(
      'div',
      { class: 'color-picker' },
      group(
        t('customize.painted'),
        DOOR_COLORS.filter((color) => color.finish !== 'wood'),
      ),
      group(
        t('customize.wood'),
        DOOR_COLORS.filter((color) => color.finish === 'wood'),
        customSwatch,
      ),
    );
  }

  private _switch(label: string, checked: boolean, onChange: (checked: boolean) => void, key: string): HTMLElement {
    const input = h('input', { class: 'switch', type: 'checkbox', role: 'switch', dataset: { focus: key } });
    input.checked = checked;
    input.addEventListener('change', () => onChange(input.checked));
    return h('label', { class: 'switch-row' }, h('span', { class: 'switch-text' }, h('span', { text: label })), input);
  }
}
