# 12 — Poster register: when the type is the design

Most Mustard Bio marketing is quiet: a statement, air, an image. **Poster
register is the loud setting** — the one used for social, event graphics,
covers and anything that has to win attention in a feed. Here the type stops
being a label on a composition and becomes the composition.

Derived from the Swiss / International Typographic Style social work the brand
owners pointed at. The structural moves transfer. The surface does not, and the
difference matters: a Swiss poster shouts in Helvetica Black on a field of
chrome yellow, and Mustard Bio is a pharmaceutical manufacturer whose whole
identity is restraint. **We take the structure and keep our voice.**

---

## The nine moves

### 1. The type fills the frame
The statement occupies **50–70% of the canvas**, not a corner of it. No image
is needed; often none is wanted. If you are reaching for a render to fill space,
the type is too small.

### 2. Weight comes from size, never from stroke
This is the line we do not cross. IBM Plex ships 400 and 500 here, and the
brand's display is **Regular on purpose** — the lightness at huge sizes is what
makes it read as measured rather than loud. A Swiss poster gets its presence
from Helvetica Black; **we get ours from scale.** Set it bigger. Never bolder.

### 3. Tight leading
Default display line-height is 1.0. In poster register go to **0.90**, or
**0.86** when the block is three lines or more (`.mb-poster`, `.mb-poster.mb-tight`).
Lines almost touching is the look. Tracking stays at −0.035em.

### 4. One word in a block
The Swiss highlighter, done in brand. One word of the statement sits in a solid
**mint** block (`.mb-hl`) — mint is the system's highlight surface and charcoal
on mint is 11.48:1. One word per piece. It is **not** the dose; lime still goes
somewhere else, small.

```html
<h2 class="mb-d1 mb-poster">Capacity you can <span class="mb-hl">specify</span>.</h2>
```

### 5. A flat field the type crosses
A large flat geometric shape — usually a circle — behind the type
(`.mb-field .mb-round`). The reference uses a loud yellow; **we cannot.** A
field is the size of a page, and lime is a dose. So brand fields are **quiet**:
sage, stone, mint, or deep sea. Charcoal type crosses all four at 8:1 or better,
so the type runs straight over the shape rather than dodging it. That overlap is
the whole point.

### 6. The construction left visible
The grid, drawn, as artwork (`.mb-construction`). Sage hairlines on light,
white at 14% on dark. Set `--mb-construction-x` / `-y` to the cell count. It is
the opposite of decoration: it says the piece was measured. Do not confuse it
with `.mb-guides`, which is a working overlay and must never ship.

### 7. Corner furniture
Small mono labels in the corners doing real work: an index number, a date, a
series marker, the typeface, the domain. Three or four of them, tiny, at the
extremes of the canvas. They frame the type and make the emptiness deliberate.

### 8. Scale jump inside the sentence
One word, or one clause, several times the size of the rest — set as its own
line. Mustard Bio already has the two-tone device for this; in poster register
you may use **both**: a size jump *and* the quiet colour.

### 9. The arrow
The brand owns one: the mint arrow tile from the split button. Used alone, large,
in a corner, it is a legitimate piece of furniture. Never more than one.

---

## How far marketing may flip

Marketing is free of the website's composition, and bound to its tokens. In
practice that permits, without asking:

- inverting the ground — a charcoal or deep sea piece where the site would be white;
- filling the frame with type, or leaving it almost empty;
- cropping a render to abstraction;
- a **lime field at scale**, rather than lime as a small accent.

That last one needs a position, so here is mine. The dose — mostly quiet, one
exact accent — is the brand's single distinctive idea, and a brand that drops it
looks like any other green technology company. So lime may grow, but it stays
**one lime event per piece**: a lime field, or a lime block, or a lime rule, and
then nothing else on that piece is lime. Scale flexes; the discipline does not.
If you want lime used more freely than that, say so and the rule changes
deliberately rather than by drift.

## What we do not take

| The reference does | We do not, because |
|---|---|
| Helvetica **Black** | Plex has 400/500, and the brand's display is Regular by design. Scale, not stroke |
| A loud accent as a **large field** | Lime is a dose. A lime field is a dose the size of a page |
| **Paper grunge and texture** | The brand is flat. The only texture it owns is in the 3D renders |
| **Organic blobs** | The brand's geometry is drawn with a ruler |
| Multi-colour **primary palettes** | The palette is charcoal, off-white, and one dose |
| Type in **ALL CAPS** at display size | Caps belong to mono labels only |

And the absolute one, which this register tempts you into: **never build the
composition out of the logo.** The graduations and the capsule are not shapes to
tile, scatter or scale up. See `09-logo.md`.

---

## A worked structure

