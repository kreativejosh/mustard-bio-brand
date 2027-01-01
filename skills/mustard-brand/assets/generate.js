/* ============================================================================
   Mustard Bio — supporting artwork generator.

   These draw the QUIET SECOND BEAT of a piece: the structural graphic that sits
   under or beside the hero. The hero is almost always a brand image — see
   references/11-imagery.md. Do not let a generated graphic carry a piece on its
   own unless the idea genuinely is a diagram.

   ------------------------------------------------------------------ THE RULE
   NOTHING HERE TOUCHES THE LOGO. The eleven graduations, the doubled centre
   tick and the capsule "o" are the logo's own artwork. They are never
   re-drawn, warped, bent around an arc, re-proportioned, re-spaced, arrayed or
   generated from. The logo is placed, as a supplied SVG, and nothing else.

   The one exception is the scale rule device (.mb-rule), which the identity
   already defines and uses on the stationery — at its FIXED heights and
   proportions, never altered. See references/09-logo.md.
   ---------------------------------------------------------------------------

   Usage:
     <script src="/skills/mustard-brand/assets/generate.js"></script>
     <script>document.write(MB.contour({ w: 900, h: 400, seed: 'open-day' }))</script>

   Every generator returns an inline <svg>, stroke="currentColor", inheriting
   colour from its parent; is deterministic for a seed; and marks at most one
   element in lime when dose:true.
   ========================================================================= */
