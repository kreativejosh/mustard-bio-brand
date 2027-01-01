#!/usr/bin/env bash
# Make the Three.js render pipeline runnable. Claude runs this; you do not have to.
#   bash identity/render/setup-3d.sh
set -e
cd "$(dirname "$0")"
V=0.160.0
ok() { printf '  ✓ %s\n' "$1"; }

mkdir -p lib/addons/objects lib/addons/geometries
if [ ! -f lib/three.module.min.js ]; then
  curl -sfL -o lib/three.module.min.js "https://cdn.jsdelivr.net/npm/three@$V/build/three.module.min.js"
  curl -sfL -o lib/addons/objects/MarchingCubes.js "https://cdn.jsdelivr.net/npm/three@$V/examples/jsm/objects/MarchingCubes.js"
  curl -sfL -o lib/addons/geometries/RoundedBoxGeometry.js "https://cdn.jsdelivr.net/npm/three@$V/examples/jsm/geometries/RoundedBoxGeometry.js"
fi
ok "three@$V vendored in identity/render/lib"

# drive.js does require('playwright'), which only resolves from a parent
# node_modules. The renderer's copy lives with the skill, so point at it.
if [ ! -e node_modules ] && [ -d ../../skills/mustard-brand/node_modules ]; then
  ln -s ../../skills/mustard-brand/node_modules node_modules
fi
[ -e node_modules ] && ok "playwright resolvable from identity/render" \
  || printf '  ! playwright not found. Run: bash skills/mustard-brand/setup.sh\n'

# the scene library reads the logo and the typefaces from here
[ -e logo ]  || ln -s ../assets/logo logo
[ -e fonts ] || ln -s ../assets/fonts fonts
ok "logo and fonts linked from identity/assets"

cat <<'TXT'

  Render a scene:
      cd identity/render
      python3 -m http.server 8123 &
      node drive.js jobs.json          # [{"s":"capsule","v":"dark","w":1600,"h":1200,"out":"out.png"}]

  Scenes available: capsule, mark, helix, blob, tubes, flask, tablets, flow
  Add one to SCENES in scenes.js. See skills/mustard-brand/references/14-three-d.md

TXT
