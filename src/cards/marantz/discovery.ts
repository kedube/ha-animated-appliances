import type { HomeAssistant } from '../../ha-types';
import { findDevices } from '../../shared/discovery';

/** The integration the player is set up with: HEOS (core). */
export const PLATFORMS = ['heos'];

type DeviceInfo = Parameters<Parameters<typeof findDevices>[2]>[0];

/** HEOS splits the player's model ("Marantz NA6006") into its maker and model. */
export const isNa6006 = (d: DeviceInfo): boolean => d.manufacturer.includes('marantz') && /\bna-?6006\b/.test(d.model);

/** The first NA6006 among the HEOS players, for a card that names none. */
export const defaultPlayer = (h: HomeAssistant): string | undefined => findDevices(h, PLATFORMS, isNa6006)[0];

/** Every HEOS player's media player but `me`, by name: what the player can group with. */
export function heosPlayers(h: HomeAssistant, me: string | undefined, nameOf: (id: string) => string): string[] {
  return Object.values(h.entities ?? {})
    .filter((r) => r.platform === 'heos' && r.entity_id.startsWith('media_player.') && r.entity_id !== me && h.states[r.entity_id])
    .map((r) => r.entity_id)
    .sort((a, b) => nameOf(a).localeCompare(nameOf(b)));
}
