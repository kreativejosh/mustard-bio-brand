# 09 — The logo

The logo is **fixed artwork**. You place it, scale it proportionally and choose
a colour variant. You never redraw, re-space, retype, rotate, stretch, outline
or filter it.

> ## The logo is not a motif
>
> **Never take the logo apart and use the parts as artwork.** The eleven
> graduations, the doubled centre tick and the capsule `o` are the logo's own
> drawing. They are not a pattern library, a texture, a background, an icon set
> or a generator. Do not re-draw them, warp them, bend them around an arc,
> re-proportion them, re-space them, scatter, array, tile, animate or
> algorithmically generate from them.
>
> If a piece needs a graphic, make one that is not the logo: see
> `11-imagery.md` and `assets/generate.js`.
>
> **The single exception** is the scale rule device (`.mb-rule`), which the
> identity itself defines and already uses on the business card, compliments
> slip, notepad and merchandise — at its **fixed heights and proportions**,
> never altered. Using it as specified is brand. Changing it is not.

Geometry and construction: `docs/logo-reference.md`.
Files: `identity/assets/logo/`.

---

## The idea

A measurement scale whose eleven graduations trace an **M**. Ticks one to nine
sit on two straight lines that meet at the centre. The bold centre graduation is
**the dose**: medicine that is measured, not guessed.

The wordmark is IBM Plex Sans Regular, and its final **o is drawn as a capsule**
leaning 36.15°. It is a piece of artwork, not a typed character. The whole brand
grows out of this one drawing, which is why it is not negotiable.

---

## Choose the right file

| Use | File | Ratio (w:h) |
|---|---|---|
| **Dark ground — the signature version** | `primary-white-dose.svg` | 5.98 |
| Light ground | `primary-charcoal.svg` | 5.98 |
| Dark ground, one colour | `primary-white.svg` | 5.98 |
| One colour: etching, embossing, stamps, fax | `primary-black.svg` | 5.98 |
| The mark already appears nearby (page 2 of a document) | `wordmark-charcoal.svg` / `-white.svg` | 5.33 |
| The scale alone: end panels, watermarks, square formats | `mark-charcoal.svg` / `mark-white.svg` / `mark-white-dose.svg` | 1.56 |
| **Below 24 px / 8 mm tall** | `mark-small-charcoal.svg` / `-white.svg` | 1.28 |
| Favicon, app tile, avatar | `app-icon.svg` | 1:1 |

`logo/svg/` holds the logo-phase originals. Prefer `identity/assets/logo/`.

---

## Colour

Recolour only. The geometry never changes.

| Ground | Lockup | The dose graduation |
|---|---|---|
| **Light** (off-white, white, stone, sage) | Dark Charcoal `#222F30` | **stays charcoal** — lime on white is 1.53:1 and disappears |
| **Dark** (charcoal, deep sea) | White | **Fresh Lime `#A7E26E`** (9.06:1 on charcoal). The signature version |
| One colour | Pure black or pure white | same as the lockup |
| **Over imagery or 3D** | White, on a white base plate when the image is busy | lime |

Never any other colour. Never a gradient, a tint, an outline or a drop shadow.

---

## Clear space and minimum size

**x = the cap height of the wordmark.**

- **Clear space = 0.5x on all four sides.** Nothing enters it: no type, no rule,
  no image edge, no page trim. More is always fine.
- **Minimum lockup: 120 px on screen / 30 mm in print** (width).
- **Minimum mark: 24 px.** Below that the eleven fine graduations fill in and
  the M closes up — switch to `mark-small-*.svg`, which keeps the silhouette
  with seven graduations at a wider pitch.

---

## Placement and scale

Measured from the brand's own 38 finished artboards:

- **Logo width ≈ 27% of the canvas width** (median; most pieces 20–33%).
- Small formats go larger: a business card runs 46–50%, an ID badge 62%.
- **Top-left is the default.** The logo anchors the same left margin everything
  else hangs off (x = 4–13% of the width).
- Bottom-left is correct when the statement is high and the logo signs off.
- **Centred only** on a lone sign, a facade, an end panel or a bottle wrap —
  never on a flyer, poster, slide or post.
- On a light ground with imagery or texture behind it, put it on a white plate
  (`.mb-plate`, radius 16).

```html
<!-- dark ground -->
<img src="/identity/assets/logo/primary-white-dose.svg" alt="Mustard Bio" style="width:27%">

<!-- light ground, over imagery -->
<span class="mb-plate" style="width:30%">
  <img src="/identity/assets/logo/primary-charcoal.svg" alt="Mustard Bio">
</span>
```

Set **width only** and let the height follow. Never set both.

### The watermark

The **mark** (never the lockup) at 6–8% opacity, very large, bleeding off a
corner. Established on the business card front. Never above 10%, never the full
lockup, never more than one per piece.

---

## Do

- Use the SVG. It is vector and it is already correct.
- Scale proportionally, by width.
- Give it 0.5x of clear space, and more where there is room.
- Pick the variant that matches the ground, not the one you used last time.
- On a busy ground, use a white plate.
- Keep it in the same corner across a set.

## Do not

These are the brand's own named misuses, plus the ones that come up most.

- **Stretch or condense it.** `scaleX`, `scaleY`, setting both width and height.
- **Rotate or skew it.** The one exception is a bottle wrap, where the whole
  artwork is rotated −90° for the print die.
- **Put it on a low-contrast ground** — white on lime, charcoal on deep sea.
- **Retype the o.** The capsule is artwork. Never set "Mustard Bio" in type
  next to the mark and call it the lockup.
- **Use the logo's parts as a motif** — graduations as a pattern, the capsule as
  an icon, the mark warped into a graphic. This is the most serious misuse in
  the list, because it looks deliberate and it dilutes the one fixed thing the
  brand has.
- Recolour it with a CSS `filter`, or fill it with a gradient or a photograph.
- Add an outline, shadow, glow, bevel or container the brand has not defined.
- Rebuild the lockup by placing the mark and the wordmark yourself — the gap is
  0.62 × cap height and it is already built into the SVG.
- Change the gap, the alignment or the mark's relative size.
- Put type, a rule or an image inside the clear space.
- Use the mark as a bullet, an icon or a list marker.
- Use it below its minimum size, or use the full mark where Mark S belongs.
- Use anything from `logo/images/` in outward-facing work: those are logo-phase
  mockups containing an invented location and product name.
- Animate it tick-by-tick in a static piece. `identity/assets/motion/markbuild.mp4`
  is the one approved build animation, used once, as an opener.

`brandcheck.mjs` catches the transform, the filter and the `logo/images/` cases.
The rest are on you.
