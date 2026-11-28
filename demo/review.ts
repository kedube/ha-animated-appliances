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
import { kiddeFixture, kiddeHomeSafeFixture } from '../src/cards/kidde/fixture';
import { BATTERY_ID, WEATHER_ENTITY, WEIGHT_ID, WITHINGS_ACCOUNT, simulateWeighIn, withingsFixture } from '../src/cards/withings/fixture';
import { aqaraMatterFixture, aqaraZ2mFixture, aqaraZhaFixture } from '../src/cards/aqara/fixture';
import { zoozFixture } from '../src/cards/zooz/fixture';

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

/** A new weigh-in on a frozen tile every `every`-th pulse (the first one on the first pulse). */
const weighIns = (ms: number, every = 1): [number, (h: DemoHass, n: number) => void] => [
  ms,
  (h, n) => {
    if ((n - 1) % every === 0) simulateWeighIn((id) => h.states[id], (id, s) => h.set(id, s), n);
  },
];
const A = 'kitchen_sink_leak_sensor';
const Z = 'main_water_valve';
/** Report a Titan position the way Z-Wave JS does: the switch (setting 17 off) and the "On / Open" sensor. */
const zoozAt = (h: DemoHass, open: boolean) => {
  h.set(`switch.${Z}`, open ? 'on' : 'off');
  h.set(`binary_sensor.${Z}_on_open`, open ? 'on' : 'off');
};

