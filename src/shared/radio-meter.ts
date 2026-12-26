/**
 * Utility meters that broadcast their reading, as the ESP32 SDR meter reader publishes them to Home Assistant
 * over MQTT (github.com/kedube/esp32-sdr-meter). Each meter is a device by the name chosen on the board's web
 * page (manufacturer "ESP32 SDR Meter", its radio's ID for a serial number) with:
 *
 *   the reading      in the unit chosen there, with the message in its attributes: value, raw (the bare
 *                    count), protocol, meter_id, endpoint_type, last_seen, and the flags a Neptune sends
 *   ID, Last seen    the radio's ID, and when it was last heard
 *   Leak warning     Neptune only: on while the message's leak_now isn't 0
 *
 * Before version 0.4.0 they were all on the board's own device, "SDR Meter Reader", as "<name>", "<name> ID"
 * and "<name> leak", without Last seen. Either way an unchanged reading is published again every five
 * minutes, for as long as the meter is heard.
 */
import type { HassEntity, HomeAssistant } from '../ha-types';
import { isAvailable } from '../ha-types';

/** What a meter counts, by its sensor's device class. */
export type MeterKind = 'energy' | 'gas' | 'water';

/** Not heard for this long, though it's published again every five minutes: its use now isn't known. */
export const QUIET_MS = 16 * 60_000;

const deviceOf = (h: HomeAssistant, entityId: string | undefined) => (entityId ? h.devices?.[h.entities?.[entityId]?.device_id ?? ''] : undefined);

/** Whether a sensor counts up a total of this kind. */
function isTotal(e: HassEntity | undefined, kind: MeterKind): boolean {
  return !!e && e.entity_id.startsWith('sensor.') && e.attributes.device_class === kind && /^total/.test(String(e.attributes.state_class ?? ''));
}

/** Whether an entity is a meter's own running total, rather than what the utility says of it. */
export function isReading(h: HomeAssistant, entityId: string | undefined, kind: MeterKind): boolean {
  return !!entityId && isTotal(h.states[entityId], kind) && h.entities?.[entityId]?.platform !== 'national_grid_us';
}

/** Whether a sensor is one of the board's readings: its message says so, or its device while it's unavailable. */
export function isBoardReading(h: HomeAssistant, e: HassEntity | undefined): boolean {
  if (!e) return false;
  const a = e.attributes;
  if (a.meter_id !== undefined && a.raw !== undefined && a.protocol !== undefined) return true;
  return !!deviceOf(h, e.entity_id)?.identifiers?.some((i) => /^sdrmeter_/i.test(String(i[1] ?? '')));
}

/**
 * The sensor with a meter's reading: the one on the device picked for the card, if that's a meter some program
 * publishes over MQTT, else the first of the board's (one that's reporting before one that isn't).
 */
export function findReading(h: HomeAssistant, kind: MeterKind, picked?: string): string | undefined {
  const totals = Object.values(h.entities ?? {})
    .filter((r) => r.platform === 'mqtt' && isTotal(h.states[r.entity_id], kind))
    .map((r) => r.entity_id);
  const own = picked ? totals.filter((id) => h.entities[id].device_id === picked) : [];
  const ids = own.length ? own : totals.filter((id) => isBoardReading(h, h.states[id]));
  return ids.find((id) => isAvailable(h.states[id])) ?? ids[0];
}

/**
 * The ID a meter's radio sends: the message's own, or the one the program that hears it gives the meter's device
 * (rtlamr2mqtt in its serial number, amr2mqtt in its identifier, rtl_433 at the end of its name).
 */
export function meterId(h: HomeAssistant, entityId: string | undefined): string | undefined {
  const whole = (v: unknown) => /^\d{4,10}$/.exec(String(v ?? '').trim())?.[0];
  const own = whole(entityId && h.states[entityId]?.attributes.meter_id);
  if (own) return own;
  const d = deviceOf(h, entityId);
  if (!d || h.entities[entityId!].platform !== 'mqtt') return undefined;
  const end = (v: unknown) => /(?:^|\D)(\d{6,10})$/.exec(String(v ?? ''))?.[1];
  return whole(d.serial_number) ?? d.identifiers?.map((i) => end(i[1])).find(Boolean) ?? end(d.name);
}

/** The sensor that says the same ID, to open when it's tapped. */
export function meterIdEntity(h: HomeAssistant, entityId: string | undefined): string | undefined {
  const id = meterId(h, entityId);
  const device = entityId ? h.entities?.[entityId]?.device_id : undefined;
  if (!id || !device) return undefined;
  return Object.values(h.entities).find((r) => r.device_id === device && r.entity_id !== entityId && r.entity_id.startsWith('sensor.') && h.states[r.entity_id]?.state === id)?.entity_id;
}

/** Whether a device is the board itself, rather than one of its meters. */
export function isBoard(h: HomeAssistant, deviceId: string | undefined): boolean {
  return !!deviceId && !!h.devices?.[deviceId]?.identifiers?.some((i) => /^sdrmeter_[0-9a-f]+$/i.test(String(i[1] ?? '')));
}

/** The name of a meter a program publishes over MQTT: its device's, or its sensor's own where the device is the board. */
export function meterName(h: HomeAssistant, entityId: string | undefined): string | undefined {
  const d = deviceOf(h, entityId);
  if (!d || h.entities[entityId!].platform !== 'mqtt') return undefined;
  if (!isBoard(h, d.id)) return d.name_by_user || d.name || undefined;
  const full = String(h.states[entityId!]?.attributes.friendly_name ?? '');
  const board = `${d.name_by_user || d.name || ''} `;
  return h.entities[entityId!].name || (full.startsWith(board) ? full.slice(board.length) : full) || undefined;
}

/** When a meter was last heard: what its Last seen sensor says, or the board's last message. */
export function heardAt(h: HomeAssistant, reading: HassEntity | undefined, lastSeen?: string): Date | undefined {
  const at = Date.parse(lastSeen ?? '');
  if (Number.isFinite(at)) return new Date(at);
  if (!isAvailable(reading) || !isBoardReading(h, reading)) return undefined;
  const ms = Date.parse(reading.last_updated);
  return Number.isFinite(ms) ? new Date(ms) : undefined;
}
