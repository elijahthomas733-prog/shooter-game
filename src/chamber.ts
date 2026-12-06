import { LibraryWorld } from './skills/library-world';
import type { Skill } from './skills/catalog';
import * as T from 'three';
import { Aeloria } from './aeloria';
import { RebirthEffects } from './rebirth-effects';
import type { Cue } from './dialogue/types';
import type { Creation } from './character';
import { Manifestation, MANIFESTATION_MS } from './manifestation';
import { PlayerSoul } from './player-soul';
import { previewForms } from './preview-forms';

import { HeavenlyBackground } from './heavenly-background';
import { DAIS_TOP, DAIS_Z, Sanctuary } from './sanctuary';
import { SanctuaryPortal } from './sanctuary-portal';

function mesh<M extends T.Material>(parent: T.Object3D, geometry: T.BufferGeometry, material: M, x = 0, y = 0, z = 0) {
  const object = new T.Mesh(geometry, material);
  object.position.set(x, y, z);
  parent.add(object);
  return object;
}

function figure(parent: T.Object3D) {
  const actor = new T.Group();
  parent.add(actor);
  const cloth = new T.MeshToonMaterial({ color: 0x233752 });
  const lining = new T.MeshToonMaterial({ color: 0x6380a8 });
  const hair = new T.MeshToonMaterial({ color: 0x171d36 });
  const skin = new T.MeshToonMaterial({ color: 0xf5ccba });
  const belt = new T.MeshStandardMaterial({ color: 0xe4b979, metalness: .65, roughness: .35 });
  const boots = new T.MeshToonMaterial({ color: 0x172239 });
  const iris = new T.MeshBasicMaterial({ color: 0x323061 });
  const eyeWhite = new T.MeshBasicMaterial({ color: 0xf1ebf6 });
  for (const side of [-1, 1]) {
    const leg = new T.Group();
    actor.add(leg);
    leg.position.set(.145 * side, .77, 0);
    mesh(leg, new T.CylinderGeometry(.11, .082, .6, 8), cloth, 0, -.27);
    mesh(leg, new T.CapsuleGeometry(.087, .13, 3, 9), boots, 0, -.59, .047).rotation.x = .37;
    mesh(actor, new T.SphereGeometry(.051, 12, 8), eyeWhite, side * .073, 1.655, .16).scale.set(1, .53, .27);
    mesh(actor, new T.SphereGeometry(.024, 10, 8), iris, side * .067, 1.657, .173).scale.set(.78, 1, .29);
    mesh(actor, new T.CapsuleGeometry(.078, .4, 4, 9), lining, .33 * side, 1.14).rotation.z = .23 * side;
    mesh(actor, new T.SphereGeometry(.073, 10, 8), skin, .39 * side, .9, .025);
  }
  mesh(actor, new T.CylinderGeometry(.30, .27, .56, 12), cloth, 0, 1.07);
  mesh(actor, new T.CylinderGeometry(.281, .29, .06, 14), belt, 0, 1);
  mesh(actor, new T.CylinderGeometry(.142, .23, .13, 10), lining, 0, 1.39);
  mesh(actor, new T.SphereGeometry(.218, 16, 12), skin, 0, 1.645).scale.set(.86, 1.12, .85);
  mesh(actor, new T.SphereGeometry(.219, 16, 12), hair, 0, 1.735, -.049).scale.set(.97, .86, 1);
  for (let i = -2; i <= 2; i++) {
    mesh(actor, new T.ConeGeometry(.077, .29, 5), hair, i * .074, 1.69 + i * .013, .103).rotation.z = Math.PI - .36;
  }
  const cape = new T.Shape();
  cape.moveTo(-.24, .63);
  cape.quadraticCurveTo(-.4, .13, -.31, -.48);
  cape.quadraticCurveTo(0, -.64, .31, -.48);
  cape.quadraticCurveTo(.4, .13, .24, .63);
  cape.closePath();
  const fabric = mesh(actor, new T.ExtrudeGeometry(cape, { depth: .035, bevelEnabled: false, curveSegments: 8 }), lining, 0, .77, -.395);
  fabric.rotation.x = .16;
  return actor;
}

