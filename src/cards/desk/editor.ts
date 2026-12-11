import { LitElement, css, html, nothing } from 'lit';
import { fromFormData, toFormData } from './editor-data';
import type { FormData } from './editor-data';
import { DESKTOP_PRESETS, FRAME_PRESETS } from './scene/materials';
import type { HomeAssistant, StandingDeskCardConfig } from './types';
import { hassLanguage, setLanguage, t, th, tx } from '../../i18n';

const options = (entries: [string, string][]) => entries.map(([value, label]) => ({ value, label }));
const select = (entries: [string, string][]) => ({ select: { mode: 'dropdown', options: options(entries) } });
const inches = (min: number, max: number, step: number) => ({
  number: { min, max, step, mode: 'box', unit_of_measurement: 'in' },
});

/** The form, in the user's language: built each time it's drawn. */
function schema(data: FormData) {
  const desktopStyles: [string, string][] = [
    ...Object.entries(DESKTOP_PRESETS).map(([key, preset]): [string, string] => [key, t(preset.label)]),
    ['custom', t('Custom color')],
  ];
  const frameStyles: [string, string][] = [
    ...Object.entries(FRAME_PRESETS).map(([key, preset]): [string, string] => [key, t(preset.label)]),
    ['custom', t('Custom color')],
  ];
  return [
    { name: 'device', selector: { device: { filter: { integration: 'esphome' } } } },
    {
      type: 'grid',
      name: '',
      schema: [
        { name: 'name', selector: { text: {} } },
        { name: 'presets', selector: select([['2', '2'], ['3', '3'], ['4', '4']]) },
        { name: 'unit', selector: select([['auto', t('Automatic')], ['in', t('Inches')], ['cm', t('Centimeters')]]) },
      ],
    },
    {
      type: 'expandable',
      name: '',
      flatten: true,
      title: t('Desktop'),
      icon: 'mdi:desk',
      schema: [
        { name: 'desktop_style', selector: select(desktopStyles) },
        ...(data.desktop_style === 'custom'
          ? [
              {
                type: 'grid',
                name: '',
                schema: [
                  { name: 'desktop_rgb', selector: { color_rgb: {} } },
                  {
                    name: 'desktop_finish',
                    selector: select([['laminate', t('Matte laminate')], ['wood', t('Wood grain')], ['bamboo', t('Bamboo')]]),
                  },
                ],
              },
            ]
          : []),
        {
          type: 'grid',
          name: '',
          schema: [
            { name: 'desktop_width', selector: inches(24, 100, 1) },
            { name: 'desktop_depth', selector: inches(18, 42, 1) },
            { name: 'desktop_thickness', selector: inches(0.5, 2.5, 0.05) },
          ],
        },
      ],
    },
    {
      type: 'expandable',
      name: '',
      flatten: true,
      title: t('Frame and keypad'),
      icon: 'mdi:palette-outline',
      schema: [
        { name: 'frame_style', selector: select(frameStyles) },
        ...(data.frame_style === 'custom'
          ? [
              {
                type: 'grid',
                name: '',
                schema: [
                  { name: 'frame_rgb', selector: { color_rgb: {} } },
                  { name: 'frame_finish', selector: select([['powder', t('Powder coat')], ['metallic', t('Metallic')]]) },
                ],
              },
            ]
          : []),
        {
          type: 'grid',
          name: '',
          schema: [
            { name: 'keypad_color', selector: select([['black', t('Black')], ['white', t('White')], ['gray', t('Gray')]]) },
            { name: 'keypad_side', selector: select([['right', tx('side', 'Right')], ['left', tx('side', 'Left')]]) },
          ],
        },
      ],
    },
    {
      type: 'expandable',
      name: '',
      flatten: true,
      title: t('Controls'),
      icon: 'mdi:gesture-tap-button',
      schema: [
        { name: 'show_scale', selector: { boolean: {} } },
        { name: 'allow_preset_save', selector: { boolean: {} } },
        { name: 'show_idle', selector: { boolean: {} } },
        {
          name: 'hold_repeat_ms',
          selector: { number: { min: 150, max: 600, step: 50, mode: 'slider', unit_of_measurement: 'ms' } },
        },
      ],
    },
  ];
}

