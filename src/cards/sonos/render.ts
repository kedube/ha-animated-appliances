import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { t } from '../../i18n';
import { project, type Camera, type V3 } from '../../shared/space';
import { ERA, ONE, STAGE_CAMS, VB, eraTopY, type SpeakerKind } from './model';
import type { Finish } from './gl';

export { VB };
export type { Finish, SpeakerKind };

/**
 * What the status light shows, in Sonos's words: solid white when it's
 * "powered up and functioning properly" (playing or not), solid green when
 * it's muted, and nothing when it's off or the light's turned off in its
 * settings. (Flashing colours mean starting up, setting up, updating or a
 * fault: nothing Home Assistant reports.)
 */
export type StatusLight = 'off' | 'on' | 'muted';

export interface SpeakerView {
  kind: SpeakerKind;
  finish: Finish;
  dark: boolean;
  light: StatusLight;
  /** The microphone's light: on, off, or no microphone in Home Assistant. */
  mic: 'on' | 'off' | 'none';
  /** How strongly sound is coming out (0 = none): ripples on the sideboard, and the Era 300's up-firing. */
  sound: number;
}

const f2 = (n: number) => n.toFixed(2);
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const norm = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/**
 * An SVG transform that lays a flat drawing (in mm, x right and y down) on the
 * model at o, its x along u and its y along v: the projection's local
 * linear map there, exact at o and good for a few millimetres round it.
 */
function on(cam: Camera, o: V3, u: V3, v: V3): string {
  const [ox, oy] = project(cam, o);
  const [ux, uy] = project(cam, add(o, u));
  const [vx, vy] = project(cam, add(o, v));
  const [a, b, c, d] = [ux - ox, uy - oy, vx - ox, vy - oy];
  // a surface seen from behind (its print would show mirrored) or all but edge on shows nothing
  if (a * d - b * c < 0.05 * Math.hypot(a, b) * Math.hypot(c, d)) return 'scale(0)';
  return `matrix(${f2(a)} ${f2(b)} ${f2(c)} ${f2(d)} ${f2(ox)} ${f2(oy)})`;
}

// ---- the speakers' surfaces ----------------------------------------------------------------------

const X: V3 = [1, 0, 0];
const DOWN: V3 = [0, -1, 0];

/** The One's top: a point on it and its axes (x right, y toward the front). */
const oneTop = (x: number, z: number) => ({ o: [x, ONE.h, z] as V3, u: X, v: [0, 0, 1] as V3 });

/** The Era 300's front grille at height y (x = 0): how far out it is, and its slope. */
function eraFace(y: number): { z: number; dzdy: number } {
  const b = ERA.b[2];
  const t = Math.abs(y - ERA.cy) / b;
  const z = ERA.zs[2] + ERA.dome * (1 - Math.pow(t, ERA.q));
  const dzdy = (-ERA.dome * ERA.q * Math.pow(t, ERA.q - 1) * Math.sign(y - ERA.cy)) / b;
  return { z, dzdy };
}

/** A point on top of the Era 300 (above x, z), lifted dy, and the top's axes there. */
function eraTop(x: number, z: number, dy = 0) {
  const y = eraTopY(x, z);
  // the band's top rises toward the front face
  return { o: [x, y + 0.05 + dy, z] as V3, u: X, v: norm([0, eraTopY(x, z + 1) - y, 1]) };
}

// ---- printing ----------------------------------------------------------------------------------------

/** SONOS, as Sonos sets it: cap height 1, its width given (letters measured on the One's front). */
function wordmark(width: number): SVGTemplateResult {
  // letter widths and the stroke in cap heights; the gaps share what's left
  const w = { S: 0.67, O: 1.04, N: 0.78 };
  const stem = 0.18;
  const total = w.S * 2 + w.O * 2 + w.N;
  const gap = (width - total) / 4;
  let x = -width / 2;
  const parts: SVGTemplateResult[] = [];
  for (const c of 'SONOS') {
    const lw = w[c as keyof typeof w];
    const x0 = x;
    if (c === 'O') parts.push(svg`<circle cx=${f2(x0 + lw / 2)} cy="0" r=${f2(lw / 2 - stem / 2)} fill="none" />`);
    else if (c === 'N') {
      // filled, with sharp points at its top left and bottom right: the diagonal runs between
      // parallel edges from those points, d apart along the rows (it's heavier than the stems)
      const x1 = x0 + lw;
      const d = 0.28;
      const y = (lw - stem) / (lw + d) - 0.5;
      parts.push(
        svg`<path d=${`M${f2(x0)} 0.5V-0.5L${f2(x1 - stem)} ${f2(y)}V-0.5H${f2(x1)}V0.5L${f2(x0 + stem)} ${f2(-y)}V0.5Z`} stroke="none" />`,
      );
    } else {
      const L = (k: number) => f2(x0 + lw * k);
      parts.push(
        svg`<path d=${`M${L(0.9)} -0.32C${L(0.78)} -0.52 ${L(0.12)} -0.55 ${L(0.12)} -0.24C${L(0.12)} 0.02 ${L(0.88)} -0.06 ${L(0.88)} 0.24C${L(0.88)} 0.55 ${L(0.18)} 0.55 ${L(0.08)} 0.3`} fill="none" />`,
      );
    }
    x += lw + gap;
  }
  return svg`<g stroke-width=${stem}>${parts}</g>`;
}