export class Chamber {
  private scene = new T.Scene();
  private renderer: T.WebGLRenderer;
  private camera = new T.PerspectiveCamera(49, 1, .08, 300);
  private soul = new PlayerSoul(this.scene);
  private library = new LibraryWorld(this.scene, () => { this.needsRender = true; });
  private libraryDim = false;
  private forms = new T.Group();
  private manifestation = new Manifestation(previewForms(this.forms, () => figure(this.forms)));
  private race: Creation['race'] = 'human';
  private previewAngle = -.33;
  private cameraGoal = new T.Vector3();
  private aim = new T.Vector3();
  private aimGoal = new T.Vector3();
  private cut = true;
  private formingSince = 0;
  private onManifested: (() => void) | undefined;
  private motion = matchMedia('(prefers-reduced-motion: reduce)');
  private goddess = new Aeloria(this.scene);
  private rebirth = new RebirthEffects(this.scene);
  private farewell = false;
  private sanctuary = new Sanctuary(this.scene);
  private portal = new SanctuaryPortal(this.scene);
  private background: HeavenlyBackground;
  private bodyShadow: T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>;
  private yaw = 0;
  private pitch = .26;
  private zoom = 3.7;
  private drag: { id: number; x: number; y: number } | undefined;
  private previous = performance.now();
  private elapsed = 0;
  private pixelRatio = Math.min(devicePixelRatio, 1.5);
  private qualitySeconds = 0;
  private qualityFrames = 0;
  private needsRender = true;
  private view: 'title' | 'black' | 'awakening' | 'soul' | 'selection' | 'manifestation' | 'preview' | 'farewell' | 'reincarnating' = 'title';

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new T.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.scene.fog = new T.FogExp2(0xf1c8c7, .026);
    this.scene.add(new T.HemisphereLight(0xffefe1, 0xbb9fbd, .92));
    const sunlight = new T.DirectionalLight(0xffd6a7, 1.78);
    sunlight.position.set(-7, 8, -6);
    this.scene.add(sunlight);
    const fill = new T.DirectionalLight(0xffeef4, .76);
    fill.position.set(3, 5, 7);
    this.scene.add(fill);
    this.background = new HeavenlyBackground(this.scene);

    this.soul.anchor.position.set(.83, 1.4, .24);
    this.forms.position.set(.83, .07, .24);
    this.scene.add(this.forms);
    this.addContactShadow(0, DAIS_TOP + .012, DAIS_Z, 1.5);
    this.bodyShadow = this.addContactShadow(.83, .066, .24, 1.05);
    this.bodyShadow.visible = false;
    this.rebirth.show('ambient');

