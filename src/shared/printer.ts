import { css, html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import type { HassEntity, HomeAssistant } from '../ha-types';
import { isAvailable } from '../ha-types';
import { t } from '../i18n';

/** Helpers the 3D printer cards share: durations, clocks, values in the units Home Assistant shows, and their details. */

/** One of the job's or the printer's facts in a card's details: a label, its value, the entity it opens. */
export interface Fact {
  k: string;
  v: string;
  id?: string;
  /** What hovering it shows, where that's more than the value (a file's whole path). */
  title?: string;
}

/** The details' grid of small tiles, and a hint's small print. */
export const factStyles = css`
  .hint {
    font-size: 0.78rem;
    color: var(--aa-fg2);
    line-height: 1.35;
  }
  .facts {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
    gap: 6px;
  }
  .fact {
    display: grid;
    gap: 1px;
    min-width: 0;
    padding: 7px 10px;
    border-radius: 10px;
    border: none;
    background: var(--aa-surface);
    font: inherit;
    color: inherit;
    text-align: left;
  }
  button.fact {
    cursor: pointer;
  }
  button.fact:hover {
    background: var(--aa-surface-strong);
  }
  .fact .k {
    font-size: 0.7rem;
    color: var(--aa-fg2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .fact .v {
    font-size: 0.82rem;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-variant-numeric: tabular-nums;
  }
  /* Translations run longer than the English the tiles were drawn for: a name or value may take two lines. */
  .fact .k:not(:lang(en)),
  .fact .v:not(:lang(en)) {
    white-space: normal;
    hyphens: auto;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
  /* wider tiles, so that a serial number fits on a line where there's room, and wraps where there isn't */
  .facts.wrap {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  }
  .facts.wrap .v {
    white-space: normal;
    overflow-wrap: anywhere;
  }
`;

/**
 * The details (or another set of facts, under `head`, or none if it's empty): a tile per fact, each
 * opening its entity when `open` is given (not in a demo). With `wrap`, a long value wraps rather than
 * being cut short (a serial number has to be read whole).
 */
export function factsRow(items: Fact[], open?: (id: string) => void, head = t('Details'), wrap = false): TemplateResult | typeof nothing {
  if (!items.length) return nothing;
  return html`<div class="row">
    ${head ? html`<div class="row-head"><span>${head}</span></div>` : nothing}
    <div class="facts ${wrap ? 'wrap' : ''}">
      ${items.map((i) => {
        const body = html`<span class="k">${i.k}</span><span class="v" title=${i.title ?? i.v}>${i.v}</span>`;
        const id = i.id;
        return id && open ? html`<button class="fact" @click=${() => open(id)}>${body}</button>` : html`<div class="fact">${body}</div>`;
      })}
    </div>
  </div>`;
}

/** "1 h 23 min", "23 min". */
export function duration(min: number): string {
  const m = Math.max(0, Math.round(min));
  const h = Math.floor(m / 60);
  return h ? (m % 60 ? t('{h} h {m} min', { h, m: m % 60 }) : t('{h} h', { h })) : t('{m} min', { m });
}

/** "1h23m", "23m": a printer's own screen's way. */
export function shortDuration(min: number): string {
  const m = Math.max(0, Math.round(min));
  const h = Math.floor(m / 60);
  return h ? `${h}h${String(m % 60).padStart(2, '0')}m` : `${m}m`;
}

/** "changing_filament" → "Changing filament". */
export const sentence = (s: string) => s.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());

/** Minutes in each unit Home Assistant can show a duration in. */
const MINUTES: Record<string, number> = { μs: 1 / 6e7, µs: 1 / 6e7, ms: 1 / 60000, s: 1 / 60, min: 1, h: 60, d: 1440, w: 10080 };

/**
 * A duration sensor's value in minutes, whatever unit Home Assistant shows it
 * in: an integration's native unit can differ from the one shown, new
 * entities may default to hours, and anyone can change the unit an entity
 * shows in its settings.
 */
export function entityMinutes(e: HassEntity | undefined): number | undefined {
  if (!e || !isAvailable(e)) return undefined;
  const v = parseFloat(e.state);
  if (!Number.isFinite(v)) return undefined;
  const u = String(e.attributes.unit_of_measurement ?? 'min');
  return v * (MINUTES[u] ?? MINUTES[u.toLowerCase()] ?? 1);
}

/**
 * A sensor's value and the unit Home Assistant shows it in, with as many
 * decimals as suit that unit (`digits` by unit, else `fallback`).
 */
export function measured(e: HassEntity | undefined, digits: Record<string, number>, fallback: number): { value: number; unit: string; digits: number } | undefined {
  if (!e || !isAvailable(e)) return undefined;
  const value = parseFloat(e.state);
  if (!Number.isFinite(value)) return undefined;
  const unit = String(e.attributes.unit_of_measurement ?? '');
  return { value, unit, digits: digits[unit] ?? fallback };
}

/** A timestamp sensor's moment, if it holds one. */
export function entityDate(e: HassEntity | undefined): Date | undefined {
  if (!e || !isAvailable(e)) return undefined;
  const d = new Date(e.state);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

/**
 * A moment's time of day in Home Assistant's language and time zone
 * ("5:32 PM"); with `day`, the weekday before it when it isn't today
 * ("Tue 11:40 PM").
 */
export function clockText(h: HomeAssistant | undefined, d: Date | undefined, day = false): string | undefined {
  if (!d) return undefined;
  const lang = h?.locale?.language || undefined;
  const tz = h?.config?.time_zone;
  const zone = tz ? { timeZone: tz } : {};
  try {
    const time = d.toLocaleTimeString(lang, { hour: 'numeric', minute: '2-digit', ...zone });
    if (!day) return time;
    const ymd = (x: Date) => x.toLocaleDateString('en-CA', zone);
    if (ymd(d) === ymd(new Date())) return time;
    return `${d.toLocaleDateString(lang, { weekday: 'short', ...zone })} ${time}`;
  } catch {
    return d.toLocaleTimeString();
  }
}
