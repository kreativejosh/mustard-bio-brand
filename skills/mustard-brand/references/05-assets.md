# 05 — Asset index

**Read `10-origination.md` first.** Most of what is catalogued here was made for
the **website**: the seven illustrations, the 3D renders, the motion loops and
the flat art exports are one frozen output of the brand's generative system,
dressed for that job. **Marketing does not wear them.** Generate artwork for
each piece with `assets/generate.js`.

What is always reused: the **logo**, the **typefaces**, the **tokens** and the
**devices**. What is never reused in marketing: `illustrations/`, `render/`,
`3d/`, `motion/`, `art/`. `brandcheck` enforces it.

This page remains the index — so you know what exists, what the house style of
the drawn layer is, and what is available for the website and the brand site.

Everything you may place, where it is, and when it is right.
Reference assets by repo-relative path; the renderer serves the repo root, so
`/identity/assets/...` resolves from any artboard.

**Never regenerate an asset that already exists.** Never recolour an SVG by
editing its paths — the logo files are fixed artwork.

---

## Logo — `identity/assets/logo/`

| File | Ratio (w:h) | Use |
|---|---|---|
| `primary-white-dose.svg` | 5.98 | **The signature.** Dark grounds. White lockup, lime dose. |
| `primary-charcoal.svg` | 5.98 | Light grounds. Dose stays charcoal. |
| `primary-white.svg` | 5.98 | Dark grounds, one-colour print, etching. |
| `primary-black.svg` | 5.98 | One-colour print, stamps, fax, laser. |
| `wordmark-charcoal.svg` / `-white.svg` | 5.33 | Where the mark already appears nearby (e.g. a second page). |
| `mark-charcoal.svg` / `mark-white.svg` / `mark-white-dose.svg` | 1.56 | The scale alone. App icon contexts, watermarks, end panels. |
| `mark-small-charcoal.svg` / `mark-small-white.svg` | 1.28 | **Below 24 mm / 90 px.** Seven graduations; the eleven fill in at small sizes. |
| `app-icon.svg` | 1:1 | Favicon, app tile, avatar. |

Also at `logo/svg/` (the logo-phase originals) — prefer `identity/assets/logo/`.

**Watermark use:** the mark at 6–8% opacity, bleeding off a corner at large
scale, is an established device (business card front). Mark only, never the
lockup, never above 10% opacity.

## Illustrations — `identity/assets/illustrations/`

Seven generative line drawings, `viewBox="0 0 114 114"`, 1 px stroke,
`stroke="currentColor"` — they take the colour of whatever you put them in.

| File | Reads as | Good for |
|---|---|---|
| `dose.svg` | A radial scale with one long graduation | Precision, measurement, the brand idea itself |
| `scale.svg` | The eleven graduations, thickened | Calibration, standards, QC |
| `capsules.svg` | Nested leaning capsules | Product, oral solid dosage |
| `lattice.svg` | A woven zig-zag field | Structure, process, systems |
| `flow.svg` | Interfering sine waves | Throughput, continuous process, data |
| `network.svg` | A fully connected 11-point graph | Integration, partners, distribution |
| `layers.svg` | Four isometric planes, the top one ruled | **The intelligence layer.** Use for Maverick OS. |

Size them large (40–60% of their panel) and quiet. One per artefact.

**Inline the SVG — never `<img>` or `<object>`.** Loaded as a separate document,
`stroke="currentColor"` resolves to black and the drawing vanishes on a dark
ground. The `illo()` helper in `templates/_helpers.html` fetches and inlines it
for you; set the colour on the parent.

Scale the stroke with the box so a hairline stays a hairline:
`stroke-width: calc(114 / <rendered px width>)` if you need it visually constant.

## 3D stills — `identity/assets/3d/` and `identity/assets/render/`

