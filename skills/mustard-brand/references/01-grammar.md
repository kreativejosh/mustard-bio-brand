# 01 — Visual grammar

How each device is built, and the layout law that holds them together.
Classes are from `../assets/mustard.css`.

---

## The devices

There are nine. A piece uses three or four of them, never all nine.

### 1. The calibration rule — `.mb-rule`

The logo's eleven graduations, lifted out and used as a graphic. The brand's
strongest ownable mark after the logo itself.

Heights are fixed and must not be improvised: **30 100 85 70 55 40 55 70 85 100 30**
(percent of the rule's height). The sixth tick is the dose: **2.2× the width**
of the others, and lime.

```html
<div class="mb-rule" style="--mb-rule-h:13mm;--mb-rule-w:.45mm;--mb-rule-pitch:1.15mm">
  <span style="height:30%"></span><span style="height:100%"></span>
  <span style="height:85%"></span><span style="height:70%"></span>
  <span style="height:55%"></span><span style="height:40%"></span>
  <span style="height:55%"></span><span style="height:70%"></span>
  <span style="height:85%"></span><span style="height:100%"></span>
  <span style="height:30%"></span>
</div>
```

The templates provide `rule(h, w, pitch, colour)` so you do not hand-write it.

**One dose per artboard, not per project.** A single flyer, card or post gets
exactly one lime element. A deck or a post series is one artefact made of many
artboards: it carries its dose on the **cover and the close**, and the slides in
between stay quiet. A lime accent on every slide is the commonest way to make a
Mustard Bio deck look wrong.

Rules of use: baseline-aligned (ticks grow upward from a shared floor). Never
rotated, never mirrored, never animated tick-by-tick in a static piece. On dark
grounds the ticks drop to `rgba(255,255,255,.22)` so only the lime dose reads.
On light grounds the ticks are charcoal or sage.

Where it earns its place: the quiet corner of a card, the foot of a notepad,
the empty half of a carton panel, the end of a slide. It is a *signature*, so it
sits at the edge of a composition, not in the middle of it.

### 2. The tag — `.mb-tag`

Mono caps on a plate, led by a 0.62em lime square. The commonest carrier of the
dose, and the standard way to label a category, a section or a status.

```html
<span class="mb-tag">Intelligent manufacturing</span>
```

White plate on light grounds, `rgba(255,255,255,.12)` on dark. Keep it to three
words. Never two tags in one piece.

### 3. The split button — `.mb-btn`

A charcoal label tile and a mint arrow tile, separated by a **9 px slant** cut
through both with `clip-path`. The slant is the detail; without it the button is
generic.

```html
<a class="mb-btn"><span class="mb-l">Work with us</span><span class="mb-r">→</span></a>
```

On print it is a call to action, not a link. One per piece, bottom-right or
bottom-left — never centred.

### 4. The two-tone headline — `.mb-mute`

See `03-type.md`. The single most recognisable thing the brand does.

### 5. The lime edge — `.mb-edge-b` / `-t` / `-l` / `-r`

A lime strip bled off one full edge. The mark of a printed Mustard Bio object:
the letterhead foot, the badge foot, the carton foot, the DL envelope's left
edge. 1–1.5% of the short dimension, bled past the trim.

Use the edge **opposite** the logo. Never two edges. Never a lime edge *and* a
lime tag in the same piece.

### 6. The white plate — `.mb-plate`

On a photograph, a render, or any busy light ground, the logo sits inside a
white rounded plate (radius 16) with padding ≈ 0.9em × 1.2em. Never set the
charcoal lockup directly onto texture.

### 7. The cut-corner card — `.mb-card`

The editorial unit: tag, date label, heading, and a mint arrow tile notched into
the bottom-right corner behind a white cut-out. Three variants — white (default),
charcoal `.mb-d` (lead story), deep sea `.mb-s` (secondary).

### 8. The line illustration — `.mb-illo`

Seven generative drawings on a 114 grid, 1 px stroke, `currentColor`:
`dose capsules lattice scale flow network layers`. Files in
`identity/assets/illustrations/`. They inherit colour from the parent, so they
work on any ground. One per piece, large and quiet — 40–60% of the panel. Never
small, never as an icon, never recoloured to lime.

### 9. The icon set — 24 px, 1.25 stroke

26 hairline icons defined in `web/lib/brand.ts` (`ICONS`). Interface and
diagram use only. Icons are never decoration, never in a headline, never
emoji-adjacent. If an icon is not labelled, delete it.

### 10. The tonal shape — `.mb-tonal`

A large shape in a lighter tone of **the ground's own hue**, not a different
colour. The commonest ground treatment in pharmaceutical marketing and far
richer than a flat field: it reads as form rather than decoration. A capsule
silhouette on deep sea, a disc on off-white, at 3–6% of white.

### 11. Chips — `.mb-chips`

A row of short outline tags: what is in it, what it covers, what it is made of.
Reads as a specification. Four to six, one or two words each.

### 12. Numbered notes — `.mb-noted`

How this category actually teaches: a filled numeral and a line of readable body
copy. Three points, rarely more. **Body copy, never 2 mm mono** — the point of
the device is that it is read.

---

## Layout law

**Grid.** 12 columns, 20 px gutter, generous outer margin. Display headings
start at the left margin; supporting columns commonly start on column 5, which
is what gives the brand its asymmetry. Add `.mb-guides` to the artboard to see
the columns while composing — the brand check fails if it is still there at
export.

**Margins.** Off-white and white grounds want air. Rough starting margins:

| Medium | Outer margin |
|---|---|
| Business card, 85×55 mm | 7 mm |
| A5 / A4 print | 12–20 mm |
| A3 / poster | 5–7% of the width |
| 16:9 slide | 6–7% of the width |
| Social square / 4:5 | 7% |
| Billboard, roll-up | 4–5% (read at distance, so type wins the space) |

Asymmetry is correct: a wider foot than head reads as deliberate.

**Spacing scale.** 10 · 20 · 30 · 50 · 70 · 90 · 140. Steps, not a continuum.
Scale the whole set proportionally for large formats; keep the ratios.

**Radius map.** This mapping is fixed:

| Radius | Used on |
|---|---|
| 6 px | tags, small chips |
| 10 px | buttons, pills |
| 16 px | cards, media frames, the logo plate |
| 24 px | page bands, large panels |

Never a pill radius on a card. Never a square corner on a card. Scale the radii
up proportionally on very large formats so a 16 px radius does not disappear on
a billboard.

**Hairlines.** `--mb-gray-2` (#E4E3E3) on light, `rgba(255,255,255,.14)` on dark.
A hairline above a label is how the brand separates blocks — it does not use
boxes for that.

**Depth.** The brand is flat. The only shadows in the system are the soft
drop under a *photographed* paper mockup and the 3D renders themselves. No
shadow on a card in artwork, no shadow on type, ever.

---

## Composing a new artefact from scratch

1. Pick the ground. Loud → charcoal. Quiet → off-white. Editorial → white.
2. Place the logo. Dark ground: white-dose lockup, top-left, width ≈ 1/3 of the
   short side for small formats, less on large ones. Light ground: charcoal
   lockup, or a white plate if there is imagery.
3. Set the display statement on the left margin, break it two-tone.
4. Choose one device for the dose: tag, edge, or rule. Place it in the quiet
   corner — the one the headline is not using.
5. Run mono labels along one edge: the domain bottom-left, a date or reference
   bottom-right, a section number top-right.
6. Add at most one image or one illustration, large, in a 16 px-radius frame
   (or full-bleed).
7. Stop. Look at it at real size. Remove one thing.
