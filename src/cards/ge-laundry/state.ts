import { t } from '../../i18n';
import { KNOB_CYCLES, type Kind } from './model';

/**
 * What the GE Home (SmartHQ) integration's entities say a washer or dryer is
 * doing, and what that looks like: the phase, what the drum does, whether
 * there are clothes in it and whether they've been left there, what the
 * display lights.
 *
 * The integration (ge_home) names its entities after the appliance's
 * identifier (serial number or MAC) and the ERD each reads, title-cased:
 * "D123456K Laundry Machine State" → sensor.d123456k_laundry_machine_state.
 * It sets no translation keys, so roles are found by those suffixes. Values
 * are the integration's strings (gehomesdk's stringify): Machine State is
 * Off, Standby, Run, Paused, Finished, Delay Run, Delay Paused, Drain Timeout,
 * Commissioning, Bulk Flush, Clean Speak or ---; Sub Cycle is Fill, Soak,
 * Wash, Rinse, Spin, Drain, Extra Spin, Extra Rinse, Tumble, Load Size
 * Detection, Drying, Mist Steam, Cool Down, Extended Tumble, Damp, Air Fluff
 * or ---; Time Remaining is a duration (seconds from the appliance, shown in
 * minutes), Delay Time Remaining too (shown in hours).
 */

export type Phase =
  /** Not found or unavailable. */
  | 'none'
  /** Off: the display dark. */
  | 'off'
  /** On (the display awake), a cycle picked, not started. */
  | 'standby'
  /** Delay Run: counting down to start, or armed for a remote start ("AP"). */
  | 'delay'
  | 'running'
  /** Paused (Delay Paused too). */
  | 'paused'
  /** The cycle's done. */
  | 'finished'
  /** Commissioning (Wi-Fi pairing), Bulk Flush, Clean Speak, Drain Timeout. */
  | 'service';

/** What the drum does. */
export type Activity =
  | 'still'
  /** Load size detection: slow turns one way. */
  | 'sense'
  /** Washer: water coming in, the load turned now and then. */
  | 'fill'
  /** Washer: lying in the water, an occasional turn. */
  | 'soak'
  /** Washer: tumbled through the water, back and forth. */
  | 'wash'
  | 'rinse'
  /** Washer: the water pumped out, tumbling slowly. */
  | 'drain'
  /** Washer: spun hard, the load pressed to the drum. */
  | 'spin'
  /** Dryer: tumbling (drying, damp, air fluff). */
  | 'tumble'
  /** Dryer: tumbling through the steam it mists in. */
  | 'steam'
  /** Dryer: tumbling without heat at the end. */
  | 'cool'
  /** After the cycle: Tumble Care (washer) or Wrinkle Care (dryer) turns the load now and then. */
  | 'care'
  /** Washer: UltraFresh Vent, the empty drum turned slowly now and then. */
  | 'vent';

/** The washer's cycle status lights, and the dryer's. */
export type WasherStep = 'fill' | 'wash' | 'rinse' | 'spin';
export type DryerStep = 'sense' | 'drying' | 'damp' | 'cool';

/** The readings the card takes from the entities (undefined: no such entity, or unavailable). */
export interface Readings {
  machine?: string;
  cycle?: string;
  sub?: string;
  /** Seconds. */
  remaining?: number;
  delay?: number;
  end?: boolean;
  /** Open. */
  door?: boolean;
  /** The washer's door lock (on: locked). */
  locked?: boolean;
  /** Remote start enabled. */
  remote?: boolean;
  /** The washer's Tumble Care, the dryer's Wrinkle Care (extended tumble) selected. */
  care?: boolean;
  /** When each last changed (ms since the epoch). */
  machineSince?: number;
  subSince?: number;
  endSince?: number;
  doorSince?: number;
  /**
   * From Home Assistant's history (history.ts), undefined without it: when the last run ended, the
   * cycle it ran, and how many times the door has opened since (undefined if the door isn't recorded).
   */
  lastEnd?: number;
  lastCycle?: string;
  openedSince?: number;
}

