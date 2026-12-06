import * as T from 'three';
import type { Creation } from './character';

export function previewForms(parent: T.Object3D, createHumanoid: () => T.Group): Record<Creation['race'], T.Group> {
  const human = createHumanoid();
  const elf = human.clone();
  const beastkin = human.clone();
  const drakeborn = human.clone();
  function features(actor: T.Group, geometry: T.BufferGeometry, color: number, x: number, y: number, tilt: number) {
    const material = new T.MeshToonMaterial({ color });
    for (const side of [-1, 1]) {
      const part = new T.Mesh(geometry, material);
      part.position.set(side * x, y, -.025);
      part.rotation.z = side * tilt;
      actor.add(part);
    }
  }
  features(elf, new T.ConeGeometry(.075, .26, 8), 0xf5ccba, .216, 1.70, -.97);
  features(beastkin, new T.ConeGeometry(.105, .27, 5), 0x414369, .155, 1.9, -.32);
  features(drakeborn, new T.ConeGeometry(.073, .32, 9), 0xe4b979, .17, 1.91, -.36);

  const wisp = new T.Group();
  const facets = new T.Mesh(new T.IcosahedronGeometry(.39, 0), new T.MeshStandardMaterial({
    color: 0x6fd5ff, emissive: 0x3388da, emissiveIntensity: .7, metalness: .3, roughness: .24, flatShading: true,
  }));
  facets.position.y = .95;
  facets.scale.y = 1.32;
  wisp.add(facets);
  const rings = new T.MeshBasicMaterial({ color: 0xc1ecff });
  for (const angle of [-.6, 1.1]) {
    const orbit = new T.Mesh(new T.TorusGeometry(.54, .013, 7, 48), rings);
    orbit.position.y = .95;
    orbit.rotation.set(.63, .42, angle);
    wisp.add(orbit);
  }
  const forms = { human, elf, beastkin, drakeborn, wisp };
  for (const form of Object.values(forms)) {
    parent.add(form);
    form.visible = false;
  }
  return forms;
}
