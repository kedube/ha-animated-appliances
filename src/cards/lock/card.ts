/*
 * Door lock card, carried over from Door Lock Card (github.com/kedube/ha-door-lock-card)
 * with every option it had. It keeps its own element name (`custom:door-lock-card`),
 * options and `--dlc-*` theme variables, so dashboards and themes made for it work
 * unchanged. New here: `device:` instead of `entity:`, `demo: true`, and
 * `animations: false`, as on the other cards in this collection.
 */
import type { HassEntity, HomeAssistant, LovelaceCardConfig } from '../../ha-types';
import { DemoHass } from '../../shared/demo';
import {
  ART,
  FINISHES,
  HALF,
  LOCK_TYPES,
  POSE_ANGLE,
  applyTorch,
  artMarkup,
  customFinish,
  drawnAs,
  lockBase,
  lockModel,
  materialsFor,
  normalizeType,
  paintTurn,
  queueRender,
  renderBase,
  type FinishSpec,
  type LockBase,
  type LockModel,
  type LockType,
  type LockView,
  type Materials,
  type Torch,
} from './render';
import { fixtureLock, lockFixture, type LockDemoKind } from './fixture';
import { hassLanguage, language, setLanguage, t, tx } from '../../i18n';

declare const __VERSION__: string;

export const LOCK_CARD_TAG = 'door-lock-card';
export const LOCK_EDITOR_TAG = 'door-lock-card-editor';

/* ------------------------------------------------------------------ */
/* States, defaults and small helpers                                  */
/* ------------------------------------------------------------------ */

interface StateMeta {
  pose: string;
  tone: string;
  /** The state's name in the user's language, for when Home Assistant can't name it. */
  label: () => string;
  pending?: boolean;
}

// pose drives the lock art, tone drives the colour.
const STATES: Record<string, StateMeta> = {
  locked: { pose: 'locked', tone: 'locked', label: () => t('Locked') },
  unlocked: { pose: 'unlocked', tone: 'unlocked', label: () => t('Unlocked') },
  locking: { pose: 'locking', tone: 'pending', label: () => t('Locking…'), pending: true },
  unlocking: { pose: 'unlocking', tone: 'pending', label: () => t('Unlocking…'), pending: true },
  opening: { pose: 'opening', tone: 'pending', label: () => t('Opening…'), pending: true },
  open: { pose: 'open', tone: 'unlocked', label: () => tx('state', 'Open') },
  jammed: { pose: 'jammed', tone: 'jammed', label: () => t('Jammed') },
  unavailable: { pose: 'unknown', tone: 'unavailable', label: () => t('Unavailable') },
  unknown: { pose: 'unknown', tone: 'unavailable', label: () => t('Unknown') },
};

// Which image to show for a state, in order of preference.
const IMAGE_FALLBACK: Record<string, string[]> = {
  locked: ['locked'],
  unlocked: ['unlocked'],
  locking: ['locking', 'locked'],
  unlocking: ['unlocking', 'unlocked'],
  opening: ['opening', 'open', 'unlocking', 'unlocked'],
  open: ['open', 'unlocked'],
  jammed: ['jammed', 'unlocked', 'locked'],
  unavailable: ['unavailable', 'unknown', 'locked', 'unlocked'],
  unknown: ['unknown', 'unavailable', 'locked', 'unlocked'],
};
export const IMAGE_STATES = ['locked', 'unlocked', 'locking', 'unlocking', 'jammed', 'open', 'opening', 'unavailable'];

export type LockLayout = 'vertical' | 'horizontal' | 'compact';
export const LAYOUT_ART_SIZE: Record<LockLayout, number> = { vertical: 190, horizontal: 150, compact: 60 };
const SUPPORT_OPEN = 1;

export const DEFAULTS = {
  layout: 'vertical' as LockLayout,
  show_name: true,
  show_status: true,
  show_battery: true,
  show_last_changed: true,
  last_changed_format: 'relative',
  show_changed_by: true,
  show_buttons: false,
  show_indicator: true,
  confirm: 'none',
  animation_duration: 700,
  battery_low_threshold: 20,
  image_transition: 'fade',
  image_fit: 'contain',
};

export interface LockCardConfig extends LovelaceCardConfig {
  entity?: string;
  /** Device registry id: the card uses the device's lock. */
  device?: string;
  /** Simulated lock instead of a real one. */
  demo?: boolean;
  /** false: no animation at all (same as animation_duration: 0, and no pulsing or shaking). */
  animations?: boolean;
  name?: string;
  lock_type?: string;
  lock_style?: string;
  view?: string;
  finish?: string;
  color?: string | number[];
  layout?: string;
  art_size?: number | string;
  images?: Record<string, string>;
  [key: string]: any;
}

interface ActionConfig {
  action?: string;
  entity?: string;
  navigation_path?: string;
  navigation_replace?: boolean;
  url_path?: string;
  perform_action?: string;
  service?: string;
  data?: Record<string, unknown>;
  service_data?: Record<string, unknown>;
  target?: Record<string, unknown>;
  confirmation?: boolean | { text?: string };
}

/** The configuration with every default filled in. */
interface Resolved {
  type: LockType;
  style: string;
  view: LockView;
  layout: LockLayout;
  finish: string;
  customColor: string | null;
  images: Record<string, unknown>;
  hasImages: boolean;
  artSize: number;
  showIndicator: boolean;
  showName: boolean;
  showStatus: boolean;
  showBattery: boolean;
  showChanged: boolean;
  showChangedBy: boolean;
  showButtons: boolean;
  changedFormat: 'relative' | 'absolute' | 'both';
  confirm: 'none' | 'unlock' | 'lock' | 'both';
  duration: number;
  lowBattery: number;
  transition: string;
  imageFit: string;
  /** animations: false */
  still: boolean;
}

export const cssColor = (c: unknown): string | null => {
  if (Array.isArray(c) && c.length >= 3) return `rgb(${c.slice(0, 3).map(Number).join(', ')})`;
  if (typeof c === 'string' && c.trim()) return c.trim();
  return null;
};

export const fire = (node: EventTarget, type: string, detail?: unknown): void => {
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
};

const isVideo = (src: string) => /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src || '');

const localize = (hass: HomeAssistant | undefined, key: string, fallback: string): string => {
  try {
    const v = hass?.localize?.(key);
    return v || fallback;
  } catch {
    return fallback;
  }
};

const ICONS = {
  locked:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/></svg>',
  unlocked:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 8.7-1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/></svg>',
  open:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3H15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9 4.2 17.6 2.6A1 1 0 0 1 18.8 3.6V20.4a1 1 0 0 1-1.2 1L9 19.8Z" fill="currentColor"/><path d="M3 21h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  clock:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  alert:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9.5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17.3" r="1.1" fill="currentColor"/></svg>',
  battery:
    '<svg class="batt-icon" viewBox="0 0 26 12" aria-hidden="true"><rect x="0.8" y="0.8" width="21.4" height="10.4" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="23.2" y="3.6" width="2.2" height="4.8" rx="1" fill="currentColor"/><rect class="batt-fill" x="2.9" y="2.9" width="17.2" height="6.2" rx="1.2" fill="currentColor"/></svg>',
};

const REDUCED_MOTION: { matches: boolean } =
  typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

/**
 * Guess the lock model from its device: Level → Level Lock Pro (or Lock+ when
 * the device says so; the two look the same), Schlage → Encode Plus, anything
 * else → deadbolt.
 */
export function detectLockType(hass: HomeAssistant | undefined, entityId: string | undefined): LockType {
  try {
    const reg = entityId ? hass?.entities?.[entityId] : undefined;
    const dev = reg?.device_id ? hass?.devices?.[reg.device_id] : undefined;
    const text = [dev?.manufacturer, dev?.model, dev?.name, reg?.platform].filter(Boolean).join(' ').toLowerCase();
    if (/\blevel\b/.test(text)) return /\+|\bplus\b/.test(text) && !/\bpro\b/.test(text) ? 'level_lock_plus' : 'level_lock_pro';
    if (/schlage|allegion|encode/.test(text)) return 'schlage_encode_plus';
  } catch {
    /* ignore */
  }
  return 'deadbolt';
}

/** The lock entity on a device. */
export function deviceLock(hass: HomeAssistant | undefined, deviceId: string | undefined): string | undefined {
  if (!hass?.entities || !deviceId) return undefined;
  for (const e of Object.values(hass.entities)) {
    if (e.device_id === deviceId && e.entity_id.startsWith('lock.') && hass.states[e.entity_id]) return e.entity_id;
  }
  return undefined;
}

