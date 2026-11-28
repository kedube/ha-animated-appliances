// Rendering review: every card in each of its key states, side by side.
// Each tile runs its own simulated Home Assistant, frozen in one state, so the
// animations play but the state does not drift.
import '../src/index';
import { DemoHass, type DemoFixture } from '../src/shared/demo';
import { levoitFixture } from '../src/cards/levoit/fixture';
import { goveeFixture } from '../src/cards/govee/fixture';
import { dysonFixture } from '../src/cards/dyson/fixture';
import { energyFixture } from '../src/cards/revelo/fixture';
import { tvCoreFixture, tvFixture } from '../src/cards/samsung/fixture';

interface Scenario {
  name: string;
  /** What to look for in this tile. */
  note: string;
  /** The simulated values that drive it, shown as chips. */
  facts: string[];
  setup?: (h: DemoHass) => void;
  config?: Record<string, unknown>;
  /** Re-run every N ms to trigger transient overlays (volume, input banners). */
  pulse?: [number, (h: DemoHass, n: number) => void];
  fixture?: () => DemoFixture;
}

interface Device {
  id: string;
  type: string;
  title: string;
  integration: string;
  blurb: string;
  wide?: boolean;
  fixture: () => DemoFixture;
  fullConfig?: Record<string, unknown>;
  states: Scenario[];
}

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString().slice(0, 10);

const L = 'bedroom_humidifier';
const G = 'basement_dehumidifier';
const D = 'living_room_purifier';

