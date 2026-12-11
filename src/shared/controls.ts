import { LitElement, css, html, nothing, svg } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';

export function icon(path: string, cls = 'icon'): TemplateResult {
  return html`<svg class=${cls} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${path}></path></svg>`;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function define(tag: string, ctor: CustomElementConstructor): void {
  if (!customElements.get(tag)) customElements.define(tag, ctor);
}

/**
 * Pill slider in the style of Home Assistant tile features. Supports a
 * continuous mode and a "segments" mode for small discrete ranges (e.g. 1–9).
 * Fires `value-changing` while dragging and `value-changed` on release.
 */
export class AaSlider extends LitElement {
  static properties = {
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    value: { type: Number },
    marker: { type: Number },
    segments: { type: Boolean },
    disabled: { type: Boolean, reflect: true },
    label: { type: String },
    unit: { type: String },
    inline: { type: Boolean },
    novalue: { type: Boolean },
    _drag: { state: true },
  };
  declare min: number;
  declare max: number;
  declare step: number;
  declare value: number;
  declare marker?: number;
  declare segments: boolean;
  declare disabled: boolean;
  declare label: string;
  declare unit: string;
  /** Show the label inside the track (otherwise it is only used for a11y). */
  declare inline: boolean;
  /** Hide the value inside the track (when a header row already shows it). */
  declare novalue: boolean;
  declare _drag: number | undefined;

  constructor() {
    super();
    this.min = 0;
    this.max = 100;
    this.step = 1;
    this.value = 0;
    this.segments = false;
    this.disabled = false;
    this.label = '';
    this.unit = '';
    this.inline = false;
    this.novalue = false;
    this._drag = undefined;
  }

  static styles = css`
    :host {
      display: block;
      --h: 42px;
      touch-action: pan-y;
      user-select: none;
      -webkit-user-select: none;
    }
    :host([disabled]) {
      opacity: 0.45;
      pointer-events: none;
    }
    .track {
      position: relative;
      height: var(--h);
      border-radius: 13px;
      background: var(--aa-surface-strong, rgba(127, 127, 127, 0.15));
      overflow: hidden;
      cursor: pointer;
      outline: none;
    }
    .track:focus-visible {
      box-shadow: 0 0 0 2px var(--aa-accent, #03a9f4);
    }
    .fill {
      position: absolute;
      inset: 0 auto 0 0;
      border-radius: 13px 0 0 13px;
      background: linear-gradient(
        90deg,
        color-mix(in srgb, var(--aa-accent, #03a9f4) 55%, transparent),
        var(--aa-accent, #03a9f4)
      );
      transition: width 0.18s ease;
    }
    .dragging .fill {
      transition: none;
    }
    .thumb {
      position: absolute;
      top: 9px;
      bottom: 9px;
      width: 4px;
      margin-left: -10px;
      border-radius: 2px;
      background: #fff;
      box-shadow: 0 0 6px rgba(0, 0, 0, 0.25);
      transition: left 0.18s ease;
    }
    .dragging .thumb {
      transition: none;
    }
    .marker {
      position: absolute;
      top: 6px;
      bottom: 6px;
      width: 2px;
      margin-left: -1px;
      border-radius: 1px;
      background: var(--primary-text-color, #000);
      opacity: 0.35;
    }
    .text {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 14px;
      font-size: 0.82rem;
      pointer-events: none;
      color: var(--primary-text-color);
    }
    .text .v {
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .segs {
      position: absolute;
      inset: 6px;
      display: flex;
      gap: 4px;
    }
    .seg {
      flex: 1;
      border-radius: 7px;
      background: color-mix(in srgb, var(--primary-text-color, #000) 8%, transparent);
      transition: background 0.18s, transform 0.18s;
    }
    .seg.on {
      background: var(--aa-accent, #03a9f4);
    }
    .seg.cur {
      transform: scaleY(1.08);
      box-shadow: 0 0 10px color-mix(in srgb, var(--aa-accent, #03a9f4) 60%, transparent);
    }
    .seg-track {
      background: var(--aa-surface, rgba(127, 127, 127, 0.08));
    }
  `;

  private get shown(): number {
    return this._drag ?? this.value;
  }

  private frac(v: number): number {
    return this.max === this.min ? 0 : (clamp(v, this.min, this.max) - this.min) / (this.max - this.min);
  }

  private valueAt(clientX: number): number {
    const r = this.renderRoot.querySelector('.track')!.getBoundingClientRect();
    const f = clamp((clientX - r.left) / r.width, 0, 1);
    if (this.segments) {
      const n = Math.round((this.max - this.min) / this.step) + 1;
      const idx = clamp(Math.floor(f * n), 0, n - 1);
      return this.min + idx * this.step;
    }
    const raw = this.min + f * (this.max - this.min);
    return clamp(Math.round(raw / this.step) * this.step, this.min, this.max);
  }

  private emit(type: 'value-changing' | 'value-changed', value: number): void {
    this.dispatchEvent(new CustomEvent(type, { detail: { value }, bubbles: true, composed: true }));
  }

  private onDown = (ev: PointerEvent) => {
    if (this.disabled) return;
    const track = ev.currentTarget as HTMLElement;
    track.setPointerCapture(ev.pointerId);
    const startX = ev.clientX;
    const startY = ev.clientY;
    let decided = ev.pointerType === 'mouse';
    const move = (e: PointerEvent) => {
      if (!decided) {
        // Let vertical page scrolls through on touch.
        if (Math.abs(e.clientY - startY) > 8 && Math.abs(e.clientY - startY) > Math.abs(e.clientX - startX)) {
          cleanup(false);
          return;
        }
        if (Math.abs(e.clientX - startX) > 4) decided = true;
      }
      if (decided) {
        this._drag = this.valueAt(e.clientX);
        this.emit('value-changing', this._drag);
      }
    };
    const up = (e: PointerEvent) => {
      this._drag = this.valueAt(e.clientX);
      cleanup(true);
    };
    const cleanup = (commit: boolean) => {
      track.removeEventListener('pointermove', move);
      track.removeEventListener('pointerup', up);
      track.removeEventListener('pointercancel', cancel);
      if (commit && this._drag !== undefined && this._drag !== this.value) {
        this.value = this._drag;
        this.emit('value-changed', this._drag);
      }
      this._drag = undefined;
    };
    const cancel = () => cleanup(false);
    track.addEventListener('pointermove', move);
    track.addEventListener('pointerup', up);
    track.addEventListener('pointercancel', cancel);
    if (decided) {
      this._drag = this.valueAt(ev.clientX);
      this.emit('value-changing', this._drag);
    }
  };

  private onKey = (ev: KeyboardEvent) => {
    const big = Math.max(this.step, (this.max - this.min) / 10);
    const map: Record<string, number> = {
      ArrowRight: this.step,
      ArrowUp: this.step,
      ArrowLeft: -this.step,
      ArrowDown: -this.step,
      PageUp: big,
      PageDown: -big,
    };
    let next: number | undefined;
    if (ev.key in map) next = this.value + map[ev.key];
    else if (ev.key === 'Home') next = this.min;
    else if (ev.key === 'End') next = this.max;
    if (next === undefined) return;
    ev.preventDefault();
    next = clamp(Math.round(next / this.step) * this.step, this.min, this.max);
    if (next !== this.value) {
      this.value = next;
      this.emit('value-changed', next);
    }
  };

  protected render() {
    const v = this.shown;
    const f = this.frac(v);
    const fmt = (n: number) => (this.step < 1 ? n.toFixed(1) : String(Math.round(n)));
    if (this.segments) {
      const n = Math.round((this.max - this.min) / this.step) + 1;
      const segs = Array.from({ length: n }, (_, i) => this.min + i * this.step);
      return html`<div
        class="track seg-track ${this._drag !== undefined ? 'dragging' : ''}"
        role="slider"
        tabindex="0"
        aria-label=${this.label}
        aria-valuemin=${this.min}
        aria-valuemax=${this.max}
        aria-valuenow=${v}
        @pointerdown=${this.onDown}
        @keydown=${this.onKey}
      >
        <div class="segs">
          ${segs.map((s) => html`<div class="seg ${s <= v ? 'on' : ''} ${s === v ? 'cur' : ''}"></div>`)}
        </div>
      </div>`;
    }
    return html`<div
      class="track ${this._drag !== undefined ? 'dragging' : ''}"
      role="slider"
      tabindex="0"
      aria-label=${this.label}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${v}
      @pointerdown=${this.onDown}
      @keydown=${this.onKey}
    >
      <div class="fill" style="width:${(f * 100).toFixed(2)}%"></div>
      ${this.marker !== undefined && !Number.isNaN(this.marker)
        ? html`<div class="marker" style="left:${(this.frac(this.marker) * 100).toFixed(2)}%"></div>`
        : nothing}
      <div class="thumb" style="left:${(f * 100).toFixed(2)}%"></div>
      <div class="text">
        <span>${this.inline ? this.label : ''}</span><span class="v">${this.novalue && this._drag === undefined ? '' : `${fmt(v)}${this.unit}`}</span>
      </div>
    </div>`;
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has('value') && this._drag !== undefined) {
      // External updates should not fight an active drag.
    }
  }
}
define('aa-slider', AaSlider);

