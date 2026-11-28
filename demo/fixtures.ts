import type { DemoFixture } from '../src/shared/demo';
import { levoitFixture } from '../src/cards/levoit/fixture';
import { goveeFixture } from '../src/cards/govee/fixture';
import { dysonFixture } from '../src/cards/dyson/fixture';
import { energyFixture } from '../src/cards/revelo/fixture';
import { tvCoreFixture, tvFixture } from '../src/cards/samsung/fixture';

export interface DemoEntry {
  type: string;
  fixture: DemoFixture;
  wide?: boolean;
  config?: Record<string, unknown>;
}

const energy = energyFixture('electric');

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
  { type: 'samsung-s95b-card', fixture: tvCoreFixture(), wide: true },
  { type: 'samsung-s95b-card', fixture: tvFixture(), wide: true },
];
