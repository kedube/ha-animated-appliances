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
    const until = async (test, ms) => {
      const end = Date.now() + ms;
      while (Date.now() < end) {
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
      // A WebGL stage must have drawn something.
      const gl = root?.querySelector('canvas.vz-obj, canvas.wc-obj, canvas.vw-obj, canvas.bl-obj, canvas.el-obj, canvas.sn-obj, canvas.xb-obj, canvas.rc-obj');
      if (gl) {
        const c = document.createElement('canvas');
        c.width = 64;
        c.height = 64;
        const g = c.getContext('2d');
        g.drawImage(gl, 0, 0, 64, 64);
        const d = g.getImageData(0, 0, 64, 64).data;
        let n = 0;
        for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
        res.gl = n > 200;
      }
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
