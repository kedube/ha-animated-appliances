/**
 * GE's finishes for these machines, and how the card paints each.
 *
 * GE sells the same cabinet in several colours, named by the last two letters
 * of the model number: GFW650SSNWW is white, GFW650SPNSN Satin Nickel. On
 * the GFW650 and GFD65 (and GE's GFW550/GFD55 and GFW655 on the same cabinet)
 * the colour covers everything painted: the front, the sides, the door well
 * and the console. The doors, the knob, the display and the badges are the
 * same in every colour. On the coloured machines the console's print is white
 * and the washer's SmartDispense drawer is a dark smoked plastic. GE's premium
 * lines (GFW850, Profile) pair some colours with a black console instead; the
 * card keeps the GFW650's.
 *
 * Each colour is measured on GE's front pictures of a machine in it, on the
 * front panel, the console and the drawer, against the white machine's on
 * GE's pictures of it, and fitted so the card's renders stand in the same
 * relation to its white machine. GE lights its pictures in a dark studio; in
 * the card's bright room a dark paint at full gloss reflects so much of the
 * ceiling that it greys out, so the coloured paints reflect a quarter as much
 * (white keeps its full gloss). The pictures were only measured; none of them
 * ships with the card.
 */
import { msg } from '../../i18n';

export type FinishId = 'white' | 'satin_nickel' | 'sapphire_blue' | 'diamond_gray' | 'carbon_graphite' | 'jade_green';

export interface Finish {
  id: FinishId;
  /** GE's name for it. */
  name: string;
  /** The last two letters of GE's model numbers in this finish. */
  codes: readonly string[];
  /** The paint's colour (linear albedo) and how much of the room it reflects (1: a full gloss). */
  paint: readonly [number, number, number];
  gloss: number;
  /** The console's print: dark on the white machine, white on the coloured ones (as GE prints it). */
  print: 'dark' | 'light';
  /** The washer's drawer front, where it isn't painted like the console: a smoked plastic (its colour, linear). */
  drawer?: readonly [number, number, number];
}

export const FINISHES: Record<FinishId, Finish> = {
  white: { id: 'white', name: msg('White'), codes: ['WW', 'WS'], paint: [0.86, 0.865, 0.87], gloss: 1, print: 'dark' },
  satin_nickel: { id: 'satin_nickel', name: msg('Satin Nickel'), codes: ['SN'], paint: [0.1612, 0.1555, 0.1435], gloss: 0.25, print: 'light', drawer: [0.081, 0.0771, 0.07] },
  sapphire_blue: { id: 'sapphire_blue', name: msg('Sapphire Blue'), codes: ['RS'], paint: [0.0272, 0.0294, 0.0418], gloss: 0.25, print: 'light', drawer: [0.002, 0.003, 0.013] },
  diamond_gray: { id: 'diamond_gray', name: msg('Diamond Gray'), codes: ['DG'], paint: [0.0854, 0.0832, 0.0841], gloss: 0.25, print: 'light', drawer: [0.0466, 0.0454, 0.0462] },
  carbon_graphite: { id: 'carbon_graphite', name: msg('Carbon Graphite'), codes: ['DS'], paint: [0.0631, 0.0635, 0.0631], gloss: 0.25, print: 'light', drawer: [0.0278, 0.028, 0.0278] },
  jade_green: { id: 'jade_green', name: msg('Jade Green'), codes: ['GN'], paint: [0.0322, 0.0421, 0.035], gloss: 0.25, print: 'light', drawer: [0.0092, 0.0144, 0.0106] },
};

export const FINISH_IDS = Object.keys(FINISHES) as FinishId[];

/**
 * The finish a GE model number names, if it names one: its last two letters
 * (GFW650SSNWW, or GFW650SSN0WW as the rating plate gives it, is white;
 * GFD65GSPNSN Satin Nickel; PFW955SPWGN Jade Green).
 */
export function finishFromModel(model?: string | null): FinishId | undefined {
  const m = /^[A-Z]{1,4}\d{2,4}[A-Z0-9]*?([A-Z]{2})$/.exec(
    String(model ?? '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, ''),
  );
  if (!m) return undefined;
  return FINISH_IDS.find((id) => FINISHES[id].codes.includes(m[1]));
}

/**
 * The finish to paint: the card's `finish` option (an id such as
 * `sapphire_blue`, GE's name, or its two-letter code), else the one the
 * first of the model numbers to name one names, else white.
 */
export function resolveFinish(option: unknown, ...models: Array<string | null | undefined>): Finish {
  if (typeof option === 'string' && option.trim() && option.trim().toLowerCase() !== 'auto') {
    const id = option.trim().toLowerCase().replace(/[\s-]+/g, '_');
    if (id in FINISHES) return FINISHES[id as FinishId];
    const code = option.trim().toUpperCase();
    const byCode = FINISH_IDS.find((f) => FINISHES[f].codes.includes(code));
    if (byCode) return FINISHES[byCode];
  }
  for (const m of models) {
    const id = finishFromModel(m);
    if (id) return FINISHES[id];
  }
  return FINISHES.white;
}
