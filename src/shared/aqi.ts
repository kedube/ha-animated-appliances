/**
 * US EPA Air Quality Index from particulate readings, with the PM2.5
 * breakpoints as revised in 2024. Readings are truncated the way the EPA
 * does (PM2.5 to 0.1 µg/m³, PM10 to whole µg/m³) before the lookup.
 */
import { msg, t } from '../i18n';

type Breakpoint = [cLo: number, cHi: number, iLo: number, iHi: number];

const PM25: Breakpoint[] = [
  [0, 9.0, 0, 50],
  [9.1, 35.4, 51, 100],
  [35.5, 55.4, 101, 150],
  [55.5, 125.4, 151, 200],
  [125.5, 225.4, 201, 300],
  [225.5, 325.4, 301, 500],
];
const PM10: Breakpoint[] = [
  [0, 54, 0, 50],
  [55, 154, 51, 100],
  [155, 254, 101, 150],
  [255, 354, 151, 200],
  [355, 424, 201, 300],
  [425, 604, 301, 500],
];

function subIndex(c: number, table: Breakpoint[], digits: number): number {
  const f = 10 ** digits;
  const t = Math.floor(Math.max(0, c) * f) / f;
  for (const [cLo, cHi, iLo, iHi] of table) {
    if (t <= cHi) return Math.round(((iHi - iLo) / (cHi - cLo)) * (Math.max(t, cLo) - cLo) + iLo);
  }
  return 500;
}

export interface Aqi {
  value: number;
  category: string;
  /** The pollutant that sets the index. */
  pollutant: 'PM2.5' | 'PM10';
}

/** The index from whichever of PM2.5 and PM10 (µg/m³) is worse; undefined with neither. */
export function usAqi(pm25?: number, pm10?: number): Aqi | undefined {
  const a = pm25 !== undefined && Number.isFinite(pm25) ? subIndex(pm25, PM25, 1) : undefined;
  const b = pm10 !== undefined && Number.isFinite(pm10) ? subIndex(pm10, PM10, 0) : undefined;
  if (a === undefined && b === undefined) return undefined;
  const value = Math.max(a ?? 0, b ?? 0);
  return { value, category: aqiCategory(value), pollutant: b !== undefined && (a === undefined || b > a) ? 'PM10' : 'PM2.5' };
}

/** The EPA's category for an index value, shortened to fit a tile. */
export function aqiCategory(v: number): string {
  if (v <= 50) return t('Good');
  if (v <= 100) return t('Moderate');
  if (v <= 150) return t('Sensitive groups');
  if (v <= 200) return t('Unhealthy');
  if (v <= 300) return t('Very unhealthy');
  return t('Hazardous');
}

/** OpenWeatherMap's own 1–5 index. */
export function owmCategory(v: number): string {
  return t([msg('Good'), msg('Fair'), msg('Moderate'), msg('Poor'), msg('Very poor')][Math.min(5, Math.max(1, Math.round(v))) - 1]);
}

const POLLUTANTS: Record<string, string> = {
  pm25: 'PM2.5',
  pm10: 'PM10',
  o3: 'O₃',
  ozone: 'O₃',
  no2: 'NO₂',
  nitrogendioxide: 'NO₂',
  so2: 'SO₂',
  sulfurdioxide: 'SO₂',
  sulphurdioxide: 'SO₂',
  co: 'CO',
  carbonmonoxide: 'CO',
  co2: 'CO₂',
  carbondioxide: 'CO₂',
  voc: 'VOC',
  hcho: 'HCHO',
  formaldehyde: 'HCHO',
};

/** "pm25", "PM2.5", "o3", "nitrogen_dioxide", "PM2.5, PM10"… as a short label. */
export function pollutantLabel(raw: string): string {
  if (raw.includes(',')) return raw.split(',').map((p) => pollutantLabel(p.trim())).filter(Boolean).join(', ');
  const k = raw.toLowerCase().replace(/[^a-z0-9]/g, '');
  return POLLUTANTS[k] ?? raw.charAt(0).toUpperCase() + raw.slice(1).replace(/_/g, ' ');
}