/** Which simulated lock to show for a configured lock type. */
const demoKind = (lockType: unknown): LockDemoKind => {
  const t = normalizeType(lockType);
  return t === 'schlage_encode_plus' ? 'schlage' : t === 'deadbolt' ? 'deadbolt' : 'level';
};

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const STYLE = `
    :host {
      display: block;
      --dlc-locked: var(--state-lock-locked-color, var(--success-color, #43a047));
      --dlc-unlocked: var(--state-lock-unlocked-color, var(--error-color, #db4437));
      --dlc-jammed: var(--state-lock-jammed-color, var(--error-color, #db4437));
      --dlc-pending: var(--state-lock-pending-color, var(--warning-color, #ffa600));
      --dlc-unavailable: var(--state-unavailable-color, var(--disabled-text-color, #9e9e9e));
      --dlc-duration: 700ms;
      --dlc-ease: cubic-bezier(.65, 0, .35, 1);
      --dlc-text: var(--primary-text-color, #212121);
    }
    ha-card {
      height: 100%;
      box-sizing: border-box;
      padding: 16px;
      display: grid;
      gap: 10px 14px;
      overflow: hidden;
      position: relative;
      color: var(--dlc-text);
    }
    .tone-locked { --dlc-state: var(--dlc-locked); }
    .tone-unlocked { --dlc-state: var(--dlc-unlocked); }
    .tone-jammed { --dlc-state: var(--dlc-jammed); }
    .tone-pending { --dlc-state: var(--dlc-pending); }
    .tone-unavailable { --dlc-state: var(--dlc-unavailable); }

    /* ---------- layouts ---------- */
    .layout-vertical {
      grid-template-columns: minmax(0, 1fr);
      grid-template-areas: "header" "stage" "info" "actions";
    }
    .layout-horizontal {
      grid-template-columns: auto minmax(0, 1fr);
      grid-template-rows: auto 1fr auto;
      grid-template-areas: "stage header" "stage info" "stage actions";
      align-items: center;
    }
    .header {
      grid-area: header;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 6px 10px;
      min-width: 0;
    }
    .layout-horizontal .header { align-self: end; }
    .layout-compact .header { display: contents; }
    .layout-compact {
      grid-template-columns: auto minmax(0, 1fr) auto;
      grid-template-areas: "stage name battery" "stage info battery";
      padding: 10px 14px 10px 10px;
      gap: 0 12px;
      align-items: center;
    }
    .layout-compact.has-actions { grid-template-areas: "stage name battery" "stage info battery" "actions actions actions"; row-gap: 0; }
    .layout-compact.has-actions .actions { margin-top: 10px; }

    .name {
      grid-area: name;
      flex: 1 1 7em;
      min-width: 0;
      font-size: 1.1rem;
      font-weight: 500;
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .layout-horizontal .name {
      white-space: normal;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow-wrap: anywhere;
    }
    .layout-compact .name { font-size: 1rem; align-self: end; }

    .battery {
      grid-area: battery;
      justify-self: end;
      align-self: center;
      flex: none;
      margin-inline-start: auto;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font: inherit;
      font-size: .85rem;
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color, #727272);
      background: color-mix(in srgb, currentColor 11%, transparent);
      border: none;
      border-radius: 999px;
      padding: 4px 10px 4px 8px;
      cursor: pointer;
      white-space: nowrap;
    }
    .battery.warn { color: var(--warning-color, #ffa600); }
    .battery.low { color: var(--error-color, #db4437); }
    .batt-icon { width: 22px; height: 11px; display: block; }
    .batt-fill { transition: width .4s ease; }

    /* ---------- stage ---------- */
    .stage {
      grid-area: stage;
      position: relative;
      height: var(--dlc-art-size, 190px);
      min-width: 0;
      border-radius: 14px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      outline: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-tap-highlight-color: transparent;
      touch-action: manipulation;
    }
    .layout-horizontal .stage { align-self: stretch; height: auto; min-height: var(--dlc-art-size, 150px); }
    .layout-horizontal .stage .art { height: var(--dlc-art-size, 150px); }
    .layout-horizontal .stage.has-images { width: var(--dlc-art-size, 150px); }
    .layout-compact .stage { height: var(--dlc-art-size, 60px); width: var(--dlc-art-size, 60px); border-radius: 10px; }
    .stage.no-tap { cursor: default; }
    .stage:focus-visible { box-shadow: 0 0 0 2px var(--primary-color, #03a9f4) inset; }
    .art { position: relative; flex: none; height: 100%; aspect-ratio: 1 / 1; }
    .shake { position: absolute; inset: 0; transition: transform .16s ease-out; }
    .pressed .shake { transform: scale(.972); }
    .shake.thunk { animation: dlc-thunk .26s ease-out; }
    .lock, .fx { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    .lock { opacity: 0; transition: opacity .3s ease; }
    .lock.ready { opacity: 1; }
    .fx { overflow: visible; pointer-events: none; }
    .fx text { font-family: var(--ha-font-family-body, Roboto, system-ui, sans-serif); }

    .hint {
      position: absolute;
      left: 50%;
      bottom: 10px;
      transform: translate(-50%, 6px);
      padding: 5px 12px;
      border-radius: 999px;
      font-size: .8rem;
      font-weight: 500;
      white-space: nowrap;
      color: #fff;
      background: color-mix(in srgb, var(--dlc-unlocked) 88%, black);
      box-shadow: 0 2px 8px rgba(0,0,0,.25);
      opacity: 0;
      pointer-events: none;
      transition: opacity .2s ease, transform .2s ease;
    }
    .hint.lock { background: color-mix(in srgb, var(--dlc-locked) 88%, black); }
    .armed-stage .hint { opacity: 1; transform: translate(-50%, 0); }
    .layout-compact .hint { display: none; }

    /* ---------- lock art ---------- */
    /* The glow the status light throws on the wall behind the lock. */
    .halo {
      position: absolute;
      inset: 0;
      background-color: var(--dlc-state);
      -webkit-mask-image: radial-gradient(ellipse var(--dlc-halo, 50% 50%) at center, #000 0%, rgba(0, 0, 0, .5) 48%, transparent 100%);
      mask-image: radial-gradient(ellipse var(--dlc-halo, 50% 50%) at center, #000 0%, rgba(0, 0, 0, .5) 48%, transparent 100%);
      opacity: .24;
      transition: background-color var(--dlc-duration) ease, opacity .5s ease;
    }
    .pose-unknown .halo { opacity: .08; }
    .ring {
      fill: none;
      stroke: var(--dlc-state);
      stroke-width: 1.3;
      opacity: .9;
      filter: drop-shadow(0 0 1.6px var(--dlc-state));
      transition: stroke var(--dlc-duration) ease, filter var(--dlc-duration) ease, opacity .4s ease;
    }
    .pose-unknown .ring { opacity: .35; }
    .burst {
      fill: none;
      stroke: var(--dlc-state);
      stroke-width: 3;
      opacity: 0;
      transform-box: fill-box;
      transform-origin: center;
      pointer-events: none;
    }
    .burst.go { animation: dlc-burst .8s ease-out; }

    /* Lit parts: the touchscreen legend and the small status light. */
    .led-dot { fill: var(--dlc-state); filter: drop-shadow(0 0 1.4px var(--dlc-state)); transition: fill var(--dlc-duration) ease, filter var(--dlc-duration) ease; }

    /* The legend is drawn the way it is printed: light outlines on dark glass. */
    .keys { --dlc-legend: #ece6d6; --dlc-glass: #1e1f22; filter: drop-shadow(0 0 .7px rgba(255, 238, 200, .35)); }
    .key { opacity: .84; transition: opacity .35s ease; }
    .key text {
      fill: var(--dlc-glass);
      stroke: var(--dlc-legend);
      stroke-width: .62;
      stroke-linejoin: round;
      font-size: 16.5px;
      font-weight: 600;
      text-anchor: middle;
      dominant-baseline: central;
    }
    .key path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
    .key .rim { stroke: var(--dlc-legend); stroke-width: 2.7; }
    .key .core { stroke: var(--dlc-glass); stroke-width: 1.5; }
    .key .wave { stroke: var(--dlc-legend); stroke-width: .62; }
    /* The lock key carries the state colour, and its shackle lifts when unlocked. */
    .key .state { stroke: color-mix(in srgb, var(--dlc-state) 62%, #ece6d6); transition: stroke var(--dlc-duration) ease; }
    .shackle { transition: transform var(--dlc-duration) var(--dlc-ease); }
    .pose-unlocked .shackle, .pose-open .shackle, .pose-unlocking .shackle, .pose-opening .shackle { transform: translate(1.6px, -2.6px) rotate(24deg); }
    /* Like the real keypad, it wakes when you reach for it. */
    .stage:hover .key, .pressed .key { opacity: 1; }
    .keys.flash .key { animation: dlc-keyflash 2.2s ease-out both; animation-delay: calc(var(--i) * 40ms); }
    .pending .key { animation: dlc-keypulse 1.3s ease-in-out infinite; animation-delay: calc(var(--i) * 80ms); }
    .pose-jammed .padlock .key { animation: dlc-blink 1s step-end infinite; }

    .pending .halo { animation: dlc-halo 1.2s ease-in-out infinite; }
    .pending .ring { stroke-dasharray: 12 9; animation: dlc-march .8s linear infinite; }
    .pose-jammed .shake { animation: dlc-shake .42s ease-in-out 3; }
    .pose-jammed .ring { animation: dlc-blink 1s step-end infinite; }

    .pose-unknown .art, .pose-unknown .images { filter: grayscale(1); opacity: .55; }
    .art, .images { transition: filter .5s ease, opacity .5s ease; }

    /* ---------- custom images ---------- */
    .images { position: relative; width: 100%; height: 100%; }
    .layer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: var(--dlc-image-fit, contain);
      transition: opacity var(--dlc-duration) ease, transform var(--dlc-duration) var(--dlc-ease);
      will-change: opacity, transform;
    }
    .t-fade .layer.enter, .t-fade .layer.leave { opacity: 0; }
    .t-slide .layer.enter { opacity: 0; transform: translateX(35%); }
    .t-slide .layer.leave { opacity: 0; transform: translateX(-35%); }
    .t-zoom .layer.enter { opacity: 0; transform: scale(.82); }
    .t-zoom .layer.leave { opacity: 0; transform: scale(1.12); }
    .t-flip .layer { backface-visibility: hidden; }
    .t-flip .layer.enter { transform: perspective(700px) rotateY(90deg); opacity: 0; }
    .t-flip .layer:not(.enter):not(.leave) { transition-delay: calc(var(--dlc-duration) / 2); }
    .t-flip .layer.leave { transform: perspective(700px) rotateY(-90deg); opacity: 0; transition-duration: calc(var(--dlc-duration) / 2); }
    .t-none .layer { transition: none; }
    .pending .images.pulse .layer:last-child { animation: dlc-imgpulse 1.2s ease-in-out infinite; }
    .pose-jammed .images { animation: dlc-shake .42s ease-in-out 3; }

    /* ---------- info ---------- */
    .info {
      grid-area: info;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      text-align: center;
      min-width: 0;
    }
    .layout-horizontal .info { align-items: flex-start; text-align: start; align-self: center; }
    .layout-compact .info { flex-direction: row; flex-wrap: wrap; align-items: baseline; column-gap: 10px; row-gap: 0; text-align: start; align-self: start; }
    .status {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 1.3rem;
      font-weight: 600;
      line-height: 1.35;
      color: var(--dlc-state);
      transition: color var(--dlc-duration) ease;
    }
    .layout-compact .status { font-size: .95rem; gap: 6px; }
    .status svg { width: 1.05em; height: 1.05em; flex: none; }
    .changed, .error {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: .85rem;
      line-height: 1.4;
      color: var(--secondary-text-color, #727272);
      min-width: 0;
    }
    .changed span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .changed svg, .error svg { width: 14px; height: 14px; flex: none; }
    .error { color: var(--error-color, #db4437); }
    [hidden] { display: none !important; }

    .actions { grid-area: actions; display: flex; gap: 8px; justify-content: center; }
    .layout-horizontal .actions { justify-content: flex-start; align-self: start; }
    .btn {
      flex: 1 1 0;
      max-width: 150px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font: inherit;
      font-size: .9rem;
      font-weight: 500;
      color: var(--dlc-text);
      background: color-mix(in srgb, var(--dlc-text) 7%, transparent);
      border: 1px solid transparent;
      border-radius: 12px;
      padding: 9px 12px;
      cursor: pointer;
      transition: background .25s ease, color .25s ease, border-color .25s ease;
      -webkit-tap-highlight-color: transparent;
    }
    .btn svg { width: 18px; height: 18px; }
    .btn:hover { background: color-mix(in srgb, var(--dlc-text) 12%, transparent); }
    .btn:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 1px; }
    .btn[data-service="lock"].active { color: var(--dlc-locked); background: color-mix(in srgb, var(--dlc-locked) 15%, transparent); }
    .btn[data-service="unlock"].active, .btn[data-service="open"].active { color: var(--dlc-unlocked); background: color-mix(in srgb, var(--dlc-unlocked) 15%, transparent); }
    .btn.armed { border-color: currentColor; color: var(--dlc-unlocked); animation: dlc-armed 1s ease-in-out infinite; }
    .btn[data-service="lock"].armed { color: var(--dlc-locked); }
    .btn:disabled { opacity: .45; cursor: default; }

    .warning { padding: 16px; color: var(--error-color, #db4437); display: flex; gap: 8px; align-items: center; }
    .warning svg { width: 20px; height: 20px; flex: none; }

    .no-anim, .no-anim * { transition: none !important; animation: none !important; }
    /* animations: false: a still picture, nothing pulses, marches or shakes. */
    .still .halo, .still .ring, .still .key, .still .shake, .still .images, .still .layer, .still .btn, .still .burst { animation: none !important; }

    @keyframes dlc-burst { 0% { opacity: .85; transform: scale(1); } 100% { opacity: 0; transform: scale(1.14); } }
    @keyframes dlc-thunk { 0% { transform: scale(1); } 28% { transform: scale(.984) translateY(.7px); } 100% { transform: scale(1); } }
    @keyframes dlc-keyflash { 0% { opacity: .84; } 8% { opacity: .25; } 22% { opacity: 1; } 70% { opacity: 1; } 100% { opacity: .84; } }
    @keyframes dlc-keypulse { 0%, 100% { opacity: .3; } 50% { opacity: 1; } }
    @keyframes dlc-halo { 0%, 100% { opacity: .18; } 50% { opacity: .45; } }
    @keyframes dlc-march { to { stroke-dashoffset: -21; } }
    @keyframes dlc-shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-3.5px); } 75% { transform: translateX(3.5px); } }
    @keyframes dlc-blink { 0%, 100% { opacity: .9; } 50% { opacity: .25; } }
    @keyframes dlc-imgpulse { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
    @keyframes dlc-armed { 0%, 100% { border-color: currentColor; } 50% { border-color: transparent; } }

    @media (prefers-reduced-motion: reduce) {
      .pending .halo, .pending .ring, .pending .key, .pose-jammed .shake, .pose-jammed .images,
      .pose-jammed .ring, .pose-jammed .padlock .key, .shake.thunk, .btn.armed,
      .pending .images.pulse .layer:last-child { animation: none; }
    }
  `;

