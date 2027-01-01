# 10 — Origination

**This page outranks the rest of this skill.** Everything else tells you how to
stay inside the brand. This tells you to make something that did not exist
before.

A creative director is not a layout engine pointed at a content folder. The
brand has a website; the website has its sentences and its pictures. Marketing
is a different job, for different audiences, at different moments. If a flyer
looks like a slice of the homepage, nobody has directed anything.

---

## The three rules

### 1. Every piece starts with an idea, not a layout

Before you choose a ground or a typeface, answer: **what is the one idea that
belongs to THIS piece and no other?**

Not "a flyer for the briefing". An idea: *the people in this room are being
asked to trust a factory that has not opened yet, so the piece should look like
a specification rather than an advertisement.* That sentence decides the ground,
the artwork, the words and what you leave out.

A piece without an idea is decoration, and it is obvious.

### 2. Every piece gets its own composition

**The brand's image library is yours to use.** The 3D renders, the facility
renders, the atmospheric backgrounds, the illustrations and the motion loops in
`identity/assets/` were made in the identity phase. They are brand assets, not
the website's property. A piece built from type and a hairline alone is usually
the weaker piece. See `11-imagery.md` for the library and how to use it.

What you must not reuse is a **composition**. Do not rebuild a page of the
website as a flyer. The picture may be the same; the idea, the crop, the
structure and the words must be yours.

For the quiet second beat, **generate** a graphic rather than placing an
existing illustration, so it belongs to this piece alone:

```html
<script src="/skills/mustard-brand/assets/generate.js"></script>
<script>document.write(MB.contour({ w: 900, h: 420, levels: 20, seed: 'open-day' }))</script>
```

| Generator | Draws | Reach for it when the idea is |
|---|---|---|
| `MB.contour` | level lines across a surface | a condition tracked over time, mapping, terrain |
| `MB.matrix` | a sampling grid, one cell marked | batch testing, QC, coverage |
| `MB.tolerance` | a trace between an upper and lower limit | process control, release, monitoring |
| `MB.strata` | isometric planes, one ruled | the software, the layer over production |
| `MB.weave` | two regular families of lines interfering | throughput, systems, networks |

**Set the seed from the piece**, never `1` and never `Math.random()`.

### THE LOGO IS NOT A MOTIF

**Never take the logo apart and use the parts as artwork.** The eleven
graduations, the doubled centre tick and the capsule `o` are the logo's own
drawing. They are never re-drawn, warped, bent around an arc, re-proportioned,
re-spaced, scattered, arrayed, generated from or used as a pattern. The logo is
**placed**, as a supplied SVG from `identity/assets/logo/`, and that is all it
ever does.

The single exception is the **scale rule device** (`.mb-rule`), which the
identity itself defines and already uses on the stationery — at its fixed
heights and proportions, never altered. Everything else is off limits. See
`09-logo.md`.

### 3. Every piece gets its own words

The brief and the website copy define **what Mustard Bio is allowed to say.**
They do not define the only sentences it may ever write.

- The **website** uses that copy verbatim. That rule stands: see `CLAUDE.md`.
- **Marketing writes new lines** carrying the same permitted substance, aimed at
  the specific reader.

The method, every time:

1. Find the **permitted substance** in `brief/brief.md` or
   `brief/website-copy.md` — the fact you are allowed to assert.
2. Write a line **for this audience and this moment**.
3. Check every clause back against the substance. Keep every hedge.

Worked example. Permitted substance: *"Our services include contract
manufacturing and white-label production for pharmaceutical companies seeking
manufacturing capacity."*

| | |
|---|---|
| Lifted | "Medicines for pharmaceutical companies and brands, through contract and white-label manufacturing." — the website's sentence, in the website's voice |
| **Originated** | "Capacity you can specify." — same substance, written for a manufacturing buyer standing at a stand |
| Not permitted | "Capacity you can rely on, from day one." — implies an operating facility and a service level nothing supports |

Shorter is usually more original. The website explains; a flyer asserts.

---

## What may be reused, and what may not

| Always reuse | Never |
|---|---|
| The **logo**, placed as supplied | **Taking the logo apart** and using its graduations or capsule as artwork |
| **IBM Plex Sans / Mono**, the **tokens**, the **devices** | A **website sentence** as a headline |
| The **image library**: renders, backgrounds, illustrations, motion | A **website composition** rebuilt as a flyer |
| **Stationery**, which is a finished system | `identity/assets/art/*`, which are flat exports of existing pieces |

A photograph of real people doing real work beats a render, every time. The
renders are the product and atmosphere layer, not a substitute for a face. See
`11-imagery.md`.

## How to tell you have not originated anything

- The headline is a sentence you can find on the website.
- The image is doing the same job it does on the website.
- The piece would work equally well for any of the four audiences.
- You chose the layout before you knew what the piece was for.
- You could swap in a different company's logo and nothing else would change.
- The artwork's seed is `1`, or there is no seed.

---

## The brief, before you draw

Write this out. It takes a minute.

```
Piece        what it is, where it will be seen, from how far
Audience     who, and what they already believe
Moment       what has just happened, what you want to happen next
Idea         the one idea that belongs to this piece and no other
Substance    the permitted fact(s) it rests on, and where they come from
Words        the line, written for this reader
Hero         which image, cropped how, or why there is none
Second beat  which generator, parameters and seed, and why
```

Then direct it (`08-direction.md`) and build it.