export interface LaundryState {
  kind: Kind;
  phase: Phase;
  activity: Activity;
  /** Its status light lit (Fill, Wash…; Sense, Drying…). */
  step?: WasherStep | DryerStep;
  /** The water in the drum, by what the washer's doing (fill, wash… in water; drain leaving; spin none). */
  water: 'none' | 'filling' | 'full' | 'draining';
  /** When the current sub-cycle began (ms), for the fill and drain to rise and fall. */
  stepSince?: number;
  /** Clothes in the drum (as best the entities tell). */
  loaded: boolean;
  /** The cycle's done and the door's stayed shut since: the clothes are sitting in it. Since when (ms). */
  unattended?: number;
  /** When the cycle finished (ms), if it's finished. */
  finishedAt?: number;
  /** The door open; locked (washer). */
  open: boolean;
  locked: boolean;
  /** The door's light: on for five minutes after the door opens. */
  lamp: boolean;
  /** Seconds left in the cycle, and of the delay. */
  remaining?: number;
  delay?: number;
  /** Armed for a remote start. */
  remote: boolean;
  /** The cycle as the integration names it, and the knob position that selects it (index into KNOB_CYCLES). */
  cycle?: string;
  knob?: number;
  /** The cycle's a cleaning one (no clothes): Self Clean, Basket Clean, UltraFresh Vent. */
  cleaning: boolean;
  /** A steam cycle (the dryer's Steam Refresh, Dewrinkle, Sanitize). */
  steamCycle: boolean;
}

const lc = (s: string | undefined) => (s ?? '').trim().toLowerCase();

/** A state Home Assistant can't read (the entity's there, its value isn't). */
const NA = new Set(['', 'unknown', 'unavailable', '---', 'none', 'n/a']);
export const known = (s: string | undefined): s is string => !NA.has(lc(s));

/** The integration's Machine State as a phase. */
export function phaseOf(machine: string | undefined, end?: boolean): Phase {
  const m = lc(machine);
  if (m === 'unavailable' || m === 'unknown' || (!m && !end)) return 'none';
  if (m === 'run') return 'running';
  if (m === 'paused' || m === 'delay paused') return 'paused';
  if (m === 'delay run') return 'delay';
  if (m === 'finished') return 'finished';
  if (m === 'drain timeout' || m === 'commissioning' || m === 'bulk flush' || m === 'clean speak') return 'service';
  // End of Cycle stays on (until the door opens) after the machine goes back to standby or off
  if (end) return 'finished';
  if (m === 'standby') return 'standby';
  if (m === 'off') return 'off';
  return '---' === m ? 'standby' : 'off';
}

/** Cycles that clean the machine (nothing in the drum). */
const CLEANING = /\b(self clean|basket clean|tub clean|drum clean|ultra ?fresh vent|smart vent)\b/;
const STEAM = /steam|dewrinkle|refresh|sanitize/;

/** The knob position whose cycle the integration's cycle name means. */
export function knobFor(kind: Kind, cycle: string | undefined): number | undefined {
  const c = lc(cycle);
  if (!known(c)) return undefined;
  const list = KNOB_CYCLES[kind];
  // the whole name first, then the knob's names found in it ("Steam Dewrinkle" is DEWRINKLE)
  let i = list.findIndex((k) => k.match.includes(c));
  if (i >= 0) return i;
  i = list.findIndex((k) => k.match.some((m) => c.includes(m)));
  return i >= 0 ? i : undefined;
}

