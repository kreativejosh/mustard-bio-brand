# 04 — Artefacts: sizes and recipes

Every artefact family, with the exact canvas, the bleed and safe area, and a
composition recipe. The recipe is a starting structure, not a template to fill:
it tells you where the five moves of the composition law go in that format.

**Rendering sizes.** Build print artefacts at **1 px = 1 mm × 3.78** (i.e. CSS
`mm` units) and export with `--dpi 300`, or build in px at 300 dpi directly.
Screen artefacts are built at their final pixel size, 1:1. See `07-production.md`.

---

## Size table

### Presentation

| Artefact | Canvas | Bleed | Margin | Notes |
|---|---|---|---|---|
| Slide, 16:9 | 1920 × 1080 px | — | 120 px | The default deck. |
| Slide, 4:3 | 1600 × 1200 px | — | 110 px | Only if the venue demands it. |
| Slide, 16:10 | 1920 × 1200 px | — | 120 px | — |

### Paper

| Artefact | Trim | Bleed box | Margin | Notes |
|---|---|---|---|---|
| A6 flyer / invite | 105 × 148 mm | 111 × 154 | 9 mm | Handout. |
| A5 flyer | 148 × 210 mm | 154 × 216 | 12 mm | The event workhorse. |
| A4 flyer / one-pager | 210 × 297 mm | 216 × 303 | 18 mm | Also the leave-behind. |
| DL flyer | 99 × 210 mm | 105 × 216 | 10 mm | Rack and envelope insert. |
| A3 poster | 297 × 420 mm | 303 × 426 | 20 mm | Indoor. |
| A2 poster | 420 × 594 mm | 426 × 600 | 28 mm | Indoor / foyer. |
| A1 poster | 594 × 841 mm | 600 × 847 | 40 mm | — |
| Report / deck cover | 210 × 297 mm | 216 × 303 | 18 mm | — |
| Business card | 85 × 55 mm | 91 × 61 | 7 mm | Already built; see `identity/render/stationery.html`. |

### Event and environment

| Artefact | Trim | Bleed | Safe area | Notes |
|---|---|---|---|---|
| Roll-up banner | 850 × 2000 mm | +50 mm bottom | Keep all content **above 2200 mm from floor equivalent**: nothing vital in the bottom 300 mm (the base hides it) or the top 100 mm. | Build at 1/4 scale (212.5 × 500 mm) at 300 dpi if the file gets heavy. |
| Pull-up, wide | 1500 × 2000 mm | +50 mm bottom | as above | — |
| Backdrop / step-and-repeat | 3000 × 2400 mm | 50 mm | 300 mm | Logo repeat only; see recipe. |
| Table tent | 100 × 210 mm folded | 3 mm | 10 mm | Two faces, same artwork. |
| Exhibition panel | 1000 × 2000 mm | 10 mm | 80 mm | — |
| Name badge | 100 × 140 mm | 3 mm | 8 mm | Hole 12 mm from top. |
| Lanyard print | 900 × 20 mm | 3 mm | — | Repeat; see `identity/render/artwork.html` `#band-*`. |
| Wayfinding sign | 900 × 1200 mm | — | 56 mm | Built already; `#wayfinding`. |
| Facade sign | ratio 4.6 : 1 | — | — | Lockup centred, charcoal ground. |

### Social and digital

| Artefact | Pixels | Safe area | Notes |
|---|---|---|---|
| Square post | 1080 × 1080 | 76 px | LinkedIn, Instagram. |
| Portrait post | 1080 × 1350 | 76 px | Best reach on LinkedIn and Instagram. |
| Story / Reel cover | 1080 × 1920 | 250 px top, 320 px bottom | UI eats both ends. |
| LinkedIn link card | 1200 × 627 | 60 px | — |
| Open Graph / X card | 1200 × 630 | 60 px | Route exists: `site/app/og/[file]/route.tsx`. |
| LinkedIn company banner | 1128 × 191 | Logo must clear the left 250 px (avatar overlap). | — |
| X / YouTube banner | 1500 × 500 / 2560 × 1440 | centre 1546 × 423 | — |
| Email header | 1200 × 400 | 60 px | — |
| Email signature | 600 × 180 | — | Built: `identity/assets/stationery/print/email-signature.png`. |
| Leaderboard ad | 728 × 90 | 10 px | Logo + 4 words + button. |
| MPU ad | 300 × 250 | 16 px | — |
| Half-page ad | 300 × 600 | 20 px | — |
| Mobile banner | 320 × 50 | 8 px | Mark only, no lockup. |

### Packaging and product

| Artefact | Size | Notes |
|---|---|---|
| Carton front | 1000 × 620 px @ build scale | Partner brand leads; Mustard Bio is "Manufactured by" in the charcoal foot bar. |
| Carton side / end / top | 1000 × 240 / 620 × 240 / 1000 × 240 | Lime strip at the foot of side and end. |
| Blister foil | 1000 × 480 | Mono only, 2 × 5 grid. |
| Bottle wrap | 2048 × 2048 | Lockup rotated −90°, centred. |
| Label, generic | per spec | Mono data block + rule device. |

All packaging artwork already exists as a reference in
`identity/render/artwork.html`. **White-label rule: the partner's brand leads;
Mustard Bio appears only as the manufacturer.**

### Merchandise

Tee, tote, mug, lanyard, wristband, notebook and bottle artwork exist in
`identity/render/artwork.html` and as renders in `identity/assets/render/`.
Prints are one-colour: charcoal on light fabric, white on dark, lime only as
the dose tick in the rule device.

---

## Recipes

### Deck / presentation

A Mustard Bio deck is **one idea per slide, set large, on alternating grounds.**
Do not build a slide that needs to be read; build one that can be glanced at
while someone talks.