(function (root) {
  'use strict';

  /* seeded PRNG so a piece is reproducible */
  function rng(seed) {
    let h = 1779033703 ^ String(seed).length;
    for (let i = 0; i < String(seed).length; i++) {
      h = Math.imul(h ^ String(seed).charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    let a = h >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const n = (v) => Number(v.toFixed(2));

  function wrap(o, body, extra) {
    const w = o.w, h = o.h;
    const sw = (o.stroke != null ? o.stroke : 1) * (Math.min(w, h) / 114);
    return `<svg viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor"`
      + ` stroke-width="${n(sw)}" stroke-linecap="${o.cap || 'butt'}" stroke-miterlimit="10"`
      + ` style="width:100%;height:auto;display:block"${extra || ''}>`
      + `<title>Mustard Bio artwork</title>${body}</svg>`;
  }
  const DOSE = ' stroke="var(--mb-accent-dose, #A7E26E)"';

  const G = {};

  /* --- 2. TOLERANCE --------------------------------------------------------
     A measured trace running between an upper and a lower limit, with the
     reading that matters marked. "Measured, not guessed" drawn literally.
     Use for process control, quality, monitoring, Maverick OS.                */
  G.tolerance = function (o) {
    o = Object.assign({ w: 600, h: 300, points: 64, band: 0.3, seed: 1, dose: true, stroke: 1 }, o);
    const r = rng(o.seed), mid = o.h / 2, half = o.h * o.band;
    const k1 = 0.4 + r() * 1.6, k2 = 1.2 + r() * 2.4, ph = r() * 6.3;
    let d = '', v = 0;
    const pts = [];
    for (let i = 0; i <= o.points; i++) {
      const t = i / o.points;
      v = Math.sin(ph + t * Math.PI * 2 * k1) * 0.52 + Math.sin(ph * 1.7 + t * Math.PI * 2 * k2) * 0.26;
      const x = n(t * o.w), y = n(mid + v * half * 0.92);
      pts.push([x, y]);
      d += (i ? 'L' : 'M') + x + ' ' + y;
    }
    let body = `<path d="M0 ${n(mid - half)}H${o.w}" stroke-dasharray="${n(o.w / 90)} ${n(o.w / 60)}"/>`
      + `<path d="M0 ${n(mid + half)}H${o.w}" stroke-dasharray="${n(o.w / 90)} ${n(o.w / 60)}"/>`
      + `<path d="${d}"/>`;
    if (o.dose) {
      const p = pts[Math.floor(pts.length * (0.3 + r() * 0.4))];
      const t = Math.min(o.w, o.h) / 114;
      body += `<path d="M${p[0]} ${n(mid - half)}V${n(mid + half)}"${DOSE} stroke-width="${n(t * 2.2)}"/>`;
    }
    return wrap(o, body, ' stroke-linejoin="round"');
  };

  /* --- 4. STRATA -----------------------------------------------------------
     Isometric planes with one of them ruled: the intelligence layer sitting
     over production. Count, spacing and which plane is ruled are all free.
     Use for the software, the platform, the layer.                            */
  G.strata = function (o) {
    o = Object.assign({ w: 480, h: 480, layers: 4, ruled: 0, gap: 1, lines: 14, seed: 1, dose: false, stroke: 1 }, o);
    const r = rng(o.seed), cx = o.w / 2;
    const pw = o.w * 0.42, ph = pw * 0.32;
    const span = o.h * 0.52 * o.gap, top = o.h / 2 - span / 2;
    const ruled = o.ruled === 'random' ? Math.floor(r() * o.layers) : o.ruled;
    let body = '';
    for (let k = 0; k < o.layers; k++) {
      const y = top + (o.layers === 1 ? span / 2 : (k / (o.layers - 1)) * span);
      const L = [cx - pw, y], T = [cx, y - ph], Rt = [cx + pw, y], B = [cx, y + ph];
      body += `<path d="M${n(L[0])} ${n(L[1])}L${n(T[0])} ${n(T[1])}L${n(Rt[0])} ${n(Rt[1])}L${n(B[0])} ${n(B[1])}Z"/>`;
      if (k === ruled) {
        let d = '';
        for (let i = 1; i < o.lines; i++) {
          const f = i / o.lines;
          const sx = L[0] + (B[0] - L[0]) * f, sy = L[1] + (B[1] - L[1]) * f;
          d += `M${n(sx)} ${n(sy)}L${n(sx + T[0] - L[0])} ${n(sy + T[1] - L[1])}`;
        }
        body += `<path d="${d}"/>`;
      }
    }
    if (o.dose) {
      const y = top + (ruled / Math.max(1, o.layers - 1)) * span;
      const t = Math.min(o.w, o.h) / 114;
      body += `<path d="M${n(cx)} ${n(y - ph - o.h * 0.10)}V${n(y - ph)}"${DOSE} stroke-width="${n(t * 2.2)}"/>`;
    }
    return wrap(o, body, ' stroke-linejoin="round"');
  };

  /* --- 6. WEAVE ------------------------------------------------------------
     The lattice opened into an interference field: two sets of lines crossing,
     the spacing drifting. Use for process, throughput, systems, networks.     */
  G.weave = function (o) {
    o = Object.assign({ w: 600, h: 400, lines: 15, angle: 0.34, drift: 0.22, seed: 1, dose: false, stroke: 1 }, o);
    const r = rng(o.seed);
    const ph = r() * Math.PI * 2;
    const step = o.h / o.lines;
    const rise = o.w * o.angle;
    let d = '';
    for (let i = -o.lines; i <= o.lines * 2; i++) {
      /* two regular families, each drifting smoothly: a weave, not a scribble */
      const y = i * step;
      const dr = 1 + Math.sin(ph + i * 0.42) * o.drift;
      d += `M0 ${n(y)}L${o.w} ${n(y + rise * dr)}`;
      d += `M0 ${n(o.h - y)}L${o.w} ${n(o.h - y - rise * dr)}`;
    }
    let body = `<g clip-path="url(#mbw${o.seed})"><path d="${d}"/></g>`
      + `<defs><clipPath id="mbw${o.seed}"><rect width="${o.w}" height="${o.h}"/></clipPath></defs>`;
    if (o.dose) {
      const x = o.w * (0.3 + r() * 0.4), t = Math.min(o.w, o.h) / 114;
      body += `<path d="M${n(x)} 0V${o.h}"${DOSE} stroke-width="${n(t * 2.2)}"/>`;
    }
    return wrap(o, body);
  };

  /* --- CONTOUR -------------------------------------------------------------
     Level lines across a surface. Reads as mapping, process, a condition being
     tracked. Nothing to do with the logo; it is a landscape, not a scale.
     Use large and quiet, bled off two edges, behind or beside the hero.       */
  G.contour = function (o) {
    o = Object.assign({ w: 800, h: 500, levels: 22, relief: 1, detail: 1, seed: 1, dose: false, stroke: 1 }, o);
    const r = rng(o.seed);
    const a = [], b = [], c = [];
    for (let i = 0; i < 3; i++) { a.push(0.7 + r() * 1.8); b.push(0.4 + r() * 1.3); c.push(r() * 6.28); }
    /* each level is a continuous line across the surface, displaced by a smooth
       field: a terrain read in section, not a scale read off a baseline */
    const steps = 160;
    let body = '';
    for (let L = 0; L < o.levels; L++) {
      const yBase = (L + 0.5) / o.levels * o.h;
      const q = L / (o.levels - 1);
      let d = '';
      for (let i = 0; i <= steps; i++) {
        const t = i / steps, x = t * o.w;
        let v = 0;
        for (let k = 0; k < 3; k++)
          v += Math.sin(t * Math.PI * 2 * a[k] * o.detail + c[k] + q * b[k] * 4) * (1 / (k + 1.4));
        const amp = (o.h / o.levels) * 1.5 * o.relief * (0.45 + 0.55 * Math.sin(q * Math.PI));
        d += (i ? 'L' : 'M') + n(x) + ' ' + n(yBase + v * amp * 0.5);
      }
      body += `<path d="${d}"/>`;
    }
    return wrap(o, body, ' stroke-linejoin="round" stroke-linecap="round"');
  };

  /* --- MATRIX --------------------------------------------------------------
     A sampling grid: every cell measured, one cell marked. Reads as batch
     testing, QC, coverage. Crosses and dots, never ticks on a baseline.       */
  G.matrix = function (o) {
    o = Object.assign({ w: 600, h: 400, cols: 16, rows: 10, mark: 'cross', seed: 1, dose: true, stroke: 1 }, o);
    const r = rng(o.seed);
    const cw = o.w / o.cols, ch = o.h / o.rows;
    const s0 = Math.min(cw, ch) * 0.2;
    const dC = Math.floor(r() * o.cols), dR = Math.floor(r() * o.rows);
    let body = '';
    for (let j = 0; j < o.rows; j++) for (let i = 0; i < o.cols; i++) {
      const x = cw * (i + 0.5), y = ch * (j + 0.5);
      const isDose = o.dose && i === dC && j === dR;
      const f = isDose ? 2.1 : 0.55 + ((i * 7 + j * 13) % 5) / 5 * 0.75;
      const k = s0 * f;
      const el = o.mark === 'dot'
        ? `<circle cx="${n(x)}" cy="${n(y)}" r="${n(k * 0.7)}"/>`
        : `<path d="M${n(x - k)} ${n(y)}H${n(x + k)}M${n(x)} ${n(y - k)}V${n(y + k)}"/>`;
      body += isDose ? el.replace('/>', `${DOSE}/>`) : el;
    }
    return wrap(o, body, ' stroke-linecap="round"');
  };

  root.MB = Object.assign(root.MB || {}, G, { rng: rng });
})(typeof window !== 'undefined' ? window : globalThis);