const DEVICES: Device[] = [
  {
    id: 'levoit',
    type: 'levoit-classic-300s-card',
    title: 'Levoit Classic 300S',
    integration: 'VeSync (core)',
    blurb: 'Clear blue 6 L tank you can see into: moulded corner grips, the mist tube with its collar standing in a frosted socket, the ribbed filter cap and night-light lens on the tray floor, and water that tints everything below its surface. White base with the LED display and four touch keys. Mist volume follows the 1–9 level.',
    fixture: levoitFixture,
    states: [
      { name: 'Auto · humidifying', note: 'Mist plume at level 5, AUTO lit on the display, current humidity shown.', facts: ['mode: auto', 'humidity 41 → 50 %', 'mist_level: 5'] },
      {
        name: 'Manual · mist level 9',
        note: 'Largest plume; display shows HIGH bars.',
        facts: ['mode: normal', 'mist_level: 9'],
        setup: (h) => {
          h.set(`humidifier.${L}`, 'on', { mode: 'normal' });
          h.set(`number.${L}_mist_level`, '9');
        },
      },
      {
        name: 'Manual · mist level 1',
        note: 'Gentle wisp; LOW bar only.',
        facts: ['mode: normal', 'mist_level: 1'],
        setup: (h) => {
          h.set(`humidifier.${L}`, 'on', { mode: 'normal' });
          h.set(`number.${L}_mist_level`, '1');
        },
      },
      {
        name: 'Sleep · night light bright',
        note: 'Display off as on the real unit; warm light floods the tank and the room.',
        facts: ['mode: sleep', 'night_light_level: bright', 'display: off'],
        setup: (h) => {
          h.set(`humidifier.${L}`, 'on', { mode: 'sleep' });
          h.set(`switch.${L}_display`, 'off');
          h.set(`select.${L}_night_light_level`, 'bright');
        },
      },
      {
        name: 'Target reached · night light dim',
        note: 'Auto idles with no mist once humidity is at target; dim (50 %) glow.',
        facts: ['humidity 52 → 50 %', 'night_light_level: dim'],
        setup: (h) => {
          h.set(`humidifier.${L}`, 'on', { mode: 'auto', current_humidity: 52, humidity: 50 });
          h.set(`sensor.${L}_humidity`, '52');
          h.set(`select.${L}_night_light_level`, 'dim');
        },
      },
      {
        name: 'Out of water',
        note: 'Tank nearly empty, mist stops, no-water icon blinks on the display.',
        facts: ['low_water: on'],
        setup: (h) => h.set(`binary_sensor.${L}_low_water`, 'on'),
      },
      {
        name: 'Tank lifted',
        note: 'Tank raised off the base; mist stops.',
        facts: ['water_tank_lifted: on'],
        setup: (h) => h.set(`binary_sensor.${L}_water_tank_lifted`, 'on'),
      },
      { name: 'Off', note: 'Display dark, no mist.', facts: ['humidifier: off'], setup: (h) => h.set(`humidifier.${L}`, 'off') },
    ],
  },
  {
    id: 'govee',
    type: 'govee-h7152-card',
    title: 'Govee H7152 dehumidifier',
    integration: 'Govee Cloud Integration (lasswellt)',
    blurb: 'White tower seen from just above the top: the louvered outlet across the top with the vent opening beneath it, the touch panel’s lights along the back edge, GoveeLife logo, pull-out bucket with a vertical level window, casters, and the drain hose when the pump is in use.',
    fixture: goveeFixture,
    states: [
      { name: 'Auto · drying, pump', note: 'Warm exhaust from the top grille, humid air drawn in, water pulsing through the hose.', facts: ['mode: auto', 'humidity 58 → 45 %', 'drain: pump', 'power 512 W'] },
      {
        name: 'High · bucket',
        note: 'Faster airflow; condensate drips in the level window; III lit on the panel.',
        facts: ['mode: high', 'drain: tank', 'power 560 W'],
        setup: (h) => {
          h.set(`humidifier.${G}`, 'on', { mode: 'high' });
          h.set(`sensor.${G}_mode`, 'tank');
          h.set(`sensor.${G}_power`, '560');
        },
      },
      {
        name: 'Low · bucket',
        note: 'Slow airflow; I lit on the panel.',
        facts: ['mode: low', 'drain: tank', 'power 470 W'],
        setup: (h) => {
          h.set(`humidifier.${G}`, 'on', { mode: 'low' });
          h.set(`sensor.${G}_mode`, 'tank');
          h.set(`sensor.${G}_power`, '470');
        },
      },
      {
        name: 'Laundry dryer',
        note: 'Full speed; laundry icon lit.',
        facts: ['mode: dryer', 'power 575 W'],
        setup: (h) => {
          h.set(`humidifier.${G}`, 'on', { mode: 'dryer' });
          h.set(`sensor.${G}_power`, '575');
        },
      },
      {
        name: 'Target reached · fan only',
        note: 'Compressor off (plug power ~46 W): neutral air, no hose flow.',
        facts: ['humidity 43 → 45 %', 'power 46 W'],
        setup: (h) => {
          h.set(`sensor.${G}_humidity`, '43');
          h.set(`sensor.${G}_power`, '46');
        },
      },
      {
        name: 'Bucket full',
        note: 'Level window full, bucket light blinks red, unit stops, alert with Clear button.',
        facts: ['water_tank_full: on', 'drain: tank', 'power 1 W'],
        setup: (h) => {
          h.set(`binary_sensor.${G}_water_tank_full`, 'on');
          h.set(`sensor.${G}_mode`, 'tank');
          h.set(`sensor.${G}_power`, '1');
        },
      },
      {
        name: 'Pump fault',
        note: 'Pump indicator blinks red; error alert.',
        facts: ['pump_state: on (fault)'],
        setup: (h) => h.set(`binary_sensor.${G}_pump_state`, 'on'),
      },
      {
        name: 'Off',
        note: 'Panel dark; no airflow.',
        facts: ['humidifier: off', 'power 0.8 W'],
        setup: (h) => {
          h.set(`humidifier.${G}`, 'off');
          h.set(`sensor.${G}_power`, '0.8');
        },
      },
    ],
  },
  {
    id: 'dyson',
    type: 'dyson-pure-cool-card',
    title: 'Dyson Pure Cool Tower (TP04 · 438)',
    integration: 'hass-dyson (cmgrayb)',
    blurb: 'Drawn from Dyson’s own front render: the racetrack loop (as wide as the base) with air slots along its sides, the polished cradle that holds it and carries the round LCD, the micro-perforated filter shroud and the solid foot. Oscillation turns the upper body in 3D: the loop shows its depth, side seam and the tunnel through the aperture, and the LCD travels around the cradle. Three finishes via `finish`.',
    fixture: dysonFixture,
    states: [
      { name: 'Auto · oscillating 90°', note: 'Tower sweeps ±45°; air streams from the slots follow the loop; LCD cycles readings.', facts: ['preset: auto', 'speed 4', 'oscillation: 90°', 'PM2.5 12'] },
      {
        name: 'Speed 10 · 350° sweep',
        note: 'Turns almost fully around; the LCD disappears behind the body and returns.',
        facts: ['preset: manual', 'speed 10', 'oscillation: 350°'],
        setup: (h) => {
          h.set(`fan.${D}`, 'on', { percentage: 100, preset_mode: 'manual', auto_mode: false, oscillating: true, oscillation_span: 350, angle_low: 5, angle_high: 355 });
          h.set(`select.${D}_oscillation`, '350°');
        },
      },
      {
        name: 'Diffused · night mode',
        note: 'Air leaves through the back of the loop (fainter streams), dimmed LCD, tower facing you.',
        facts: ['direction: reverse', 'night_mode: on', 'oscillating: off'],
        setup: (h) => {
          h.set(`fan.${D}`, 'on', { direction: 'reverse', night_mode: true, oscillating: false });
          h.set(`switch.${D}_night_mode`, 'on');
        },
      },
      {
        name: 'Poor air quality',
        note: 'Orange quality colour on the LCD bar and readout; more dust drawn into the filter.',
        facts: ['PM2.5 64', 'PM10 88', 'category: Poor', 'speed 8'],
        setup: (h) => {
          h.set(`sensor.${D}_pm2_5`, '64');
          h.set(`sensor.${D}_pm10`, '88');
          h.set(`sensor.${D}_air_quality_category`, 'Poor');
          h.set(`fan.${D}`, 'on', { percentage: 80 });
        },
      },
      {
        name: 'Filter needs replacing',
        note: 'Replacement alert; filter bars turn amber on the full card.',
        facts: ['filter_replacement: on', 'HEPA 6 %', 'carbon 4 %'],
        setup: (h) => {
          h.set(`binary_sensor.${D}_filter_replacement`, 'on');
          h.set(`sensor.${D}_hepa_filter_life`, '6');
          h.set(`sensor.${D}_carbon_filter_life`, '4');
        },
      },
      { name: 'Off · monitoring', note: 'LCD off, no airflow; sensing continues.', facts: ['fan: off', 'continuous_monitoring: on'], setup: (h) => h.set(`fan.${D}`, 'off') },
      { name: 'Iron / Blue finish', note: 'Same tower in the Iron/Blue colourway.', facts: ['finish: iron_blue'], config: { finish: 'iron_blue' } },
      { name: 'Black / Nickel finish', note: 'Same tower in the Black/Nickel colourway.', facts: ['finish: black_nickel'], config: { finish: 'black_nickel' } },
    ],
  },
  {
    id: 'revelo',
    type: 'revelo-meter-card',
    title: 'Landis+Gyr Revelo E360',
    integration: 'National Grid US + Leviton LDATA',
    blurb: 'Clear cover over the grey face: Landis+Gyr nameplate, LCD (item code, six-digit register, kWh / kW / V / Hz), chrome optical port, test LED, type line and barcodes with the meter number from National Grid.',
    wide: true,
    fixture: () => energyFixture('electric'),
    fullConfig: { meter_reading: 45210, meter_reading_date: daysAgo(10) },
    states: [
      {
        name: 'Typical load',
        note: 'Test LED flashes once per watt-hour; energy-flow arrows step across the LCD.',
        facts: ['grid 4.3 kW', 'Kh 1.0 Wh/pulse'],
      },
      {
        name: 'Heavy load · dryer running',
        note: 'LED pulses about 2.6 times a second.',
        facts: ['grid 9.6 kW', 'dryer 5.2 kW'],
        setup: (h) => {
          h.set('sensor.clothes_dryer_watts', '5200');
          h.set('sensor.main_panel_watts', '9600');
          h.set('sensor.main_panel_watts_leg_1', '4700');
          h.set('sensor.main_panel_watts_leg_2', '4900');
        },
      },
      {
        name: 'Overnight',
        note: 'Slow LED, one pulse every ~10 s.',
        facts: ['grid 0.38 kW'],
        setup: (h) => {
          for (const [id, w] of [['heat_pump', '0'], ['office', '40'], ['furnace_blower', '0'], ['basement_outlets', '60'], ['dishwasher', '2']] as const) h.set(`sensor.${id}_watts`, w);
          h.set('sensor.main_panel_watts', '380');
          h.set('sensor.main_panel_watts_leg_1', '180');
          h.set('sensor.main_panel_watts_leg_2', '200');
        },
      },
      {
        name: 'Exporting (solar)',
        note: 'REC lit and arrows reversed on the LCD; readout says Exporting.',
        facts: ['grid −2.1 kW'],
        setup: (h) => {
          h.set('sensor.main_panel_watts', '-2100');
          h.set('sensor.main_panel_watts_leg_1', '-1000');
          h.set('sensor.main_panel_watts_leg_2', '-1100');
        },
      },
    ],
  },
  {
    id: 'gas',
    type: 'ac250-gas-meter-card',
    title: 'American Meter AC-250',
    integration: 'National Grid US + Viessmann ViCare',
    blurb: 'Slate-grey die-cast case: fluted top cover with the two service hubs, bolted flange, chrome-framed index (four pointer dials reading CCF, two test dials) with red seals, and the wide rounded front cover with its nameplate. The pointer dials creep forward as gas burns, and every minute they replay the day’s gas, turning slowly from this morning’s reading up to now.',
    wide: true,
    fixture: () => energyFixture('gas'),
    fullConfig: { meter_reading: 4521, meter_reading_date: daysAgo(5) },
    states: [
      {
        name: 'Heating · burner 43 %',
        note: 'Test dials spin at the estimated flow; the pointer dials replay today’s gas, then show 4-5-2-x after calibration.',
        facts: ['burner: on', 'modulation 43 %', 'reading 4521 CCF five days ago'],
        config: { meter_reading: 4521, meter_reading_date: daysAgo(5) },
        setup: (h) => {
          h.set('binary_sensor.vitodens_100_burner', 'on');
          h.set('sensor.vitodens_100_burner_modulation', '43');
          h.set('binary_sensor.vitodens_100_dhw_charging', 'off');
        },
      },
      {
        name: 'Hot water · burner 82 %',
        note: 'Faster dials; status says hot water.',
        facts: ['burner: on', 'DHW charging: on', 'modulation 82 %'],
        config: { meter_reading: 4521, meter_reading_date: daysAgo(5) },
        setup: (h) => {
          h.set('binary_sensor.vitodens_100_burner', 'on');
          h.set('binary_sensor.vitodens_100_dhw_charging', 'on');
          h.set('sensor.vitodens_100_burner_modulation', '82');
        },
      },
      {
        name: 'Low fire · 12 %',
        note: 'Slow creep of the ½ ft³ dial.',
        facts: ['burner: on', 'modulation 12 %'],
        config: { meter_reading: 4521, meter_reading_date: daysAgo(5) },
        setup: (h) => {
          h.set('binary_sensor.vitodens_100_burner', 'on');
          h.set('sensor.vitodens_100_burner_modulation', '12');
        },
      },
      {
        name: 'Boiler idle',
        note: 'No flow, so the test dials rest; the pointer dials still replay today’s gas, and the readout shows today’s therms from the boiler.',
        facts: ['burner: off'],
        config: { meter_reading: 4521, meter_reading_date: daysAgo(5) },
        setup: (h) => {
          h.set('binary_sensor.vitodens_100_burner', 'off');
          h.set('sensor.vitodens_100_burner_modulation', '0');
        },
      },
      {
        name: 'With an ERT radio module',
        note: 'Optional housing for meters fitted with an Itron ERT (ert: true).',
        facts: ['ert: true', 'modulation 40 %'],
        config: { ert: true, meter_reading: 4521, meter_reading_date: daysAgo(5) },
        setup: (h) => {
          h.set('binary_sensor.vitodens_100_burner', 'on');
          h.set('sensor.vitodens_100_burner_modulation', '40');
        },
      },
    ],
  },
  {
    id: 'tv',
    type: 'samsung-s95b-card',
    title: 'Samsung S95BD / S95BA',
    integration: 'Samsung Smart TV (core) · also SmartThings, SamsungTV Smart',
    blurb: 'Traced from Samsung’s straight-on product photo: a thin silver edge, a deeper bottom bezel with the SAMSUNG badge at the lower right, and the ribbed Space Carbon blade stand on its flat foot, drawn to scale for the 55″ or 65″. The S95BD adds the round Slim Fit Cam on top.',
    wide: true,
    fixture: tvCoreFixture,
    states: [
      {
        name: 'S95BD 65″ · HDMI (core integration)',
        note: 'Animated wallpaper. The glow on the wall takes the colour of the picture beside it and drifts with it. Size and camera come from the model number.',
        facts: ['samsungtv', 'QN65S95BD', 'source: unknown'],
        fixture: tvCoreFixture,
      },
      {
        name: 'Volume change',
        note: 'Samsung-style volume overlay appears with each change.',
        facts: ['volume 22 → 30 %'],
        fixture: tvCoreFixture,
        pulse: [3500, (h, n) => h.set('media_player.living_room_tv', undefined, { volume_level: n % 2 ? 0.3 : 0.22 })],
      },
      {
        name: 'S95BA 55″ · Netflix',
        note: 'App splash in the app’s colours, with a still glow to match. The same stand looks wider under the smaller screen.',
        facts: ['samsungtv_smart', 'QN55S95BA', 'app_id 3201907018807'],
        fixture: tvFixture,
      },
      {
        name: 'YouTube',
        note: 'Different palette and glow per app.',
        facts: ['source: YouTube'],
        fixture: tvFixture,
        setup: (h) => h.set('media_player.bedroom_tv', 'on', { source: 'YouTube', app_id: '111299001912', media_title: 'YouTube' }),
      },
      {
        name: 'Disney+',
        note: 'Blue gradient splash.',
        facts: ['source: Disney+'],
        fixture: tvFixture,
        setup: (h) => h.set('media_player.bedroom_tv', 'on', { source: 'Disney+', app_id: 'MCmYXNxgcu.DisneyPlus', media_title: 'Disney+' }),
      },
      {
        name: 'Live TV',
        note: 'Channel banner over the wallpaper.',
        facts: ['media_content_type: channel'],
        fixture: tvFixture,
        setup: (h) => h.set('media_player.bedroom_tv', 'on', { source: 'TV', app_id: 'TV/HDMI', media_content_type: 'channel', media_title: '7 · WABC' }),
      },
      {
        name: 'Input switched',
        note: 'Input banner pops up on each change.',
        facts: ['source: HDMI 1 ↔ HDMI 2'],
        fixture: tvFixture,
        setup: (h) => h.set('media_player.bedroom_tv', 'on', { source: 'HDMI 1', app_id: 'TV/HDMI', media_title: 'HDMI 1', media_content_type: 'video' }),
        pulse: [4500, (h, n) => h.set('media_player.bedroom_tv', 'on', { source: n % 2 ? 'HDMI 2' : 'HDMI 1', media_title: n % 2 ? 'HDMI 2' : 'HDMI 1' })],
      },
      { name: 'Off', note: 'Black glass with room reflection; no glow.', facts: ['state: off'], fixture: tvCoreFixture, setup: (h) => h.set('media_player.living_room_tv', 'off') },
    ],
  },
];

