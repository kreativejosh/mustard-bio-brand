# 11 — Imagery, 3D and backgrounds

The brand identity ships a real image library: 3D product renders, facility
renders, atmospheric backgrounds, line illustrations and motion loops. **These
are brand assets. Use them, and use them well.** A piece built from type and a
hairline graphic alone will nearly always be the weaker piece.

What is forbidden is copying the **website's compositions** — not using the
brand's own pictures. See `10-origination.md`.

---

## The library, by job

### Backgrounds — made to sit behind things

| Asset | Reads as | Good under |
|---|---|---|
| `3d/flow-dark.jpg` | dark ribbons, deep green, soft | reversed type, covers, dark posts |
| `3d/flow-light.jpg` | the same in light | light grounds that need air with substance |
| `3d/flow-wide.jpg` **3:1** | the ribbon field, panoramic | billboards, banners, email headers, web heroes |
| `3d/blob-deep.jpg` | glossy metaball on deep sea | abstract, technology, quiet covers |
| `render/asset-blob.jpg` | metaball on light | light abstract grounds |

Backgrounds are grounds. They go **full bleed**, never in a frame, and they
always take a scrim before type lands on them.

### Heroes — the subject of the piece

| Asset | Reads as |
|---|---|
| `render/asset-capsule-dark.jpg` / `-light.jpg` | the product. The strongest single image the brand owns |
| `render/asset-tablets.jpg` | oral solid dosage, volume |
| `render/asset-pack.jpg` | packaging, contract manufacturing |
| `render/asset-tubes.jpg`, `asset-flask.jpg` | process, laboratory, testing |
| `render/asset-helix.jpg` | science, the molecular end of the story |
| `render/facility-facade.jpg` | the building, the investment |
| `render/facility-corridor.jpg` | the inside of a facility: clean, empty, waiting |
| `3d/mark-glass-light.jpg` | the identity itself, rendered. Covers and title pages only |

### 3D — generate one, do not only reuse

The renders in `identity/assets/` are **output from a system that is already
built**: Blender/Cycles scenes in `identity/blender/`, a Three.js library in
`identity/render/scenes.js`, one material language, one studio. Reuse an
existing render when that exact subject is the content; otherwise **author a
scene and render a new one**, the same way you generate 2D artwork.
`references/14-three-d.md` has the materials, the lighting rig and a worked
example of adding a scene.

### Supporting graphics

The generators in `assets/generate.js` — `contour`, `matrix`, `tolerance`,
`weave`, `strata`. These are the **quiet second beat**, not the hero. Seed them
from the piece.

The seven line illustrations in `identity/assets/illustrations/` are identity
assets too. Use them where a drawn symbol is right — but prefer a generated
graphic when you want something that belongs to this piece alone.

---

## Marketing leads with people

Look at how this category actually markets itself — Pfizer, Hims, BioClonal,
CactoHealth — and the thing carrying almost every piece is **a photograph of a
person.** A scientist at a microscope. An operator on a line. A patient. It is
how pharmaceutical brands earn trust, and it is the biggest lever Mustard Bio
has.

**The website being people-free is the website's brief, not marketing's.** The
site is a reference surface and it leans on product renders. A campaign, a
recruitment post, a partnership piece or an investor story should lead with a
face or a pair of hands. Design for that.

### Casting

The people in Mustard Bio's work are **the people who do the work**: operators,
QA analysts, engineers, maintenance, warehouse, the software team. Nigerian
staff in a Nigerian facility. Partners and customers where the story is about
them. Patients only where the claim genuinely reaches that far — this is a
manufacturer, so the honest subject is usually the person making the medicine,
not the person taking it.

### Direction

- **At work, mid-task.** Hands on equipment, eyes on the job. Not posed, not
  presenting to camera.
- **Close.** Head and shoulders, or hands filling the frame. The brand is about
  precision; crop like it.
- **Calm.** No action shots, no laughter on cue, no arms folded.
- **Real PPE worn correctly.** In this category an incorrectly gowned operator
  is not a style choice, it is a credibility failure.
- **One person, usually.** Two if they are genuinely working together.

### It must read as a photograph

**Never an illustrated, painterly or rendered person.** Not a drawn figure, not
a stylised portrait, not a CGI human, not an "editorial illustration" of an
operator. A manufacturer that illustrates its own staff looks like a concept
rather than a company, and in this category that costs more credibility than
having no picture at all.

This applies to generated imagery too: the model will drift to illustration
unless you hold it to photography. Say *photograph*, name the camera, lens and
aperture, ask for grain and real skin texture, and say explicitly that it is
not an illustration, painting, render or CGI. Then **look at the result** and
reject it if it is drawn.

The brand's own 3D renders are a separate thing and stay welcome — they depict
products and spaces, never people.

### Grade

The same grade as the renders, so photography and 3D sit together: soft diffused
light from above or the side, clean whites that do not clip, a slight green-sage
cast in the shadows, blacks lifted to charcoal, saturation −10. Shoot to it or
grade to it; do not leave a warm, saturated photograph next to a brand render.

### Type on a portrait

- Crop so there is a **quiet quarter** for the type — over a wall, a gown, a
  worktop. Never across a face.
- Scrim that quarter only, so the rest of the frame keeps its light.
- Or use the **band pairing**: the portrait full bleed in one band, the type in
  a flat colour block beneath. No scrim, no compromise, and it is the strongest
  layout in the category.
- A `.mb-duotone` portrait in charcoal-to-sage reads as brand artwork and solves
  legibility outright. Use it for series work, not for the hero.

### Until there is a shoot

There is no staff photography in `identity/assets/` yet. Options, in order of
preference:

1. **Shoot it.** One day with real staff in the real facility, to the grade
   above, is the highest-return brand investment on this list.
2. **Licensed photography**, chosen hard against the direction above and graded
   to match. The old "no stock" line was a website rule; what is actually banned
   is stock that *looks* like stock.
3. **Generated imagery**, for position only while a layout is being approved.
   Label it as such in the file, and never ship it as though it were staff. In a
   regulated category, a fabricated person presented as a real operator is a
   real problem, not a shortcut.

Design the layouts for photography now and drop the real frames in when they
exist. A layout built for a portrait and filled with a render is still the right
layout.

---

## Treatments

### Grade — `.mb-grade`

A real plant is full of hues the brand does not own: blue gloves, blue hairnets,
yellow hazard tape, orange signage. `.mb-grade` pulls a photograph to the
brand's own grade without flattening it into a duotone — saturation down, a
green-sage cast through the shadows, blacks lifted.

```html
<div class="mb-grade" style="--mb-grade-sat:.3;--mb-grade-amt:.5">
  <img src="/marketing/fpo/fpo-operator-panel.png" alt="">
</div>
```

`--mb-grade-sat` (default .38) is the lever: drop it toward .2 when the frame
has a strong off-palette hue in it. **Use on photographs, never on the 3D
renders** — those are already graded, and the ban on filtering them stands.

### Duotone — `.mb-duotone`

Makes an image read as brand artwork rather than a photograph. Shadows take
`--mb-duo-dark`, highlights `--mb-duo-light`.

```html
<div class="mb-duotone" style="--mb-duo-dark:var(--mb-ground-deep);
                               --mb-duo-light:var(--mb-ground-quiet)">
  <img src="/identity/assets/render/asset-tubes.jpg" alt="">
</div>
```

- Light colour: **sage, stone, mint or off-white. Never lime** — a lime duotone
  is a dose the size of a page, and `brandcheck` errors on it.
- Dark colour: charcoal or deep sea.
- The renders are deliberately low-contrast, so the treatment pushes contrast
  back in (`--mb-duo-contrast`, default 1.35). Raise it for a pale source.
- This is **not** the banned "filter on a render". That ban protects the grade
  of an image used as a photograph. A duotone is a deliberate, declared
  treatment. Do one or the other, never a half-filter in between.

### Strips — `.mb-strips`

A band of three to five vertical image slices side by side: a range of things
seen at once. Set `grid-template-columns` to the slice widths — uneven is
better than equal. A white or charcoal geometric shape laid over the seam
turns a collage into a composition.

### Notch — `.mb-notch`

A panel with a corner bitten out so the logo or an index number sits in the gap
rather than on the picture. The brand already cuts a corner on `.mb-card`; this
is the same idea at panel scale.

### The band pairing

The commonest pharma layout, and a good one: **image occupies one band edge to
edge, a flat colour block occupies the next**, headline and body inside the
block. No scrim needed, because nothing overlaps. Half and half, or two-thirds
image to one-third block.

---

## Putting type on an image

Never set type straight onto a render and hope. Three sanctioned ways:

**1. The scrim.** A charcoal gradient over the part of the image the type sits
on. The brand's grade is dark green-grey, so a charcoal scrim disappears into it.

```html
<div class="mb-art mb-dark" id="…">
  <img class="mb-cover" src="/identity/assets/render/facility-corridor.jpg" alt="">
  <div class="mb-abs" style="inset:0;background:linear-gradient(180deg,
       rgba(34,47,48,.86) 0%, rgba(34,47,48,.35) 42%, rgba(34,47,48,.92) 100%)"></div>
  <div class="mb-safe mb-spread"> … type … </div>
</div>
```

Aim the scrim: strong where the type is, open where the image should breathe.
Check it with `brandcheck --deep`, which measures the real composited contrast.

**2. The plate.** A white or charcoal panel the type sits inside. Use for the
logo over a busy ground (`.mb-plate`) and for dense information.

**3. The band.** Split the artboard: image occupies one band edge to edge, type
occupies the next. No overlap, no scrim needed. The cleanest and often the best.

---

## Cropping

The renders are 4:3 (`flow-wide` is 3:1). Crop with `object-fit: cover` and
**move the subject off centre** with `object-position`. A centred crop is the
default and it looks like a default.

```html
<img class="mb-cover" src="…" style="object-position:68% 40%">
```

Crop hard. A capsule cropped so it runs off two edges is more confident than the
whole object floating in the middle. Scale up: `transform: scale(1.4)` inside an
overflow-hidden frame is legitimate and usually improves a render.

---

## What not to do

- **No filters on brand renders.** They are already graded: green-sage shadows,
  blacks lifted to charcoal, saturation −10. A CSS filter breaks the grade.
  A scrim is not a filter; `filter: saturate()` is.
- **No stock that looks like stock**, and nothing generated shipped as though it
  were a real person or a real facility. See "Until there is a shoot" above.
- **Never stretch a render.** `object-fit: cover`, always.
- **One hero per piece.** Two images competing is the commonest way to make a
  Mustard Bio piece look like a brochure.
- **Never place a render behind the logo without a plate or a scrim.**
- Do not use `identity/assets/art/*` — those are flat exports of pieces that
  already exist. Making a new piece from them is copying a composition.

---

## Choosing between image and graphic

| The idea is | Lead with |
|---|---|
| the product, the facility, the thing | a **render**, full bleed or in a band |
| a process, a condition, a system | a **generated graphic**, large and quiet |
| a feeling: calm, depth, scale | a **background** (`flow-*`, `blob-*`) with a scrim |
| a single number or claim | **type**, at enormous size, with a small image as the second beat |

A piece can hold one hero and one quiet second beat. Not two heroes.
