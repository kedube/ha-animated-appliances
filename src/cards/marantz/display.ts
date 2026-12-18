import { clock, livePosition } from '../../shared/media';
import type { DisplayView } from './render';

/**
 * HEOS's music sources by id (the media player's media_source_id), named as
 * the player names them on its display. The streaming services keep their
 * own names; HEOS's own sources are in the player's English.
 */
export const HEOS_SOURCES: Record<number, string> = {
  1: 'Pandora',
  3: 'TuneIn',
  4: 'Spotify',
  5: 'Deezer',
  7: 'iHeartRadio',
  8: 'SiriusXM',
  9: 'SoundCloud',
  10: 'TIDAL',
  13: 'Amazon Music',
  1024: 'Music Server',
  1025: 'Playlists',
  1026: 'History',
  1027: 'AUX Input',
  1028: 'Favorites',
};

/** HEOS's source id for the inputs (a player's own, or another HEOS player's). */
export const HEOS_INPUTS = 1027;

/**
 * An input's name as HEOS lists it among the sources ("Lounge - Optical In 1")
 * without the player it's on.
 */
export function inputName(s: string): string {
  const i = s.lastIndexOf(' - ');
  return i < 0 ? s : s.slice(i + 3);
}

/** Inputs HEOS lists among the sources: "<player> - <input>", the input a line, optical, coaxial, AUX… one. */
export function isInput(s: string): boolean {
  const i = s.lastIndexOf(' - ');
  return i > 0 && /^(aux|line|analog(ue)?|optical|coax(ial)?|digital|hdmi|usb|phono|cd|tv|tuner|bluetooth|recorder|game|media player)\b/i.test(s.slice(i + 3));
}

/**
 * What the NA6006's display shows for the media player's state, as the
 * player lays it out: the source on the top line, the track ("Title -
 * Artist") large in the middle, and underneath where it is, play, pause or
 * stop and the time left. A station has no times (only the mark), an input
 * shows its name. With nothing to play it shows the player's name.
 */
export function displayFor(state: string, a: Record<string, unknown>, name: string, now = Date.now()): DisplayView {
  const play: 'play' | 'pause' | 'stop' = state === 'playing' ? 'play' : state === 'paused' ? 'pause' : 'stop';
  const sid = Number(a.media_source_id);
  const title = str(a.media_title);
  const artist = str(a.media_artist);
  const source = str(a.source);
  const station = str(a.media_station);
  if (sid === HEOS_INPUTS) {
    const input = inputName(source || title || 'AUX');
    return { lines: ['', input, ''], time: { at: '', left: '', play } };
  }
  if (!title && !station) return { lines: ['', name, ''] };
  const track = title && artist ? `${title} - ${artist}` : title || station;
  const service = HEOS_SOURCES[sid] ?? '';
  const dur = typeof a.media_duration === 'number' && a.media_duration > 0 ? a.media_duration : undefined;
  if (a.media_type === 'station' || !dur) {
    return { lines: [station || source || service, track, ''], time: { at: '', left: '', play } };
  }
  const pos = Math.min(dur, livePosition(a, state === 'playing', now) ?? 0);
  return { lines: [service || source, track, ''], time: { at: clock(pos), left: `-${clock(dur - pos)}`, play } };
}

const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');
