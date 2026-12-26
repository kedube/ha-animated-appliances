// Dev tool: render one appliance drawing in its reference-photo coordinate space
// (no staging transform, transparent background) so scripts/trace.mjs can lay it
// over the reference photo and check that the drawing lines up.
import { render } from 'lit';
import { renderLevoit, LEVOIT_REF } from '../src/cards/levoit/render';
import { renderGovee, GOVEE_REF } from '../src/cards/govee/render';
import { renderGasMeter, GAS_REFS, type GasModel } from '../src/cards/ac250/render';
import { renderMeter as renderNeptune, NEPTUNE_REF } from '../src/cards/neptune/render';
import { renderLcd as renderNeptuneLcd } from '../src/cards/neptune/lcd';
import { LCD_OFF as NEPTUNE_LCD_OFF } from '../src/cards/neptune/model';
import { renderDyson, DYSON_REF, applyPose } from '../src/cards/dyson/render';
import { renderTv, TV_REF } from '../src/cards/samsung/render';
import { renderKidde, KIDDE_REF } from '../src/cards/kidde/render';
import { renderNest, NEST_REF } from '../src/cards/nest/render';
import { renderScale, applyLcd, WITHINGS_REF } from '../src/cards/withings/render';
import { Frame, drawScreen, pathFor, type Screen } from '../src/cards/withings/lcd';
import { renderAqara, AQARA_REFS } from '../src/cards/aqara/render';
import { html } from 'lit';
import { drawScene } from '../src/cards/zooz/gl';
import { ZOOZ_REFS, STAGE_CAM, VB as ZVB, makeCamera } from '../src/cards/zooz/model';
import { drawScene as drawWc } from '../src/cards/tesla/gl';
import { WC_REFS, STAGE_CAM as WC_CAM, VB as WCVB } from '../src/cards/tesla/model';
import { drawScene as drawVw } from '../src/cards/vitalwalk/gl';
import { VW_REFS, STAGE_CAM as VW_CAM, VB as VWVB, tiltFor } from '../src/cards/vitalwalk/model';
import { drawScene as drawBl, linearRgb, type Layer as BlLayer, type SceneState as BlState } from '../src/cards/bambu/gl';
import { composite as blComposite } from '../src/cards/bambu/stage';
import { printerStageStyles, renderPrinter } from '../src/cards/bambu/render';
import { BED_IDLE, NOZZLE_Y, X1C_REFS, VB as BLVB, filamentR, stageCam as blStageCam } from '../src/cards/bambu/model';
import { drawScene as drawEl, linearRgb as elRgb, type Layer as ElLayer, type SceneState as ElState } from '../src/cards/elegoo/gl';
import { composite as elComposite } from '../src/cards/elegoo/stage';
import { printerStageStyles as elStageStyles, renderPrinter as renderSaturn } from '../src/cards/elegoo/render';
import { PLATE_HOME, S4U_REFS, VB as ELVB, plateY, stageCam as elStageCam } from '../src/cards/elegoo/model';
import { drawScene as drawSn, type SceneState as SnState } from '../src/cards/sonos/gl';
import { renderSpeaker, speakerStageStyles } from '../src/cards/sonos/render';
import { SONOS_REFS, STAGE_CAMS as SN_CAMS, VB as SNVB, type SpeakerKind } from '../src/cards/sonos/model';
import { drawScene as drawXb, type SceneState as XbState } from '../src/cards/xbox/gl';
import { consoleStageStyles, renderConsole } from '../src/cards/xbox/render';
import { STAGE_CAM as XB_CAM, VB as XBVB, XBOX_REFS } from '../src/cards/xbox/model';
import { drawScene as drawRc, type SceneState as RcState } from '../src/cards/rachio/gl';
import { drawScene as drawNa, type SceneState as NaState } from '../src/cards/marantz/gl';
import { marantzStageStyles, renderPlayer, type PlayerView } from '../src/cards/marantz/render';
import { NA_REFS, STAGE_CAM as NA_CAM, VB as NAVB } from '../src/cards/marantz/model';
import { controllerStageStyles, renderController, type ControllerView } from '../src/cards/rachio/render';
import { RACHIO_REFS, STAGE_CAM as RC_CAM, VB as RCVB } from '../src/cards/rachio/model';
import { drawScene as drawGe, type SceneState as GeState } from '../src/cards/ge-laundry/gl';
import { LAUNDRY_REFS, STAGE_CAMS as GE_CAMS, VB as GEVB, type Kind as GeKind } from '../src/cards/ge-laundry/model';
import { Tumbler } from '../src/cards/ge-laundry/tumble';
import { laundryStageStyles, renderLaundry } from '../src/cards/ge-laundry/render';
import { displayView } from '../src/cards/ge-laundry/display';
import { interpret } from '../src/cards/ge-laundry/state';
import { resolveFinish } from '../src/cards/ge-laundry/finish';
import { project } from '../src/shared/space';

const params = new URLSearchParams(location.search);
const device = params.get('device') ?? 'levoit';
const state = JSON.parse(params.get('state') ?? '{}');
const host = document.getElementById('host')!;

const levoitView = {
  on: true,
  displayOn: true,
  displayValue: 44,
  displayBlink: false,
  mode: 'auto' as const,
  mistLevel: 5,
  misting: false,
  nightLight: 0,
  waterLow: false,
  tankLifted: false,
  wifi: true,
  waterLevel: 0.0,
  dark: false,
  trace: true,
  ...state,
};

const goveeView = {
  on: true,
  mode: 'auto',
  displayValue: 58,
  displayBlink: false,
  bucket: 0.1,
  bucketFull: false,
  pump: false,
  pumpFault: false,
  pumping: false,
  wifi: true,
  dark: false,
  trace: true,
  ...state,
};


