# For-position imagery

**These are not photographs of Mustard Bio.** They are generated placeholders,
made to the photographic direction in
`skills/mustard-brand/references/11-imagery.md`, so people-led layouts could be
designed and approved before a shoot exists.

**Do not publish them.** In a regulated category a fabricated person presented
as a real operator is a real problem, not a shortcut. Replace every one with a
frame from a real shoot, or licensed photography graded to match.

| File | Stands in for |
|---|---|
| `fpo-operator-panel.png` | An operator at the capsule filler's control panel, seen from behind. Manufacturing stories. |
| `fpo-hands-vial.png` | Gloved hands with a vial at the QC bench. Quality and process stories. |
| `fpo-gloved-punch.png` | A powdered latex glove lifting a punch out of a tablet press turret. Extreme macro; process and tooling stories. |
| `fpo-corridor-operator.png` | A cleanroom corridor with one operator small and turned away at the far end. Facility stories. |
| `fpo-vials-rack.png` | Sample vials in a rack on a steel bench, modern QC lab. Quality and release stories. |

## They must read as photographs, and here is what actually works

Two earlier batches came back **illustrated** — flat-shaded faces, painted
fabric, no grain. An illustrated operator makes a manufacturer look like a
concept, which is worse than having no picture.

The pattern, learned the hard way:

- **A face filling the frame will be painted.** Every model tried did it,
  however hard the prompt pushed for photography.
- **Hands, fabric, equipment and figures at distance stay photographic.** Texture
  the model has to render honestly is texture it does not stylise.
- So direct around the face: **from behind, over the shoulder, hands only, or
  the person small in a wide frame.** This is also what the brand's own imagery
  direction asks for — hands at work, faces that are not performing.
- Prompt with a real camera, lens, aperture, shutter and ISO; ask for grain,
  sensor noise and imperfection; and say explicitly that it is not an
  illustration, painting, render or CGI.
- **Then open the file at full size and look.** A thumbnail hides it. Both
  rejected batches looked fine at 256 px.

Model that worked: `gpt-image-2.5-flare`.

A third image, a control room with two figures at distance, was generated and
then **deleted**: at full size the figures were painted. Distance is not a
guarantee, only a better bet. The technology stories use the identity's own 3D
renders instead, which are honest about being renders.

None of this applies to a real shoot, where a face is exactly what you want.


## Two more things learned on the second batch (January 2027)

**A smooth saturated surface will be illustrated; a textured one will not.**
A blue nitrile glove came back flat-shaded with hard-edged highlights and no
fabric at all, while the steel tooling in the same frame was photographic. The
model stylises anything it can get away with simplifying. The fix was to give
it a surface it has to render honestly: a *white latex* glove, creased over the
knuckles and **dusted with fine powder that settles in the folds**. Same
subject, same model, same prompt length — fully photographic. Put the texture
in the prompt as the subject of a clause, not as an adjective.

**Say where the picture is, or you will get somewhere else.** A prompt for
laboratory glassware returned a beautiful shot on what was plainly an old
domestic table by a window — apothecary, not a technology-led factory. Naming
what must NOT be in frame ("no wood, no domestic window, no daylight from
outside") fixed it in one pass.

Both batches confirm the original rule: **check at full size.** Neither failure
was visible in a thumbnail.
