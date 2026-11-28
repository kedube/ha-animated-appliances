/**
 * Tizen app identifiers → display name and an on-screen palette.
 * IDs vary by TV year/region; both numeric (samsungtvws) and alphanumeric
 * (SmartThings `tv_channel_name`) forms are listed.
 */
export interface AppInfo {
  name: string;
  ids: string[];
  bg: [string, string];
  accent: string;
  glow: [string, string];
}

export const APPS: AppInfo[] = [
  { name: 'Netflix', ids: ['11101200001', '3201907018807', 'RN1MCdNq8t.Netflix', 'org.tizen.netflix-app'], bg: ['#0a0a0a', '#1c0507'], accent: '#e50914', glow: ['#b0060f', '#40080b'] },
  { name: 'YouTube', ids: ['111299001912', '9Ur5IzDKqV.TizenYouTube'], bg: ['#0f0f0f', '#1b1b1b'], accent: '#ff3d3d', glow: ['#c4161c', '#3a0f10'] },
  { name: 'Prime Video', ids: ['3201512006785', '3201910019365', 'org.tizen.ignition', 'evKhCgZelL.AmazonIgnitionLauncher2'], bg: ['#0f171e', '#13324a'], accent: '#1aa9e8', glow: ['#1679b0', '#0c2738'] },
  { name: 'Disney+', ids: ['3201901017640', '3202009021709', '3202204027038', 'MCmYXNxgcu.DisneyPlus'], bg: ['#0a1440', '#1d3e8f'], accent: '#ffffff', glow: ['#2a55c9', '#0d1b52'] },
  { name: 'Paramount+', ids: ['3201710014981', '3202110025305', 'rJyOSqC6Up.PPlusIntl'], bg: ['#0047d6', '#00185a'], accent: '#ffffff', glow: ['#0b5cff', '#001b63'] },
  { name: 'Spotify', ids: ['3201606009684', 'rJeHak5zRg.Spotify'], bg: ['#121212', '#0d2b18'], accent: '#1ed760', glow: ['#139c45', '#0b2a16'] },
  { name: 'Plex', ids: ['3201512006963', 'kIciSQlYEM.plex'], bg: ['#1f1f1f', '#2b2210'], accent: '#e5a00d', glow: ['#b67b06', '#2e2208'] },
  { name: 'Apple TV', ids: ['3201807016597'], bg: ['#000000', '#1a1a1a'], accent: '#f5f5f7', glow: ['#8f9399', '#1d1e20'] },
  { name: 'Max', ids: ['3202301029760', '3201601007230', 'gDhibXvFya.HBOGO'], bg: ['#00169e', '#000000'], accent: '#ffffff', glow: ['#1b3dff', '#020a3d'] },
  { name: 'Hulu', ids: ['3201601007625'], bg: ['#0b0c0f', '#0c2a1b'], accent: '#1ce783', glow: ['#13a35d', '#0a2617'] },
  { name: 'YouTube TV', ids: ['3201707014489'], bg: ['#0f0f0f', '#1d1d1d'], accent: '#ff3d3d', glow: ['#c4161c', '#3a0f10'] },
  { name: 'Peacock', ids: ['3202006020991'], bg: ['#000000', '#151515'], accent: '#ffffff', glow: ['#5b4bff', '#1a1a1a'] },
  { name: 'Tubi', ids: ['3201504001965'], bg: ['#1c0a3d', '#3c0d6e'], accent: '#fff23c', glow: ['#6d1bd1', '#22083f'] },
  { name: 'Pluto TV', ids: ['3201808016802'], bg: ['#000000', '#1f1f1f'], accent: '#fff200', glow: ['#5a5a5a', '#141414'] },
  { name: 'Twitch', ids: ['3202203026841'], bg: ['#18081f', '#3a1a6b'], accent: '#a970ff', glow: ['#6d35d6', '#1f0d36'] },
  { name: 'Apple Music', ids: ['3201908019041'], bg: ['#1a0b10', '#4a0f20'], accent: '#ff4e6b', glow: ['#c4223e', '#2e0a13'] },
  { name: 'Xbox', ids: ['3202203026799'], bg: ['#0b0b0b', '#0f3d10'], accent: '#7fd53b', glow: ['#2e8b1e', '#0c240c'] },
  { name: 'DAZN', ids: ['3201806016390', 'yu1NM3vHsU.DAZN'], bg: ['#0c0c0c', '#1f1f1f'], accent: '#f8fc00', glow: ['#6b6d00', '#161600'] },
  { name: 'Internet', ids: ['org.tizen.browser', '3201907018784', '3202010022079'], bg: ['#16202e', '#0f1520'], accent: '#5aa9ff', glow: ['#2f6db6', '#0e1724'] },
  { name: 'TuneIn', ids: ['121299000101', 'tisT7SVUug.tunein'], bg: ['#0f2b33', '#0a161a'], accent: '#14d8cc', glow: ['#0f9b92', '#082221'] },
  { name: 'Deezer', ids: ['3201608010191', 'cexr1qp97S.Deezer'], bg: ['#120f1f', '#2a1b46'], accent: '#a238ff', glow: ['#6d25c9', '#1b1030'] },
  { name: 'Facebook Watch', ids: ['11091000000', '4ovn894vo9.Facebook'], bg: ['#0b1a36', '#16305f'], accent: '#4f8cff', glow: ['#2a5bd1', '#0c1a38'] },
];

const byId = new Map<string, AppInfo>();
const byName = new Map<string, AppInfo>();
for (const a of APPS) {
  for (const id of a.ids) byId.set(id.toLowerCase(), a);
  byName.set(a.name.toLowerCase(), a);
}
byName.set('hbo max', byName.get('max')!);
byName.set('amazon prime video', byName.get('prime video')!);
byName.set('disney plus', byName.get('disney+')!);

export function findApp(idOrName?: string | null): AppInfo | undefined {
  if (!idOrName) return undefined;
  const k = String(idOrName).toLowerCase().trim();
  return byId.get(k) ?? byName.get(k) ?? APPS.find((a) => k.includes(a.name.toLowerCase()) || a.ids.some((i) => k.includes(i.toLowerCase())));
}

/** Pretty label for an input id like "hdmi1" / "HDMI 1" / "digital_tv". */
export function inputLabel(src?: string | null): string | undefined {
  if (!src) return undefined;
  const m = /^hdmi\s*(\d)$/i.exec(src.replace(/[_-]/g, ''));
  if (m) return `HDMI ${m[1]}`;
  if (/^(digital_?tv|dtv|tv|live ?tv)$/i.test(src)) return 'Live TV';
  if (/^usb$/i.test(src)) return 'USB';
  return src;
}