const table: Record<string, () => [ReturnType<typeof renderLevoit>, { w: number; h: number }]> = {
  levoit: () => [renderLevoit(levoitView, 'tr'), LEVOIT_REF],
  govee: () => [renderGovee(goveeView, 'tr'), GOVEE_REF],
  dyson: () => [
    renderDyson(
      { on: true, auto: true, speed: 4, night: false, lcdValue: '12', lcdUnit: 'µg/m³', lcdLabel: 'PM 2.5', aqColor: '#3fc06b', aqLevel: 0.2, dark: false, finish: 'white_silver', trace: true, ...state },
      'tr',
    ),
    DYSON_REF,
  ],
  gas: () => [renderGasMeter({ model: 'r275', cubicFeet: 452100, index: 'counter', ert: false, serial: '01234567', dark: false, trace: true, ...state }, 'tr'), GAS_REFS[(state.model as GasModel) ?? 'r275']],
  // The E-Coder's straight-on studio photo (1000 × 1000): lid off, display asleep. state.lcd lights the display.
  neptune: () => [
    html`<div style="position:relative">
      ${renderNeptune({ register: 'gallons', serial: '1553208074', dark: false, trace: true, ...state }, 'tr')}
      <svg viewBox="0 0 ${NEPTUNE_REF.w} ${NEPTUNE_REF.h}" style="position:absolute;inset:0;width:100%;height:100%">${renderNeptuneLcd({ ...NEPTUNE_LCD_OFF, ...state.lcd })}</svg>
    </div>`,
    NEPTUNE_REF,
  ],
  // Samsung's product photo is the 55" S95BA (no camera), screen lit.
  tv: () => [
    renderTv(
      {
        on: false,
        booting: false,
        scene: { kind: 'art', bg: ['#06121f', '#06121f'], accent: '#fff', glow: ['#2fd4ff', '#ff3d9e'] },
        muted: false,
        showVolume: false,
        camera: false,
        size: 55,
        dark: false,
        trace: true,
        ...state,
      },
      'tr',
    ),
    TV_REF,
  ],
  // Kidde's straight-on face photo (3000 × 3000, product image qJgWgyD5…): LEDs dark, no trim ring.
  kidde: () => [renderKidde({ ac: false, red: 'off', heat: 0, cueTest: false, period: 35, phase: 0, dark: false, trace: true, ...state }, 'tr'), KIDDE_REF],
  // Google's straight-on Nest Protect image (2400 × 2400, Google Store): ring lit blue. state.ring = { color, pattern }.
  nest: () => [renderNest({ ring: { color: 'blue', pattern: 'glow' }, smoke: 0, heat: 0, dark: false, trace: true, ...state }, 'tr'), NEST_REF],
  // The product sheet's top-down render shows the Weight Trend screen in white on black.
  withings: () => [renderScale({ finish: 'black', dark: false, lcdStyle: 'render', trace: true, ...state }, 'tr'), WITHINGS_REF],
};

// The leak sensor is a 3D model: pick the reference with state.trace = side | top | 3q.
table.aqara = () => {
  const view = { dark: false, density: 1, trace: 'side' as const, ...state };
  return [renderAqara(view, 'tr'), AQARA_REFS[view.trace as 'side' | 'top' | '3q']];
};

// The valve actuator is a 3D model: pick the reference with state.trace = lr | semi | video | bottom
// (`"bare": true` leaves out the pipe, valve and cables, as in the product shots), or `stage` for the
// card's own view, composited.
// A free camera for close-ups: state.cam holds makeCamera's options, state.w/state.h the image size.
if (state.cam) ZOOZ_REFS.cam = { w: state.w ?? 1200, h: state.h ?? 900, cam: makeCamera(state.cam) };
table.zooz = () => {
  const k = state.trace ?? 'stage';
  const dens = Number(state.density ?? 3);
  const ref = k === 'stage' ? { w: ZVB[0] * dens, h: ZVB[1] * dens } : ZOOZ_REFS[k];
  return [html`<canvas id="z3d" width=${ref.w} height=${ref.h} style="width:100%;height:100%;display:block"></canvas>`, ref];
};

// The Wall Connector is a 3D model too: state.trace names a reference in WC_REFS (or `stage`, the
// card's own view, composited); state.cam (with state.w/state.h) is a free camera for close-ups.
if (state.cam && device === 'tesla') WC_REFS.cam = { w: state.w ?? 1200, h: state.h ?? 900, cam: makeCamera(state.cam) };
table.tesla = () => {
  const k = state.trace ?? 'stage';
  const dens = Number(state.density ?? 3);
  const ref = k === 'stage' ? { w: WCVB[0] * dens, h: WCVB[1] * dens } : WC_REFS[k];
  return [html`<canvas id="w3d" width=${ref.w} height=${ref.h} style="width:100%;height:100%;display:block"></canvas>`, ref];
};

// The walking pad is a 3D model too: state.trace names a reference in VW_REFS (or `stage`, the card's
// own view, composited); state.incline in percent; state.cam (with state.w/state.h) is a free camera.
if (state.cam && device === 'vitalwalk') VW_REFS.cam = { w: state.w ?? 1200, h: state.h ?? 900, cam: makeCamera(state.cam) };
table.vitalwalk = () => {
  const k = state.trace ?? 'stage';
  const dens = Number(state.density ?? 3);
  const ref = k === 'stage' ? { w: VWVB[0] * dens, h: VWVB[1] * dens } : VW_REFS[k];
  return [html`<canvas id="v3d" width=${ref.w} height=${ref.h} style="width:100%;height:100%;display:block"></canvas>`, ref];
};

