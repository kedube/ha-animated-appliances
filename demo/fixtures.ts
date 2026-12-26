import type { DemoFixture } from '../src/shared/demo';
import { levoitFixture } from '../src/cards/levoit/fixture';
import { goveeFixture } from '../src/cards/govee/fixture';
import { dysonFixture } from '../src/cards/dyson/fixture';
import { energyFixture } from '../src/cards/revelo/fixture';
import { neptuneFixture } from '../src/cards/neptune/fixture';
import { tvCoreFixture, tvFixture } from '../src/cards/samsung/fixture';
import { kiddeFixture, kiddeHomeSafeFixture } from '../src/cards/kidde/fixture';
import { WEATHER_ENTITY, withingsFixture } from '../src/cards/withings/fixture';
import { aqaraZ2mFixture, aqaraZhaFixture } from '../src/cards/aqara/fixture';
import { zoozFixture } from '../src/cards/zooz/fixture';
import { levelLockFixture, schlageLockFixture } from '../src/cards/lock/fixture';
import { nestProtectFixture } from '../src/cards/nest/fixture';
import { wallConnectorFixture } from '../src/cards/tesla/fixture';
import { vitalwalkFixture } from '../src/cards/vitalwalk/fixture';
import { x1cFixture } from '../src/cards/bambu/fixture';
import { saturnFixture } from '../src/cards/elegoo/fixture';
import { SONOS_ERA_DEVICE, sonosFixture } from '../src/cards/sonos/fixture';
import { marantzFixture } from '../src/cards/marantz/fixture';
import { xboxFixture } from '../src/cards/xbox/fixture';
import { rachioFixture } from '../src/cards/rachio/fixture';
import { deskFixture } from '../src/cards/desk/fixture';
import { myqFixture, ratgdoFixture } from '../src/cards/garage/fixture';
import { dryerFixture, washerFixture } from '../src/cards/ge-laundry/fixture';

export interface DemoEntry {
  type: string;
  fixture: DemoFixture;
  wide?: boolean;
  config?: Record<string, unknown>;
}

const energy = energyFixture('electric');
// One household for both Sonos cards: the One in the kitchen (the fixture's device), the Era 300 in the living room.
const sonos = sonosFixture({ main: 'one', simulate: true });

// Two garage door cards share the ratgdo: the full card and a compact one move together.
const ratgdo = ratgdoFixture();

// The GE washer and dryer, and the same two again in two of GE's coloured finishes (a real machine's is read from its model number).
const washer = washerFixture();
// both NA6006s, the silver-gold and the black, play from one simulated player
const marantz = marantzFixture({ simulate: true });
const dryer = dryerFixture();

const isoDaysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString().slice(0, 10);

export const DEMO_FIXTURES: DemoEntry[] = [
  { type: 'levoit-classic-300s-card', fixture: levoitFixture() },
  { type: 'govee-h7152-card', fixture: goveeFixture() },
  { type: 'dyson-pure-cool-card', fixture: dysonFixture() },
  { type: 'revelo-meter-card', fixture: energy, wide: true },
  {
    type: 'ac250-gas-meter-card',
    fixture: energy,
    wide: true,
    config: { device: 'demo_ng_gas', meter_reading: 4521, meter_reading_date: isoDaysAgo(5) },
  },
  { type: 'neptune-water-meter-card', fixture: neptuneFixture({ simulate: true }), wide: true },
  { type: 'samsung-s95b-card', fixture: tvCoreFixture(), wide: true },
  { type: 'samsung-s95b-card', fixture: tvFixture(), wide: true },
  { type: 'kidde-hd135f-card', fixture: kiddeFixture() },
  { type: 'kidde-hd135f-card', fixture: kiddeHomeSafeFixture() },
  { type: 'nest-protect-card', fixture: nestProtectFixture({ simulate: true }) },
  // Runs its own simulation (demo: true): the shared page hass answers every
  // statistics request from the energy fixture, which would hide the weigh-in history.
  { type: 'withings-body-plus-card', fixture: withingsFixture(), config: { demo: true, shortname: 'Tom', weather: WEATHER_ENTITY } },
  { type: 'aqara-water-leak-card', fixture: aqaraZhaFixture() },
  { type: 'aqara-water-leak-card', fixture: aqaraZ2mFixture() },
  { type: 'zooz-zac36-card', fixture: zoozFixture() },
  { type: 'tesla-wall-connector-card', fixture: wallConnectorFixture({ simulate: true }) },
  { type: 'vitalwalk-apollo-11-card', fixture: vitalwalkFixture({ simulate: true }) },
  { type: 'bambu-x1-carbon-card', fixture: x1cFixture({ simulate: true }) },
  { type: 'elegoo-saturn-4-ultra-card', fixture: saturnFixture({ simulate: true }) },
  { type: 'sonos-one-card', fixture: sonos },
  { type: 'sonos-era-300-card', fixture: sonos, config: { device: SONOS_ERA_DEVICE } },
  { type: 'marantz-na6006-card', fixture: marantz },
  { type: 'marantz-na6006-card', fixture: marantz, config: { finish: 'black' } },
  { type: 'xbox-series-x-card', fixture: xboxFixture() },
  { type: 'rachio-3-card', fixture: rachioFixture() },
  { type: 'door-lock-card', fixture: levelLockFixture() },
  {
    type: 'door-lock-card',
    fixture: schlageLockFixture(),
    config: { lock_style: 'century', finish: 'satin_nickel', show_buttons: true, confirm: 'unlock' },
  },
  { type: 'standing-desk-card', fixture: deskFixture(), wide: true },
  { type: 'garage-door-card', fixture: ratgdo, wide: true, config: { appearance: { width: 'double', windows: 'grid' } } },
  {
    type: 'garage-door-card',
    fixture: myqFixture(),
    config: { confirm: true, appearance: { style: 'carriage', color: 'walnut', windows: 'arched', trim: 'charcoal' } },
  },
  { type: 'garage-door-card', fixture: ratgdo, config: { compact: true, appearance: { width: 'double', windows: 'grid' } } },
  { type: 'ge-gfw650-washer-card', fixture: washer },
  { type: 'ge-gfd65-dryer-card', fixture: dryer },
  { type: 'ge-gfw650-washer-card', fixture: washer, config: { finish: 'sapphire_blue' } },
  { type: 'ge-gfd65-dryer-card', fixture: dryer, config: { finish: 'carbon_graphite' } },
];