export interface SegmentOption {
  value: string;
  label: string;
  icon?: string;
  disabled?: boolean;
}

/** Segmented control with a sliding highlight. Fires `value-changed`. */
export class AaSegmented extends LitElement {
  static properties = {
    options: { attribute: false },
    value: { type: String },
    disabled: { type: Boolean, reflect: true },
    label: { type: String },
  };
  declare options: SegmentOption[];
  declare value: string;
  declare disabled: boolean;
  declare label: string;

  constructor() {
    super();
    this.options = [];
    this.value = '';
    this.disabled = false;
    this.label = '';
  }

  private _resize?: ResizeObserver;

  connectedCallback(): void {
    super.connectedCallback();
    this._resize = new ResizeObserver(() => this.fitLabels());
    this._resize.observe(this);
  }

  disconnectedCallback(): void {
    this._resize?.disconnect();
    this._resize = undefined;
    super.disconnectedCallback();
  }

  protected updated(): void {
    this.fitLabels();
  }

  /**
   * The English labels were chosen to fit beside their icons. In another language, when a label doesn't, the icons
   * give up their room to the words (`compact`).
   */
  private fitLabels(): void {
    if (this.matches(':lang(en)')) {
      this.removeAttribute('compact');
      return;
    }
    this.removeAttribute('compact');
    const cut = [...this.renderRoot.querySelectorAll('span')].some((s) => s.scrollWidth > s.clientWidth + 1);
    this.toggleAttribute('compact', cut);
  }

