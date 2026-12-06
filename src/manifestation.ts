import * as T from 'three';

export const MANIFESTATION_MS = 1250;

export class Manifestation {
  private readonly light = new T.MeshBasicMaterial({
    color: 0xd6edff,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
  });
  private readonly silhouettes = new Map<T.Group, T.Group>();

  constructor(private readonly forms: Record<string, T.Group>) {
    for (const form of Object.values(forms)) {
      const silhouette = form.clone();
      silhouette.visible = false;
      silhouette.traverse(part => {
        if (part instanceof T.Mesh) {
          part.material = this.light;
          part.renderOrder = 1;
        }
      });
      form.parent?.add(silhouette);
      this.silhouettes.set(form, silhouette);
    }
  }

  preview(id: string, progress: number, angle: number) {
    const growth = T.MathUtils.smoothstep(progress, .38, .94);
    this.light.opacity = (1 - T.MathUtils.smoothstep(progress, .52, .94)) * .84;
    for (const [species, form] of Object.entries(this.forms)) {
      const silhouette = this.silhouettes.get(form)!;
      form.visible = species === id && growth > 0;
      silhouette.visible = form.visible && this.light.opacity > 0;
      if (!form.visible) continue;
      // Follow the geometry of the chosen model, including nonhumanoid forms.
      form.scale.set(.18 + .82 * growth, Math.max(.04, growth), .18 + .82 * growth);
      form.rotation.y = angle;
      silhouette.scale.copy(form.scale).multiplyScalar(1.02);
      silhouette.rotation.copy(form.rotation);
    }
  }

  hide() {
    for (const form of Object.values(this.forms)) {
      form.visible = false;
      this.silhouettes.get(form)!.visible = false;
    }
  }
}
