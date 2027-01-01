// Campaign scenes for the January 2027 social run.
//
// These are NOT identity assets — they are authored for specific pieces and
// their output lives in marketing/renders/, not identity/assets/. They borrow
// the brand's material language wholesale from scenes.js: clear lab glass,
// frosted colour as volume, soft studio light with the lime bounce from below.
//
// Nothing here touches the logo. No graduations, no capsule o, no mark.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { C, studioEnv, gradientTex, glass, frosted, solid, contact } from './scenes.js';

const ground = (variant) => variant === 'dark'
  ? gradientTex([[0, '#4f6a5c'], [0.45, C.deepsea], [1, C.charcoal]], { type: 'radial', cx: 0.60, cy: 0.34, r: 0.92 })
  : gradientTex([[0, '#ffffff'], [0.48, C.stone], [1, C.sage]], { type: 'radial', cx: 0.54, cy: 0.30, r: 0.96 });

// the one studio, per 14-three-d.md. Pick it, adjust power, never invent a rig.
function rig(renderer, variant, aspect, camPos, target, fov = 30) {
  const scene = new THREE.Scene();
  scene.environment = studioEnv(renderer);
  scene.background = ground(variant);
  scene.add(new THREE.AmbientLight('#ffffff', variant === 'dark' ? 0.34 : 0.44));
  const key = new THREE.DirectionalLight('#ffffff', 1.5); key.position.set(2, 4, 3); scene.add(key);
  const rim = new THREE.DirectionalLight('#ffffff', 0.5); rim.position.set(-2.4, 1.6, -3); scene.add(rim);
  const cam = new THREE.PerspectiveCamera(fov, aspect, 0.1, 100);
  cam.position.set(...camPos); cam.lookAt(...target);
  return { scene, cam };
}

