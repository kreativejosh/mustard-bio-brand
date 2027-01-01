# Mustard Bio — brand skill

A creative design director for Mustard Bio, packaged as a skill. Point any
capable LLM at this folder and ask it for a deck, a flyer, an event flyer, a
poster, a card, a social post, a banner, an ad, packaging or merchandise
artwork, and it will compose something new in the brand's own language — not a
copy of the website — then render it and check its own work.

It is for everyone on the team, not only engineers.

---

## Install

One command, once:

```bash
bash skills/mustard-brand/setup.sh
```

Full instructions for every tool, including what to do if you do not write
code: [INSTALL.md](../INSTALL.md).

## Use it

### Claude Code / Claude Desktop

Clone the repo, open it, and ask:

> Make an A5 flyer for our open day.

The skill loads itself. If it does not, say: *use the mustard-brand skill*.

### Cursor, Windsurf, Copilot, Codex

Open the repo. The root `AGENTS.md` points at the skill; most tools read it
automatically. If yours does not:

> Read `skills/mustard-brand/SKILL.md` and follow it. Then make an A5 flyer for our open day.

### ChatGPT, Gemini, or any chat with the repo attached

Paste this first:

> You are Mustard Bio's design director. Read `skills/mustard-brand/SKILL.md` and the
> files it points to, then follow it exactly. Do not copy the website.

Then ask for the piece. If the tool cannot run code, it will still give you
correct, on-brand HTML — run the two commands below yourself, or send the HTML
to someone who can.

---

## Get a file out of it

Once, to set up:

```bash
cd mustard-brand
npm install
npx playwright install chromium
```

Then, for any piece:

```bash
node skills/mustard-brand/scripts/render.mjs  path/to/piece.html --dpi 300 --pdf
node skills/mustard-brand/scripts/brandcheck.mjs path/to/piece.html --deep
node skills/mustard-brand/scripts/brandcheck.mjs path/to/piece.html --direction
```

The first writes a PNG (and a PDF for print) for every artboard in the file.
The second checks the system: colour, contrast, type, claims.
The third checks the **direction** — where the statement sits, how empty the
canvas is, how dominant the one big thing is — measured against the brand's own
finished work. Tokens alone do not make a piece Mustard Bio.

---

## What is in here

```
SKILL.md                 The director's brief. Start here.
references/
  10-origination.md      Having an idea; making the artwork and words. Read first
  11-imagery.md          The image library: renders, backgrounds, putting type on them
  12-poster-register.md  The loud setting: social, covers, type as the design
  13-platforms.md        Platform sizes, safe areas, what each platform crops
  14-three-d.md          The 3D system: materials, light, and adding a scene
assets/formats.json      The format registry the checker validates against
  08-direction.md        What makes it Mustard Bio and not generic
  09-logo.md             The logo: variants, colour, clear space, placement, misuse
  01-grammar.md          The nine devices, the layout law, the grid
  02-colour.md           Palette, roles, the full contrast matrix, the bans
  03-type.md             Scale per medium, the two-tone headline, copy fitting
  04-artefacts.md        Exact sizes and a recipe for every artefact type
  05-assets.md           Every logo, illustration, icon and render, with when to use
  06-copy.md             What Mustard Bio may say. Pharma claims control
  07-production.md       Rendering, DPI, bleed, CMYK, what to send a printer
assets/mustard.css       The one stylesheet. Tokens plus every component
assets/generate.js       Original artwork, generated per piece and seeded
templates/               Blank artboards: generic, print, deck, social
scripts/render.mjs       HTML to PNG and press-ready PDF
scripts/brandcheck.mjs   The brand linter
```

---

## The short version of the brand

The logo is a measurement scale whose graduations draw an M. The bold centre
graduation is the dose: medicine that is measured, not guessed. The identity is
that sentence made visual — **mostly quiet, one exact accent.**

Every piece: one ground (charcoal or off-white), one display statement broken
two-tone, one calibration device carrying a single dose of lime, mono labels at
the edges, and air.

---

## Rules that are not negotiable

- **The logo is not a motif.** Never take it apart and use its graduations or
  capsule as artwork, pattern or texture. It is placed, as a supplied SVG.
- **Originate.** Every piece gets its own idea, words and composition. Use the
  brand's image library richly; never rebuild a website page as a flyer, and
  never paste a website sentence as a headline.
- Lime is a dose, not a colour. **One lime element per piece.**
- Never redraw, recolour or transform the logo. The final `o` is artwork.
- IBM Plex Sans and Mono only, weights 400 and 500 only, display never bold.
- Every claim traces to `brief/brief.md` or `brief/website-copy.md`. This is a
  pharmaceutical company: no GMP, no regulator, no date, no invented number.
- Marketing leads with **people**; the grade is the constraint, not the subject.
  No stock that looks like stock. No emoji, no em dashes.

`brandcheck.mjs` enforces the ones a machine can see.

---

## When the skill and the repo disagree

`design-system/tokens/` is the source of truth for every value. The token block
inside `assets/mustard.css` is **generated from it** by
`node design-system/build.mjs`, so the two cannot drift. If you change a value,
change it there and rebuild — `node design-system/build.mjs --check` fails if a
generated file is stale.

See `design-system/README.md` for importing the system into Figma or a project.

## Still open

- No Pantone nominated for lime `#A7E26E`. Match it with a printer once and
  record it.
- `site/` and `web/` declare a few near-brand colours of their own. Run
  `node design-system/build.mjs --audit` to list them. Most are 3D materials
  and deliberate; none is an accessibility failure, but they are worth a pass.
