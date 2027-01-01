# 02 — Colour

Source of truth: `design-system/tokens/` (W3C DTCG), built by
`node design-system/build.mjs`. The `:root` block in `../assets/mustard.css` is
**generated from it**, so the two cannot drift. Every ratio on this page is
computed, not asserted: regenerate it with `node design-system/build.mjs --report`,
or read `design-system/dist/contrast.json`.

Use the **semantic** tokens. They are grouped by the ground they are legal on,
which is the rule this whole page exists to state:

| Ground | Legal ink |
|---|---|
| off-white, white, stone, gray-1, sage | `--mb-ink-on-light-*` |
| charcoal | `--mb-ink-on-dark-*` |
| deep sea | `--mb-ink-on-deep-*` |

---

## The palette

| Token | Hex | CMYK | Role |
|---|---|---|---|
| `--mb-charcoal` | `#222F30` | 29 2 0 81 | Primary ink. Dark grounds. Buttons. The default. |
| `--mb-deepsea` | `#445E5F` | 28 1 0 63 | Secondary dark ground. Cards. 3D grounds. |
| `--mb-sage` | `#C9CBBE` | 1 0 6 20 | Quiet ground. The second half of a display line. |
| `--mb-lime` | `#A7E26E` | 26 0 51 11 | **The dose.** One per artefact. |
| `--mb-mint` | `#CEF79E` | 17 0 36 3 | Arrow tile. Highlight surface. Display second half on dark. |
| `--mb-offwhite` | `#F7F7F5` | 0 0 1 3 | Default light ground. |
| `--mb-stone` | `#E7E8E1` | 0 0 3 9 | Feature cards. 3D floors. |
| `--mb-gray-1` | `#EEEEEE` | 0 0 0 7 | Page bands, card frames. |
| `--mb-gray-2` | `#E4E3E3` | — | Hairlines only. |
| `--mb-white` | `#FFFFFF` | 0 0 0 0 | Plates, editorial grounds, paper. |

Inks:

| Token | Hex | On white | Use |
|---|---|---|---|
| `--mb-text` | `#222F30` | 13.84 AAA | Everything primary. |
| `--mb-text-2` | `#5C6B6C` | 5.56 AA | Secondary copy **on screen**. |
| `--mb-ink-print` | `#33494A` | 9.58 AAA | Labels and secondary copy **on paper**. |
| `--mb-mute-print` | `#66756F` | 4.84 AA | Quietest readable ink on white/off-white only. |
| `--mb-text-3` | `#8B8F86` | **3.30 FAIL** | Never type. See the defect note below. |

The proportion that makes it Mustard Bio: roughly **70% ground, 25% ink,
4% quiet (sage/stone), 1% lime.** If lime is more than a hundredth of the piece,
it has stopped being a dose.

---

## Contrast matrix

WCAG 2.1 ratios, computed from the palette. `AAA` ≥ 7, `AA` ≥ 4.5,
`lg` ≥ 3 (large text only: 24 px regular or 18.7 px at weight 500), `✗` below 3.

| ink ↓ / ground → | charcoal | deepsea | offwhite | white | stone | gray-1 | sage | lime | mint |
|---|---|---|---|---|---|---|---|---|---|
| charcoal | — | 1.99 ✗ | 12.90 AAA | 13.84 AAA | 11.22 AAA | 11.93 AAA | 8.42 AAA | 9.06 AAA | 11.48 AAA |
| white | 13.84 AAA | 6.97 AA | 1.07 ✗ | — | 1.23 ✗ | 1.16 ✗ | 1.64 ✗ | 1.53 ✗ | 1.21 ✗ |
| sage | 8.42 AAA | 4.24 lg | 1.53 ✗ | 1.64 ✗ | 1.33 ✗ | 1.42 ✗ | — | 1.08 ✗ | 1.36 ✗ |
| lime | 9.06 AAA | 4.56 AA | 1.42 ✗ | 1.53 ✗ | 1.24 ✗ | 1.32 ✗ | 1.08 ✗ | — | 1.27 ✗ |
| mint | 11.48 AAA | 5.78 AA | 1.12 ✗ | 1.21 ✗ | 1.02 ✗ | 1.04 ✗ | 1.36 ✗ | 1.27 ✗ | — |
| deepsea | 1.99 ✗ | — | 6.50 AA | 6.97 AA | 5.65 AA | 6.01 AA | 4.24 lg | 4.56 AA | 5.78 AA |
| text-2 | 2.49 ✗ | 1.25 ✗ | 5.19 AA | 5.56 AA | 4.51 AA | 4.80 AA | 3.38 lg | 3.64 lg | 4.62 AA |
| text-3 | 4.20 lg | 2.12 ✗ | 3.07 ✗ | 3.30 ✗ | 2.67 ✗ | 2.84 ✗ | 2.00 ✗ | 2.16 ✗ | 2.73 ✗ |