/* ------------------------------------------------------------------ */
/* The card                                                            */
/* ------------------------------------------------------------------ */

interface Els {
  card: HTMLElement;
  header: HTMLElement;
  name: HTMLElement;
  battery: HTMLButtonElement;
  battText: HTMLElement;
  battFill: Element | null;
  stage: HTMLElement;
  images: HTMLElement | null;
  art: HTMLElement | null;
  shake: HTMLElement | null;
  canvas: HTMLCanvasElement | null;
  hint: HTMLElement;
  status: HTMLElement;
  statusIcon: HTMLElement;
  statusText: HTMLElement;
  changed: HTMLElement;
  changedText: HTMLElement;
  error: HTMLElement;
  errorText: HTMLElement;
  keys: Element | null;
  burst: Element | null;
  buttons: HTMLButtonElement[];
}

interface BatteryInfo {
  level?: number;
  low?: boolean;
  binary?: boolean;
}

type Timer = ReturnType<typeof setTimeout> | undefined;

export class DoorLockCard extends HTMLElement {
  static getConfigElement(): HTMLElement {
    return document.createElement(LOCK_EDITOR_TAG);
  }

  static getStubConfig(hass?: HomeAssistant): Record<string, unknown> {
    const locks = Object.keys(hass?.states ?? {}).filter((e) => e.startsWith('lock.'));
    // No lock yet: the card picker shows a simulated one.
    if (!locks.length) return { demo: true };
    return { entity: locks[0], lock_type: detectLockType(hass, locks[0]) };
  }

