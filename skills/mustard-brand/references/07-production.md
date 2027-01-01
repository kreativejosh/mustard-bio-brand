# 07 — Production

How a composed artboard becomes a file someone can use.

The whole pipeline is HTML → headless Chromium → PNG or vector PDF. It is
deterministic, costs nothing, embeds real font outlines, and is the same
pipeline that produced the existing stationery and print artwork.

---

## One-time setup

```bash
cd mustard-brand
npm install
npx playwright install chromium
```

`brandcheck.mjs` has no dependencies and runs without this. Only rendering and
`brandcheck --deep` need Chromium.

---

## Render

```bash
node skills/mustard-brand/scripts/render.mjs <file.html> [options]
```

| Option | Default | Does |
|---|---|---|
| `--dpi <n>` | 300 | Raster density for **print** artboards (any sized in `mm`). |
| `--scale <n>` | 2 | Device scale factor for **screen** artboards (sized in `px`). |
| `--pdf` | off | Also write a vector PDF per print artboard, at bleed size. |
| `--trim` | off | Crop PNGs to `.mb-trim` (finished size) instead of full bleed. |
| `--only <id>` | — | Render one artboard. |
| `--out <dir>` | `./out` | Output directory. |

It serves the repo over localhost, so `/identity/assets/...` and
`/skills/mustard-brand/assets/mustard.css` resolve from any artboard. It waits for
webfonts, prints which fonts actually loaded, and lists any asset that 404'd —
**read those two lines**, because a missing font silently falls back to Helvetica
and the piece will look nothing like the brand.

Every element with `class="mb-art"` and an `id` is exported as `<id>.png`.
The id becomes the filename, so name them properly: `a5-flyer-open-day`, not
`artboard1`.

---

## Check

```bash
node skills/mustard-brand/scripts/brandcheck.mjs <file.html>          # static
node skills/mustard-brand/scripts/brandcheck.mjs <file.html> --deep   # + computed styles
```

Static catches off-palette colour, non-brand typefaces, weights that do not
exist, two doses in one artefact, transformed logos, forbidden claims, hype
language, em dashes, emoji, and guides left switched on.

`--deep` renders the page and measures what actually happened: real WCAG
contrast of every text node against its real background, the font families and
weights that really rendered, content overflowing its artboard, and how many
lime elements each artboard really has.

Errors fail the run. Warnings do not, but each one needs a stated reason.

---

## Print

### Sizes and bleed

Build print artboards in `mm`. The artboard is the **bleed box**; `.mb-trim`
is the finished edge; `.mb-safe` is the type area.

- Bleed: **3 mm** on every edge, the brand standard. The artboard is therefore
  trim + 6 mm in each dimension.
- Anything that touches an edge (the lime strip, a full-bleed image) must run
  all the way to the artboard edge, not to the trim.
- Nothing that must survive the guillotine goes outside `.mb-safe`.

### Press-ready PDFs

```bash
node skills/mustard-brand/scripts/render.mjs flyer.html --dpi 300 --pdf
python3 identity/render/pdfprep.py out
```

`pdfprep.py` is the repo's existing tool. It sets TrimBox and BleedBox on each
page and writes a CMYK companion via Ghostscript (`-cmyk.pdf`). It needs
`pikepdf` and `gs`:

```bash
pip install pikepdf && brew install ghostscript
```

What to send a printer: the `-cmyk.pdf`, plus the trim size, the bleed (3 mm),
the stock, and the finish. Say explicitly that lime `#A7E26E` is a brand colour
and must not be "corrected".

### Spot colour

If the job is spot rather than process, lime is the only candidate. Ask the
printer to match `#A7E26E` / CMYK 26 0 51 11 and proof it — do not nominate a
Pantone from memory, the brand has not specified one. **That is an open gap
worth closing with the printer once and recording in `design-system/`.**

---

## Decks

```bash
node skills/mustard-brand/scripts/render.mjs deck.html --pdf
```

PNGs at 1920 × 1080 (×2 = 3840 wide) import cleanly into Google Slides, Keynote
and PowerPoint — one image per slide, set as the slide background. The PDF is
for sending.

If the deck must be editable by someone else, hand over the PNGs plus this
skill, not a PowerPoint: the brand does not have an editable deck template and
building one in PowerPoint would lose the type and the grid. Say so.

---

## Social and screen

Build at final pixel size and render with `--scale 1` for an exact file, or
`--scale 2` for a retina asset to be downscaled. Platforms recompress: keep
type above the minimum sizes in `03-type.md` and avoid 1 px hairlines on
anything destined for Instagram.

---

## Video and motion

Seven loops already exist as MP4 in `identity/assets/motion/`. For a new one,
the pipeline is `identity/render/` (Three.js scenes in `scenes.js`, driven by
`drive.js`, encoded by `encode.sh`). Motion follows the brand curves:
`cubic-bezier(.16,1,.3,1)` for entrances, `cubic-bezier(.65,0,.35,1)` for loops,
at 200 / 400 / 800 / 1200 ms.

---

## Naming and handover

```
mustard-bio_<artefact>_<descriptor>_<size>_<yyyy-mm-dd>.<ext>
mustard-bio_flyer_open-day_a5_2026-12-30.pdf
mustard-bio_post_measured-not-guessed_1080x1350_2026-12-30.png
```

Hand over: the rendered files, the source `.html`, and the brandcheck output.
The HTML is the master — it is small, diffable, and anyone with this skill can
change the copy and re-render. Do not hand over only a flattened image.

---

## Where the source files should live

Finished marketing artefacts live in **`marketing/`** at the repo root — see
`marketing/README.md` and the pieces already there for the shape: one HTML file
per family, each artboard with a descriptive id, and a direction note in a
comment at the top of the file.

Rendered outputs go to `marketing/out/` (git-ignored). Anything the brand should
keep permanently belongs in `identity/assets/`. Packaging, stationery and
environment artwork stay with the originals in `identity/render/`.
