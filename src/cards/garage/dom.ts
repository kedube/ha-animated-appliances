/** Small DOM and Home Assistant helpers for the garage door card, carried over from the MyQ card. */
import {
  mdiAlertCircle,
  mdiAlertCircleOutline,
  mdiAlertOctagonOutline,
  mdiArrowDown,
  mdiArrowExpand,
  mdiArrowUp,
  mdiBatteryAlertVariantOutline,
  mdiCar,
  mdiCarArrowLeft,
  mdiCarArrowRight,
  mdiCarBattery,
  mdiCctv,
  mdiCheck,
  mdiCheckCircleOutline,
  mdiChevronDown,
  mdiChevronRight,
  mdiClockAlertOutline,
  mdiClose,
  mdiCloudOffOutline,
  mdiCounter,
  mdiEngine,
  mdiEyedropperVariant,
  mdiGarageAlertVariant,
  mdiGarageOpenVariant,
  mdiGarageVariant,
  mdiGestureTapButton,
  mdiImageOutline,
  mdiLightbulb,
  mdiLightbulbOn,
  mdiLightbulbOutline,
  mdiLock,
  mdiLockOpenVariant,
  mdiMicrophone,
  mdiMotionSensor,
  mdiPlay,
  mdiRefresh,
  mdiRemote,
  mdiRemoteOff,
  mdiStop,
} from '@mdi/js';
import type { HassEntity, HomeAssistant } from '../../ha-types';

/**
 * The icons the card draws, by their Material Design name. Drawn as inline SVG rather than
 * <ha-icon>, so they show wherever the card does (the demo page, screenshots) without loading
 * Home Assistant's icon set.
 */
const ICONS: Record<string, string> = {
  'mdi:alert-circle': mdiAlertCircle,
  'mdi:alert-circle-outline': mdiAlertCircleOutline,
  'mdi:alert-octagon-outline': mdiAlertOctagonOutline,
  'mdi:arrow-down': mdiArrowDown,
  'mdi:arrow-expand': mdiArrowExpand,
  'mdi:arrow-up': mdiArrowUp,
  'mdi:battery-alert-variant-outline': mdiBatteryAlertVariantOutline,
  'mdi:car': mdiCar,
  'mdi:car-arrow-left': mdiCarArrowLeft,
  'mdi:car-arrow-right': mdiCarArrowRight,
  'mdi:car-battery': mdiCarBattery,
  'mdi:cctv': mdiCctv,
  'mdi:check': mdiCheck,
  'mdi:check-circle-outline': mdiCheckCircleOutline,
  'mdi:chevron-down': mdiChevronDown,
  'mdi:chevron-right': mdiChevronRight,
  'mdi:clock-alert-outline': mdiClockAlertOutline,
  'mdi:close': mdiClose,
  'mdi:cloud-off-outline': mdiCloudOffOutline,
  'mdi:counter': mdiCounter,
  'mdi:engine': mdiEngine,
  'mdi:eyedropper-variant': mdiEyedropperVariant,
  'mdi:garage-alert-variant': mdiGarageAlertVariant,
  'mdi:garage-open-variant': mdiGarageOpenVariant,
  'mdi:garage-variant': mdiGarageVariant,
  'mdi:gesture-tap-button': mdiGestureTapButton,
  'mdi:image-outline': mdiImageOutline,
  'mdi:lightbulb': mdiLightbulb,
  'mdi:lightbulb-on': mdiLightbulbOn,
  'mdi:lightbulb-outline': mdiLightbulbOutline,
  'mdi:lock': mdiLock,
  'mdi:lock-open-variant': mdiLockOpenVariant,
  'mdi:microphone': mdiMicrophone,
  'mdi:motion-sensor': mdiMotionSensor,
  'mdi:play': mdiPlay,
  'mdi:refresh': mdiRefresh,
  'mdi:remote': mdiRemote,
  'mdi:remote-off': mdiRemoteOff,
  'mdi:stop': mdiStop,
};

type Child = Node | string | number | null | undefined | false | Child[];
type Props = Record<string, unknown>;

/** Create an element. Props named on* add listeners; text sets textContent; booleans toggle attributes. */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props?: Props, ...children: Child[]): HTMLElementTagNameMap[K];
export function h(tag: string, props: Props = {}, ...children: Child[]): HTMLElement {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === 'class') element.className = String(value);
    else if (key === 'text') element.textContent = String(value);
    else if (key === 'style' && typeof value === 'object') {
      for (const [name, rule] of Object.entries(value as Record<string, string>)) {
        if (name.startsWith('--')) element.style.setProperty(name, rule);
        else (element.style as unknown as Record<string, string>)[name] = rule;
      }
    } else if (key.startsWith('on') && typeof value === 'function') {
      element.addEventListener(key.slice(2), value as EventListener);
    } else if (key === 'dataset') Object.assign(element.dataset, value);
    else element.setAttribute(key, value === true ? '' : String(value));
  }
  append(element, children);
  return element;
}

