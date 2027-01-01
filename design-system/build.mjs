#!/usr/bin/env node
/**
 * Mustard Bio design system — build.
 *
 *   node design-system/build.mjs            generate every output
 *   node design-system/build.mjs --check    fail if any output is stale (CI)
 *   node design-system/build.mjs --report   print the contrast matrix and any failure
 *
 * Source of truth: design-system/tokens/primitives.json + semantic.json (W3C DTCG).
 * Everything below is generated. Never hand-edit a generated file.
 *
 * Outputs
 *   design-system/tokens.css              CSS custom properties  (path kept for compatibility)
 *   design-system/tokens.json             flat name->value map   (path kept for compatibility)
 *   design-system/dist/tokens.scss        Sass variables
 *   design-system/dist/tokens.js|.d.ts    typed JS/TS export
 *   design-system/dist/tokens.figma.json  Tokens Studio import for Figma
 *   design-system/dist/tailwind.preset.js Tailwind preset
 *   design-system/dist/contrast.json      every ink/ground pair, measured
 *   skills/mustard-brand/assets/mustard.css  its :root block, between markers
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(HERE);
const check = process.argv.includes('--check');
const report = process.argv.includes('--report');

const prim = JSON.parse(await readFile(join(HERE, 'tokens/primitives.json'), 'utf8'));
const sem = JSON.parse(await readFile(join(HERE, 'tokens/semantic.json'), 'utf8'));

/* ---- flatten DTCG, resolving {aliases} ---------------------------------- */
const flat = new Map();   // "color.charcoal" -> { value, type, description }
function walk(node, path, inheritedType) {
  const type = node.$type || inheritedType;
  if (Object.hasOwn(node, '$value')) {
    flat.set(path.join('.'), { value: node.$value, type, description: node.$description || '' });
    return;
  }
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$') || v === null || typeof v !== 'object') continue;
    walk(v, [...path, k], type);
  }
}
walk(prim, [], undefined);
walk(sem, [], undefined);

const ALIAS = /^\{([^}]+)\}$/;
function resolve(v, seen = new Set()) {
  if (typeof v === 'string') {
    const m = v.match(ALIAS);
    if (!m) return v;
    if (seen.has(m[1])) throw new Error('circular token alias: ' + m[1]);
    const t = flat.get(m[1]);
    if (!t) throw new Error('unknown token alias: {' + m[1] + '}');
    return resolve(t.value, new Set([...seen, m[1]]));
  }
  if (Array.isArray(v)) return v.map((x) => resolve(x, seen));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolve(x, seen)]));
  return v;
}
const R = new Map([...flat].map(([k, t]) => [k, { ...t, value: resolve(t.value) }]));

const css = (v) => (Array.isArray(v) ? v.map((x) => (/[\s]/.test(x) && !x.startsWith('"') ? `"${x}"` : x)).join(', ') : String(v));
const bez = (v) => (Array.isArray(v) ? `cubic-bezier(${v.join(', ')})` : String(v));
const varName = (k) => '--mb-' + k.replace(/\./g, '-');