Read it as: **everything works on charcoal; almost nothing light works on light.**
That is the system — the brand puts its colour on dark and keeps light grounds
to ink and air.

---

## Hard rules

1. **One lime element per artefact.** Lime is a dose, not a colour. No lime
   ground, no lime panel, no lime type at text size.
2. **Lime on white is 1.53:1.** Never type, never an icon that must be seen,
   never the logo's dose on a light ground.
3. **Sage on light is display-only.** At 48 px+ it reads as a deliberate quiet
   half of a headline. At body size it is unreadable (1.53 on off-white).
4. **Mint is for the arrow tile and highlight surfaces on dark.** Mint type on
   light is 1.12:1.
5. **`--mb-text-3` is not an ink.** It fails AA on every ground in the system,
   including white. Use `--mb-ink-print` on paper, `--mb-text-2` on screen.
6. **Deep sea does not take sage.** Sage on deep sea is 4.24 and fails AA.
   The quiet ink on a deep sea ground is **stone** (5.65) or **mint** (5.78);
   primary text is white (6.97). The kit does this automatically inside
   `.mb-deep`, so use the class rather than setting the colour yourself.
7. **No raw hex in an artefact.** Tokens only; `brandcheck.mjs` enforces this.
8. **No tints or shades.** There is no "lime 20%". The one opacity the system
   allows is `rgba(255,255,255,.12)` for tags and `.22` for rule ticks on dark,
   and `rgba(167,226,110,.16)` behind a mint chip.
9. **`--mb-danger` (#C4553F) is not a brand colour.** It marks a "don't" in
   guidance material. It never appears in outward-facing work.

---

## Print

The CMYK values above are the brand's published builds — use them for coated
stock. For uncoated, expect lime and mint to dull; increase the lime by about
5% yellow rather than changing the hex.

Charcoal on uncoated prints heavier than it looks on screen. For large charcoal
flats, specify it as a rich black build rather than 100K.

The lime edge strip must be bled 3 mm past the trim or it will show a white
sliver after cutting.

---

## Resolved, and how

The old token file defined `--mb-text-3: #8B8F86` as "labels at 13px+ only".
13 px is not large text under WCAG and the colour is 3.30:1 on white: it failed
AA on every ground in the system, and the brand's own print templates were
already quietly working around it with undeclared darker values.

**Fixed at source.** The token is now `ink.on-light.decoration`, documented as
"rules, ticks and ornament only, never type", and the system declares the inks
that were missing:

| Token | Hex | On white | For |
|---|---|---|---|
| `--mb-ink-on-light-print` | `#33494A` | 9.58 | labels and secondary copy on paper |
| `--mb-ink-on-light-secondary` | `#5C6B6C` | 5.56 | secondary copy on screen |
| `--mb-ink-on-light-quiet` | `#66756F` | 4.84 | the quietest readable ink. Not on stone, gray-1 or sage |

`--mb-text-3` still exists as a legacy alias so nothing in the repo breaks.
`brandcheck.mjs` errors if it is ever used as a text colour.

## Still open

No Pantone has been nominated for lime. Match `#A7E26E` / CMYK 26 0 51 11 with
a printer once and record it in `design-system/tokens/primitives.json`.