/** The sub-cycle as what the drum does, and the status light it lights. */
function stepOf(kind: Kind, sub: string | undefined, cycle: string): { activity: Activity; step?: WasherStep | DryerStep } {
  const s = lc(sub);
  if (kind === 'washer') {
    if (/ultra ?fresh vent/.test(cycle)) return { activity: 'vent' };
    switch (s) {
      case 'fill':
        return { activity: 'fill', step: 'fill' };
      case 'soak':
        return { activity: 'soak', step: 'wash' };
      case 'wash':
        return { activity: 'wash', step: 'wash' };
      case 'rinse':
      case 'extra rinse':
        return { activity: 'rinse', step: 'rinse' };
      case 'drain':
        return { activity: 'drain', step: 'spin' };
      case 'spin':
      case 'extra spin':
        return { activity: 'spin', step: 'spin' };
      case 'tumble':
        return { activity: 'care' };
      case 'load size detection':
        return { activity: 'sense', step: 'fill' };
      default:
        return { activity: 'wash', step: 'wash' };
    }
  }
  switch (s) {
    case 'load size detection':
      return { activity: 'sense', step: 'sense' };
    case 'mist steam':
      return { activity: 'steam', step: 'drying' };
    case 'cool down':
      return { activity: 'cool', step: 'cool' };
    case 'damp':
      return { activity: 'tumble', step: 'damp' };
    case 'extended tumble':
      return { activity: 'care' };
    default:
      return { activity: 'tumble', step: 'drying' };
  }
}

/** How long after the cycle each machine's care tumbling runs: the washer's Tumble Care (from 10 minutes after, up to 8 hours), the dryer's Wrinkle Care (an hour). */
const CARE: Record<Kind, [number, number]> = { washer: [10 * 60e3, 8 * 3600e3], dryer: [0, 60 * 60e3] };
/** The drum light stays on this long after the door opens. */
const LAMP_MS = 5 * 60e3;

export function interpret(kind: Kind, r: Readings, now: number): LaundryState {
  const phase = phaseOf(r.machine, r.end);
  const cycle = known(r.cycle) ? r.cycle : undefined;
  const c = lc(cycle);
  const cleaning = CLEANING.test(c);
  const open = r.door === true;
  const locked = r.locked === true;
  const base: LaundryState = {
    kind,
    phase,
    activity: 'still',
    water: 'none',
    loaded: false,
    open,
    locked,
    lamp: open && (r.doorSince === undefined || now - r.doorSince < LAMP_MS),
    remaining: r.remaining !== undefined && r.remaining >= 0 ? r.remaining : undefined,
    delay: r.delay !== undefined && r.delay > 0 ? r.delay : undefined,
    remote: r.remote === true,
    cycle,
    knob: knobFor(kind, cycle),
    cleaning,
    steamCycle: kind === 'dryer' && STEAM.test(c),
  };
  if ((phase === 'off' || phase === 'standby') && r.lastEnd !== undefined && r.openedSince !== undefined) {
    // switched itself off (or back to standby) after a cycle: the history says whether the clothes are
    // still in it (the door not opened since) or being taken out (open for the first time since)
    const was = known(r.lastCycle) ? r.lastCycle : undefined;
    const left = !open && r.openedSince === 0;
    const unloading = open && r.openedSince === 1;
    if (!CLEANING.test(lc(was)) && (left || unloading)) {
      const shown = cycle ?? was;
      return { ...base, cycle: shown, knob: knobFor(kind, shown), loaded: true, unattended: left ? r.lastEnd : undefined, finishedAt: r.lastEnd };
    }
  }
  if (phase === 'none' || phase === 'off' || phase === 'standby' || phase === 'service') {
    // no cycle under way: nothing says what's in the drum, so it's shown empty
    return base;
  }
  if (phase === 'delay') return { ...base, loaded: !cleaning };
  if (phase === 'finished') {
    // when it finished: the history's end of the run (a restart moves the states' last changes), else End of Cycle's
    const at = r.lastEnd ?? (r.end && r.endSince !== undefined ? r.endSince : r.machineSince);
    // opened since it finished: being unloaded while open (the first time), empty once it's shut again
    const opened = r.openedSince !== undefined ? r.openedSince > 0 : at !== undefined && r.doorSince !== undefined && r.doorSince > at;
    const left = !open && !opened;
    const unloading = open && (r.openedSince === undefined || r.openedSince <= 1);
    const loaded = !cleaning && (unloading || left);
    const since = at !== undefined ? now - at : 0;
    const [from, to] = CARE[kind];
    const care = left && loaded && r.care === true && since >= from && since < to;
    // the washer's Tumble Care shows as its own sub-cycle on some models
    const subCare = left && loaded && lc(r.sub) === (kind === 'washer' ? 'tumble' : 'extended tumble');
    return {
      ...base,
      loaded,
      activity: care || subCare ? 'care' : 'still',
      unattended: left && loaded ? (at ?? now) : undefined,
      finishedAt: at,
    };
  }
  const { activity, step } = stepOf(kind, r.sub, c);
  const water: LaundryState['water'] =
    kind !== 'washer' || activity === 'vent'
      ? 'none'
      : activity === 'fill'
        ? 'filling'
        : activity === 'drain'
          ? 'draining'
          : activity === 'spin' || activity === 'sense' || activity === 'care'
            ? 'none'
            : 'full';
  return {
    ...base,
    loaded: !cleaning,
    activity: phase === 'paused' ? 'still' : activity,
    step,
    water,
    stepSince: r.subSince,
  };
}

