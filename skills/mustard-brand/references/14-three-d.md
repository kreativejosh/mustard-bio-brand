# 14 — 3D: generating new brand assets

Mustard Bio's 3D is **a system, not a folder of pictures.** Two renderers, one
material language, already built. The images in `identity/assets/render/` and
`identity/assets/3d/` are output from it.

**So generate a new one for the piece in hand.** Reuse an existing render only
when that exact subject is what the content is about — the capsule for a
dosage-form story, the corridor for a facility story. Otherwise author a scene.

Do not rebuild any of this. It exists. Read it, extend it.

---

## The two renderers

| | Blender / Cycles | Three.js |
|---|---|---|
| Where | `identity/blender/` | `identity/render/scenes.js` |
| What it is for | Path-traced stills: product, packaging, merchandise, facility, stationery mockups | Real-time WebGL stills and motion frames |
| Speed | Minutes to hours, CPU | Seconds |
| Use when | The piece is print, a hero, or needs true caustics and cloth | You need a background, a loop, or a quick variant |

Both use the same palette, the same material language and the same lighting
idea, so their output sits together.

---

## The material language

Three materials carry almost everything. These values are the brand's, not
defaults — keep them.

**Clear lab glass.** The brand's signature surface.
`transmission 1 · roughness 0.04 · IOR 1.5 · clearcoat 1 / 0.03 ·
attenuation #e9f6ee at 2.5` (Three), or `glass(tint '#F4FBF5', rough 0, ior 1.5)`
(Blender). Thin-walled: solidify about 0.0025.

**Frosted colour.** How lime and mint appear as volume rather than paint.
`transmission 0.85 · roughness 0.35 · IOR 1.45 · clearcoat 1 / 0.15 ·
attenuation = its own colour`. The Blender twin is `lime_frost()`:
`#A7E26E, rough 0.32, trans 0.85, ior 1.45, coat 1.0, coat_rough 0.08`.

**Solid.** Everything opaque. `roughness 0.45 · metalness 0 · clearcoat 0.3 /
0.4`. Granules add `sheen 0.3` and run at `roughness 0.55`.

No metal unless the object really is steel. No emissive except a screen.

---

## The light

One studio, two moods. Never invent a lighting rig; pick one and adjust power.

**Blender** — `studio_dark('#2c3d3e')` or `studio_light('#E7E8E1')` from
`assets.py`. Each is the Poly Haven HDRI `studio_small_09` at **0.12** (dark) or
**0.16** (light), rotated 0.5, over a `cyclorama()` sweep, plus a backdrop wash
light. Then three area lights on the subject:

```python
area_light((-0.5, -0.4, 0.6), (0, 0, 0.16), 0.5, 22)            # key, front left
area_light(( 0.6,  0.3, 0.45), (0, 0, 0.16), 0.3, 14, size_y=0.9)  # fill, right, elongated
area_light(( 0.0,  0.6, 0.6),  (0, 0, 0.10), 0.6, 10)           # rim, behind
```

**Three.js** — `studioEnv(renderer)` builds a PMREM from emissive panels:
overhead strip, left strip, right strip, a fill, and **a lime-tinted bounce from
below (`#cfe8b8`)**. That bounce is why the brand's 3D reads green in the
shadows without anything being green.

Glass should not cast hard shadows: use `contact()` for a soft sprite instead.

---

## Colour management, and why it matters here

`reset()` sets the view transform to **Khronos PBR Neutral** (falling back to
AgX Medium High Contrast). That is what keeps a rendered lime the same lime as a
flat `#A7E26E` next to it on the page. Do not change it, and do not grade a
render afterwards — `.mb-grade` is for photographs.

Brand hexes go through `hexc()`, which converts sRGB to linear. Never pass a raw
hex to a shader.

---

## Camera

Close, long lens, shallow. `camera(loc, target, 85, dof=True, fstop=8)` is the
product default. `ortho_camera()` for flat-on packaging. The subject fills the
frame; the sweep does the rest.

---

## Adding a scene

Scenes are functions. Add one next to the others and it joins the CLI.

```python
# in identity/blender/assets.py
def scene_vial(out, w, h, spp, dark=True):
    reset(w, h, spp)
    (studio_dark() if dark else studio_light())
    body = lathe('vial', [(0, 0), (0.028, 0), (0.028, 0.075), (0.020, 0.086), (0.020, 0.092)])
    assign(body, thin_glass())
    powder(...)                                   # from merch.py
    area_light((-0.5, -0.4, 0.6), (0, 0, 0.05), 0.5, 22)
    camera((0, -0.9, 0.12), (0, 0, 0.05), 85, dof=True, fstop=8)
    render(out)
```

```bash
cd identity/blender
pip install bpy                    # Blender as a Python module
python fetch_polyhaven.py          # CC0 HDRIs and PBR scans, into ph/
python assets.py vial out.png 1600 1200 192
```

For Three.js, add an entry to `SCENES` in `identity/render/scenes.js`, then:

```bash
bash identity/render/setup-3d.sh         # once: vendors three.js, links logo and fonts
cd identity/render
python3 -m http.server 8123 &
node drive.js jobs.json                  # stills, or frame sequences for motion
bash encode.sh                           # frames to MP4
```

A job is one line:

```json
[{ "s": "capsule", "v": "dark", "w": 1600, "h": 1200, "t": 1.2, "out": "out.png" }]
```

`s` is the scene, `v` the variant (`dark` / `light`), `t` the time the scene is
sampled at, and `frames: { n, fps }` instead of a single still gives you a
sequence. **Verified: a capsule still renders in about six seconds.**

### What the repository does and does not carry

`identity/render/lib/`, `logo/` and `fonts/` are working folders that were never
committed, which is why the pipeline looks broken on a fresh clone. `setup-3d.sh`
rebuilds them. The Blender side needs more: `pip install bpy` for Blender as a
Python module, and `python fetch_polyhaven.py` for the CC0 HDRIs and PBR scans
into `ph/`. That is a slower setup, so reach for Three.js unless the piece
genuinely needs path tracing.

Existing scenes to read before writing one: `capsule`, `mark`, `flask`, `tubes`,
`helix`, `blob`, `tablets`, `pack` in `assets.py`; `facade` and `corridor` in
`facility.py`; the `SCENES` registry in `scenes.js`.

---

## The geometry idiom

- **Lathe profiles** (`lathe()`) for anything turned: vials, bottles, tubes.
- **Capsule halves** (`capsule_half()`) for dosage forms.
- **Metaballs** (`MarchingCubes`) for the blob family.
- **Glass-sphere chains** for molecular subjects.
- **Rounded boxes**, never hard cubes. `bevel(o, 0.002, 3)` on everything.
- **Artwork on geometry** through `decal_mat()` — brand print files mapped by UV,
  which is how cartons, cards and labels get their real artwork.

The capsule leans **36.15°**, the same angle as the product. That is the
product's geometry, not the logo taken apart — the logo itself is never modelled,
arrayed or used as a motif. `mark-glass` exists as one sanctioned identity
render; do not make more.

---

## Where output goes

`identity/blender/hd/` while working, then `python3 to_site.py` publishes to
`identity/assets/render/` at full size and 2400 px. Renders the brand should keep
live there. A render made for one campaign can stay in `marketing/`.

Render at 2400 px on the long edge for general use, 7680 px for print. Cycles
at 128 samples is a draft; 192 and up for anything final.
