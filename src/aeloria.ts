import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { Cue } from './dialogue/types';
import { DAIS_TOP, DAIS_Z } from './sanctuary';
import modelUrl from './assets/aeloria/aeloria.glb?url&inline';

export class Aeloria {
  private readonly anchor = new T.Group();
  private readonly morphMeshes: T.Mesh[] = [];
  private readonly gestures = new Map<string, T.AnimationAction>();
  private mixer?: T.AnimationMixer;
  private playing?: T.AnimationAction;
  private cue: Cue = { expression: 'gentle-smile', gesture: 'idle' };

  constructor(scene: T.Scene) {
    this.anchor.name = 'Aeloria';
    this.anchor.position.set(0, DAIS_TOP + .003, DAIS_Z);
    scene.add(this.anchor);
  }

  async load() {
    if (this.anchor.children.length) return;
    const { scene, animations } = await new GLTFLoader().loadAsync(modelUrl);
    this.anchor.add(scene);
    scene.traverse(item => {
      if (item instanceof T.Mesh && item.morphTargetDictionary && item.morphTargetInfluences) {
        this.morphMeshes.push(item);
      }
    });
    this.mixer = new T.AnimationMixer(scene);
    for (const clip of animations) this.gestures.set(clip.name, this.mixer.clipAction(clip));
  }

  setCue(cue: Cue, reducedMotion: boolean) {
    this.cue = cue;
    const action = reducedMotion ? undefined : this.gestures.get(`gesture.${cue.gesture}`);
    if (action === this.playing) return;
    this.playing?.fadeOut(.22);
    if (action) {
      const looping = ['idle', 'breathe'].includes(cue.gesture);
      action.reset().setLoop(looping ? T.LoopRepeat : T.LoopOnce, looping ? Infinity : 1).fadeIn(.22).play();
    }
    this.playing = action;
  }

  update(dt: number, reducedMotion: boolean) {
    if (!reducedMotion) this.mixer?.update(dt);
    for (const mesh of this.morphMeshes) {
      for (const [name, index] of Object.entries(mesh.morphTargetDictionary!)) {
        if (!name.startsWith('expression.')) continue;
        const values = mesh.morphTargetInfluences!;
        const target = Number(name === `expression.${this.cue.expression}`);
        values[index] = reducedMotion ? target : T.MathUtils.damp(values[index], target, 10, dt);
      }
    }
  }
}
