// Smoke test: render every card against the simulated Home Assistant in
// headless Chrome, poke the controls, and fail on any console error.
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';

const server = await startServer(0);
const port = server.address().port;
// The valve actuator's stage is WebGL: allow Chrome's software renderer on machines with no GPU (CI).
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-unsafe-swiftshader'] });
const errors = [];
let failures = 0;
// Every card's first render, WebGL stages included, runs before the demo page's load event, and with
// no GPU (CI) all of it is drawn in software: allow two minutes rather than Playwright's 30 seconds.
const LOAD_MS = 120_000;
const since = (t0) => `${((Date.now() - t0) / 1000).toFixed(1)} s`;

/**
 * What a page that has not finished loading is doing: its main thread's work over one second, and
 * where its JavaScript is. The session needs the debugger and metrics on before the page loads (a
 * busy page can't switch them on), and every call has a time limit.
 */
async function whereStuck(cdp) {
  const within = (p, ms = 10_000) => Promise.race([p.catch(() => undefined), new Promise((r) => setTimeout(r, ms))]);
  const metrics = async () => Object.fromEntries(((await within(cdp.send('Performance.getMetrics')))?.metrics ?? []).map((m) => [m.name, m.value]));
  const a = await metrics();
  await new Promise((r) => setTimeout(r, 1000));
  const b = await metrics();
  const work = ['Script', 'Layout', 'RecalcStyle', 'Task']
    .map((k) => `${k} ${b[`${k}Duration`] >= 0 ? `${Math.round((b[`${k}Duration`] - a[`${k}Duration`]) * 1000)} ms` : '?'}`)
    .join(', ');
  const paused = new Promise((r) => cdp.once('Debugger.paused', r));
  await within(cdp.send('Debugger.pause'));
  const ev = await within(paused);
  const stack = ev
    ? ev.callFrames
        .slice(0, 20)
        .map((f) => `  at ${f.functionName || '(anonymous)'} (${f.url.split('/').pop()}:${f.location.lineNumber + 1}:${f.location.columnNumber + 1})`)
        .join('\n')
    : '  (no JavaScript running)';
  return `  main thread over 1 s: ${work}\n${stack}`;
}

