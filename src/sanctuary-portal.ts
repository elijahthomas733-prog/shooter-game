import * as T from 'three';

export class SanctuaryPortal {
  private readonly surface: T.Mesh<T.CircleGeometry, T.ShaderMaterial>;

  constructor(scene: T.Scene) {
    this.surface = new T.Mesh(new T.CircleGeometry(1.72, 64), new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { elapsed: { value: 0 }, strength: { value: 0 } },
      vertexShader: `
        varying vec2 point;
        void main() {
          point = uv*2.-1.;
          gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader: `
        varying vec2 point;
        uniform float elapsed,strength;
        void main() {
          float radius = length(point);
          float angle = atan(point.y,point.x);
          float ribbon = sin(angle*5.+radius*16.-elapsed*.9)*.5+.5;
          float radiance = exp(-radius*3.)*.63 + ribbon*.24 + exp(-pow(abs(radius-.84)*16.,2.))*.41;
          vec3 color = mix(vec3(1.18,.50,.58),vec3(1.55,1.13,.61),ribbon);
          gl_FragColor = vec4(color,radiance*(1.-smoothstep(.83,1.,radius))*strength);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    this.surface.position.set(0, 4.25, -7.57);
    this.surface.visible = false;
    scene.add(this.surface);
  }

  update(time: number, active: boolean, crossing: boolean, dt: number, reducedMotion: boolean) {
    const { elapsed, strength } = this.surface.material.uniforms;
    const target = crossing ? 1.1 : active ? .84 : 0;
    elapsed.value = time;
    strength.value = reducedMotion ? target : T.MathUtils.damp(strength.value, target, 5, dt);
    this.surface.visible = strength.value > .008;
  }
}