  static styles = css`
    :host {
      display: block;
    }
    :host([compact]) svg {
      display: none;
    }
    :host([disabled]) {
      opacity: 0.45;
      pointer-events: none;
    }
    .wrap {
      position: relative;
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: 1fr;
      padding: 4px;
      gap: 2px;
      border-radius: 14px;
      background: var(--aa-surface-strong, rgba(127, 127, 127, 0.15));
    }
    .hl {
      position: absolute;
      top: 4px;
      bottom: 4px;
      border-radius: 10px;
      background: var(--card-background-color, #fff);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18), 0 6px 16px -8px rgba(0, 0, 0, 0.35);
      transition: left 0.28s cubic-bezier(0.3, 0.7, 0.2, 1), width 0.28s cubic-bezier(0.3, 0.7, 0.2, 1);
    }
    button {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 36px;
      border: none;
      background: none;
      cursor: pointer;
      font: inherit;
      font-size: 0.82rem;
      font-weight: 500;
      color: var(--secondary-text-color, #666);
      border-radius: 10px;
      padding: 0 6px;
      min-width: 0;
      white-space: nowrap;
      transition: color 0.2s;
    }
    button.sel {
      color: var(--primary-text-color, #111);
    }
    button.sel svg {
      color: var(--aa-accent, #03a9f4);
    }
    button:focus-visible {
      outline: 2px solid var(--aa-accent, #03a9f4);
    }
    button[disabled] {
      opacity: 0.4;
      cursor: default;
    }
    svg {
      width: 18px;
      height: 18px;
      flex: none;
    }
    span {
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `;

  protected render() {
    const n = this.options.length || 1;
    const idx = this.options.findIndex((o) => o.value === this.value);
    return html`<div class="wrap" role="radiogroup" aria-label=${this.label}>
      ${idx >= 0
        ? html`<div
            class="hl"
            style="left:calc(4px + (100% - 8px) * ${idx} / ${n});width:calc((100% - 8px) / ${n} - 2px)"
          ></div>`
        : nothing}
      ${this.options.map(
        (o) => html`<button
          class=${o.value === this.value ? 'sel' : ''}
          role="radio"
          aria-checked=${o.value === this.value ? 'true' : 'false'}
          ?disabled=${o.disabled}
          title=${o.label}
          @click=${() => this.pick(o.value)}
        >
          ${o.icon ? svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${o.icon}></path></svg>` : nothing}
          <span>${o.label}</span>
        </button>`,
      )}
    </div>`;
  }

  private pick(v: string): void {
    if (v === this.value) return;
    this.value = v;
    this.dispatchEvent(new CustomEvent('value-changed', { detail: { value: v }, bubbles: true, composed: true }));
  }
}
define('aa-segmented', AaSegmented);