Use these seven slide types and nothing else:

1. **Cover** — charcoal ground. White-dose lockup top-left. Two-tone display
   statement filling the lower-left two thirds. Mono label bottom-left: the
   audience and date. One calibration rule bottom-right. *No image.*
2. **Section divider** — charcoal or deep sea. Mono section number top-left
   (`02`), display section title centre-left, nothing else.
3. **Statement** — off-white. One two-tone sentence at display 2 on the left
   margin, set **high (top third) or low (bottom third), never centred** — see
   `08-direction.md`. One mono label at the opposite edge. Enormous air. The
   most under-used slide and the best one.
4. **Split** — off-white. Left column anchored to the **top third**, not centred:
   tag, heading, 2–3 short paragraphs.
   Right column: one image or illustration in a 16 px-radius frame, full-bleed
   to the right edge. 5/7 split, not 50/50.
5. **Three-up** — off-white or stone. A mono-numbered row of three: `01 / 02 / 03`,
   each with an H2 and two lines of body. Hairline above each, not boxes.
6. **Data** — white. One figure per `.mb-stat`, tabular numerals, mono label
   beneath. Four across maximum. Chart colours: charcoal for the series that
   matters, sage/stone for the rest, lime for the single point being argued.
7. **Close** — charcoal. Lockup centred or top-left, the tagline or the ask,
   contact as mono labels, one split button if there is an action.

Rhythm: cover (dark) → statement (light) → split (light) → divider (dark) →
three-up (light) → data (white) → close (dark). Dark slides punctuate; a deck
that is all dark is exhausting and a deck that is all light is forgettable.

Export: `--pdf` for sending, PNG per slide at 1920 px for Google Slides or
Keynote import. See `07-production.md`.

### A4 / A5 flyer

Off-white ground. Three horizontal bands with unequal weight:

- **Head (top ~14%)** — logo on a white plate, left; one tag, right.
- **Statement (next ~30%)** — the two-tone display line, full measure, left margin.
- **Image (next ~34%)** — one render or photograph, 24 px-radius frame, full
  width inside the margin.
- **Foot (remaining)** — two mono-numbered columns of body copy, then the
  domain bottom-left and a split button bottom-right.

The dose: the lime square in the head tag. Nothing else lime.

For A5, drop to two body columns of one paragraph each, or one column.

### Event flyer

Same skeleton as the A4 flyer, with the event's facts added as a **mono data
block** — this is where the brand's manufacturing language earns its keep:

```
DATE      00 Month 0000
TIME      00:00 – 00:00
VENUE     Venue name, City
ENTRY     By invitation
```

Set it as a two-column mono grid with a hairline above, bottom-left, label
column in `--mb-ink-print` and value column in `--mb-text`. Put the dose in the
lime edge strip at the foot instead of a tag, so the tag slot can carry the
event name.

If the event has its own name, that name is the display statement and
Mustard Bio appears as the logo plus a mono "Hosted by" label — the company
does not shout over its own event.

### Poster

Off-white or charcoal. Two zones only: **type above, image below** (or the
reverse). Display type occupies 20–30% of the height. Logo at the foot on a
white plate if the ground is light, bare white-dose if dark. One tag at the
top. Read at 2–3 m: nothing below 24 pt.

### Roll-up banner

Read from 3–5 m and from the waist up.

- Top 20%: logo, large — 60% of the banner width is not too much.
- Next 35%: the two-tone display statement. This is the only thing most people
  will read. Three to seven words.
- Next 30%: one tall image or illustration, or a charcoal panel with three
  mono-labelled points.
- Bottom 15%: domain and one split button, **above the 300 mm dead zone**.
- The dose: a lime edge strip down the left edge, full height.

### Social post

- **Square and portrait:** charcoal ground, white-dose lockup small top-left,
  two-tone statement filling the middle, mono label bottom-left (date, series
  name or `measured, not guessed`). One illustration at 40% opacity bleeding
  off a corner is the only decoration allowed.
- **Series:** keep the ground constant across a series and vary only the
  statement. The brand becomes recognisable in a feed through repetition of
  ground and type, never through a new layout each time.
- **Carousel:** slide 1 is the statement, slides 2–n are three-up or data
  slides from the deck recipes, final slide is the close.
- Never put the full tagline and a headline and a CTA on one post. One message.

### Digital ad

At these sizes only three elements fit: the mark (not the lockup, below 90 px
height), four to six words, and the arrow tile. Charcoal ground, white type,
mint arrow. Nothing else. At 320 × 50 use `mark-small-white.svg`.

### One-pager / leave-behind

A4, white ground, built as an editorial page, not a flyer:

- Masthead: lockup left, mono "Company overview · 00 Month 0000" right,
  hairline beneath.
- One two-tone display line.
- Two columns of body with mono subheads (`01`, `02`).
- A four-up `.mb-stat` row above a hairline.
- Foot: contact block in mono, lime edge strip.

### Business card, invitation, compliments

Already designed and print-ready in
`identity/assets/stationery/print/`. **Do not redesign them.** If a new variant
is needed (a second language, a different role), copy the existing item's
geometry from `identity/render/stationery.html` and change only the content.

---

## Choosing a format when nobody specified

| They said | Make |
|---|---|
| "a flyer" | A5, off-white, print-ready PDF with bleed + a 1080 × 1350 social version |
| "a deck" | 16:9, 1920 × 1080, PDF + per-slide PNG |
| "a poster" | A2, off-white |
| "something for the event" | A5 flyer + roll-up banner + 1080 × 1350 post |
| "a card" | 85 × 55 mm, use the existing stationery |
| "a one-pager" | A4 one-pager recipe |
| "something for LinkedIn" | 1080 × 1350 post + 1200 × 627 link card |

Always say which you chose and why, and offer the obvious second format.