/** Play/pause as Sonos draws it: an open chevron and two bars (2.82 × 2.22 units, strokes included). */
const playPause = svg`<path d="M-1.3 -0.95L-0.25 0L-1.3 0.95M0.35 -0.95V0.95M1.2 -0.95V0.95" fill="none" stroke-width="0.32" stroke-linecap="round" stroke-linejoin="round" />`;
/** A chevron (‹, or › mirrored). */
const chevron = svg`<path d="M0.45 -0.9L-0.45 0L0.45 0.9" fill="none" stroke-width="0.32" stroke-linecap="round" stroke-linejoin="round" />`;
/** Four dots in a square, d apart (the One's volume marks). */
const fourDots = (d: number) =>
  svg`${[-1, 1].flatMap((i) => [-1, 1].map((j) => svg`<circle cx=${f2((i * d) / 2)} cy=${f2((j * d) / 2)} r="0.4" stroke="none" />`))}`;
/** A microphone. */
const micGlyph = svg`<g fill="none" stroke-width="0.32" stroke-linecap="round"><rect x="-0.6" y="-2" width="1.2" height="2.4" rx="0.6" /><path d="M-1.15 -0.15A1.15 1.15 0 0 0 1.15 -0.15M0 1V1.9" /></g>`;
/** A speech bubble (the Era 300's voice button). */
const bubbleGlyph = svg`<path d="M-1.5 -0.3C-1.5 -1.35 -0.8 -1.7 0 -1.7S1.5 -1.35 1.5 -0.3S0.8 1.1 0 1.1C-0.3 1.1 -0.55 1.05 -0.75 1L-1.35 1.5L-1.15 0.65C-1.4 0.35 -1.5 0.05 -1.5 -0.3Z" fill="none" stroke-width="0.28" stroke-linejoin="round" />`;

// ---- the lights' colours -------------------------------------------------------------------------------

const LIT = { core: '#ffffff', glow: '#dff0ff' };
const GREEN = { core: '#eafff0', glow: '#38e07b' };

interface Light {
  key: string;
  at: string;
  shape: SVGTemplateResult;
}

