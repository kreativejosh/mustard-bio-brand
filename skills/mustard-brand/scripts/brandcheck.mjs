#!/usr/bin/env node
/**
 * Mustard Bio — brand checker.
 *
 *   node skills/mustard-brand/scripts/brandcheck.mjs <file.html> [--deep] [--quiet]
 *
 * Static checks run with zero dependencies. --deep additionally renders the
 * page and audits computed styles: real contrast against the real background,
 * real font weights, and how many lime elements each artboard actually has.
 *
 * Exit code 1 if there is an error. Warnings never fail the run, but each one
 * needs a stated reason.
 */
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, dirname, join, relative, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const argv = process.argv.slice(2);
const file = argv.find((a) => !a.startsWith('--'));
const deep = argv.includes('--deep');
const direction = argv.includes('--direction');
if (!file || !existsSync(resolve(file))) {
  console.error('usage: node skills/mustard-brand/scripts/brandcheck.mjs <file.html> [--deep] [--direction]');
  process.exit(1);
}
const path = resolve(file);
const src = await readFile(path, 'utf8');

/* the platform registry: an artboard can declare data-format="instagram-portrait"
   and the deep check then verifies its size, its safe area and what the
   platform will crop after posting */
let FORMATS = {};
try {
  const fj = join(dirname(fileURLToPath(import.meta.url)), '../assets/formats.json');
  const raw = JSON.parse(await readFile(fj, 'utf8'));
  for (const [group, entries] of Object.entries(raw))
    if (group !== '$comment') for (const [k, v] of Object.entries(entries)) FORMATS[k] = { ...v, group };
} catch { /* registry missing: format checks simply do not run */ }

const PALETTE = { '#222F30': 'charcoal', '#445E5F': 'deepsea', '#C9CBBE': 'sage', '#A7E26E': 'lime',
  '#CEF79E': 'mint', '#F7F7F5': 'offwhite', '#E7E8E1': 'stone', '#EEEEEE': 'gray-1', '#E4E3E3': 'gray-2',
  '#FFFFFF': 'white', '#FFF': 'white', '#5C6B6C': 'text-2', '#8B8F86': 'text-3', '#33494A': 'ink-print',
  '#66756F': 'mute-print', '#C4553F': 'danger', '#000': 'black', '#000000': 'black' };

const errors = [], warns = [];
const lineOf = (i) => src.slice(0, i).split('\n').length;
const E = (line, msg, fix) => errors.push({ line, msg, fix });
const W = (line, msg, fix) => warns.push({ line, msg, fix });

/* HTML comments are notes to the author, not artwork: never lint them. */
const code = src.replace(/<!--[\s\S]*?-->/g, '');
/* The workbench chrome (body/html rules) is not part of any artefact. */
const art = code.replace(/\b(?:body|html)[^{]*\{[^}]*\}/gi, '');
/* Rendered copy only. */
const visibleText = code.replace(/<style[\s\S]*?<\/style>/gi, '')
  .replace(/<script[\s\S]*?<\/script>/gi, '')
  .replace(/<title[\s\S]*?<\/title>/gi, '')   /* the tab title is not artwork */
  .replace(/<[^>]+>/g, ' ');