// The X1-Carbon is a 3D model too: state.trace names a reference in X1C_REFS (or `stage`, the card's own
// view, composited); state.cam (with state.w/state.h) is a free camera. The scene: state.ams, state.bed
// (the plate's top, mm), state.printH/printTotal, state.shape (a toy, or vase), state.headX, state.door (degrees), state.light, state.dark;
// state.layer picks one layer alone (floor, chamber, head, body, trace).
if (state.cam && device === 'bambu') X1C_REFS.cam = { w: state.w ?? 1200, h: state.h ?? 900, cam: makeCamera(state.cam) };
table.bambu = () => {
  const k = state.trace ?? 'stage';
  const dens = Number(state.density ?? 3);
  const ref = k === 'stage' ? { w: BLVB[0] * dens, h: BLVB[1] * dens } : X1C_REFS[k];
  // The card's own picture: the canvases with the SVG over them (the lettering, the screen), unless state.svg is false.
  const cam = k === 'stage' ? blStageCam(!!state.ams) : X1C_REFS[k].cam;
  const size: [number, number] = k === 'stage' ? [BLVB[0], BLVB[1]] : [ref.w, ref.h];
  const top =
    state.svg === false
      ? ''
      : renderPrinter({ cam, ams: !!state.ams, dark: !!state.dark, screen: state.screen, activeSlot: state.slot, size }, 'tr', true);
  const css = document.createElement('style');
  css.textContent = `#host { position: relative; }
    #host canvas, #host svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    ${printerStageStyles}`;
  document.head.appendChild(css);
  return [html`<canvas id="b3d" width=${ref.w} height=${ref.h}></canvas>${top}`, ref];
};
const blState = (): BlState => {
  const cols = ['#FFFFFF', '#00AE42', '#0A2989', '#C12E1F'];
  const remain = [0.82, 0.64, 0.35, 0.96];
  const printH = Number(state.printH ?? 0);
  return {
    dark: !!state.dark,
    bedY: Number(state.bed ?? (printH > 0 ? NOZZLE_Y - printH : BED_IDLE)),
    printH,
    printTotal: Number(state.printTotal ?? 86),
    print: printH > 0,
    printCol: linearRgb(state.printCol ?? '#00AE42', [0.5, 0.5, 0.5]),
    shape: state.shape ?? 'rocket',
    light: state.light !== false,
    ams: !!state.ams,
    spools: cols.map((c, i) => ({ col: linearRgb(c, [0.5, 0.5, 0.5]), r: filamentR(remain[i]) })),
    ext: { col: linearRgb('#FF6A13', [0.5, 0.5, 0.5]), r: filamentR(0.75) },
  };
};

// The Saturn 4 Ultra 16K is a 3D model too: state.trace names a reference in S4U_REFS (or `stage`, the card's
// own view, composited); state.cam (with state.w/state.h) is a free camera. The scene: state.plate (the plate's
// height above the film, mm), state.printH/printTotal, state.resin, state.dark; state.layer picks one layer alone
// (floor, inside, plate, near, body, trace); state.svg false leaves out what's printed on it and the screen.
if (state.cam && device === 'elegoo') S4U_REFS.cam = { w: state.w ?? 1200, h: state.h ?? 900, cam: makeCamera(state.cam) };
table.elegoo = () => {
  const k = state.trace ?? 'stage';
  const dens = Number(state.density ?? 3);
  const ref = k === 'stage' ? { w: ELVB[0] * dens, h: ELVB[1] * dens } : S4U_REFS[k];
  const cam = k === 'stage' ? elStageCam() : S4U_REFS[k].cam;
  const size: [number, number] = k === 'stage' ? [ELVB[0], ELVB[1]] : [ref.w, ref.h];
  const top = state.svg === false ? '' : renderSaturn({ cam, dark: !!state.dark, screen: state.screen ?? { mode: 'home', resin: '#8a8f96', temp: '38°C' }, size }, 'tr', true);
  const css = document.createElement('style');
  css.textContent = `#host { position: relative; }
    #host canvas, #host svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    ${elStageStyles}`;
  document.head.appendChild(css);
  return [html`<canvas id="e3d" width=${ref.w} height=${ref.h}></canvas>${top}`, ref];
};
const elState = (): ElState => {
  const printH = Number(state.printH ?? 0);
  return {
    dark: !!state.dark,
    plateY: plateY(Number(state.plate ?? (printH > 0 ? printH : PLATE_HOME))),
    printH,
    printTotal: Number(state.printTotal ?? 90),
    print: printH > 0,
    resin: elRgb(state.resin ?? '#8a8f96', [0.26, 0.28, 0.3]),
  };
};

// The Sonos speakers are 3D models too: state.trace names a reference in SONOS_REFS (or `stage`, the
// card's own view, composited; state.kind picks the speaker); state.cam (with state.w/state.h and
// state.kind) is a free camera. state.finish, state.dark; state.svg false leaves out the printing;
// state.solid draws it untinted, state.ss supersampled (as the card does).
if (state.cam && device === 'sonos') SONOS_REFS.cam = { w: state.w ?? 1200, h: state.h ?? 900, kind: state.kind ?? 'one', cam: makeCamera(state.cam) };
const snKind = (): SpeakerKind => (state.trace && state.trace !== 'stage' ? SONOS_REFS[state.trace].kind : (state.kind ?? 'one'));
table.sonos = () => {
  const k = state.trace ?? 'stage';
  const dens = Number(state.density ?? 3);
  const kind = snKind();
  const ref = k === 'stage' ? { w: SNVB[0] * dens, h: SNVB[1] * dens } : SONOS_REFS[k];
  const cam = k === 'stage' ? SN_CAMS[kind] : SONOS_REFS[k].cam;
  const size: [number, number] = k === 'stage' ? [SNVB[0], SNVB[1]] : [ref.w, ref.h];
  const view = { kind, finish: state.finish ?? 'white', dark: !!state.dark, light: state.light ?? 'off', mic: state.mic ?? 'off', sound: 0 };
  const css = document.createElement('style');
  css.textContent = `#host { position: relative; }
    #host canvas, #host svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    #host canvas.sn-back, #host canvas.sn-obj { display: none; }
    ${speakerStageStyles}`;
  document.head.appendChild(css);
  const top = state.svg === false ? '' : renderSpeaker(view, 'tr', true, { cam, size });
  return [html`<canvas id="s3d" width=${ref.w} height=${ref.h}></canvas>${top}`, ref];
};

