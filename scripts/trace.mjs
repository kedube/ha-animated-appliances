// Overlay an appliance drawing on its reference photo to check alignment.
// usage: node scripts/trace.mjs --device=levoit --ref=/path/front.png --out=/path/out.png [--state='{"…"}'] [--mode=overlay|side|both]
// The drawing is rendered in the photo's pixel space (see demo/trace.ts), so it
// should sit exactly on top of the product in the photo.
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { startServer } from './serve.mjs';

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split(/=(.*)/s).slice(0, 2)));
const { device, ref, out, state = '{}', mode = 'both' } = args;
if (!device || !ref || !out) throw new Error('need --device --ref --out');

const server = await startServer(0);
// The valve actuator's stage is WebGL: allow Chrome's software renderer on machines with no GPU (CI).
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 2400, height: 2000 } });
  const q = new URLSearchParams({ device, state });
  await page.goto(`http://127.0.0.1:${server.address().port}/demo/trace.html?${q}`);
  await page.waitForSelector('body[data-ready="1"]');
  await page.waitForTimeout(300);
  const svgPng = out.replace(/\.png$/, '-svg.png');
  await (await page.$('#host')).screenshot({ path: svgPng, omitBackground: true });
  execFileSync('python3', ['-I', '-c', `
import sys
from PIL import Image
ref = Image.open(sys.argv[1]).convert('RGBA')
svg = Image.open(sys.argv[2]).convert('RGBA').resize(ref.size)
mode = sys.argv[4]
over = ref.copy()
faded = svg.copy(); a = faded.getchannel('A').point(lambda v: int(v * 0.55)); faded.putalpha(a)
over.alpha_composite(faded)
if mode == 'overlay':
    over.convert('RGB').save(sys.argv[3])
else:
    white = Image.new('RGBA', ref.size, (255, 255, 255, 255)); white.alpha_composite(svg)
    panes = [ref, white, over] if mode == 'both' else [ref, white]
    W = sum(p.width for p in panes) + 20 * (len(panes) - 1)
    M = Image.new('RGB', (W, ref.height), 'white')
    x = 0
    for p in panes:
        M.paste(p.convert('RGB'), (x, 0)); x += p.width + 20
    M.save(sys.argv[3])
print('saved', sys.argv[3])
`, ref, svgPng, out, mode], { stdio: 'inherit' });
} finally {
  await browser.close();
  server.close();
}
