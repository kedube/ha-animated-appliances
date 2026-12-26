// Rendering review: every card in each of its key states, side by side.
// Each tile runs its own simulated Home Assistant, frozen in one state, so the
// animations play but the state does not drift.
import '../src/index';
import { DemoHass, type DemoFixture } from '../src/shared/demo';
import { DASHBOARD_PROPS } from './dashboard';
import { levoitFixture } from '../src/cards/levoit/fixture';
import { goveeFixture } from '../src/cards/govee/fixture';
import { dysonFixture } from '../src/cards/dyson/fixture';
import { energyFixture } from '../src/cards/revelo/fixture';
import { neptuneFixture, neptuneIds, neptuneReading } from '../src/cards/neptune/fixture';
import { meterReaderFixture, meterReaderIds } from '../src/shared/meter-reader-fixture';
import { tvCoreFixture, tvFixture } from '../src/cards/samsung/fixture';
import { kiddeFixture, kiddeHomeSafeFixture } from '../src/cards/kidde/fixture';
import { BATTERY_ID, WEATHER_ENTITY, WEIGHT_ID, WITHINGS_ACCOUNT, simulateWeighIn, withingsFixture } from '../src/cards/withings/fixture';
import { aqaraMatterFixture, aqaraZ2mFixture, aqaraZhaFixture } from '../src/cards/aqara/fixture';
import { zoozFixture } from '../src/cards/zooz/fixture';
import { deadboltFixture, levelLockFixture, schlageLockFixture } from '../src/cards/lock/fixture';
import { nestHomeKitFixture, nestIds, nestProtectFixture, nestStarlingFixture, starlingIds } from '../src/cards/nest/fixture';
import { wallConnectorFixture, wcIds } from '../src/cards/tesla/fixture';
import { vitalwalkFixture, vwIds } from '../src/cards/vitalwalk/fixture';
import { DEMO_EXT, DEMO_OBJECTS, amsIds, demoPickImage, demoTrays, x1cFixture, x1cIds } from '../src/cards/bambu/fixture';
import { DEMO_FILE, DEMO_LAYERS, LAYER_S, saturnFixture, saturnIds } from '../src/cards/elegoo/fixture';
import { mediaAttrs as sonosMedia, sonosFixture, sonosIds } from '../src/cards/sonos/fixture';
import { STUDY_PLAYER, NA6006_PLAYER, NA_QUEUE, heosInputAttrs, heosIdleAttrs, heosStationAttrs, heosTrackAttrs, marantzFixture } from '../src/cards/marantz/fixture';
import { xboxFixture, xboxIds, xboxShow } from '../src/cards/xbox/fixture';
import { RACHIO_SCHEDULES, rachioFixture, rachioIds, rachioShow } from '../src/cards/rachio/fixture';
import { LOCK_IMAGES } from './lock-images';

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
  /** Then, once the card has drawn, act in it as a person would (open a panel, pick something). */
  ui?: (card: HTMLElement) => void | Promise<void>;
}

/** Tap the card's first control matching `sel` whose text includes `text`, and wait for it to redraw. */
const tap = async (card: HTMLElement, sel: string, text: string): Promise<void> => {
  const b = [...(card.shadowRoot?.querySelectorAll<HTMLElement>(sel) ?? [])].find((e) => e.textContent?.includes(text));
  if (!b) console.warn(`review: no ${sel} reading “${text}”`);
  b?.click();
  await (card as HTMLElement & { updateComplete?: Promise<unknown> }).updateComplete;
};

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

/** A message from the Neptune meter: its reading so many gallons past the start's, heard now. */
const neptuneAt = (h: DemoHass, more: number) => {
  h.set(neptuneIds().reading, neptuneReading(more));
  h.set(neptuneIds().lastSeen, new Date().toISOString());
};

/** A message from a meter on the ESP32 SDR reader, heard now: its radio's count, and what one of them is worth. */
const readerAt = (h: DemoHass, kind: 'energy' | 'gas' | 'water', raw: number, scale: number) => {
  const ids = meterReaderIds({ kind });
  h.set(ids.reading, String(Math.round(raw * scale * 1e6) / 1e6), { raw, last_seen: new Date().toISOString() });
  h.set(ids.lastSeen, new Date().toISOString());
};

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
/** Put the Wall Connector in a state, with the plug, contactor, current and power that go with it. */
const wcAt = (h: DemoHass, status: string, amps = 0, session?: string) => {
  const W = wcIds();
  const plugged = !['not_connected', 'booting'].includes(status);
  h.set(W.status, status);
  h.set(W.connected, plugged ? 'on' : 'off');
  h.set(W.contactor, amps > 0 ? 'on' : 'off');
  h.set(W.current, amps.toFixed(1));
  h.set(W.ia, amps.toFixed(1));
  h.set(W.ib, amps.toFixed(1));
  h.set(W.power, ((241.2 * amps) / 1000).toFixed(2));
  if (session !== undefined) h.set(W.session, session);
  if (amps > 30) {
    h.set(W.handleT, '96.8');
    h.set(W.pcbT, '104.5');
  }
};

const zoozAt = (h: DemoHass, open: boolean) => {
  h.set(`switch.${Z}`, open ? 'on' : 'off');
  h.set(`binary_sensor.${Z}_on_open`, open ? 'on' : 'off');
};

/**
 * A walk as the FTMS integration reports it on a US-customary Home Assistant: speed in mph, distance and
 * climb in ft, time in s; `target` (mph) and `incline` also set the number entities, as the pad follows them.
 */
const vwAt = (h: DemoHass, o: { mph?: number; target?: number; incline?: number; s?: number; mi?: number; kcal?: number; steps?: number }) => {
  const V = vwIds();
  const mph = o.mph ?? 0;
  const mi = o.mi ?? 0;
  const inc = o.incline ?? 0;
  h.set(V.speed, mph.toFixed(2));
  h.set(V.speedAvg, (o.s ? (mi / o.s) * 3600 : 0).toFixed(2));
  h.set(V.distance, (mi * 5280).toFixed(0));
  h.set(V.incline, inc.toFixed(1));
  h.set(V.elevUp, (mi * 5280 * (inc / 100) * 0.6).toFixed(0));
  h.set(V.energy, String(o.kcal ?? 0));
  h.set(V.energyH, mph ? String(Math.round(160 + mph * 55 + inc * 22)) : '0');
  h.set(V.met, mph ? (2 + mph * 0.7 + inc * 0.25).toFixed(1) : '0.0');
  h.set(V.elapsed, String(o.s ?? 0));
  h.set(V.steps, String(o.steps ?? 0));
  h.set(V.targetSpeed, ((o.target ?? (mph || 2)) * 1.609344).toFixed(2));
  h.set(V.targetIncline, inc.toFixed(1));
};

/** The X1-Carbon frozen in one moment of a print, as the Bambu Lab integration reports it. */
const x1cAt = (
  h: DemoHass,
  o: {
    status: string;
    stage?: string;
    layer?: number;
    total?: number;
    slot?: number;
    speed?: string;
    left?: number;
    nozzle?: number;
    bed?: number;
    ams?: number;
    /** What the unit feeding says it's doing (else changing filament, or filament loaded). */
    amsStatus?: string;
  },
) => {
  const X = x1cIds();
  const total = o.total ?? 432;
  const layer = o.layer ?? 0;
  const running = o.status === 'running' || o.status === 'prepare';
  const job = running || o.status === 'pause';
  const speed = o.speed ?? 'standard';
  const rate = { silent: 0.5, standard: 1, sport: 1.24, ludicrous: 1.66 }[speed] ?? 1;
  const left = o.left ?? (job ? Math.round(((total - layer) * 11.6) / 60 / rate) : 0);
  h.set(X.status, o.status);
  h.set(X.stage, o.stage ?? (o.status === 'running' ? 'printing' : o.status === 'pause' ? 'paused_user' : 'idle'));
  h.set(X.layers, String(total));
  h.set(X.layer, String(layer));
  h.set(X.progress, String(o.status === 'finish' ? 100 : Math.floor((layer / total) * 100)));
  h.set(X.remaining, String(left));
  h.set(X.end, new Date(Date.now() + left * 60000).toISOString());
  h.set(X.nozzle, String(o.nozzle ?? (job ? 220 : 28)));
  h.set(X.heatbreak, (o.nozzle ?? (job ? 220 : 28)) > 50 ? '100' : '0');
  h.set(X.nozzleT, job ? '220' : '0');
  h.set(X.bed, String(o.bed ?? (job ? 55 : 26)));
  h.set(X.bedT, job ? '55' : '0');
  h.set(X.nozzleSet, job ? '220' : '0');
  h.set(X.bedSet, job ? '55' : '0');
  h.set(X.chamber, job ? '34' : '25');
  h.set(X.speed, speed);
  h.set(X.speedSel, running ? speed : 'unavailable');
  h.set(X.task, o.status === 'idle' ? '' : 'Twisted hex vase');
  // the plate's objects, none skipped, the model fetched, and when it began (prepared for 5 min)
  const had = job || o.status === 'finish' || o.status === 'failed';
  h.set(X.printType, had ? 'local' : 'idle');
  h.set(X.objects, String(had ? Object.keys(DEMO_OBJECTS).length : 0), { objects: had ? { ...DEMO_OBJECTS } : {} });
  h.set(X.skipped, '0', { objects: [] });
  h.set(X.download, '100');
  if (had) h.set(X.start, new Date(Date.now() - ((layer * 11.6) / rate + 300) * 1000).toISOString());
  h.set(X.pause, running ? 'unknown' : 'unavailable');
  h.set(X.resume, o.status === 'pause' ? 'unknown' : 'unavailable');
  h.set(X.stop, job ? 'unknown' : 'unavailable');
  const printing = o.status === 'running' && layer > 0;
  h.set(X.coolingFan, printing ? 'on' : 'off', { percentage: printing ? 100 : 0 });
  h.set(X.auxFan, printing ? 'on' : 'off', { percentage: printing ? 70 : 0 });
  // the slot feeding it, counted across the units (AMS 2's first slot is 4)
  const slot = o.slot;
  const units = demoTrays(o.ams ?? 1);
  units.forEach((t, u) => {
    const a = amsIds(u + 1);
    const mine = slot !== undefined && Math.floor(slot / 4) === u;
    t.forEach((_, i) => h.set(a.trays[i], undefined, { active: slot === u * 4 + i }));
    h.set(a.active, mine ? 'on' : 'off');
    h.set(a.status, mine ? (o.amsStatus ?? (o.stage === 'changing_filament' ? 'changing_filament' : 'filament_loaded')) : 'idle');
  });
  const f = slot !== undefined ? units[Math.floor(slot / 4)]?.[slot % 4] : undefined;
  h.set(X.extruder, f ? 'on' : 'off');
  h.set(
    X.activeTray,
    f ? f.name : 'none',
    f && slot !== undefined
      ? { ams_index: Math.floor(slot / 4), tray_index: slot % 4, color: f.color, name: f.name, type: f.type, remain: f.remain }
      : { ams_index: undefined, tray_index: undefined, color: undefined, name: undefined, type: undefined, remain: undefined },
  );
};

/**
 * The X1-Carbon's sensors as Home Assistant shows them in US customary units:
 * lengths in feet (the nozzle in inches), weights in ounces, temperatures in
 * °F (the targets' limits too); and its time left in hours, as the
 * integration's newer entities show it.
 */
const usCustomary = (h: DemoHass) => {
  const f = (c: number) => Math.round((c * 9) / 5 + 32);
  for (const [id, e] of Object.entries(h.states)) {
    const a = e.attributes;
    const v = parseFloat(e.state);
    if (!Number.isFinite(v)) continue;
    const u = a.unit_of_measurement;
    if (u === '°C')
      h.set(id, String(f(v)), {
        unit_of_measurement: '°F',
        ...(typeof a.min === 'number' ? { min: f(a.min) } : {}),
        ...(typeof a.max === 'number' ? { max: f(a.max) } : {}),
      });
    else if (u === 'm') h.set(id, (v * 3.28084).toFixed(2), { unit_of_measurement: 'ft' });
    else if (u === 'mm') h.set(id, (v / 25.4).toFixed(3), { unit_of_measurement: 'in' });
    else if (u === 'g') h.set(id, (v / 28.349523).toFixed(2), { unit_of_measurement: 'oz' });
  }
  const X = x1cIds();
  h.set(X.remaining, (Number(h.states[X.remaining].state) / 60).toFixed(2), { unit_of_measurement: 'h' });
};

