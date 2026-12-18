import { html, svg, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { AMS, AMS_VB, LOGO, SCREEN, VB, amsCam, amsFrontFrame, amsSlotPoint, frontFrame, screenFrame, stageAt, type Frame2 } from './model';
import { scaleAt, type Camera } from '../../shared/space';
import { t } from '../../i18n';
import { TOY_THUMBS, type PrintShape } from './toys';

export { VB, AMS_VB };

/** What the touchscreen shows (undefined: it's dark). */
export interface ScreenView {
  mode: 'printing' | 'preparing' | 'paused' | 'done' | 'failed' | 'idle';
  /** Progress, 0–100. */
  pct?: number;
  /** "123/456" */
  layer?: string;
  /** "1h23m" */
  left?: string;
  task?: string;
  /** What it's doing, when it isn't simply printing ("Auto bed leveling"). */
  stage?: string;
  /** The plate's thumbnail (the cover image), if Home Assistant has one. */
  cover?: string;
  /** The print's colour, for the thumbnail when there's no cover image. */
  color: string;
  /** What the plate shows printing, for that thumbnail (the vase unless set). */
  shape?: PrintShape;
  nozzle?: string;
  bed?: string;
  chamber?: string;
}

export interface PrinterView {
  cam: Camera;
  ams: boolean;
  dark: boolean;
  screen?: ScreenView;
  /** The slot on AMS 1 feeding the printer (0–3), and whether it's busy loading or unloading. */
  activeSlot?: number;
  slotBusy?: boolean;
  /** The drawing's size, when it isn't the stage's (the reference overlays in demo/trace.ts). */
  size?: [number, number];
}

const f2 = (n: number) => n.toFixed(3);
/** An SVG transform putting a face's own millimetres onto the stage. */
export const matrixOf = (f: Frame2) => `matrix(${f2(f.u[0])} ${f2(f.u[1])} ${f2(f.v[0])} ${f2(f.v[1])} ${f2(f.o[0])} ${f2(f.o[1])})`;

const GREEN = '#00ae42';
const FONT = `'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`;

/** The display, in the screen's own mm: x right, y down from the unit's top left corner. */
const DW = SCREEN.x1 - SCREEN.x0;
const DH = SCREEN.y1 - SCREEN.y0;
const B = SCREEN.bezel;

function clip(s: string, n: number): string {
  return s.length > n ? `${s.slice(0, n - 1)}…` : s;
}

/** What's printing (a toy, or a small vase) in the print's colour, when there's no cover image. */
function thumb(color: string, x: number, y: number, w: number, h: number, shape: PrintShape = 'vase') {
  if (shape !== 'vase')
    return svg`<rect x=${x} y=${y} width=${w} height=${h} rx="1.6" fill="#2a2d31" />
      <ellipse cx=${x + w / 2} cy=${y + h * 0.92} rx=${w * 0.3} ry="1.2" fill="#1c1e21" />
      <path d=${TOY_THUMBS[shape]} transform=${`translate(${x} ${y}) scale(${w} ${h})`} fill=${color} />`;
  const cx = x + w / 2;
  const by = y + h * 0.86;
  const top = y + h * 0.2;
  return svg`<rect x=${x} y=${y} width=${w} height=${h} rx="1.6" fill="#2a2d31" />
    <ellipse cx=${cx} cy=${by + 0.6} rx=${w * 0.36} ry="1.4" fill="#1c1e21" />
    <path d=${`M ${cx - w * 0.2} ${by} C ${cx - w * 0.3} ${by - h * 0.25}, ${cx - w * 0.28} ${top + h * 0.2}, ${cx - w * 0.17} ${top} L ${cx + w * 0.17} ${top} C ${cx + w * 0.28} ${top + h * 0.2}, ${cx + w * 0.3} ${by - h * 0.25}, ${cx + w * 0.2} ${by} Z`}
      fill=${color} />
    <path d=${`M ${cx - w * 0.1} ${top + 1} C ${cx - w * 0.17} ${top + h * 0.25}, ${cx - w * 0.17} ${by - h * 0.2}, ${cx - w * 0.12} ${by - 1}`} stroke="rgba(255,255,255,0.25)"
      stroke-width="0.8" fill="none" />`;
}

/** The X1-Carbon's touchscreen, simplified: the side bar, the plate's thumbnail, the job's progress and the temperatures. */
function screenUi(s: ScreenView, uid: string) {
  const x0 = B;
  const y0 = B;
  const w = DW - 2 * B;
  const h = DH - 2 * B;
  const nav = 12.5;
  const mx = x0 + nav + 3.5;
  const tw = 27;
  const tx = mx;
  const ty = y0 + 4;
  const rx = tx + tw + 4;
  const pct = Math.max(0, Math.min(100, s.pct ?? 0));
  const barX = mx;
  const barW = x0 + w - 3.5 - barX;
  const accent = s.mode === 'paused' ? '#f2a33a' : s.mode === 'failed' ? '#e5484d' : GREEN;
  const big =
    s.mode === 'idle'
      ? 'Ready'
      : s.mode === 'preparing'
        ? 'Preparing'
        : s.mode === 'done'
          ? '100%'
          : `${Math.round(pct)}%`;
  const line2 = s.mode === 'idle' ? '' : s.stage ?? (s.layer ? `Layer: ${s.layer}` : '');
  return svg`<g class="bl-ui">
    <rect x=${x0} y=${y0} width=${w} height=${h} rx="1.2" fill="#17191c" />
    <rect x=${x0} y=${y0} width=${nav} height=${h} fill="#202327" />
    ${[0, 1, 2, 3].map((i) => {
      const cy = y0 + 9 + i * 12.5;
      const on = i === 0;
      return svg`<rect x=${x0 + nav / 2 - 2.6} y=${cy - 2.6} width="5.2" height="5.2" rx="1.3" fill=${on ? GREEN : '#5b6067'} opacity=${on ? 1 : 0.8} />`;
    })}
    ${s.mode === 'idle'
      ? svg`<rect x=${tx} y=${ty} width=${tw} height=${tw} rx="1.6" fill="#24272b" />
          <path d=${`M ${tx + 7} ${ty + tw - 7} h ${tw - 14} M ${tx + tw / 2} ${ty + 7} v ${tw - 14}`} stroke="#3b4046" stroke-width="1.2" />`
      : s.cover
        ? svg`<rect x=${tx} y=${ty} width=${tw} height=${tw} rx="1.6" fill="#2a2d31" />
            <clipPath id=${`${uid}-thumb`}><rect x=${tx} y=${ty} width=${tw} height=${tw} rx="1.6" /></clipPath>
            <image href=${s.cover} x=${tx} y=${ty} width=${tw} height=${tw} preserveAspectRatio="xMidYMid meet" clip-path=${`url(#${uid}-thumb)`} />`
        : thumb(s.color, tx, ty, tw, tw, s.shape)}
    ${s.task && s.mode !== 'idle' ? svg`<text x=${rx} y=${ty + 3.6} font-size="3.4" fill="#c9ccd1">${clip(s.task, 22)}</text>` : nothing}
    <text x=${rx} y=${ty + 15.5} font-size=${s.mode === 'idle' || s.mode === 'preparing' ? 8 : 10} font-weight="600" fill=${s.mode === 'idle' ? '#e9ebee' : '#fff'}>${big}</text>
    ${line2 ? svg`<text x=${rx} y=${ty + 21.5} font-size="3.2" fill=${s.mode === 'paused' || s.mode === 'failed' ? accent : '#9aa0a8'}>${clip(line2, 26)}</text>` : nothing}
    ${s.left && (s.mode === 'printing' || s.mode === 'paused') ? svg`<text x=${x0 + w - 3.5} y=${ty + 21.5} font-size="3.2" fill="#c9ccd1" text-anchor="end">${s.left}</text>` : nothing}
    ${s.mode !== 'idle'
      ? svg`<rect x=${barX} y=${ty + tw + 3.5} width=${barW} height="2.4" rx="1.2" fill="#33373c" />
          <rect x=${barX} y=${ty + tw + 3.5} width=${(barW * (s.mode === 'done' ? 100 : pct)) / 100} height="2.4" rx="1.2" fill=${accent} />`
      : nothing}
    <g font-size="3.1" fill="#b6bbc2">
      ${[s.nozzle, s.bed, s.chamber].map((t, i) =>
        t ? svg`<g transform=${`translate(${mx + i * 26} ${y0 + h - 3.2})`}>
          <circle cx="1.3" cy="-1.1" r="1.3" fill=${i === 0 ? '#ff8a3d' : i === 1 ? '#ffb347' : '#7fb2ff'} opacity="0.9" />
          <text x="3.8" y="0">${t}</text></g>` : nothing,
      )}
    </g>
  </g>`;
}

/** "Bambu Lab AMS", printed on the AMS's front. */
const amsLogo = (cam: Camera) => svg`<g class="bl-ams-logo" transform=${matrixOf(amsFrontFrame(cam))}>
    <text x="88" y=${-(AMS.y0 + AMS.base - 27.5)} font-size="3.8" font-weight="700">Bambu</text>
    <text x="89.2" y=${-(AMS.y0 + AMS.base - 31.6)} font-size="3.8" font-weight="700">Lab</text>
    <text x="109" y=${-(AMS.y0 + AMS.base - 32.2)} font-size="11" font-weight="500" letter-spacing="1.6" textLength="44"
      lengthAdjust="spacingAndGlyphs">AMS</text>
  </g>`;

/** A soft light at the feeder of the slot feeding the printer (blinking while it loads or unloads), sized in mm. */
const slotMark = (cam: Camera, slot: number, busy: boolean, uid: string) => {
  const at = amsSlotPoint(slot);
  const p = stageAt(cam, at);
  const k = scaleAt(cam, at);
  return svg`<g class="bl-slot ${busy ? 'busy' : ''}">
    <circle cx=${p[0]} cy=${p[1]} r=${4.3 * k} fill="#fff" filter=${`url(#${uid}-glow)`} opacity="0.55" />
    <circle cx=${p[0]} cy=${p[1]} r=${1.15 * k} fill="#fff" opacity="0.8" />
  </g>`;
};

/** The slot light's blur, for a camera drawing the AMS at `k` stage units per mm. */
const glowFilter = (uid: string, k: number) => svg`<filter id=${`${uid}-glow`} x="-100%" y="-100%" width="300%" height="300%">
    <feGaussianBlur stdDeviation=${(2.3 * k).toFixed(2)} />
  </filter>`;

/**
 * The stage: the floor, the chamber, the toolhead, the printer and the
 * door's glass (canvases), and over them in SVG what's printed on the
 * printer and what its screen shows, each on its face of the 3D model.
 */
export function renderPrinter(v: PrinterView, uid: string, webgl: boolean): TemplateResult {
  const [W, H] = v.size ?? VB;
  const vb = `0 0 ${W} ${H}`;
  const cam = v.cam;
  return html`<canvas class="bl-floor"></canvas>
    <canvas class="bl-chamber"></canvas>
    <canvas class="bl-head"></canvas>
    <canvas class="bl-obj"></canvas>
    <canvas class="bl-door"></canvas>
    <svg class="bl-top ${v.dark ? 'bl-dark' : ''}" viewBox=${vb} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label=${v.ams ? t('Bambu Lab X1-Carbon 3D printer with AMS') : t('Bambu Lab X1-Carbon 3D printer')} font-family=${FONT}>
      <defs>${glowFilter(uid, scaleAt(cam, amsSlotPoint(0)))}</defs>
      ${webgl
        ? svg`
          <g class="bl-logo" transform=${matrixOf(frontFrame(cam))}>
            <text x=${LOGO.x0} y=${-(LOGO.y1 - 3)} font-size="3.6" font-weight="700" textLength="24" lengthAdjust="spacingAndGlyphs">Bambu</text>
            <text x=${LOGO.x0} y=${-(LOGO.y0 + 0.3)} font-size="3.6" font-weight="700" textLength="12" lengthAdjust="spacingAndGlyphs">Lab</text>
            <text x=${LOGO.x0 + 30.3} y=${-LOGO.y0} font-size="10" font-weight="500"
              textLength=${LOGO.x1 - LOGO.x0 - 30.3} lengthAdjust="spacingAndGlyphs">X1-Carbon</text>
          </g>
          ${v.ams ? amsLogo(cam) : nothing}
          ${v.ams && v.activeSlot !== undefined ? slotMark(cam, v.activeSlot, !!v.slotBusy, uid) : nothing}
          ${v.screen
            ? svg`<g class="bl-screen" transform=${matrixOf(screenFrame(cam))}>${screenUi(v.screen, uid)}</g>`
            : nothing}`
        : svg`<text x=${W / 2} y=${H / 2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">${t('3D view needs WebGL')}</text>`}
    </svg>`;
}

/**
 * An AMS on its own (one that stands beside the printer): its picture is
 * drawn into `canvas.bl-ams` (stage.ts), and over it in SVG its lettering and
 * the light at the slot feeding the printer. `unit` is its index among the
 * card's AMS units.
 */
export function renderAmsPicture(unit: number, label: string, activeSlot: number | undefined, busy: boolean, uid: string, webgl: boolean): TemplateResult {
  const cam = amsCam();
  const id = `${uid}-a${unit}`;
  return html`<div class="bl-amspic">
    <canvas class="bl-ams" data-unit=${unit}></canvas>
    <svg viewBox=${`0 0 ${AMS_VB[0]} ${AMS_VB[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label=${label} font-family=${FONT}>
      <defs>${glowFilter(id, scaleAt(cam, amsSlotPoint(0)))}</defs>
      ${webgl
        ? svg`${amsLogo(cam)}${activeSlot !== undefined ? slotMark(cam, activeSlot, busy, id) : nothing}`
        : svg`<rect x="8" y="8" width=${AMS_VB[0] - 16} height=${AMS_VB[1] - 24} rx="16" fill="currentColor" opacity="0.08" />`}
    </svg>
  </div>`;
}

/** The printing on the frame and the AMS: dark gray on the silver, light on the smoked AMS. */
export const printerStageStyles = `
  .bl-logo text { fill: #2f3134; opacity: 0.85; }
  .bl-ams-logo text { fill: #e8eaec; opacity: 0.78; }
  .bl-slot.busy { animation: bl-blink 0.9s steps(1, end) infinite; }
  .bl-amspic { position: relative; width: 100%; aspect-ratio: ${AMS_VB[0]} / ${AMS_VB[1]}; }
  .bl-amspic canvas, .bl-amspic svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  @keyframes bl-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.15; } }
`;