// The Xbox Series X is a 3D model too: state.trace names a reference in XBOX_REFS (or `stage`, the
// card's own view, composited); state.cam (with state.w/state.h) is a free camera. state.dark,
// state.power ('on', 'off', 'starting'); state.svg false leaves out what's on its front and side;
// state.solid draws it untinted, state.ss supersampled (as the card does).
if (state.cam && device === 'xbox') XBOX_REFS.cam = { w: state.w ?? 1200, h: state.h ?? 900, cam: makeCamera(state.cam) };
table.xbox = () => {
  const k = state.trace ?? 'stage';
  const dens = Number(state.density ?? 3);
  const ref = k === 'stage' ? { w: XBVB[0] * dens, h: XBVB[1] * dens } : XBOX_REFS[k];
  const cam = k === 'stage' ? XB_CAM : XBOX_REFS[k].cam;
  const size: [number, number] = k === 'stage' ? [XBVB[0], XBVB[1]] : [ref.w, ref.h];
  const view = { dark: !!state.dark, power: state.power ?? 'on' };
  const css = document.createElement('style');
  css.textContent = `#host { position: relative; }
    #host canvas, #host svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    #host canvas.xb-back, #host canvas.xb-obj { display: none; }
    ${consoleStageStyles}`;
  document.head.appendChild(css);
  const top = state.svg === false ? '' : renderConsole(view, 'tr', true, { cam, size });
  return [html`<canvas id="x3d" width=${ref.w} height=${ref.h}></canvas>${top}`, ref];
};

// The Rachio 3 is a 3D model too: state.trace names a reference in RACHIO_REFS (or `stage`, the
// card's own view, composited); state.cam (with state.w/state.h) is a free camera. state.dark,
// state.light (a light code: 'idle', 'running'…), state.zone, state.zones (8 or 16); state.svg false
// leaves out the overlay; state.solid draws it untinted, state.ss supersampled (as the card does).
if (state.cam && device === 'rachio') RACHIO_REFS.cam = { w: state.w ?? 1200, h: state.h ?? 900, cam: makeCamera(state.cam) };
table.rachio = () => {
  const k = state.trace ?? 'stage';
  const dens = Number(state.density ?? 3);
  const ref = k === 'stage' ? { w: RCVB[0] * dens, h: RCVB[1] * dens } : RACHIO_REFS[k];
  const cam = k === 'stage' ? RC_CAM : RACHIO_REFS[k].cam;
  const size: [number, number] = k === 'stage' ? [RCVB[0], RCVB[1]] : [ref.w, ref.h];
  const view: ControllerView = { dark: !!state.dark, zones: state.zones ?? (k === 'quarter' ? 16 : 8), light: state.light ?? 'running', zone: state.zone ?? 2 };
  const css = document.createElement('style');
  css.textContent = `#host { position: relative; }
    #host canvas, #host svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    #host canvas.rc-back, #host canvas.rc-obj { display: none; }
    ${controllerStageStyles}`;
  document.head.appendChild(css);
  const top = state.svg === false ? '' : renderController(view, 'tr', true, { cam, size });
  return [html`<canvas id="r3d" width=${ref.w} height=${ref.h}></canvas>${top}`, ref];
};

// The Marantz NA6006 is a 3D model too: state.trace names a reference in NA_REFS (or `stage`, the
// card's own view, composited); state.cam (with state.w/state.h) is a free camera. state.dark,
// state.finish ('silver_gold' or 'black'), state.display (a PlayerView's display) and state.svg false
// (leaves out the printing, the display and the lights); state.solid draws it untinted, state.ss
// supersampled (as the card does).
if (state.cam && device === 'marantz') NA_REFS.cam = { w: state.w ?? 1200, h: state.h ?? 900, cam: makeCamera(state.cam) };
table.marantz = () => {
  const k = state.trace ?? 'stage';
  const dens = Number(state.density ?? 3);
  const ref = k === 'stage' ? { w: NAVB[0] * dens, h: NAVB[1] * dens } : NA_REFS[k];
  const cam = k === 'stage' ? NA_CAM : NA_REFS[k].cam;
  const size: [number, number] = k === 'stage' ? [NAVB[0], NAVB[1]] : [ref.w, ref.h];
  const view: PlayerView = {
    dark: !!state.dark,
    finish: state.finish ?? 'silver_gold',
    power: state.power ?? 'on',
    display: state.display ?? { lines: ['AAC 263kbps', 'Your Music - Marantz', ''], time: { at: '0:29', left: '-2:43', play: 'play' } },
  };
  const css = document.createElement('style');
  css.textContent = `#host { position: relative; }
    #host canvas, #host svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    #host canvas.na-back, #host canvas.na-obj { display: none; }
    ${marantzStageStyles}`;
  document.head.appendChild(css);
  const top = state.svg === false ? '' : renderPlayer(view, 'tr', true, { cam, size });
  return [html`<canvas id="n3d" width=${ref.w} height=${ref.h}></canvas>${top}`, ref];
};