export const SCENES = {

  // STACK — six thin glass planes held apart, one of them frosted lime.
  // The intelligence layer sitting over production, as an object rather than
  // a diagram. For the two-businesses pieces.
  stack({ renderer, aspect, variant }) {
    const { scene, cam } = rig(renderer, variant, aspect, [3.35, 1.85, 4.95], [0, 0.46, 0], 30);
    const g = new THREE.Group(); scene.add(g);
    const N = 4, gap = 0.345, step = 0.17;
    for (let i = 0; i < N; i++) {
      // the top plate is the only OPAQUE one: the layer you can actually see.
      const isLayer = i === 0;
      const m = isLayer
        ? solid(C.lime, { roughness: 0.42, clearcoat: 0.45 })
        : glass({ thickness: 0.09, att: '#f2fbf4', attd: 5.0, roughness: 0.02, env: 1.5, side: THREE.DoubleSide });
      const pl = new THREE.Mesh(new RoundedBoxGeometry(1.95, 0.075, 1.95, 3, 0.028), m);
      pl.position.set(i * step, (N - 1 - i) * gap, i * step);   // a staircase, not a pile
      g.add(pl);
    }
    g.rotation.y = 0.22;
    contact(scene, step * 1.5, step * 1.5, 5.2, 5.2, -0.10, 0.24);
    return { scene, camera: cam, update(t) { g.rotation.y = 0.22 + Math.sin(t * 0.25) * 0.05; } };
  },

  // VIAL — the lathe profile from 14-three-d.md, built in Three rather than
  // Cycles. Clear wall, frosted lime fill, charcoal closure. The product as
  // containment, for the contract-manufacturing pieces.
  vial({ renderer, aspect, variant }) {
    const { scene, cam } = rig(renderer, variant, aspect, [0, 1.22, 5.45], [0, 1.18, 0], 26);
    const g = new THREE.Group(); scene.add(g);
    const lathe = (pts, seg = 96) =>
      new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);

    const body = new THREE.Mesh(
      lathe([[0, 0], [0.40, 0], [0.40, 0.95], [0.285, 1.07], [0.285, 1.21]]),
      glass({ thickness: 0.30, att: '#eef8ef', side: THREE.DoubleSide }));
    // OPAQUE on purpose: three.js renders the transmission backdrop without
    // other transmissive meshes, so a frosted fill inside glass disappears.
    // Powder is opaque anyway — solid() with sheen, as the capsule granules are.
    const fill = new THREE.Mesh(
      lathe([[0, 0.012], [0.372, 0.012], [0.372, 0.46], [0, 0.46]]),
      solid(C.lime, { roughness: 0.62, clearcoat: 0.12, env: 0.9 }));
    const neck = new THREE.Mesh(new THREE.TorusGeometry(0.287, 0.016, 12, 96), solid(C.charcoal, { roughness: 0.32 }));
    neck.rotation.x = Math.PI / 2; neck.position.y = 1.13;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.315, 0.315, 0.145, 64), solid(C.charcoal, { roughness: 0.38 }));
    cap.position.y = 1.27;
    g.add(body, fill, neck, cap);
    contact(scene, 0, 0, 1.6, 1.6, 0.002, 0.24);
    return { scene, camera: cam, update(t) { g.rotation.y = t * 0.18; } };
  },

  // RODS — a row of tall glass cylinders, one carrying a reading. Same
  // recipe as the vial, which is why it behaves: thin clear wall, opaque
  // lime volume inside it. One reading in five is the brand's sentence.
  rods({ renderer, aspect, variant }) {
    const { scene, cam } = rig(renderer, variant, aspect, [0.55, 0.62, 4.35], [0, 0.52, 0], 28);
    const g = new THREE.Group(); scene.add(g);
    const N = 5, pitch = 0.46, readingAt = 3;
    const H = [1.02, 1.18, 0.88, 1.26, 0.96];           // uneven, so it is a rack not a graph
    for (let i = 0; i < N; i++) {
      const x = (i - (N - 1) / 2) * pitch, h = H[i];
      const tube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.155, 0.155, h, 64, 1, true),
        glass({ thickness: 0.16, att: '#f2fbf4', attd: 4.5, roughness: 0.02, env: 1.5, side: THREE.DoubleSide }));
      tube.position.set(x, h / 2, 0);
      const base = new THREE.Mesh(new THREE.SphereGeometry(0.155, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
        glass({ thickness: 0.16, att: '#f2fbf4', attd: 4.5, roughness: 0.02, env: 1.5, side: THREE.DoubleSide }));
      base.position.set(x, 0.155, 0);
      g.add(tube, base);
      if (i === readingAt) {                              // opaque: see the vial note
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.132, h * 0.46, 48),
          solid(C.lime, { roughness: 0.58, clearcoat: 0.15 }));
        col.position.set(x, h * 0.23 + 0.10, 0);
        const foot = new THREE.Mesh(new THREE.SphereGeometry(0.132, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
          solid(C.lime, { roughness: 0.58, clearcoat: 0.15 }));
        foot.position.set(x, 0.155, 0);
        g.add(col, foot);
      }
    }
    contact(scene, 0, 0, 6.0, 2.0, 0.002, 0.20);
    return { scene, camera: cam, update(t) { g.rotation.y = Math.sin(t * 0.22) * 0.06; } };
  },

  // SCATTER — a field of dosage forms at varied depth, the nearest sharp and
  // the far ones sinking into the ground through fog. Taken from the way the
  // category photographs product: the object is texture, not a hero. One
  // frosted lime form among them is the dose.
  scatter({ renderer, aspect, variant }) {
    const dark = variant !== 'light';
    const { scene, cam } = rig(renderer, variant, aspect, [0, 0.2, 5.1], [0, 0, 0], 38);
    scene.fog = new THREE.FogExp2(dark ? '#2b3c3d' : '#e4e6df', 0.085);
    const g = new THREE.Group(); scene.add(g);

    // deterministic placement: a field must be reproducible, not a dice roll
    let a = 20260101;
    const r = () => ((a = (a * 1664525 + 1013904223) >>> 0) / 4294967296);

    const K = 2.6;                                  // the field is the subject, not a speck
    const tabletGeo = new THREE.LatheGeometry([[0, 0.055], [0.10, 0.052], [0.155, 0.032],
      [0.168, 0], [0.155, -0.032], [0.10, -0.052], [0, -0.055]]
      .map(([x, y]) => new THREE.Vector2(x * K, y * K)), 48);
    const capGeo = new THREE.CapsuleGeometry(0.085 * K, 0.175 * K, 8, 32);

    const limeAt = 4;
    for (let i = 0; i < 26; i++) {
      const isCap = i % 3 === 1;
      const m = i === limeAt
        ? frosted(C.lime, { roughness: 0.30, transmission: 0.0, attd: 0.6 })
        : solid(i % 5 === 3 ? C.stone : '#FAFAF8', { roughness: 0.52, clearcoat: 0.25 });
      const o = new THREE.Mesh(isCap ? capGeo : tabletGeo, m);
      const z = -4.6 + r() * 5.6;
      const spread = 1.15 + (z + 4.6) * 0.30;
      o.position.set((r() * 2 - 1) * spread, (r() * 2 - 1) * spread * 0.78, z);
      o.rotation.set(r() * 6.3, r() * 6.3, r() * 6.3);
      if (i === limeAt) o.position.set(0.48, 0.22, 1.35);   // the dose sits forward
      g.add(o);
    }
    return { scene, camera: cam, update(t) { g.rotation.y = Math.sin(t * 0.16) * 0.05; } };
  },

};
