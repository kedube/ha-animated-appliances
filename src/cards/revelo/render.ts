import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { segText } from '../../shared/segments';
import { t } from '../../i18n';

/** Landis+Gyr Revelo E360 residential meter, front view under its clear cover. */
export interface ReveloView {
  /** Six digit slots (may include one '.'). */
  lcdMain: string;
  lcdId: string;
  lcdUnit: string;
  /** Energy is being exported (solar). */
  reverse: boolean;
  meterNumber: string;
  formLine: string;
  dark: boolean;
}

export const VB: [number, number] = [460, 300];
export const MC = { x: 150, y: 151 };
const COVER_R = 128;
const FACE_R = 114;

/** Right-align a number into `slots` 7-segment positions. */
export function fitDigits(value: number | undefined, decimals: number, slots = 6): string {
  if (value === undefined || !Number.isFinite(value)) return ' '.repeat(slots - 1) + '-';
  let s = Math.abs(value).toFixed(decimals);
  const digitsOnly = s.replace('.', '');
  if (digitsOnly.length > slots) {
    // Drop decimals, then keep the least significant digits like a rolling register.
    s = Math.round(Math.abs(value)).toString().slice(-slots);
  }
  const n = s.replace('.', '').length;
  return ' '.repeat(Math.max(0, slots - n)) + s;
}

function barcode(x: number, y: number, w: number, h: number, seed: string): SVGTemplateResult {
  const bars: SVGTemplateResult[] = [];
  let cx = x;
  let k = 0;
  for (const ch of (seed + 'X9Z2Q7').repeat(6)) {
    const c = ch.charCodeAt(0) + k++;
    const bw = 0.35 + (c % 3) * 0.32;
    const gap = 0.3 + ((c >> 2) % 3) * 0.28;
    if (cx + bw > x + w) break;
    bars.push(svg`<rect x=${cx.toFixed(2)} y=${y} width=${bw.toFixed(2)} height=${h} />`);
    cx += bw + gap;
  }
  return svg`<g fill="#202224">${bars}</g>`;
}

