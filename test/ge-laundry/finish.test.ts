// The GE washer's and dryer's finishes: which one a model number names, the card's option over it, and
// the table's colours (white as it was; the coloured ones dark-drawered and printed white).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FINISHES, FINISH_IDS, finishFromModel, resolveFinish } from '../../src/cards/ge-laundry/finish';

test('the model number names the finish by its last two letters', () => {
  const cases: Array<[string, string]> = [
    ['GFW650SSNWW', 'white'],
    ['GFD65GSSNWW', 'white'],
    ['GFD65ESSNWW', 'white'],
    ['GFW650SPNSN', 'satin_nickel'],
    ['GFD65GSPNSN', 'satin_nickel'],
    ['GFW550SPRRS', 'sapphire_blue'],
    ['GFD55GSPRRS', 'sapphire_blue'],
    ['GFW850SPNRS', 'sapphire_blue'],
    ['GFW850SPNDG', 'diamond_gray'],
    ['GFW655SPVDS', 'carbon_graphite'],
    ['PFW955SPWGN', 'jade_green'],
    // GE's top loaders: white with a silver backsplash
    ['GTW465ASNWS', 'white'],
  ];
  for (const [model, want] of cases) assert.equal(finishFromModel(model), want, model);
});

test("a rating plate's revision digit, spaces and case make no difference", () => {
  assert.equal(finishFromModel('GFW650SSN0WW'), 'white');
  assert.equal(finishFromModel('GFW650SPN1SN'), 'satin_nickel');
  assert.equal(finishFromModel(' gfw550sprrs '), 'sapphire_blue');
  assert.equal(finishFromModel('GFD65GSPN-SN'), 'satin_nickel');
});

test('anything that is not a GE model number names no finish', () => {
  for (const m of [undefined, null, '', 'Washer', 'WASHERS', 'GE Dryer', 'Front load dryer', 'GTW465ASNMC', '650SN']) {
    assert.equal(finishFromModel(m), undefined, String(m));
  }
});

test("the card's option wins over the model number, by id, GE's name or its code", () => {
  assert.equal(resolveFinish('sapphire_blue', 'GFW650SSNWW').id, 'sapphire_blue');
  assert.equal(resolveFinish('Carbon Graphite', 'GFW650SSNWW').id, 'carbon_graphite');
  assert.equal(resolveFinish('diamond-gray').id, 'diamond_gray');
  assert.equal(resolveFinish('GN', 'GFW650SSNWW').id, 'jade_green');
  assert.equal(resolveFinish('white', 'GFW650SPNSN').id, 'white');
});

test('auto, empty or unknown options read the model number; without one it is white', () => {
  assert.equal(resolveFinish('auto', 'GFW650SPNSN').id, 'satin_nickel');
  assert.equal(resolveFinish(undefined, 'GFD55GSPRRS').id, 'sapphire_blue');
  assert.equal(resolveFinish('', 'GFW655SPVDS').id, 'carbon_graphite');
  assert.equal(resolveFinish('purple', 'PFW955SPWGN').id, 'jade_green');
  assert.equal(resolveFinish(42, 'GFW850SPNDG').id, 'diamond_gray');
  assert.equal(resolveFinish(undefined).id, 'white');
  assert.equal(resolveFinish(undefined, 'Washer').id, 'white');
  // the device's model, else its model id
  assert.equal(resolveFinish(undefined, null, 'GFW650SPNSN').id, 'satin_nickel');
  assert.equal(resolveFinish(undefined, 'GE Washer', 'GFD65GSPNSN').id, 'satin_nickel');
});

test("each of GE's codes belongs to one finish", () => {
  const codes = FINISH_IDS.flatMap((id) => FINISHES[id].codes);
  assert.equal(new Set(codes).size, codes.length);
  for (const id of FINISH_IDS) assert.equal(FINISHES[id].id, id);
});

test('white is painted as it always was', () => {
  const w = FINISHES.white;
  assert.deepEqual(w.paint, [0.86, 0.865, 0.87]);
  assert.equal(w.gloss, 1);
  assert.equal(w.print, 'dark');
  assert.equal(w.drawer, undefined);
});

test('the coloured finishes: white print, a drawer darker than the paint, and their colours', () => {
  for (const id of FINISH_IDS.filter((f) => f !== 'white')) {
    const f = FINISHES[id];
    assert.equal(f.print, 'light', id);
    assert.ok(f.gloss > 0 && f.gloss < 1, id);
    assert.ok(f.drawer, id);
    for (let i = 0; i < 3; i++) {
      assert.ok(f.paint[i] > 0 && f.paint[i] < FINISHES.white.paint[i], `${id} paint`);
      assert.ok(f.drawer![i] < f.paint[i], `${id} drawer`);
    }
  }
  const [r, g, b] = [0, 1, 2];
  const p = (id: keyof typeof FINISHES) => FINISHES[id].paint;
  // Satin Nickel a warm gray; Sapphire Blue blue; Jade Green green; the grays neutral, Diamond Gray the lighter
  assert.ok(p('satin_nickel')[r] > p('satin_nickel')[g] && p('satin_nickel')[g] > p('satin_nickel')[b]);
  assert.ok(p('sapphire_blue')[b] > p('sapphire_blue')[g] * 1.3);
  assert.ok(p('jade_green')[g] > p('jade_green')[r] * 1.2 && p('jade_green')[g] > p('jade_green')[b] * 1.1);
  for (const id of ['diamond_gray', 'carbon_graphite'] as const) assert.ok(Math.abs(p(id)[r] - p(id)[b]) < 0.05 * p(id)[g], id);
  assert.ok(p('diamond_gray')[g] > p('carbon_graphite')[g]);
});
