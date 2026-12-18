// What the Bambu Lab card shows printing: the toy a job's name picks, the configured shape, and how wide each
// toy is where the nozzle is (for the toolhead's moves).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PRINT_SHAPES, TOYS, TOY_THUMBS, printShape, toyFor, toyHalfWidth } from '../../src/cards/bambu/toys';

test('a job named for a toy gets that toy', () => {
  assert.equal(toyFor('rocket_v2'), 'rocket');
  assert.equal(toyFor('Spaceship nose cone'), 'rocket');
  assert.equal(toyFor('Cat planter'), 'cat');
  assert.equal(toyFor('kitten.3mf'), 'cat');
  assert.equal(toyFor('Castle keep'), 'castle');
  assert.equal(toyFor('rook'), 'castle');
  assert.equal(toyFor('robot arm'), 'robot');
  assert.equal(toyFor('Bot'), 'robot');
});

test('a word only inside another word does not pick a toy', () => {
  // (each of these picks by its name's hash, which isn't the toy the buried word would ask for)
  assert.notEqual(toyFor('catalog holder'), 'cat');
  assert.notEqual(toyFor('location tag'), 'cat');
  assert.notEqual(toyFor('bottle opener'), 'robot');
});

test('any other job gets one of the toys, the same one every time', () => {
  for (const name of ['plate_1', 'Benchy', 'bracket', 'Twisted hex vase', 'phone stand']) {
    assert.ok(TOYS.includes(toyFor(name)));
    assert.equal(toyFor(name), toyFor(name));
    assert.equal(toyFor(name.toUpperCase()), toyFor(name));
  }
  // and jobs spread over all four
  const picked = new Set(Array.from({ length: 40 }, (_, i) => toyFor(`part_${i}`)));
  assert.equal(picked.size, TOYS.length);
  // with no name at all, the rocket
  assert.equal(toyFor(undefined), 'rocket');
  assert.equal(toyFor('  '), 'rocket');
});

test('print_shape sets the shape; auto, or anything else, leaves it to the job', () => {
  assert.equal(printShape('vase', 'rocket_v2'), 'vase');
  assert.equal(printShape('robot', 'Cat planter'), 'robot');
  assert.equal(printShape('auto', 'Cat planter'), 'cat');
  assert.equal(printShape('teapot', 'Cat planter'), 'cat');
  assert.equal(printShape(undefined, 'Castle'), 'castle');
});

test('each toy stays within the plate the shader allows it, and the rocket narrows to its nose', () => {
  for (const toy of TOYS)
    for (let i = 0; i <= 100; i++) {
      const w = toyHalfWidth(toy, i / 100);
      assert.ok(w > 0 && w <= 0.34, `${toy} at ${i} %: ${w}`);
    }
  assert.ok(toyHalfWidth('rocket', 0.05) > toyHalfWidth('rocket', 0.5));
  assert.ok(toyHalfWidth('rocket', 0.99) < 0.05);
});

test('every toy has a thumbnail for the touchscreen, and the shapes are the toys and the vase', () => {
  for (const toy of TOYS) assert.match(TOY_THUMBS[toy], /^M[\d. ]+.*Z$/);
  assert.deepEqual([...PRINT_SHAPES], ['rocket', 'cat', 'castle', 'robot', 'vase']);
});
