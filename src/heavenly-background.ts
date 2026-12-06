import * as T from 'three';

const sun = new T.Vector3(-.53, .22, -.82).normalize();

function skyDome() {
  const material = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { sun: { value: sun } },
    vertexShader: `
      varying vec3 direction;
      void main() {
        direction = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      uniform vec3 sun;
      varying vec3 direction;
      void main() {
        vec3 ray = normalize(direction);
        vec3 horizon = vec3(.91, .55, .57);
        vec3 zenith = vec3(.14, .39, .76);
        vec3 sky = mix(horizon, zenith, smoothstep(-.09,.44,ray.y));
        sky = mix(sky, vec3(.89,.69,.80), (1.-smoothstep(-.68,-.06,ray.y)));
        float facing = max(dot(ray,sun),0.);
        sky += vec3(.55,.32,.18)*pow(facing,17.);
        sky += vec3(.79,.59,.34)*pow(facing,82.);
        sky += vec3(2.3,1.82,1.16)*smoothstep(.9981,.9990,facing);
        float rays = sin(13.*atan(ray.x-sun.x,ray.y-sun.y)+.6);
        sky += vec3(.13,.078,.024)*pow(facing,18.)*pow(.5+.5*rays,4.);
        gl_FragColor=vec4(sky,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.Mesh(new T.SphereGeometry(230, 40, 20), material);
  mesh.renderOrder = -5;
  return mesh;
}

function cloudNoise() {
  const size = 256;
  const data = new Uint8Array(size * size);
  const octaves = [4, 8, 16, 32, 64].map((frequency, octave) => ({
    frequency,
    weight: .54 ** octave,
    grid: Float32Array.from({ length: frequency ** 2 }, (_, index) =>
      ((Math.sin(index * 138.721 + octave * 37.719) * 41378.261) % 1 + 1) % 1),
  }));
  const total = octaves.reduce((sum, octave) => sum + octave.weight, 0);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let value = 0;
      for (const { frequency, weight, grid } of octaves) {
        const u = x * frequency / size;
        const v = y * frequency / size;
        const ix = Math.floor(u);
        const iy = Math.floor(v);
        const fx = u - ix;
        const fy = v - iy;
        const at = (a: number, b: number) => grid[(b % frequency) * frequency + a % frequency];
        value += weight * T.MathUtils.lerp(
          T.MathUtils.lerp(at(ix, iy), at(ix + 1, iy), fx * fx * (3 - 2 * fx)),
          T.MathUtils.lerp(at(ix, iy + 1), at(ix + 1, iy + 1), fx * fx * (3 - 2 * fx)),
          fy * fy * (3 - 2 * fy),
        );
      }
      data[y * size + x] = Math.round(255 * value / total);
    }
  }
  const texture = new T.DataTexture(data, size, size, T.RedFormat);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.magFilter = T.LinearFilter;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function cloudLayer(noise: T.Texture, y: number, scale: number, index: number) {
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { field: { value: noise }, elapsed: { value: 0 }, scale: { value: scale }, layer: { value: index } },
    vertexShader: `
      varying vec3 world;
      void main() {
        world = (modelMatrix * vec4(position,1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
      }`,
    fragmentShader: `
      uniform sampler2D field;
      uniform float elapsed, scale, layer;
      varying vec3 world;
      void main() {
        vec2 p = world.xz*scale+vec2(layer*.31,layer*.19);
        p += elapsed*vec2(.0013,-.0007);
        float wide = texture2D(field,p*.56).r;
        float fine = texture2D(field,mat2(.79,.61,-.61,.79)*p*1.35).r;
        float density = .72*wide + .28*fine;
        float adjacent = texture2D(field,(p+vec2(-.012,-.014))*.56).r;
        float sunlight = clamp(.6 + (wide-adjacent)*8.,0.,1.);
        vec3 shadow = mix(vec3(.39,.48,.71),vec3(.64,.49,.69),fine);
        vec3 cloud = mix(shadow,vec3(1.44,1.24,1.08),sunlight*smoothstep(.27,.62,density));
        float distanceToEye = length(cameraPosition-world);
        cloud = mix(cloud,vec3(.93,.60,.65),smoothstep(32.,176.,distanceToEye)*.89);
        float opacity = layer == 0. ? .94 : smoothstep(.40,.65,density)*.9;
        opacity *= 1.-smoothstep(125.,196.,distanceToEye);
        gl_FragColor = vec4(cloud,opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(440, 440), material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = y;
  mesh.renderOrder = index - 4;
  return mesh;
}

function cloudBankTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const painter = canvas.getContext('2d')!;
  const billow = (x: number, y: number, width: number, height: number, shade: string) => {
    painter.save();
    painter.translate(x, y);
    painter.scale(width, height);
    const gradient = painter.createRadialGradient(0, -.19, .07, 0, 0, 1);
    gradient.addColorStop(0, shade);
    gradient.addColorStop(.53, 'rgba(240, 223, 239, .82)');
    gradient.addColorStop(.76, 'rgba(201, 170, 207, .41)');
    gradient.addColorStop(1, 'rgba(235, 202, 220, 0)');
    painter.fillStyle = gradient;
    painter.fillRect(-1, -1, 2, 2);
    painter.restore();
  };
  billow(128, 87, 114, 34, 'rgba(204, 175, 208, .91)');
  for (const [x, y, width, height] of [[55, 78, 43, 27], [86, 58, 42, 40], [115, 51, 44, 44], [153, 69, 41, 34], [197, 75, 43, 29]]) {
    billow(x, y, width, height, 'rgba(255, 247, 238, .94)');
  }
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}

function billowBanks(scene: T.Scene) {
  const texture = cloudBankTexture();
  const banks: T.Sprite[] = [];
  // The near banks sit below the platform, with soft crests rising behind
  // the open arches. Their stronger values keep the cloud sea legible in
  // the close dialogue cameras as well as the wide establishing shot.
  for (const [x, y, z, width] of [[-14, -.4, -22, 26], [8, .65, -29, 28], [23, -.9, -26, 25]]) {
    const crest = new T.Sprite(new T.SpriteMaterial({
      map: texture, transparent: true, depthWrite: false, opacity: .82,
    }));
    crest.position.set(x, y, z);
    crest.scale.set(width, width * .42, 1);
    banks.push(crest);
    scene.add(crest);
  }
  for (let i = 0; i < 17; i++) {
    const angle = (i / 17) * Math.PI * 2 + Math.sin(i * 3.19) * .12;
    const distance = 18 + (i * 17 % 33);
    const bank = new T.Sprite(new T.SpriteMaterial({
      map: texture, transparent: true, depthWrite: false, opacity: .83 - distance * .006,
    }));
    bank.position.set(Math.sin(angle) * distance, .25 - (i % 4) * 1.9, Math.cos(angle) * distance);
    const width = 13 + distance * .32 + i % 5;
    bank.scale.set(width, width * (.28 + (i % 4) * .051), 1);
    banks.push(bank);
    scene.add(bank);
  }
  return banks;
}

function distantSilhouettes(scene: T.Scene) {
  const marble = new T.MeshBasicMaterial({ color: 0xd6c4ce });
  const base = new T.CylinderGeometry(1, .18, 1.25, 10);
  const column = new T.CylinderGeometry(.10, .14, .92, 7);
  for (const [x, y, z, size] of [[-24, -1.3, -35, 2.5], [25, -3.2, -46, 3.4], [-43, -2.6, -54, 3.2], [1, -4.1, -68, 3.2], [41, -4, -30, 1.8]]) {
    const island = new T.Group();
    island.position.set(x, y, z);
    island.scale.setScalar(size);
    island.rotation.y = x * .24;
    const rock = new T.Mesh(base, marble);
    island.add(rock);
    for (const offset of [-.59, -.19, .22, .62]) {
      const ruin = new T.Mesh(column, marble);
      ruin.position.set(offset, 1, 0);
      ruin.scale.y = .8 + .28 * Math.abs(Math.sin(x + offset * 8));
      island.add(ruin);
    }
    scene.add(island);
  }
}

export class HeavenlyBackground {
  private readonly clouds: T.Mesh<T.PlaneGeometry, T.ShaderMaterial>[];
  private readonly banks: T.Sprite[];
  private readonly bankOrigins: number[];

  constructor(scene: T.Scene) {
    scene.add(skyDome());
    const noise = cloudNoise();
    this.clouds = [
      cloudLayer(noise, -22, .025, 0),
      cloudLayer(noise, -10, .031, 1),
      cloudLayer(noise, -4.8, .042, 2),
    ];
    scene.add(...this.clouds);
    this.banks = billowBanks(scene);
    this.bankOrigins = this.banks.map(bank => bank.position.x);
    distantSilhouettes(scene);
  }

  update(seconds: number) {
    for (const cloud of this.clouds) cloud.material.uniforms.elapsed.value = seconds;
    this.banks.forEach((bank, index) => {
      bank.position.x = this.bankOrigins[index] + Math.sin(seconds * .057 + index * 2.39) * .93;
    });
  }
}