| File | Size | Reads as |
|---|---|---|
| `3d/flow-dark.jpg` | 1600×1200 | Dark flowing ribbon field. Backgrounds for charcoal grounds. |
| `3d/flow-light.jpg` | 1600×1200 | The light version. |
| `3d/flow-wide.jpg` | 1600×533 | **3:1.** Billboards, banners, email headers. |
| `3d/blob-deep.jpg` | 1600×1200 | Metaball on deep sea. Abstract, calm. |
| `3d/mark-glass-light.jpg` | 1600×1200 | The mark in glass. Hero / cover. |
| `render/asset-capsule-dark.jpg` / `-light.jpg` | 2400×1800 | Capsule hero. The product. |
| `render/asset-tablets.jpg` | 2400×1800 | Tablets. Oral solid dosage. |
| `render/asset-pack.jpg` | 2400×1800 | Packaging. Contract manufacturing. |
| `render/asset-tubes.jpg`, `asset-flask.jpg` | 2400×1800 | Process, lab. |
| `render/asset-helix.jpg`, `asset-blob.jpg` | 2400×1800 | Abstract. Technology, Maverick OS. |
| `render/asset-mark-dark.jpg` / `-light.jpg` | 2400×1800 | The mark as a 3D object. Covers. |
| `render/facility-facade.jpg`, `facility-corridor.jpg` | 2400×1800 | The building and its interior. Manufacturing. |
| `render/billboard.jpg` | 2400×1800 | A billboard *mockup* — presentation only, not artwork. |

Everything is 4:3 except `flow-wide`. Crop with `object-fit: cover`, never
stretch. These renders are the brand's imagery until real photography exists.

## Motion — `identity/assets/motion/`

Seven loops as MP4 with a JPG poster: `blob`, `blob-charcoal`, `capsule`,
`flow`, `helix`, `markbuild`, `tubes`. For screens, stands and digital OOH.
`markbuild` is the logo drawing itself — use it once, as an opener, never as a
loop behind content.

## Icons — `web/lib/brand.ts` → `ICONS`

26 hairline icons, 24 px grid, 1.25 stroke, drawn as SVG inner markup:
`capsule tablet blister flask vial scale carton batch line sensor chart quality
automation temperature pressure factory chip network document shipping global
time access person check alert arrow-right arrow-out`

```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25"
     stroke-linecap="round" stroke-linejoin="round" width="24" height="24">
  <!-- paste the inner markup for the icon -->
</svg>
```

Interface and diagrams only. Never decorative, never in a headline, never
coloured lime.

## Stationery — `identity/assets/stationery/`

17 items, print-ready: `print/` has 300 dpi PNG at trim plus RGB and CMYK PDFs
with 3 mm bleed; `preview/` has JPGs for showing in decks.

business card (front/back) · letterhead · continuation sheet · compliments slip ·
DL and C4 envelopes · presentation folder · notepad · notebook cover ·
document template · report cover · invoice · staff ID (front/back) ·
visitor pass · sticker sheet · email signature

**These are finished. Do not redesign them.** For a variant, copy the item's
geometry from `identity/render/stationery.html` and change only the content.

## Flat artwork references — `identity/assets/art/`

`badge billboard card-back card-front carton-front flyer letterhead notebook
poster wayfinding` — flat exports of the pieces defined in
`identity/render/artwork.html`.

These are **evidence of the grammar, not templates**. Read them to see how the
brand solves a format; do not copy their layout into a new piece.

## Merchandise renders — `identity/assets/render/`

`tee-ink-front/back`, `tee-stone-front/back`, `tote-ink`, `tote-natural`,
`merch-mugs`, `merch-bottles`, `merch-lanyard`, `merch-bands` — mockups for
presentation. The printable artwork is in `identity/render/artwork.html`.

## Fonts

`identity/assets/fonts/` and `source/fonts/` — IBM Plex Sans 400/500 and
IBM Plex Mono 400/500, WOFF, SIL OFL. `assets/mustard.css` loads them by
relative path. No other weights exist; do not request them.

---

## Do not use

- `logo/images/*` — logo-phase mockups containing an invented location and
  product name. Banned in outward-facing work.
- Stock that **looks** like stock: the grinning model with a pill bottle, the
  staged handshake, the blue-lit laboratory. Licensed photography is allowed in
  marketing when it is chosen hard against the direction in `11-imagery.md` and
  graded to match. The old blanket ban was a website rule.
- Generated imagery presented as though it were real staff or a real facility.
  For position while a layout is approved: fine, and label it. Shipped as
  though it were a photograph of this company: never, and in a regulated
  category that is a real problem rather than a shortcut.
- Icons, illustrations or UI from other brands, including IBM's — the typeface
  is shared, nothing else is.