// ---- theme -------------------------------------------------------------------------

const allHass: DemoHass[] = [];

function isDark(): boolean {
  const t = document.documentElement.dataset.theme;
  if (t === 'dark') return true;
  if (t === 'light') return false;
  return matchMedia('(prefers-color-scheme: dark)').matches;
}

function syncTheme(): void {
  const dark = isDark();
  for (const h of allHass) if (h.darkMode !== dark) h.setDarkMode(dark);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.setAttribute('aria-pressed', String(dark));
  if (btn) btn.textContent = dark ? 'Light theme' : 'Dark theme';
}

matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncTheme);
new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

// ---- build -------------------------------------------------------------------------

if (!customElements.get('ha-card')) {
  customElements.define(
    'ha-card',
    class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `<style>
          :host{display:block;background:var(--card-background-color);border-radius:var(--ha-card-border-radius,12px);
          border:1px solid var(--divider-color);color:var(--primary-text-color)}
        </style><slot></slot>`;
      }
    },
  );
}

function mount(slot: HTMLElement, type: string, fx: DemoFixture, config: Record<string, unknown>, live: boolean, sc?: Scenario): void {
  const h = new DemoHass();
  h.darkMode = isDark();
  h.add(fx);
  // Settle derived values (totals, legs) before freezing the state.
  h.step(1);
  sc?.setup?.(h);
  h.frozen = !live;
  allHass.push(h);
  const el = document.createElement(type) as HTMLElement & { setConfig(c: unknown): void; hass?: unknown };
  el.setConfig({ type: `custom:${type}`, device: fx.device.id, ...config });
  slot.appendChild(el);
  h.subscribe((snap) => (el.hass = snap));
  if (sc?.pulse) {
    let n = 0;
    setInterval(() => sc.pulse![1](h, ++n), sc.pulse[0]);
  }
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

const nav = document.getElementById('nav')!;
const main = document.getElementById('devices')!;

for (const dev of DEVICES) {
  const a = el('a', '', dev.title.replace(/ \(.*\)/, ''));
  a.href = `#${dev.id}`;
  nav.appendChild(a);

  const section = el('section', `device ${dev.wide ? 'wide' : ''}`);
  section.id = dev.id;
  const head = el('header', 'device-head');
  const h2 = el('h2', '', dev.title);
  const integ = el('span', 'integration', dev.integration);
  const blurb = el('p', 'blurb', dev.blurb);
  head.append(h2, integ, blurb);
  section.appendChild(head);

  const body = el('div', 'device-body');
  const full = el('div', 'full');
  const fullLabel = el('div', 'label', 'Full card · live simulation, every control works');
  const fullSlot = el('div', 'slot');
  full.append(fullLabel, fullSlot);
  mount(fullSlot, dev.type, dev.fixture(), { ...(dev.fullConfig ?? {}) }, true);

  const states = el('div', 'states');
  for (const sc of dev.states) {
    const fig = el('figure', 'tile');
    const slot = el('div', 'slot');
    const cap = el('figcaption');
    cap.append(el('strong', '', sc.name), el('span', 'note', sc.note));
    const facts = el('div', 'facts');
    for (const f of sc.facts) facts.appendChild(el('code', '', f));
    cap.appendChild(facts);
    fig.append(slot, cap);
    states.appendChild(fig);
    mount(slot, dev.type, (sc.fixture ?? dev.fixture)(), { show_controls: false, show_stats: false, ...(sc.config ?? {}) }, false, sc);
  }
  body.append(full, states);
  section.appendChild(body);
  main.appendChild(section);
}

document.getElementById('theme-toggle')?.addEventListener('click', () => {
  document.documentElement.dataset.theme = isDark() ? 'light' : 'dark';
});
syncTheme();
document.body.dataset.ready = '1';