/* ---- contrast ------------------------------------------------------------ */
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const level = (r) => (r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA-large' : 'fail');

const grounds = [...R].filter(([k]) => k.startsWith('ground.')).map(([k, t]) => [k.slice(7), t.value]);
const inks = [...R].filter(([k]) => k.startsWith('ink.')).map(([k, t]) => [k.slice(4), t.value]);
const matrix = {};
for (const [gn, gv] of grounds) {
  matrix[gn] = {};
  for (const [inm, iv] of inks) {
    if (!/^#/.test(iv) || !/^#/.test(gv)) continue;
    const r = +ratio(iv, gv).toFixed(2);
    matrix[gn][inm] = { ratio: r, level: level(r) };
  }
}

/* ---- legacy names kept so nothing in the repo breaks --------------------- */
const LEGACY = [
  ['charcoal', 'color.charcoal'], ['deepsea', 'color.deepsea'], ['sage', 'color.sage'],
  ['lime', 'color.lime'], ['mint', 'color.mint'], ['offwhite', 'color.offwhite'],
  ['stone', 'color.stone'], ['gray-1', 'color.gray-1'], ['gray-2', 'color.gray-2'],
  ['white', 'color.white'], ['black', 'color.black'],
  ['text', 'ink.on-light.primary'], ['text-2', 'ink.on-light.secondary'], ['text-3', 'ink.on-light.decoration'],
  ['ink-print', 'ink.on-light.print'], ['mute-print', 'ink.on-light.quiet'], ['danger', 'feedback.danger'],
  ['font-sans', 'font.family.sans'], ['font-mono', 'font.family.mono'],
  ['display-1', 'font.size.display-1'], ['display-2', 'font.size.display-2'],
  ['h1', 'font.size.heading-1'], ['h2', 'font.size.heading-2'],
  ['lead', 'font.size.lead'], ['body', 'font.size.body'], ['label', 'font.size.label'],
  ['tracking-display', 'font.tracking.display'], ['tracking-label', 'font.tracking.label'],
  ['radius-1', 'radius.1'], ['radius-2', 'radius.2'], ['radius-3', 'radius.3'], ['radius-4', 'radius.4'],
  ['space-1', 'space.1'], ['space-2', 'space.2'], ['space-3', 'space.3'], ['space-4', 'space.4'],
  ['space-5', 'space.5'], ['space-6', 'space.6'], ['space-7', 'space.7'],
  ['dur-1', 'duration.1'], ['dur-2', 'duration.2'], ['dur-3', 'duration.3'], ['dur-4', 'duration.4'],
  ['bleed', 'bleed'],
];
const val = (k) => { const t = R.get(k); if (!t) throw new Error('missing token ' + k); return t.value; };
const cssVal = (k) => { const t = R.get(k); return t.type === 'cubicBezier' ? bez(t.value) : css(t.value); };

/* ---- 1. tokens.css -------------------------------------------------------- */
const HEAD = '/* Mustard Bio design tokens. GENERATED by design-system/build.mjs — do not edit.\n'
  + '   Source: design-system/tokens/primitives.json + semantic.json (W3C DTCG). */\n';

function rootBlock() {
  const L = [];
  const section = (title) => L.push(`\n  /* ${title} */`);
  section('palette');
  /* every primitive colour, so a new one can never be silently dropped */
  for (const [k, t] of R) if (k.startsWith('color.')) L.push(`  ${varName(k)}: ${css(t.value)};${t.description ? ` /* ${t.description} */` : ''}`);
  section('ink — the legal ink for each ground. See dist/contrast.json');
  for (const [k, t] of R) if (k.startsWith('ink.')) L.push(`  ${varName(k)}: ${css(t.value)};${t.description ? ` /* ${t.description} */` : ''}`);
  section('grounds');
  for (const [k, t] of R) if (k.startsWith('ground.')) L.push(`  ${varName(k)}: ${css(t.value)};`);
  section('accent, line, surface, feedback');
  for (const [k, t] of R) if (/^(accent|line|surface|feedback)\./.test(k)) L.push(`  ${varName(k)}: ${css(t.value)};`);
  section('type');
  for (const [k, t] of R) if (/^font\./.test(k)) L.push(`  ${varName(k)}: ${css(t.value)};`);
  section('shape, space, motion');
  for (const [k, t] of R) if (/^(radius|space|duration|grid|bleed)\./.test(k) || k === 'bleed') L.push(`  ${varName(k)}: ${css(t.value)};`);
  for (const [k, t] of R) if (/^easing\./.test(k)) L.push(`  ${varName(k)}: ${bez(t.value)};`);
  section('compatibility — the names the rest of the repo already uses');
  for (const [n, k] of LEGACY) L.push(`  ${varName(n)}: ${cssVal(k)};`);
  section('relative type scale, derived from font.size / font.size.body');
  L.push('  /* Components size in em of the artboard base, so one font-size scales a whole');
  L.push('     artefact. Override per artefact when the medium asks: see the skill\'s 03-type.md. */');
  const bodyPx = parseFloat(val('font.size.body'));
  for (const [alias, key] of [['d1', 'display-1'], ['d2', 'display-2'], ['h1', 'heading-1'],
                              ['h2', 'heading-2'], ['lead', 'lead'], ['body', 'body'], ['label', 'label']])
    L.push(`  --mb-s-${alias}: ${+(parseFloat(val('font.size.' + key)) / bodyPx).toFixed(3)}em;`);
  section('legacy aggregates');
  L.push(`  --mb-space: ${[1, 2, 3, 4, 5, 6, 7].map((i) => val('space.' + i)).join(' ')};  /* legacy single-value scale */`);
  L.push(`  --mb-ease: ${bez(val('easing.out'))};`);
  L.push(`  --mb-ease-loop: ${bez(val('easing.loop'))};`);
  return L.join('\n');
}
const tokensCss = `${HEAD}:root {${rootBlock()}\n}\n`;

/* ---- 2. tokens.json (flat, compatible) ----------------------------------- */
const flatJson = {};
for (const [n, k] of LEGACY) flatJson[n] = R.get(k).type === 'cubicBezier' ? bez(val(k)) : css(val(k));
flatJson.space = [1, 2, 3, 4, 5, 6, 7].map((i) => val('space.' + i)).join(' ');
flatJson.ease = bez(val('easing.out'));
flatJson['ease-loop'] = bez(val('easing.loop'));
for (const [k, t] of R) if (/^(ground|ink|accent|line|surface|feedback)\./.test(k)) flatJson[k] = css(t.value);
const tokensJson = JSON.stringify(flatJson, null, 2) + '\n';

/* ---- 3. scss -------------------------------------------------------------- */
const scss = `// Mustard Bio design tokens. GENERATED by design-system/build.mjs — do not edit.\n`
  + [...R].map(([k, t]) => `$mb-${k.replace(/\./g, '-')}: ${t.type === 'cubicBezier' ? bez(t.value) : css(t.value)};`).join('\n') + '\n';

/* ---- 4. js + d.ts --------------------------------------------------------- */
const nested = {};
for (const [k, t] of R) {
  const parts = k.split('.'); let n = nested;
  parts.forEach((p, i) => { if (i === parts.length - 1) n[p] = t.type === 'cubicBezier' ? bez(t.value) : (Array.isArray(t.value) ? css(t.value) : t.value); else n = (n[p] ??= {}); });
}
const js = `// Mustard Bio design tokens. GENERATED by design-system/build.mjs — do not edit.\n`
  + `export const tokens = ${JSON.stringify(nested, null, 2)};\n`
  + `export const cssVar = (path) => \`var(--mb-\${path.replace(/\\./g, '-')})\`;\n`
  + `export const contrast = ${JSON.stringify(matrix, null, 2)};\nexport default tokens;\n`;
const dts = `// GENERATED by design-system/build.mjs — do not edit.\n`
  + `export declare const tokens: ${JSON.stringify(nested, null, 2).replace(/"([^"]+)":\s*"[^"]*"/g, '"$1": string').replace(/"([^"]+)":\s*\d+(\.\d+)?/g, '"$1": number')};\n`
  + `export declare const cssVar: (path: string) => string;\n`
  + `export declare const contrast: Record<string, Record<string, { ratio: number; level: string }>>;\n`
  + `export default tokens;\n`;

/* ---- 5. Figma (Tokens Studio) -------------------------------------------- */
const pct = (em) => { const n = parseFloat(em); return Number.isNaN(n) ? em : `${+(n * 100).toFixed(2)}%`; };
const figma = { global: {} };
const put = (path, obj) => { const p = path.split('.'); let n = figma.global; p.forEach((s, i) => { if (i === p.length - 1) n[s] = obj; else n = (n[s] ??= {}); }); };
for (const [k, t] of R) {
  if (k.startsWith('text.')) continue;
  if (k === 'bleed') continue;                 /* print-only; Figma has no mm */
  let type, value;
  if (t.type === 'color') { type = 'color'; value = css(t.value); }
  else if (t.type === 'dimension') {
    type = /radius/.test(k) ? 'borderRadius' : /space|gutter/.test(k) ? 'spacing'
         : /size/.test(k) ? 'fontSizes' : /tracking/.test(k) ? 'letterSpacing' : 'sizing';
    /* Tokens Studio wants font sizes unitless, and letter spacing as a percentage. */
    value = type === 'fontSizes' ? String(parseFloat(t.value))
          : type === 'letterSpacing' ? pct(t.value) : String(t.value);
  }
  else if (t.type === 'fontFamily') { type = 'fontFamilies'; value = Array.isArray(t.value) ? t.value[0] : t.value; }
  else if (t.type === 'fontWeight') { type = 'fontWeights'; value = t.value === 500 ? 'Medium' : 'Regular'; }
  else if (t.type === 'number' && k.startsWith('font.lineHeight')) { type = 'lineHeights'; value = `${+(t.value * 100).toFixed(0)}%`; }
  else continue;
  put(k, { value, type, description: t.description || undefined });
}
for (const [k, t] of R) {
  if (!k.startsWith('text.')) continue;
  const v = t.value;
  put(k, { type: 'typography', description: t.description || undefined, value: {
    fontFamily: Array.isArray(v.fontFamily) ? v.fontFamily[0] : v.fontFamily,
    fontWeight: v.fontWeight === 500 ? 'Medium' : 'Regular',
    fontSize: String(parseFloat(v.fontSize)),
    lineHeight: typeof v.lineHeight === 'number' ? `${+(v.lineHeight * 100).toFixed(0)}%` : String(v.lineHeight),
    letterSpacing: pct(v.letterSpacing),
    ...(v.textCase ? { textCase: v.textCase } : {}),
  } });
}
const figmaJson = JSON.stringify({ ...figma, $themes: [], $metadata: { tokenSetOrder: ['global'] } }, null, 2) + '\n';

/* ---- 6. tailwind preset --------------------------------------------------- */
const tw = `// Mustard Bio Tailwind preset. GENERATED by design-system/build.mjs — do not edit.\n`
  + `module.exports = {\n  theme: {\n    extend: {\n`
  + `      colors: ${JSON.stringify(Object.fromEntries([...R].filter(([k, t]) => t.type === 'color' && k.startsWith('color.')).map(([k, t]) => [k.slice(6), t.value])), null, 8).replace(/\n}/, '\n      }')},\n`
  + `      fontFamily: { sans: ${JSON.stringify(val('font.family.sans'))}, mono: ${JSON.stringify(val('font.family.mono'))} },\n`
  + `      fontSize: ${JSON.stringify(Object.fromEntries([...R].filter(([k]) => k.startsWith('font.size.')).map(([k, t]) => [k.slice(10), t.value])), null, 8).replace(/\n}/, '\n      }')},\n`
  + `      borderRadius: ${JSON.stringify(Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), val('radius.' + i)])))},\n`
  + `      spacing: ${JSON.stringify(Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((i) => ['mb-' + i, val('space.' + i)])))},\n`
  + `      transitionTimingFunction: { mb: ${JSON.stringify(bez(val('easing.out')))}, 'mb-loop': ${JSON.stringify(bez(val('easing.loop')))} },\n`
  + `      transitionDuration: ${JSON.stringify(Object.fromEntries([1, 2, 3, 4].map((i) => ['mb-' + i, String(val('duration.' + i)).replace('ms', '')])))},\n`
  + `    },\n  },\n};\n`;

/* ---- 7. the skill's stylesheet gets its :root from here ------------------ */
const SKILL_CSS = join(ROOT, 'skills/mustard-brand/assets/mustard.css');
const START = '/* TOKENS:START — generated by design-system/build.mjs. Do not edit by hand. */';
const END = '/* TOKENS:END */';
let skillCss = null;
if (existsSync(SKILL_CSS)) {
  const cur = await readFile(SKILL_CSS, 'utf8');
  const i = cur.indexOf(START), j = cur.indexOf(END);
  if (i >= 0 && j > i) skillCss = cur.slice(0, i) + START + '\n:root {' + rootBlock() + '\n}\n' + cur.slice(j);
  else console.warn('note: TOKENS markers not found in skills/mustard-brand/assets/mustard.css — skipped');
}

/* ---- write or check ------------------------------------------------------- */
const outputs = [
  [join(HERE, 'tokens.css'), tokensCss],
  [join(HERE, 'tokens.json'), tokensJson],
  [join(HERE, 'dist/tokens.scss'), scss],
  [join(HERE, 'dist/tokens.js'), js],
  [join(HERE, 'dist/tokens.d.ts'), dts],
  [join(HERE, 'dist/tokens.figma.json'), figmaJson],
  [join(HERE, 'dist/tailwind.preset.js'), tw],
  [join(HERE, 'dist/contrast.json'), JSON.stringify(matrix, null, 2) + '\n'],
  ...(skillCss ? [[SKILL_CSS, skillCss]] : []),
];
await mkdir(join(HERE, 'dist'), { recursive: true });

if (report) {
  const pad = (s, n) => String(s).padEnd(n);
  console.log('\nMustard Bio — ink on ground\n');
  const inkNames = [...new Set(Object.values(matrix).flatMap((m) => Object.keys(m)))];
  const gNames = Object.keys(matrix);
  process.stdout.write(pad('ink \\ ground', 24)); gNames.forEach((g) => process.stdout.write(pad(g, 13))); console.log();
  for (const i of inkNames) {
    process.stdout.write(pad(i, 24));
    gNames.forEach((g) => { const c = matrix[g][i];
      process.stdout.write(pad(c ? `${c.ratio} ${c.level === 'fail' ? 'FAIL' : c.level === 'AA-large' ? 'lg' : c.level}` : '-', 13)); });
    console.log();
  }
  console.log('\n"fail" is expected where the token says so: display-quiet and decoration are not body inks.\n');
}

/* ---- --audit: find brand colours that have drifted elsewhere in the repo --- */
if (process.argv.includes('--audit')) {
  const { readdir } = await import('node:fs/promises');
  const palette = [...R].filter(([k, t]) => t.type === 'color' && /^#[0-9A-Fa-f]{6}$/.test(String(t.value)))
    .map(([k, t]) => [k, String(t.value).toUpperCase()]);
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const dist = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
  const targets = ['site/app/globals.css', 'web/app/globals.css', 'web/lib/brand.ts',
    'identity/render/artwork.html', 'identity/render/stationery.html'];
  const drift = [];
  for (const rel of targets) {
    const abs = join(ROOT, rel);
    if (!existsSync(abs)) continue;
    const text = await readFile(abs, 'utf8');
    for (const m of text.matchAll(/#([0-9a-fA-F]{6})\b/g)) {
      const hex = ('#' + m[1]).toUpperCase();
      if (palette.some(([, v]) => v === hex)) continue;              /* exact match: fine */
      const near = palette.map(([k, v]) => [k, v, dist(hex, v)]).sort((a, b) => a[2] - b[2])[0];
      if (near && near[2] < 34) {                                    /* close but not equal */
        const line = text.slice(0, m.index).split('\n').length;
        drift.push({ rel, line, hex, token: near[0], value: near[1], d: Math.round(near[2]) });
      }
    }
  }
  console.log('\nDrift audit — colours close to a brand token but not equal to it.');
  console.log('(Distant colours are 3D materials and photographic grades, and are not listed.)\n');
  if (!drift.length) console.log('  none.\n');
  const seen = new Set();
  for (const d of drift) {
    const key = d.rel + d.hex; if (seen.has(key)) continue; seen.add(key);
    console.log(`  ${d.rel}:${d.line}  ${d.hex}  is ${d.d} from ${d.token} (${d.value})`);
  }
  console.log('\nDrift is not automatically wrong: a value may be a deliberate, better choice.');
  console.log('Check the contrast before changing anything that ships.\n');
}

let stale = 0;
for (const [p, content] of outputs) {
  const cur = existsSync(p) ? await readFile(p, 'utf8') : null;
  if (cur === content) continue;
  if (check) { console.error('stale: ' + p.replace(ROOT + '/', '')); stale++; }
  else { await writeFile(p, content); console.log('wrote ' + p.replace(ROOT + '/', '')); }
}
if (check) {
  if (stale) { console.error(`\n${stale} generated file(s) out of date. Run: node design-system/build.mjs\n`); process.exit(1); }
  console.log('design system: every generated file is up to date.');
}
