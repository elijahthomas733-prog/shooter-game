import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createSoul } from './assets/soul/soul-effect.js';
import modelUrl from './assets/soul/soul.glb?url&inline';

export class PlayerSoul {
  readonly anchor = new T.Group();
  private readonly effect = createSoul(T);
  private readonly model = new T.Group();
  private readonly proceduralCore = this.effect.root.children.find(child => child instanceof T.Mesh);
  private readonly sprites = this.effect.root.children.filter(child => child instanceof T.Sprite);
  private readonly lamp = this.effect.root.children.find(child => child instanceof T.PointLight);
  private readonly spriteOpacities = this.sprites.map(sprite => sprite.material.opacity);

  constructor(parent: T.Object3D) {
    this.anchor.name = 'Player soul anchor';
    this.anchor.visible = false;
    this.effect.root.add(this.model);
    this.anchor.add(this.effect.root);
    parent.add(this.anchor);
  }

  async load() {
    if (this.model.children.length) return;
    const result = await new GLTFLoader().loadAsync(modelUrl);
    result.scene.name = 'Approved soul GLB';
    result.scene.traverse(object => {
      if (!(object instanceof T.Mesh) || !(object.material instanceof T.MeshStandardMaterial)) return;
      const material = object.material;
      material.depthWrite = false;
      if (material.name !== 'Soul_Core') return;
      material.transparent = true;
      material.emissiveIntensity = 1.65;
      material.onBeforeCompile = shader => {
        shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>', `
          #include <normal_fragment_maps>
          float facing = max(0.0, dot(normal, normalize(vViewPosition)));
          diffuseColor.a *= smoothstep(0.0, 0.8, facing);
        `);
      };
    });
    // The inner glow is camera-facing. Composite it over the GLB so an
    // opaque-looking center cannot cut a hard hole through the halo.
    const innerGlow = this.sprites[1];
    if (innerGlow) {
      innerGlow.material.depthTest = false;
      innerGlow.renderOrder = 2;
    }
    this.model.add(result.scene);
    if (this.proceduralCore) this.proceduralCore.visible = false;
  }

  libraryPulse(amount: number) {
    if (amount <= 0) return;
    this.effect.root.scale.multiplyScalar(1 + amount * .4);
    if (this.lamp) this.lamp.intensity *= 1 + amount * 1.8;
  }

  animate(elapsed: number, manifestation = 0, reducedMotion = false) {
    const time = reducedMotion ? 0 : elapsed;
    this.effect.root.position.y = Math.sin(time * 1.65) * .105;
    // The supplied effect updates particle positions and opacity. Reset the
    // unchanged halo opacity before adding the manifestation envelope.
    this.sprites.forEach((sprite, index) => { sprite.material.opacity = this.spriteOpacities[index]; });
    this.effect.update(time);
    const energy = Math.sin(Math.PI * manifestation);
    const fade = 1 - T.MathUtils.smoothstep(manifestation, .58, 1);
    this.effect.root.scale.setScalar(fade * (1 + .25 * energy));
    this.model.scale.setScalar(1 + .055 * Math.sin(time * 2.5));
    this.sprites.forEach((sprite, index) => {
      sprite.material.opacity = Math.min(1, sprite.material.opacity * (1 + .65 * energy)) * fade;
      if (index >= 2) sprite.position.multiplyScalar(1 - .58 * energy);
    });
    if (this.lamp) this.lamp.intensity *= fade * (1 + 1.4 * energy);
  }
}
