// How the Marantz NA6006 card finds its player among the HEOS integration's devices, tells favorites from inputs,
// and works out what the player's display shows.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DemoHass, type DemoFixture } from '../../src/shared/demo';
import { defaultPlayer, heosPlayers } from '../../src/cards/marantz/discovery';
import { displayFor, inputName, isInput } from '../../src/cards/marantz/display';
import { NA, NA_REFS, STAGE_CAM, VB, Z_FRONT, Z_REAR } from '../../src/cards/marantz/model';
import { project, type V3 } from '../../src/shared/space';
import {
  STUDY_PLAYER,
  NA6006_DEVICE,
  NA6006_PLAYER,
  NA_FAVORITES,
  NA_INPUTS,
  NA_QUEUE,
  heosIdleAttrs,
  heosInputAttrs,
  heosStationAttrs,
  heosTrackAttrs,
  marantzFixture,
} from '../../src/cards/marantz/fixture';

test('the NA6006 is found among the HEOS players, the Denon speaker is not', () => {
  const h = new DemoHass().add(marantzFixture()).snapshot();
  assert.equal(defaultPlayer(h), NA6006_DEVICE);
  assert.deepEqual(
    heosPlayers(h, NA6006_PLAYER, (id) => id),
    [STUDY_PLAYER],
  );
});

test('renamed in Home Assistant, it is still found by its model; another integration’s Marantz is not', () => {
  const fx = marantzFixture();
  fx.device = { ...fx.device, name_by_user: 'Hi-fi' };
  assert.equal(defaultPlayer(new DemoHass().add(fx).snapshot()), NA6006_DEVICE);
  const dlna: DemoFixture = { ...marantzFixture(), platform: 'dlna_dmr' };
  assert.equal(defaultPlayer(new DemoHass().add(dlna).snapshot()), undefined);
});

test('favorites and inputs are told apart in the source list', () => {
  for (const s of NA_INPUTS) assert.ok(isInput(s), s);
  for (const s of [...NA_FAVORITES, 'Jazz - Late Night', 'Radio - The Late Set']) assert.ok(!isInput(s), s);
  assert.equal(inputName('Lounge - Coaxial In 1'), 'Coaxial In 1');
  assert.equal(inputName('Optical In 1'), 'Optical In 1');
});

test('a track: the source above, “Title - Artist”, where it is and the time left', () => {
  const now = Date.parse('2026-12-17T12:00:00Z');
  const a = { ...heosTrackAttrs(NA_QUEUE, 1, 29), media_position_updated_at: new Date(now - 10_000).toISOString() };
  assert.deepEqual(displayFor('playing', a, 'Lounge', now), {
    lines: ['Music Server', 'Quiet Harbour - Mara Velde', ''],
    time: { at: '0:39', left: '-3:53', play: 'play' },
  });
  // paused, the time stands still
  assert.deepEqual(displayFor('paused', a, 'Lounge', now).time, { at: '0:29', left: '-4:03', play: 'pause' });
  // never past the end
  assert.deepEqual(displayFor('playing', a, 'Lounge', now + 3_600_000).time, { at: '4:32', left: '-0:00', play: 'play' });
});

test('a station shows its name and what’s on, an input its name, nothing to play the player’s name', () => {
  assert.deepEqual(displayFor('playing', heosStationAttrs(), 'Lounge'), {
    lines: ['Evening Radio', 'Night Swim - Lena Ashby', ''],
    time: { at: '', left: '', play: 'play' },
  });
  assert.deepEqual(displayFor('playing', heosInputAttrs('Lounge - Optical In 1'), 'Lounge'), {
    lines: ['', 'Optical In 1', ''],
    time: { at: '', left: '', play: 'play' },
  });
  assert.deepEqual(displayFor('idle', heosIdleAttrs(), 'Lounge'), { lines: ['', 'Lounge', ''] });
});

test('the demo household plays from the queue, skips, takes a track out and groups', async () => {
  const hass = new DemoHass().add(marantzFixture());
  const call = (domain: string, service: string, data: Record<string, unknown>) => hass.snapshot().callService(domain, service, data);
  const st = () => hass.snapshot().states[NA6006_PLAYER];
  await call('media_player', 'media_next_track', { entity_id: NA6006_PLAYER });
  assert.equal(st().attributes.media_title, NA_QUEUE[1].title);
  assert.equal(st().attributes.media_queue_id, 2);
  await call('heos', 'remove_from_queue', { entity_id: NA6006_PLAYER, queue_ids: [1] });
  assert.equal(st().attributes.media_title, NA_QUEUE[1].title);
  assert.equal(st().attributes.media_queue_id, 1);
  await call('media_player', 'join', { entity_id: NA6006_PLAYER, group_members: [STUDY_PLAYER] });
  const study = hass.snapshot().states[STUDY_PLAYER];
  assert.deepEqual(study.attributes.group_members, [NA6006_PLAYER, STUDY_PLAYER]);
  assert.equal(study.state, 'playing');
  assert.equal(study.attributes.media_title, NA_QUEUE[1].title);
  await call('media_player', 'unjoin', { entity_id: STUDY_PLAYER });
  assert.equal(hass.snapshot().states[STUDY_PLAYER].state, 'idle');
  assert.deepEqual(st().attributes.group_members, [NA6006_PLAYER]);
});