  private _config?: LockCardConfig;
  /** The hass object the card draws from: Home Assistant's, or the simulation's in demo mode. */
  private _hass?: HomeAssistant;
  private _liveHass?: HomeAssistant;
  /** The lock entity this card shows (from `entity`, `device` or the simulation). */
  private _entity = '';
  private _demo?: DemoHass;
  private _demoLock = '';
  private _demoUnsub?: () => void;
  private _r?: Resolved;
  private _el?: Els;
  private _pending: { state: string; from: string; changed: string } | null = null;
  private _armed: { service: string; source: string } | null = null;
  /** A failed service call: Home Assistant's message, or the card says what it couldn't do. */
  private _error: { message?: string; service: string } | null = null;
  /** The language the card last drew in (Home Assistant's code for it). */
  private _language?: string;
  private _displayState: string | null = null;
  private _sig: string | null = null;
  private _buildKey: string | null = null;
  private _quiet = false;
  private _held = false;
  private _batCache: { entities: unknown; id: string | null } | null = null;
  private _imgLayer: HTMLImageElement | HTMLVideoElement | null = null;
  private _imgSrc: string | null = null;
  // Lock art: the rotating part, the pointer torch and the frame loop.
  private _turn = { angle: 0, vel: 0, target: 0, pending: false, still: false, wobble: 0, cheer: 0, rate: 8, last: 0 };
  private _torch: Torch = { x: 0, y: 0, k: 0, goalX: 0, goalY: 0, goal: 0 };
  private _sweep = 0;
  private _model: LockModel | null = null;
  private _mats?: Materials;
  private _base: LockBase | null = null;
  private _baseKey: string | null = null;
  private _ctx: CanvasRenderingContext2D | null = null;
  private _img?: ImageData;
  private _lit = false;
  private _raf = 0;
  private _resizeObserver?: ResizeObserver;
  private _timer?: ReturnType<typeof setInterval>;
  private _pendingTimer: Timer;
  private _armTimer: Timer;
  private _errorTimer: Timer;
  private _holdTimer: Timer;
  private _dblTimer: Timer;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  private _onResize = () => {
    if (this._el?.canvas) queueRender(this);
  };

  setConfig(config: LockCardConfig): void {
    if (!config || typeof config !== 'object') throw new Error('Invalid configuration');
    if (!config.entity && !config.device && !config.demo) throw new Error('Please set a lock entity, e.g. entity: lock.front_door');
    if (config.entity && String(config.entity).split('.')[0] !== 'lock') {
      throw new Error(`"${config.entity}" is not a lock entity (expected lock.*)`);
    }
    if (config.lock_type && !normalizeType(config.lock_type)) {
      throw new Error(`Unknown lock_type "${config.lock_type}". Use one of: ${Object.keys(LOCK_TYPES).join(', ')}`);
    }
    const prev = this._config;
    if (prev && (prev.entity !== config.entity || prev.device !== config.device || !!prev.demo !== !!config.demo)) {
      this._pending = null;
      this._displayState = null;
    }
    this._config = { ...config };
    this._buildKey = null;
    this._sig = null;
    this._batCache = null;
    this._setupDemo();
    this._render();
  }

  set hass(hass: HomeAssistant | undefined) {
    this._liveHass = hass;
    if (this._demo) {
      // The simulated lock keeps its own states, but speaks the user's language.
      if (this._languageCode() !== this._language) this._render();
      return;
    }
    this._hass = hass;
    this._render();
  }

  get hass(): HomeAssistant | undefined {
    return this._liveHass;
  }

  connectedCallback(): void {
    this._timer = setInterval(() => this._updateChanged(), 30000);
    window.addEventListener('resize', this._onResize);
    if (this._demo && !this._demoUnsub) this._subscribeDemo();
    this._sig = null;
    this._render();
    this._watchArt();
    if (this._model) this._wake();
  }

  disconnectedCallback(): void {
    clearInterval(this._timer);
    clearTimeout(this._pendingTimer);
    clearTimeout(this._armTimer);
    clearTimeout(this._errorTimer);
    clearTimeout(this._holdTimer);
    clearTimeout(this._dblTimer);
    window.removeEventListener('resize', this._onResize);
    this._resizeObserver?.disconnect();
    cancelAnimationFrame(this._raf);
    this._raf = 0;
    this._demoUnsub?.();
    this._demoUnsub = undefined;
  }

  getCardSize(): number {
    const r = this._config ? this._resolve() : null;
    if (!r) return 5;
    if (r.layout === 'compact') return r.showButtons ? 2 : 1;
    if (r.layout === 'horizontal') return Math.max(3, Math.ceil(r.artSize / 50));
    return 2 + Math.ceil(r.artSize / 50) + (r.showButtons ? 1 : 0);
  }

  getGridOptions() {
    const layout = this._config?.layout || DEFAULTS.layout;
    if (layout === 'compact') return { columns: 6, min_columns: 4, rows: 'auto' };
    if (layout === 'horizontal') return { columns: 12, min_columns: 6, rows: 'auto' };
    return { columns: 6, min_columns: 4, rows: 'auto' };
  }

  /* ----- demo mode ----- */

  private _setupDemo(): void {
    const want = !!this._config?.demo;
    const kind = demoKind(this._config?.lock_type);
    if (want && this._demo && this._demoKind === kind) return;
    this._demoUnsub?.();
    this._demoUnsub = undefined;
    this._demo = undefined;
    if (!want) {
      this._hass = this._liveHass;
      return;
    }
    const fx = lockFixture(kind);
    this._demo = new DemoHass().add(fx);
    this._demoKind = kind;
    this._demoLock = fixtureLock(fx);
    this._hass = this._demo.snapshot();
    if (this.isConnected) this._subscribeDemo();
  }

  private _demoKind?: LockDemoKind;

  private _subscribeDemo(): void {
    const demo = this._demo;
    if (!demo) return;
    this._demoUnsub = demo.subscribe((snap) => {
      if (this._demo !== demo) return;
      this._hass = snap;
      this._render();
    });
  }

  /** The lock this card shows: the simulated one, the configured entity, or the configured device's lock. */
  private _entityId(): string {
    const c = this._config;
    if (!c) return '';
    if (this._demo) return this._demoLock;
    if (c.entity) return c.entity;
    return deviceLock(this._hass, c.device) ?? '';
  }

  /* ----- configuration resolution ----- */

  private _resolve(): Resolved {
    const c = this._config!;
    const opt = (k: keyof typeof DEFAULTS): any => (c[k] !== undefined && c[k] !== null && c[k] !== '' ? c[k] : DEFAULTS[k]);
    const type = normalizeType(c.lock_type) || detectLockType(this._hass, this._entity || this._entityId());
    const info = LOCK_TYPES[type];
    const style = c.lock_style && info.styles[c.lock_style] ? c.lock_style : Object.keys(info.styles)[0];
    const view: LockView = c.view === 'exterior' || c.view === 'interior' ? c.view : info.view;
    const layout: LockLayout = c.layout === 'vertical' || c.layout === 'horizontal' || c.layout === 'compact' ? c.layout : DEFAULTS.layout;
    const customColor = cssColor(c.color);
    let finish = c.finish || (customColor ? 'custom' : info.finish);
    if (finish !== 'custom' && !FINISHES[finish]) finish = info.finish;
    const images: Record<string, unknown> = c.images && typeof c.images === 'object' ? c.images : {};
    const hasImages = IMAGE_STATES.some((s) => typeof images[s] === 'string' && (images[s] as string).trim());
    const artSize = Number(c.art_size) > 0 ? Number(c.art_size) : LAYOUT_ART_SIZE[layout];
    const still = c.animations === false;
    return {
      type,
      style,
      view,
      layout,
      finish,
      customColor,
      images,
      hasImages,
      artSize,
      showIndicator: !!opt('show_indicator'),
      showName: !!opt('show_name'),
      showStatus: !!opt('show_status'),
      showBattery: !!opt('show_battery'),
      showChanged: !!opt('show_last_changed'),
      showChangedBy: !!opt('show_changed_by'),
      showButtons: !!opt('show_buttons'),
      changedFormat: c.last_changed_format === 'absolute' || c.last_changed_format === 'both' ? c.last_changed_format : 'relative',
      confirm: c.confirm === true ? 'unlock' : ['none', 'unlock', 'lock', 'both'].includes(c.confirm) ? c.confirm : (DEFAULTS.confirm as 'none'),
      duration: still ? 0 : Math.max(0, Number(opt('animation_duration')) || 0),
      lowBattery: Number(opt('battery_low_threshold')) || 20,
      transition: ['fade', 'slide', 'zoom', 'flip', 'none'].includes(c.image_transition) ? c.image_transition : DEFAULTS.image_transition,
      imageFit: ['contain', 'cover', 'fill', 'scale-down'].includes(c.image_fit) ? c.image_fit : DEFAULTS.image_fit,
      still,
    };
  }

  // The finish to render, and a key that names it in the render cache.
  private _finish(r: Resolved): { key: string; spec: FinishSpec } {
    if (r.finish === 'custom' && r.customColor) {
      const rgb = this._resolveColor(r.customColor);
      if (rgb) return { key: `rgb${rgb.join(',')}`, spec: customFinish(rgb) };
    }
    const name = FINISHES[r.finish] ? r.finish : LOCK_TYPES[r.type].finish;
    return { key: name, spec: FINISHES[name] };
  }

