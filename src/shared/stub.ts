import { findDevices } from './discovery';
import type { HomeAssistant } from '../ha-types';

type DeviceTest = Parameters<typeof findDevices>[2];

/**
 * getStubConfig helper: bind to the first matching device so the card works
 * straight from the card picker; otherwise fall back to the simulated demo.
 */
export function stubFor(hass: HomeAssistant | undefined, platforms: string[], test: DeviceTest): Record<string, unknown> {
  try {
    if (hass?.entities && hass?.devices) {
      const ids = findDevices(hass, platforms, test);
      if (ids.length) return { device: ids[0] };
    }
  } catch {
    /* fall through to demo */
  }
  return { demo: true };
}
