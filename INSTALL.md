# Installing the Mustard Bio brand skill

One install. It brings the creative director, the design system, every brand
asset and the renderer.

---

## Claude Code — one command

```
/plugin install kreativejosh/mustard-bio-brand
```

That installs straight from the repository: the creative director, the design
system, every brand asset and the renderer. Nothing else to download.

**Needs Claude Code v2.1.337 or later.** Check with `claude --version`, and
update with `claude update` if you are behind. On an older version it is two
steps instead:

```
/plugin marketplace add kreativejosh/mustard-bio-brand
/plugin install mustard-bio-brand@mustard-bio
```

Then, in any project, just ask:

> Make an A5 flyer for a partner briefing.
> Design three social posts about the facility.
> Is this on brand? *(with a file attached)*

The first time a rendered file is needed, Claude installs the renderer itself —
about three minutes, once, and it tells you it is doing it. You type nothing.

### Through your claude.ai account instead

If you would rather manage it from the web, add it once at
[claude.ai/customize/plugins](https://claude.ai/customize/plugins) — pick
**add a marketplace** and give it `kreativejosh/mustard-bio-brand`. It then
syncs into your Claude Code terminal sessions automatically, and into cloud
sessions, which do not read plugins installed on your machine.

### What you get

| | |
|---|---|
| The director | Art direction, the composition law, the Swiss archetypes, the claims policy |
| The design system | Tokens, and the generated CSS, Sass, JS, Tailwind and Figma outputs |
| Every brand asset | Logo, typefaces, 3D renders, backgrounds, illustrations |
| A renderer | HTML to PNG and print-ready PDF |
| A checker | Colour, contrast, type, claims, and the brand's art direction |
| Eleven finished pieces | In `marketing/`, each with the brief that produced it |

It is a large plugin — the brand assets are most of it — so the first install
takes a minute or two on a slow connection.

## Everyone else

**Cursor, Windsurf, Copilot, Codex** — clone the repository and open it. They
read `AGENTS.md` at the root, which points at the skill. If yours does not, say
*read `skills/mustard-brand/SKILL.md` and follow it*.

```bash
git clone https://github.com/kreativejosh/mustard-bio-brand.git
```

**claude.ai, ChatGPT, Gemini** — attach or connect the repository, then start
with:

> You are Mustard Bio's creative director. Read `skills/mustard-brand/SKILL.md`
> and the files it points to, then follow it.

You will get the direction, the words and correct HTML. You will **not** get
rendered files — those tools cannot run the renderer. Send the HTML to a
colleague on Claude Code, who renders it in one command.

**You do not write code at all** — brief the work on any of the above and you
will get a designed piece as an HTML file. A colleague on Claude Code turns it
into a PNG or a print PDF in seconds. Do not hand it to a designer to rebuild by
hand: the file *is* the artwork.

---

## Making something

Be specific about the piece, the audience and the moment.

> An A5 flyer for pharmaceutical companies at a trade stand. The idea is that
> they can bring us a product and we will show them the line it would run on.
> By invitation, placeholder dates.

The eleven pieces in `marketing/` each open with the brief that produced them.
They are the best starting point.

---

## Turning it into files

Claude does this for you. If you want to run it yourself:

```bash
node skills/mustard-brand/scripts/render.mjs piece.html --dpi 300 --pdf
node skills/mustard-brand/scripts/brandcheck.mjs piece.html --deep
node skills/mustard-brand/scripts/brandcheck.mjs piece.html --direction
```

`--deep` must come back clean before anything ships. `--direction` advises; each
flag needs a reason you can say out loud.

Press PDFs with TrimBox, BleedBox and CMYK need `pikepdf` and Ghostscript:

```bash
pip install pikepdf && brew install ghostscript
python3 identity/render/pdfprep.py marketing/out
```

---

## Two things before you publish anything

**The portraits in `marketing/fpo/` are placeholders.** Generated stand-ins so
layouts could be approved before a shoot exists. They must not be published.

**Every claim has to trace to `brief/`.** Mustard Bio is a pharmaceutical
manufacturer in development: no regulatory status, no dates, no invented
figures. The skill enforces this and will refuse to write them.

---

## Updating, and turning it off

```
/plugin                     browse, update, disable or remove
```

Teammates get your changes when you push and they update the plugin.