// ---- reading the entities ----------------------------------------------------------------------------

/** Seconds in one of a duration sensor's units (Home Assistant converts to the unit the user picks). */
const UNIT_S: Record<string, number> = { s: 1, sec: 1, min: 60, h: 3600, hr: 3600, d: 86400, ms: 0.001 };

/** A duration sensor's state in seconds. */
export function seconds(state: string | undefined, unit: string | undefined): number | undefined {
  if (state === undefined) return undefined;
  // the text form ("0:42:00"): before parseFloat, which would read it as 0
  const m = /^(\d+):(\d\d)(?::(\d\d))?$/.exec(state.trim());
  if (m) return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3] ?? 0);
  const n = Number(state.trim());
  if (state.trim() === '' || !Number.isFinite(n)) return lc(state) === 'off' ? 0 : undefined;
  return n * (UNIT_S[lc(unit) || 's'] ?? 1);
}

/** H:MM, as the display shows it (a blank hour under one hour, as GE's does: " :42"). */
export function clock(s: number): { h: string; mm: string } {
  const m = Math.max(0, Math.ceil(s / 60));
  const h = Math.floor(m / 60);
  return { h: h > 0 ? String(Math.min(9, h)) : '', mm: String(h > 9 ? 59 : m % 60).padStart(2, '0') };
}

/** "1 h 05 min", "42 min", "under a minute". */
export function minutesText(s: number | undefined): string {
  if (s === undefined) return '';
  const m = Math.ceil(s / 60);
  if (m < 1) return t('under a minute');
  const h = Math.floor(m / 60);
  return h ? t('{h} h {mm} min', { h, mm: String(m % 60).padStart(2, '0') }) : t('{m} min', { m });
}

/** "2 h 15 min ago" style age, for how long a load's been left. */
export function ageText(ms: number): string {
  const m = Math.max(0, Math.floor(ms / 60000));
  if (m < 1) return t('just now');
  if (m < 60) return t('{m} min', { m });
  const h = Math.floor(m / 60);
  if (h < 24) return m % 60 ? t('{h} h {m} min', { h, m: m % 60 }) : t('{h} h', { h });
  const d = Math.floor(h / 24);
  return h % 24 ? t('{d} d {h} h', { d, h: h % 24 }) : t('{d} d', { d });
}

/** "5 min ago", or "just now" (not "just now ago"). */
export function agoText(ms: number): string {
  return ms < 60000 ? t('just now') : t('{age} ago', { age: ageText(ms) });
}

/** The integration's title-cased names in sentence case ("Normal Or Mixed Load" → "Normal or mixed load"). */
export function sentenceCase(s: string): string {
  const w = s.trim().split(/\s+/);
  return w.map((x, i) => (i === 0 ? x : /^[A-Z0-9]{2,}$/.test(x) ? x : x.toLowerCase())).join(' ');
}
