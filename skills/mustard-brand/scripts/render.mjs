#!/usr/bin/env node
/**
 * Mustard Bio — artboard renderer.
 *
 *   node skills/mustard-brand/scripts/render.mjs <file.html> [options]
 *
 * Serves the repo over http (so fonts, logos and renders resolve), waits for
 * webfonts, then exports every element with class .mb-art and an id.
 *
 *   --dpi <n>     raster density for print artboards (mm sizes). default 300
 *   --scale <n>   device scale factor for screen artboards (px sizes). default 2
 *   --pdf         also write a vector PDF per print artboard, at bleed size
 *   --trim        crop PNGs to .mb-trim (finished size) instead of full bleed
 *   --only <id>   render one artboard
 *   --out <dir>   output directory. default: ./out next to the html file
 *   --port <n>    default 8124
 *
 * Legacy: also picks up .ab artboards from identity/render/*.html.
 */
import { createServer } from 'node:http';
import { readFile, mkdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, dirname, join, extname, relative, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
  '.mp4': 'video/mp4', '.txt': 'text/plain; charset=utf-8' };

const argv = process.argv.slice(2);
const flag = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; };
const has = (n) => argv.includes('--' + n);
const input = argv.find((a) => !a.startsWith('--') && /\.html?$/i.test(a));

if (!input) {
  console.error('usage: node skills/mustard-brand/scripts/render.mjs <file.html> [--dpi 300] [--pdf] [--trim] [--only id] [--out dir]');
  process.exit(1);
}
const htmlPath = resolve(input);
if (!existsSync(htmlPath)) { console.error('no such file: ' + htmlPath); process.exit(1); }

/* ---- locate the brand ---------------------------------------------------
   Installed as a plugin, the brand lives in the plugin directory while the
   piece being rendered lives in the user's own project. So look in both:
   first walk up from the file, then fall back to CLAUDE_PLUGIN_ROOT. */
function findBrandRoot(startDir) {
  let d = startDir;
  while (d !== dirname(d)) {
    if (existsSync(join(d, 'design-system/tokens.css'))) return d;
    d = dirname(d);
  }
  const pluginRoot = process.env.CLAUDE_PLUGIN_ROOT;
  if (pluginRoot && existsSync(join(pluginRoot, 'design-system/tokens.css'))) return pluginRoot;
  return null;
}

const brandRoot = findBrandRoot(dirname(htmlPath));
if (!brandRoot) {
  console.error('\nCannot find the Mustard Bio brand files.\n'
    + 'Run this from inside the brand repository, or install the plugin:\n'
    + '    /plugin marketplace add kreativejosh/mustard-bio-brand\n');
  process.exit(1);
}
const localDir = dirname(htmlPath);
const root = brandRoot;

const outDir = resolve(flag('out', join(dirname(htmlPath), 'out')));
const dpi = Number(flag('dpi', 300));
const screenScale = Number(flag('scale', 2));
const port = Number(flag('port', 8124));
const only = flag('only', null);

let chromium;
try { ({ chromium } = await import('playwright')); }
catch {
  console.error('\nPlaywright is not installed. Once, from the repo root:\n'
    + '    cd mustard-brand && npm install && npx playwright install chromium\n');
  process.exit(1);
}

/* ---- static server over the repo ---------------------------------------- */
const server = createServer(async (req, res) => {
  try {
    const rel = decodeURIComponent(req.url.split('?')[0]);
    /* the brand first, then the folder the piece lives in */
    let p = null;
    for (const base of [root, localDir]) {
      const cand = resolve(join(base, rel));
      if (!cand.startsWith(base)) continue;
      const st = await stat(cand).catch(() => null);
      if (st && !st.isDirectory()) { p = cand; break; }
    }
    if (!p) { res.writeHead(404).end('not found'); return; }
    res.writeHead(200, { 'Content-Type': MIME[extname(p).toLowerCase()] || 'application/octet-stream',
                         'Cache-Control': 'no-store' });
    res.end(await readFile(p));
  } catch { res.writeHead(500).end(); }
});
await new Promise((r) => server.listen(port, '127.0.0.1', r));
const url = 'http://127.0.0.1:' + port + '/'
  + (htmlPath.startsWith(root) ? relative(root, htmlPath) : basename(htmlPath)).split('\\').join('/');