/** Everything printed on the speaker, and its lights, for a view. */
function surface(v: SpeakerView, cam: Camera): { ink: SVGTemplateResult; lights: Light[] } {
  const black = v.finish === 'black';
  const ink = black ? '#6c6c70' : '#a9a9ab';
  const off = black ? '#2c2c2f' : '#d2d2d2';
  if (v.kind === 'one') {
    const T = ONE.top;
    const top = (x: number, z: number) => {
      const s = oneTop(x, z);
      return on(cam, s.o, s.u, s.v);
    };
    const front = on(cam, [0, ONE.logo.y, ONE.half], X, DOWN);
    const mic = v.mic !== 'none';
    const dots: SVGTemplateResult[] = [];
    for (let i = 0; i < T.ring.n; i++) {
      const a = (i / T.ring.n) * 360;
      const fromX = Math.min(Math.abs(((a + 180) % 360) - 180), Math.abs(((a + 360) % 360) - 180));
      // the microphone's light takes the dot at 12 o'clock (the One SL has none)
      if (fromX < T.ring.gap - 0.01 || (mic && Math.abs(a - 270) < 0.1)) continue;
      const r = (a * Math.PI) / 180;
      dots.push(svg`<circle transform=${top(T.ring.r * Math.cos(r), T.ring.r * Math.sin(r))} r=${T.ring.dot} />`);
    }
    return {
      ink: svg`<g fill=${ink} stroke=${ink}>
        <g transform=${front}><g transform=${`scale(${ONE.logo.h})`}>${wordmark(ONE.logo.w / ONE.logo.h)}</g></g>
        ${dots}
        <g transform=${top(0, 0)}><g transform=${`scale(${f2(T.play.w / 2.82)})`}>${playPause}</g></g>
        <g transform=${top(-T.vol.x, 0)}>${fourDots(T.vol.d)}</g>
        <g transform=${top(T.vol.x, 0)}>${fourDots(T.vol.d)}</g>
        <g transform=${top(0, T.led.z)}><rect x=${f2(-T.led.w / 2)} y=${f2(-T.led.h / 2)} width=${T.led.w} height=${T.led.h} rx=${f2(T.led.h / 2)} fill=${off} stroke="none" /></g>
        ${mic
          ? svg`<g transform=${top(0, T.mic.z)}><g transform="scale(1.1)">${micGlyph}</g></g>
              <g transform=${top(0, T.micLed.z)}><circle r=${T.micLed.r} fill=${off} stroke="none" /></g>`
          : svg``}
      </g>`,
      lights: [
        { key: 'status', at: top(0, T.led.z), shape: svg`<rect x=${f2(-T.led.w / 2)} y=${f2(-T.led.h / 2)} width=${T.led.w} height=${T.led.h} rx=${f2(T.led.h / 2)} />` },
        { key: 'mic', at: top(0, T.micLed.z), shape: svg`<circle r=${T.micLed.r} />` },
      ],
    };
  }
  const T = ERA.top;
  const top = (x: number, z: number, dy = 0) => {
    const s = eraTop(x, z, dy);
    return on(cam, s.o, s.u, s.v);
  };
  const markX = T.slider.marks;
  const face = (y: number) => {
    const fc = eraFace(y);
    return on(cam, [0, y, fc.z + 0.05], X, norm([0, -1, fc.dzdy]));
  };
  return {
    ink: svg`<g fill=${ink} stroke=${ink}>
      <g transform=${face(ERA.logo.y)}><g transform=${`rotate(90) scale(${ERA.logo.h})`}>${wordmark(ERA.logo.len / ERA.logo.h)}</g></g>
      ${[-T.dots.x, T.dots.x].map((x) => svg`<circle transform=${top(x, T.dots.z)} r="0.45" stroke="none" />`)}
      <g transform=${top(0, T.dots.z)}><circle r="0.6" fill=${off} stroke="none" /></g>
      <g transform=${top(0, T.voice.z)}><g transform="scale(1.6)">${bubbleGlyph}</g></g>
      <g transform=${top(-T.transport.x, T.transport.z)}><g transform="scale(2)">${chevron}</g></g>
      <g transform=${top(0, T.transport.z)}><g transform="scale(2.2)">${playPause}</g></g>
      <g transform=${top(-markX, T.slider.z, -1.3)}><path d="M-0.8 0H0.8" fill="none" stroke-width="0.32" stroke-linecap="round" /></g>
      <g transform=${top(markX, T.slider.z, -1.3)}><path d="M-0.8 0H0.8M0 -0.8V0.8" fill="none" stroke-width="0.32" stroke-linecap="round" /></g>
      <g transform=${top(T.transport.x, T.transport.z)}><g transform="scale(-2 2)">${chevron}</g></g>
      ${[-T.dots2.x, T.dots2.x].map((x) => svg`<circle transform=${top(x, T.dots2.z)} r="0.45" stroke="none" />`)}
      <g transform=${face(ERA.led.y)}><circle r=${ERA.led.r} fill=${off} stroke="none" /></g>
    </g>`,
    lights: [
      { key: 'status', at: face(ERA.led.y), shape: svg`<circle r=${ERA.led.r} />` },
      { key: 'mic', at: top(0, T.dots.z), shape: svg`<circle r="0.6" />` },
    ],
  };
}

/** Rings on the sideboard round the speaker's foot, spreading as it plays. */
function ripples(v: SpeakerView, cam: Camera, id: (n: string) => string): SVGTemplateResult {
  if (v.sound <= 0) return svg``;
  const [cx, cy] = project(cam, [0, 0, 0]);
  const [A, B] = v.kind === 'one' ? [ONE.half + 12, ONE.half + 12] : [ERA.a[0] + 10, ERA.zs[2] + 16];
  const pts: string[] = [];
  for (let i = 0; i <= 64; i++) {
    const t = (i / 64) * Math.PI * 2;
    const [x, y] = project(cam, [A * Math.cos(t), 0, B * Math.sin(t)]);
    pts.push(`${f2(x)},${f2(y)}`);
  }
  const d = `M${pts.join('L')}Z`;
  const k = Math.min(1, v.sound);
  const col = v.dark ? '#f2d6a2' : '#ffffff';
  return svg`<g class="sn-ripples" style=${`--sn-o:${(0.35 + 0.5 * k).toFixed(2)};transform-origin:${f2(cx)}px ${f2(cy)}px`}>
    ${[0, 1, 2].map(
      (i) => svg`<path class="sn-ripple" d=${d} fill="none" stroke=${col} stroke-width="1.4" style=${`animation-delay:${(-i * 1.1).toFixed(1)}s`} filter=${`url(#${id('soft')})`} />`,
    )}
  </g>`;
}