/** The player's outline: the body's corners and round the feet. */
function outline(): V3[] {
  const pts: V3[] = [];
  for (const x of [-NA.half, NA.half]) for (const y of [NA.y0, NA.y1]) for (const z of [Z_REAR, Z_FRONT]) pts.push([x, y, z]);
  for (const fx of [-NA.foot.x, NA.foot.x])
    for (const fz of NA.foot.zs)
      for (let a = 0; a < 360; a += 15) pts.push([fx + NA.foot.r * Math.cos((a * Math.PI) / 180), 0, fz + NA.foot.r * Math.sin((a * Math.PI) / 180)]);
  return pts;
}

test('the player is across the stage, straight on and level, the wall above it free for what’s playing', () => {
  const p = outline().map((q) => project(STAGE_CAM, q));
  const [x0, x1] = [Math.min(...p.map((q) => q[0])), Math.max(...p.map((q) => q[0]))];
  const [y0, y1] = [Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[1]))];
  assert.ok(Math.abs(x0 - 18) < 0.5 && Math.abs(x1 - (VB[0] - 18)) < 0.5, `${x0}–${x1}`);
  assert.ok(Math.abs(y1 - 269.4) < 0.5 && y0 > 160, `${y0}–${y1}`);
  // level: the panel's two bottom corners on the same row
  const [l, r] = [project(STAGE_CAM, [-NA.panelHalf, NA.y0, Z_FRONT]), project(STAGE_CAM, [NA.panelHalf, NA.y0, Z_FRONT])];
  assert.ok(Math.abs(l[1] - r[1]) < 0.01);
});

test('the card sees it from where Marantz took its studio photo, the camera the model was fitted to', () => {
  // the front's features and the top's corners under both cameras, the photo's brought to the card's size: the front's within 0.2 mm
  const w = NA.window;
  const pts: V3[] = [
    [-w.half, w.y0, Z_FRONT], [w.half, w.y0, Z_FRONT], [-w.half, w.y1, Z_FRONT], [w.half, w.y1, Z_FRONT],
    [-NA.ring.x, NA.ring.y, Z_FRONT], [NA.ring.x, NA.ring.y, Z_FRONT], [NA.power.x, NA.power.y, Z_FRONT],
    [-NA.half, NA.y1, Z_FRONT - 30], [NA.half, NA.y1, Z_FRONT - 30], [-NA.half, NA.y1, Z_REAR], [NA.half, NA.y1, Z_REAR],
  ];
  const a = pts.map((q) => project(STAGE_CAM, q));
  const b = pts.map((q) => project(NA_REFS.front.cam, q));
  // fit b to a by a scale, a turn (the photo's camera leans 0.06°; the card's is level) and an offset:
  // least squares, with the points as complex numbers
  const mean = (j: 0 | 1, v: typeof a) => v.reduce((s, q) => s + q[j], 0) / v.length;
  const [ax, ay, bx, by] = [mean(0, a), mean(1, a), mean(0, b), mean(1, b)];
  let re = 0;
  let im = 0;
  let den = 0;
  for (let i = 0; i < a.length; i++) {
    const [px, py, qx, qy] = [a[i][0] - ax, a[i][1] - ay, b[i][0] - bx, b[i][1] - by];
    re += px * qx + py * qy;
    im += py * qx - px * qy;
    den += qx * qx + qy * qy;
  }
  const [kr, ki] = [re / den, im / den];
  const perMm = Math.hypot(a[1][0] - a[0][0], a[1][1] - a[0][1]) / (2 * w.half);
  for (let i = 0; i < a.length; i++) {
    const [qx, qy] = [b[i][0] - bx, b[i][1] - by];
    const off = Math.hypot(ax + qx * kr - qy * ki - a[i][0], ay + qx * ki + qy * kr - a[i][1]) / perMm;
    // the top's back corners, 329 mm behind: the photographer stood 0.14° to one side, the card's camera is centred
    const back = pts[i][2] === Z_REAR;
    assert.ok(off < (back ? 1 : 0.2), `point ${i}: ${off.toFixed(3)} mm`);
  }
});