async function run(theme) {
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
  page.on('pageerror', (e) => errors.push(`[${theme}] pageerror: ${e}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`[${theme}] console: ${m.text()}`);
  });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  await cdp.send('Debugger.enable');
  const t0 = Date.now();
  try {
    await page.goto(`http://127.0.0.1:${port}/demo/?theme=${theme}`, { timeout: LOAD_MS });
    await page.waitForSelector('body[data-ready="1"]', { timeout: LOAD_MS });
  } catch (e) {
    console.log(`FAIL [${theme}] the demo page did not load in ${since(t0)}:\n${await whereStuck(cdp)}`);
    throw e;
  }
  await cdp.detach();
  console.log(`[${theme}] demo page loaded in ${since(t0)}`);
  await page.waitForTimeout(800);

  const report = await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    /**
     * Look until test() holds, every 50 ms, as many times as `ms` allows. Counted in looks rather than by the
     * clock: on CI, where every WebGL card is drawn in software, the page stalls for seconds at a time, and one
     * stall used up a whole wait before what it waited for (a simulated round trip) had a chance to happen. Never
     * more than four times `ms` by the clock, so a real failure still ends.
     */
    const until = async (test, ms) => {
      const latest = Date.now() + ms * 4;
      for (let looks = Math.ceil(ms / 50); looks > 0 && Date.now() < latest; looks--) {
        if (test()) return true;
        await sleep(50);
      }
      return test();
    };
    // Share of a lock's canvas that is solid: an unpainted canvas scores 0.
    const cover = (canvas) => {
      const d = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
      let solid = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i] > 200) solid++;
      return solid / (canvas.width * canvas.height);
    };
    const hass = window.demo.hass;

    /**
     * The door lock card is its own element (carried over from Door Lock Card): check that
     * its lock paints, and that a tap shows the lock working at once and then settles,
     * as Door Lock Card's own smoke test did.
     */
    async function checkLock(card, res) {
      const root = card.shadowRoot;
      const canvas = root.querySelector('canvas.lock');
      res.canvas = !!canvas && (await until(() => canvas.classList.contains('ready'), 8000)) && cover(canvas) > 0.05;
      res.svg = !!root.querySelector('.stage svg.fx');
      res.found = !root.querySelector('.warning');
      const id = hass.entities && Object.values(hass.entities).find((e) => e.device_id === card._config?.device && e.entity_id.startsWith('lock.'))?.entity_id;
      if (!id) {
        res.problem = 'no lock entity';
        return;
      }
      const before = hass.states[id].state;
      const expected = before === 'locked' ? 'unlocked' : 'locked';
      const ha = () => root.querySelector('ha-card');
      root.querySelector('.stage').click();
      // A lock set to confirm first asks for a second tap.
      if (root.querySelector('.stage.armed-stage')) root.querySelector('.stage').click();
      res.clicked++;
      if (!ha().classList.contains('pending')) res.problem = 'a tap did not show the lock working straight away';
      const settled = await until(() => hass.states[id].state === expected && ha().classList.contains(`pose-${expected}`), 10000);
      if (!settled) res.problem = `a tapped lock never settled as ${expected}`;
      // Then the buttons, if shown: back again.
      const btn = root.querySelector(`.btn[data-service="${before === 'locked' ? 'lock' : 'unlock'}"]:not([hidden])`);
      if (btn && root.querySelector('.actions:not([hidden])')) {
        btn.click();
        if (btn.classList.contains('armed')) btn.click();
        res.clicked++;
        if (!(await until(() => hass.states[id].state === before, 10000))) res.problem = `the ${btn.dataset.service} button did not work`;
      }
    }

    /** Whether a WebGL canvas drew anything: copied small, enough of it is not transparent. */
    const drew = (gl) => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const g = c.getContext('2d');
      g.drawImage(gl, 0, 0, 64, 64);
      const d = g.getImageData(0, 0, 64, 64).data;
      let n = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
      return n > 200;
    };

    /**
     * The standing desk (carried over from Standing Desk Card): its 3D desk draws, a memory key
     * on the keypad sends the desk to that preset, and the scale's keys send a height.
     */
    async function checkDesk(card, res) {
      const root = card.shadowRoot;
      res.found = !root.querySelector('.setup') && !root.querySelector('.warning');
      res.svg = !!(await until(() => root.querySelector('.scale svg .track'), 6000));
      const canvas = await until(() => root.querySelector('.gl canvas'), 6000) && root.querySelector('.gl canvas');
      res.canvas = !!canvas;
      res.gl = !!canvas && (await until(() => drew(canvas), 6000));
      const height = 'sensor.deskup_pro_controller_desk_height';
      const status = 'sensor.deskup_pro_controller_desk_status';
      const before = Number(hass.states[height]?.state);
      const m2 = card.shadowRoot.querySelector('standing-desk-keypad')?.shadowRoot?.querySelector('button[aria-label="Memory 2"]');
      if (!m2) {
        res.problem = 'no Memory 2 key';
        return;
      }
      m2.click();
      res.clicked++;
      if (!(await until(() => Number(hass.states[height].state) > before + 2, 8000))) {
        res.problem = 'Memory 2 did not raise the desk';
        return;
      }
      // Home picks the lowest height on the scale; Enter sends the desk there.
      const scale = root.querySelector('.scale');
      for (const key of ['Home', 'Enter']) scale.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
      res.clicked += 2;
      if (!(await until(() => hass.states[status].state === 'Lowering', 6000))) res.problem = 'the scale did not send the desk down';
    }

    /**
     * The garage door card (carried over from the MyQ card): the door picture loads, Open moves
     * the door (Stop halts a door that can stop, partway), Close brings it back, the light switch
     * works and lights the picture, the camera shows a picture, and Details lists the door's entities.
     *
     * The demo's clock follows the wall clock, and a door moves with it: on CI a stall of the page let the door open
     * all the way before Stop landed, or a door stopped high up could not close within the wait. So the clock is held
     * while a card is checked, and moved on a quarter second at a time when the check waits for the door to travel.
     */
    async function checkGarage(card, res) {
      hass.frozen = true;
      try {
        await checkGarageHeld(card, res);
      } finally {
        hass.frozen = false;
      }
    }

    /** Wait for a door to travel: the demo's clock moved on a quarter second for each look, up to `seconds`. */
    const travel = async (test, seconds) => {
      for (let t = 0; t < seconds; t += 0.25) {
        if (test()) return true;
        hass.step(0.25);
        await sleep(20);
      }
      return test();
    };

    async function checkGarageHeld(card, res) {
      const root = card.shadowRoot;
      res.found = !root.querySelector('.card-message');
      const layers = () => [...root.querySelectorAll('.scene img')].filter((img) => !img.hidden);
      res.svg = (await until(() => layers().length >= 4 && layers().every((img) => img.complete && img.naturalWidth > 0), 8000)) || false;
      res.canvas = true;
      const config = card._config ?? {};
      const cover = config.entity ?? Object.values(hass.entities).find((e) => e.device_id === config.device && e.entity_id.startsWith('cover.'))?.entity_id;
      if (!cover || !res.found) {
        res.problem = 'no garage door';
        return;
      }
      const state = () => hass.states[cover].state;
      const press = async (action) => {
        const button = root.querySelector(`.action[data-action="${action}"]:not([hidden])`);
        if (!button || button.disabled) return false;
        button.click();
        // A card set to confirm asks for a second tap.
        if (button.classList.contains('confirming')) button.click();
        res.clicked++;
        return true;
      };
      if (state() !== 'closed') {
        // Left open by a failed check of another card on the same door (the full and compact ratgdo cards share one):
        // close it, so that failure isn't this card's too.
        if (state() !== 'closing') await hass.callService('cover', 'close_cover', { entity_id: cover });
        if (!(await travel(() => state() === 'closed', 20))) {
          res.problem = `the door was ${state()}, not closed`;
          return;
        }
      }
      if (!(await press('open'))) {
        res.problem = 'no Open button';
        return;
      }
      if (!(await until(() => state() === 'opening', 5000))) {
        res.problem = 'Open did not move the door';
        return;
      }
      const stoppable = (hass.states[cover].attributes.supported_features & 8) !== 0;
      if (stoppable) {
        if (!(await travel(() => Number(hass.states[cover].attributes.current_position) >= 15, 5))) {
          res.problem = 'Open did not move the door past 15 %';
          return;
        }
        if (!(await press('stop'))) {
          res.problem = 'a moving door that can stop showed no Stop';
          return;
        }
        const partway = () => state() === 'open' && hass.states[cover].attributes.current_position < 100;
        if (!(await until(partway, 4000))) {
          res.problem = 'Stop did not stop the door';
          return;
        }
        // A compact card shows the state beside the time; a full card on the picture.
        const text = root.querySelector(card._config?.compact ? '.status-text' : '.pill span:last-child')?.textContent ?? '';
        if (!(await until(() => /\d/.test(root.querySelector(card._config?.compact ? '.status-text' : '.pill span:last-child')?.textContent ?? ''), 2000))) {
          res.problem = `a door stopped partway read "${text}", without how far open`;
          return;
        }
      }
      if (!(await press('close'))) {
        res.problem = 'no Close button';
        return;
      }
      if (!(await until(() => state() === 'closing' || state() === 'closed', 5000))) {
        res.problem = 'Close did not move the door';
        return;
      }
      // a full travel is 12 s on the demo's clock
      if (stoppable && !(await travel(() => state() === 'closed', 15))) {
        res.problem = 'the door never closed';
        return;
      }
      const light = root.querySelector('.action.light:not([hidden])');
      if (light) {
        const id = Object.values(hass.entities).find((e) => e.device_id === hass.entities[cover].device_id && e.entity_id.startsWith('light.'))?.entity_id;
        const was = hass.states[id]?.state;
        light.click();
        res.clicked++;
        const lit = () => hass.states[id].state !== was && root.querySelector('.scene').classList.contains('lit') === (hass.states[id].state === 'on');
        if (!(await until(lit, 4000))) res.problem = 'the light switch did not switch the light';
      }
      const camera = root.querySelector('.camera-toggle:not([hidden])');
      if (camera && !card._config?.compact) {
        // A camera fetches pictures only while it is on screen.
        card.scrollIntoView({ block: 'center' });
        await sleep(100);
        camera.click();
        res.clicked++;
        if (!(await until(() => root.querySelector('.camera.has-image:not([hidden])'), 8000))) res.problem = 'the camera showed no picture';
        root.querySelector('.camera-toggle').click();
      }
      root.querySelector('.details-toggle').click();
      res.clicked++;
      const rows = root.querySelectorAll('.detail-row').length;
      if (rows < 5) res.problem = `Details listed ${rows} entities`;
      root.querySelector('.details-toggle').click();
      const check = root.querySelector('.check:not([hidden])');
      if (check) {
        check.click();
        res.clicked++;
        if (!(await until(() => root.querySelector('.check svg')?.dataset.icon === 'mdi:check', 4000))) res.problem = 'Check now did not check the door';
      }
    }

    const out = [];
    for (const card of document.querySelectorAll('#grid section > *')) {
      const root = card.shadowRoot;
      const name = card.localName;
      const res = { name, svg: !!root?.querySelector('.stage svg'), canvas: !!root?.querySelector('canvas.fx'), found: !root?.querySelector('.unavailable'), clicked: 0, gl: true };
      if (name === 'door-lock-card') {
        await checkLock(card, res);
        out.push(res);
        continue;
      }
      if (name === 'standing-desk-card') {
        await checkDesk(card, res);
        out.push(res);
        continue;
      }
      if (name === 'garage-door-card') {
        await checkGarage(card, res);
        out.push(res);
        continue;
      }
      // A WebGL stage must have drawn something.
      const gl = root?.querySelector('canvas.vz-obj, canvas.wc-obj, canvas.vw-obj, canvas.bl-obj, canvas.el-obj, canvas.sn-obj, canvas.xb-obj, canvas.rc-obj, canvas.ge-body');
      if (gl) res.gl = drew(gl);
      // Power off and on again.
      const power = root?.querySelector('button.power');
      if (power) {
        power.click();
        await sleep(350);
        root.querySelector('button.power')?.click();
        await sleep(350);
        res.clicked += 2;
      }
      // Every segmented option, then every chip.
      for (const seg of root?.querySelectorAll('aa-segmented') ?? []) {
        for (const b of seg.shadowRoot?.querySelectorAll('button') ?? []) {
          b.click();
          res.clicked++;
          await sleep(60);
        }
      }
      for (const chip of root?.querySelectorAll('button.chip') ?? []) {
        chip.click();
        res.clicked++;
        await sleep(60);
      }
      // Drive sliders with the keyboard.
      for (const sl of root?.querySelectorAll('aa-slider') ?? []) {
        const track = sl.shadowRoot?.querySelector('[role=slider]');
        track?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
        track?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
        res.clicked += 2;
      }
      out.push(res);
    }

    // Every lock model, style and view paints, off the page grid; and a lock with pictures shows them.
    const info = window.DoorLockCardInfo;
    const extra = [];
    for (const [type, t] of Object.entries(info.lockTypes)) {
      for (const style of Object.keys(t.styles)) {
        for (const view of ['exterior', 'interior']) extra.push({ lock_type: type, lock_style: style, view, art_size: 120 });
      }
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;left:0;top:0;width:300px';
    document.body.appendChild(probe);
    const gallery = { name: 'door-lock-card (every model, style and view)', svg: true, canvas: true, found: true, clicked: 0, gl: true };
    const blank = [];
    for (const cfg of extra) {
      const el = document.createElement('door-lock-card');
      el.setConfig({ type: 'custom:door-lock-card', entity: 'lock.front_door', ...cfg });
      Object.assign(el, window.demo.dashboardProps);
      el.hass = hass.snapshot();
      probe.appendChild(el);
      const canvas = el.shadowRoot.querySelector('canvas.lock');
      const ok = !!canvas && (await until(() => canvas.classList.contains('ready'), 8000)) && cover(canvas) > 0.05;
      if (!ok) blank.push(`${cfg.lock_type}/${cfg.lock_style}/${cfg.view}`);
      el.remove();
    }
    if (extra.length < 10) gallery.problem = `only ${extra.length} lock models`;
    if (blank.length) gallery.problem = `blank: ${blank.join(', ')}`;
    const pics = document.createElement('door-lock-card');
    pics.setConfig({ type: 'custom:door-lock-card', entity: 'lock.front_door', images: { locked: window.demo.lockImages.locked, unlocked: window.demo.lockImages.unlocked } });
    Object.assign(pics, window.demo.dashboardProps);
    pics.hass = hass.snapshot();
    probe.appendChild(pics);
    const img = pics.shadowRoot.querySelector('.images img');
    if (!img || !(await until(() => img.complete && img.naturalWidth > 0, 4000))) gallery.problem = (gallery.problem ? gallery.problem + '; ' : '') + 'a lock with pictures showed none';
    probe.remove();
    out.push(gallery);
    return out;
  });
  await page.waitForTimeout(1500);
  for (const r of report) {
    const ok = r.svg && r.canvas && r.found && r.gl && !r.problem;
    if (!ok) failures++;
    console.log(
      `${ok ? 'ok  ' : 'FAIL'} [${theme}] ${r.name}: svg=${r.svg} canvas=${r.canvas} bound=${r.found}${r.gl ? '' : ' webgl=empty'} interactions=${r.clicked}${r.problem ? ` (${r.problem})` : ''}`,
    );
  }
  // Every registered card type must appear on the demo page at least once.
  const types = await page.evaluate(() => (window.customCards ?? []).map((c) => c.type));
  const shown = new Set(report.map((r) => r.name));
  for (const t of types) {
    if (!shown.has(t)) {
      failures++;
      console.log(`FAIL [${theme}] ${t} is registered but not on the demo page`);
    }
  }
  if (types.length < 6) {
    failures++;
    console.log(`FAIL [${theme}] only ${types.length} card types registered`);
  }
  await page.close();
}

try {
  await run('light');
  await run('dark');
} finally {
  await browser.close();
  server.close();
}
if (errors.length) {
  console.log('\nErrors:\n' + errors.join('\n'));
  failures += errors.length;
}
console.log(failures ? `\n${failures} problem(s)` : '\nAll cards rendered and responded without errors.');
process.exit(failures ? 1 : 0);
