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

async function run(theme) {
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
  page.on('pageerror', (e) => errors.push(`[${theme}] pageerror: ${e}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`[${theme}] console: ${m.text()}`);
  });
  await page.goto(`http://127.0.0.1:${port}/demo/?theme=${theme}`);
  await page.waitForSelector('body[data-ready="1"]');
  await page.waitForTimeout(800);

  const report = await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const out = [];
    for (const card of document.querySelectorAll('#grid section > *')) {
      const root = card.shadowRoot;
      const name = card.localName;
      const res = { name, svg: !!root?.querySelector('.stage svg'), canvas: !!root?.querySelector('canvas.fx'), found: !root?.querySelector('.unavailable'), clicked: 0, gl: true };
      // A WebGL stage must have drawn something.
      const gl = root?.querySelector('canvas.vz-obj');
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
    return out;
  });
  await page.waitForTimeout(1500);
  for (const r of report) {
    const ok = r.svg && r.canvas && r.found && r.gl;
    if (!ok) failures++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} [${theme}] ${r.name}: svg=${r.svg} canvas=${r.canvas} bound=${r.found}${r.gl ? '' : ' webgl=empty'} interactions=${r.clicked}`);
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