const DEVICES: Device[] = [
  {
    id: 'levoit',
    type: 'levoit-classic-300s-card',
    title: 'Levoit Classic 300S',
    integration: 'VeSync (core)',
    blurb: 'Clear blue 6 L tank you can see into: a lift handle moulded into each side wall, the mist tube with its collar standing in a frosted socket, the ribbed filter cap and night-light lens on the tray floor, and water that tints everything below its surface. White base with the LED display and four touch keys. Mist leaves the slot in the 360° nozzle on the lid, right above the tube, and its volume follows the 1–9 level.',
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
        name: 'Dyson’s own AQI and outdoor reading',
        note: 'hass-dyson signed in to the Dyson cloud and no other air-quality integration: the AQI tile uses the purifier’s own index, category and dominant pollutant; Outdoor AQI is the purifier’s outdoor feed with its own category, and borrows no pollutant from the indoor sensors.',
        facts: ['air_quality_index 62 · Fair', 'dominant_pollutant: VOC', 'outdoor_aqi 38 · Good'],
        fixture: () => dysonFixture({ cloud: true }),
        config: { show_stats: true },
        setup: (h) => h.set(`sensor.${D}_air_quality_category`, 'Fair'),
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
      {
        name: 'Standard meter · no panel',
        note: 'A meter National Grid reads only for the bill, and no LDATA panel: nothing live, so the LCD holds your reading and the test LED rests; the status gives the next read date, the Average day tile comes from the last bill, and the chart shows the last 12 bills instead of days.',
        facts: ['Smart Meter: off', 'billed usage only', 'no LDATA'],
        fixture: () => energyFixture('electric', { ami: false, ldata: false }),
        config: { show_stats: true, show_controls: true, meter_reading: 45210, meter_reading_date: daysAgo(10) },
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
      {
        name: 'Boiler without gas sensors · idle',
        note: 'ViCare reports the burner but not the gas it uses: while idle, the readout and tile show the meter’s last full day from National Grid (not a dash), and the dials replay that day.',
        facts: ['burner: off', 'no ViCare gas-consumption sensors', 'AMI meter, ~1 day behind'],
        fixture: () => energyFixture('gas', { vicare: 'burner' }),
        config: { show_stats: true, meter_reading: 4521, meter_reading_date: daysAgo(5) },
        setup: (h) => {
          h.set('binary_sensor.vitodens_100_burner', 'off');
          h.set('sensor.vitodens_100_burner_modulation', '0');
        },
      },
      {
        name: 'Standard meter · no ViCare',
        note: 'A meter National Grid reads only for the bill, and no boiler data: the status gives the next read date, the readout and Average day tile come from the last bill, the dials replay an average day, and the chart shows the last 12 bills instead of days.',
        facts: ['Smart Meter: off', 'billed usage only', 'no ViCare'],
        fixture: () => energyFixture('gas', { ami: false, vicare: 'none' }),
        config: { show_stats: true, show_controls: true, meter_reading: 4521, meter_reading_date: daysAgo(5) },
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
  {
    id: 'kidde',
    type: 'kidde-hd135f-card',
    title: 'Kidde HD135F heat alarm',
    integration: 'Z-Wave JS (Zooz ZEN17 + Kidde SM120X relay) · also Kidde HomeSafe, sound listeners',
    blurb: 'The face seen from below on its trim ring, traced from Kidde’s straight-on photo: keyhole panel with its bevel, TEST lens over the red LED, flush green AC lens, four horn slots, the moulded rim text, and the heat-sensor guard with the orange glass-bead thermistor inside. Green steady on AC; red flashes once every ~35 s in standby and about once a second on the unit that tripped or is being tested. Hot air drifts along the ceiling in step with the nearby temperature.',
    fixture: kiddeFixture,
    states: [
      {
        name: 'Standby · AC power',
        note: 'Green LED steady; the red LED gives one short flash every 35 s.',
        facts: ['overheat_detected: off', 'garage 69 °F'],
      },
      {
        name: 'Heat alarm · 149 °F',
        note: 'Red LED about once a second, horn indicator (temporal-3), warm haze flowing along the ceiling.',
        facts: ['overheat_detected: on', 'garage 149 °F'],
        setup: (h) => {
          h.set('sensor.garage_sensor_air_temperature', '148.6');
          h.set('binary_sensor.garage_heat_alarm_overheat_detected', 'on');
        },
      },
      {
        name: 'Cooling · reset at 121 °F',
        note: 'Below 135 °F the HD135F stops by itself; fainter haze, warning that it is above the 100 °F rating.',
        facts: ['overheat_detected: off', 'garage 121 °F'],
        setup: (h) => h.set('sensor.garage_sensor_air_temperature', '121.4'),
      },
      {
        name: 'Another alarm sounding',
        note: 'Interconnect on but the garage is cool: horn only, the red LED keeps its standby blink (only the unit that started it flashes fast).',
        facts: ['overheat_detected: on', 'garage 70 °F'],
        setup: (h) => {
          h.set('sensor.garage_sensor_air_temperature', '70.2');
          h.set('binary_sensor.garage_heat_alarm_overheat_detected', 'on');
        },
      },
      {
        name: 'Test from a smart alarm (HomeSafe)',
        note: 'Kidde HomeSafe route: Test pressed in Home Assistant, every alarm sounds; looks like a test, not a fire.',
        facts: ['kidde (tache)', 'button.hallway_alarm_test pressed'],
        fixture: kiddeHomeSafeFixture,
        setup: (h) => h.set('button.hallway_alarm_test', new Date().toISOString()),
        pulse: [12000, (h) => h.set('button.hallway_alarm_test', new Date().toISOString())],
      },
      {
        name: 'Bridge offline',
        note: 'ZEN17 node dead: the card says it can’t see the alarm (which still works on its own).',
        facts: ['node_status: dead'],
        setup: (h) => h.set('sensor.garage_heat_alarm_node_status', 'dead'),
      },
      {
        name: 'Freezing garage · 25 °F',
        note: 'Below 32 °F the TEST button may not work; the card suggests the hair-dryer test from the manual.',
        facts: ['garage 25 °F'],
        setup: (h) => h.set('sensor.garage_sensor_air_temperature', '24.8'),
      },
      {
        name: 'Past its 10-year life',
        note: 'date_code + 10 years has passed: replace the alarm.',
        facts: ['date_code: 2015-03-01'],
        config: { date_code: '2015-03-01' },
      },
      {
        name: 'Still image · heat alarm',
        note: 'animations: false (or reduced motion): LED shown lit, haze frozen.',
        facts: ['animations: false', 'garage 149 °F'],
        config: { animations: false },
        setup: (h) => {
          h.set('sensor.garage_sensor_air_temperature', '148.6');
          h.set('binary_sensor.garage_heat_alarm_overheat_detected', 'on');
        },
      },
    ],
  },
  {
    id: 'withings',
    type: 'withings-body-plus-card',
    title: 'Withings Body+ (WBS05)',
    integration: 'Withings (core)',
    blurb: 'Plan view of the 325 mm tempered-glass top, placed from Withings’ own top-down render: the matte centre strip and band, the spun-steel disc, the logotype and the display window. Its 128 × 64 dot-matrix LCD (white dots on a blue backlight, dots taller than wide) plays each new weigh-in the way the scale does: backlight up, digits wandering then locking with a blink, the user’s three-letter name, then the screens in the scale’s order, and a fade to dark. Tap the scale to replay.',
    fixture: withingsFixture,
    fullConfig: { shortname: 'Tom', weather: WEATHER_ENTITY },
    states: [
      {
        name: 'Weigh-in · every screen',
        note: 'Backlight fades up, the weight wanders for about 1½ s and locks with one blink, “Tom” appears; then fat, water, bone, muscle, weather, trend and steps, 2.6 s each, and the display fades off. Repeats every 32 s.',
        facts: ['new weigh-in', 'screens: default order', 'weather: met.no'],
        config: { shortname: 'Tom', weather: WEATHER_ENTITY },
        pulse: weighIns(8000, 4),
      },
      {
        name: 'Body composition screens',
        note: 'Label at the top, value in the big digits: fat (%), water (%) from hydration ÷ weight, bone and muscle in kg.',
        facts: ['screens: fat, water, bone, muscle'],
        config: { shortname: 'Tom', screens: ['fat', 'water', 'bone', 'muscle'] },
        pulse: weighIns(6000, 3),
      },
      {
        name: 'Weight trend',
        note: 'The last 8 weigh-ins from recorder statistics as squares joined by dotted lines, and the change since the previous one top right.',
        facts: ['screens: trend', 'hourly mean/min/max'],
        config: { shortname: 'Tom', screens: ['trend'] },
        pulse: weighIns(10000),
      },
      {
        name: 'Weather and steps',
        note: 'Morning and afternoon pictograms and temperatures from the weather entity’s hourly forecast; yesterday’s steps (from statistics) with progress to the step goal.',
        facts: ['screens: weather, steps', 'weather.forecast_home'],
        config: { shortname: 'Tom', weather: WEATHER_ENTITY, screens: ['weather', 'steps'] },
        pulse: weighIns(13000),
      },
      {
        name: 'Between weigh-ins',
        note: 'The display is off, as on the real scale; the readout keeps the last weigh-in and when it was.',
        facts: ['no new weigh-in'],
      },
      {
        name: 'White finish',
        note: 'White glass with barely-there whiter strips; the same black window and steel disc.',
        facts: ['finish: white', 'screens: trend'],
        config: { finish: 'white', shortname: 'Tom', screens: ['trend'] },
        pulse: weighIns(10000),
      },
      {
        name: 'Pounds',
        note: 'Sensors set to lb in HA: the display uses 0.2 lb steps and labels muscle in lb.',
        facts: ['unit_of_measurement: lb', 'screens: muscle'],
        fixture: () => withingsFixture({ unit: 'lb' }),
        config: { shortname: 'Tom', screens: ['muscle'] },
        pulse: weighIns(10000),
      },
      {
        name: 'Low battery',
        note: 'The battery outline blinks bottom-left of the weight screen (520/480 ms, from Withings’ support animation); alert on the full card.',
        facts: ['body_battery: low', 'screens: none'],
        config: { shortname: 'Tom', screens: [] },
        setup: (h) => h.set(BATTERY_ID, 'low'),
        pulse: weighIns(7000),
      },
      {
        name: 'Bound to the account device',
        note: 'Given the “Withings” account device instead of the scale, the card finds the Body+ through via_device for its battery.',
        facts: ['device: account', 'screens: fat'],
        config: { device: WITHINGS_ACCOUNT, shortname: 'Tom', screens: ['fat'] },
        pulse: weighIns(9000),
      },
      {
        name: 'Animations off',
        note: 'A still picture: the weight screen lit, no fades or flicker.',
        facts: ['animations: false'],
        config: { animations: false, shortname: 'Tom' },
      },
      {
        name: 'Withings unavailable',
        note: 'Status says so; the display stays dark and no weigh-in is played.',
        facts: ['all Withings sensors: unavailable'],
        setup: (h) => {
          for (const id of Object.keys(h.states)) if (id === WEIGHT_ID || id === BATTERY_ID || id.startsWith('sensor.withings_')) h.set(id, 'unavailable');
        },
      },
    ],
  },
  {
    id: 'aqara',
    type: 'aqara-water-leak-card',
    title: 'Aqara Water Leak Sensor (SJCGQ11LM · T1 · E1)',
    integration: 'ZHA · also Zigbee2MQTT, HomeKit, Matter',
    blurb:
      'A measured 3D model of the 50 × 15 mm puck (side profile from the T1 manual drawing, drop icon from Aqara’s top view, checked against their 3/4 render), ray cast on an oak floor from 32° up: glossy white dome with the grey drop and its cut-out, the short skirt, and the foot hidden under it as on the real thing. When it reports wet, drops fall from a nut above, the spill spreads from where they land to surround the puck, and the water darkens the wood, mirrors the window and the puck, and ripples where each drop lands. When it reports dry, the drips stop and the water recedes from the puck first.',
    fixture: aqaraZhaFixture,
    states: [
      { name: 'Dry', note: 'Still: nothing moves while the floor is dry.', facts: ['binary_sensor: off', 'battery 77 %'] },
      {
        name: 'Leak',
        note: 'Water around the puck: darker wet wood, the window and the puck mirrored, a drop every 1.1–1.7 s with ripples.',
        facts: ['binary_sensor: on'],
        setup: (h) => h.set(`binary_sensor.${A}`, 'on'),
      },
      {
        name: 'Leak starts, then is wiped up',
        note: 'Repeats every 24 s: the spill spreads from the drip and reaches the puck; when the sensor clears the drips stop and the water recedes from the puck first.',
        facts: ['off → on → off, 12 s each'],
        pulse: [12000, (h, n) => h.set(`binary_sensor.${A}`, n % 2 ? 'on' : 'off')],
      },
      {
        name: 'Identify',
        note: 'The blue LED under the drop blinks once a second for 5 s, as after Identify is pressed (here every 8 s).',
        facts: ['button.identify pressed'],
        pulse: [8000, (h) => h.set(`button.${A}_identify`, new Date().toISOString())],
      },
      {
        name: 'Battery low',
        note: 'Alert to replace the CR2032; the leak state is still trusted.',
        facts: ['battery 9 %', 'battery_voltage 2.845 V'],
        setup: (h) => h.set(`sensor.${A}_battery`, '9', { battery_voltage: 2.845 }),
      },
      {
        name: 'Offline',
        note: 'No data rather than dry: the header and readout say offline and an alert explains why.',
        facts: ['binary_sensor: unavailable'],
        setup: (h) => {
          h.set(`binary_sensor.${A}`, 'unavailable');
          h.set(`sensor.${A}_battery`, 'unavailable');
          h.set(`sensor.${A}_device_temperature`, 'unavailable');
        },
      },
      {
        name: 'Zigbee2MQTT',
        note: 'Same card from MQTT discovery names: _water_leak, _battery_low, _voltage (mV), _linkquality, _last_seen.',
        facts: ['water_leak: on', 'linkquality 132', 'voltage 2985 mV'],
        fixture: aqaraZ2mFixture,
        setup: (h) => h.set('binary_sensor.laundry_leak_sensor_water_leak', 'on'),
      },
      {
        name: 'Matter bridge, inverted',
        note: 'An Aqara hub bridging the sensor as a contact sensor; with invert: true, closed means wet.',
        facts: ['…_door: off (closed)', 'invert: true'],
        fixture: aqaraMatterFixture,
        config: { invert: true },
        setup: (h) => h.set('binary_sensor.bathroom_leak_sensor_door', 'off'),
      },
    ],
  },
  {
    id: 'zooz',
    type: 'zooz-zac36-card',
    title: 'Zooz Titan ZAC36',
    integration: 'Z-Wave JS (core)',
    blurb: 'A 3D model drawn with WebGL, measured from Zooz’s product photos and checked against them: overlaid on the straight-on LR shot it covers the same pixels to about 93 %, on the three-quarter shot about 91 %, and it lines up with a frame of Zooz’s install video. The domed housing and seam, the wide, deep cable-side leg and the slim right leg set back so the handle can swing past it, the collar, the knurled grey drive sleeve and its round-backed Delrin fork, the C-shaped clamps with ribbed liners and the navy knobs standing upright on their screws, each flaring to a broad, rounded end, the touch button and LED on top. It sits on a ¾″ copper line over a ¾″ brass ball valve (about 80 mm long, the body 35 mm across) in front of a wall, lit by a window (light theme) or a work lamp (dark). The handle, fork and sleeve turn 90° about the stem, and the shadows move with them. The fork rides on the handle as it does once installed. The wired leak probe, a small white tab with a mounting ear at each shoulder and two metal pins between its feet, lies flat on the floor under the valve, its lead running off across the floor.',
    fixture: zoozFixture,
    states: [
      { name: 'Open · water on', note: 'Handle along the pipe, passing in front of the set-back right leg; green LED blinks briefly every few seconds.', facts: ['switch: on', 'On / Open: on', 'setting 17: off'] },
      {
        name: 'Opening and closing',
        note: 'The handle, fork and drive sleeve turn a quarter turn about the stem in about 6 s (timed from Zooz’s video), their shadows sweeping across the wall; yellow heartbeat LED while closing, green while opening.',
        facts: ['switch: on ↔ off every 9 s'],
        pulse: [9000, (h, n) => zoozAt(h, n % 2 === 0)],
      },
      {
        name: 'Closed · water off',
        note: 'Handle across the pipe, pointing out toward you over the left clamp, as in Zooz’s install video.',
        facts: ['switch: off', 'On / Open: off'],
        setup: (h) => zoozAt(h, false),
      },
      {
        name: 'Leak · automatic shut-off',
        note: 'Water weeps from the valve’s downstream solder joint and drips to the floor; rings spread where drops land and the puddle, a film of water mirroring the probe and valve, grows round the probe. The LED blinks red and the Titan closes the valve by itself, the drips die away, the floor dries when the probe clears, then the owner reopens.',
        facts: ['water_leak_detected: on → off', 'setting 51: on', '32 s loop'],
        pulse: [
          4000,
          (h, n) => {
            const k = n % 8;
            if (k === 1) h.set(`binary_sensor.${Z}_water_leak_detected`, 'on');
            if (k === 3) zoozAt(h, false);
            if (k === 5) h.set(`binary_sensor.${Z}_water_leak_detected`, 'off');
            if (k === 7) zoozAt(h, true);
          },
        ],
      },
      {
        name: 'Leak · shut-off disabled',
        note: 'Setting 51 off: the valve stays open, so the joint keeps dripping into a spreading puddle; error alert asks you to close it.',
        facts: ['water_leak_detected: on', 'setting 51: Disable'],
        setup: (h) => {
          h.set(`select.${Z}_allow_valve_control_water_leak_detected`, 'Disable');
          h.set(`binary_sensor.${Z}_water_leak_detected`, 'on');
        },
      },
      {
        name: 'Freeze alarm',
        note: 'Patchy rime forms over a few seconds on the top of the cold copper, brass and steel, with a dull film below; freeze alert.',
        facts: ['underheat_detected: on', 'air temperature 30.6 °F'],
        setup: (h) => {
          h.set(`binary_sensor.${Z}_underheat_detected`, 'on');
          h.set(`sensor.${Z}_air_temperature`, '30.6');
        },
      },
      {
        name: 'Near freezing · early warning',
        note: 'With freeze_temp set to 37, air at 35.8 °F gives an amber warning in the status line, an alert and the temperature tile, before the Titan’s own alarm at 32 °F. No frost yet.',
        facts: ['freeze_temp: 37', 'air temperature 35.8 °F', 'underheat_detected: off'],
        config: { freeze_temp: 37, show_stats: true },
        setup: (h) => {
          h.set(`sensor.${Z}_air_temperature`, '35.8');
        },
      },
      {
        name: 'Overheat alarm',
        note: 'Overheat alert at the device’s 104 °F trip point.',
        facts: ['overheat_detected: on', 'air temperature 106.2 °F'],
        setup: (h) => {
          h.set(`binary_sensor.${Z}_overheat_detected`, 'on');
          h.set(`sensor.${Z}_air_temperature`, '106.2');
        },
      },
      {
        name: 'Power cut · on backup battery',
        note: 'With the optional ZAC92 fitted: mains lost, running on the battery (64 %).',
        facts: ['ac_mains_re_connected: off', 'battery_level: 64 %'],
        fixture: () => zoozFixture({ battery: true }),
        setup: (h) => {
          h.set(`binary_sensor.${Z}_ac_mains_re_connected`, 'off');
          h.set(`binary_sensor.${Z}_ac_mains_disconnected`, 'on');
          h.set(`sensor.${Z}_battery_level`, '64');
        },
      },
      {
        name: 'Valve jammed',
        note: 'The motor stalled before its stop; error alert.',
        facts: ['valve_jammed: on'],
        setup: (h) => h.set(`binary_sensor.${Z}_valve_jammed`, 'on'),
      },
      {
        name: 'Setting 17 on, no "On / Open" sensor',
        note: 'Switch off means open when setting 17 is enabled; the card reads the setting and still draws the valve open.',
        facts: ['switch: off', 'Invert Water Valve Report: Enable', 'On / Open: unavailable'],
        setup: (h) => {
          h.set(`select.${Z}_invert_water_valve_report`, 'Enable');
          h.set(`switch.${Z}`, 'off');
          h.set(`binary_sensor.${Z}_on_open`, 'unavailable');
        },
      },
      {
        name: 'Offline',
        note: 'Node dead: everything unavailable and the LED dark; the lever stays where it was last seen (closed if the card never saw it).',
        facts: ['all entities: unavailable'],
        setup: (h) => {
          for (const id of Object.keys(h.states)) if (id.includes(Z)) h.set(id, 'unavailable');
        },
      },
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
