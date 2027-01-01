# Mustard Bio — Brand

Brand source of truth for Mustard Bio, the intelligence layer for the
pharmaceutical factories of the future.

This repository is also a **creative director you can install**. Ask it for a
deck, a flyer, a poster, a card or a social post and it designs the piece on
brand: the art direction, the words, the composition, the right size for where
it is going, and a rendered file at the end.

---

## Install it

In Claude Code:

```
/plugin install kreativejosh/mustard-bio-brand
```

Needs Claude Code v2.1.337 or later (`claude --version`, `claude update`). On an
older version it is two lines instead:

```
/plugin marketplace add kreativejosh/mustard-bio-brand
/plugin install mustard-bio-brand@mustard-bio
```

That one install brings the director, the design system, every brand asset and
the renderer. There is nothing to clone and no setup command to run. The first
time a piece needs rendering, Claude installs the renderer itself — about three
minutes, once — and tells you it is doing it.

Not on Claude Code? Cursor, Codex and Copilot read `AGENTS.md` from a clone;
claude.ai, ChatGPT and Gemini need the repository attached. Both are covered in
**[INSTALL.md](INSTALL.md)**.

## Use it

Just ask, in plain words:

> Make an A5 flyer for a partner briefing.

> Design three Instagram posts about the facility.

> Is this on brand? *(with a file attached)*

Be specific about the piece, the audience and the moment — that is what the
director works from:

> An A5 flyer for pharmaceutical companies at a trade stand. The idea is that
> they can bring us a product and we will show them the line it would run on.
> By invitation, placeholder dates.

The eleven pieces in `marketing/` each open with the brief that produced them,
and are the best place to see what a good brief looks like.

### Two rules before anything is published

**Every claim has to trace to `brief/`.** Mustard Bio is a pharmaceutical
manufacturer in development: no regulatory status, no dates, no invented
figures. The skill enforces this and will refuse to write them.

**The portraits in `marketing/fpo/` are placeholders.** Generated stand-ins, so
layouts could be approved before a shoot exists. They must never be published.

---

## What is in here

- **`skills/mustard-brand/`** — the brand skill itself: the art direction, the
  composition law, the Swiss archetypes, the platform formats, the claims
  policy, the renderer and the brand checker.
- `design-system/` — W3C DTCG tokens plus generated CSS, Sass, JS/TS, Tailwind
  and **Figma** outputs. See `design-system/README.md`.
- `brief/` — comms and marketing brief (PDF + text). The only source for claims.
- `logo/` — the chosen logo: SVG suite, construction sheets, 8K images, mockups.
- `docs/logo-reference.md` — logo idea, exact geometry, file index.
- `identity/` — the asset store, Blender scenes and the render pipeline.
- `source/` — `build_logo.py` + `kit.py` regenerate the logo from its geometry.
- `web/` — the brand identity site. `site/` — the marketing website.
- `marketing/` — eleven finished pieces, each with its brief.

Fonts are IBM Plex Sans / Mono / Sans Condensed (SIL OFL).

## Working on the repository itself

Regenerate the logo from its geometry:

```bash
cd source && pip install -r requirements.txt && python build_logo.py
```

Rebuild every design-system output after editing a token:

```bash
node design-system/build.mjs          # --check fails on a stale output
```

Render and check a piece by hand (Claude normally does this for you):

```bash
node skills/mustard-brand/scripts/render.mjs     piece.html --dpi 300 --pdf
node skills/mustard-brand/scripts/brandcheck.mjs piece.html --deep
node skills/mustard-brand/scripts/brandcheck.mjs piece.html --direction
```

`--deep` must come back clean before anything ships. `--direction` advises; each
flag needs a reason you can say out loud.