await mkdir(outDir, { recursive: true });
let browser;
for (const opts of [{}, { channel: 'chromium' }]) {
  try { browser = await chromium.launch(opts); break; } catch { /* try the next */ }
}
if (!browser) {
  server.close();
  console.error('\nChromium is not downloaded. Once:\n    cd mustard-brand && npx playwright install chromium\n');
  process.exit(1);
}
const missing = [];

/* ---- probe: what artboards are in there, and how big ---------------------- */
const probeCtx = await browser.newContext({ viewport: { width: 1600, height: 1200 } });
const probe = await probeCtx.newPage();
probe.on('console', (m) => m.type() === 'error' && console.log('  console error:', m.text()));
probe.on('response', (r) => { if (r.status() >= 400) missing.push(r.status() + ' ' + r.url()); });
await probe.goto(url, { waitUntil: 'networkidle' });
await probe.evaluate(() => document.fonts.ready);

const boards = await probe.$$eval('.mb-art[id], .ab[id]', (els) => els.map((e) => {
  const r = e.getBoundingClientRect();
  const t = e.querySelector('.mb-trim, .trim');
  const tr = t ? t.getBoundingClientRect() : null;
  return { id: e.id, w: e.style.width || '', h: e.style.height || '',
           px: Math.round(r.width), py: Math.round(r.height),
           tw: tr ? Math.round(tr.width) : null, th: tr ? Math.round(tr.height) : null };
}));
const fontsLoaded = await probe.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded')
  .map((f) => f.family + ' ' + f.weight).join(', '));
await probeCtx.close();

if (!boards.length) {
  console.error('No artboards found. Every piece needs class="mb-art" and a unique id.');
  await browser.close(); server.close(); process.exit(1);
}
console.log('fonts loaded: ' + (fontsLoaded || 'NONE — check the stylesheet path'));
if (missing.length) console.log('missing assets:\n  ' + [...new Set(missing)].join('\n  '));

/* ---- render -------------------------------------------------------------- */
for (const b of boards) {
  if (only && b.id !== only) continue;
  const isPrint = /mm$/.test(b.w) || /mm$/.test(b.h);
  const dsf = isPrint ? dpi / 96 : screenScale;

  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: dsf });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate((id) => {
    document.body.classList.add('solo');
    document.body.style.margin = '0'; document.body.style.background = 'transparent';
    document.querySelectorAll('.mb-art, .ab').forEach((e) => { if (e.id !== id) e.remove(); else e.style.margin = '0'; });
    document.querySelectorAll('.mb-guides').forEach((e) => e.classList.remove('mb-guides'));
  }, b.id);
  await page.waitForTimeout(250);

  const sel = has('trim') && b.tw ? `#${b.id} .mb-trim, #${b.id} .trim` : '#' + b.id;
  const el = await page.$(sel);
  const png = join(outDir, b.id + '.png');
  await el.screenshot({ path: png });

  let line = `  ${b.id.padEnd(24)} ${b.px}×${b.py}${isPrint ? ' (' + b.w + '×' + b.h + ')' : ''}  →  ${basename(png)} @${Math.round(dsf * 96)}dpi`;

  if (has('pdf') && isPrint) {
    await page.emulateMedia({ media: 'print' });
    const pdf = join(outDir, b.id + '.pdf');
    await page.pdf({ path: pdf, width: b.w, height: b.h, printBackground: true, pageRanges: '1' });
    line += ' + pdf';
  }
  console.log(line);
  await ctx.close();
}

await browser.close();
server.close();
console.log('\nout: ' + outDir);
if (has('pdf')) console.log('For press PDFs (TrimBox/BleedBox + CMYK): python3 identity/render/pdfprep.py ' + outDir);