/* ---- 1. colour ----------------------------------------------------------- */
for (const m of art.matchAll(/#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/g)) {
  const hex = ('#' + m[1]).toUpperCase();
  if (/mustard\.css|tokens\.(css|json)/.test(path)) break;
  if (PALETTE[hex]) W(lineOf(m.index), `raw hex ${hex} (${PALETTE[hex]})`, `use var(--mb-${PALETTE[hex]})`);
  else E(lineOf(m.index), `off-palette colour ${hex}`, 'every colour must be a token from assets/mustard.css');
}
for (const m of art.matchAll(/color\s*:\s*(var\(--mb-text-3\)|#8B8F86)/gi))
  E(lineOf(m.index), 'type set in --mb-text-3 (3.30:1 on white, fails AA)',
    'use var(--mb-ink-print) on paper or var(--mb-text-2) on screen');
for (const m of art.matchAll(/\bcolor\s*:\s*var\(--mb-(lime|mint)\)/gi))
  W(lineOf(m.index), `${m[1]} used as a text colour`, 'only legal on a charcoal or deep sea ground — confirm the ground');

/* ---- 2. one dose per artboard -------------------------------------------- */
const DOSE = /\bmb-tag\b|\bmb-edge-[btlr]\b|\bmb-rule\b|\bmb-chip\b|var\(--mb-lime\)|#A7E26E/gi;
const parts = code.split(/(?=class\s*=\s*"[^"]*\bmb-art\b)/i).slice(1);
parts.forEach((p, i) => {
  const id = (p.match(/id\s*=\s*"([^"]+)"/) || [])[1] || `artboard ${i + 1}`;
  const hits = [...p.matchAll(DOSE)].map((m) => m[0]);
  const unique = new Set(hits.map((h) => h.replace(/^\s+/, '')));
  if (unique.size > 1)
    E(0, `"${id}" carries ${unique.size} dose devices (${[...unique].join(', ')})`,
      'lime is a dose: exactly one lime element per artefact');
});

/* ---- 3. type -------------------------------------------------------------- */
for (const m of art.matchAll(/font-weight\s*:\s*(600|700|800|900|bold)/gi))
  E(lineOf(m.index), `font-weight ${m[1]} — only 400 and 500 exist`, 'the renderer will fake-bold it; use 500');
for (const m of art.matchAll(/font-family\s*:\s*([^;}"']+)/gi))
  if (!/IBM Plex|--mb-font|var\(--sans\)|var\(--mono\)|inherit/i.test(m[1]))
    E(lineOf(m.index), `non-brand typeface: ${m[1].trim()}`, 'IBM Plex Sans and IBM Plex Mono only');
for (const m of art.matchAll(/font-style\s*:\s*italic/gi))
  W(lineOf(m.index), 'italic', 'the brand has no italic; use weight 500 or a mono label');
for (const m of code.matchAll(/class\s*=\s*"[^"]*\bmb-(d1|d2|h1|h2)\b[^"]*"[^>]*style\s*=\s*"[^"]*text-transform\s*:\s*uppercase/gi))
  E(lineOf(m.index), 'all-caps headline', 'headlines are sentence case; only mono labels are caps');

/* ---- 4. logo -------------------------------------------------------------- */
for (const m of code.matchAll(/<img[^>]+(?:logo|wordmark|mark-)[^>]*>/gi)) {
  const tag = m[0];
  if (/transform\s*:\s*[^;"']*(rotate|skew|scaleX|scaleY|matrix)/i.test(tag) && !/rotate\(-?90deg\)/.test(tag))
    E(lineOf(m.index), 'the logo is transformed', 'never rotate, skew or stretch the lockup (a bottle wrap may use rotate(-90deg))');
  if (/filter\s*:/i.test(tag))
    E(lineOf(m.index), 'a CSS filter is applied to the logo', 'use the correct colour variant from identity/assets/logo/');
  if (!/\balt\s*=/.test(tag)) W(lineOf(m.index), 'logo img has no alt', 'alt="Mustard Bio"');
}
if (/logo\/images\//.test(code))
  E(0, 'uses logo/images/* (logo-phase mockups)', 'those contain an invented location and product name; banned in outward work');

/* ---- 5. claims ------------------------------------------------------------ */
const CLAIMS = [
  [/\bGMP\b|good manufacturing practice/i, 'claims GMP'],
  /* case-SENSITIVE: "the operator who did it" is not the World Health Organization */
  [/\bNAFDAC\b|\bFDA\b|\bWHO\b|\bEU-?GMP\b|\bISO\s?\d/, 'names a regulator or standard'],
  [/\b(certified|accredited|approved|licensed|registered|prequalified)\b/i, 'claims a regulatory status'],
  [/\b(first|only|largest|leading|biggest)\b[^.]{0,40}\b(in africa|in nigeria|in the world)\b/i, 'superlative market claim'],
  [/\b(fully )?validated\b/i, 'claims validation (Maverick OS is not yet validated)'],
  [/\b(cure|treat|efficacy|therapeutic|clinically proven)\b/i, 'therapeutic or efficacy claim'],
  [/\b(revolutionar|game[- ]chang|cutting[- ]edge|world[- ]class|seamless|supercharge|unlock|leverage)/i, 'hype language'],
];
/* "not yet validated" and "no regulatory approval" are the REQUIRED hedges, not
   claims. Skip a match that is negated in the words immediately before it. */
const NEGATED = /\b(not|never|no|neither|without|cannot|pending|prior to|before|subject to)\s+(yet\s+|been\s+|yet\s+been\s+)?$/i;
for (const [re, msg] of CLAIMS) {
  const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  for (const m of visibleText.matchAll(g)) {
    const before = visibleText.slice(Math.max(0, m.index - 28), m.index);
    if (NEGATED.test(before)) continue;
    E(0, `${msg}: "${m[0].trim()}"`, 'every claim must trace to brief/brief.md or brief/website-copy.md');
    break;
  }
}
if (/—/.test(visibleText)) W(0, 'em dash in copy', 'the brand uses a full stop or a comma');
if (/[\u{1F300}-\u{1FAFF}\u{2700}-\u{27BF}]/u.test(visibleText)) E(0, 'emoji in copy', 'never, including social');
for (const m of visibleText.matchAll(/\b(MustardBio|Mustard bio|Mustard Seed Bio)\b/g))
  E(0, `wrong company name: "${m[1]}"`, 'Mustard Bio, two words');

/* ---- 5b. origination: did anyone actually make this? ---------------------- */
/* The website's sentences and the website's pictures belong to the website.
   Marketing originates its own. See references/10-origination.md. */
{
  let repo = dirname(path);
  while (repo !== '/' && !existsSync(join(repo, 'design-system'))) repo = dirname(repo);
  if (repo === '/' && process.env.CLAUDE_PLUGIN_ROOT) repo = process.env.CLAUDE_PLUGIN_ROOT;

  /* borrowed artwork */
  /* The identity's renders, backgrounds and illustrations are BRAND assets and
     are meant to be used. Only art/ is off limits: those are flat exports of
     pieces that already exist, so building from them copies a composition. */
  const BORROWED = [
    [/identity\/assets\/art\//, 'identity/assets/art — a flat export of an existing piece'],
  ];
  for (const [re, what] of BORROWED) {
    const m = code.match(re);
    if (m) E(lineOf(code.indexOf(m[0])), `builds on ${what}`,
      'compose the piece yourself from the image library — see references/11-imagery.md');
  }

  /* lifted copy */
  const copyFile = join(repo, 'brief/website-copy.md');
  if (existsSync(copyFile)) {
    /* The source is hard-wrapped, so collapse whitespace BEFORE splitting into
       sentences — otherwise "Maverick OS is not yet / validated ..." is torn in
       two and the hedge exemption below never sees the negation. */
    const approved = (await readFile(copyFile, 'utf8'))
      .replace(/\s+/g, ' ')
      .split(/(?<=[.])\s+/)
      .map((x) => x.replace(/[*_`#>|]/g, '').trim().replace(/[.]$/, ''))
      .filter((x) => x.split(' ').length >= 7);
    /* A regulatory hedge MUST stay verbatim — that is the point of it. So must
       anything the author has explicitly marked data-verbatim (a quote, a legal
       line, a regulated statement). Neither is lifted copy. */
    const HEDGE = /\bnot yet\b|\bsubject to\b|\bwill depend on\b|\bintends? to\b|\bplanned\b|\bproposed\b|\bsimulated\b|\bhas not\b|\bis not\b/i;
    const marked = [...code.matchAll(/<([a-z0-9]+)[^>]*\bdata-verbatim\b[^>]*>([\s\S]*?)<\/\1>/gi)]
      .map((m) => m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase());
    const flatText = visibleText.replace(/\s+/g, ' ').toLowerCase();
    for (const line of approved) {
      const l = line.toLowerCase();
      if (!flatText.includes(l)) continue;
      if (HEDGE.test(line)) continue;
      if (marked.some((mk) => mk.includes(l))) continue;
      E(0, `lifts a sentence from the website verbatim: "${line.slice(0, 56)}…"`,
        'the brief defines what may be SAID, not the only words for saying it. Write the line for this reader');
    }
  }

  /* an unseeded or default-seeded generator means the same drawing everywhere */
  for (const m of code.matchAll(/MB\.(contour|matrix|tolerance|strata|weave)\s*\(\s*\{([^}]*)\}/g)) {
    const args = m[2];
    if (!/seed\s*:/.test(args))
      W(lineOf(m.index), `MB.${m[1]}() has no seed`, 'seed it from the piece so the artwork is unique and reproducible');
    else if (/seed\s*:\s*(1|0|Math\.random|['"]?seed['"]?)\b/.test(args))
      E(lineOf(m.index), `MB.${m[1]}() uses a default or random seed`,
        'seed it from the piece (the event, the audience, the date)');
  }

  for (const m of code.matchAll(/--mb-duo-light\s*:\s*var\(--mb-(?:accent-dose|lime|color-lime)\)|--mb-duo-light\s*:\s*#A7E26E/gi))
    E(lineOf(m.index), 'a lime duotone', 'lime is a dose; a lime duotone is a dose the size of a page. Use sage, stone, mint or off-white');
  for (const m of code.matchAll(/MB\.(calibration|aperture|capsules)\s*\(/g))
    E(lineOf(m.index), `MB.${m[1]}() draws the logo's own geometry`,
      'the logo is not a motif. Use contour, matrix, tolerance, strata or weave — see references/09-logo.md');
}

/* ---- 6. hygiene ----------------------------------------------------------- */
if (/class\s*=\s*"[^"]*\bmb-guides\b/.test(code)) E(0, 'the 12-column guide overlay is still on', 'remove .mb-guides before export');
if (!/mustard\.css/.test(code)) E(0, 'the brand stylesheet is not linked',
  '<link rel="stylesheet" href="/skills/mustard-brand/assets/mustard.css">');
if (!/\bmb-art\b/.test(code)) E(0, 'no .mb-art artboard', 'every piece needs class="mb-art" and a unique id');
if (!/\bmb-lab\b/.test(code)) W(0, 'no mono labels anywhere', 'move 4 of the composition law: labels at the edges');
if (!/\bmb-mute\b/.test(code)) W(0, 'no two-tone headline', 'move 2 of the composition law');
const ids = [...code.matchAll(/class\s*=\s*"[^"]*\bmb-art\b[^"]*"[^>]*?id\s*=\s*"([^"]+)"|id\s*=\s*"([^"]+)"[^>]*class\s*=\s*"[^"]*\bmb-art\b/gi)]
  .map((m) => m[1] || m[2]);
if (ids.length !== new Set(ids).size) E(0, 'two artboards share an id', 'ids become filenames; make them unique');

/* ---- 7. deep: computed styles -------------------------------------------- */
if (deep || direction) {
  let chromium;
  try { ({ chromium } = await import('playwright')); }
  catch { W(0, 'browser checks skipped: playwright not installed', 'cd mustard-brand && npm install && npx playwright install chromium'); }
  if (chromium) {
    const { createServer } = await import('node:http');
    const { stat } = await import('node:fs/promises');
    const { extname } = await import('node:path');
    let root = dirname(path);
    while (root !== '/' && !existsSync(join(root, 'design-system/tokens.css'))) root = dirname(root);
    if (root === '/' && process.env.CLAUDE_PLUGIN_ROOT) root = process.env.CLAUDE_PLUGIN_ROOT;
    const localDir = dirname(path);
    const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
      '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.woff': 'font/woff', '.woff2': 'font/woff2', '.mp4': 'video/mp4' };
    const server = createServer(async (req, res) => {
      const rel = decodeURIComponent(req.url.split('?')[0]);
      let p = null;
      for (const base of [root, localDir]) {
        const cand = resolve(join(base, rel));
        if (!cand.startsWith(base)) continue;
        const st = await stat(cand).catch(() => null);
        if (st && !st.isDirectory()) { p = cand; break; }
      }
      if (!p) return res.writeHead(404).end();
      res.writeHead(200, { 'Content-Type': MIME[extname(p).toLowerCase()] || 'application/octet-stream' });
      res.end(await readFile(p));
    });
    await new Promise((r) => server.listen(8125, '127.0.0.1', r));
    let browser;
    for (const opts of [{}, { channel: 'chromium' }]) {
      try { browser = await chromium.launch(opts); break; } catch { /* try the next */ }
    }
    if (!browser) { server.close(); W(0, '--deep skipped: chromium not downloaded', 'cd mustard-brand && npx playwright install chromium'); }
    else {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1200 } });
    await page.goto('http://127.0.0.1:8125/'
      + (path.startsWith(root) ? relative(root, path) : basename(path)).split('\\').join('/'),
      { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    const found = await page.evaluate(() => {
      const out = { contrast: [], weights: [], fonts: [], lime: {}, overflow: [], overImage: [], dir: {}, format: [] };
      /* "marketing" contains "mark": test the PATH, not a bare substring */
      const isLogoSrc = (src) => !!src && (/\/logo\//.test(src) || /\/(?:logo|mark|wordmark)[-.]/.test(src));
      const rgb = (s) => (s.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
      const lum = (c) => c.map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
        .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
      const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      /* Composite every background layer, honouring alpha. A tag on a dark ground
         is rgba(255,255,255,.12) over charcoal — treating that as opaque white
         reports 1:1 and the check becomes a liar. */
      const bgOf = (el) => {
        const layers = []; let n = el;
        while (n && n !== document.documentElement) {
          const m = (getComputedStyle(n).backgroundColor.match(/[\d.]+/g) || []).map(Number);
          if (m.length >= 3) {
            const a = m.length === 4 ? m[3] : 1;
            if (a > 0) { layers.push([m[0], m[1], m[2], a]); if (a >= 1) break; }
          }
          n = n.parentElement;
        }
        layers.push([255, 255, 255, 1]);
        let out = layers[layers.length - 1].slice(0, 3);
        for (let i = layers.length - 2; i >= 0; i--) {
          const [r, g, b, a] = layers[i];
          out = [r * a + out[0] * (1 - a), g * a + out[1] * (1 - a), b * a + out[2] * (1 - a)];
        }
        return out;
      };
      const isLime = (c) => c && c[0] === 167 && c[1] === 226 && c[2] === 110;

      for (const art of document.querySelectorAll('.mb-art')) {
        const id = art.id || '(no id)';
        const base = parseFloat(getComputedStyle(art).fontSize) || 16;
        let limeCount = 0;
        for (const el of [art, ...art.querySelectorAll('*')]) {
          const cs = getComputedStyle(el);
          if (isLime(rgb(cs.backgroundColor)) || isLime(rgb(cs.color))) limeCount++;
          for (const pe of ['::before', '::after']) {
            const ps = getComputedStyle(el, pe);
            if (ps.content !== 'none' && isLime(rgb(ps.backgroundColor))) limeCount++;
          }
          const txt = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (!txt) continue;
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height || cs.visibility === 'hidden' || cs.opacity === '0') continue;
          const w = Number(cs.fontWeight), size = parseFloat(cs.fontSize);
          if (w > 500) out.weights.push({ id, w, t: el.textContent.trim().slice(0, 40) });
          const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '');
          if (!/IBM Plex/i.test(fam)) out.fonts.push({ id, fam, t: el.textContent.trim().slice(0, 40) });
          /* is there a raster image behind this text? */
          const r2 = el.getBoundingClientRect();
          for (const im of art.querySelectorAll('img')) {
            let ir = im.getBoundingClientRect();
            /* an image scaled inside an overflow:hidden frame still reports its
               UNCLIPPED box: clamp to what is actually visible */
            for (let a = im.parentElement; a && a !== art.parentElement; a = a.parentElement) {
              if (getComputedStyle(a).overflow === 'hidden') {
                const ar2 = a.getBoundingClientRect();
                ir = { left: Math.max(ir.left, ar2.left), right: Math.min(ir.right, ar2.right),
                       top: Math.max(ir.top, ar2.top), bottom: Math.min(ir.bottom, ar2.bottom) };
              }
            }
            if (r2.left < ir.right && r2.right > ir.left && r2.top < ir.bottom && r2.bottom > ir.top
                && !el.closest('.mb-plate')) {
              out.overImage.push({ id, t: el.textContent.trim().slice(0, 40) }); break;
            }
          }
          const ratio = cr(rgb(cs.color), bgOf(el));
          const large = size >= 24 || (size >= 18.66 && w >= 500);
          /* The two-tone headline's quiet half is a sanctioned exception: sage on a
             light ground is permitted at DISPLAY scale only (>= 2.5x the artboard
             base). Below that it is a real defect, and still reported. */
          const quiet = el.closest('.mb-mute') !== null || el.classList.contains('mb-mute');
          const display = size >= base * 2.5;
          if (ratio < (large ? 3 : 4.5))
            out.contrast.push({ id, ratio: +ratio.toFixed(2), size: Math.round(size), large,
                                quiet, display, t: el.textContent.trim().slice(0, 48) });
          const ar = art.getBoundingClientRect();
          /* Type deliberately cropped by the frame is an archetype, not a
             mistake — but only when something actually clips it. Walk up for a
             clipping ancestor before calling it an overflow. */
          let clipped = false;
          /* stop BELOW the artboard: .mb-art clips by definition, so including it
             would mark every element as deliberately cropped */
          for (let a = el.parentElement; a && a !== art; a = a.parentElement)
            if (getComputedStyle(a).overflow === 'hidden') { clipped = true; break; }
          if (!clipped && (r.right > ar.right + 1 || r.bottom > ar.bottom + 1 || r.left < ar.left - 1))
            out.overflow.push({ id, t: el.textContent.trim().slice(0, 40) });
          /* A single long word cannot wrap, so it spills out of its box while
             the BOX still measures as being inside the artboard. Only
             scrollWidth sees it. This is how display type silently gets cut. */
          if (el.scrollWidth > el.clientWidth + 2 && cs.overflow !== 'hidden' && !clipped)
            out.overflow.push({ id, t: el.textContent.trim().slice(0, 40) + ' (too wide for its measure)' });
        }
        out.lime[id] = limeCount;

        /* ---- direction: the measured signature of the brand's own work ---- */
        const ar = art.getBoundingClientRect();
        const texts = [], lefts = [], blocks = [];
        let logoW = 0;
        for (const el of art.querySelectorAll('*')) {
          const cs = getComputedStyle(el), r = el.getBoundingClientRect();
          if (!r.width || !r.height || cs.visibility === 'hidden' || cs.opacity === '0') continue;
          /* The insides of a drawing are not layout. A generated illustration has
             dozens of paths; counting each one as a column turns the alignment
             measure into noise. The <svg> itself still counts as one block. */
          if (el.tagName !== 'svg' && el.closest('svg')) continue;
          if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
            texts.push({ size: parseFloat(cs.fontSize), mono: /Mono/i.test(cs.fontFamily),
              y: (r.top - ar.top) / ar.height * 100, x: (r.left - ar.left) / ar.width * 100 });
          if (el.tagName === 'IMG' && isLogoSrc(el.getAttribute('src'))
              && Number(cs.opacity) > 0.5) logoW = Math.max(logoW, r.width / ar.width * 100);
          /* A large element carrying no text of its own is a ground or a media
             panel, not content ink. Counting it makes every split layout look
             full and hides the thing the measure exists to show. */
          const areaPct = (r.width * r.height) / (ar.width * ar.height);
          const hasText = el.textContent.trim().length > 0;
          /* An element that bleeds edge to edge is a band or a ground, not
             content ink. Counting a full-bleed image band as ink makes every
             editorial layout read as "too full". The text inside it still
             counts, as its own element. */
          const fullBleed = r.width >= ar.width - 2 || r.height >= ar.height - 2;
          if (!fullBleed && r.width > 4 && r.height > 4 && (areaPct < 0.30 || (hasText && areaPct < 0.45))) {
            lefts.push((r.left - ar.left) / ar.width * 100);
            blocks.push([r.left - ar.left, r.top - ar.top, r.width, r.height]);
          }
        }
        const G = 40; let used = 0;
        for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) {
          const cx = (i + 0.5) / G * ar.width, cy = (j + 0.5) / G * ar.height;
          if (blocks.some(([x, y, w, h]) => cx >= x && cx <= x + w && cy >= y && cy <= y + h)) used++;
        }
        const sizes = [...new Set(texts.map((t) => Math.round(t.size)))].sort((a, b) => b - a);
        const sans = texts.filter((t) => !t.mono).sort((a, b) => b.size - a.size);
        const cols = [...new Set(lefts.map((l) => Math.round(l / 2) * 2))];
        /* ---- platform format: size, safe area, and the post-publish crop ---- */
        const fmt = art.dataset.format;
        if (fmt) {
          const items = [];
          for (const el of art.querySelectorAll('*')) {
            const cs = getComputedStyle(el);
            if (cs.visibility === 'hidden' || cs.opacity === '0') continue;
            const isText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
            const isLogo = el.tagName === 'IMG' && isLogoSrc(el.getAttribute('src'));
            if (!isText && !isLogo) continue;
            const r = el.getBoundingClientRect();
            if (!r.width || !r.height) continue;
            items.push({ l: r.left - ar.left, t: r.top - ar.top, r: r.right - ar.left, b: r.bottom - ar.top,
                         what: isLogo ? 'the logo' : el.textContent.trim().slice(0, 34) });
          }
          out.format.push({ id, fmt, w: Math.round(ar.width), h: Math.round(ar.height), items });
        }

        out.dir[id] = {
          poster: !!art.querySelector('.mb-poster'),
          /* A band layout (image edge to edge across part of the canvas, type in
             the block below) puts the statement just under the band by
             construction. Measuring it against the whole canvas is meaningless. */
          band: [...art.querySelectorAll('div,figure')].some((e) => {
            const b = e.getBoundingClientRect();
            /* full bleed or merely inset: either way an image panel across the
               top seats the headline beneath it by construction */
            return b.width >= ar.width * 0.8 && b.height > ar.height * 0.25
              && b.height < ar.height * 0.72 && e.querySelector('img');
          }),
          /* Physical width in mm. The width usually comes from a CSS class, not
             an inline style, so measure it: a print artboard is the one that
             carries .mb-trim, and 1mm = 3.779527 CSS px. */
          mm: art.querySelector('.mb-trim') ? Math.round(ar.width / 3.779527) : 0,
          columned: !!art.querySelector('.mb-details, .mb-masthead, .mb-grid'),
          coverage: Math.round(used / (G * G) * 100),
          headY: sans[0] ? Math.round(sans[0].y) : null,
          headX: sans[0] ? Math.round(sans[0].x) : null,
          jump: sizes[1] ? +(sizes[0] / sizes[1]).toFixed(2) : null,
          nText: texts.length,
          mono: texts.length ? Math.round(texts.filter((t) => t.mono).length / texts.length * 100) : 0,
          logoW: Math.round(logoW), cols: cols.length,
        };
      }
      return out;
    });
    await browser.close(); server.close();

    for (const c of found.contrast) {
      if (c.quiet && c.display) continue;                /* the sanctioned two-tone half */
      if (c.quiet)
        E(0, `the quiet half of the headline is only ${c.size}px in "${c.id}" — "${c.t}"`,
          'sage on a light ground is display-scale only. Enlarge it, or set it in var(--mb-text-2)');
      else
        E(0, `contrast ${c.ratio}:1 at ${c.size}px in "${c.id}" — "${c.t}"`,
          `needs ${c.large ? '3.0' : '4.5'}:1. See references/02-colour.md`);
    }
    for (const w of found.weights) E(0, `font-weight ${w.w} rendered in "${w.id}" — "${w.t}"`, 'only 400 and 500 exist');
    for (const f of found.fonts) E(0, `"${f.fam}" rendered in "${f.id}" — "${f.t}"`, 'the webfont did not load, or a non-brand face is set');
    for (const o of found.overflow) E(0, `content overflows artboard "${o.id}" — "${o.t}"`, 'cut the copy, do not shrink the type');
    /* Contrast is measured against composited BACKGROUND COLOURS. It cannot
       sample the pixels of a photograph or render, so type over an image is
       reported optimistically. Say so rather than imply the check covered it. */
    for (const t of found.overImage)
      W(0, `"${t.t}" sits over an image in "${t.id}"`,
        'contrast here is not measured — the checker cannot sample image pixels. Check the render by eye, and strengthen the scrim if in doubt');
    const limeBoards = Object.entries(found.lime);
    globalThis.__mbDir = found.dir;
    /* ---- platform format findings ---------------------------------------- */
    for (const f of found.format) {
      const spec = FORMATS[f.fmt];
      if (!spec) { E(0, `"${f.id}" declares data-format="${f.fmt}", which is not in assets/formats.json`,
        'use one of: ' + Object.keys(FORMATS).join(', ')); continue; }
      if (spec.w && (f.w !== spec.w || f.h !== spec.h))
        E(0, `"${f.id}" is ${f.w}x${f.h}, but ${f.fmt} is ${spec.w}x${spec.h}`,
          `${spec.label}. Set the artboard to the platform's own pixels so nothing is resampled`);
      const s2 = spec.safe;
      if (s2) for (const it of f.items) {
        const out2 = [];
        if (it.t < s2.top - 1) out2.push(`${Math.round(s2.top - it.t)}px above the top safe line`);
        if (it.l < s2.left - 1) out2.push(`${Math.round(s2.left - it.l)}px past the left safe line`);
        if (it.r > f.w - s2.right + 1) out2.push(`${Math.round(it.r - (f.w - s2.right))}px past the right safe line`);
        if (it.b > f.h - s2.bottom + 1) out2.push(`${Math.round(it.b - (f.h - s2.bottom))}px below the bottom safe line`);
        if (out2.length)
          E(0, `"${it.what}" breaks the ${f.fmt} safe area in "${f.id}" — ${out2.join(', ')}`,
            spec.crop && spec.crop.what === 'platform UI'
              ? `the app draws its own chrome there. ${spec.crop.note}`
              : 'pull it inside the safe area, or the platform may cut it');
      }
      const si = spec.crop && spec.crop.sideInset;
      if (si) {
        const clipped = f.items.filter((it) => it.l < si - 1 || it.r > f.w - si + 1);
        if (clipped.length)
          W(0, `${clipped.length} element${clipped.length > 1 ? 's' : ''} in "${f.id}" may be trimmed in the ${spec.crop.what}`
             + ` (e.g. "${clipped[0].what}")`, spec.crop.note);
      }
    }

    for (const [id, n] of limeBoards)
      if (n > 1) E(0, `"${id}" renders ${n} lime elements`, 'at most one dose per artboard');
    /* A deck or a post series carries its dose on the cover and the close, not on
       every slide. Only a standalone piece is expected to have one. */
    if (limeBoards.length === 1 && limeBoards[0][1] === 0)
      W(0, `"${limeBoards[0][0]}" has no dose`, 'a standalone piece carries one lime element');
    }
  }
}

/* ---- direction report ----------------------------------------------------- */
/* Measured from the brand's own 38 artboards. See references/08-direction.md.
   These are advisory: a document piece (letterhead, wayfinding) breaks several
   of them legitimately. Every deviation needs a reason you can say out loud. */
function directionReport(dir) {
  const D = [];
  for (const [id, m] of Object.entries(dir)) {
    const notes = [];
    const ok = (label, value, pass, want) => notes.push({ label, value, pass, want });
    /* Poster register (references/12-poster-register.md) fills the frame on
       purpose: the type IS the design. The 7-35% range came from the brand's
       QUIET pieces, and applying it here would just teach people to ignore the
       check. */
    ok('ink coverage', `${m.coverage}%${m.poster ? ' (poster)' : ''}`,
       m.coverage <= (m.poster ? 78 : 55),
       m.poster ? 'poster register runs full, but under about 78%'
                : 'statement pieces run 7-35%, median 19%');
    if (m.headY !== null && m.band)
      notes.push({ label: 'statement position', value: `${m.headY}% (band layout)`, pass: true,
                   want: 'not measured: a band layout seats the statement under the image by construction' });
    else if (m.headY !== null)
      ok('statement position', `${m.headY}% from top`, m.headY < 40 || m.headY > 65,
         'top third (9-29%) or bottom (70-76%). The 40-65% band is where generic design lives');
    if (m.headX !== null)
      ok('statement left edge', `${m.headX}%`, m.headX <= 15 || m.headX >= 40,
         'one left margin at 4-13%, or a spread panel with its own margin');
    if (m.jump !== null)
      ok('type jump', `${m.jump}x`, m.jump >= 2 || m.nText > 6,
         'one enormous thing: 3.5-8.7x on statement pieces. Under 2x nothing dominates');
    /* A masthead or detail row is a column grid: every label and value is its
       own text node, so an information-dense poster legitimately runs higher. */
    ok('text blocks', `${m.nText}${m.columned ? ' (columned)' : ''}`,
       m.nText <= (m.columned ? 16 : 12),
       'median 3, and 1-5 on a statement piece. Column grids and directories run higher by nature');
    /* A share needs something to be a share OF. On a piece with one or two text
       elements the ratio says nothing, so only judge it from three up. */
    if (m.nText >= 3)
      ok('mono share', `${m.mono}%`, m.mono >= 25, 'median 50%: half the text is a mono label');
    else
      notes.push({ label: 'mono share', value: `${m.mono}% (too few elements to judge)`, pass: true, want: '' });
    /* The 27% median came from small and medium formats. A large-format poster
       is read from across a room: the TYPE carries it and the logo signs off
       small, exactly as the Swiss exhibition posters do. */
    const bigFormat = m.mm >= 250;
    if (m.logoW)
      ok('logo width', `${m.logoW}%${bigFormat ? ' (large format)' : ''}`,
         m.logoW >= (bigFormat ? 10 : 15),
         bigFormat ? 'a poster signs off small, but stay above 10%' : 'median 27% of the canvas width');
    /* A masthead or a detail row IS a column grid: its columns are deliberate
       left edges, not alignment drift. */
    ok('left edges', `${m.cols}${m.columned ? ' (columned)' : ''}`,
       m.cols <= (m.columned ? 9 : 6), 'anchor everything to one margin');
    D.push({ id, notes });
  }
  return D;
}

/* ---- report --------------------------------------------------------------- */
const rel = relative(process.cwd(), path) || basename(path);
const show = (list, mark) => list.forEach((x) => {
  console.log(`  ${mark} ${rel}${x.line ? ':' + x.line : ''}  ${x.msg}`);
  if (x.fix) console.log(`      → ${x.fix}`);
});
console.log(`\nmustard brandcheck — ${rel}${deep ? ' (deep)' : ''}`);
if (direction && globalThis.__mbDir) {
  console.log('\nDIRECTION — measured against the brand\'s own work (advisory)');
  for (const { id, notes } of directionReport(globalThis.__mbDir)) {
    console.log(`\n  ${id}`);
    for (const n of notes)
      console.log(`    ${n.pass ? 'ok  ' : 'off '} ${n.label.padEnd(20)} ${String(n.value).padEnd(14)}${n.pass ? '' : '← ' + n.want}`);
  }
  console.log('\n  Now look at the rendered image: what does the eye land on first?');
  console.log('  Which quadrant is empty? Which single change would most improve it?\n');
}
if (errors.length) { console.log(`\n${errors.length} error${errors.length > 1 ? 's' : ''}`); show(errors, '✗'); }
if (warns.length) { console.log(`\n${warns.length} warning${warns.length > 1 ? 's' : ''}`); show(warns, '!'); }
if (!errors.length && !warns.length) console.log('\n  clean.');
console.log(errors.length ? '\nFix every error before this ships.\n' : '\n');
process.exit(errors.length ? 1 : 0);