    const resize = () => {
      this.renderer.setSize(innerWidth, innerHeight, false);
      this.camera.aspect = innerWidth / innerHeight;
      this.camera.updateProjectionMatrix();
      this.needsRender = true;
    };
    addEventListener('resize', resize);
    this.motion.addEventListener('change', () => { this.needsRender = true; });
    resize();
    canvas.addEventListener('contextmenu', event => event.preventDefault());
    canvas.addEventListener('pointerdown', event => {
      if (!this.canOrbit() || this.drag || ![0, 2].includes(event.button)) return;
      this.drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener('pointermove', event => {
      if (!this.canOrbit() || this.drag?.id !== event.pointerId) return;
      this.yaw = T.MathUtils.clamp(this.yaw - (event.clientX - this.drag.x) * .006, -.63, .57);
      this.pitch = T.MathUtils.clamp(this.pitch + (event.clientY - this.drag.y) * .004, .13, .31);
      this.drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      this.needsRender = true;
    });
    const endDrag = (event: PointerEvent) => { if (this.drag?.id === event.pointerId) this.drag = undefined; };
    canvas.addEventListener('lostpointercapture', endDrag);
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('wheel', event => {
      if (!this.canOrbit()) return;
      event.preventDefault();
      this.zoom = T.MathUtils.clamp(this.zoom + event.deltaY * .005, 5.0, 7.1);
      this.needsRender = true;
    }, {passive: false});

    this.renderer.setAnimationLoop(now => {
      const frameSeconds = Math.max(0, (now - this.previous) / 1000);
      const dt = Math.min(frameSeconds, .05);
      this.previous = now;
      this.elapsed += Math.min(frameSeconds, .15);
      if (this.view === 'black') return;
      if (this.motion.matches && !this.needsRender) return;
      this.needsRender = false;
      const time = this.motion.matches ? 0 : this.elapsed;
      this.background.update(time);
      this.portal.update(time, this.farewell, this.view === 'reincarnating', dt, this.motion.matches);
      this.goddess.update(dt, this.motion.matches);
      this.rebirth.update(time);
      if (this.view === 'manifestation') {
        const progress = this.motion.matches ? 1 : Math.min(1, (now - this.formingSince) / MANIFESTATION_MS);
        this.soul.animate(time, progress, this.motion.matches);
        this.manifestation.preview(this.race, progress, this.previewAngle);
        if (progress === 1) {
          const done = this.onManifested;
          this.setView('preview');
          done?.();
        }
      } else if (this.soul.anchor.visible) {
        this.soul.animate(time, 0, this.motion.matches);
      }
      this.updateCamera(dt);
      if (this.libraryDim) this.library.positionSoul(this.camera, this.soul.anchor.position);
      const pulse = this.library.update(this.camera, this.soul.anchor.position, now, this.motion.matches);
      this.soul.libraryPulse(pulse);
      this.renderer.toneMappingExposure = this.libraryDim ? .46 : 1.04;
      if (!this.motion.matches) this.adjustResolution(frameSeconds);
      this.renderer.render(this.scene, this.camera);
    });
  }

  async loadOpeningAssets() {
    const results = await Promise.allSettled([this.sanctuary.load(), this.soul.load(), this.goddess.load()]);
    this.needsRender = true;
    for (const result of results) if (result.status === 'rejected') throw result.reason;
  }

  speak(cue: Cue, scene: number) {
    this.needsRender = true;
    this.goddess.setCue(cue, this.motion.matches);
    this.farewell = scene === 8;
    this.rebirth.show(this.farewell ? 'farewell' : cue.gesture === 'blessing' ? 'gift' : 'ambient');
  }

  setView(view: typeof this.view) {
    if (view === this.view) return;
    if (this.view === 'black' || view === 'title') this.cut = true;
    this.view = view;
    this.needsRender = true;
    this.farewell = view === 'reincarnating';
    this.rebirth.show(this.farewell ? 'farewell' : 'ambient');
    this.drag = undefined;
    this.onManifested = undefined;
    this.soul.anchor.visible = view === 'awakening' || view === 'soul' || view === 'selection' || view === 'manifestation';
    this.bodyShadow.visible = view === 'preview' || view === 'farewell' || view === 'reincarnating';
    if (view === 'preview' || view === 'farewell' || view === 'reincarnating') this.manifestation.preview(this.race, 1, this.previewAngle);
    else this.manifestation.hide();
    if (view === 'soul') {
      this.yaw = -.10;
      this.pitch = .20;
      this.zoom = 6.25;
    }
  }

  manifest(race: Creation['race'], onComplete: () => void) {
    this.race = race;
    this.previewAngle = -.33;
    this.setView('manifestation');
    this.formingSince = performance.now();
    this.onManifested = onComplete;
  }

  preview(race: Creation['race']) {
    this.needsRender = true;
    this.race = race;
    this.setView('preview');
    this.manifestation.preview(this.race, 1, this.previewAngle);
  }

  rotatePreview(delta: number) {
    if (this.view !== 'preview') return;
    this.previewAngle += delta;
    this.needsRender = true;
    this.manifestation.preview(this.race, 1, this.previewAngle);
  }

  private adjustResolution(seconds: number) {
    // UI stays at display resolution. Only the WebGL buffer scales on devices
    // with sustained slow frames, including software-rendered browsers.
    this.qualitySeconds += seconds;
    this.qualityFrames++;
    if (this.qualitySeconds < 1.3 || this.qualityFrames < 3) return;
    if (this.qualityFrames / this.qualitySeconds < 24 && this.pixelRatio > .58) {
      this.pixelRatio = Math.max(.58, this.pixelRatio * .8);
      this.renderer.setPixelRatio(this.pixelRatio);
    }
    this.qualitySeconds = 0;
    this.qualityFrames = 0;
  }

  showGifts(stage: HTMLElement, skills: readonly Skill[], columns: number) {
    this.libraryDim = true;
    this.library.show(stage, skills, columns);
    this.rebirth.show('gift');
    this.needsRender = true;
  }

  decorateGifts(active: string | undefined, ids: readonly string[]) {
    this.library.decorate(active, new Set(ids));
    this.needsRender = true;
  }

  pickGift(x: number, y: number) { return this.library.pick(x, y, this.camera); }

  hoverGift(id: string | undefined) {
    this.library.hover(id);
    this.needsRender = true;
  }

  acquireGift(id: string) { this.library.acquire(id); }

  dissolveGifts() {
    this.library.dissolve();
    this.needsRender = true;
  }

  clearGifts() {
    this.library.clear();
    this.libraryDim = false;
    this.soul.anchor.position.set(.83, 1.4, .24);
    this.needsRender = true;
  }

  private canOrbit() { return this.view === 'soul'; }

  private addContactShadow(x: number, y: number, z: number, diameter: number) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;
    const context = canvas.getContext('2d')!;
    const fade = context.createRadialGradient(32, 32, 0, 32, 32, 31);
    fade.addColorStop(0, 'rgba(88, 55, 85, 0.33)');
    fade.addColorStop(1, 'rgba(88, 55, 85, 0)');
    context.fillStyle = fade;
    context.fillRect(0, 0, 64, 64);
    const shadow = mesh(this.scene, new T.PlaneGeometry(diameter, diameter), new T.MeshBasicMaterial({
      map: new T.CanvasTexture(canvas), transparent: true, depthWrite: false, polygonOffset: true,
      polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    }), x, y, z);
    shadow.rotation.x = -Math.PI / 2;
    return shadow;
  }