// The GE washer and dryer are 3D models too (device ge-washer or ge-dryer): state.trace names a
// reference in LAUNDRY_REFS (or `stage`, the card's own view); state.cam (with state.w/state.h) is a
// free camera. state.door (degrees open), state.load (garments, 0 for none), state.water (mm above
// the axis), state.suds, state.wet, state.steam, state.lamp (0–1), state.spin (seconds of tumbling
// before the picture), state.angle (degrees the drum has turned, to place its lifters), state.dark;
// state.layers ('backdrop,drum,body,door' by default) picks layers.
// state.finish paints it in one of GE's finishes (finish.ts: an id, GE's name or its code); state.paint
// ([r, g, b], linear), state.gloss and state.drawer (the drawer front's [r, g, b]) override the finish's,
// to match it to GE's pictures.
// state.print lays the console's print, the knob's pointer and the display over it (the card's SVG),
// for state.machine, state.cycle and state.left (minutes), to check them against GE's pictures.
const geKind: GeKind | undefined = device === 'ge-washer' ? 'washer' : device === 'ge-dryer' ? 'dryer' : undefined;
if (geKind && state.cam) LAUNDRY_REFS.cam = { kind: geKind, w: state.w ?? 1200, h: state.h ?? 1250, cam: makeCamera(state.cam) };
for (const id of ['ge-washer', 'ge-dryer']) {
  table[id] = () => {
    const k = state.trace ?? 'stage';
    const dens = Number(state.density ?? 3);
    const ref = k === 'stage' ? { w: GEVB[0] * dens, h: GEVB[1] * dens } : LAUNDRY_REFS[k];
    const css = document.createElement('style');
    css.textContent = `#host { position: relative; }
      #host canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }`;
    document.head.appendChild(css);
    return [html`<canvas id="ge3d" width=${ref.w} height=${ref.h}></canvas>`, ref];
  };
}

