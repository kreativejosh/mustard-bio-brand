# Mustard Bio — Brand

Brand source of truth for Mustard Bio, the intelligence layer for the pharmaceutical factories of the future.

- **`skills/mustard-brand/` — the brand skill. Point any LLM at it and ask for a deck, flyer, poster, card or post. Start at `skills/mustard-brand/README.md`.**
- `brief/` — Comms and marketing brief (PDF + text).
- `logo/` — The chosen logo: SVG suite, construction sheets, 8K images and mockups.
- `docs/logo-reference.md` — Logo idea, exact geometry, file index.
- `source/` — `build_logo.py` + `kit.py` regenerate the logo from its geometry. Fonts: IBM Plex Sans / Mono (SIL OFL).

```
cd source && pip install -r requirements.txt && python build_logo.py
```

- `design-system/` — the design system: W3C DTCG tokens plus generated CSS,
  Sass, JS/TS, Tailwind and **Figma** outputs. See `design-system/README.md`.
- `identity/` — the asset store, Blender scenes and the render pipeline.
- `web/` — the brand identity site. `site/` — the marketing website.

## Install

```
/plugin install kreativejosh/mustard-bio-brand
```

(Claude Code v2.1.337+. On older versions, `/plugin marketplace add
kreativejosh/mustard-bio-brand` first.)

That brings the creative director, the design system, every brand asset and the
renderer. Full instructions, including other tools: [INSTALL.md](INSTALL.md).

## Using the brand skill

**New to this? Read [INSTALL.md](INSTALL.md).** It covers Claude Code, Cursor,
claude.ai and what to do if you do not write code.

## Making branded work

Everything needed to produce on-brand material lives in `skills/mustard-brand/`:

```bash
# once
cd mustard-brand && npm install && npx playwright install chromium

# then, from any LLM connected to this repo
"Read skills/mustard-brand/SKILL.md and follow it. Make an A5 flyer for our open day."

# render and check what it writes
node skills/mustard-brand/scripts/render.mjs  piece.html --dpi 300 --pdf
node skills/mustard-brand/scripts/brandcheck.mjs piece.html --deep
```
