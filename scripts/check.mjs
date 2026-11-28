// Smoke test: render every card against the simulated Home Assistant in
// headless Chrome, poke the controls, and fail on any console error.
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';

const server = await startServer(0);
const port = server.address().port;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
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
      const res = { name, svg: !!root?.querySelector('.stage svg'), canvas: !!root?.querySelector('canvas.fx'), found: !root?.querySelector('.unavailable'), clicked: 0 };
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
    const ok = r.svg && r.canvas && r.found;
    if (!ok) failures++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} [${theme}] ${r.name}: svg=${r.svg} canvas=${r.canvas} bound=${r.found} interactions=${r.clicked}`);
  }
  if (report.length < 6) {
    failures++;
    console.log(`FAIL [${theme}] expected 6 cards, got ${report.length}`);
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
