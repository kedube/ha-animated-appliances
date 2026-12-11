import { css, html, svg } from 'lit';
import type { TemplateResult } from 'lit';
import type { Bill } from './stats';
import { locale, msg, t, tn } from '../i18n';

export interface Bar {
  label: string;
  value: number;
  /** Tooltip text. */
  title?: string;
  highlight?: boolean;
  partial?: boolean;
}

/** Compact daily-usage bar chart in the theme's colours. */
export function barChart(bars: Bar[], unit: string, digits = 1, label = msg('Daily usage')): TemplateResult {
  if (!bars.length) return html``;
  const W = 300;
  const H = 86;
  const top = 14;
  const bottom = 16;
  const max = Math.max(...bars.map((b) => b.value), 0.001);
  const gap = 3;
  const bw = (W - gap * (bars.length - 1)) / bars.length;
  const avg = bars.filter((b) => !b.partial).reduce((s, b) => s + b.value, 0) / Math.max(1, bars.filter((b) => !b.partial).length);
  const y = (v: number) => top + (H - top - bottom) * (1 - v / max);
  return html`<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label=${t(label)}>
    ${avg > 0
      ? svg`<line x1="0" x2=${W} y1=${y(avg)} y2=${y(avg)} class="avg" />
          <text x=${W} y=${y(avg) - 3} class="avg-t" text-anchor="end">${t('avg {value} {unit}', { value: avg.toFixed(digits), unit })}</text>`
      : null}
    ${bars.map((b, i) => {
      const x = i * (bw + gap);
      const h = Math.max(1.5, H - bottom - y(b.value));
      return svg`<g>
        <title>${b.title ?? `${b.label}: ${b.value.toFixed(digits)} ${unit}`}</title>
        <rect x=${x} y=${H - bottom - h} width=${bw} height=${h} rx=${Math.min(3, bw / 3)}
          class=${`bar ${b.highlight ? 'hl' : ''} ${b.partial ? 'partial' : ''}`} />
        ${bars.length <= 16 || i % 2 === 0 ? svg`<text x=${x + bw / 2} y=${H - 4} class="lbl" text-anchor="middle">${b.label}</text>` : null}
      </g>`;
    })}
  </svg>`;
}

/**
 * Usage bill by bill, for a meter that is only read for the bill: up to the last 12, each labelled
 * with the month of its reading.
 */
export function billChart(bills: Bill[], unit: string): TemplateResult {
  const last = bills.slice(-12);
  const day = (d: Date) => d.toLocaleDateString(locale(), { month: 'short', day: 'numeric' });
  const bars: Bar[] = last.map((b, i) => {
    const read = new Date(b.to);
    read.setDate(read.getDate() + 1);
    return {
      label: read.toLocaleDateString(locale(), { month: 'short' }),
      value: b.value,
      highlight: i === last.length - 1,
      title: tn('{from} – {to}: {value} {unit} over {n} day', '{from} – {to}: {value} {unit} over {n} days', b.days, {
        from: day(b.from),
        to: day(b.to),
        value: Math.round(b.value),
        unit,
      }),
    };
  });
  return html`<div>
    <div class="section-title">
      <span>${tn('Last {n} bill', 'Last {n} bills', last.length)}</span><span class="aside">${t('{unit} · National Grid bills', { unit })}</span>
    </div>
    ${barChart(bars, unit, 0, msg('Usage per bill'))}
  </div>`;
}

export const chartStyles = css`
  .chart {
    width: 100%;
    height: 96px;
    display: block;
    overflow: visible;
  }
  .chart .bar {
    fill: color-mix(in srgb, var(--aa-accent) 55%, transparent);
  }
  .chart .bar.hl {
    fill: var(--aa-accent);
  }
  .chart .bar.partial {
    fill: color-mix(in srgb, var(--aa-accent) 30%, transparent);
  }
  .chart .lbl {
    font-size: 8px;
    fill: var(--aa-fg2);
  }
  .chart .avg {
    stroke: var(--aa-fg2);
    stroke-dasharray: 3 3;
    stroke-width: 0.8;
    opacity: 0.6;
    vector-effect: non-scaling-stroke;
  }
  .chart .avg-t {
    font-size: 8px;
    fill: var(--aa-fg2);
  }
  .section-title {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 0.78rem;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    color: var(--aa-fg2);
    margin: 2px 0 6px;
  }
  .section-title .aside {
    text-transform: none;
    letter-spacing: 0;
  }
`;
