// Render demo cards in headless Chrome and save PNGs.
// Usage: node scripts/screenshots.mjs --card=levoit --theme=dark --width=520 \
//          --eval="demo.set('binary_sensor.x','on')" --wait=1500 --out=shot.png
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const m = a.match(/^--([^=]+)(?:=(.*))?$/);
    return m ? [m[1], m[2] ?? 'true'] : [a, 'true'];
  }),
);

const server = await startServer(0);
const port = server.address().port;
// The valve actuator's stage is WebGL: allow Chrome's software renderer on machines with no GPU (CI).
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-unsafe-swiftshader'] });
try {
  const [vw, vh] = (args.viewport ?? '1300x1000').split('x').map(Number);
  const page = await browser.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: Number(args.scale ?? 2) });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`);
  });
  const q = new URLSearchParams();
  if (args.card) q.set('card', args.card);
  if (args.theme) q.set('theme', args.theme);
  if (args.width) q.set('width', args.width);
  await page.goto(`http://127.0.0.1:${port}/demo/?${q}`);
  await page.waitForSelector('body[data-ready="1"]');
  await page.waitForTimeout(400);
  if (args.eval) {
    await page.evaluate(args.eval);
  }
  if (args.click) {
    // --click=css selector inside the first card's shadow root
    await page.evaluate((sel) => {
      const card = document.querySelector('#grid section > *');
      card?.shadowRoot?.querySelector(sel)?.click();
    }, args.click);
  }
  await page.waitForTimeout(Number(args.wait ?? 2500));
  const out = args.out ?? 'shot.png';
  if (args.full) await page.screenshot({ path: out, fullPage: true });
  else {
    const el = await page.$(args.selector ?? '#grid');
    await el.screenshot({ path: out });
  }
  console.log('saved', out);
  if (errors.length) console.log('page errors:\n' + errors.join('\n'));
} finally {
  await browser.close();
  server.close();
}
