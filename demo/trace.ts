// Dev tool: render one appliance drawing in its reference-photo coordinate space
// (no staging transform, transparent background) so scripts/trace.mjs can lay it
// over the reference photo and check that the drawing lines up.
import { render } from 'lit';
import { renderLevoit, LEVOIT_REF } from '../src/cards/levoit/render';
import { renderGovee, GOVEE_REF } from '../src/cards/govee/render';
import { renderGasMeter, GAS_REF } from '../src/cards/ac250/render';
import { renderDyson, DYSON_REF, applyPose } from '../src/cards/dyson/render';
import { renderTv, TV_REF } from '../src/cards/samsung/render';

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
  gas: () => [renderGasMeter({ cubicFeet: 452100, ert: false, serial: '10NQ46476', dark: false, trace: true, ...state }, 'tr'), GAS_REF],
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
};

const [tpl, ref] = table[device]();
host.style.width = `${ref.w}px`;
host.style.height = `${ref.h}px`;
render(tpl, host);
if (device === 'dyson' && state.pose !== undefined) applyPose(host, Number(state.pose));
document.body.dataset.ready = '1';
