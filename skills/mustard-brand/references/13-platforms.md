# 13 — Platforms: sizes, safe areas and what gets cut

**Read this before choosing a size. Never invent one, and never default to a
print format for something that will be posted.**

The machine-readable version is `assets/formats.json`. It is the source of
truth; this page explains it. Declare the format on the artboard and the checker
verifies the size, the safe area and the crop:

```html
<div class="mb-art" id="post-01-capacity" data-format="instagram-portrait"
     style="width:1080px;height:1350px">
```

---

## Choose the format first

| The ask | Format | Pixels |
|---|---|---|
| "a social post" | `instagram-portrait` | 1080 × 1350 |
| "something for LinkedIn" | `linkedin-portrait` + `linkedin-landscape` for the link card | 1080 × 1350, 1200 × 628 |
| "a story" / "for WhatsApp" | `instagram-story` | 1080 × 1920 |
| "a carousel" | `instagram-square` | 1080 × 1080 per slide |
| "something for X" | `x-landscape` | 1600 × 900 |
| "a video thumbnail" | `youtube-thumbnail` | 1280 × 720 |
| "a flyer" | `a5-flyer` | 148 × 210 mm |
| "a poster" | `a3-poster` | 297 × 420 mm |
| "a deck" | `slide-16-9` | 1920 × 1080 |

Print sizes are for things that get **printed**. A PDF is for a printer or an
attachment, never for a feed. If you are unsure whether a piece is posted or
printed, ask — it changes everything about the layout.

---

## The two things that cut your work

### 1. The safe area — what the platform draws over

Every format in the registry has a `safe` inset. **All type and the logo live
inside it.** Background images fill the whole frame; nothing readable sits
outside.

The one that catches people: **a story has 310 px of platform chrome at the top
and 310 px at the bottom.** The avatar, name and close button sit in the top
band; the reply bar and any link sticker sit in the bottom one. A headline
placed 200 px from the top of a story is simply not visible.

### 2. The crop — what the platform cuts after you post

This is the part that is easy to miss, because the piece looks right when you
make it and wrong once it is live.

**Instagram's profile grid is 3:4, as of January 2025.** Your post is shown in
full in the feed, and cropped in the grid:

| You post | Grid cell | What it loses |
|---|---|---|
| 4:5 portrait (1080 × 1350) | 3:4 | about **6% off each side** |
| 1:1 square (1080 × 1080) | 3:4 | about **12.5% off each side** |

So a logo tucked against the left margin of a square post disappears from your
own grid. The registry carries a `sideInset` for this: on `instagram-portrait`
keep anything that must survive the grid inside **135 px** of the sides, and on
`instagram-square` inside **200 px**. The checker warns when something crosses
it, rather than erroring, because a piece that only has to work in the feed is
allowed to use the full width.

**Square is the worst format for grid survival.** Use 4:5 unless the piece is a
carousel.

Other crops worth knowing:

- **LinkedIn and X banners** are overlapped by the avatar on the lower left, and
  crop differently by device. Centre anything that matters.
- **A YouTube banner** only guarantees the centre 1546 × 423.
- **A YouTube thumbnail** has the duration chip bottom-right and a progress bar
  along the bottom edge once someone has watched it.
- **A link preview** (1200 × 628) may be letterboxed by whoever renders it.

---

## Placement, given all of that

- **Type sits inside the safe area. Always.** No exceptions for a clever crop.
- **Images fill the frame** and bleed past the safe area. That is what they are
  for.
- **The logo goes in the safe area too**, and for anything that must read in a
  grid, inside the `sideInset` as well.
- **Put the message in the middle band.** On a story that is the 1300 px between
  the two chrome bands; on a 4:5 post it is everything inside the side inset.
- **Never put type in a corner you have not checked.** Corners are where the
  avatar, the duration chip, the reply bar and the grid crop all live.

---

## Exporting

Build at the platform's own pixel size and render at `--scale 1`. Do not design
at some other size and scale it: platforms recompress, and a resampled file
loses the hairlines this brand depends on.

```bash
node skills/mustard-brand/scripts/render.mjs marketing/social-posts.html --scale 1
```

Print is the other way round: build in `mm`, render with `--dpi 300 --pdf`.

---

## Keeping this honest

Platform specs drift. `assets/formats.json` carries the date it was verified.
If a size looks wrong, check the platform's own help page, update the JSON, and
the checker and every piece follow automatically. Do not hard-code a size into
an artefact to work around a stale registry.