/** The form's labels, in the user's language. */
function labels(): Record<string, string> {
  return {
    device: t('DeskUp Pro controller'),
    name: t('Title'),
    presets: t('Memory presets'),
    unit: t('Units'),
    desktop_style: t('Desktop finish'),
    desktop_rgb: t('Desktop color'),
    desktop_finish: t('Surface'),
    desktop_width: t('Width'),
    desktop_depth: t('Depth'),
    desktop_thickness: t('Thickness'),
    frame_style: t('Frame color'),
    frame_rgb: t('Custom frame color'),
    frame_finish: t('Finish'),
    keypad_color: t('Keypad'),
    keypad_side: t('Keypad side'),
    show_scale: t('Show the height scale (drag it to pick a height)'),
    // M is the key printed on the keypad.
    allow_preset_save: t('Allow saving presets with {m}', { m: 'M' }),
    show_idle: t("Show the controller's idle time"),
    hold_repeat_ms: t('Nudge interval while ▲/▼ is held'),
  };
}

/** The form's help, in the user's language. */
function helpers(): Record<string, string> {
  return {
    device: t('Leave empty to use the first DeskUp Pro found.'),
    presets: t('How many memory buttons your desk controller supports.'),
  };
}

/** Makes sure ha-form is loaded; HA only loads it once some built-in editor needs it. */
async function loadHaForm(): Promise<void> {
  if (customElements.get('ha-form')) return;
  const loader = (window as unknown as { loadCardHelpers?: () => Promise<{ createCardElement(config: object): unknown }> })
    .loadCardHelpers;
  const helpers = await loader?.();
  const card = helpers?.createCardElement({ type: 'entities', entities: [] }) as
    | { constructor: { getConfigElement?: () => Promise<unknown> } }
    | undefined;
  await card?.constructor.getConfigElement?.();
}

/** How long to wait for ha-form before telling the user to use the code editor. */
const FORM_TIMEOUT_MS = 10_000;

export class StandingDeskCardEditor extends LitElement {
  static override properties = {
    hass: { attribute: false },
    _config: { state: true },
    _formMissing: { state: true },
  };

  declare hass?: HomeAssistant;
  declare _config?: StandingDeskCardConfig;
  declare _formMissing: boolean;

  private formTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    super();
    this._formMissing = false;
  }

  setConfig(config: StandingDeskCardConfig): void {
    this._config = config;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (customElements.get('ha-form')) return;
    loadHaForm().catch((error: unknown) => console.warn('standing-desk-card: could not load the visual editor', error));
    // whenDefined never rejects; it just never settles if ha-form doesn't arrive, hence the timer.
    void customElements.whenDefined('ha-form').then(() => {
      clearTimeout(this.formTimer);
      this._formMissing = false;
      this.requestUpdate();
    });
    clearTimeout(this.formTimer);
    this.formTimer = setTimeout(() => (this._formMissing = !customElements.get('ha-form')), FORM_TIMEOUT_MS);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.formTimer);
  }

  protected override render() {
    // A new hass (a new language too) redraws the editor.
    if (this.hass) setLanguage(hassLanguage(this.hass));
    if (this._formMissing) {
      return html`<div class="missing">
        ${th("The visual editor couldn't load. Use {show_code_editor} to edit this card in YAML.", {
          show_code_editor: html`<strong>${t('Show code editor')}</strong>`,
        })}
      </div>`;
    }
    if (!this.hass || !this._config) return nothing;
    const data = toFormData(this._config);
    const label = labels();
    const helper = helpers();
    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${schema(data)}
      .computeLabel=${(item: { name: string }) => label[item.name] ?? item.name}
      .computeHelper=${(item: { name: string }) => helper[item.name]}
      @value-changed=${this.onValueChanged}
    ></ha-form>`;
  }

  private onValueChanged(ev: CustomEvent<{ value: FormData }>): void {
    ev.stopPropagation();
    if (!this._config) return;
    const config = fromFormData(this._config, ev.detail.value);
    this._config = config;
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
  }

  static override styles = css`
    :host {
      display: block;
    }
    .missing {
      color: var(--secondary-text-color);
      line-height: 1.4;
    }
  `;
}
