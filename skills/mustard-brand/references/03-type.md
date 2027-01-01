# 03 — Typography

IBM Plex Sans and IBM Plex Mono. Both SIL OFL, free for web, print and apps.
Files in `source/fonts/` and `identity/assets/fonts/`.

**Only weights 400 and 500 are available, in every face.** Never specify 600 or 700 — the
renderer will synthesise a fake bold and the piece will look cheap. In HTML,
`<b>` and `<strong>` are mapped to 500 by the kit.

---

## Three faces, and when each one is used

**IBM Plex Sans Condensed** — display sizes in **marketing only**. It is the
logo's own superfamily, so it reads as a sibling rather than a foreign face,
and condensed carries a poster at Regular weight. That matters: the brand's
display is Regular on purpose, so presence has to come from scale and width,
never from bold. The website and documents stay on the Sans.

**IBM Plex Sans** — headings, lead, body. Everything a person reads as language
below display size. Keeping the middle of the ladder on the Sans is what makes
the hierarchy legible; if display and body are the same face, there is no step.

**IBM Plex Mono** — labels, data, captions, detail columns. Caps, +5% tracking,
one to five words. **Never a paragraph.**

All three are SIL OFL. Files in `identity/assets/fonts/`.

---

## The hierarchy, and the step that goes missing

Four steps on any marketing piece, and the middle two are where work gets
skipped:

| Step | What it does | Face |
|---|---|---|
| **Display** | the one thing to remember | Condensed |
| **Lead** | what the piece is, in a sentence | Sans |
| **Body** | the explanation that earns the reader's time | Sans |
| **Label** | the facts: date, venue, category, source | Mono |

The commonest failure is jumping from display straight to 2.5 mm mono. The
piece then has a shout and a whisper and nothing in between, which is what
makes marketing look amateur. **If a piece has only display and mono, a step is
missing.**

### Minimum sizes, by format

| Format | Display | Lead | Body | Label |
|---|---|---|---|---|
| A3 poster | 30–62 mm | 6 mm | 4 mm | 3.2 mm |
| A5 flyer | 15–22 mm | 4.6 mm | 3.4 mm | 2.9 mm |
| 1080 × 1350 post | 76–160 px | 30 px | 25 px | 16 px |

Below these a piece reads as unfinished, however correct the grid is. Mono in
particular closes up: anything under 2.9 mm in print is texture, not text.

### Emphasis inside a sentence

Weight **500** on one phrase (`.mb-key`). It is the only step the brand has and
it is enough. One phrase per headline, never two, and never instead of the
two-tone break — that device still carries the main division.

---

## The two faces

**IBM Plex Sans** — everything a person reads as language. Display, headings,
body, pull quotes. The wordmark is drawn in it, so the brand speaks in its own
voice.

**IBM Plex Mono** — everything a person reads as a *value*: labels, section
numbers, dates, batch and reference numbers, captions, button text, table
headers, the domain, axis ticks. Always uppercase, always +5% tracking.
Mono is never body copy and never a headline.

That split is doing real work: it is a manufacturing brand, and in a factory
the things that are measured are labelled differently from the things that are
said.

---

## The two-tone headline

The brand's signature. One sentence, set as a single display block, with the
**second clause** dropped to the quiet colour.

```html
<h1 class="mb-d1">The intelligence layer for the
  <span class="mb-mute">pharmaceutical factories of the future.</span></h1>
```

Rules:
- Break on a **clause**, never mid-phrase and never on a single trailing word.
- One break per headline. Not three colours.
- Quiet colour: **sage** on light grounds (display size only), **mint** or
  **sage** on dark. The kit switches automatically inside `.mb-dark`.
- Keep the full stop. The brand's headlines are sentences.
- `text-wrap: balance` is already set on headings by the kit; still check the
  rag by eye and hard-break with `<br>` if a line ends badly.

---

## Scale

The ratios differ by medium because reading distance differs. These are
starting points, not a cage — set `--mb-base` on the artboard and override the
`--mb-s-*` variables when the medium asks for it.

| Role | Screen / web | A4 print | 16:9 slide (1920×1080) | Poster A2+ | Billboard |
|---|---|---|---|---|---|
| Display 1 | 112 px | 112 px | 110 px | 10–13% of height | 20–24% of height |
| Display 2 | 72 px | 78 px | 76 px | 7% | 14% |
| Heading 1 | 48 px | 54 px | 52 px | 4.5% | — |
| Heading 2 | 32 px | 36 px | 36 px | 3% | — |
| Lead | 22 px | 25 px | 28 px | 2.2% | 4% |
| Body | 17 px | 17–19 px | 22 px | 1.6% | — |
| Label (mono) | 13 px | 15–19 px | 16 px | 1.2% | 2% |

Tracking: display and headings **−0.03em**. Body 0. Mono labels **+0.05em**
(the brand's print templates use +0.06em at very small sizes — follow them
below 2.5 mm).

Line height: display 1.0, D2 1.04, H1 1.08, H2 1.15, lead 1.38, body 1.55.

Minimum sizes in print: body 9 pt, mono label 6.5 pt. Below that the mono's
tracking closes up and the labels turn to texture.

---

## Setting copy

- **Measure.** Body 60–70 characters. Lead 40–46. A display line should hold
  3–6 words; if it holds more, the display size is too small for the format.
- **Sentence case** everywhere except mono labels, which are caps.
- **No italics.** The brand has none. For emphasis, use weight 500 or a mono
  label above the paragraph.
- **Numbers** take `font-variant-numeric: tabular-nums` (`.mb-num`) in any
  table, stat or data display, so columns line up.
- **No widows** on a display line. Hard-break rather than accept one.
- **No hyphenation** on display. Body may hyphenate in narrow print columns.
- **Section numbers** are mono, zero-padded, and sit above the heading:
  `01 Commercial manufacturing`.

---

## What not to do

- Bold display type. Display is Regular; the lightness is the point.
- All-caps sans headlines.
- Mono paragraphs.
- Centred body copy.
- Letter-spaced sans body text.
- A headline and a lead at similar sizes — the brand's steps are big.
- Type over a busy part of an image without a plate or a dark scrim.
- Stretching or condensing the face to fit. Change the size or the copy.