function append(element: HTMLElement, children: Child[]): void {
  for (const child of children.flat(Infinity as 1) as Child[]) {
    if (child === undefined || child === null || child === false) continue;
    element.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
}

const SVG = 'http://www.w3.org/2000/svg';

/** An icon by its Material Design name ("mdi:garage-variant"). */
export function icon(name: string, className?: string): SVGSVGElement {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('mdi');
  if (className) for (const c of className.split(/\s+/)) if (c) svg.classList.add(c);
  const path = document.createElementNS(SVG, 'path');
  path.setAttribute('fill', 'currentColor');
  svg.append(path);
  setIcon(svg, name);
  return svg;
}

/** Change the icon an icon() element shows. */
export function setIcon(svg: Element, name: string): void {
  svg.setAttribute('data-icon', name);
  svg.firstElementChild?.setAttribute('d', ICONS[name] ?? ICONS['mdi:garage-variant']);
}

export function fire(node: EventTarget, type: string, detail: unknown = {}): void {
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
}

export function toast(node: EventTarget, message: string): void {
  fire(node, 'hass-notification', { message });
}

export function moreInfo(node: EventTarget, entityId: string | undefined | null): void {
  if (entityId) fire(node, 'hass-more-info', { entityId });
}

/**
 * Ask the Home Assistant apps to vibrate: "success", "warning", "failure", "light", "medium",
 * "heavy", or "selection". Browsers without the apps ignore it.
 */
export function haptic(type: string): void {
  window.dispatchEvent(new CustomEvent('haptic', { detail: type, bubbles: true, composed: true }));
}

/** Localized state text, using Home Assistant's own formatter when available. */
export function formatState(hass: HomeAssistant | null | undefined, stateObj: HassEntity | undefined, value?: string): string {
  if (!stateObj) return value ?? '';
  try {
    if (typeof hass?.formatEntityState === 'function') return hass.formatEntityState(stateObj, value);
  } catch {
    // Fall back to the raw state below.
  }
  // Without Home Assistant's formatting (the demo), a state word still reads as a word: "Closed".
  const raw = value ?? stateObj.state;
  const text = /^[a-z][a-z_]*$/.test(raw) ? raw.charAt(0).toUpperCase() + raw.slice(1).replace(/_/g, ' ') : raw;
  const unit = value === undefined ? stateObj.attributes?.unit_of_measurement : undefined;
  return unit ? `${text} ${unit}` : text;
}

/** Entity name without the device name prefix that Home Assistant adds to friendly names. */
export function entityLabel(stateObj: HassEntity | undefined, deviceName: string): string {
  const name: string = stateObj?.attributes?.friendly_name ?? '';
  if (deviceName && name.toLowerCase().startsWith(`${deviceName.toLowerCase()} `)) {
    const label = name.slice(deviceName.length + 1);
    return label.charAt(0).toLocaleUpperCase() + label.slice(1);
  }
  return name;
}

export function relativeTime(value: string | number, locale: string): string {
  const time = new Date(value).getTime();
  if (Number.isNaN(time)) return '';
  const seconds = (time - Date.now()) / 1000;
  const abs = Math.abs(seconds);
  let formatter: Intl.RelativeTimeFormat;
  try {
    formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  } catch {
    formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  }
  if (abs < 45) return formatter.format(0, 'second');
  if (abs < 45 * 60) return formatter.format(Math.round(seconds / 60), 'minute');
  if (abs < 22 * 3600) return formatter.format(Math.round(seconds / 3600), 'hour');
  if (abs < 6 * 86400) return formatter.format(Math.round(seconds / 86400), 'day');
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(time);
}

function unitFormatter(locale: string, unit: string): Intl.NumberFormat {
  try {
    return new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'short' });
  } catch {
    return new Intl.NumberFormat('en', { style: 'unit', unit, unitDisplay: 'short' });
  }
}

/** A short, localized length of time such as "25 min", "2 hr 5 min", or "3 days 4 hr". */
export function formatDuration(milliseconds: number, locale: string): string {
  const minutes = Math.max(0, Math.floor(milliseconds / 60000));
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const rest = minutes % 60;
  const parts: string[] = [];
  if (days) parts.push(unitFormatter(locale, 'day').format(days));
  if (hours) parts.push(unitFormatter(locale, 'hour').format(hours));
  if (!days && (rest || !hours)) parts.push(unitFormatter(locale, 'minute').format(rest));
  try {
    return new Intl.ListFormat(locale, { style: 'narrow', type: 'unit' }).format(parts);
  } catch {
    return parts.join(' ');
  }
}

/** A whole percentage in the locale's own style ("40 %", "40%"). */
export function formatPercent(fraction: number, locale: string): string {
  try {
    return new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 }).format(fraction);
  } catch {
    return `${Math.round(fraction * 100)}%`;
  }
}

/** When something happened: the time today, the weekday this week, or the date before that. */
export function formatEventTime(time: number, locale: string, timeFormat?: string): string {
  const date = new Date(time);
  const now = new Date();
  const clock: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit' };
  if (timeFormat === '12') clock.hour12 = true;
  else if (timeFormat === '24') clock.hour12 = false;
  let options = clock;
  if (date.toDateString() !== now.toDateString()) {
    options =
      now.getTime() - date.getTime() < 6 * 86400000 ? { weekday: 'short', ...clock } : { month: 'short', day: 'numeric', ...clock };
  }
  try {
    return new Intl.DateTimeFormat(locale, options).format(date);
  } catch {
    return new Intl.DateTimeFormat('en', options).format(date);
  }
}

export function supportsFeature(stateObj: HassEntity | undefined | null, feature: number): boolean {
  return ((stateObj?.attributes?.supported_features ?? 0) & feature) !== 0;
}

/** Read a per-browser preference, tolerating storage that is blocked or unavailable. */
export function readPreference<T>(key: string, fallback: T): T {
  try {
    // The MyQ card kept the same preferences under its own prefix; a door shown there keeps its view.
    const value = window.localStorage.getItem(`garage-door-card:${key}`) ?? window.localStorage.getItem(`myq-panel:${key}`);
    return value === null ? fallback : (JSON.parse(value) as T);
  } catch {
    return fallback;
  }
}

export function writePreference(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(`garage-door-card:${key}`, JSON.stringify(value));
  } catch {
    // Preferences are a convenience; ignore storage that is unavailable.
  }
}