function lcd(v: ReveloView, uid: string): SVGTemplateResult {
  const x = MC.x - 60;
  const y = MC.y - 66;
  const w = 108;
  const h = 32;
  const segOn = '#1b1e19';
  const segOff = 'rgba(20,24,18,0.07)';
  return svg`
    <!-- raised bezel -->
    <rect x=${x - 7} y=${y - 6} width=${w + 14} height=${h + 12} rx="3" fill="#e9e9e5" />
    <rect x=${x - 7} y=${y - 6} width=${w + 14} height=${h + 12} rx="3" fill="none" stroke="#9c9e98" stroke-width="0.8" />
    <rect x=${x - 5} y=${y + h + 3.4} width=${w + 10} height="1.6" fill="#000" opacity="0.08" />
    <rect x=${x - 1.2} y=${y - 1.2} width=${w + 2.4} height=${h + 2.4} rx="1.2" fill="#7c8077" />
    <rect x=${x} y=${y} width=${w} height=${h} rx="0.8" fill=${`url(#${uid}-lcd)`} />
    <!-- item id -->
    ${segText(v.lcdId, x + 4, y + 4.5, 4.2, 7.6, { on: segOn, off: segOff, weight: 0.22, slant: 0.06 }, 0.35)}
    <!-- main register -->
    ${segText(v.lcdMain, x + 17, y + 4.5, 9.4, 17.5, { on: segOn, off: segOff, weight: 0.2, slant: 0.07 }, 0.3)}
    <text x=${x + 92.5} y=${y + 21.5} font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="5.6" fill=${segOn}>${v.lcdUnit}</text>
    <!-- energy-flow (virtual disk) indicator; segments lit per frame -->
    <g class="disk" transform=${`translate(${x + 17} ${y + 25.2})`}>
      ${Array.from({ length: 6 }, (_, i) => svg`<path class="dseg" d=${v.reverse ? `M${i * 6 + 4} 0 L${i * 6} 1.8 L${i * 6 + 4} 3.6 Z` : `M${i * 6} 0 L${i * 6 + 4} 1.8 L${i * 6} 3.6 Z`}
        fill=${segOn} opacity="0.1" />`)}
    </g>
    <text x=${x + 58} y=${y + 28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${segOn} opacity=${v.reverse ? 1 : 0.12}>REC</text>
    <text x=${x + 67} y=${y + 28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${segOn} opacity=${v.reverse ? 0.12 : 1}>DEL</text>
    <!-- network signal -->
    <g transform=${`translate(${x + 96} ${y + 25})`} fill=${segOn}>
      <rect x="0" y="2.6" width="1.4" height="1.4" /><rect x="2.2" y="1.4" width="1.4" height="2.6" /><rect x="4.4" y="0" width="1.4" height="4" />
    </g>
    <!-- glass glare -->
    <path d=${`M${x} ${y} H${x + w} V${y + 9} Q${x + w * 0.5} ${y + 13} ${x} ${y + 8} Z`} fill="#fff" opacity="0.13" />`;
}

export function renderRevelo(v: ReveloView, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const { x: cx, y: cy } = MC;
  const sans = "Helvetica, Arial, sans-serif";
  return html`<svg viewBox="0 0 ${VB[0]} ${VB[1]}" preserveAspectRatio="xMidYMid meet" role="img"
    aria-label=${t('Landis+Gyr Revelo electric meter')}>
    <defs>
      <radialGradient id=${id('face')} cx="0.45" cy="0.4" r="0.65">
        <stop offset="0" stop-color="#e6e6e1" />
        <stop offset="0.75" stop-color="#d8d8d2" />
        <stop offset="1" stop-color="#c3c4bd" />
      </radialGradient>
      <linearGradient id=${id('lcd')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#9ea592" />
        <stop offset="1" stop-color="#b7bda9" />
      </linearGradient>
      <linearGradient id=${id('ring')} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f4f6f8" />
        <stop offset="0.35" stop-color="#9aa1a9" />
        <stop offset="0.55" stop-color="#e9edf0" />
        <stop offset="0.8" stop-color="#7c838b" />
        <stop offset="1" stop-color="#c9ced3" />
      </linearGradient>
      <radialGradient id=${id('cover')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.86" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="0.97" stop-color="#dfe8f0" stop-opacity="0.35" />
        <stop offset="1" stop-color="#ffffff" stop-opacity="0.75" />
      </radialGradient>
      <linearGradient id=${id('glare')} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.5" />
        <stop offset="0.35" stop-color="#fff" stop-opacity="0.06" />
        <stop offset="0.6" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${id('side')} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#e8eef3" stop-opacity="0.2" />
        <stop offset="1" stop-color="#5d6772" stop-opacity="0.55" />
      </linearGradient>
      <linearGradient id=${id('port')} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f7f8f9" />
        <stop offset="0.5" stop-color="#9ba2a9" />
        <stop offset="1" stop-color="#e3e6e9" />
      </linearGradient>
      <radialGradient id=${id('shadow')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.7" stop-color="#000" stop-opacity=${v.dark ? 0.55 : 0.28} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('led')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ff5a3c" stop-opacity="1" />
        <stop offset="1" stop-color="#ff2d1a" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- soft drop shadow -->
    <circle cx=${cx + 6} cy=${cy + 9} r=${COVER_R + 14} fill=${url('shadow')} />
    <!-- socket sealing ring -->
    <circle cx=${cx} cy=${cy} r=${COVER_R + 7} fill="none" stroke=${url('ring')} stroke-width="9" />
    <circle cx=${cx} cy=${cy} r=${COVER_R + 2.4} fill="#2a2d31" />
    <!-- clear cover: side wall seen towards the lower right -->
    <circle cx=${cx + 4} cy=${cy + 6} r=${COVER_R - 1} fill=${url('side')} />
    <!-- face plate -->
    <circle cx=${cx} cy=${cy} r=${FACE_R + 5} fill="#bfc0ba" />
    <circle cx=${cx} cy=${cy} r=${FACE_R} fill=${url('face')} />
    <circle cx=${cx} cy=${cy} r=${FACE_R - 1} fill="none" stroke="#fff" stroke-opacity="0.6" stroke-width="1" />
    <!-- molded side ribs and mounting notches -->
    ${[-1, 1].map(
      (s) => svg`<path d=${`M${cx + s * 96} ${cy - 50} Q${cx + s * 106} ${cy} ${cx + s * 96} ${cy + 50}`} fill="none" stroke="#b9bab4" stroke-width="5" opacity="0.7" />`,
    )}
    ${[
      [-62, -86],
      [62, -86],
      [-64, 88],
      [66, 86],
    ].map(([dx, dy]) => svg`<rect x=${cx + dx - 3} y=${cy + dy - 2} width="6" height="4" rx="1" fill="#2b2d30" opacity="0.75" transform=${`rotate(${Math.atan2(dy, dx) * 57.3 + 90} ${cx + dx} ${cy + dy})`} />`)}
    <circle cx=${cx - 100} cy=${cy - 44} r="2" fill="#a9aaa4" />
    <circle cx=${cx + 101} cy=${cy - 43} r="2" fill="#a9aaa4" />
    <circle cx=${cx} cy=${cy + 111} r="2" fill="#a9aaa4" />
    <g fill="#55585c"><rect x=${cx - 74} y=${cy - 84} width="1.3" height="5" /><rect x=${cx - 71} y=${cy - 84} width="1.3" height="5" /><rect x=${cx - 68} y=${cy - 84} width="1.3" height="5" /></g>

    <!-- nameplate label -->
    <g transform=${`translate(${cx - 45} ${cy - 97})`}>
      <rect width="90" height="17" rx="1.5" fill="#d6d7d3" stroke="#8b8d88" stroke-width="0.5" />
      <rect x="2.5" y="2.4" width="34" height="7.4" rx="0.8" fill="#1b1c1e" />
      <text x="19.5" y="8.4" text-anchor="middle" font-family=${sans} font-weight="700" font-size="5.6" fill="#f4f4f2">Landis+Gyr</text>
      <text x="40" y="6.6" font-family=${sans} font-weight="700" font-size="4" fill="#1b1c1e">REVELO® LTE-M</text>
      <text x="44" y="11.2" font-family=${sans} font-size="3.6" fill="#1b1c1e">${v.meterNumber.slice(-8)}</text>
      ${barcode(40, 12.4, 34, 3, v.meterNumber)}
      <rect x="77" y="3" width="10" height="8" rx="1.6" fill="none" stroke="#1b1c1e" stroke-width="0.5" />
      <text x="82" y="8.6" text-anchor="middle" font-family=${sans} font-weight="700" font-size="3.4" fill="#1b1c1e">Wi‑Fi</text>
      ${[0, 1, 2, 3].map((i) => svg`<rect x="3" y=${11.6 + i * 1.3} width=${i % 2 ? 26 : 31} height="0.5" fill="#3a3c3f" />`)}
    </g>

    ${lcd(v, uid)}

    <!-- tab slides -->
    ${[-1, 1].map((s) => {
      const bx = cx + (s < 0 ? -62 : 6);
      const by = cy - 4;
      return svg`<g>
        <path d=${`M${bx} ${by - 2.2} H${bx + 38} M${bx} ${by + 2.2} H${bx + 38}`} stroke="#6b6d6a" stroke-width="1.6" stroke-linecap="round" />
        <circle cx=${s < 0 ? bx + 2 : bx + 36} cy=${by} r="5.2" fill="#cfd0cb" stroke="#7d7f7b" stroke-width="0.8" />
        <circle cx=${s < 0 ? bx + 1.4 : bx + 35.4} cy=${by - 1} r="2" fill="#fff" opacity="0.5" />
      </g>`;
    })}
    <!-- optical port -->
    <g transform=${`translate(${cx + 52} ${cy - 10})`}>
      <rect x="-16" y="-15" width="32" height="30" rx="7" fill=${url('port')} stroke="#7b8188" stroke-width="0.8" />
      <rect x="-11" y="-6" width="22" height="12" rx="6" fill="#2d3034" />
      <rect x="-9" y="-4" width="18" height="8" rx="4" fill="#8e959c" />
      <rect x="-1" y="-4" width="2" height="8" fill="#3a3e43" />
      ${[[-12.5, -11.5], [12.5, -11.5], [-12.5, 11.5], [12.5, 11.5]].map(([a, b]) => svg`<circle cx=${a} cy=${b} r="1.3" fill="#5a6066" />`)}
    </g>
    <!-- test LED and demand-reset button -->
    <g transform=${`translate(${cx + 84} ${cy - 18})`}>
      <circle r="6.4" fill="#d9dad5" stroke="#8a8c87" stroke-width="0.8" />
      <circle r="3.2" fill="#3b1a16" />
      <circle class="test-led" r="3.2" fill="#ff3b23" opacity="0" />
      <circle class="test-glow" r="11" fill=${url('led')} opacity="0" />
    </g>
    <circle cx=${cx + 88} cy=${cy + 8} r="6.6" fill="#d3d4cf" stroke="#8a8c87" stroke-width="0.8" />
    <circle cx=${cx + 87} cy=${cy + 6.6} r="3" fill="#fff" opacity="0.45" />

    <!-- type / rating text and meter id -->
    <g font-family=${sans} fill="#1b1c1e">
      <text x=${cx - 52} y=${cy + 15} font-size="4.6" font-weight="700">Type E360</text>
      <text x=${cx - 22} y=${cy + 15.4} font-size="6.4" font-weight="700" letter-spacing="2.6">REVELO</text>
      <text x=${cx + 22} y=${cy + 15.4} font-size="6.4" font-weight="700">®-SD</text>
      <text x=${cx - 50} y=${cy + 23.5} font-size="4.6" font-weight="700" textLength="100" lengthAdjust="spacingAndGlyphs">${v.formLine}</text>
      ${barcode(cx - 50, cy + 26, 100, 6, v.meterNumber + 'A')}
      <text x=${cx} y=${cy + 36} font-size="3.2" text-anchor="middle">*${v.meterNumber.padStart(10, '0')}000*</text>
      <text x=${cx} y=${cy + 47.5} font-size="12" font-weight="700" text-anchor="middle" letter-spacing="0.4">${v.meterNumber}</text>
      <text x=${cx} y=${cy + 56} font-size="5" font-weight="700" text-anchor="middle">Landis+Gyr</text>
      <text x=${cx - 50} y=${cy + 58} font-size="3.6">-412</text>
      <text x=${cx - 50} y=${cy + 62.5} font-size="3.6">0624</text>
      ${barcode(cx - 34, cy + 58.5, 66, 4, v.meterNumber + 'B')}
      <text x=${cx} y=${cy + 68} font-size="4.2" text-anchor="middle" letter-spacing="0.6">${v.meterNumber.split('').reverse().join('').slice(0, 9).replace(/(\d{3})(?=\d)/g, '$1 ')}</text>
    </g>

    <!-- clear polycarbonate cover -->
    <circle cx=${cx} cy=${cy} r=${COVER_R} fill=${url('cover')} />
    <circle cx=${cx} cy=${cy} r=${COVER_R} fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="1.4" />
    <circle cx=${cx} cy=${cy} r=${COVER_R - 6} fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="1" />
    <path d=${`M${cx - COVER_R * 0.86} ${cy - COVER_R * 0.32} A${COVER_R} ${COVER_R} 0 0 1 ${cx + COVER_R * 0.2} ${cy - COVER_R * 0.97}
      A${COVER_R * 0.8} ${COVER_R * 0.8} 0 0 0 ${cx - COVER_R * 0.86} ${cy - COVER_R * 0.32} Z`} fill=${url('glare')} />
    <path d=${`M${cx + COVER_R * 0.62} ${cy + COVER_R * 0.62} A${COVER_R} ${COVER_R} 0 0 1 ${cx + COVER_R * 0.12} ${cy + COVER_R * 0.93}`}
      fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="2.4" stroke-linecap="round" />
  </svg>`;
}

/** Per-frame updates: energy-flow segments and the calibrated test LED. */
export function applyMeterFrame(root: ParentNode, diskPhase: number, ledIntensity: number): void {
  const segs = root.querySelectorAll('.dseg');
  const lit = Math.floor(diskPhase * segs.length) % Math.max(1, segs.length);
  segs.forEach((el, i) => el.setAttribute('opacity', i === lit ? '1' : i === (lit + segs.length - 1) % segs.length ? '0.35' : '0.1'));
  root.querySelector('.test-led')?.setAttribute('opacity', ledIntensity.toFixed(3));
  root.querySelector('.test-glow')?.setAttribute('opacity', (ledIntensity * 0.9).toFixed(3));
}
