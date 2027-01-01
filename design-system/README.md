# Mustard Bio — design system

One source of truth for every value in the brand, in a standard format, with
outputs for Figma and for code. Nothing here is hand-written except the two
files in `tokens/`.

```
tokens/primitives.json   the raw values. No opinion about use.
tokens/semantic.json     the roles. Which ink is legal on which ground, measured.
build.mjs                generates everything below
tokens.css               CSS custom properties          ← the path the repo already uses
tokens.json              flat name → value map          ← the path the repo already uses
dist/tokens.scss         Sass variables
dist/tokens.js / .d.ts   typed JS/TS export + the contrast matrix
dist/tokens.figma.json   Figma import (Tokens Studio)
dist/tailwind.preset.js  Tailwind preset
dist/contrast.json       every ink/ground pair, measured
```

Format: **W3C Design Tokens Community Group (DTCG)** — `$value`, `$type`,
`$description`, and `{alias}` references. It is the format Figma plugins, Style
Dictionary and most token tooling read.

---

## Build

```bash
node design-system/build.mjs            # regenerate every output
node design-system/build.mjs --check    # fail if anything is stale (use in CI)
node design-system/build.mjs --report   # print the ink/ground contrast matrix
```

No dependencies. Node 18+.

**Never hand-edit a generated file.** Change `tokens/primitives.json` or
`tokens/semantic.json` and rebuild. `--check` exists so a stale generated file
cannot be merged.

---

## Use it in Figma

The design system imports as real Figma variables and text styles.

1. Install the **Tokens Studio for Figma** plugin (free).
2. Open it in the Mustard Bio file → **Tools → Load from file/folder** →
   choose `design-system/dist/tokens.figma.json`.
3. **Apply to document** (or *Export → Styles & Variables*) to create:
   - a colour variable for every primitive and every semantic role,
   - **text styles** for Display 1, Display 2, Heading 1, Heading 2, Lead,
     Body and Label, with the correct family, weight, size, line height,
     tracking and uppercasing,
   - radius, spacing, font-size and letter-spacing variables.
4. Install **IBM Plex Sans** and **IBM Plex Mono** (SIL OFL) in Figma first, or
   the text styles will bind to a fallback. The files are in `source/fonts/`.

Each token carries its `$description` into the plugin, so a designer hovering
`ink.on-deep.quiet` reads *"5.65 on deep sea. Use this where charcoal would
take sage."*

When the tokens change, re-load the file and re-apply. Do not edit values
inside Figma: they will be overwritten on the next import, and Figma is not the
source of truth.

---

## Use it in a project

**Plain CSS** — copy or serve `design-system/tokens.css` and use the variables:

```css
@import "design-system/tokens.css";
.hero { background: var(--mb-ground-inverse); color: var(--mb-ink-on-dark-primary); }
```

**Sass** — `@use "design-system/dist/tokens.scss" as mb;` → `mb.$mb-accent-dose`.

**JS / TypeScript**

```js
import { tokens, cssVar, contrast } from './design-system/dist/tokens.js';
tokens.accent.dose;            // '#A7E26E'
cssVar('ink.on-dark.primary'); // 'var(--mb-ink-on-dark-primary)'
contrast.deep['on-deep.quiet'] // { ratio: 5.65, level: 'AA' }
```

**Tailwind** — `presets: [require('./design-system/dist/tailwind.preset.js')]`
→ `bg-charcoal`, `text-lime`, `rounded-3`, `duration-mb-3`, `ease-mb`.

**Artwork and marketing** — don't import anything. The
`mustard-brand` kit at `skills/mustard-brand/assets/mustard.css` already
carries this exact token block (generated into it by `build.mjs`) plus every
brand component.

---

## Naming

Three layers. Use the most specific one that fits.

| Layer | Example | Use it for |
|---|---|---|
| **Semantic** | `--mb-ink-on-dark-quiet` | Everything. It encodes the rule. |
| **Primitive** | `--mb-color-sage` | When no role fits and you know what you are doing. |
| **Legacy** | `--mb-sage`, `--mb-text-2`, `--mb-h1` | Existing code only. Kept so nothing in the repo breaks. |

The legacy names are the ones `web/`, `site/` and `identity/render/` already
use. They are emitted from the same source, so they can no longer drift from
the canonical values.

---

## The rule the system encodes

Ink tokens are grouped by the ground they are legal on: `ink.on-light.*`,
`ink.on-dark.*`, `ink.on-deep.*`. Taking an ink from the wrong group is the
commonest way to break the brand, and it is usually also an accessibility
failure. `dist/contrast.json` has every pair measured; `--report` prints it.

Two deliberate exceptions, both documented on the token:

- `ink.on-light.display-quiet` (sage) is **1.53:1** on off-white. It is the
  quiet half of a two-tone headline and is legal at display scale only.
- `ink.on-light.decoration` (`#8B8F86`) **fails AA on every ground**. It is for
  rules, ticks and ornament. It is never type. This value is the repo's old
  `--mb-text-3`; it is kept for compatibility but must not be used for text.
  Use `ink.on-light.print` (9.58 on white) on paper, or
  `ink.on-light.secondary` (5.56) on screen.

Deep sea is narrower than charcoal: **sage on deep sea is 4.24 and fails AA**.
Use `ink.on-deep.quiet` (stone, 5.65).