  private updateCamera(dt: number) {
    const wide = this.camera.aspect > 1.2 && innerWidth > 970;
    switch (this.view) {
      case 'title':
        this.cameraGoal.set(wide ? -10.9 : -4, 9.3, wide ? 21.6 : 24.5);
        this.aimGoal.set(wide ? -4.85 : 0, 1.85, -.80);
        break;
      case 'awakening':
        this.cameraGoal.set(wide ? -1.65 : -.55, 3.85, 9.1);
        this.aimGoal.set(.1, 1.48, -2.3);
        break;
      case 'soul':
        this.cameraGoal.copy(this.soul.anchor.position);
        this.cameraGoal.x += Math.sin(this.yaw) * Math.cos(this.pitch) * this.zoom;
        this.cameraGoal.y += Math.sin(this.pitch) * this.zoom;
        this.cameraGoal.z += Math.cos(this.yaw) * Math.cos(this.pitch) * this.zoom;
        this.aimGoal.set(.15, 1.42, -2.35);
        break;
      case 'farewell':
        this.cameraGoal.set(wide ? -1.8 : -.55, 3.17, 6.8);
        this.aimGoal.set(.17, 1.45, -2.44);
        break;
      case 'reincarnating':
        this.cameraGoal.set(.67, 2.76, -.15);
        this.aimGoal.set(0, 4.25, -7.57);
        break;
      case 'selection':
        if (this.libraryDim) {
          this.cameraGoal.set(.2, 3.3, 7.1);
          this.aimGoal.set(wide ? 1.08 : .25, 1.69, -2.45);
          break;
        }
        // The reincarnation mode screen uses the usual selection framing.
      case 'manifestation':
      case 'preview':
        // Keep the player visible to the right of the form on desktop and
        // above the form on narrow screens.
        this.cameraGoal.set(.90, 2.65, 5.5);
        this.aimGoal.set(wide ? -2.0 : .68, wide ? 1.51 : -.03, -2.15);
        break;
    }
    const blend = this.cut || this.motion.matches ? 1 : 1 - Math.exp(-8 * dt);
    this.cut = false;
    this.camera.position.lerp(this.cameraGoal, blend);
    this.aim.lerp(this.aimGoal, blend);
    this.camera.lookAt(this.aim);
  }
}
