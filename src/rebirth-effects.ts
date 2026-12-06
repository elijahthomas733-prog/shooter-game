import * as T from 'three';

export class RebirthEffects {
  private readonly group = new T.Group();
  private readonly petals: T.InstancedMesh;
  private readonly motes: T.InstancedMesh;
  private readonly transform = new T.Object3D();
  private active: 'ambient' | 'gift' | 'farewell' = 'ambient';

  constructor(scene: T.Scene) {
    const petal = new T.Shape();
    petal.moveTo(0, -.11);
    petal.quadraticCurveTo(-.14, .04, -.035, .11);
    petal.quadraticCurveTo(.09, .135, .101, .03);
    petal.quadraticCurveTo(.086, -.055, 0, -.11);
    this.petals = new T.InstancedMesh(new T.ShapeGeometry(petal, 6), new T.MeshBasicMaterial({
      color: 0xffffff, side: T.DoubleSide, transparent: true, opacity: .8, depthWrite: false,
    }), 24);
    this.motes = new T.InstancedMesh(new T.OctahedronGeometry(.022), new T.MeshBasicMaterial({color: 0xffffff}), 34);
    for (let i = 0; i < this.petals.count; i++) {
      this.petals.setColorAt(i, new T.Color(i % 2 ? 0xf099bd : 0xffc3d8));
    }
    for (let i = 0; i < this.motes.count; i++) {
      this.motes.setColorAt(i, new T.Color(i % 3 ? 0xf3b765 : 0xfff2e1));
    }
    this.petals.frustumCulled = this.motes.frustumCulled = false;
    this.group.add(this.petals, this.motes);
    scene.add(this.group);
  }

  show(next: typeof this.active) {
    this.active = next;

  }

  update(time: number) {
    this.draw(this.petals, time, false);
    this.draw(this.motes, time, this.active === 'gift');
  }

  private draw(mesh: T.InstancedMesh, time: number, gifts: boolean) {
    for (let index = 0; index < mesh.count; index++) {
      const angle = index * 2.39996 + time * .35;
      const progress = (index * .61803 + time * .14) % 1;
      const radius = gifts ? .3 + .6 * (1 - progress)
        : this.active === 'farewell' ? 1.35 + (index % 8) * .29 : 2.2 + (index % 11) * .58;
      this.transform.position.set(
        Math.cos(angle) * radius,
        gifts ? .95 + progress * 1.3 : .25 + 3.7 * (1 - progress),
        (gifts ? -3.22 : -1.55) + Math.sin(angle) * radius,
      );
      this.transform.rotation.set(angle * 1.1, angle * .9, angle * .6);
      const fade = T.MathUtils.smoothstep(progress, 0, .12) * (1 - T.MathUtils.smoothstep(progress, .86, 1));
      const shimmer = .88 + .12 * Math.sin(time * 1.7 + index * 2.41);
      this.transform.scale.setScalar(fade * shimmer * (this.active === 'ambient' ? .66 : 1));
      this.transform.updateMatrix();
      mesh.setMatrixAt(index, this.transform.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
}
