import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const path = 'assets/environments/divine/celestial-sanctuary/celestial-sanctuary.glb';
export const DAIS_TOP = .62;
export const DAIS_Z = -4.30;

// The downloadable build embeds the same public GLB, while the dev and
// production servers can cache it as an independent asset.
async function loadModel() {
  const loader = new GLTFLoader();
  const source = document.getElementById('sanctuary-glb')?.textContent?.trim();
  if (!source) return loader.loadAsync(`${import.meta.env.BASE_URL}${path}`);
  const binary = Uint8Array.from(atob(source), byte => byte.charCodeAt(0));
  return loader.parseAsync(binary.buffer, '');
}

function marbleFinish(material: T.Material) {
  if (!(material instanceof T.MeshStandardMaterial)) return material;
  // Keep the approved palette and gloss cues with direct specular lighting.
  // This untextured asset needs neither image-based lighting nor PBR sampling.
  const polished = 1 - material.roughness;
  return new T.MeshPhongMaterial({
    name: material.name,
    color: material.color,
    emissive: material.emissive,
    shininess: 9 + polished * 64,
    specular: new T.Color().lerpColors(new T.Color(0x181414), material.color, material.metalness * .64),
    opacity: material.opacity,
    transparent: material.transparent,
    side: material.side,
  });
}

export class Sanctuary {
  private readonly root = new T.Group();
  private pending?: Promise<void>;

  constructor(scene: T.Scene) {
    this.root.name = 'Aeloria’s Celestial Sanctuary';
    scene.add(this.root);
  }

  load() {
    return this.pending ??= this.addModel().catch(error => {
      this.pending = undefined;
      throw error;
    });
  }

  private async addModel() {
    const { scene } = await loadModel();
    scene.updateMatrixWorld(true);
    const batches = new Map<T.Material, T.Mesh<T.BufferGeometry, T.Material>[]>();
    scene.traverse(object => {
      if (!(object instanceof T.Mesh) || Array.isArray(object.material)) return;
      const material = object.material;
      const batch = batches.get(material) ?? [];
      batch.push(object);
      batches.set(material, batch);
    });
    if (batches.size === 0) throw new Error('The sanctuary contains no renderable architecture');
    // All supplied primitives are static and share an indexed position/normal
    // layout. Bake their transforms and submit one draw per authored material.
    const merged = new T.Group();
    merged.name = 'Approved sanctuary (batched by material)';
    for (const [material, parts] of batches) {
      const geometry = parts.map(part => part.geometry.clone().applyMatrix4(part.matrixWorld));
      const batch = mergeGeometries(geometry);
      const finish = marbleFinish(material);
      if (batch) {
        const mesh = new T.Mesh(batch, finish);
        mesh.name = material.name;
        merged.add(mesh);
      } else {
        parts.forEach((part, index) => merged.add(new T.Mesh(geometry[index].clone(), finish)));
      }
      for (const piece of geometry) piece.dispose();
    }
    this.root.add(merged);
    const originalGeometries = new Set<T.BufferGeometry>();
    scene.traverse(object => { if (object instanceof T.Mesh) originalGeometries.add(object.geometry); });
    for (const geometry of originalGeometries) geometry.dispose();
    for (const material of batches.keys()) if (material instanceof T.MeshStandardMaterial) material.dispose();
  }
}
