// Three.js module. Import createSoul(THREE); add returned root to scene.
// Coordinate system: Y up, meters. Call update(elapsedSeconds) each frame.
export function createSoul(THREE) {
  const root = new THREE.Group(); root.name = 'PlayerSoul';
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.105,4),new THREE.MeshBasicMaterial({color:0xe9faff}));
  root.add(core);
  // Radial glow: soft, luminous, no hard outline. Additive sprites also work without bloom.
  const canvas=document.createElement('canvas'); canvas.width=canvas.height=128;
  const ctx=canvas.getContext('2d'); const g=ctx.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.14,'rgba(205,239,255,.9)');g.addColorStop(.35,'rgba(110,184,255,.40)');g.addColorStop(.7,'rgba(104,138,255,.08)');g.addColorStop(1,'rgba(70,105,255,0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
  const tex=new THREE.CanvasTexture(canvas); tex.colorSpace=THREE.SRGBColorSpace;
  function glow(size,opacity,color){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color,transparent:true,opacity,blending:THREE.AdditiveBlending,depthWrite:false}));s.scale.set(size,size,1);root.add(s);return s;}
  const halo=glow(.92,.85,0xa6caff), inner=glow(.43,1,0xffffff);
  const sparks=[];
  for(let i=0;i<24;i++){const s=glow(.025+(i%5)*.006,.8, i%5===0?0xffe6b2:0xc5ddff);sparks.push(s);}
  const light=new THREE.PointLight(0xbad8ff, .6, 2, 2);root.add(light);
  function update(t){
    const pulse=1+.055*Math.sin(t*2.5);core.scale.setScalar(pulse);halo.scale.set(.92*pulse,.92*pulse,1);inner.scale.set(.43*pulse,.43*pulse,1);
    for(let i=0;i<sparks.length;i++){const a=i*2.399963+t*(.27+.04*(i%5));const r=.16+.095*(.5+.5*Math.sin(i*7.1+t*.8));const y=.15*Math.sin(i*1.8+t*.85);sparks[i].position.set(Math.cos(a)*r,y,Math.sin(a)*r);sparks[i].material.opacity=.25+.55*(.5+.5*Math.sin(i*3+t*2));}
    light.intensity=.6+.07*Math.sin(t*2.5);
  }
  function dispose(){root.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});tex.dispose();}
  update(0);return {root,update,dispose};
}
