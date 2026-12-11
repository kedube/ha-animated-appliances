import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { segText } from '../../shared/segments';
import { t } from '../../i18n';

export interface GoveeView {
  on: boolean;
  /** 'low' | 'medium' | 'high' | 'auto' | 'dryer' */
  mode: string;
  displayValue?: number;
  displayBlink: boolean;
  /** 0..1 water in the bucket. */
  bucket: number;
  bucketFull: boolean;
  pump: boolean;
  pumpFault: boolean;
  pumping: boolean;
  wifi: boolean;
  dark: boolean;
  /** Render in reference-photo space for alignment checks. */
  trace?: boolean;
}

/*
 * Geometry is measured from a straight-on front photo of the unit (500×700
 * crop), taken from just above the top. From there the top surface is a thin,
 * foreshortened band: the louvered outlet nearest, the vent opening under it,
 * and the touch panel along the far (back) edge. The stage transform fits it
 * to the card.
 */
export const GOVEE_REF = { w: 500, h: 700 };
export const VB: [number, number] = [400, 460];
const S = 0.53;
const TX = 250 - 247.5 * S;
const TY = 432 - 666 * S;
export const stage = (x: number, y: number) => ({ x: TX + x * S, y: TY + y * S });

const BODY = { l: 55, r: 440, top: 72, bot: 640 };
/** Top surface in perspective: back edge, front corners (at the sides), front edge at the centre. */
const TOP = { back: 26, corner: 62, front: 72 };
const SEAM = 388;
const WIN = { x: 233, y: 456, w: 12, h: 126 };
const CX = (BODY.l + BODY.r) / 2;

/** Points the particle effects use, in stage units. */
const o1 = stage(BODY.l + 50, 52);
const o2 = stage(BODY.r - 50, 52);
export const OUTLET = { x0: o1.x, x1: o2.x, y: o1.y };
const w1 = stage(WIN.x, WIN.y);
const w2 = stage(WIN.x + WIN.w, WIN.y + WIN.h);
export const WINDOW = { x: w1.x, y: w1.y, w: w2.x - w1.x, h: w2.y - w1.y };
const b1 = stage(BODY.l, BODY.top);
const b2 = stage(BODY.r, BODY.bot);
export const BODY_STAGE = { x0: b1.x, x1: b2.x, top: b1.y, bottom: b2.y };
/** The drain hose leaves the back of the unit near the bottom right. */
export const HOSE_PATH = (() => {
  const a = stage(BODY.r - 6, 600);
  return `M${a.x} ${a.y} C${a.x + 22} ${a.y} ${a.x + 26} ${a.y + 26} ${a.x + 40} ${a.y + 32} S ${a.x + 60} ${a.y + 38} ${VB[0] + 10} ${a.y + 38}`;
})();

const icons = {
  auto: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-2.2 12.5L12 8l2.2 7.5M10.4 13.4h3.2',
  laundry: 'M8 4l-4 3 2 3 2-1v11h8V9l2 1 2-3-4-3h-2a2 2 0 0 1-4 0z',
  plug: 'M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5',
  wifi: 'M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5v.1',
  bucket: 'M6 6h12l-1.4 13H7.4zM5 6h14M9 3h6',
  defrost: 'M12 3s-5 6-5 10a5 5 0 0 0 10 0c0-4-5-10-5-10zM10 13h4M12 11v4',
  timer: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z',
  pump: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  fan: 'M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 10C11 5 7 4 6 7s3 4 6 5M14 12c5-1 6 3 3 4s-4-3-5-6M10.3 13.2c-2 4.6 1 7.4 3 5.4s-1-4-3.3-5.4',
  mode: 'M7 17V7l5 6 5-6v10',
  minus: 'M7 12h10',
  power: 'M12 4v8M8 6.5a7 7 0 1 0 8 0',
  plus: 'M7 12h10M12 7v10',
};

function ico(path: string, x: number, y: number, size: number, color: string, cls = ''): SVGTemplateResult {
  const s = size / 24;
  return svg`<g class=${cls} transform="translate(${x - size / 2} ${y - size / 2}) scale(${s})">
    <path d=${path} fill="none" stroke=${color} stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  </g>`;
}

/**
 * The touch panel strip, drawn flat (width 380 × depth 60) and then laid onto
 * the front of the top surface: indicators and the humidity readout on the
 * upper row, seven touch keys on the lower row.
 */
