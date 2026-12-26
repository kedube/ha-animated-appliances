/**
 * The number-wheel index: four wheels counting hundreds of cubic feet (CCF), with "00" printed after them.
 * Positions are in digits: 6 shows a 6 squarely in the window, 6.5 is halfway from the 6 to the 7.
 */

/** How far into each 100 ft³ the right-hand wheel starts to roll over, and how far it has crept by then. */
const REST = 0.6;
const CREEP = 0.12;

/**
 * Where the right-hand wheel stands for a fraction of its digit. It creeps for most of the 100 ft³ and rolls
 * over in the last part, so the number in the window can be read, and is the digit reached, most of the time.
 */
export function roll(f: number): number {
  if (f <= REST) return (f / REST) * CREEP;
  const k = (f - REST) / (1 - REST);
  return CREEP + (1 - CREEP) * k * k * (3 - 2 * k);
}

/** The four wheels' positions for a register in cubic feet, left to right. A wheel turns the next as it goes from 9 to 0. */
export function wheels(cubicFeet: number): [number, number, number, number] {
  const ccf = (((cubicFeet / 100) % 10_000) + 10_000) % 10_000;
  let n = Math.floor(ccf);
  let carry = roll(ccf - n);
  const out: number[] = [];
  for (let i = 0; i < 4; i++) {
    const digit = n % 10;
    out.unshift(digit + carry);
    if (digit !== 9) carry = 0;
    n = Math.floor(n / 10);
  }
  return out as [number, number, number, number];
}

/** Whether going between two registers moves the wheels enough to see (a third of a digit). */
export function wheelsMove(from: number, to: number): boolean {
  const at = (cf: number) => Math.floor(cf / 100) + roll(cf / 100 - Math.floor(cf / 100));
  return Math.abs(at(to) - at(from)) >= 1 / 3;
}