  // Any CSS colour (including a theme variable) → [r, g, b].
  private _resolveColor(css: string): number[] | null {
    try {
      const probe = document.createElement('span');
      probe.style.color = css;
      if (!probe.style.color) return null;
      this.shadowRoot!.appendChild(probe);
      const resolved = getComputedStyle(probe).color || css;
      probe.remove();
      const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      if (!ctx) return null;
      ctx.fillStyle = '#000';
      ctx.fillStyle = resolved;
      ctx.fillRect(0, 0, 1, 1);
      return [...ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)];
    } catch {
      return null;
    }
  }

  /* ----- rendering ----- */

  /** The user's language: Home Assistant's, even in demo mode (the simulation speaks the browser's). */
  private _languageCode(): string | undefined {
    return hassLanguage(this._liveHass) ?? hassLanguage(this._hass);
  }

  private _render(): void {
    if (!this._config || !this._hass) return;
    this._language = this._languageCode();
    setLanguage(this._language);
    const entity = this._entityId();
    if (entity !== this._entity) {
      this._entity = entity;
      this._batCache = null;
      this._sig = null;
    }
    const stateObj = entity ? this._hass.states[entity] : undefined;
    if (!stateObj) {
      this._renderWarning(
        entity
          ? t('Entity not available: {entity}', { entity })
          : t('No lock found on this device. Set {entity} instead.', { entity: 'entity: lock.…' }),
      );
      return;
    }
    const r = this._resolve();
    const key = JSON.stringify([r, this._config.name]);
    if (key !== this._buildKey) {
      this._build(r);
      this._buildKey = key;
      this._r = r;
    }
    this._update(stateObj);
  }

  private _renderWarning(text: string): void {
    this._buildKey = null;
    this._sig = null;
    this._el = undefined;
    this._model = null;
    const root = this.shadowRoot!;
    root.innerHTML = `<style>${STYLE}</style><ha-card><div class="warning">${ICONS.alert}<span></span></div></ha-card>`;
    root.querySelector('.warning span')!.textContent = text;
  }

  private _build(r: Resolved): void {
    const root = this.shadowRoot!;
    this._model = r.hasImages ? null : lockModel(r.type, r.style, r.view);
    const stage = this._model ? artMarkup(this._model, r.showIndicator) : `<div class="images t-${r.transition}"></div>`;
    root.innerHTML = `<style>${STYLE}</style>
        <ha-card class="layout-${r.layout}${r.showButtons ? ' has-actions' : ''}${r.still ? ' still' : ''} no-anim">
          <div class="header"${r.showName ? '' : ' hidden'}>
            <div class="name"${r.showName ? '' : ' hidden'}></div>
            <button class="battery" type="button" hidden>${ICONS.battery}<span class="batt-text"></span></button>
          </div>
          <div class="stage${r.hasImages ? ' has-images' : ''}" role="button" tabindex="0">${stage}<div class="hint"></div></div>
          <div class="info">
            <div class="status"${r.showStatus ? '' : ' hidden'}><span class="status-icon"></span><span class="status-text"></span></div>
            <div class="changed" hidden>${ICONS.clock}<span class="changed-text"></span></div>
            <div class="error" hidden>${ICONS.alert}<span class="error-text"></span></div>
          </div>
          <div class="actions"${r.showButtons ? '' : ' hidden'}>
            <button class="btn" type="button" data-service="lock">${ICONS.locked}<span></span></button>
            <button class="btn" type="button" data-service="unlock">${ICONS.unlocked}<span></span></button>
            <button class="btn" type="button" data-service="open" hidden>${ICONS.open}<span></span></button>
          </div>
        </ha-card>`;

    const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T | null;
    this._el = {
      card: $('ha-card')!,
      header: $('.header')!,
      name: $('.name')!,
      battery: $<HTMLButtonElement>('.battery')!,
      battText: $('.batt-text')!,
      battFill: $<Element>('.batt-fill'),
      stage: $('.stage')!,
      images: $('.images'),
      art: $('.art'),
      shake: $('.shake'),
      canvas: $<HTMLCanvasElement>('.lock'),
      hint: $('.hint')!,
      status: $('.status')!,
      statusIcon: $('.status-icon')!,
      statusText: $('.status-text')!,
      changed: $('.changed')!,
      changedText: $('.changed-text')!,
      error: $('.error')!,
      errorText: $('.error-text')!,
      keys: $<Element>('.keys'),
      burst: $<Element>('.burst'),
      buttons: [...root.querySelectorAll<HTMLButtonElement>('.btn')],
    };
    this._imgLayer = null;
    this._imgSrc = null;
    this._displayState = null;
    this._sig = null;
    // The canvas is new, so whatever was painted on the old one is gone.
    this._base = null;
    this._baseKey = null;
    this._ctx = null;
    this._torch.k = this._torch.goal = 0;
    this._sweep = 0;
    this._turn.cheer = 0;

    // Theme variables derived from the config.
    const host = this.style;
    const c = this._config!;
    // Only set inline when configured, so themes / card-mod can override it.
    if ((c.animation_duration !== undefined && c.animation_duration !== '') || r.still) {
      host.setProperty('--dlc-duration', `${r.duration}ms`);
    } else {
      host.removeProperty('--dlc-duration');
    }
    host.setProperty('--dlc-art-size', `${r.artSize}px`);
    host.setProperty('--dlc-image-fit', r.imageFit);
    const colorVars: Record<string, string> = {
      locked_color: '--dlc-locked',
      unlocked_color: '--dlc-unlocked',
      jammed_color: '--dlc-jammed',
      pending_color: '--dlc-pending',
      unavailable_color: '--dlc-unavailable',
    };
    for (const [k, v] of Object.entries(colorVars)) {
      const col = cssColor(c[k]);
      if (col) host.setProperty(v, col);
      else host.removeProperty(v);
    }

    this._bindEvents();
    this._watchArt();
    // Let the first paint happen without transitions, then enable them.
    requestAnimationFrame(() => requestAnimationFrame(() => this._el?.card.classList.remove('no-anim')));
  }

  /* ----- lock art ----- */

  // Re-render whenever the art box gets a size or changes it.
  private _watchArt(): void {
    this._resizeObserver?.disconnect();
    const art = this._el?.art;
    if (!art || !this.isConnected) return;
    if (window.ResizeObserver) {
      this._resizeObserver = new ResizeObserver(() => queueRender(this));
      this._resizeObserver.observe(art);
    }
    queueRender(this);
  }

  /** Draws everything that stays still. Called from the render queue. */
  renderArt(): void {
    const el = this._el;
    const r = this._r;
    if (!el || !el.canvas || !el.art || !r || !this._model || !this.isConnected) return;
    const size = el.art.clientHeight;
    if (!size) return; // not laid out yet; the resize observer calls back
    const px = Math.max(48, Math.min(640, Math.round(size * Math.min(window.devicePixelRatio || 1, 2.5))));
    const finish = this._finish(r);
    const key = [drawnAs(r.type), r.style, r.view, finish.key, px].join('|');
    if (key === this._baseKey) return;
    this._baseKey = key;
    const mats = materialsFor(finish.spec);
    const model = this._model;
    this._mats = mats;
    this._base = lockBase(key, () => renderBase(model, mats, px));
    el.canvas.width = el.canvas.height = px;
    this._ctx = el.canvas.getContext('2d');
    if (!this._ctx) return;
    this._img = this._ctx.createImageData(px, px);
    this._lit = true; // forces a full repaint
    this._paint();
    el.canvas.classList.add('ready');
  }

  // Composes one frame: the base, the torch if it is on, and the turning part.
  private _paint(angle?: number): void {
    const base = this._base;
    if (!base || !this._ctx || !this._img || !this._model || !this._mats) return;
    if (angle === undefined) angle = this._turn.angle;
    const data = this._img.data;
    const torch = this._torch.k > 0.004 ? this._torch : null;
    if (torch || this._lit) {
      if (torch) applyTorch(data, base, this._mats, torch);
      else data.set(base.rgba);
      paintTurn(data, data, base, this._model, this._mats, angle, torch);
      this._ctx.putImageData(this._img, 0, 0);
      this._lit = !!torch;
      return;
    }
    const [x, y, w, h] = paintTurn(data, base.rgba, base, this._model, this._mats, angle, null);
    this._ctx.putImageData(this._img, 0, 0, x, y, w, h);
  }

  // Turns the thumbturn / key plug to match the lock's state.
  private _setPose(pose: string, pending: boolean, cheer: number): void {
    if (!this._model) {
      if (cheer) this._celebrate();
      return;
    }
    const turn = this._turn;
    turn.target = POSE_ANGLE[pose] || 0;
    turn.pending = pending;
    turn.cheer = cheer || 0;
    const ms = this._duration();
    turn.still = ms <= 0;
    // The spring settles in about the configured duration, with a slight overshoot.
    turn.rate = 4 / (0.74 * Math.max(0.12, ms / 1000));
    if (turn.still || this._el!.card.classList.contains('no-anim')) {
      turn.angle = turn.target;
      turn.vel = 0;
      turn.cheer = 0;
      if (cheer) this._arrive(cheer);
      this._paint();
    }
    this._wake();
  }

  private _duration(): number {
    if (this._r?.still) return 0;
    const css = getComputedStyle(this).getPropertyValue('--dlc-duration').trim();
    const v = parseFloat(css);
    if (Number.isNaN(v)) return this._r?.duration ?? DEFAULTS.animation_duration;
    return /ms$/.test(css) ? v : v * 1000;
  }

  private _wake(): void {
    if (!this._raf && this.isConnected) {
      this._turn.last = 0;
      this._raf = requestAnimationFrame(this._frame);
    }
  }

  private _frame = (now: number): void => {
    this._raf = 0;
    if (!this._el || !this._model) return;
    const turn = this._turn;
    const torch = this._torch;
    const dt = turn.last ? Math.min(0.05, (now - turn.last) / 1000) : 0.016;
    turn.last = now;
    let busy = false;

    // Spring towards the target angle.
    const w = turn.rate;
    const steps = Math.ceil(dt / 0.004);
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      turn.vel += (-w * w * (turn.angle - turn.target) - 2 * 0.74 * w * turn.vel) * h;
      turn.angle += turn.vel * h;
    }
    const off = Math.abs(turn.angle - turn.target);
    if (off < 0.002 && Math.abs(turn.vel) < 0.03) {
      turn.angle = turn.target;
      turn.vel = 0;
    } else {
      busy = true;
    }
    if (turn.cheer && off < 0.07) {
      const cheer = turn.cheer;
      turn.cheer = 0;
      this._arrive(cheer);
    }

    // While the lock is working, the turn strains a little against the motor.
    const calm = REDUCED_MOTION.matches || turn.still;
    turn.wobble = turn.pending && !calm ? Math.min(1, turn.wobble + dt * 2.5) : Math.max(0, turn.wobble - dt * 5);
    if (turn.wobble > 0) busy = true;
    const shown = turn.angle + Math.sin(now / 150) * 0.055 * turn.wobble;

    // A sweep of light across the lock when it lands, unless the pointer is already lighting it.
    if (this._sweep) {
      const t = (now - this._sweep) / 650;
      if (t >= 1 || torch.goal > 0) {
        this._sweep = 0;
        if (!torch.goal) torch.k = 0;
      } else if (t >= 0) {
        torch.x = -100 + 200 * t;
        torch.y = -55 + 50 * t;
        torch.k = Math.sin(Math.PI * t) * 0.8;
      }
      busy = true;
    } else {
      const ease = 1 - Math.exp(-dt * 14);
      torch.x += (torch.goalX - torch.x) * ease;
      torch.y += (torch.goalY - torch.y) * ease;
      torch.k += (torch.goal - torch.k) * (1 - Math.exp(-dt * 9));
      if (Math.abs(torch.goal - torch.k) < 0.004) torch.k = torch.goal;
      else busy = true;
      if (torch.k > 0 && Math.abs(torch.goalX - torch.x) + Math.abs(torch.goalY - torch.y) > 0.3) busy = true;
    }

    this._paint(shown);
    if (busy) this._raf = requestAnimationFrame(this._frame);
  };

  // The turn has reached its stop: a ring of light and, for a clean lock or
  // unlock, a small jolt and a glint.
  private _arrive(cheer: number): void {
    this._celebrate();
    const el = this._el!;
    const calm = REDUCED_MOTION.matches || this._turn.still || el.card.classList.contains('no-anim');
    if (calm || cheer !== 2 || !el.shake) return;
    const shake = el.shake;
    shake.classList.remove('thunk');
    void shake.getBoundingClientRect();
    shake.classList.add('thunk');
    if (!this._torch.goal) this._sweep = performance.now();
  }

  // Points the torch at a pointer event, or switches it off.
  private _aim(ev: PointerEvent | null): void {
    const canvas = this._el?.canvas;
    if (!canvas) return;
    const torch = this._torch;
    if (!ev) {
      torch.goal = 0;
    } else {
      const box = canvas.getBoundingClientRect();
      if (!box.width) return;
      torch.goalX = ((ev.clientX - box.left) / box.width) * ART - HALF;
      torch.goalY = ((ev.clientY - box.top) / box.height) * ART - HALF;
      if (!torch.goal && torch.k < 0.01) {
        torch.x = torch.goalX;
        torch.y = torch.goalY;
      }
      torch.goal = 1;
    }
    this._wake();
  }

  private _bindEvents(): void {
    const { stage, battery, buttons } = this._el!;
    const hasDouble = () => {
      const a = this._actionConfig('double_tap');
      return !!a.action && a.action !== 'none';
    };
    stage.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (this._held) {
        this._held = false;
        return;
      }
      if (hasDouble()) {
        if (this._dblTimer) {
          clearTimeout(this._dblTimer);
          this._dblTimer = undefined;
          this._runAction('double_tap');
        } else {
          this._dblTimer = setTimeout(() => {
            this._dblTimer = undefined;
            this._runAction('tap');
          }, 250);
        }
        return;
      }
      this._runAction('tap');
    });
    stage.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        this._runAction('tap');
      }
    });
    const cancelHold = () => clearTimeout(this._holdTimer);
    stage.addEventListener('pointerdown', (ev) => {
      if (ev.button !== undefined && ev.button !== 0) return;
      this._held = false;
      cancelHold();
      this._holdTimer = setTimeout(() => {
        this._held = true;
        this._runAction('hold');
      }, 500);
      // The lock gives a little under the finger, and catches the light.
      stage.classList.add('pressed');
      this._aim(ev);
    });
    stage.addEventListener('pointermove', (ev) => {
      if (ev.pointerType !== 'touch' || stage.classList.contains('pressed')) this._aim(ev);
    });
    for (const t of ['pointerup', 'pointerleave', 'pointercancel'] as const) {
      stage.addEventListener(t, (ev) => {
        cancelHold();
        stage.classList.remove('pressed');
        // A mouse keeps lighting the lock for as long as it hovers.
        if (t !== 'pointerup' || ev.pointerType !== 'mouse') this._aim(null);
      });
    }
    stage.addEventListener('contextmenu', (ev) => ev.preventDefault());

    battery.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (this._demo) return;
      const id = this._batteryEntityId();
      fire(this, 'hass-more-info', { entityId: id || this._entity });
    });
    for (const btn of buttons) {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this._request(btn.dataset.service ?? '', 'button');
      });
    }
  }

  private _update(stateObj: HassEntity): void {
    const r = this._r!;
    const el = this._el;
    if (!el) return;
    const hass = this._hass!;

    // Optimistic pending state is cleared once HA reports anything new.
    if (this._pending && (stateObj.state !== this._pending.from || stateObj.last_changed !== this._pending.changed)) {
      this._clearPending();
    }
    const raw = this._pending ? this._pending.state : stateObj.state;
    const meta = STATES[raw] || STATES.unknown;
    const battery = r.showBattery ? this._batteryInfo(stateObj) : null;
    const supportsOpen = ((stateObj.attributes.supported_features || 0) & SUPPORT_OPEN) !== 0;

    const sig = JSON.stringify([
      raw,
      stateObj.last_changed,
      stateObj.attributes.friendly_name,
      stateObj.attributes.changed_by,
      battery,
      this._armed?.service,
      this._error,
      supportsOpen,
      hass.locale?.language,
      this._language,
    ]);
    if (sig === this._sig) return;
    this._sig = sig;

    // State classes drive every animation.
    const card = el.card;
    for (const c of [...card.classList]) {
      if (c.startsWith('pose-') || c.startsWith('tone-')) card.classList.remove(c);
    }
    card.classList.add(`pose-${meta.pose}`, `tone-${meta.tone}`);
    card.classList.toggle('pending', !!meta.pending);
    if (meta.pending && el.keys) el.keys.classList.remove('flash');

    const prev = this._displayState;
    this._displayState = raw;
    if (prev !== raw) {
      // A lock that has just landed in a settled state gets a flourish
      // once the turn arrives: 2 for a clean lock/unlock, 1 otherwise.
      const settled = !!prev && !meta.pending && !this._quiet;
      const clean = meta.tone === 'locked' || meta.tone === 'unlocked';
      this._quiet = false;
      this._setPose(meta.pose, !!meta.pending, settled ? (clean ? 2 : 1) : 0);
    }

    if (r.hasImages) this._setImage(raw, !!meta.pending);

    // Header
    const name = this._config!.name || stateObj.attributes.friendly_name || this._entity;
    el.name.textContent = name;
    this._renderBattery(battery);

    // Status
    const stateLabel = this._stateLabel(stateObj, raw, meta);
    el.statusText.textContent = stateLabel;
    el.statusIcon.innerHTML =
      meta.pose === 'locked' || meta.pose === 'locking'
        ? ICONS.locked
        : meta.pose === 'jammed' || meta.pose === 'unknown'
          ? ICONS.alert
          : meta.pose === 'open' || meta.pose === 'opening'
            ? ICONS.open
            : ICONS.unlocked;

    // Last changed
    this._updateChanged(stateObj);

    // Error
    const error = this._error ? this._error.message || this._failText(this._error.service) : '';
    el.error.hidden = !error;
    el.errorText.textContent = error;

    // Confirmation hint
    const armedStage = this._armed && this._armed.source === 'stage';
    el.stage.classList.toggle('armed-stage', !!armedStage);
    if (armedStage) {
      el.hint.textContent = this._confirmText(this._armed!.service);
      el.hint.classList.toggle('lock', this._armed!.service === 'lock');
    }

    // Buttons
    const lockedish = raw === 'locked' || raw === 'locking';
    const unlockedish = raw === 'unlocked' || raw === 'unlocking';
    const openish = raw === 'open' || raw === 'opening';
    const unavailable = stateObj.state === 'unavailable';
    for (const btn of el.buttons) {
      const svc = btn.dataset.service ?? '';
      if (svc === 'open') btn.hidden = !supportsOpen;
      const armed = this._armed && this._armed.source === 'button' && this._armed.service === svc;
      btn.classList.toggle('armed', !!armed);
      btn.classList.toggle('active', svc === 'lock' ? lockedish : svc === 'unlock' ? unlockedish : openish);
      btn.disabled = unavailable;
      btn.querySelector('span')!.textContent = armed ? this._confirmText(svc, true) : this._serviceLabel(svc);
    }

    // Accessibility + tap affordance
    const tap = this._actionConfig('tap');
    el.stage.classList.toggle('no-tap', !tap || tap.action === 'none');
    const next = tap && tap.action === 'toggle' ? this._toggleService(stateObj.state) : null;
    const said = { name, state: stateLabel };
    el.stage.setAttribute(
      'aria-label',
      next === 'lock'
        ? t('{name}: {state}. Activate to lock.', said)
        : next === 'unlock'
          ? t('{name}: {state}. Activate to unlock.', said)
          : t('{name}: {state}.', said),
    );
  }

  private _celebrate(): void {
    const el = this._el;
    if (!el || el.card.classList.contains('no-anim') || this._r?.still) return;
    const retrigger = (node: Element | null, cls: string) => {
      if (!node) return;
      node.classList.remove(cls);
      void node.getBoundingClientRect();
      node.classList.add(cls);
    };
    retrigger(el.burst, 'go');
    retrigger(el.keys, 'flash');
  }

  private _stateLabel(stateObj: HassEntity, raw: string, meta: StateMeta): string {
    const hass = this._hass;
    try {
      if (hass?.formatEntityState) {
        const s = raw === stateObj.state ? hass.formatEntityState(stateObj) : hass.formatEntityState(stateObj, raw);
        if (s && s !== raw) return s;
      }
    } catch {
      /* fall through */
    }
    return meta.label();
  }

  /** A button's word: Home Assistant's own, or the card's in the user's language. */
  private _serviceLabel(svc: string): string {
    const fallback = svc === 'lock' ? tx('action', 'Lock') : svc === 'unlock' ? t('Unlock') : svc === 'open' ? tx('action', 'Open') : svc;
    return localize(this._hass, `ui.card.lock.${svc}`, fallback);
  }

  /** The confirmation on an armed button (short) or over the lock. */
  private _confirmText(svc: string, short?: boolean): string {
    if (short) return svc === 'lock' ? t('Confirm lock?') : svc === 'open' ? t('Confirm open?') : t('Confirm unlock?');
    return svc === 'lock' ? t('Tap again to lock') : svc === 'open' ? t('Tap again to open') : t('Tap again to unlock');
  }

  /** What the card says when a call fails without a message of its own. */
  private _failText(svc: string): string {
    return svc === 'lock' ? t('Could not lock') : svc === 'open' ? t('Could not open') : t('Could not unlock');
  }

  /* ----- last changed ----- */

  private _updateChanged(stateObj?: HassEntity): void {
    const el = this._el;
    const r = this._r;
    if (!el || !r || !this._hass) return;
    // Also runs on a timer, between draws: in the language the card last drew in.
    setLanguage(this._language);
    stateObj = stateObj || this._hass.states[this._entity];
    if (!stateObj || !r.showChanged) {
      el.changed.hidden = true;
      return;
    }
    const when = new Date(stateObj.last_changed);
    if (Number.isNaN(when.getTime())) {
      el.changed.hidden = true;
      return;
    }
    const parts: string[] = [];
    if (r.changedFormat !== 'absolute') parts.push(this._relative(when));
    if (r.changedFormat !== 'relative') parts.push(this._absolute(when));
    // Integrations that can't tell who did it report a placeholder ("unknown", "None") rather than
    // leaving changed_by empty: show nothing for those.
    const by = r.showChangedBy ? String(stateObj.attributes.changed_by ?? '').trim() : '';
    let text = parts.join(' · ');
    if (by && !/^(unknown|unavailable|none|null|undefined|n\/a)$/i.test(by)) text += ` · ${by}`;
    el.changed.hidden = false;
    el.changedText.textContent = text;
    el.changed.title = this._absolute(when, true);
  }

  private _lang(): string {
    const h = this._hass;
    return h?.locale?.language || h?.language || navigator.language || 'en';
  }

  private _relative(date: Date): string {
    const lang = this._lang();
    const secs = (date.getTime() - Date.now()) / 1000;
    const abs = Math.abs(secs);
    let rtf: Intl.RelativeTimeFormat;
    try {
      rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
    } catch {
      rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
    }
    // "Just now" in English and in the languages the cards are translated to; Intl's "now" in any other.
    if (abs < 45) return lang.startsWith('en') || language() !== 'en' ? t('Just now') : rtf.format(0, 'second');
    const steps: Array<[number, Intl.RelativeTimeFormatUnit, number]> = [
      [60, 'second', 1],
      [3600, 'minute', 60],
      [86400, 'hour', 3600],
      [604800, 'day', 86400],
      [2629800, 'week', 604800],
      [31557600, 'month', 2629800],
      [Infinity, 'year', 31557600],
    ];
    for (const [limit, unit, div] of steps) {
      if (abs < limit) {
        const s = rtf.format(Math.round(secs / div), unit);
        return s.charAt(0).toLocaleUpperCase(lang) + s.slice(1);
      }
    }
    return '';
  }

  private _absolute(date: Date, full?: boolean): string {
    const h = this._hass;
    const loc = h?.locale;
    const opts: Intl.DateTimeFormatOptions = {};
    if (loc?.time_format === '12') opts.hour12 = true;
    if (loc?.time_format === '24') opts.hour12 = false;
    if (loc?.time_zone === 'server' && h?.config?.time_zone) opts.timeZone = h.config.time_zone;
    const sameDay = new Date().toDateString() === date.toDateString();
    const fmt: Intl.DateTimeFormatOptions = full
      ? { dateStyle: 'full', timeStyle: 'medium' }
      : sameDay
        ? { hour: 'numeric', minute: '2-digit' }
        : { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' };
    try {
      return new Intl.DateTimeFormat(this._lang(), { ...fmt, ...opts }).format(date);
    } catch {
      return date.toLocaleString();
    }
  }

  /* ----- battery ----- */

  private _batteryEntityId(): string | null {
    const c = this._config!;
    const h = this._hass;
    if (c.battery_entity) return c.battery_entity;
    if (!h) return null;
    const entity = this._entity;
    // The device scan only needs to rerun when the entity registry changes.
    if (!this._batCache || this._batCache.entities !== h.entities) {
      let id: string | null = null;
      const reg = h.entities?.[entity];
      if (reg?.device_id) {
        const siblings = Object.values(h.entities)
          .filter((e) => e.device_id === reg.device_id && e.entity_id !== entity)
          .map((e) => h.states[e.entity_id])
          .filter(Boolean);
        const pick = (domain: string) => siblings.find((s) => s.entity_id.startsWith(domain + '.') && s.attributes.device_class === 'battery');
        const found = pick('sensor') || pick('binary_sensor');
        id = found ? found.entity_id : null;
      }
      this._batCache = { entities: h.entities, id };
    }
    if (this._batCache.id) return this._batCache.id;
    const obj = entity.split('.')[1];
    return [`sensor.${obj}_battery`, `sensor.${obj}_battery_level`].find((e) => h.states[e]) || null;
  }

  private _batteryInfo(stateObj: HassEntity): BatteryInfo | null {
    const h = this._hass!;
    const id = this._batteryEntityId();
    if (id) {
      const b = h.states[id];
      if (!b || b.state === 'unavailable' || b.state === 'unknown') return null;
      if (id.startsWith('binary_sensor.')) return { low: b.state === 'on', binary: true };
      const v = parseFloat(b.state);
      return Number.isNaN(v) ? null : { level: v };
    }
    const attr = stateObj.attributes.battery_level ?? stateObj.attributes.battery;
    const v = parseFloat(attr);
    return Number.isNaN(v) ? null : { level: v };
  }

  private _renderBattery(info: BatteryInfo | null): void {
    const { battery, battText, battFill, header } = this._el!;
    const r = this._r!;
    // The header row disappears entirely when it would be empty.
    header.hidden = !r.showName && !info;
    if (!info) {
      battery.hidden = true;
      return;
    }
    battery.hidden = false;
    const low = r.lowBattery;
    let pct: number;
    let level: string;
    if (info.binary) {
      pct = info.low ? 12 : 100;
      level = info.low ? t('Low') : t('OK');
    } else {
      pct = Math.max(0, Math.min(100, info.level ?? 0));
      level = `${Math.round(pct)}%`;
    }
    battText.textContent = level;
    const isLow = info.binary ? info.low : pct <= low;
    const isWarn = !info.binary && !isLow && pct <= low * 2;
    battery.classList.toggle('low', !!isLow);
    battery.classList.toggle('warn', !!isWarn);
    if (battFill) battFill.setAttribute('width', String(Math.max(1.2, (17.2 * pct) / 100)));
    battery.title = t('Battery: {level}', { level });
    battery.setAttribute('aria-label', battery.title);
  }

  /* ----- custom images ----- */

  private _imageFor(state: string): { src: string; exact: boolean } | null {
    const im = this._r!.images;
    for (const k of IMAGE_FALLBACK[state] || IMAGE_FALLBACK.unknown) {
      const v = im[k];
      if (typeof v === 'string' && v.trim()) return { src: v.trim(), exact: k === state };
    }
    return null;
  }

  private _setImage(state: string, pending: boolean): void {
    const box = this._el?.images;
    if (!box) return;
    const img = this._imageFor(state);
    box.classList.toggle('pulse', !!(pending && img && !img.exact));
    if (!img || img.src === this._imgSrc) {
      if (this._imgLayer instanceof HTMLVideoElement) this._imgLayer.loop = pending;
      return;
    }
    const video = isVideo(img.src);
    let layer: HTMLImageElement | HTMLVideoElement;
    if (video) {
      const v = document.createElement('video');
      Object.assign(v, { muted: true, autoplay: true, playsInline: true, loop: pending });
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      layer = v;
    } else {
      const im = document.createElement('img');
      im.alt = '';
      im.decoding = 'async';
      layer = im;
    }
    layer.className = 'layer';
    layer.src = img.src;
    const old = this._imgLayer;
    this._imgLayer = layer;
    this._imgSrc = img.src;
    const animate = !!old && this._r!.transition !== 'none' && !this._el!.card.classList.contains('no-anim');
    if (animate) layer.classList.add('enter');
    box.appendChild(layer);
    if (layer instanceof HTMLVideoElement) layer.play?.()?.catch(() => {});
    if (!old) return;
    if (!animate) {
      old.remove();
      return;
    }
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        layer.classList.remove('enter');
        old.classList.add('leave');
      }),
    );
    setTimeout(() => old.remove(), this._r!.duration + 100);
  }

  /* ----- actions ----- */

  private _actionConfig(kind: string): ActionConfig {
    const c = this._config!;
    const cfg = c[`${kind}_action`];
    if (cfg && typeof cfg === 'object') return cfg as ActionConfig;
    if (typeof cfg === 'string') return { action: cfg };
    return { action: kind === 'tap' ? 'toggle' : kind === 'hold' ? 'more-info' : 'none' };
  }

  private _toggleService(state: string): string | null {
    if (state === 'locked' || state === 'jammed' || state === 'locking') return 'unlock';
    if (state === 'unlocked' || state === 'open' || state === 'unknown' || state === 'unlocking') return 'lock';
    return null;
  }

  private _runAction(kind: string): void {
    const cfg = this._actionConfig(kind);
    const hass = this._hass;
    if (!cfg || !hass) return;
    const entity = cfg.entity || this._entity;
    const confirmed = () => {
      if (!cfg.confirmation) return true;
      const text = (typeof cfg.confirmation === 'object' && cfg.confirmation.text) || t('Are you sure?');
      return window.confirm(text);
    };
    switch (cfg.action) {
      case 'toggle': {
        if (this._pending) return;
        const st = hass.states[this._entity];
        const svc = st && this._toggleService(st.state);
        if (svc) this._request(svc, 'stage');
        return;
      }
      case 'lock':
      case 'unlock':
      case 'open':
        this._request(cfg.action, 'stage');
        return;
      case 'more-info':
        // The simulated lock has no details dialog to open.
        if (!this._demo) fire(this, 'hass-more-info', { entityId: entity });
        return;
      case 'navigate':
        if (!cfg.navigation_path || !confirmed()) return;
        if (cfg.navigation_replace) history.replaceState(null, '', cfg.navigation_path);
        else history.pushState(null, '', cfg.navigation_path);
        fire(window, 'location-changed', { replace: !!cfg.navigation_replace });
        return;
      case 'url':
        if (cfg.url_path && confirmed()) window.open(cfg.url_path, '_blank', 'noopener');
        return;
      case 'perform-action':
      case 'call-service': {
        const svc = cfg.perform_action || cfg.service;
        if (!svc || !confirmed()) return;
        const [domain, service] = svc.split('.', 2);
        void hass.callService(domain, service, cfg.data || cfg.service_data || {}, cfg.target as any);
        return;
      }
      case 'none':
        return;
      default:
        fire(this, 'hass-action', { config: { entity, [`${kind}_action`]: cfg }, action: kind });
    }
  }

  private _needsConfirm(svc: string): boolean {
    const mode = this._r!.confirm;
    if (mode === 'both') return true;
    if (mode === 'unlock') return svc === 'unlock' || svc === 'open';
    if (mode === 'lock') return svc === 'lock';
    return false;
  }

  private _request(svc: string, source: string): void {
    if (this._needsConfirm(svc) && !(this._armed && this._armed.service === svc && this._armed.source === source)) {
      this._armed = { service: svc, source };
      clearTimeout(this._armTimer);
      this._armTimer = setTimeout(() => {
        this._armed = null;
        this._sig = null;
        this._render();
      }, 4000);
      this._sig = null;
      this._render();
      return;
    }
    clearTimeout(this._armTimer);
    this._armed = null;
    this._callLock(svc);
  }

  private _callLock(svc: string): void {
    const hass = this._hass;
    const entity = this._entity;
    const st = hass?.states[entity];
    if (!hass || !st) return;
    const target = ({ lock: 'locked', unlock: 'unlocked', open: 'open' } as Record<string, string>)[svc];
    if (st.state !== target) {
      this._pending = {
        state: ({ lock: 'locking', unlock: 'unlocking', open: 'opening' } as Record<string, string>)[svc],
        from: st.state,
        changed: st.last_changed,
      };
      clearTimeout(this._pendingTimer);
      this._pendingTimer = setTimeout(
        () => {
          // The lock never answered, so fall back without the flourish.
          this._clearPending();
          this._quiet = true;
          this._sig = null;
          this._render();
        },
        svc === 'open' ? 10000 : 30000,
      );
    }
    this._setError(null);
    this._sig = null;
    this._render();
    const data: Record<string, unknown> = { entity_id: entity };
    if (this._config!.code) data.code = String(this._config!.code);
    Promise.resolve(hass.callService('lock', svc, data)).catch((err: any) => {
      if (this._pending) this._quiet = true;
      this._clearPending();
      this._setError({ message: err?.message || undefined, service: svc });
    });
  }

  private _clearPending(): void {
    this._pending = null;
    clearTimeout(this._pendingTimer);
  }

  private _setError(error: { message?: string; service: string } | null): void {
    this._error = error;
    clearTimeout(this._errorTimer);
    if (error) {
      this._errorTimer = setTimeout(() => this._setError(null), 6000);
    }
    this._sig = null;
    this._render();
  }
}

// Exposed for the demo pages and debugging, as Door Lock Card did.
(window as any).DoorLockCardInfo = { version: typeof __VERSION__ === 'string' ? __VERSION__ : 'dev', finishes: FINISHES, lockTypes: LOCK_TYPES };
