import type { HassEntity } from '../ha-types';

/** Media player features, as Home Assistant numbers them (MediaPlayerEntityFeature). */
export const MP = {
  PAUSE: 1,
  SEEK: 2,
  VOLUME_SET: 4,
  VOLUME_MUTE: 8,
  PREVIOUS_TRACK: 16,
  NEXT_TRACK: 32,
  TURN_ON: 128,
  TURN_OFF: 256,
  PLAY_MEDIA: 512,
  VOLUME_STEP: 1024,
  SELECT_SOURCE: 2048,
  STOP: 4096,
  CLEAR_PLAYLIST: 8192,
  PLAY: 16384,
  SHUFFLE_SET: 32768,
  SELECT_SOUND_MODE: 65536,
  BROWSE_MEDIA: 131072,
  REPEAT_SET: 262144,
  GROUPING: 524288,
  MEDIA_ANNOUNCE: 1048576,
  MEDIA_ENQUEUE: 2097152,
  SEARCH_MEDIA: 4194304,
} as const;

/** Whether a media player says it can do this. */
export const supports = (e: HassEntity | undefined, feature: number): boolean =>
  ((Number(e?.attributes.supported_features) || 0) & feature) !== 0;

/**
 * Where the track is now (s): its position when that was last reported, plus
 * the time since while it plays (Home Assistant only reports a new position
 * when something changes, as every media player does).
 */
export function livePosition(a: Record<string, any>, playing: boolean, now = Date.now()): number | undefined {
  const p = typeof a.media_position === 'number' ? a.media_position : undefined;
  if (p === undefined) return undefined;
  const at = a.media_position_updated_at ? Date.parse(a.media_position_updated_at) : NaN;
  const more = playing && Number.isFinite(at) ? Math.max(0, (now - at) / 1000) : 0;
  return typeof a.media_duration === 'number' ? Math.min(a.media_duration, p + more) : p + more;
}

/** A track's time: "3:07", "1:02:45". */
export function clock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}