function panel(v: GoveeView, uid: string): SVGTemplateResult {
  const lit = v.on;
  const led = '#f2f8ff';
  const dim = 'rgba(70,76,86,0.22)';
  const red = '#ff4d4f';
  const on = (b: boolean) => (lit && b ? led : dim);
  const speedIdx = v.mode === 'low' ? 1 : v.mode === 'medium' ? 2 : v.mode === 'high' ? 3 : 0;
  const val = v.displayValue === undefined ? '--' : String(Math.max(0, Math.min(99, Math.round(v.displayValue)))).padStart(2, ' ');
  const row = 18;
  const glow = lit ? `url(#${uid}-led)` : undefined;
  return svg`
    <rect x="0" y="0" width="380" height="60" rx="4" fill=${`url(#${uid}-panel)`} />
    <g filter=${glow ?? ''}>
      ${[1, 2, 3].map(
        (n, i) => svg`<g fill=${on(speedIdx === n || (v.mode === 'dryer' && n === 3))}>
          ${Array.from({ length: n }, (_, k) => svg`<rect x=${70 + i * 14 + k * 3 - (n - 1) * 1.5} y=${row - 5} width="1.6" height="10" rx="0.6" />`)}
        </g>`,
      )}
      ${ico(icons.auto, 122, row, 10, on(v.mode === 'auto'))}
      ${ico(icons.laundry, 138, row, 10, on(v.mode === 'dryer'))}
      ${ico(icons.plug, 154, row, 10, on(true))}
      <g class=${v.displayBlink && lit ? 'blink' : ''}>
        ${segText(lit ? val : '  ', 170, row - 10, 11, 20, { on: led, off: 'rgba(70,76,86,0.08)', weight: 0.2, slant: 0.06 }, 0.3)}
      </g>
      <text x="200" y=${row + 9} font-size="6" font-family="Helvetica, Arial, sans-serif" font-weight="700" fill=${on(true)}>%</text>
      ${ico(icons.wifi, 218, row, 10, on(v.wifi))}
      ${ico(icons.bucket, 234, row, 10, lit && v.bucketFull ? red : dim, v.bucketFull && lit ? 'blink-slow' : '')}
      ${ico(icons.defrost, 250, row, 10, dim)}
      ${ico(icons.timer, 266, row, 10, dim)}
      ${ico(icons.lock, 282, row, 10, dim)}
      ${ico(icons.pump, 298, row, 10, lit && v.pump ? (v.pumpFault ? red : led) : dim, v.pumpFault && lit ? 'blink-slow' : '')}
    </g>
    ${[
      ['fan', 92],
      ['mode', 124],
      ['minus', 156],
      ['power', 190],
      ['plus', 224],
      ['timer', 256],
      ['lock', 288],
    ].map(
      ([k, x]) => svg`<g>
        <circle cx=${x} cy="44" r="8.5" fill="none" stroke="rgba(70,76,86,0.42)" stroke-width="1" />
        ${ico(icons[k as keyof typeof icons], Number(x), 44, 10, 'rgba(70,76,86,0.6)')}
      </g>`,
    )}
  `;
}

/** The front edge of the top bows forward, so lines across the top read as shallow curves. */
const FRONT_CTRL = 2 * TOP.front - TOP.corner;
/** A line across the top at depth t (0 = front edge, 1 = back), as [x, y] samples. */
function across(t: number, u0 = 0, u1 = 1, n = 12): Array<[number, number]> {
  const xl = BODY.l + 14 + 10 * t;
  const xr = BODY.r - 14 - 10 * t;
  const yE = TOP.corner - 2 - (TOP.corner - TOP.back - 6) * t;
  const sag = (TOP.front - TOP.corner) * (1 - t) + 1.5 * t;
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= n; i++) {
    const u = u0 + ((u1 - u0) * i) / n;
    pts.push([xl + (xr - xl) * u, yE + 4 * sag * u * (1 - u)]);
  }
  return pts;
}
const poly = (pts: Array<[number, number]>) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(2)}`).join('');
/** Louvre depths, packed a little tighter toward the back (perspective). */
const SLATS = Array.from({ length: 9 }, (_, i) => 0.05 + 0.71 * Math.pow(i / 8, 1.12));
const VENT = { t0: 0.18, t1: 0.52, u0: 0.17, u1: 0.83 };

export function renderGovee(v: GoveeView, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const level = Math.max(0, Math.min(1, v.bucketFull ? 1 : v.bucket));
  const wy = WIN.y + WIN.h * (1 - level);
  const frontPath = `M${BODY.l} ${TOP.corner} Q${CX} ${FRONT_CTRL} ${BODY.r} ${TOP.corner}
    V${BODY.bot - 24} Q${BODY.r} ${BODY.bot} ${BODY.r - 26} ${BODY.bot} H${BODY.l + 26} Q${BODY.l} ${BODY.bot} ${BODY.l} ${BODY.bot - 24} Z`;
  // Top surface: a rounded rectangle seen from just above, so only a sliver of its depth shows.
  const topPath = `M${BODY.l} ${TOP.corner} C${BODY.l} ${TOP.back + 16} ${BODY.l + 7} ${TOP.back} ${BODY.l + 32} ${TOP.back}
    H${BODY.r - 32} C${BODY.r - 7} ${TOP.back} ${BODY.r} ${TOP.back + 16} ${BODY.r} ${TOP.corner} Q${CX} ${FRONT_CTRL} ${BODY.l} ${TOP.corner} Z`;
  const ventFront = across(VENT.t0, VENT.u0, VENT.u1);
  const ventBack = across(VENT.t1, VENT.u0 + 0.01, VENT.u1 - 0.01);
  const ventPath = `${poly(ventFront)}L${ventBack
    .slice()
    .reverse()
    .map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(2)}`)
    .join('L')}Z`;

  const device = svg`
    <ellipse cx=${CX} cy=${BODY.bot + 18} rx="250" ry="18" fill=${url('shadow')} />
    <!-- casters -->
    ${[118, 377].map(
      (cx) => svg`<g>
        <rect x=${cx - 26} y=${BODY.bot - 8} width="52" height="20" rx="5" fill="#26292d" />
        <rect x=${cx - 18} y=${BODY.bot + 6} width="36" height="17" rx="7" fill="#1b1d20" />
        <rect x=${cx - 14} y=${BODY.bot + 8} width="14" height="4" rx="2" fill="#4f555d" opacity="0.7" />
      </g>`,
    )}

    <!-- front shell -->
    <path d=${frontPath} fill=${url('bodyH')} />
    <path d=${frontPath} fill=${url('bodyV')} />
    <!-- handle recesses glimpsed at the sides -->
    <path d=${`M${BODY.l + 1.5} 118 v62`} stroke="#9aa1a9" stroke-width="3.5" stroke-linecap="round" opacity="0.65" />
    <path d=${`M${BODY.r - 1.5} 118 v62`} stroke="#8d949c" stroke-width="3.5" stroke-linecap="round" opacity="0.75" />
    <!-- logo -->
    <text x=${CX - 8} y="151" text-anchor="middle" font-family="'Avenir Next','Futura','Montserrat','Helvetica Neue',Arial,sans-serif"
      font-size="14.5" font-weight="500" fill="#6b6f75" letter-spacing="0.3">GoveeLife</text>

    <!-- bucket: seam, darker lower edge, level window and caution label -->
    <path d=${`M${BODY.l + 1} ${SEAM} H${BODY.r - 1}`} stroke="#000" stroke-opacity="0.2" stroke-width="1.6" />
    <path d=${`M${BODY.l + 2} ${SEAM + 2} H${BODY.r - 2}`} stroke="#ffffff" stroke-opacity="0.95" stroke-width="1.6" />
    <path d=${`M${BODY.l + 30} ${BODY.bot - 2} H${BODY.r - 30}`} stroke="#000" stroke-opacity="0.12" stroke-width="4" stroke-linecap="round" />
    <g>
      <rect x=${WIN.x - 2.5} y=${WIN.y - 2.5} width=${WIN.w + 5} height=${WIN.h + 5} rx="8" fill="#e8eaed" />
      <rect x=${WIN.x} y=${WIN.y} width=${WIN.w} height=${WIN.h} rx="6" fill=${url('win')} />
      <g clip-path=${url('winClip')}>
        <rect x=${WIN.x} y=${wy} width=${WIN.w} height=${WIN.y + WIN.h - wy} fill=${url('water')} style="transition: y 1.5s ease, height 1.5s ease" />
        <rect x=${WIN.x} y=${wy} width=${WIN.w} height="2" fill="#e6f3ff" opacity="0.9" />
      </g>
      <rect x=${WIN.x + 2} y=${WIN.y + 6} width="2.4" height=${WIN.h - 12} rx="1.2" fill="#fff" opacity="0.35" />
    </g>
    <g opacity="0.8">
      <text x="326" y="459" font-family="Helvetica, Arial, sans-serif" font-size="5.2" font-weight="700" fill="#4b4f55">Caution</text>
      ${[0, 1, 2, 3].map((i) => svg`<rect x="326" y=${463 + i * 4} width=${i === 3 ? 34 : 58} height="1.6" fill="#8b9096" />`)}
    </g>

    <!-- top, seen from just above: louvered outlet nearest, vent opening under it, touch panel at the back -->
    <path d=${topPath} fill=${url('top')} />
    <g clip-path=${url('topClip')}>
      <path d=${ventPath} fill="#7d858f" opacity="0.2" />
      ${[0.3, 0.44, 0.56, 0.7].map((u) => {
        const a = across(VENT.t0, u, u, 1)[0];
        const b = across(VENT.t1, u, u, 1)[0];
        return svg`<path d=${`M${a[0].toFixed(1)} ${a[1].toFixed(2)}L${b[0].toFixed(1)} ${b[1].toFixed(2)}`} stroke="#fbfcfd" stroke-width="1.1" opacity="0.9" />`;
      })}
      ${SLATS.map(
        (t) => svg`<path d=${poly(across(t))} fill="none" stroke="#aeb5be" stroke-opacity=${(0.75 - 0.3 * t).toFixed(2)} stroke-width="1.1" />`,
      )}
      <!-- touch panel along the back edge, foreshortened -->
      <g transform=${`translate(${CX - 190 * 0.56} ${TOP.back + 4}) scale(0.56 ${9 / 60})`}>${panel(v, uid)}</g>
    </g>
    <path d=${topPath} fill="none" stroke="#ffffff" stroke-width="1.2" />
    <!-- crease where the top rolls over into the front -->
    <path d=${`M${BODY.l + 2} ${TOP.corner} Q${CX} ${FRONT_CTRL} ${BODY.r - 2} ${TOP.corner}`} fill="none" stroke="#a9b2bf" stroke-opacity="0.75" stroke-width="1.6" />
    <path d=${`M${BODY.l + 4} ${TOP.corner + 2.6} Q${CX} ${FRONT_CTRL + 2.6} ${BODY.r - 4} ${TOP.corner + 2.6}`} fill="none" stroke="#ffffff" stroke-width="3" />
  `;

  return html`<svg viewBox=${v.trace ? `0 0 ${GOVEE_REF.w} ${GOVEE_REF.h}` : `0 0 ${VB[0]} ${VB[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label=${t('Govee H7152 dehumidifier')}>
    <defs>
      <linearGradient id=${id('bodyH')} x1="0" x2="1">
        <stop offset="0" stop-color="#d0d5db" />
        <stop offset="0.035" stop-color="#eceef1" />
        <stop offset="0.2" stop-color="#fafbfc" />
        <stop offset="0.5" stop-color="#ffffff" />
        <stop offset="0.82" stop-color="#f2f3f5" />
        <stop offset="0.96" stop-color="#dcdfe3" />
        <stop offset="1" stop-color="#c6ccd2" />
      </linearGradient>
      <linearGradient id=${id('bodyV')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.5" />
        <stop offset="0.05" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.75" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity="0.08" />
      </linearGradient>
      <linearGradient id=${id('top')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#e9ecef" />
        <stop offset="0.3" stop-color="#f1f3f5" />
        <stop offset="1" stop-color="#fafbfc" />
      </linearGradient>
      <linearGradient id=${id('panel')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#eef0f2" />
        <stop offset="1" stop-color="#e2e5e8" />
      </linearGradient>
      <linearGradient id=${id('win')} x1="0" x2="1">
        <stop offset="0" stop-color="#6c727a" />
        <stop offset="0.5" stop-color="#959ba3" />
        <stop offset="1" stop-color="#6a7078" />
      </linearGradient>
      <linearGradient id=${id('water')} x1="0" x2="1">
        <stop offset="0" stop-color="#3b7fd0" />
        <stop offset="0.5" stop-color="#8cc4ff" />
        <stop offset="1" stop-color="#3b7fd0" />
      </linearGradient>
      <radialGradient id=${id('shadow')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${v.dark ? 0.6 : 0.32} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <filter id=${id('led')} x="-10%" y="-40%" width="120%" height="180%">
        <feGaussianBlur stdDeviation="0.9" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <clipPath id=${id('topClip')}><path d=${topPath} /></clipPath>
      <clipPath id=${id('winClip')}><rect x=${WIN.x} y=${WIN.y} width=${WIN.w} height=${WIN.h} rx="6" /></clipPath>
    </defs>
    ${v.trace
      ? device
      : svg`
        ${v.pump
          ? svg`<g>
              <path d=${HOSE_PATH} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="7" transform="translate(0 4)" />
              <path d=${HOSE_PATH} fill="none" stroke="#d7dde4" stroke-width="6" stroke-linecap="round" />
              <path d=${HOSE_PATH} fill="none" stroke="#fff" stroke-opacity="0.8" stroke-width="1.4" transform="translate(0 -1.5)" />
              <path class=${v.pumping ? 'hose-flow' : 'hose-flow idle'} d=${HOSE_PATH} fill="none" stroke="#5aa9ff"
                stroke-width="3.2" stroke-linecap="round" stroke-dasharray="14 60" opacity=${v.pumping ? 0.9 : 0} />
            </g>`
          : null}
        <g transform=${`translate(${TX} ${TY}) scale(${S})`}>${device}</g>`}
  </svg>`;
}

export const goveeStageStyles = `
  .hose-flow { animation: aa-hose 1.6s linear infinite; }
  .hose-flow.idle { animation: none; }
  @keyframes aa-hose { from { stroke-dashoffset: 74; } to { stroke-dashoffset: 0; } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-slow { animation: aa-blink 1.6s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.2; } }
`;