/** The Era 300's up-firing driver: arcs rising off its top. */
function upward(v: SpeakerView, cam: Camera): SVGTemplateResult {
  if (v.kind !== 'era300' || v.sound <= 0) return svg``;
  const top = ERA.cy + ERA.b[0];
  const [x0, y0] = project(cam, [0, top + 6, -40]);
  const [x1] = project(cam, [70, top + 6, -40]);
  const w = Math.abs(x1 - x0);
  const col = v.dark ? '#f2d6a2' : '#ffffff';
  return svg`<g class="sn-up" style=${`--sn-o:${(0.35 + 0.5 * Math.min(1, v.sound)).toFixed(2)};transform-origin:${f2(x0)}px ${f2(y0)}px`}>
    ${[0, 1, 2].map(
      (i) => svg`<path class="sn-arc" d=${`M${f2(x0 - w * 0.55)} ${f2(y0 - 4)}Q${f2(x0)} ${f2(y0 - 4 - w * 0.32)} ${f2(x0 + w * 0.55)} ${f2(y0 - 4)}`}
        fill="none" stroke=${col} stroke-width="1.6" stroke-linecap="round" style=${`animation-delay:${(-i * 0.8).toFixed(1)}s`} />`,
    )}
  </g>`;
}

/**
 * The stage: the room's canvas, the sound on the sideboard, the speaker's canvas, and over it what's
 * printed on the speaker and its lights. `at` draws the overlay for another camera and size (the
 * trace page, laying it over Sonos's photos).
 */
export function renderSpeaker(v: SpeakerView, uid: string, webgl = true, at?: { cam: Camera; size: [number, number] }): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const cam = at?.cam ?? STAGE_CAMS[v.kind];
  const size = at?.size ?? VB;
  const vb = `0 0 ${size[0]} ${size[1]}`;
  const { ink, lights } = surface(v, cam);
  const status = v.light === 'on' ? LIT : v.light === 'muted' ? GREEN : undefined;
  const mic = v.mic === 'on' ? LIT : undefined;
  const glow = (l: Light, c: typeof LIT, cls: string) =>
    svg`<g class=${`sn-light ${cls}`} transform=${l.at}>
      <g fill=${c.glow} opacity="0.55" filter=${`url(#${id('bloom')})`} transform="scale(2.4)">${l.shape}</g>
      <g fill=${c.core}>${l.shape}</g>
    </g>`;
  const name = v.kind === 'one' ? 'Sonos One' : 'Sonos Era 300';
  const lit = v.light !== 'off';
  const label =
    v.finish === 'black'
      ? lit
        ? t('{name}, black, status light on', { name })
        : t('{name}, black', { name })
      : lit
        ? t('{name}, white, status light on', { name })
        : t('{name}, white', { name });
  return html`<canvas class="sn-back"></canvas>
    <svg class="sn-under" viewBox=${vb} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs><filter id=${id('soft')} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.8" /></filter></defs>
      ${ripples(v, cam, id)}
    </svg>
    <canvas class="sn-obj"></canvas>
    <svg class="sn-top ${v.dark ? 'sn-dark' : ''}" viewBox=${vb} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label=${label}>
      <defs><filter id=${id('bloom')} x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="0.9" /></filter></defs>
      ${webgl ? ink : svg``}
      ${status ? glow(lights[0], status, `sn-status sn-${v.light}`) : svg``}
      ${mic ? glow(lights[1], mic, 'sn-mic') : svg``}
      ${upward(v, cam)}
      ${webgl
        ? svg``
        : svg`<text x=${size[0] * 0.68} y=${size[1] / 2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">${t('3D view needs WebGL')}</text>`}
    </svg>`;
}

/** The lights' and the sound's timing. */
export const speakerStageStyles = `
  .sn-ripple { opacity: 0; animation: sn-ripple 3.3s ease-out infinite; transform-box: view-box; }
  .sn-ripples { transform-box: view-box; }
  .sn-ripple { transform-origin: inherit; }
  @keyframes sn-ripple {
    0% { transform: scale(1); opacity: 0; }
    12% { opacity: var(--sn-o); }
    100% { transform: scale(1.75); opacity: 0; }
  }
  .sn-arc { opacity: 0; animation: sn-rise 2.4s ease-out infinite; transform-box: view-box; transform-origin: inherit; }
  @keyframes sn-rise {
    0% { transform: translateY(0) scale(0.7); opacity: 0; }
    20% { opacity: var(--sn-o); }
    100% { transform: translateY(-34px) scale(1.25); opacity: 0; }
  }
`;
