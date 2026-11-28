import { css, html, svg } from 'lit';
import type { TemplateResult } from 'lit';

export interface Bar {
  label: string;
  value: number;
  /** Tooltip text. */
  title?: string;
  highlight?: boolean;
  partial?: boolean;
}

/** Compact daily-usage bar chart in the theme's colours. */
export function barChart(bars: Bar[], unit: string, digits = 1): TemplateResult {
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
  return html`<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Daily usage">
    ${avg > 0
      ? svg`<line x1="0" x2=${W} y1=${y(avg)} y2=${y(avg)} class="avg" />
          <text x=${W} y=${y(avg) - 3} class="avg-t" text-anchor="end">avg ${avg.toFixed(digits)} ${unit}</text>`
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
