import * as T from 'three';
import { drawPlaceholder, loadIllustration } from './artwork';
import { rankColors, type Skill } from './catalog';

const cardWidth = 240;
const cardHeight = 286;

class SkillCard {
  readonly mesh: T.Mesh<T.PlaneGeometry, T.MeshBasicMaterial>;
  readonly home = new T.Vector3();
  private readonly face = document.createElement('canvas');
  private readonly texture: T.CanvasTexture;
  private selected = false;
  private illustration?: HTMLImageElement;
  private disposed = false;

  constructor(readonly skill: Skill, geometry: T.PlaneGeometry, invalidate: () => void) {
    this.face.width = cardWidth;
    this.face.height = cardHeight;
    this.texture = new T.CanvasTexture(this.face);
    this.texture.colorSpace = T.SRGBColorSpace;
    this.mesh = new T.Mesh(geometry, new T.MeshBasicMaterial({
      map: this.texture, transparent: true, depthWrite: false, toneMapped: false, side: T.DoubleSide,
    }));
    this.mesh.name = 'Skill card: ' + skill.id;
    this.paint();
    loadIllustration(skill, image => {
      if (this.disposed) return;
      this.illustration = image;
      this.paint();
      invalidate();
    });
  }

  select(value: boolean) {
    if (this.selected === value) return;
    this.selected = value;
    this.paint();
  }

  private paint() {
    const c = this.face.getContext('2d')!;
    const color = rankColors[this.skill.baseRank];
    c.clearRect(0, 0, cardWidth, cardHeight);
    c.save();
    const glass = c.createLinearGradient(0, 0, 0, cardHeight);
    glass.addColorStop(0, '#172c50df');
    glass.addColorStop(.45, '#0e2143d7');
    glass.addColorStop(1, '#090f25f2');
    c.fillStyle = glass;
    c.beginPath();
    c.roundRect(13, 13, 214, 260, 6);
    c.fill();
    c.shadowBlur = this.skill.baseRank === 'Divine' ? 23 : 15;
    c.shadowColor = color;
    c.strokeStyle = color;
    c.lineWidth = 3;
    c.stroke();
    c.shadowBlur = 0;
    c.strokeStyle = color + '77';
    c.lineWidth = 1;
    c.strokeRect(19, 19, 202, 248);
    for (const [x, y, dx, dy] of [[21, 21, 1, 1], [219, 21, -1, 1], [21, 265, 1, -1], [219, 265, -1, -1]]) {
      c.beginPath();
      c.moveTo(x, y + dy * 22);
      c.lineTo(x, y + dy * 6);
      c.lineTo(x + dx * 6, y);
      c.lineTo(x + dx * 22, y);
      c.stroke();
    }
    if (this.illustration) c.drawImage(this.illustration, 29, 28, 182, 182);
    else drawPlaceholder(c, this.skill, 18, 19, 204);
    c.strokeStyle = color + '55';
    c.beginPath();
    c.moveTo(32, 218);
    c.lineTo(208, 218);
    c.stroke();
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#f7f1ff';
    c.font = '700 19px Georgia, serif';
    c.fillText(this.skill.name, cardWidth / 2, 244, 193);
    if (this.selected) {
      c.shadowBlur = 10;
      c.shadowColor = '#ffe6a7';
      c.lineWidth = 3;
      c.strokeStyle = '#ffe6a7';
      c.strokeRect(5, 5, 230, 276);
      c.shadowBlur = 0;
      c.fillStyle = '#ffe6a7';
      c.beginPath();
      c.arc(208, 39, 13, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#2a1a14';
      c.font = 'bold 18px sans-serif';
      c.fillText('✓', 208, 39);
    }
    c.restore();
    this.texture.needsUpdate = true;
  }

  dispose() {
    this.disposed = true;
    this.mesh.removeFromParent();
    this.mesh.material.dispose();
    this.texture.dispose();
  }
}

export class LibraryWorld {
  private readonly root = new T.Group();
  private readonly circle = new T.Group();
  private readonly geometry = new T.PlaneGeometry(1, cardHeight / cardWidth);
  private readonly ray = new T.Raycaster();
  private readonly pointer = new T.Vector2();
  private readonly target = new T.Vector3();
  private readonly aim = new T.Vector3();
  private readonly roll = new T.Quaternion();
  private readonly bounds = new T.Box2();
  private readonly yAxis = new T.Vector3(0, 1, 0);
  private readonly particlesGeometry = new T.BufferGeometry();
  private readonly positions = new Float32Array(48 * 3);
  private readonly particles: T.Points;
  private readonly origin = new T.Vector3();
  private cards: SkillCard[] = [];
  private activeId?: string;
  private hoverId?: string;
  private since = 0;
  private departure?: number;
  private acquiredAt = -Infinity;
  private columns = 6;
  private stage?: HTMLElement;