const [tpl, ref] = table[device]();
host.style.width = `${ref.w}px`;
host.style.height = `${ref.h}px`;
render(tpl, host);
// The gas meter is drawn in layers, one over the other.
if (device === 'gas') host.querySelectorAll('svg + svg').forEach((el) => ((el as SVGElement).style.cssText = 'position:absolute;inset:0'));
if (device === 'dyson' && state.pose !== undefined) applyPose(host, Number(state.pose));
if (device === 'withings') {
  const f = new Frame();
  const screen: Screen = state.screen ?? { kind: 'trend', unit: 'kg', points: [72.9, 72.85, 73.15, 72.9, 72.55, 72.5, 72.05], delta: '-0.4' };
  drawScreen(f, screen);
  const level = Float32Array.from(f.d);
  applyLcd(host, { backlight: 1, paths: ['', '', '', pathFor(level, 0.5, 1)], grid: 0 });
}
if (device === 'zooz') {
  const k = state.trace ?? 'stage';
  const cv = host.querySelector('canvas') as HTMLCanvasElement;
  const g = cv.getContext('2d')!;
  const st = { angle: 0, frost: 0, wet: 0, dark: false, ...state };
  const t0 = performance.now();
  if (k === 'stage') {
    const full = { x: 0, y: 0, w: cv.width, h: cv.height };
    const dens = Number(state.density ?? 3);
    drawScene(STAGE_CAM, st, state.water ? 'water' : 'backdrop', { x: 0, y: 0, w: ZVB[0], h: ZVB[1] }, dens, g, full);
    drawScene(STAGE_CAM, st, 'objects', { x: 0, y: 0, w: ZVB[0], h: ZVB[1] }, dens * 2, g, full, undefined, false);
  } else {
    const r = ZOOZ_REFS[k];
    drawScene(r.cam, st, state.solid ? 'objects' : 'trace', { x: 0, y: 0, w: r.w, h: r.h }, 1, g, { x: 0, y: 0, w: r.w, h: r.h });
  }
  document.body.dataset.ms = String(Math.round(performance.now() - t0));
}
if (device === 'tesla') {
  const k = state.trace ?? 'stage';
  const cv = host.querySelector('canvas') as HTMLCanvasElement;
  const g = cv.getContext('2d')!;
  const st = { plugged: false, dark: false, ...state };
  const t0 = performance.now();
  const full = { x: 0, y: 0, w: cv.width, h: cv.height };
  if (k === 'stage') {
    const dens = Number(state.density ?? 3);
    drawWc(WC_CAM, st, 'backdrop', { x: 0, y: 0, w: WCVB[0], h: WCVB[1] }, dens, g, full);
    drawWc(WC_CAM, st, 'objects', { x: 0, y: 0, w: WCVB[0], h: WCVB[1] }, dens * 2, g, full, false);
  } else {
    const r = WC_REFS[k];
    if (state.backdrop) drawWc(r.cam, st, 'backdrop', { x: 0, y: 0, w: r.w, h: r.h }, 1, g, full);
    drawWc(r.cam, st, 'objects', { x: 0, y: 0, w: r.w, h: r.h }, 1, g, full, !state.backdrop);
  }
  document.body.dataset.ms = String(Math.round(performance.now() - t0));
}
if (device === 'vitalwalk') {
  const k = state.trace ?? 'stage';
  const cv = host.querySelector('canvas') as HTMLCanvasElement;
  const g = cv.getContext('2d')!;
  const st = { tilt: tiltFor(Number(state.incline ?? 0)), dark: !!state.dark };
  const t0 = performance.now();
  const full = { x: 0, y: 0, w: cv.width, h: cv.height };
  if (k === 'stage') {
    const dens = Number(state.density ?? 3);
    drawVw(VW_CAM, st, 'floor', { x: 0, y: 0, w: VWVB[0], h: VWVB[1] }, dens, g, full);
    drawVw(VW_CAM, st, 'objects', { x: 0, y: 0, w: VWVB[0], h: VWVB[1] }, dens * 2, g, full, false);
  } else {
    const r = VW_REFS[k];
    if (state.floor) drawVw(r.cam, st, 'floor', { x: 0, y: 0, w: r.w, h: r.h }, 1, g, full);
    drawVw(r.cam, st, state.solid ? 'objects' : 'trace', { x: 0, y: 0, w: r.w, h: r.h }, 1, g, full, !state.floor);
  }
  document.body.dataset.ms = String(Math.round(performance.now() - t0));
}
if (device === 'bambu') {
  const k = state.trace ?? 'stage';
  const cv = host.querySelector('#b3d') as HTMLCanvasElement;
  const g = cv.getContext('2d')!;
  const st = blState();
  const t0 = performance.now();
  const cam = k === 'stage' ? blStageCam(st.ams) : X1C_REFS[k].cam;
  const w = k === 'stage' ? BLVB[0] : X1C_REFS[k].w;
  const h = k === 'stage' ? BLVB[1] : X1C_REFS[k].h;
  const dens = k === 'stage' ? Number(state.density ?? 3) : 1;
  if (state.layer) {
    const full = { x: 0, y: 0, w: cv.width, h: cv.height };
    drawBl(cam, st, state.layer as BlLayer, { x: 0, y: 0, w, h }, dens, g, full);
  } else blComposite(cam, st, g, w, h, dens, Number(state.headX ?? 0), Number(state.door ?? 0), state.floor !== false);
  document.body.dataset.ms = String(Math.round(performance.now() - t0));
}
if (device === 'elegoo') {
  const k = state.trace ?? 'stage';
  const cv = host.querySelector('#e3d') as HTMLCanvasElement;
  const g = cv.getContext('2d')!;
  const st = elState();
  const t0 = performance.now();
  const cam = k === 'stage' ? elStageCam() : S4U_REFS[k].cam;
  const w = k === 'stage' ? ELVB[0] : S4U_REFS[k].w;
  const h = k === 'stage' ? ELVB[1] : S4U_REFS[k].h;
  const dens = k === 'stage' ? Number(state.density ?? 3) : 1;
  if (state.layer) {
    const full = { x: 0, y: 0, w: cv.width, h: cv.height };
    drawEl(cam, st, state.layer as ElLayer, { x: 0, y: 0, w, h }, dens, g, full);
  } else elComposite(cam, st, g, w, h, dens, state.floor !== false);
  document.body.dataset.ms = String(Math.round(performance.now() - t0));
}
if (device === 'sonos') {
  const k = state.trace ?? 'stage';
  const cv = host.querySelector('#s3d') as HTMLCanvasElement;
  const g = cv.getContext('2d')!;
  const st: SnState = { kind: snKind(), finish: state.finish ?? 'white', dark: !!state.dark };
  const t0 = performance.now();
  const full = { x: 0, y: 0, w: cv.width, h: cv.height };
  if (k === 'stage') {
    const dens = Number(state.density ?? 3);
    drawSn(SN_CAMS[st.kind], st, 'backdrop', { x: 0, y: 0, w: SNVB[0], h: SNVB[1] }, dens * 0.6, g, full);
    drawSn(SN_CAMS[st.kind], st, 'objects', { x: 0, y: 0, w: SNVB[0], h: SNVB[1] }, dens * 2, g, full, false);
  } else {
    const r = SONOS_REFS[k];
    if (state.backdrop) drawSn(r.cam, st, 'backdrop', { x: 0, y: 0, w: r.w, h: r.h }, 1, g, full);
    drawSn(r.cam, st, state.solid ? 'objects' : 'trace', { x: 0, y: 0, w: r.w, h: r.h }, Number(state.ss ?? 1), g, full, !state.backdrop);
  }
  document.body.dataset.ms = String(Math.round(performance.now() - t0));
}
if (device === 'xbox') {
  const k = state.trace ?? 'stage';
  const cv = host.querySelector('#x3d') as HTMLCanvasElement;
  const g = cv.getContext('2d')!;
  const st: XbState = { dark: !!state.dark };
  const t0 = performance.now();
  const full = { x: 0, y: 0, w: cv.width, h: cv.height };
  if (k === 'stage') {
    const dens = Number(state.density ?? 3);
    drawXb(XB_CAM, st, 'backdrop', { x: 0, y: 0, w: XBVB[0], h: XBVB[1] }, dens * 0.6, g, full);
    drawXb(XB_CAM, st, 'objects', { x: 0, y: 0, w: XBVB[0], h: XBVB[1] }, dens * 2, g, full, false);
  } else {
    const r = XBOX_REFS[k];
    if (state.backdrop) drawXb(r.cam, st, 'backdrop', { x: 0, y: 0, w: r.w, h: r.h }, 1, g, full);
    drawXb(r.cam, st, state.solid ? 'objects' : 'trace', { x: 0, y: 0, w: r.w, h: r.h }, Number(state.ss ?? 1), g, full, !state.backdrop);
  }
  document.body.dataset.ms = String(Math.round(performance.now() - t0));
}
if (device === 'rachio') {
  const k = state.trace ?? 'stage';
  const cv = host.querySelector('#r3d') as HTMLCanvasElement;
  const g = cv.getContext('2d')!;
  const st: RcState = { dark: !!state.dark };
  const t0 = performance.now();
  const full = { x: 0, y: 0, w: cv.width, h: cv.height };
  if (k === 'stage') {
    const dens = Number(state.density ?? 3);
    drawRc(RC_CAM, st, 'backdrop', { x: 0, y: 0, w: RCVB[0], h: RCVB[1] }, dens * 0.6, g, full);
    drawRc(RC_CAM, st, 'objects', { x: 0, y: 0, w: RCVB[0], h: RCVB[1] }, dens * 2, g, full, false);
  } else {
    const r = RACHIO_REFS[k];
    if (state.backdrop) drawRc(r.cam, st, 'backdrop', { x: 0, y: 0, w: r.w, h: r.h }, 1, g, full);
    drawRc(r.cam, st, state.solid ? 'objects' : 'trace', { x: 0, y: 0, w: r.w, h: r.h }, Number(state.ss ?? 1), g, full, !state.backdrop);
  }
  document.body.dataset.ms = String(Math.round(performance.now() - t0));
}
if (device === 'marantz') {
  const k = state.trace ?? 'stage';
  const cv = host.querySelector('#n3d') as HTMLCanvasElement;
  const g = cv.getContext('2d')!;
  const st: NaState = { dark: !!state.dark, finish: state.finish ?? 'silver_gold' };
  const t0 = performance.now();
  const full = { x: 0, y: 0, w: cv.width, h: cv.height };
  if (k === 'stage') {
    const dens = Number(state.density ?? 3);
    // state.only: 'backdrop' or 'objects' alone
    if (state.only !== 'objects') drawNa(NA_CAM, st, 'backdrop', { x: 0, y: 0, w: NAVB[0], h: NAVB[1] }, dens * 0.6, g, full);
    if (state.only !== 'backdrop') drawNa(NA_CAM, st, 'objects', { x: 0, y: 0, w: NAVB[0], h: NAVB[1] }, dens * Number(state.ss ?? 2), g, full, state.only === 'objects');
  } else {
    const r = NA_REFS[k];
    if (state.backdrop) drawNa(r.cam, st, 'backdrop', { x: 0, y: 0, w: r.w, h: r.h }, 1, g, full);
    drawNa(r.cam, st, state.solid ? 'objects' : 'trace', { x: 0, y: 0, w: r.w, h: r.h }, Number(state.ss ?? 1), g, full, !state.backdrop);
  }
  document.body.dataset.ms = String(Math.round(performance.now() - t0));
}
if (geKind) {
  const k = state.trace ?? 'stage';
  const cv = host.querySelector('#ge3d') as HTMLCanvasElement;
  const g = cv.getContext('2d')!;
  const tb = new Tumbler(geKind, Number(state.load ?? 9));
  const water = state.water === undefined ? undefined : Number(state.water);
  for (let i = 0; i < Number(state.spin ?? 0) * 60; i++) tb.step(1 / 60, { omega: Number(state.omega ?? 5.2), water, doorShut: !state.door });
  const drum = tb.state({
    blur: Number(state.blur ?? 0),
    water,
    slope: Number(state.slope ?? 0),
    waves: Number(state.waves ?? 0),
    suds: Number(state.suds ?? 0),
    wet: Number(state.wet ?? 0),
    steam: Number(state.steam ?? 0),
    lamp: Number(state.lamp ?? 0),
    time: Number(state.time ?? 0),
  });
  // the drum turned to state.angle (degrees: 90 puts a lifter at the top), to set it as in GE's pictures
  if (state.angle !== undefined) drum.angle = (Number(state.angle) * Math.PI) / 180;
  const base = resolveFinish(state.finish);
  const finish = { ...base, paint: state.paint ?? base.paint, gloss: state.gloss ?? base.gloss, drawer: state.drawer ?? base.drawer };
  const st: GeState = { dark: !!state.dark, door: Number(state.door ?? 0), drum: Number(state.load ?? 9) > 0 || state.angle !== undefined ? drum : undefined, finish };
  const t0 = performance.now();
  const full = { x: 0, y: 0, w: cv.width, h: cv.height };
  const stage = k === 'stage';
  const cam = stage ? GE_CAMS[geKind] : LAUNDRY_REFS[k].cam;
  const region = stage ? { x: 0, y: 0, w: GEVB[0], h: GEVB[1] } : { x: 0, y: 0, w: cv.width, h: cv.height };
  const dens = stage ? Number(state.density ?? 3) : Number(state.ss ?? 1);
  const layers = String(state.layers ?? (stage || state.backdrop ? 'backdrop,drum,body,door' : 'drum,body,door')).split(',');
  let first = true;
  for (const l of layers) {
    drawGe(geKind, cam, st, l as Parameters<typeof drawGe>[3], region, dens, g, full, first);
    first = false;
  }
  if (state.print) {
    const now = Date.now();
    const ls = interpret(geKind, { machine: state.machine ?? 'Standby', cycle: state.cycle, remaining: state.left === undefined ? undefined : Number(state.left) * 60 }, now);
    const display = displayView(ls, { online: true }, now);
    const css = document.createElement('style');
    css.textContent = `${laundryStageStyles} #host svg.ge-top { position: absolute; inset: 0; width: 100%; height: 100%; }`;
    document.head.appendChild(css);
    const over = document.createElement('div');
    over.style.cssText = 'position:absolute;inset:0';
    host.appendChild(over);
    const size: [number, number] = stage ? [GEVB[0], GEVB[1]] : [cv.width, cv.height];
    const view = { kind: geKind, dark: !!state.dark, display, print: finish.print, knob: ls.knob ?? 0, power: display.awake, start: 'off' as const, label: '' };
    render(renderLaundry(view, 'tr', true, { cam, size }), over);
  }
  document.body.dataset.ms = String(Math.round(performance.now() - t0));
}
// The washer's or dryer's silhouette for a camera, as an alpha mask (camera fitting): the body, door shut.
(window as any).geMask = (kind: GeKind, w: number, h: number, o: Parameters<typeof makeCamera>[0]) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d', { willReadFrequently: true })!;
  const cam = makeCamera(o);
  const full = { x: 0, y: 0, w, h };
  drawGe(kind, cam, { dark: false, door: 0 }, 'mask', full, 1, g, full);
  drawGe(kind, cam, { dark: false, door: 0 }, 'drum', full, 1, g, full, false);
  drawGe(kind, cam, { dark: false, door: 0 }, 'door', full, 1, g, full, false);
  const d = g.getImageData(0, 0, w, h).data;
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3] > 128 ? 1 : 0;
  return Array.from(out);
};
// Model points to pixels for a camera (camera fitting).
(window as any).geProject = (o: Parameters<typeof makeCamera>[0], pts: [number, number, number][]) => {
  const cam = makeCamera(o);
  return pts.map((p) => project(cam, p).slice(0, 2));
};
// The controller's silhouette for a camera, as an alpha mask (camera fitting).
(window as any).rcMask = (w: number, h: number, o: Parameters<typeof makeCamera>[0]) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d', { willReadFrequently: true })!;
  drawRc(makeCamera(o), { dark: false }, 'mask', { x: 0, y: 0, w, h }, 1, g, { x: 0, y: 0, w, h });
  const d = g.getImageData(0, 0, w, h).data;
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3] > 128 ? 1 : 0;
  return Array.from(out);
};
// The player's silhouette for a camera, as an alpha mask (camera fitting).
(window as any).naMask = (w: number, h: number, o: Parameters<typeof makeCamera>[0]) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d', { willReadFrequently: true })!;
  drawNa(makeCamera(o), { dark: false, finish: 'silver_gold' }, 'mask', { x: 0, y: 0, w, h }, 1, g, { x: 0, y: 0, w, h });
  const d = g.getImageData(0, 0, w, h).data;
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3] > 128 ? 1 : 0;
  return Array.from(out);
};
// The console's silhouette for a camera, as an alpha mask (camera fitting).
(window as any).xbMask = (w: number, h: number, o: Parameters<typeof makeCamera>[0]) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d', { willReadFrequently: true })!;
  drawXb(makeCamera(o), { dark: false }, 'mask', { x: 0, y: 0, w, h }, 1, g, { x: 0, y: 0, w, h });
  const d = g.getImageData(0, 0, w, h).data;
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3] > 128 ? 1 : 0;
  return Array.from(out);
};
// A Sonos speaker's silhouette for a camera, as an alpha mask (camera fitting).
(window as any).snMask = (w: number, h: number, kind: SpeakerKind, o: Parameters<typeof makeCamera>[0]) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d', { willReadFrequently: true })!;
  drawSn(makeCamera(o), { kind, finish: 'white', dark: false }, 'mask', { x: 0, y: 0, w, h }, 1, g, { x: 0, y: 0, w, h });
  const d = g.getImageData(0, 0, w, h).data;
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3] > 128 ? 1 : 0;
  return Array.from(out);
};
// The walking pad's silhouette for a camera, as an alpha mask (camera fitting).
(window as any).vwMask = (w: number, h: number, o: Parameters<typeof makeCamera>[0], st: Record<string, unknown> = {}) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d', { willReadFrequently: true })!;
  drawVw(makeCamera(o), { tilt: tiltFor(Number(st.incline ?? 0)), dark: false }, 'objects', { x: 0, y: 0, w, h }, 0.5, g, { x: 0, y: 0, w, h });
  const d = g.getImageData(0, 0, w, h).data;
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3] > 128 ? 1 : 0;
  return Array.from(out);
};
// Camera fitting hook: render the model's silhouette for a camera and return its alpha mask.
(window as any).zoozMask = (k: string, o: Parameters<typeof makeCamera>[0], st: Record<string, unknown> = {}) => {
  const r = ZOOZ_REFS[k];
  const cv = document.createElement('canvas');
  cv.width = r.w;
  cv.height = r.h;
  const g = cv.getContext('2d', { willReadFrequently: true })!;
  drawScene(makeCamera(o), { angle: 0, frost: 0, wet: 0, dark: false, ...st }, 'objects', { x: 0, y: 0, w: r.w, h: r.h }, 0.5, g, { x: 0, y: 0, w: r.w, h: r.h });
  const d = g.getImageData(0, 0, r.w, r.h).data;
  const out = new Uint8Array(r.w * r.h);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3] > 128 ? 1 : 0;
  return Array.from(out);
};
// The same for the Wall Connector: its silhouette for a camera, as an alpha mask (camera fitting).
(window as any).wcMask = (w: number, h: number, o: Parameters<typeof makeCamera>[0], st: Record<string, unknown> = {}) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d', { willReadFrequently: true })!;
  drawWc(makeCamera(o), { plugged: false, dark: false, ...st }, 'objects', { x: 0, y: 0, w, h }, 0.5, g, { x: 0, y: 0, w, h });
  const d = g.getImageData(0, 0, w, h).data;
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3] > 128 ? 1 : 0;
  return Array.from(out);
};
// The X1-Carbon's silhouette for a camera, as an alpha mask (camera fitting): the body layer, door shut.
(window as any).blMask = (w: number, h: number, o: Parameters<typeof makeCamera>[0], st: Record<string, unknown> = {}) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d', { willReadFrequently: true })!;
  const s0 = { ...blState(), ams: !!st.ams };
  drawBl(makeCamera(o), s0, 'body', { x: 0, y: 0, w, h }, 0.5, g, { x: 0, y: 0, w, h });
  const d = g.getImageData(0, 0, w, h).data;
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3] > 128 ? 1 : 0;
  return Array.from(out);
};
// The Saturn's silhouette for a camera, as an alpha mask (camera fitting): the body layer.
(window as any).elMask = (w: number, h: number, o: Parameters<typeof makeCamera>[0]) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d', { willReadFrequently: true })!;
  drawEl(makeCamera(o), elState(), 'body', { x: 0, y: 0, w, h }, 0.5, g, { x: 0, y: 0, w, h });
  const d = g.getImageData(0, 0, w, h).data;
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3] > 40 ? 1 : 0;
  return Array.from(out);
};
document.body.dataset.ready = '1';
