// Renders article illustrations: node scripts/illustrations/render.mjs [article-id …]  (no id = all scenes)
// Needs Google Chrome plus two packages that the website itself does not use:
//   npm install --no-save three playwright-core
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '../../public/images/news');
const require = createRequire(join(process.env.ILLUSTRATION_MODULES ?? here, 'x.js'));
const three = join(dirname(require.resolve('three')), '..');
const { chromium } = require('playwright-core');
const types = { '.js': 'text/javascript', '.html': 'text/html' };
const server = createServer(async (q, s) => {
  const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname));
  try { const b = await readFile(p.startsWith('/three/') ? join(three, p.slice(7)) : join(here, p)); s.setHeader('content-type', types[extname(p)] ?? 'text/plain'); s.end(b); } catch { s.statusCode = 404; s.end(); }
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const base = `http://127.0.0.1:${server.address().port}/page.html`;
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ids = process.argv.slice(2).length ? process.argv.slice(2) : [...(await readFile(join(here, 'scenes.js'), 'utf8')).matchAll(/^scenes\['(.+?)'\]/gm)].map((m) => m[1]);
await mkdir(out, { recursive: true });
let failed = 0;
for (const id of ids) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 840 }, deviceScaleFactor: 2 });
  page.on('pageerror', (e) => console.error(id, e.message));
  try {
    await page.goto(`${base}?id=${id}`);
    await page.waitForFunction('window.READY', null, { timeout: 180000 });
    await sharp(await page.locator('#s').screenshot({ timeout: 120000 })).resize(1600, 840).jpeg({ quality: 86, mozjpeg: true }).toFile(join(out, `${id}.jpg`));
    console.log('ok', id);
  } catch (e) { failed++; console.error('failed', id, e.message.split('\n')[0]); }
  await page.close();
}
await browser.close(); server.close();
process.exit(failed ? 1 : 0);