```
┌──────────────────────────────────┐
│ ·01                      domain  │  ← corner furniture, mono, tiny
│                                  │
│   ╭─────────╮                    │  ← quiet flat field, crossed by type
│   │ Capacity│you can             │
│   │  ╰──────╯ [specify].         │  ← one word in a mint block
│                                  │
│                                  │
│  logo                 00/00/0000 │  ← logo small, bottom. Not top, for once
└──────────────────────────────────┘
     construction grid behind everything
```

The logo does not have to be top-left. In poster register the type is the first
thing; the logo can sign off at the foot, small. It is still the supplied SVG,
still untouched.

---

## The archetypes

Swiss marketing design is not one layout, it is a small set of rigorous ones.
Pick an archetype before you compose; do not invent a layout per piece. Each is
built from the components in `assets/mustard.css`.

### For social

**A · Statement** — the type fills the frame, three to five lines, tight
leading, one word in a mint block. A quiet field crossed by the type. Corner
furniture. Logo at the foot.
*Use for:* a position, a claim, the thing you most want remembered.

**B · Colour card** — the whole post is a flat quiet field (stone, sage, or
deep sea). Headline top-left, a short paragraph beneath it, logo bottom-left.
No image, no graphic. The colour is the design.
*Use for:* a short explanation, a second post in a series, a quote.

**C · Figure** — one number at display-1 or larger (`.mb-figure`), its label
beneath, and almost nothing else. Tabular numerals, so it reads as a measurement.
*Use for:* a single fact. **Only ever a figure the brief supports.**

**D · Index** — two to four numbered items (`.mb-index`), the numerals at
heading scale, hairline between each. An eyebrow label above.
*Use for:* "one company, two businesses", a process, a short list.

**E · Masthead + image** — a masthead row of mono columns (`.mb-masthead`), a
headline, an accent rule, then a brand render filling the lower half.
*Use for:* an announcement that needs a picture.

### For events

**F · Exhibition poster** — the canonical one. Masthead row across the top
(organiser · dates · subject), a large quiet circle bleeding off a corner, the
event name enormous and stacked one word per line crossing the circle, then a
footer of labelled detail columns (`.mb-details`): Date / Time / Venue / Entry.
*Use for:* any event with a name.

**G · Word stack** — one word or a short name broken across lines, set edge to
edge so the letterforms touch both margins, with the details in a narrow column
at the side or a row at the foot.
*Use for:* an event whose name is short and strong.

**H · Date-led** — the date is the biggest thing on the page, the event name
second. Masthead above, details below.
*Use for:* a recurring event, or when the date is the news.

---

## Social is a feed, not a post

The strongest pharma social work is designed **nine at a time**. Open any of
them as a grid and the posts obviously belong together: the same two or three
grounds, the same furniture, alternating weights of piece. Designed one at a
time, posts drift within a fortnight.

Plan a run of nine as a pattern, for example:

```
statement   render      colour card
portrait*   figure      statement
colour card render      index
```

\* until the brand has photography, that slot takes a facility render or a
duotone. See `11-imagery.md`.

Rules for a run:
- **Two grounds, alternating.** Off-white and charcoal, with deep sea as the
  occasional third. Never nine of the same.
- **The dose appears twice** across the nine, not nine times.
- **One archetype may not repeat twice in a row.**
- Full-bleed render posts carry no type at all. They are the rests in the music,
  and they are what make the type posts land.

## Emphasis inside a sentence

The references lean on one word carrying extra weight — *"Dynamic **balance**
for modern change."* The brand has exactly one step available, **500**, and
that is enough. One word per headline, never two, and never at display sizes
above about 80 px where the Regular is doing the work.

Prefer the two-tone break or the mint block. Reach for weight 500 only when the
emphasis has to sit mid-sentence.

## Furniture

Small things, used consistently, are most of what makes this style read as
designed rather than decorated.

- **Eyebrow** — a mono label directly above the headline, naming the category.
- **Accent rule** — a short bar under the headline (`.mb-accent-rule`). When
  it is lime it **is** the dose; there is then no other lime on the piece.
- **Masthead hairline** — a rule under the top row, full width.
- **Index numerals** — `01 · 02 · 03` in the corners or down the side.
- **Detail columns** — label above, value beneath, three or four across.
- **Signature** — the logo small at the foot, with the domain opposite.

---

## The check knows about this register

`brandcheck --direction` measures ink coverage against the brand's quiet pieces
(7–35%). Poster register fills the frame on purpose, so the check **relaxes to
78% when it finds `.mb-poster`** on the artboard. Everything else — statement
position, left-edge discipline, type jump, mono share — still applies.

## When not to use it

Poster register is loud. Do not use it for a letter, an invoice, a spec sheet,
a document cover, a partner briefing, or anything a regulator may read. Those
stay in the quiet register: `08-direction.md`.

One more caution. The brand's credibility comes from sounding measured. A piece
that is visually loud must be **verbally quieter than usual** — fewer words,
flatter claim, no exclamation. Loud layout plus loud copy is not this brand.
