import { LitElement, css, html, nothing } from 'lit';
import type { HomeAssistant, LovelaceCardConfig } from '../ha-types';
import { hassLanguage, msg, setLanguage, t } from '../i18n';

export interface EditorRole {
  name: string;
  label: string;
  domain: string[];
}

export interface EditorSpec {
  /** Integration domains offered in the device picker. */
  integrations: string[];
  /**
   * The device picker's filter, in place of every device of `integrations`,
   * where an integration's devices are more than the card draws (an Xbox
   * network account beside the consoles).
   */
  devices?: Array<{ integration: string; manufacturer?: string; model?: string }>;
  roles: EditorRole[];
  /** Additional card-specific fields (ha-form schema entries). */
  extra?: Array<Record<string, unknown>>;
  labels?: Record<string, string>;
  helpers?: Record<string, string>;
}

let formLoad: Promise<void> | undefined;

/** Make sure HA's lazy-loaded form elements exist before rendering ha-form. */
async function ensureHaForm(): Promise<void> {
  if (customElements.get('ha-form')) return;
  formLoad ??= (async () => {
    try {
      const helpers = await (window as any).loadCardHelpers?.();
      const el = await helpers?.createCardElement({ type: 'entities', entities: [] });
      await el?.constructor?.getConfigElement?.();
    } catch {
      /* not inside Home Assistant */
    }
  })();
  await formLoad;
}

const BASE_LABELS: Record<string, string> = {
  device: msg('Device'),
  entity: msg('Primary entity (optional, instead of device)'),
  name: msg('Name (optional)'),
  show_header: msg('Show header'),
  show_stats: msg('Show readouts'),
  show_controls: msg('Show controls'),
  animations: msg('Animations'),
  demo: msg('Demo mode (simulated data)'),
  stage_tap: msg('Tapping the appliance'),
  layout: msg('Layout'),
  entities: msg('Entity overrides'),
};

/** A form schema in the user's language: its options' labels and its sections' titles (marked with msg()). */
function translated<T>(node: T): T {
  if (Array.isArray(node)) return node.map(translated) as T;
  if (!node || typeof node !== 'object') return node;
  return Object.fromEntries(
    Object.entries(node).map(([k, v]) => [k, (k === 'label' || k === 'title') && typeof v === 'string' ? t(v) : translated(v)]),
  ) as T;
}

export function defineEditor(tag: string, spec: EditorSpec): void {
  if (customElements.get(tag)) return;

  class Editor extends LitElement {
    static properties = { hass: { attribute: false }, _config: { state: true }, _ready: { state: true } };
    declare hass?: HomeAssistant;
    declare _config?: LovelaceCardConfig;
    declare _ready: boolean;

    constructor() {
      super();
      this._ready = !!customElements.get('ha-form');
      if (!this._ready) void ensureHaForm().then(() => (this._ready = true));
    }

    static styles = css`
      .hint {
        color: var(--secondary-text-color);
        font-size: 0.85rem;
        margin: 4px 0 12px;
      }
    `;

    setConfig(config: LovelaceCardConfig): void {
      this._config = config;
    }

    private schema() {
      const filter = spec.devices ?? spec.integrations.map((integration) => ({ integration }));
      return [
        { name: 'device', selector: { device: { filter } } },
        { name: 'name', selector: { text: {} } },
        {
          type: 'grid',
          name: '',
          schema: [
            { name: 'show_header', selector: { boolean: {} } },
            { name: 'show_stats', selector: { boolean: {} } },
            { name: 'show_controls', selector: { boolean: {} } },
            { name: 'animations', selector: { boolean: {} } },
          ],
        },
        {
          name: 'stage_tap',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'more-info', label: t('Open details') },
                { value: 'toggle', label: t('Toggle power') },
                { value: 'none', label: t('Nothing') },
              ],
            },
          },
        },
        ...translated(spec.extra ?? []),
        {
          type: 'expandable',
          name: 'entities',
          title: t('Entity overrides (only if auto-detection picks the wrong one)'),
          schema: spec.roles.map((r) => ({ name: r.name, selector: { entity: { domain: r.domain } } })),
        },
        { name: 'demo', selector: { boolean: {} } },
      ];
    }

    private computeLabel = (s: { name: string; title?: string }) => {
      const role = spec.roles.find((r) => r.name === s.name);
      const label = role?.label ?? spec.labels?.[s.name] ?? BASE_LABELS[s.name];
      return label ? t(label) : (s.title ?? s.name);
    };

    private computeHelper = (s: { name: string }) => {
      const helper = spec.helpers?.[s.name];
      return helper ? t(helper) : undefined;
    };

    protected render() {
      if (!this.hass || !this._config) return nothing;
      setLanguage(hassLanguage(this.hass));
      if (!this._ready) return html`<div class="hint">${t('Loading editor…')}</div>`;
      const data = {
        show_header: true,
        show_stats: true,
        show_controls: true,
        animations: true,
        stage_tap: 'more-info',
        ...this._config,
      };
      return html`
        <div class="hint">
          ${t('Pick your device and the card finds its entities automatically. Overrides are only needed for renamed or template entities.')}
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${data}
          .schema=${this.schema()}
          .computeLabel=${this.computeLabel}
          .computeHelper=${this.computeHelper}
          @value-changed=${this.changed}
        ></ha-form>
      `;
    }

    private changed = (ev: CustomEvent) => {
      ev.stopPropagation();
      const next: LovelaceCardConfig = { ...ev.detail.value };
      // Keep YAML tidy: drop defaults and empty overrides.
      const defaults: Record<string, unknown> = {
        show_header: true,
        show_stats: true,
        show_controls: true,
        animations: true,
        stage_tap: 'more-info',
        demo: false,
      };
      for (const [k, v] of Object.entries(defaults)) if (next[k] === v) delete next[k];
      if (next.entities) {
        const ents = Object.fromEntries(Object.entries(next.entities).filter(([, v]) => !!v));
        if (Object.keys(ents).length) next.entities = ents;
        else delete next.entities;
      }
      if (!next.name) delete next.name;
      this._config = next;
      this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: next }, bubbles: true, composed: true }));
    };
  }

  customElements.define(tag, Editor);
}