/** The Saturn's sensors for a print status, `layer` layers in (of `total`). */
const saturnAt = (h: DemoHass, o: { status: string; layer?: number; total?: number; vat?: number; heating?: boolean; error?: string; reason?: string }) => {
  const S = saturnIds();
  const total = o.total ?? DEMO_LAYERS;
  const layer = o.layer ?? 0;
  const prep = ['file_checking', 'preheating', 'homing', 'dropping', 'leveling', 'loading'].includes(o.status) && layer === 0;
  const running = o.status === 'printing' || o.status === 'lifting' || o.status === 'dropping' || prep;
  const job = running || o.status === 'paused' || o.status === 'pausing';
  const done = o.status === 'complete';
  const idle = o.status === 'idle';
  const leftMin = job ? ((total - layer) * LAYER_S) / 60 : 0;
  h.set(S.status, o.status);
  h.set(S.machine, job ? 'printing' : o.status === 'stopping' ? 'stopping' : 'idle');
  h.set(S.layers, String(idle ? 0 : total));
  h.set(S.layer, String(layer));
  h.set(S.layersLeft, String(idle ? 0 : total - layer));
  h.set(S.progress, (done ? 100 : idle ? 0 : (layer / total) * 100).toFixed(2));
  h.set(S.remaining, leftMin.toFixed(3));
  h.set(S.elapsed, (idle ? 0 : (layer * LAYER_S) / 60).toFixed(3));
  h.set(S.total, (idle ? 0 : (total * LAYER_S) / 60).toFixed(3));
  if (!idle) h.set(S.begin, new Date(Date.now() - layer * LAYER_S * 1000).toISOString());
  h.set(S.end, new Date(Date.now() + leftMin * 60000).toISOString());
  h.set(S.file, idle ? 'unknown' : DEMO_FILE);
  h.set(S.vat, (o.vat ?? (job || done ? 30.1 : 23.6)).toFixed(1));
  h.set(S.vatT, job ? '30' : '0');
  h.set(S.heating, o.heating ? 'on' : 'off');
  h.set(S.uv, (o.status === 'printing' ? 41.8 : 27.4).toFixed(1));
  h.set(S.error, o.error ?? 'none');
  h.set(S.reason, o.reason ?? 'ok');
  h.set(S.pause, running ? 'unknown' : 'unavailable');
  h.set(S.resume, o.status === 'paused' ? 'unknown' : 'unavailable');
  h.set(S.stop, job ? 'unknown' : 'unavailable');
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
    integration: 'National Grid US + Leviton LDATA · or the meter’s own radio (MQTT, from an SDR)',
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
      {
        name: 'Read by radio (SDR)',
        note: 'The meter’s own reading from the ESP32 SDR reader, and nothing else: the LCD needs no reading typed in, and today, yesterday and the chart come from it. The power is an average between readings, marked ≈. The Meter ID tile and the nameplate have the radio’s ID.',
        facts: ['sensor.electric_meter in 0.01 kWh', 'a message a minute', '≈ 1.4 kW'],
        config: { show_stats: true, show_controls: true },
        fixture: () => meterReaderFixture({ meters: [{ kind: 'energy' }], primary: 'energy' }),
        pulse: [60_000, (h, n) => readerAt(h, 'energy', 4_523_100 + Math.floor(2.4 * n), 0.01)],
      },
      {
        name: 'Read by radio, with National Grid',
        note: 'The board’s meter found beside National Grid’s: bills and rate from one, the reading, today and the days from the other. The nameplate keeps National Grid’s number; the tile has the radio’s.',
        facts: ['National Grid + ESP32 SDR reader', 'no LDATA'],
        config: { show_stats: true, show_controls: true },
        fixture: () => energyFixture('electric', { ldata: false }),
        setup: (h) => h.add(meterReaderFixture()),
        pulse: [60_000, (h, n) => readerAt(h, 'energy', 4_523_100 + Math.floor(2.4 * n), 0.01)],
      },
      {
        name: 'Radio in whole kWh',
        note: 'Too coarse to tell the power now: the readout shows today’s use and the step it counts in, and the test LED rests.',
        facts: ['steps of 1 kWh'],
        config: { show_stats: true, show_controls: true },
        fixture: () => meterReaderFixture({ meters: [{ kind: 'energy', protocol: 'IDM', scale: 1 }], primary: 'energy' }),
      },
    ],
  },
  {
    id: 'gas',
    type: 'ac250-gas-meter-card',
    title: 'Sensus R-275 · American Meter AC-250',
    integration: 'National Grid US + Viessmann ViCare · or the meter’s own radio (MQTT, from an SDR)',
    blurb: 'Traced from straight-on photos of an installed National Grid meter: the swivels and union nuts, the pale upper casting flaring to its bolted flange, the lower casting tapering to its foot, the red-and-aluminium nameplate, and Itron’s clear cover with its red seals over the index. The index is at its real proportions: four number wheels reading CCF under a hood, the printed 00, and the ½ and 2 ft³ test dials, which turn counterclockwise. The wheels turn as gas burns, a 9 carrying the next one over, and every minute they replay the day’s gas from this morning’s reading up to now.',
    wide: true,
    fixture: () => energyFixture('gas'),
    fullConfig: { meter_reading: 4521, meter_reading_date: daysAgo(5) },
    states: [
      {
        name: 'Heating · burner 43 %',
        note: 'Test dials spin at the estimated flow; the number wheels replay today’s gas, then show the calibrated reading, the same as the Register tile.',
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
        note: 'No flow, so the test dials rest; the number wheels still replay today’s gas, and the readout shows today’s therms from the boiler.',
        facts: ['burner: off'],
        config: { meter_reading: 4521, meter_reading_date: daysAgo(5) },
        setup: (h) => {
          h.set('binary_sensor.vitodens_100_burner', 'off');
          h.set('sensor.vitodens_100_burner_modulation', '0');
        },
      },
      {
        name: 'Four pointer dials',
        note: 'For a meter with the older index (index: dials): neighbouring hands turn in opposite directions, and the test dials turn clockwise.',
        facts: ['index: dials', 'modulation 43 %'],
        config: { index: 'dials', meter_reading: 4521, meter_reading_date: daysAgo(5) },
        setup: (h) => {
          h.set('binary_sensor.vitodens_100_burner', 'on');
          h.set('sensor.vitodens_100_burner_modulation', '43');
        },
      },
      {
        name: 'American Meter AC-250',
        note: 'The other body (model: ac250), with the number wheels drawn larger than on the real index.',
        facts: ['model: ac250', 'modulation 40 %'],
        config: { model: 'ac250', meter_reading: 4521, meter_reading_date: daysAgo(5) },
        setup: (h) => {
          h.set('binary_sensor.vitodens_100_burner', 'on');
          h.set('sensor.vitodens_100_burner_modulation', '40');
        },
      },
      {
        name: 'AC-250 · dials and ERT radio module',
        note: 'The AC-250 with the older index and the optional housing for an Itron ERT (ert: true).',
        facts: ['model: ac250', 'index: dials', 'ert: true'],
        config: { model: 'ac250', index: 'dials', ert: true, meter_reading: 4521, meter_reading_date: daysAgo(5) },
        setup: (h) => {
          h.set('binary_sensor.vitodens_100_burner', 'on');
          h.set('sensor.vitodens_100_burner_modulation', '40');
        },
      },
      {
        name: 'Boiler without gas sensors · idle',
        note: 'ViCare reports the burner but not the gas it uses: while idle, the readout and tile show the meter’s last full day from National Grid (not a dash), and the number wheels replay that day.',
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
        note: 'A meter National Grid reads only for the bill, and no boiler data: the status gives the next read date, the readout and Average day tile come from the last bill, the number wheels replay an average day, and the chart shows the last 12 bills instead of days.',
        facts: ['Smart Meter: off', 'billed usage only', 'no ViCare'],
        fixture: () => energyFixture('gas', { ami: false, vicare: 'none' }),
        config: { show_stats: true, show_controls: true, meter_reading: 4521, meter_reading_date: daysAgo(5) },
      },
      {
        name: 'Read by radio (SDR)',
        note: 'The meter’s own reading from the ESP32 SDR reader, and nothing else: the wheels show it with no reading typed in (and no hint to), the flow is an average between readings, and today, yesterday and the chart come from it. The Meter ID tile and the nameplate have the radio’s ID.',
        facts: ['sensor.gas_meter in 1 ft³', 'a message a minute', '~60 ft³/h'],
        config: { show_stats: true, show_controls: true },
        fixture: () => meterReaderFixture({ meters: [{ kind: 'gas' }], primary: 'gas' }),
        pulse: [60_000, (h, n) => readerAt(h, 'gas', 452_130 + n, 1)],
      },
      {
        name: 'Read by radio, with National Grid and ViCare',
        note: 'The boiler still says what the gas is for; the flow and the day’s gas are the meter’s.',
        facts: ['burner: on', 'National Grid + ViCare + ESP32 SDR reader'],
        config: { show_stats: true, show_controls: true },
        setup: (h) => {
          h.add(meterReaderFixture());
          h.set('binary_sensor.vitodens_100_burner', 'on');
          h.set('sensor.vitodens_100_burner_modulation', '46');
        },
        pulse: [60_000, (h, n) => readerAt(h, 'gas', 452_130 + n, 1)],
      },
      {
        name: 'Radio in whole CCF',
        note: 'Too coarse to tell the flow: the readout shows today’s gas and the step it counts in.',
        facts: ['steps of 1 CCF'],
        config: { show_stats: true, show_controls: true },
        fixture: () => meterReaderFixture({ meters: [{ kind: 'gas', unit: 'CCF', scale: 1 }], primary: 'gas' }),
      },
    ],
  },
  {
    id: 'neptune',
    type: 'neptune-water-meter-card',
    title: 'Neptune E-Coder on a T-10',
    integration: 'ESP32 SDR Meter Reader · rtlamr2mqtt · also amr2mqtt, rtl_433, YAML (all MQTT, from an SDR)',
    blurb: 'Traced from a straight-on studio photo with the lid off: the speckled black housing with its hinge tab and lit side wall, the antenna housing over the face, the glass’s bevel, the solar panel, ARB and Neptune marks, and the display with its real segments and icons. The display wakes, tests every segment, shows the reading for 20 s, then the rate 4 s and the reading 8 s in turn; a new reading counts up as the radio’s waves pass.',
    wide: true,
    fixture: () => neptuneFixture({ simulate: true }),
    fullConfig: {},
    states: [
      {
        name: 'Water running',
        note: 'The arrow is lit, the digits count up at each message (every 15 s here), and RATE flashes on the rate screen. The ninth digit stays unlit: the radio doesn’t send it.',
        facts: ['reading +0.5 gal every 15 s', 'LeakNow 0'],
        pulse: [15_000, (h, n) => neptuneAt(h, 0.5 * n)],
      },
      {
        name: 'Readings every quarter hour',
        note: 'As most of these meters report: the flow is the average over the 15 minutes between the last two readings, and says so on a wider card.',
        facts: ['last reading 4 min ago'],
        fixture: () => neptuneFixture({ idle: 4, quarterly: true }),
        setup: (h) => h.set(neptuneIds().lastSeen, new Date().toISOString()),
      },
      {
        name: 'Idle',
        note: 'No arrow; the readout shows today’s use and when water last ran.',
        facts: ['last rise 40 min ago'],
        fixture: () => neptuneFixture({ idle: 40 }),
        setup: (h) => h.set(neptuneIds().lastSeen, new Date().toISOString()),
      },
      {
        name: 'Intermittent leak · a drip',
        note: 'The faucet and the arrow flash; the flow is averaged over the time between counts.',
        facts: ['LeakNow 1', 'Leak 3 (8–14 days)', '+0.1 gal a minute'],
        config: { show_stats: true, show_controls: true },
        fixture: () => neptuneFixture({ idle: 12 }),
        setup: (h) => h.set(neptuneIds().reading, undefined, { LeakNow: 1, Leak: 3 }),
        pulse: [60_000, (h, n) => neptuneAt(h, 0.1 * n)],
      },
      {
        name: 'Continuous leak',
        note: 'The faucet stays lit, with an alert in red.',
        facts: ['LeakNow 2', 'Leak 6 (35 days)', '+0.2 gal every 15 s'],
        config: { show_stats: true, show_controls: true },
        setup: (h) => h.set(neptuneIds().reading, undefined, { LeakNow: 2, Leak: 6 }),
        pulse: [15_000, (h, n) => neptuneAt(h, 0.2 * n)],
      },
      {
        name: 'Reverse flow',
        note: 'The arrow points back (−) and the reading falls.',
        facts: ['BackFlow 2', '−0.3 gal every 15 s'],
        config: { show_stats: true, show_controls: true },
        setup: (h) => h.set(neptuneIds().reading, undefined, { BackFlow: 2 }),
        pulse: [15_000, (h, n) => neptuneAt(h, -0.3 * n)],
      },
      {
        name: 'Cubic feet · amr2mqtt',
        note: 'The face says CUBIC FEET with three decimals on the display (the last unlit); tiles in ft³ with gallons under them; the flags are sensors of their own.',
        facts: ['Consumption in ft³', 'No Use, Back Flow, Leak, Leak Now sensors'],
        config: { show_stats: true, show_controls: true },
        fixture: () => neptuneFixture({ via: 'amr2mqtt', register: 'cubic_feet' }),
        pulse: [15_000, (h, n) => h.set(neptuneIds('amr2mqtt').reading, neptuneReading(0.6 * n, 'cubic_feet'))],
      },
      {
        name: 'Cubic meters',
        note: 'Litres and L/min; the face says CUBIC METERS and (LPM).',
        facts: ['Reading in m³'],
        config: { show_stats: true, show_controls: true },
        fixture: () => neptuneFixture({ register: 'cubic_meters', idle: 95 }),
        setup: (h) => h.set(neptuneIds().lastSeen, new Date().toISOString()),
      },
      {
        name: 'rtl_433 · the bare count',
        note: 'One sensor without a unit, in tenths of a gallon: the same reading, no meter checks and no “heard”.',
        facts: ['Consumption Value 842137', 'no unit, no flags'],
        config: { show_stats: true, show_controls: true },
        fixture: () => neptuneFixture({ via: 'rtl_433' }),
        pulse: [15_000, (h, n) => h.set(neptuneIds('rtl_433').reading, neptuneReading(0.5 * n, 'gallons', true))],
      },
      {
        name: 'ESP32 SDR Meter Reader',
        note: 'The board gives each meter a device of its own: the reading, ID, Last seen and the leak flags, by their names there.',
        facts: ['sensor.water_meter in 0.1 gal', 'leak_now 0, leak 1, no_use 1'],
        config: { show_stats: true, show_controls: true },
        fixture: () => meterReaderFixture({ meters: [{ kind: 'water' }], primary: 'water' }),
        pulse: [15_000, (h, n) => readerAt(h, 'water', 842_130 + 5 * n, 0.1)],
      },
      {
        name: 'Large steps',
        note: 'A meter that sends tens of gallons: no flow is worked out from it. The readout shows today’s use and the step, and the display stays on the reading.',
        facts: ['steps of 10 gal'],
        config: { show_stats: true, show_controls: true },
        fixture: () => meterReaderFixture({ meters: [{ kind: 'water', scale: 10 }], primary: 'water' }),
      },
      {
        name: 'Not heard for 9 hours',
        note: 'The last reading stays, with a warning to check the receiver.',
        facts: ['Last Seen 9 h ago'],
        config: { show_stats: true },
        fixture: () => neptuneFixture({ idle: 545 }),
        setup: (h) => h.set(neptuneIds().lastSeen, new Date(Date.now() - 9 * 3_600_000).toISOString()),
      },
      {
        name: 'Not available',
        note: 'The display is dark: nothing is known of the meter.',
        facts: ['reading: unavailable'],
        config: { show_stats: true },
        setup: (h) => {
          h.set(neptuneIds().reading, 'unavailable');
          h.set(neptuneIds().lastSeen, 'unavailable');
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
    id: 'nest',
    type: 'nest-protect-card',
    title: 'Google Nest Protect (2nd gen)',
    integration: 'Nest Protect (iMicknl/ha-nest-protect) · also HomeKit bridges such as the Starling Home Hub',
    blurb:
      'The face seen from below on the ceiling, traced from Google’s straight-on photo: a 134.6 mm square with 34 mm corners, the grille of 1,683 holes in rings of 80 (every other ring half a step round, the holes widening outward and shrinking along the rim, matched hole for hole to the photo), the 54 mm button with its raised wordmark, the light ring’s lens and the two-language warning printed round it, and on wired Protects the green power light at 12 o’clock. The ring pulses red in an emergency, yellow for a Heads-Up or, more slowly, when the Protect needs attention, blue for a test and green as an alarm clears; smoke drifts along the ceiling, and the Protect’s spoken message is shown.',
    fixture: () => nestProtectFixture({ simulate: true }),
    states: [
      { name: 'All clear · wired', note: 'Ring dark, as it is most of the time; the green power light at 12 o’clock is steady on line power.', facts: ['smoke_alarm_state: ok', 'co_alarm_state: ok', 'line_power: on'] },
      {
        name: 'Heads-Up · smoke',
        note: 'Pulsing yellow and a light haze of smoke along the ceiling; the Protect says what it found and that the alarm may sound.',
        facts: ['smoke_alarm_state: warning', 'smoke_status: on'],
        setup: (h) => {
          h.set(nestIds().smokeState, 'warning');
          h.set(nestIds().smoke, 'on');
        },
      },
      {
        name: 'Emergency · smoke',
        note: 'Pulsing red, thick smoke along the ceiling, the horn in temporal-3 (three long beeps) between the spoken warnings.',
        facts: ['smoke_alarm_state: emergency'],
        setup: (h) => {
          h.set(nestIds().smokeState, 'emergency');
          h.set(nestIds().smoke, 'on');
        },
      },
      {
        name: 'Emergency · carbon monoxide',
        note: 'Pulsing red with no smoke to see; the horn in temporal-4 (four short beeps), "Move to fresh air", and the peak it measured.',
        facts: ['co_alarm_state: emergency', 'co_previous_peak: 128 ppm'],
        setup: (h) => {
          h.set(nestIds().coState, 'emergency');
          h.set(nestIds().co, 'on');
          h.set(nestIds().coPeak, '128');
        },
      },
      {
        name: 'Heads-Up · hushed',
        note: 'Silenced from the button: the ring keeps pulsing yellow ("Smoke alarm silenced").',
        facts: ['smoke_alarm_state: warning', 'alarm_hushed: on'],
        setup: (h) => {
          h.set(nestIds().smokeState, 'warning');
          h.set(nestIds().smoke, 'on');
          h.set(nestIds().hushed, 'on');
        },
      },
      {
        name: 'Emergency · hushed',
        note: 'Hushed from the button: the horn stops, the ring keeps pulsing red ("Smoke alarm silenced").',
        facts: ['smoke_alarm_state: emergency', 'alarm_hushed: on'],
        setup: (h) => {
          h.set(nestIds().smokeState, 'emergency');
          h.set(nestIds().smoke, 'on');
          h.set(nestIds().hushed, 'on');
        },
      },
      {
        name: 'Alarm over',
        note: 'When an alarm ends the ring pulses green for a while ("The smoke alarm is over in the hallway"). This tile sounds and clears the alarm every 12 s.',
        facts: ['emergency ↔ ok every 12 s'],
        pulse: [
          12000,
          (h, n) => {
            const on = n % 2 === 1;
            h.set(nestIds().smokeState, on ? 'emergency' : 'ok');
            h.set(nestIds().smoke, on ? 'on' : 'off');
          },
        ],
      },
      {
        name: 'Manual test (Safety Checkup)',
        note: 'Button pressed twice: the ring pulses blue and the horn sounds.',
        facts: ['smoke_alarm_state: testing', 'co_alarm_state: testing'],
        setup: (h) => {
          h.set(nestIds().smokeState, 'testing');
          h.set(nestIds().coState, 'testing');
          h.set(nestIds().smoke, 'on');
          h.set(nestIds().co, 'on');
        },
      },
      {
        name: 'On backup batteries',
        note: 'Wired Protect with no line power: the power light blinks once a minute and the card says it is on its 3 AA batteries.',
        facts: ['line_power: off'],
        setup: (h) => h.set(nestIds().linePower, 'off'),
      },
      {
        name: 'Battery Protect · batteries low',
        note: 'The battery model has no power light. The ring pulses yellow, slowly, as the Protect asks for new batteries (6 × AA L91).',
        facts: ['hw_version: Battery', 'battery_health: on', 'battery_level: 12 %'],
        fixture: () => nestProtectFixture({ wired: false, room: 'Bedroom' }),
        setup: (h) => {
          h.set(nestIds('Bedroom').batteryHealth, 'on');
          h.set(nestIds('Bedroom').battery, '12');
        },
      },
      {
        name: 'Expired',
        note: 'Ten years after it was made: the ring pulses yellow and the card says to replace it (it chirps twice a minute).',
        facts: ['replace_by: 2025-07-17'],
        setup: (h) => h.set(nestIds().replaceBy, '2025-07-17'),
      },
      {
        name: 'Offline',
        note: 'Not reporting to Nest: the card can’t see it, though the Protect still works on its own. The ring stays dark for the first 48 hours.',
        facts: ['online: off'],
        setup: (h) => h.set(nestIds().online, 'off'),
      },
      {
        name: 'Offline for 2 days',
        note: 'After 48 hours without the internet the Protect’s self-test reports it, and the ring pulses yellow.',
        facts: ['online: off for 49 h'],
        setup: (h) => {
          h.set(nestIds().online, 'off');
          h.backdate(nestIds().online, 49 * 3_600_000);
        },
      },
      {
        name: 'Starling Home Hub (its own integration)',
        note: 'Named “Hallway(Front Hallway)”: the Protect speaks Nest’s room, the hallway, and the card shows your label. Smoke is on or off, so an alarm shows as an emergency.',
        facts: ['starling_home_hub', 'smoke_detected: on'],
        fixture: () => nestStarlingFixture(),
        setup: (h) => h.set(starlingIds().smoke, 'on'),
      },
      {
        name: 'Starling · CO, silenced',
        note: 'The CO tile and alert give the level now (85 ppm), not a peak; the silenced alarm shows as hushed.',
        facts: ['co_concentration: 85 ppm', 'alarm_silenced: on'],
        fixture: () => nestStarlingFixture(),
        setup: (h) => {
          const s = starlingIds();
          h.set(s.co, 'on');
          h.set(s.coLevel, '85');
          h.set(s.silenced, 'on');
        },
      },
      {
        name: 'HomeKit bridge (Starling)',
        note: 'Only smoke, CO and battery come through, so an alarm shows as an emergency; no Heads-Up, settings or power light.',
        facts: ['homekit_controller', 'smoke: on'],
        fixture: nestHomeKitFixture,
        setup: (h) => h.set('binary_sensor.bedroom_nest_protect_smoke', 'on'),
      },
      {
        name: 'Still image · emergency',
        note: 'animations: false (or reduced motion): the ring shown lit, the smoke still.',
        facts: ['animations: false', 'smoke_alarm_state: emergency'],
        config: { animations: false },
        setup: (h) => {
          h.set(nestIds().smokeState, 'emergency');
          h.set(nestIds().smoke, 'on');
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
  {
    id: 'tesla',
    type: 'tesla-wall-connector-card',
    title: 'Tesla Universal Wall Connector',
    integration: 'Tesla Wall Connector (core, local API)',
    blurb:
      'A 3D model drawn with WebGL from Tesla’s datasheet (13.6 × 6.1 × 5.9 in) and installation manual, checked against the manual’s renders: it covers 98.9 % of the straight-on render’s pixels, and through a camera fitted to the cover render’s wordmark and light-bar slot (0.6 px), the unit and handle cover 95 %. The glossy white faceplate (bowed out to 150 mm, rolling back at its edges, the soft crease down to the light bar, TESLA across the top), the near-black body with its scooped top and the egg-shaped dock in its right side, the handle with its J1772 adapter in the dock, one smooth curve, its cable hanging; seen straight on, as in Tesla’s product photos. Plugged in, the handle is out and the adapter stays in the dock showing its socket. The light bar follows Tesla’s light codes: top green in standby, every green streaming while charging, blue while connected, red on a fault, all seven at start-up. A garage wall by day, a lamp at night.',
    fixture: () => wallConnectorFixture(),
    states: [
      { name: 'Ready · not plugged in', note: 'The handle in its dock, the cable hanging below.', facts: ['status: not_connected', 'vehicle_connected: off'] },
      {
        name: 'Plugged in',
        note: 'The handle is out of the dock and the cable runs down to the car.',
        facts: ['status: connected', 'vehicle_connected: on'],
        setup: (h) => wcAt(h, 'connected', 0, '0.00'),
      },
      {
        name: 'Charging · 48 A',
        note: 'Full power on a 60 A circuit: 48 A at 240 V, 11.5 kW.',
        facts: ['status: charging', 'contactor_closed: on', 'vehicle_current: 47.6 A'],
        setup: (h) => wcAt(h, 'charging', 47.6, '12.41'),
      },
      {
        name: 'Charging · reduced',
        note: 'The Wall Connector is limiting the current.',
        facts: ['status: charging_reduced', 'vehicle_current: 24 A'],
        setup: (h) => wcAt(h, 'charging_reduced', 24, '31.07'),
      },
      {
        name: 'Waiting for the car',
        note: 'Plugged in but the car isn’t asking for power, for example while it waits for its scheduled start.',
        facts: ['status: waiting_car', 'contactor_closed: off'],
        setup: (h) => wcAt(h, 'waiting_car', 0, '0.00'),
      },
      {
        name: 'Charging finished',
        note: 'The car is full; the session’s energy stays until the next plug-in.',
        facts: ['status: charging_finished', 'session_energy: 38.2 kWh'],
        setup: (h) => wcAt(h, 'charging_finished', 0, '38.20'),
      },
      {
        name: 'A session',
        note: 'Plugged in, charging, finished and unplugged every few seconds, to watch the handle and the light bar change.',
        facts: ['status cycles every 4 s'],
        pulse: [
          4000,
          (h, n) => {
            const k = n % 4;
            if (k === 0) wcAt(h, 'not_connected');
            if (k === 1) wcAt(h, 'connected', 0, '0.00');
            if (k === 2) wcAt(h, 'charging', 47.6, '6.12');
            if (k === 3) wcAt(h, 'charging_finished', 0, '24.80');
          },
        ],
      },
      {
        name: 'Fault',
        note: 'The Wall Connector reports an error and stops charging.',
        facts: ['status: error'],
        setup: (h) => wcAt(h, 'error', 0),
      },
      { name: 'Starting up', note: 'Just after power-on.', facts: ['status: booting'], setup: (h) => wcAt(h, 'booting') },
      {
        name: 'Offline',
        note: 'Home Assistant can’t reach it over Wi-Fi: the readings are unavailable.',
        facts: ['all entities: unavailable'],
        setup: (h) => {
          for (const id of Object.values(wcIds())) h.set(id, 'unavailable');
        },
      },
      {
        name: 'Faceplate · Midnight Silver Metallic',
        note: 'One of Tesla’s colour-matched glass faceplates: the paint under the glass, its metallic flake catching the light, the wordmark in polished silver.',
        facts: ['faceplate: midnight_silver'],
        config: { faceplate: 'midnight_silver' },
      },
      {
        name: 'Faceplate · Deep Blue Metallic',
        note: 'Charging, the greens streaming through the slot.',
        facts: ['faceplate: deep_blue', 'status: charging'],
        config: { faceplate: 'deep_blue' },
        setup: (h) => wcAt(h, 'charging', 47.6, '12.41'),
      },
      {
        name: 'Faceplate · Red Multi-Coat',
        note: 'Tesla’s name works too: faceplate: Red Multi-Coat.',
        facts: ['faceplate: Red Multi-Coat'],
        config: { faceplate: 'Red Multi-Coat' },
      },
      {
        name: 'Faceplate · Solid Black',
        note: 'Waiting for the car: the blue LED through the slot.',
        facts: ['faceplate: black', 'status: waiting_car'],
        config: { faceplate: 'black' },
        setup: (h) => wcAt(h, 'waiting_car', 0, '0.00'),
      },
      {
        name: 'Still image · charging',
        note: 'animations: false (or reduced motion): the light bar shown lit, nothing moves.',
        facts: ['animations: false', 'status: charging'],
        config: { animations: false },
        setup: (h) => wcAt(h, 'charging', 47.6, '12.41'),
      },
    ],
  },
  {
    id: 'vitalwalk',
    type: 'vitalwalk-apollo-11-card',
    title: 'VitalWalk Apollo 11 Vibe',
    integration: 'FTMS (michaelw/hassio-ftms, Bluetooth)',
    blurb:
      'A 3D model drawn with WebGL from VitalWalk’s listing (41.6 × 20.2 × 7.1 in, a 16 × 39.5 in belt) and product renders, seen from above its right side: the belt between two satin-anodised foot rails over the open sides, the square rear blocks with their orange badges and floor stabilisers, the front caps (the right one with the console), the orange speaker bar with the magnetic wrench clipped into it, and the lift bar under the front. The belt runs at the treadmill’s reported speed, its arrows, seam, scuffs and grain going by; the deck tilts to the reported incline about its rear feet while the lift bar swings down to hold it. The console scans speed, time, distance, calories and steps, blinking while paused. Controls go through the integration: Start, Pause and Stop, target speed and incline (FTMS Control Point), Reset, and the Connection switch.',
    fixture: () => vitalwalkFixture(),
    states: [
      {
        name: 'Walking · 2.0 mph',
        note: 'The belt runs at the reported speed; the console scans its readings.',
        facts: ['speed: 2.0 mph', 'time_elapsed: 1421 s', 'distance_total: 4170 ft'],
        setup: (h) => vwAt(h, { mph: 2.0, s: 1421, mi: 0.79, kcal: 79, steps: 2232 }),
      },
      {
        name: 'Walking uphill · 12 %',
        note: 'The deck tilted about its rear feet, the lift bar swung down under the front.',
        facts: ['speed: 3.0 mph', 'inclination: 12 %'],
        setup: (h) => vwAt(h, { mph: 3.0, incline: 12, s: 2105, mi: 1.32, kcal: 168, steps: 3610 }),
      },
      {
        name: 'Paused',
        note: 'The belt still; the walk’s time stays and blinks on the console.',
        facts: ['speed: 0', 'time_elapsed: 1648 s'],
        setup: (h) => vwAt(h, { mph: 0, target: 2.5, s: 1648, mi: 0.93, kcal: 92, steps: 2590 }),
      },
      {
        name: 'Ready',
        note: 'Stopped, counters at zero: the console shows the speed it will start at.',
        facts: ['speed: 0', 'time_elapsed: 0'],
        setup: (h) => vwAt(h, { mph: 0, target: 1.0 }),
      },
      {
        name: 'Incline 15 % · ready',
        note: 'The top of its range: the lift bar’s wheels right under the front.',
        facts: ['inclination: 15 %', 'speed: 0'],
        setup: (h) => vwAt(h, { mph: 0, incline: 15 }),
      },
      {
        name: 'A walk',
        note: 'Speed and incline change every few seconds, to watch the belt and the deck follow.',
        facts: ['speed and inclination cycle every 5 s'],
        pulse: [
          5000,
          (h, n) => {
            const k = n % 4;
            const steps: Array<[number, number]> = [
              [1.5, 0],
              [2.5, 5],
              [3.8, 10],
              [2.0, 15],
            ];
            const [mph, incline] = steps[k];
            vwAt(h, { mph, incline, s: 600 + n * 5, mi: 0.3 + n * 0.003, kcal: 40 + n, steps: 900 + n * 9 });
          },
        ],
      },
      {
        name: 'Metric',
        note: 'units: metric: km/h, km, min/km, whatever Home Assistant’s unit system.',
        facts: ['units: metric', 'speed: 2.5 mph (4.0 km/h)'],
        config: { units: 'metric' },
        setup: (h) => vwAt(h, { mph: 2.5, incline: 4, s: 1830, mi: 1.12, kcal: 121, steps: 3050 }),
      },
      {
        name: 'Chosen readouts',
        note: 'readouts: pick the tiles and their order from every FTMS treadmill field.',
        facts: ['readouts: time, distance, elevation', 'met, speed_avg, energy'],
        config: { readouts: ['time', 'distance', 'elevation', 'met', 'speed_avg', 'energy'] },
        setup: (h) => vwAt(h, { mph: 3.0, incline: 8, s: 2410, mi: 1.66, kcal: 214, steps: 4380 }),
      },
      {
        name: 'Connection off',
        note: 'Home Assistant has let go of the treadmill so an app can connect: its readings unavailable, the switch off.',
        facts: ['switch.connection: off', 'sensors: unavailable'],
        setup: (h) => {
          const V = vwIds();
          for (const id of Object.values(V)) if (id !== V.connection) h.set(id, 'unavailable');
          h.set(V.connection, 'off');
        },
      },
      {
        name: 'Out of reach',
        note: 'Switched off, asleep or out of Bluetooth range: everything unavailable but the switch.',
        facts: ['sensors: unavailable', 'switch.connection: on'],
        setup: (h) => {
          const V = vwIds();
          for (const id of Object.values(V)) if (id !== V.connection) h.set(id, 'unavailable');
        },
      },
      {
        name: 'Still image · walking',
        note: 'animations: false (or reduced motion): the belt doesn’t move.',
        facts: ['animations: false', 'speed: 2.0 mph'],
        config: { animations: false },
        setup: (h) => vwAt(h, { mph: 2.0, incline: 5, s: 1421, mi: 0.79, kcal: 79, steps: 2232 }),
      },
    ],
  },
  {
    id: 'bambu',
    type: 'bambu-x1-carbon-card',
    title: 'Bambu Lab X1-Carbon',
    integration: 'Bambu Lab (greghesp/ha-bambulab)',
    blurb:
      'A 3D model drawn with WebGL, straight on, from Bambu Lab’s product pictures and the X1-Carbon’s published dimensions (389 × 389 × 457 mm, a 256 mm cube to print in): the frame with its tilted touchscreen, the tinted glass door on its hinges, the black chamber with its three lead screws, carbon rods and belts, the toolhead with its fan and ducts, and the textured PEI plate on its heated bed. On top sits the AMS, its smoked lid showing four spools in their own colours, filled to what each tray reports, and the external spool hangs edge-on on a holder at its left side. The bed drops as the print grows in the colour that feeds it: Home Assistant can’t tell what’s printing, so it’s a toy built up as far as the job’s percentage (a rocket, a cat, a castle tower or a robot, the one the job’s name picks; print_shape sets one, or the twisted vase); the toolhead traces walls and infill, probes the plate while levelling and wipes over the chute while changing filament; the door swings open with the door sensor; the light follows the chamber light. The touchscreen shows the job as the printer does. Controls go through the integration: Pause, Resume and Stop (asks twice), skipping objects (on the plate’s pick image too), the nozzle’s and the bed’s targets, the speed profile, the chamber light, the fans, the camera, loading and unloading filament, and each tray’s details; Details lists the job’s and the printer’s other facts. Actions moves the toolhead and the bed, extrudes and retracts, re-reads RFID tags, dries an AMS 2 Pro, syncs the filament inventory, sends G-code and clears the file cache; Diagnostics lists the serial numbers, the network and the connection.',
    fixture: () => x1cFixture({ simulate: true }),
    states: [
      {
        name: 'Printing · layer 187 of 432',
        note: 'The job, “Twisted hex vase”, picks the cat: 43 % of it built (43 of its 100 mm) in Bambu Green, the bed that far below the nozzle; the toolhead traces the walls and infill across the cat’s width. The touchscreen shows 43 % and, with no cover image, the cat.',
        facts: ['print_status: running', 'current_layer: 187 / 432', 'active tray: AMS 1 slot 2'],
        setup: (h) => x1cAt(h, { status: 'running', layer: 187, slot: 1 }),
      },
      {
        name: 'Ludicrous speed · nearly done',
        note: 'The toolhead runs 166 % of its standard speed; the cat stands 92 of its 100 mm, the tips of its ears still to come, the bed low.',
        facts: ['speed_profile: ludicrous', 'current_layer: 401 / 432'],
        setup: (h) => x1cAt(h, { status: 'running', layer: 401, slot: 2, speed: 'ludicrous' }),
      },
      {
        name: 'A rocket · 70 %',
        note: 'Its three fins, the porthole and the band under the nose are printed, the nose just begun; the toolhead keeps within the body’s width.',
        facts: ['print_shape: rocket', 'current_layer: 303 / 432'],
        config: { print_shape: 'rocket' },
        setup: (h) => x1cAt(h, { status: 'running', layer: 303, slot: 1 }),
      },
      {
        name: 'A robot · 80 %',
        note: 'Its feet, legs, body and arms, and its head up past the eyes; the ear bolts are done, the antenna comes last. In the blue on slot 3.',
        facts: ['print_shape: robot', 'current_layer: 346 / 432'],
        config: { print_shape: 'robot' },
        setup: (h) => x1cAt(h, { status: 'running', layer: 346, slot: 2 }),
      },
      {
        name: 'A castle tower · finished',
        note: 'The whole tower on the lowered bed: the plinth, the courses of stone, the arched door and arrow slits, the corbels and the battlements.',
        facts: ['print_shape: castle', 'print_status: finish'],
        config: { print_shape: 'castle' },
        setup: (h) => x1cAt(h, { status: 'finish', layer: 432 }),
      },
      {
        name: 'The twisted vase',
        note: 'print_shape: vase, as the card drew it before: six-sided, twisting as it rises, as tall as the layers printed (37 of its 86 mm); the touchscreen shows a vase.',
        facts: ['print_shape: vase', 'current_layer: 187 / 432'],
        config: { print_shape: 'vase' },
        setup: (h) => x1cAt(h, { status: 'running', layer: 187, slot: 1 }),
      },
      {
        name: 'Preparing · auto bed levelling',
        note: 'The plate raised to the nozzle, which steps across it pausing at each point.',
        facts: ['print_status: prepare', 'current_stage: auto_bed_leveling'],
        setup: (h) => x1cAt(h, { status: 'prepare', stage: 'auto_bed_leveling', nozzle: 140, bed: 55 }),
      },
      {
        name: 'Changing filament',
        note: 'The toolhead wipes over the chute at the back left; the AMS slot feeding it blinks.',
        facts: ['print_status: running', 'current_stage: changing_filament', 'current_layer: 0'],
        setup: (h) => x1cAt(h, { status: 'running', stage: 'changing_filament', slot: 3 }),
      },
      {
        name: 'Paused · filament ran out',
        note: 'The toolhead parked over the chute, the screen’s bar amber, an alert asking for filament.',
        facts: ['print_status: pause', 'current_stage: paused_filament_runout'],
        setup: (h) => {
          x1cAt(h, { status: 'pause', stage: 'paused_filament_runout', layer: 260, slot: 0 });
          h.set(x1cIds().trays[0], undefined, { remain: 0 });
        },
      },
      {
        name: 'Finished',
        note: 'The whole cat on the plate, ears and all, the bed lowered to take it off; 100 % on the screen.',
        facts: ['print_status: finish', 'current_layer: 432 / 432'],
        setup: (h) => x1cAt(h, { status: 'finish', layer: 432 }),
      },
      {
        name: 'Failed · HMS error',
        note: 'Half a cat left on the plate (49 %); the error from the printer’s health system in an alert.',
        facts: ['print_status: failed', 'hms_errors: on', 'print_error: on'],
        setup: (h) => {
          const X = x1cIds();
          x1cAt(h, { status: 'failed', layer: 212 });
          h.set(X.hms, 'on', { Count: 1, '1-Error': 'The nozzle temperature is abnormal; the heater may be open circuit.', '1-Wiki': 'https://wiki.bambulab.com/', '1-Severity': 'fatal' });
          h.set(X.error, 'on', { error: 'Print stopped: nozzle heater fault' });
        },
      },
      {
        name: 'Idle',
        note: 'The bed down out of the way, the toolhead home at the back, the screen ready.',
        facts: ['print_status: idle'],
        setup: (h) => x1cAt(h, { status: 'idle' }),
      },
      {
        name: 'Door open',
        note: 'The glass door swung out on its left hinges while printing (the door sensor); an info note.',
        facts: ['binary_sensor.door: on', 'print_status: running'],
        setup: (h) => {
          x1cAt(h, { status: 'running', layer: 120, slot: 1 });
          h.set(x1cIds().door, 'on');
        },
      },
      {
        name: 'Light off',
        note: 'The chamber lit only by the room through the glass.',
        facts: ['light.chamber_light: off', 'print_status: running'],
        setup: (h) => {
          x1cAt(h, { status: 'running', layer: 300, slot: 2 });
          h.set(x1cIds().light, 'off');
        },
      },
      {
        name: 'Damp AMS · spools running low',
        note: 'Humidity index 5 warns to dry the desiccant; spools drawn as full as each tray reports.',
        facts: ['humidity_index: 5', 'remain: 12 / 64 / 3 / 96 %'],
        setup: (h) => {
          const X = x1cIds();
          x1cAt(h, { status: 'idle' });
          h.set(X.humidityIndex, '5');
          h.set(X.humidity, '61');
          [12, 64, 3, 96].forEach((r, i) => h.set(X.trays[i], undefined, { remain: r }));
        },
      },
      {
        name: 'Two AMS units',
        note: 'Two can’t both sit on the printer: it stands alone, and the two units stand in a row under it, each drawn with its spools and humidity; the slot feeding (AMS 2, slot 2) is lit and the cat prints in its gold.',
        facts: ['AMS 1 + AMS 2', 'ams_layout: auto', 'active tray: AMS 2 slot 2'],
        fixture: () => x1cFixture({ simulate: true, ams: 2 }),
        setup: (h) => x1cAt(h, { status: 'running', layer: 187, slot: 5, ams: 2 }),
      },
      {
        name: 'Two AMS · AMS 1 on top',
        note: 'ams_layout: top keeps AMS 1 on the printer (the slot feeding lit there); AMS 2 stands on its own under it.',
        facts: ['ams_layout: top', 'active tray: AMS 1 slot 2'],
        config: { ams_layout: 'top' },
        fixture: () => x1cFixture({ simulate: true, ams: 2 }),
        setup: (h) => x1cAt(h, { status: 'running', layer: 187, slot: 1, ams: 2 }),
      },
      {
        name: 'Four AMS units',
        note: 'The most the AMS hub takes: four units, two by two; empty slots drawn without a spool.',
        facts: ['AMS 1–4', 'active tray: AMS 3 slot 1'],
        fixture: () => x1cFixture({ simulate: true, ams: 4 }),
        setup: (h) => x1cAt(h, { status: 'running', layer: 187, slot: 8, ams: 4 }),
      },
      {
        name: 'Two AMS · changing filament',
        note: 'The print moves on to AMS 2’s slot 3: under its picture the unit says what it’s doing, in the integration’s words, while the slot blinks.',
        facts: ['current_stage: changing_filament', 'AMS 2: pushing_new_filament'],
        fixture: () => x1cFixture({ simulate: true, ams: 2 }),
        setup: (h) => x1cAt(h, { status: 'running', stage: 'changing_filament', layer: 140, slot: 6, ams: 2, amsStatus: 'pushing_new_filament' }),
      },
      {
        name: 'US customary units · two AMS',
        note: 'Home Assistant shows the filament in feet and ounces, the time left in hours and the temperatures in °F: the card reads each sensor’s own unit. The targets’ sliders run in °F, up to the X1-Carbon’s 300 °C and 110 °C; the nozzle stays 0.4 mm.',
        facts: ['print_length: ft', 'print_weight: oz', 'remaining_time: h', 'temperatures: °F'],
        config: { show_stats: true, show_controls: true },
        fixture: () => x1cFixture({ simulate: true, ams: 2 }),
        setup: (h) => {
          x1cAt(h, { status: 'running', layer: 87, slot: 5, ams: 2 });
          usCustomary(h);
        },
      },
      {
        name: 'Skipping objects',
        note: 'Four objects on the plate, one skipped already (struck through, and faint in the picture). Skip objects shows the plate as the slicer’s pick image draws it, each object its own colour id, and lists them; tap one in either. With the second vase picked (red), Skip 1 asks again before it sends the integration’s skip_objects. The last object left can’t be skipped: that’s Stop.',
        facts: ['printable_objects: 4', 'skipped_objects: 1', 'image.pick_image', 'bambu_lab.skip_objects'],
        config: { show_controls: true },
        setup: (h) => {
          const X = x1cIds();
          x1cAt(h, { status: 'running', layer: 187, slot: 1 });
          const objects = { '409': 'Twisted hex vase', '512': 'Twisted hex vase', '615': 'Cable clip', '718': 'Cable clip' };
          h.set(X.objects, '4', { objects });
          h.set(X.skipped, '1', { objects: [718] });
          h.set(X.pick, new Date().toISOString(), { entity_picture: demoPickImage(objects) });
        },
        ui: async (card) => {
          await tap(card, 'button.chip', 'Skip objects');
          await tap(card, 'button.object', 'Twisted hex vase 2');
        },
      },
      {
        name: 'Preparing · fetching the model',
        note: 'As a print starts the integration downloads its model file from the printer, for the picture and the plate’s objects: Details shows how far it has got, and the overlay keeps the printer’s own stage.',
        facts: ['print_status: prepare', 'model_download: 45 %'],
        config: { show_controls: true },
        setup: (h) => {
          x1cAt(h, { status: 'prepare', stage: 'heatbed_preheating', nozzle: 150, bed: 41 });
          h.set(x1cIds().download, '45');
        },
      },
      {
        name: 'Idle · filament loaded',
        note: 'Not printing, with AMS 1’s slot 2 in the extruder: Load picks a spool to load, and Unload (asks twice) pulls this one back into its AMS, through the integration’s actions. Neither shows while printing.',
        facts: ['print_status: idle', 'extruder_filament: on', 'AMS 1: filament_loaded'],
        config: { show_controls: true },
        setup: (h) => x1cAt(h, { status: 'idle', slot: 1 }),
      },
      {
        name: 'Loading a spool',
        note: 'Load turns the trays into buttons: tap the spool to load. The one already in the extruder and the empty slots can’t be picked; Cancel backs out.',
        facts: ['bambu_lab.load_filament'],
        config: { show_controls: true },
        setup: (h) => x1cAt(h, { status: 'idle', slot: 1 }),
        ui: (card) => tap(card, 'button.chip', 'Load'),
      },
      {
        name: 'Actions · idle, nozzle cold',
        note: 'Actions opens the integration’s actions the controls above don’t cover: Move (the toolhead’s pad, the bed up and down, Home; 1 or 10 mm a tap), the extruder, each AMS’s RFID tags, the filament inventory’s sync, a line of G-code (asks twice) and the file cache (asks twice). Extrude and Retract wait for a nozzle at 170 °C.',
        facts: ['print_status: idle', 'nozzle: 28 °C', 'move_axis', 'extrude_retract', 'read_rfid', 'send_command', 'clear_file_cache'],
        config: { show_controls: true },
        setup: (h) => x1cAt(h, { status: 'idle', slot: 1 }),
        ui: (card) => tap(card, 'button.chip', 'Actions'),
      },
      {
        name: 'Actions · nozzle hot',
        note: 'With the nozzle at 220 °C, Extrude and Retract push or pull 10 mm; the integration answers whether it did, and why not.',
        facts: ['nozzle: 220 °C', 'bambu_lab.extrude_retract'],
        config: { show_controls: true },
        setup: (h) => {
          const X = x1cIds();
          x1cAt(h, { status: 'idle', slot: 1, nozzle: 220 });
          h.set(X.nozzleT, '220');
          h.set(X.nozzleSet, '220');
        },
        ui: (card) => tap(card, 'button.chip', 'Actions'),
      },
      {
        name: 'Two AMS 2 Pro · one drying',
        note: 'An AMS 2 Pro dries its filament: AMS 2 Pro 1 has 3 h 15 min left, as its head and its caption say too (Stop drying); AMS 2 Pro 2 offers its temperature (45–65 °C), the hours and turning the spools, then Start drying.',
        facts: ['AMS 2 Pro × 2', 'drying: on / off', 'remaining_drying_time: 3.25 h', 'start_filament_drying'],
        config: { show_controls: true },
        fixture: () => x1cFixture({ simulate: true, ams: 2, amsModels: ['AMS 2 Pro', 'AMS 2 Pro'] }),
        setup: (h) => {
          x1cAt(h, { status: 'idle', ams: 2 });
          h.set(amsIds(1).drying, 'on');
          h.set(amsIds(1).dryLeft, '3.250');
          h.set(amsIds(1).temp, '55');
        },
        ui: (card) => tap(card, 'button.chip', 'Actions'),
      },
      {
        name: 'Controls refused · MQTT encryption',
        note: 'MQTT encryption on and developer LAN mode off: the integration sets up no controls but the light, and refuses every action the printer would carry out. An alert says so, as the integration’s repair does; Actions keeps the file cache and the filament sync, which still work.',
        facts: ['mqtt_encryption: on', 'developer_lan_mode: off', 'no number, fan, select or button controls'],
        config: { show_controls: true },
        fixture: () => x1cFixture({ simulate: true, signed: true }),
        setup: (h) => x1cAt(h, { status: 'idle', slot: 1 }),
        ui: (card) => tap(card, 'button.chip', 'Actions'),
      },
      {
        name: 'Hybrid connection · as on a P1',
        note: 'A P1’s firmware blocks control while Bambu Cloud has the printer and the integration connects locally: the integration sets up no temperature targets, and the printer ignores its G-code. An alert says so, as the integration’s repair does; Move, the extruder and G-code are off, and loading, the AMS and the rest still work.',
        facts: ['hybrid_mode_blocks_control: on', 'no nozzle or bed target'],
        config: { show_controls: true },
        fixture: () => x1cFixture({ simulate: true, hybrid: true }),
        setup: (h) => x1cAt(h, { status: 'idle', slot: 1 }),
        ui: (card) => tap(card, 'button.chip', 'Actions'),
      },
      {
        name: 'Integration 2.4 · Actions',
        note: 'The integration’s 2.4 releases have no clear_file_cache, so Actions has no File cache; their filament inventory is a sensor on the printer, not a device of its own, and Sync now finds it there. Each action shows only where the installed integration has it.',
        facts: ['bambu_lab: 15 actions, no clear_file_cache', 'sensor.filament_inventory on the printer'],
        config: { show_controls: true },
        fixture: () => x1cFixture({ simulate: true, release: '2.4' }),
        setup: (h) => x1cAt(h, { status: 'idle', slot: 1 }),
        ui: (card) => tap(card, 'button.chip', 'Actions'),
      },
      {
        name: 'Diagnostics',
        note: 'Diagnostics: the printer’s and each AMS’s serial numbers, its address, the Wi-Fi signal graded, developer LAN mode, MQTT encryption and connection, the SD card, and the last model file the integration downloaded. Force refresh asks the printer to report everything again.',
        facts: ['serial', 'ip_address', 'wifi_signal: -54 dBm', 'developer_lan_mode', 'mqtt_encryption', 'mqtt_mode', 'sdcard_status', 'gcode_file_downloaded', 'button.refresh'],
        config: { show_controls: true },
        fixture: () => x1cFixture({ simulate: true, ams: 2 }),
        setup: (h) => x1cAt(h, { status: 'running', layer: 187, slot: 5, ams: 2 }),
        ui: (card) => tap(card, 'button.chip', 'Diagnostics'),
      },
      {
        name: 'Named in Bambu Studio',
        note: 'Set up through Bambu Cloud, the integration reports the name the printer has in Bambu Studio: the card goes by it, rather than X1C_<serial>, until the printer is renamed in Home Assistant.',
        facts: ['printer_name: Workshop X1C'],
        fixture: () => x1cFixture({ simulate: true, printerName: 'Workshop X1C' }),
        setup: (h) => x1cAt(h, { status: 'running', layer: 187, slot: 1 }),
      },
      {
        name: 'Printing from the external spool',
        note: 'The spool on the holder at the left side feeds the printer: no AMS slot lit, and the vase prints in its orange.',
        facts: ['active tray: external spool', 'external_spool: active'],
        setup: (h) => {
          const X = x1cIds();
          x1cAt(h, { status: 'running', layer: 150 });
          h.set(X.ext, undefined, { active: true });
          h.set(X.extActive, 'on');
          h.set(X.extruder, 'on');
          h.set(X.activeTray, DEMO_EXT.name, { ams_index: 255, tray_index: 0, color: DEMO_EXT.color, name: DEMO_EXT.name, type: DEMO_EXT.type, remain: DEMO_EXT.remain });
        },
      },
      {
        name: 'Without the AMS',
        note: 'ams_layout: none draws the printer alone; its trays still list under the controls.',
        facts: ['ams_layout: none'],
        config: { ams_layout: 'none' },
        setup: (h) => x1cAt(h, { status: 'running', layer: 187, slot: 1 }),
      },
      {
        name: 'Offline',
        note: 'Out of reach: the screen dark, the toolhead and bed where they were.',
        facts: ['print_status: offline', 'online: off'],
        setup: (h) => {
          const X = x1cIds();
          x1cAt(h, { status: 'offline' });
          h.set(X.online, 'off');
          h.set(X.stage, 'offline');
        },
      },
      {
        name: 'Still image · printing',
        note: 'animations: false (or reduced motion): the toolhead stays put over the print.',
        facts: ['animations: false', 'current_layer: 187 / 432'],
        config: { animations: false },
        setup: (h) => x1cAt(h, { status: 'running', layer: 187, slot: 1 }),
      },
    ],
  },
  {
    id: 'elegoo',
    type: 'elegoo-saturn-4-ultra-card',
    title: 'ELEGOO Saturn 4 Ultra 16K',
    integration: 'Elegoo (danielcherubini/elegoo-homeassistant)',
    blurb:
      'A 3D model drawn with WebGL, straight on, from ELEGOO’s product pictures and the Saturn 4 Ultra 16K’s published size (327 × 329 × 548 mm, 211.68 × 118.37 × 220 mm to print in): the gray base with its black spine, the chevron of facets underneath, the ELEGOO frame on its turned-back left part and the touchscreen on its right, and the smoked cover with its V-shaped visor and white printing, through which the Z axis, the platform on its four posts, the vat with its knurled knobs and the AI camera show. The platform rises a layer at a time with the print hanging under it in the resin’s colour; each layer is lit violet from below, then lifted off the film and dropped back. Pausing, stopping and finishing raise it out of the vat. The touchscreen shows the home tiles or the job as the printer does. Controls go through the integration: Pause, Resume and Stop (asks twice); Camera plays the printer’s camera under it; a chart draws the vat’s and the UV light’s temperatures over the last day; Details lists the job’s times, the layers left, the firmware and the storage; Web interface opens the printer’s own page; Diagnostics lists its serial number, network and connections, and takes a new address (update_ip).',
    fixture: () => saturnFixture({ simulate: true }),
    states: [
      {
        name: 'Printing · layer 1100 of 1800',
        note: 'The vase’s raft and supports out of the vat under the plate, 55 mm up; every layer a violet flash, a lift and a drop. The touchscreen shows 61 %.',
        facts: ['print_status: printing', 'current_layer: 1100 / 1800', 'vat 30 °C'],
        setup: (h) => saturnAt(h, { status: 'printing', layer: 1100 }),
      },
      {
        name: 'Early layers',
        note: 'Only 9 mm printed: the plate low in the vat, the print hidden in the resin behind its front wall.',
        facts: ['current_layer: 180 / 1800'],
        setup: (h) => saturnAt(h, { status: 'printing', layer: 180 }),
      },
      {
        name: 'Nearly done · blue resin',
        note: 'resin_color: the print in a blue resin; the vase mostly out of the vat.',
        facts: ['current_layer: 1720 / 1800', 'resin_color: #2E6FD8'],
        config: { resin_color: '#2E6FD8' },
        setup: (h) => saturnAt(h, { status: 'printing', layer: 1720 }),
      },
      {
        name: 'Preheating the vat',
        note: 'Before the first layer the printer warms the resin to 30 °C, the platform waiting up high; the vat reads 26 °C and heating.',
        facts: ['print_status: preheating', 'vat_heating: on', 'vat_temp: 26 °C'],
        setup: (h) => saturnAt(h, { status: 'preheating', vat: 26.2, heating: true }),
      },
      {
        name: 'Paused',
        note: 'The platform raised to the top, the half-made print hanging over the vat to drip; the screen’s bar amber.',
        facts: ['print_status: paused', 'current_layer: 940 / 1800'],
        setup: (h) => saturnAt(h, { status: 'paused', layer: 940 }),
      },
      {
        name: 'Finished',
        note: 'The whole vase under the plate at the top; Completed on the screen.',
        facts: ['print_status: complete', 'current_layer: 1800 / 1800'],
        setup: (h) => saturnAt(h, { status: 'complete', layer: 1800 }),
      },
      {
        name: 'Stopped',
        note: 'Stopped part way: the platform up with what was printed.',
        facts: ['print_status: stopped', 'current_layer: 610 / 1800'],
        setup: (h) => saturnAt(h, { status: 'stopped', layer: 610 }),
      },
      {
        name: 'Print error · wrong printer',
        note: 'The file was sliced for another printer: an error saying so.',
        facts: ['print_status: stopped', 'print_error: unknown_model'],
        setup: (h) => saturnAt(h, { status: 'stopped', layer: 0, error: 'unknown_model' }),
      },
      {
        name: 'Firmware update · details',
        note: 'An alert names the firmware on offer and the one the printer has. Details lists when the print began, how long it has run and will take in all, the layers left, the firmware, the free storage and the USB drive.',
        facts: ['update: on', 'latest_version: V1.1.8', 'begin_time', 'total_print_time'],
        config: { show_controls: true },
        setup: (h) => {
          saturnAt(h, { status: 'printing', layer: 1100 });
          h.set(saturnIds().firmwareCheck, 'on', { latest_version: 'V1.1.8' });
          h.set(saturnIds().firmware, 'on', { latest_version: 'V1.1.8' });
        },
      },
      {
        name: 'Firmware just installed',
        note: 'The printer has the new firmware, but the integration’s check, run every 12 hours, hasn’t run since: its binary sensor still offers the update and names the old version. The card goes by the update entity, which has the printer’s own version: no alert, and Details lists the new firmware.',
        facts: ['firmware_update_available: on', 'update: off', 'installed_version: V1.1.8'],
        config: { show_controls: true },
        setup: (h) => {
          saturnAt(h, { status: 'printing', layer: 1100 });
          h.set(saturnIds().firmwareCheck, 'on', { current_version: 'V1.1.6', latest_version: '01.01.08' });
          h.set(saturnIds().firmware, 'off', { installed_version: 'V1.1.8', latest_version: '01.01.08' });
        },
      },
      {
        name: 'Diagnostics',
        note: 'Diagnostics: the serial number (the mainboard’s id, from the device), the IP and MAC addresses, the web page, SDCP, the camera’s and the cloud’s connections and the job’s task ID; under them the printer’s address, for when it gets a new one (update_ip). Web interface beside it opens the printer’s page in a new tab.',
        facts: ['device serial_number', 'mainboard_ip', 'mainboard_mac', 'printer_url', 'task_id', 'elegoo_printer.update_ip'],
        config: { show_controls: true },
        setup: (h) => saturnAt(h, { status: 'printing', layer: 1100 }),
        ui: (card) => tap(card, 'button.chip', 'Diagnostics'),
      },
      {
        name: 'Camera on the card',
        note: 'Camera (or live_camera: true) plays the printer’s camera under the printer, through Home Assistant’s camera stream, while the card is on screen; it stops when the card scrolls away or the tab is hidden, so it doesn’t hold one of the printer’s few streams. (The demo’s camera shows a drawing.)',
        facts: ['camera.chamber_camera', 'live_camera: true'],
        config: { live_camera: true },
        setup: (h) => saturnAt(h, { status: 'printing', layer: 1100 }),
      },
      {
        name: 'Idle · release film worn',
        note: 'The platform at rest, the home tiles on the screen; the release film past 90 % of its rated layers, so an alert.',
        facts: ['print_status: idle', 'release_film: 56 210 / 60 000'],
        setup: (h) => {
          saturnAt(h, { status: 'idle' });
          h.set(saturnIds().film, '56210');
        },
      },
      {
        name: 'Offline',
        note: 'Switched off: everything unavailable, the screen dark.',
        facts: ['print_status: unavailable'],
        setup: (h) => {
          for (const id of Object.values(saturnIds())) h.set(id, 'unavailable');
        },
      },
      {
        name: 'Offline · a new address',
        note: 'Out of reach, the alert says where to give a new address. Diagnostics shows the address the integration was set up with, to check against the printer’s screen, and Update sends the new one to update_ip, which reconnects there.',
        facts: ['print_status: unavailable', 'elegoo_printer.update_ip'],
        config: { show_controls: true },
        setup: (h) => {
          for (const id of Object.values(saturnIds())) h.set(id, 'unavailable');
        },
        ui: (card) => tap(card, 'button.chip', 'Diagnostics'),
      },
      {
        name: 'Still image · printing',
        note: 'animations: false (or reduced motion): the platform stays at its layer, no light.',
        facts: ['animations: false', 'current_layer: 1100 / 1800'],
        config: { animations: false },
        setup: (h) => saturnAt(h, { status: 'printing', layer: 1100 }),
      },
    ],
  },
  {
    id: 'lock',
    type: 'door-lock-card',
    title: 'Door locks',
    integration: 'Matter (Level Lock Pro or Lock+) · Schlage (core) · any lock entity (generic deadbolt)',
    blurb:
      'Rendered, not drawn: every part is a signed-distance shape with an edge profile, lit by a small studio rig, so each finish reflects light the way the material does and stays sharp at any size. The Level Lock Pro’s sloped bezel and grip-bar knob (glass touch face and key outside), the Schlage Encode Plus keypad in its Century and Camelot plates (battery cover and tapered lever inside), and a generic deadbolt with a round or square rose. The thumbturn or key plug turns on a spring and lands with a small jolt and a glint; the status ring and the keypad’s lock key take the state colour; pending states march, a jam shakes.',
    fixture: levelLockFixture,
    states: [
      { name: 'Level Lock Pro · locked', note: 'Inside view, matte black: the grip bar lies across, the ring and the dot under the knob glow green.', facts: ['lock.front_door: locked', 'matter'] },
      {
        name: 'Locking (Matter)',
        note: 'Matter reports locking while the motor turns: marching amber ring, pulsing glow, the knob straining against the motor.',
        facts: ['lock.front_door: locking'],
        setup: (h) => h.set('lock.front_door', 'locking'),
      },
      {
        name: 'Unlocked · open loop',
        note: 'Bar upright, red ring. Every few seconds the lock is locked and unlocked again to show the turn landing with a jolt and a glint.',
        facts: ['lock / unlock every 6 s'],
        setup: (h) => h.set('lock.front_door', 'unlocked'),
        pulse: [6000, (h, n) => void h.callService('lock', n % 2 ? 'lock' : 'unlock', { entity_id: 'lock.front_door' })],
      },
      {
        name: 'Jammed',
        note: 'The knob stops part-way, the lock shakes three times and the ring blinks red.',
        facts: ['lock.front_door: jammed'],
        setup: (h) => h.set('lock.front_door', 'jammed'),
      },
      {
        name: 'Unavailable',
        note: 'Greyed out, ring dimmed.',
        facts: ['lock.front_door: unavailable'],
        setup: (h) => h.set('lock.front_door', 'unavailable'),
      },
      {
        name: 'Level Lock Pro · outside',
        note: 'Glass touch face parted by a hairline, the key cylinder below the middle with a brass pin at the foot of the keyway.',
        facts: ['view: exterior', 'finish: satin_nickel'],
        config: { view: 'exterior', finish: 'satin_nickel' },
      },
      {
        name: 'Schlage Encode Plus · Century',
        note: 'Bevelled slab with the touchscreen legend; the lock key carries the state colour and its shackle lifts when unlocked. Changed by comes from the integration.',
        facts: ['schlage', 'lock.back_door: unlocked', 'changed_by: keypad - Guest'],
        fixture: schlageLockFixture,
        config: { lock_style: 'century', finish: 'satin_nickel', show_buttons: true },
      },
      {
        name: 'Schlage Encode Plus · Camelot',
        note: 'Arched plate with a raised rim, aged bronze rubbing through to the metal on its edges.',
        facts: ['lock_style: camelot', 'finish: aged_bronze', 'locked'],
        fixture: schlageLockFixture,
        config: { lock_style: 'camelot', finish: 'aged_bronze' },
        setup: (h) => h.set('lock.back_door', 'locked'),
      },
      {
        name: 'Schlage · inside',
        note: 'Black battery cover above the tapered lever, whatever the finish.',
        facts: ['view: interior', 'finish: bright_chrome'],
        fixture: schlageLockFixture,
        config: { view: 'interior', finish: 'bright_chrome' },
      },
      {
        name: 'Generic deadbolt · round · polished brass',
        note: 'Any other lock: a thumbturn on a round rose.',
        facts: ['zwave_js', 'lock.side_door: locked', 'finish: polished_brass'],
        fixture: deadboltFixture,
        config: { finish: 'polished_brass' },
      },
      {
        name: 'Generic deadbolt · square · custom colour',
        note: 'Outside: the key cylinder on a square rose in a custom colour.',
        facts: ['lock_style: square', 'view: exterior', 'color: [32, 96, 160]'],
        fixture: deadboltFixture,
        config: { lock_style: 'square', view: 'exterior', color: [32, 96, 160] },
      },
      {
        name: 'Horizontal layout',
        note: 'Lock beside the name, status and buttons.',
        facts: ['layout: horizontal', 'show_buttons: true'],
        fixture: schlageLockFixture,
        config: { layout: 'horizontal', show_buttons: true, finish: 'black_stainless' },
      },
      {
        name: 'Compact layout',
        note: 'A row for a sidebar.',
        facts: ['layout: compact'],
        config: { layout: 'compact' },
      },
      {
        name: 'Custom images',
        note: 'Your own picture for each state, changing with a flip; videos and GIFs work too.',
        facts: ['images: 5 states', 'image_transition: flip'],
        config: { images: LOCK_IMAGES, image_transition: 'flip' },
        pulse: [5000, (h, n) => void h.callService('lock', n % 2 ? 'unlock' : 'lock', { entity_id: 'lock.front_door' })],
      },
      {
        name: 'Still image',
        note: 'animations: false: the lock turns at once and nothing pulses or shakes.',
        facts: ['animations: false', 'jammed'],
        config: { animations: false },
        setup: (h) => h.set('lock.front_door', 'jammed'),
      },
    ],
  },
  {
    id: 'sonos-one',
    type: 'sonos-one-card',
    title: 'Sonos One',
    integration: 'Sonos (core)',
    blurb:
      'A 3D model drawn with WebGL on a sideboard, fitted to Sonos’s pictures of the One (119.7 × 119.7 × 161.45 mm): the rounded-square body, its grille of staggered slots stopping short of the smooth top band and the base, the touch panel on top with its ring of dots, play/pause, the volume marks, the status light and (but on the One SL) the microphone’s light, and SONOS on the front. The status light is white while the speaker is on, green while it’s muted and dark when it’s turned off in the app; the microphone’s light is white while the microphone is on. Rings spread over the sideboard while it plays, faster the louder it is. White or black (finish). The card plays, pauses, skips and seeks; sets the volume and mute; shuffles and repeats; plays favorites; groups and ungroups speakers; lists, plays from and clears the queue; sets bass, treble, balance and loudness, the sleep timer, crossfade, the status light and the touch controls; cancels announcements; turns alarms on and off; and lists the speaker’s details.',
    fixture: () => sonosFixture({ main: 'one', simulate: true }),
    states: [
      {
        name: 'Playing',
        note: 'Album art and the track; the status light white; rings over the sideboard; the microphone’s light white.',
        facts: ['state: playing', 'volume_level: 0.28', 'status_light: on', 'microphone: on'],
      },
      {
        name: 'Paused',
        note: 'The status light stays white (it shows the speaker is on, playing or not); no rings.',
        facts: ['state: paused'],
        setup: (h) => h.set(sonosIds('one').player, 'paused'),
      },
      {
        name: 'Muted',
        note: 'The status light green, as Sonos shows a muted speaker; Muted beside the status; no rings.',
        facts: ['is_volume_muted: true'],
        setup: (h) => h.set(sonosIds('one').player, undefined, { is_volume_muted: true }),
      },
      {
        name: 'Status light off',
        note: 'Turned off in the app: no light on top, though it plays.',
        facts: ['switch status_light: off'],
        setup: (h) => h.set(sonosIds('one').statusLight, 'off'),
      },
      {
        name: 'Microphone off',
        note: 'The microphone’s light (by the microphone mark) goes dark.',
        facts: ['binary_sensor microphone: off'],
        setup: (h) => h.set(sonosIds('one').mic, 'off'),
      },
      {
        name: 'One SL',
        note: 'The One SL has no microphone: no microphone mark or light on top, and none in Details.',
        facts: ['model: One SL', 'no microphone sensor'],
        fixture: () => {
          const fx = sonosFixture({ main: 'one' });
          fx.device = { ...fx.device, model: 'One SL', model_id: 'S38' };
          fx.entities = fx.entities.filter((e) => e.entity_id !== sonosIds('one').mic);
          return fx;
        },
      },
      {
        name: 'Black',
        note: 'finish: black: the black One, its printing and touch marks grey.',
        facts: ['finish: black'],
        config: { finish: 'black' },
      },
      {
        name: 'Grouped',
        note: 'Playing with the Living Room: Group shows both rooms on.',
        facts: ['group_members: kitchen, living_room'],
        setup: (h) => {
          const g = { group_members: [sonosIds('one').player, sonosIds('era300').player] };
          h.set(sonosIds('one').player, undefined, g);
          h.set(sonosIds('era300').player, 'playing', { ...sonosMedia(0, 73), ...g });
        },
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Group'),
      },
      {
        name: 'Favorites',
        note: 'The Sonos favorites, to play on the whole group.',
        facts: ['sensor.sonos_favorites: 5'],
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Favorites'),
      },
      {
        name: 'Offline',
        note: 'Unavailable: the lights out and the controls off.',
        facts: ['state: unavailable'],
        setup: (h) => h.set(sonosIds('one').player, 'unavailable'),
      },
    ],
  },
  {
    id: 'sonos-era-300',
    type: 'sonos-era-300-card',
    title: 'Sonos Era 300',
    integration: 'Sonos (core)',
    blurb:
      'A 3D model drawn with WebGL on a sideboard, fitted to Sonos’s pictures of the Era 300 (260 × 185 × 160 mm): the hourglass body, its smooth band, the domed front with its holes in racetrack rings and the perforated shell behind, the touch panel on top (the volume groove with its − and + marks, play/pause and the arrows either side, the voice button and its light, the status light) and SONOS printed down the front. The status light is white while the speaker is on, green while it’s muted and dark when it’s turned off in the app; the light by the voice button is lit while the microphone is on. Rings spread over the sideboard while it plays. White or black (finish). The same controls as the One’s card.',
    fixture: () => sonosFixture({ main: 'era300', simulate: true }),
    states: [
      {
        name: 'Idle',
        note: 'Nothing playing: the status light white, the voice light on.',
        facts: ['state: idle', 'status_light: on', 'microphone: on'],
      },
      {
        name: 'Playing',
        note: 'Album art and the track; rings over the sideboard.',
        facts: ['state: playing'],
        setup: (h) => h.set(sonosIds('era300').player, 'playing', sonosMedia(2, 40)),
      },
      {
        name: 'Muted',
        note: 'The status light green.',
        facts: ['is_volume_muted: true'],
        setup: (h) => {
          h.set(sonosIds('era300').player, 'playing', { ...sonosMedia(2, 40), is_volume_muted: true });
        },
      },
      {
        name: 'Microphone off',
        note: 'The microphone switched off on the back: the voice light out.',
        facts: ['binary_sensor microphone: off'],
        setup: (h) => h.set(sonosIds('era300').mic, 'off'),
      },
      {
        name: 'Black',
        note: 'finish: black.',
        facts: ['finish: black'],
        config: { finish: 'black' },
        setup: (h) => h.set(sonosIds('era300').player, 'playing', sonosMedia(2, 40)),
      },
      {
        name: 'Sound',
        note: 'Bass, treble and balance, and loudness.',
        facts: ['number bass / treble / balance', 'switch loudness'],
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Sound'),
      },
      {
        name: 'Settings',
        note: 'Crossfade, the status light, the touch controls; Cancel announcement waits until it’s enabled.',
        facts: ['switch crossfade / status_light / touch_controls', 'button cancel_announcement'],
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Settings'),
      },
      {
        name: 'Offline',
        note: 'Unavailable: the lights out and the controls off.',
        facts: ['state: unavailable'],
        setup: (h) => h.set(sonosIds('era300').player, 'unavailable'),
      },
    ],
  },
  {
    id: 'marantz-na6006',
    type: 'marantz-na6006-card',
    title: 'Marantz NA6006',
    integration: 'HEOS (core)',
    blurb:
      'A 3D model drawn with WebGL on a sideboard, fitted to Marantz’s dimension drawing and its studio photo of the front (440 × 106 × 329 mm): the brushed panel between the two curved cheeks, the display window with its glass, sill and printing, the rings (cursor and ENTER on the left, play, pause, stop and skip on the right), BACK and INPUT, the USB socket (its plated shell, flared at the front, and the black tongue with its pins), PHONES (a chromed socket in a rubber grommet) and its LEVEL knob (bead blasted, on a domed flange in a well with a polished bevel, its scale of 11 dots round it), the power button on the left cheek and the turned feet, seen straight on from where Marantz’s photo was taken. The display shows what the player shows: the source above, the track large in the middle (scrolling when it’s long), and below where it is, play, pause or stop and the time left; a station or an input only its mark. Silver-gold or black (finish). The card plays, pauses or stops, skips, shuffles and repeats; sets the volume and mute; plays HEOS favorites and any HEOS player’s input; groups and ungroups HEOS players; lists, plays from, trims and clears the queue; and lists the player’s details. HEOS can’t seek, so the track’s bar only shows where it is.',
    fixture: () => marantzFixture({ simulate: true }),
    states: [
      {
        name: 'Playing',
        note: 'The cover and the track over the wall; the display: the source, “Title - Artist”, the time with ▶ and the time left.',
        facts: ['state: playing', 'media_source_id: 1024', 'media_position: 29'],
      },
      {
        name: 'Paused',
        note: 'The display’s mark turns to pause; the time stops.',
        facts: ['state: paused'],
        setup: (h) => h.set(NA6006_PLAYER, 'paused'),
      },
      {
        name: 'Long title',
        note: 'Too long for the display: it scrolls across, the way the player does.',
        facts: ['media_title: 34 characters'],
        setup: (h) => h.set(NA6006_PLAYER, 'playing', { ...heosTrackAttrs(NA_QUEUE, 5, 61), media_title: 'Lantern Street (Extended Night Mix)' }),
      },
      {
        name: 'Station',
        note: 'A TuneIn favorite: the station above, what’s on in the middle, only the mark below; no skipping, shuffle or repeat; the big button stops.',
        facts: ['media_type: station', 'source: Evening Radio'],
        setup: (h) => h.set(NA6006_PLAYER, 'playing', heosStationAttrs()),
      },
      {
        name: 'Input',
        note: 'The optical input: its name on the display, no cover.',
        facts: ['source: Lounge - Optical In 1', 'media_source_id: 1027'],
        setup: (h) => h.set(NA6006_PLAYER, 'playing', heosInputAttrs('Lounge - Optical In 1')),
      },
      {
        name: 'Idle',
        note: 'Nothing to play: the display shows the player’s name.',
        facts: ['state: idle', 'no media'],
        setup: (h) => h.set(NA6006_PLAYER, 'idle', heosIdleAttrs()),
      },
      {
        name: 'Muted',
        note: 'Muted beside the status, and the alert.',
        facts: ['is_volume_muted: true'],
        setup: (h) => h.set(NA6006_PLAYER, undefined, { is_volume_muted: true }),
      },
      {
        name: 'Black',
        note: 'finish: black: black anodised panel and cheeks, the rings’ bevels bright, the printing light.',
        facts: ['finish: black'],
        config: { finish: 'black' },
      },
      {
        name: 'Grouped',
        note: 'Playing with the study’s HEOS speaker: Group shows both rooms on, the NA6006 leading.',
        facts: ['group_members: lounge, study'],
        setup: (h) => {
          const g = { group_members: [NA6006_PLAYER, STUDY_PLAYER] };
          h.set(NA6006_PLAYER, undefined, g);
          h.set(STUDY_PLAYER, 'playing', { ...heosTrackAttrs(NA_QUEUE, 1, 29), ...g });
        },
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Group'),
      },
      {
        name: 'Queue',
        note: 'heos.get_queue: the track playing marked; play one, take one out, or clear it (twice).',
        facts: ['heos.get_queue: 6 tracks'],
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Queue'),
      },
      {
        name: 'Inputs',
        note: 'Every HEOS player’s inputs: the NA6006’s optical and coaxial, the study’s AUX.',
        facts: ['source_list: 3 favorites, 3 inputs'],
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Inputs'),
      },
      {
        name: 'Offline',
        note: 'Unavailable: the display dark and the controls off.',
        facts: ['state: unavailable'],
        setup: (h) => h.set(NA6006_PLAYER, 'unavailable'),
      },
    ],
  },
  {
    id: 'xbox-series-x',
    type: 'xbox-series-x-card',
    title: 'Xbox Series X',
    integration: 'Xbox (core)',
    blurb:
      'A 3D model drawn with WebGL on a sideboard, fitted to Microsoft’s CAD drawing and pictures of the Series X (151 × 151 × 301 mm): the black tower on its round foot, the top’s dished vent of 144 holes with the green inside the middle ones, the power button with the Xbox logo, the disc slot and its eject button, the pairing button and the USB port, and XBOX on the left side. The logo is lit white while the console’s on, pulses while it wakes, and goes dark in standby; warm air rises off the vent while it’s on, more of it in a game. The card turns the console on and off; shows what’s running with its art, the gamer’s rich presence and their achievements in it; plays, pauses and skips in apps; steps the volume and mutes; starts installed games and apps; presses the controller’s buttons; types text; and shows the signed-in Xbox network account (presence, Gamerscore, friends, followers, party, last online, the game’s details and pictures), friends added to the integration, the storage and the details, with a restart.',
    fixture: () => xboxFixture(),
    states: [
      {
        name: 'In a game',
        note: 'The logo lit; the game’s art and name, the rich presence and the achievements; warm air off the vent.',
        facts: ['state: on', 'media_content_type: game', 'binary_sensor in_game: on', 'now_playing: Starfall Odyssey'],
      },
      {
        name: 'Home',
        note: 'At the Home screen: Home and the gamertag; less warm air.',
        facts: ['state: on', 'media_title: Home'],
        setup: (h) => xboxShow(h, 'Home'),
      },
      {
        name: 'App playing',
        note: 'Video in an app: Playing, previous / pause / next.',
        facts: ['state: playing', 'media_content_type: app'],
        config: { show_controls: true },
        setup: (h) => xboxShow(h, 'CineStream', 'playing'),
      },
      {
        name: 'Paused and muted',
        note: 'Paused in the app; muted from Home Assistant: Muted in the status and an info line.',
        facts: ['state: paused', 'is_volume_muted: true'],
        config: { show_controls: true },
        setup: (h) => xboxShow(h, 'TuneWave', 'paused', true),
      },
      {
        name: 'Off',
        note: 'Standby: the logo dark, no warm air; where the gamer was last seen.',
        facts: ['state: off', 'binary_sensor online: off'],
        setup: (h) => xboxShow(h, undefined),
      },
      {
        name: 'Waking',
        note: 'Turned on from the card: the logo pulses until the console reports it’s on (the tile goes back to Off after 30 s, as the card stops waiting).',
        facts: ['media_player.turn_on'],
        config: { show_controls: true },
        setup: (h) => xboxShow(h, undefined),
        ui: (card) => tap(card, 'button.power', ''),
      },
      {
        name: 'Games & apps',
        note: 'What’s installed, from the media browser: tap one to start it; the one running is ringed.',
        facts: ['media_player/browse_media', 'play_media'],
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Games & apps'),
      },
      {
        name: 'Controller',
        note: 'The d-pad, View, the Xbox button, Menu and A B X Y, then Back and Home, through the remote.',
        facts: ['remote.send_command: Up … Nexus, GoBack, GoHome'],
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Controller'),
      },
      {
        name: 'Keyboard',
        note: 'Types into the box on the console’s screen (sent as text:…, so a lone A types A).',
        facts: ['remote.send_command: text:…'],
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Keyboard'),
      },
      {
        name: 'Account',
        note: 'The signed-in gamer: gamerpic, presence, Gamerscore, friends, party, the game’s details and progress, the pictures, and a friend added to the integration.',
        facts: ['Xbox Network device', 'image ×9', 'friend subentry'],
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'PixelVoyager'),
      },
      {
        name: 'Storage nearly full',
        note: 'Under 10 % free on the internal drive: an alert, the readout in amber, its bar amber.',
        facts: ['Free space - Internal: 38.5 GiB'],
        config: { show_controls: true, show_stats: true },
        setup: (h) => h.set('sensor.game_room_free_space_internal', '38.5'),
        ui: (card) => tap(card, 'button.chip', 'Storage'),
      },
      {
        name: 'Details',
        note: 'The model, the console’s name and ID, the gamer signed in; Restart asks twice.',
        facts: ['identifiers: xbox', 'remote.send_command: Reboot'],
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Details'),
      },
      {
        name: 'No account',
        note: 'Without the gamer’s device: the console alone, no account or Gamerscore.',
        facts: ['no Xbox Network device'],
        config: { show_stats: true },
        fixture: () => {
          const fx = xboxFixture();
          fx.extraDevices = [];
          fx.entities = fx.entities.filter((e) => !e.reg?.device_id);
          return fx;
        },
      },
      {
        name: 'No console',
        note: 'The integration has the account but no console (its remote features off): No console, the gamer’s presence and Gamerscore, their account, and where to turn remote features on.',
        facts: ['no console device', 'Xbox Network device'],
        config: { show_stats: true, show_controls: true },
        fixture: () => {
          const fx = xboxFixture();
          // the account takes the console's place as the fixture's device (the demo binds the first one)
          const [account, ...friends] = fx.extraDevices ?? [];
          fx.device = account;
          fx.extraDevices = friends;
          fx.entities = fx.entities.filter((e) => e.reg?.device_id);
          return fx;
        },
      },
      {
        name: 'Offline',
        note: 'Unavailable: the logo dark and the controls off.',
        facts: ['state: unavailable'],
        setup: (h) => {
          h.set(xboxIds().player, 'unavailable', { entity_picture: null });
          h.set(xboxIds().remote, 'unavailable');
        },
      },
    ],
  },
  {
    id: 'rachio-3',
    type: 'rachio-3-card',
    title: 'Rachio 3',
    integration: 'Rachio (core)',
    blurb:
      'A 3D model drawn with WebGL on the garage wall the Tesla Wall Connector hangs on, fitted to Rachio’s pictures of the 8- and 16-zone controllers (231 × 140 mm; 27.7 mm deep, as its picture from the front left shows, against the 1.4 in Rachio lists): the navy back, the dark seam, the white faceplate with its rounded superelliptic corners, the button in its dished rim with the logo and the icons round it, the light bar’s slot with the zone numbers under it; seen square on and close up. The light bar lights as the controller does: a bright light pulsing over the zone watering, the rest of the bar dark, a light bouncing while paused, splashes for a rain delay, dim for standby, white and blinking amber offline, breathing when idle, and a flash for each command it takes. The card starts a zone for the time picked and stops it, waters several zones in a row, runs a schedule now, pauses and resumes, turns standby and a 24-hour rain delay on and off, sets a zone’s moisture level, and shows the rain sensor and the controller’s details.',
    fixture: () => rachioFixture(),
    states: [
      {
        name: 'Watering',
        note: 'The morning schedule on its second zone: the pulse over 2 on the bar, the zone ringed in the list, how long it’s been watering, Stop in the header.',
        facts: ['switch Back Lawn: on', 'switch Morning Lawns Schedule: on'],
        config: { show_controls: true },
      },
      {
        name: 'Quick run',
        note: 'Started from the card for 15 min: the time left, counting down, and its bar under the name.',
        facts: ['rachio.start_watering: duration 15'],
        config: { show_controls: true },
        setup: (h) => rachioShow(h, undefined),
        ui: async (card) => {
          await tap(card, '.dur button', '15');
          await tap(card, '.zone .round', '');
          await new Promise((r) => setTimeout(r, 600));
        },
      },
      {
        name: 'Paused',
        note: 'Paused from the card (60 min, the integration’s default): the light bouncing along the bar, Paused, when it carries on, Resume in the header.',
        facts: ['rachio.pause_watering: devices Garden, duration 60'],
        config: { show_controls: true },
        ui: async (card) => {
          await tap(card, '.transport .round', '');
          await new Promise((r) => setTimeout(r, 600));
        },
      },
      {
        name: 'Idle',
        note: 'Nothing watering: the bar breathing; the zones with their plant type and shade, each ready to water for the time picked.',
        facts: ['zones: off'],
        config: { show_controls: true, show_stats: true },
        setup: (h) => rachioShow(h, undefined),
      },
      {
        name: 'Rain delay',
        note: 'A 24-hour rain delay on: splashes of light on the bar; an info line; the chip lit.',
        facts: ['switch rain_delay: on'],
        config: { show_controls: true },
        setup: (h) => {
          rachioShow(h, undefined);
          h.set(rachioIds().rain_delay, 'on');
        },
      },
      {
        name: 'Rain sensor wet',
        note: 'The rain sensor tripped: splashes of light, an info line, Wet in amber.',
        facts: ['binary_sensor rain: on'],
        config: { show_stats: true },
        setup: (h) => {
          rachioShow(h, undefined);
          h.set(rachioIds().rain, 'on');
        },
      },
      {
        name: 'Standby',
        note: 'Hibernating: the bar dim and still, Standby in the hero and an info line.',
        facts: ['switch standby: on'],
        setup: (h) => {
          rachioShow(h, undefined);
          h.set(rachioIds().standby, 'on');
        },
      },
      {
        name: 'Run several',
        note: 'Zones to water one after another (all picked to begin with), each for the time picked; Rachio’s own sequence.',
        facts: ['rachio.start_multiple_zone_schedule'],
        config: { show_controls: true },
        setup: (h) => rachioShow(h, undefined),
        ui: (card) => tap(card, 'button.chip', 'Run several'),
      },
      {
        name: 'Schedules',
        note: 'Fixed and Flex schedules: their summary and length, the one running lit, a disabled one greyed; Run now.',
        facts: RACHIO_SCHEDULES.map((x) => `${x.name}: ${x.type}${x.enabled ? '' : ', disabled'}`),
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Schedules'),
      },
      {
        name: 'Moisture',
        note: 'Set a zone’s moisture level in Rachio’s water balance; Rachio doesn’t report it back, and the card says so.',
        facts: ['rachio.set_zone_moisture_percent'],
        config: { show_controls: true },
        setup: (h) => rachioShow(h, undefined),
        ui: (card) => tap(card, 'button.chip', 'Moisture'),
      },
      {
        name: 'Details',
        note: 'The model, its name in Rachio, connectivity, rain sensor, standby and rain delay; the serial number and MAC; the Rachio app.',
        facts: ['identifiers: rachio', 'connections: mac', 'GENERATION3_8ZONE'],
        config: { show_controls: true },
        ui: (card) => tap(card, 'button.chip', 'Details'),
      },
      {
        name: '16 zones',
        note: 'A 16-zone controller (from its model): 16 numbers under the bar, over its terminals, and twelve zones.',
        facts: ['GENERATION3_16ZONE'],
        fixture: () => rachioFixture({ zones16: true }),
      },
      {
        name: 'Offline',
        note: 'Lost its Wi-Fi: the bar’s first part white and the next blinking amber, Offline, the controls off but Details.',
        facts: ['binary_sensor connectivity: off'],
        config: { show_controls: true },
        setup: (h) => {
          rachioShow(h, undefined);
          h.set(rachioIds().online, 'off');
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
  Object.assign(el, DASHBOARD_PROPS);
  slot.appendChild(el);
  h.subscribe((snap) => (el.hass = snap));
  const ui = sc?.ui;
  // once the card has found its entities and drawn its controls
  if (ui) setTimeout(() => void ui(el), 900);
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
