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
      <!-- the optical port's satin metal plate, its slot's lip and cavity, its screws (colours from a photo) -->
      <linearGradient id=${id('port')} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#a8a395" />
        <stop offset="0.45" stop-color="#8f8979" />
        <stop offset="1" stop-color="#a29d8f" />
      </linearGradient>
      <linearGradient id=${id('portlip')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#4f483a" />
        <stop offset="0.45" stop-color="#8d8676" />
        <stop offset="1" stop-color="#ecebe8" />
      </linearGradient>
      <linearGradient id=${id('portslot')} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#5b4c35" />
        <stop offset="1" stop-color="#3d3424" />
      </linearGradient>
      <radialGradient id=${id('screw')} cx="0.45" cy="0.4" r="0.6">
        <stop offset="0.3" stop-color="#f2f4f7" />
        <stop offset="1" stop-color="#a9aeb4" />
      </radialGradient>
      <radialGradient id=${id('shadow')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.7" stop-color="#000" stop-opacity=${v.dark ? 0.55 : 0.28} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${id('led')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ff5a3c" stop-opacity="1" />
        <stop offset="1" stop-color="#ff2d1a" stop-opacity="0" />
      </radialGradient>
      <!-- the test LED's mounting, its lens and the demand-reset button (colours from a photo of the meter) -->
      <radialGradient id=${id('drop')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.5" stop-color="#3a3628" stop-opacity="0.6" />
        <stop offset="0.75" stop-color="#3a3628" stop-opacity="0.38" />
        <stop offset="1" stop-color="#3a3628" stop-opacity="0" />
      </radialGradient>
      <linearGradient id=${id('flange')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#e2e3e6" />
        <stop offset="0.6" stop-color="#d3d5d5" />
        <stop offset="1" stop-color="#bfc0bd" />
      </linearGradient>
      <linearGradient id=${id('collar')} x1="0" x2="0.3" y1="0" y2="1">
        <stop offset="0" stop-color="#d6d7d5" />
        <stop offset="0.55" stop-color="#cdcecb" />
        <stop offset="1" stop-color="#a9aaa3" />
      </linearGradient>
      <radialGradient id=${id('lens')} cx="0.45" cy="0.55" r="0.6">
        <stop offset="0" stop-color="#5a5342" />
        <stop offset="0.7" stop-color="#4a4434" />
        <stop offset="1" stop-color="#302b22" />
      </radialGradient>
      <radialGradient id=${id('dome')} cx="0.38" cy="0.32" r="0.75">
        <stop offset="0" stop-color="#f4f5f7" />
        <stop offset="0.5" stop-color="#dcdee0" />
        <stop offset="1" stop-color="#b7b9ba" />
      </radialGradient>
      <linearGradient id=${id('button')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#d5d7d8" />
        <stop offset="1" stop-color="#c2c5c7" />
      </linearGradient>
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

    <!-- The two marks across the middle, mirror images (as on the meter): a white domed button in
         a dark ring that opens into two lines running towards the middle. The right one stops well
         short of the optical port. -->
    ${[
      [cx - 88.2, 1],
      [cx + 18.3, -1],
    ].map(([rx, d]) => {
      const y = cy - 9;
      const rc = 7.1; // the ring's radius (to the middle of its stroke)
      const h = 3.7; // the lines, either side of the middle
      const xj = Math.sqrt(rc * rc - h * h); // where they leave the ring
      const end = rx + d * 33.7;
      return svg`<g>
        <path d=${`M${rx + d * xj} ${y - h} A${rc} ${rc} 0 1 ${d > 0 ? 0 : 1} ${rx + d * xj} ${y + h}`} fill="none" stroke="#55564a" stroke-width="2" stroke-linecap="round" />
        <path d=${`M${rx + d * (xj - 0.5)} ${y - h} H${end} M${rx + d * (xj - 0.5)} ${y + h} H${end}`} stroke="#55564a" stroke-width="1.55" />
        <circle cx=${rx} cy=${y} r="5.7" fill="#a3a5a0" />
        <circle cx=${rx} cy=${y - 0.4} r="5.3" fill=${url('dome')} />
      </g>`;
    })}
    <!-- The optical port, as on the meter: a satin metal plate, round with its bottom cut flat,
         held by four countersunk screws, with an oval slot in a raised lip (shadowed along its top,
         catching the light along its bottom) and two dark lobes either side of a centre tab. -->
    <g transform=${`translate(${cx + 53.8} ${cy - 7.2})`}>
      <path d="M-13.5 11.6 A17.8 17.8 0 1 1 13.5 11.6 Z" transform="translate(0.3 0.9)" fill="#2a271f" opacity="0.25" />
      <path d="M-13.5 11.6 A17.8 17.8 0 1 1 13.5 11.6 Z" fill=${url('port')} stroke="#6a6559" stroke-width="0.45" />
      <path d="M-12.54 10.8 A16.55 16.55 0 1 1 12.54 10.8 Z" fill="none" stroke="#d2cdbf" stroke-opacity="0.5" stroke-width="0.7" />
      ${[[-10.65, -8.7], [11.55, -8.7], [-10.65, 8], [11.55, 8]].map(
        ([a, b]) => svg`<circle cx=${a} cy=${b} r="2.7" fill="#77725f" opacity="0.55" />
          <circle cx=${a} cy=${b} r="2.3" fill="#bdb8aa" />
          <circle cx=${a} cy=${b} r="1.45" fill=${url('screw')} />`,
      )}
      <rect x="-11.4" y="-7.05" width="23.3" height="12.5" rx="6.25" fill=${url('portlip')} />
      <rect x="-10.6" y="-6.25" width="21.7" height="10.9" rx="5.45" fill=${url('portslot')} />
      ${[-5.35, 5.85].map((a) => svg`<ellipse cx=${a} cy="-0.67" rx="3.9" ry="4.2" fill="#3b3223" stroke="#6d604a" stroke-opacity="0.8" stroke-width="0.3" />`)}
      <rect x="-0.85" y="-4.87" width="2.2" height="8.4" fill="#6f6a58" />
      <rect x="-0.85" y="-4.87" width="2.2" height="1.3" fill="#93876f" />
    </g>
    <!-- Beside the optical port, as on the meter: the test LED's dark lens on a raised collar and a
         wide flange, two small dark marks, and the plain white demand-reset button below. Lit from
         above, each has a bright top edge, a dark bottom edge and a soft shadow underneath. -->
    <g transform=${`translate(${cx + 82.2} ${cy - 24}) scale(1.0585)`}>
      <ellipse cy="3.6" rx="10.8" ry="13" fill=${url('drop')} />
      <circle cy="0.55" r="9.6" fill="#959792" />
      <circle r="9.6" fill=${url('flange')} />
      <path d="M-8.2 -5 A9.6 9.6 0 0 1 8.2 -5" fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="0.3" />
      <circle cy="0.6" r="5.35" fill="#8a8c86" />
      <circle r="5.3" fill=${url('collar')} />
      <circle r="3.2" fill=${url('lens')} />
      <ellipse cy="-1.8" rx="2.1" ry="0.8" fill="#9c9a89" opacity="0.45" />
      <circle class="test-led" r="3.2" fill="#ff3b23" opacity="0" />
      <circle class="test-glow" r="11" fill=${url('led')} opacity="0" />
    </g>
    <g fill="#473e2e">
      <rect x=${cx + 73.7} y=${cy - 12.25} width="4.2" height="3.5" rx="0.3" />
      <rect x=${cx + 85.8} y=${cy - 12.25} width="4.2" height="3.5" rx="0.3" />
    </g>
    <g transform=${`translate(${cx + 82} ${cy - 0.2}) scale(1.0585)`}>
      <ellipse cy="3" rx="6.9" ry="10.5" fill=${url('drop')} />
      <circle cy="0.55" r="6.1" fill="#6f716c" />
      <circle r="6.1" fill=${url('button')} />
      <path d="M-5.2 -3.2 A6.1 6.1 0 0 1 5.2 -3.2" fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="0.3" />
    </g>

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