  constructor(scene: T.Scene, private readonly invalidate: () => void) {
    this.root.name = 'Library of Souls';
    this.particlesGeometry.setAttribute('position', new T.BufferAttribute(this.positions, 3));
    // A radial point sprite supplies the bloom without a full-screen pass.
    this.particles = new T.Points(this.particlesGeometry, new T.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending,
      uniforms: { alpha: { value: .85 } },
      vertexShader: 'void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize=9.; }',
      fragmentShader: 'uniform float alpha; void main(){float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(1.,.78,.38,alpha*pow(max(0.,1.-r),2.));}',
    }));
    this.particles.visible = false;
    this.particles.frustumCulled = false;
    this.particles.renderOrder = 16;
    const glyph = new T.MeshBasicMaterial({ color: 0xa6d9ff, transparent: true, opacity: .52, depthWrite: false, toneMapped: false });
    for (const radius of [.24, .35, .50]) {
      const ring = new T.Mesh(new T.TorusGeometry(radius, .007, 5, 42), glyph);
      ring.rotation.x = -Math.PI / 2;
      this.circle.add(ring);
    }
    this.circle.visible = false;
    this.root.add(this.particles, this.circle);
    scene.add(this.root);
  }

  show(stage: HTMLElement, skills: readonly Skill[], columns: number) {
    this.clear();
    this.stage = stage;
    this.columns = columns;
    this.circle.visible = true;
    this.since = performance.now();
    this.cards = skills.map(skill => new SkillCard(skill, this.geometry, this.invalidate));
    for (const card of this.cards) this.root.add(card.mesh);
  }

  decorate(activeId: string | undefined, selected: ReadonlySet<string>) {
    this.activeId = activeId;
    for (const card of this.cards) card.select(selected.has(card.skill.id));
  }

  hover(id: string | undefined) { this.hoverId = id; }

  clear() {
    for (const card of this.cards) card.dispose();
    this.cards = [];
    this.stage = undefined;
    this.particles.visible = false;
    this.circle.visible = false;
    this.activeId = this.hoverId = undefined;
    this.departure = undefined;
    this.acquiredAt = -Infinity;
  }

  dissolve() { this.departure = performance.now(); }

  acquire(id: string) {
    const card = this.cards.find(item => item.skill.id === id);
    if (!card) return;
    this.origin.copy(card.mesh.position);
    this.acquiredAt = performance.now();
  }

  pick(x: number, y: number, camera: T.PerspectiveCamera) {
    this.pointer.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2);
    this.ray.setFromCamera(this.pointer, camera);
    const nearest = this.ray.intersectObjects(this.cards.map(card => card.mesh), false)[0]?.object;
    return this.cards.find(card => card.mesh === nearest)?.skill.id;
  }

  positionSoul(camera: T.PerspectiveCamera, soul: T.Vector3) {
    if (!this.stage) return;
    if (this.stage.isConnected) {
      const rect = this.stage.getBoundingClientRect();
      this.bounds.min.set(rect.left, rect.top);
      this.bounds.max.set(rect.right, rect.bottom);
    }
    camera.updateMatrixWorld();
    const x = (this.bounds.min.x + this.bounds.max.x) / 2;
    const y = this.bounds.max.y - 21;
    const depth = 4.3;
    const half = depth * Math.tan(T.MathUtils.degToRad(camera.fov / 2));
    this.target.set((2 * x / innerWidth - 1) * half * camera.aspect,
      (1 - 2 * y / innerHeight) * half, -depth);
    camera.localToWorld(this.target);
    soul.copy(this.target);
    this.circle.position.copy(soul);
    this.circle.position.y -= .24;
  }

  update(camera: T.PerspectiveCamera, soul: T.Vector3, now: number, reducedMotion: boolean) {
    if (!this.stage || !this.cards.length) return 0;
    const width = this.bounds.max.x - this.bounds.min.x;
    const height = this.bounds.max.y - this.bounds.min.y;
    const slot = width / (this.columns + .76);
    const cellHeight = height / 3;
    const pixels = Math.max(16, Math.min(slot * .97, cellHeight * .95 * cardWidth / cardHeight));
    const projection = Math.tan(T.MathUtils.degToRad(camera.fov / 2));
    const leaving = this.departure === undefined ? 0 : T.MathUtils.clamp((now - this.departure) / 450, 0, 1);
    this.cards.forEach((card, index) => {
      const column = index % this.columns;
      const row = Math.floor(index / this.columns);
      const offset = column - (this.columns - 1) / 2;
      const arc = offset / (this.columns / 2);
      const raised = card.skill.id === this.activeId;
      const x = this.bounds.min.x + width / 2 + offset * slot + Math.sign(offset) * slot * .36;
      const bob = reducedMotion ? 0 : Math.sin((now - this.since) * .002 + index * .34) * 2.7;
      const y = this.bounds.min.y + cellHeight * (row + .5) - arc * arc * 12 + bob;
      // Cards occupy different depths and turn inward on the outer wings.
      const depth = 2.5 - Math.abs(arc) * .74 - (raised ? .24 : 0);
      const half = depth * projection;
      this.target.set((2 * x / innerWidth - 1) * half * camera.aspect, (1 - 2 * y / innerHeight) * half, -depth);
      camera.localToWorld(this.target);
      card.home.copy(this.target);
      card.mesh.position.copy(card.home).lerp(soul, leaving * leaving * .35);
      card.mesh.quaternion.copy(camera.quaternion).multiply(this.roll.setFromAxisAngle(this.yAxis, arc * .30));
      const unit = 2 * half * pixels / innerHeight;
      card.mesh.scale.setScalar(unit * (raised ? 1.09 : 1) * (1 - leaving * .72));
      card.mesh.renderOrder = raised ? 14 : 10;
      const progress = reducedMotion ? 1 : T.MathUtils.clamp((now - this.since - index * 21) / 310, 0, 1);
      card.mesh.material.opacity = progress * (1 - leaving);
      const strength = this.hoverId === card.skill.id ? 1.45 : raised ? 1.23 : 1;
      card.mesh.material.color.setRGB(strength, strength, strength);
      card.mesh.updateMatrixWorld();
    });
    const acquire = (now - this.acquiredAt) / 750;
    const entrance = (now - this.since) / 760;
    this.particles.visible = !reducedMotion && (acquire < 1.22 || leaving > 0 || entrance < 1);
    if (this.particles.visible) {
      for (let i = 0; i < 48; i++) {
        const angle = i * 2.39996;
        if (acquire < 1.22) {
          const progress = T.MathUtils.clamp(acquire - i / 180, 0, 1);
          this.aim.copy(this.origin).lerp(soul, progress);
          this.aim.y += Math.sin(progress * Math.PI) * .32;
          const swirl = Math.sin(progress * Math.PI) * .09;
          this.aim.x += Math.cos(angle) * swirl;
          this.aim.y += Math.sin(angle) * swirl;
        } else {
          const home = this.cards[i % this.cards.length].home;
          this.aim.copy(home).lerp(soul, leaving || Math.max(0, 1 - entrance));
          this.aim.x += Math.cos(angle) * .11;
          this.aim.y += Math.sin(angle) * .13;
        }
        this.aim.toArray(this.positions, i * 3);
      }
      this.particlesGeometry.attributes.position.needsUpdate = true;
    }
    return reducedMotion ? 0 : Math.max(0, 1 - Math.abs(acquire - 1) * 5);
  }
}
