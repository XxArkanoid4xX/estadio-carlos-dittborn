import * as T from 'three';
import { artificialPower, type SolarReading } from './solar.ts';
import { GROUND } from './layout.ts';
import { MeshBatch, metal } from './mesh.ts';

export type LightMode='day' | 'night';

export function buildLighting(shadows:boolean) {
  const group=new T.Group(), towers=new MeshBatch(), lenses=new MeshBatch();
  const sky=new T.HemisphereLight(0xf1f2f6,0x8f7865,1.85);
  const sun=new T.DirectionalLight(0xffe7c3,2.36);
  sun.position.set(-82,110,-37);
  sun.castShadow=true;
  sun.shadow.mapSize.setScalar(shadows ? 2048 : 1024);
  Object.assign(sun.shadow.camera,{left:-116,right:116,top:116,bottom:-116,near:1,far:310});
  sun.shadow.bias=-.00034;sun.shadow.normalBias=.15;
  sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true;
  const glowing=new T.MeshStandardMaterial({vertexColors:true,emissive:'#e7f1f9',emissiveIntensity:0,roughness:.52});
  const spots:T.SpotLight[]=[];
  for(const [x,z] of [[-60,-76],[-60,77],[61,-76],[61,77]]) {
    const yaw=Math.atan2(-x,-z), s=Math.sin(yaw),c=Math.cos(yaw);
    const height=33.9;
    towers.box([x,GROUND+.18,z],[2.5,.66,2.5],'#b2a38e',yaw);
    const corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
    for(let k=0;k<10;k++) {
      const low=T.MathUtils.lerp(GROUND,height,k/10),high=T.MathUtils.lerp(GROUND,height,(k+1)/10);
      const base=.74-k*.034,top=base-.034;
      for(const [i,[a,b]] of corners.entries()) {
        const [j,l]=corners[(i+1)%corners.length];
        towers.beam([x+a*base,low,z+b*base],[x+a*top,high,z+b*top],.059,'#d3cac0');
        towers.beam([x+a*base,low,z+b*base],[x+j*base,low,z+l*base],.038,'#a3a5a3');
        towers.beam([x+j*base,low,z+l*base],[x+a*top,high,z+b*top],.043,'#aeb0aa');
      }
    }
    towers.box([x,height+.8,z],[5.45,2.82,.59],'#535755',yaw);
    for(let row=0;row<4;row++) for(let col=0;col<8;col++) {
      const u=(col-3.5)*.615;
      lenses.box([x+u*c+s*.36,height-.13+row*.61,z-u*s+c*.36],[.45,.42,.20],'#e1e5e1',yaw);
    }
    const spot=new T.SpotLight(0xe5efff, 0, 226, .70, .82, 1.34);
    spot.position.set(x,height+.75,z);
    spot.target.position.set(-Math.sign(x)*8, .05, Math.sign(z)*29);
      spot.castShadow = x * z < 0;
      if (spot.castShadow) {
        spot.shadow.mapSize.setScalar(shadows ? 1024 : 512);
        spot.shadow.camera.near = 2.5;
        spot.shadow.camera.far = 150;
        spot.shadow.normalBias = 0.114;
        spot.shadow.bias = -.00027;
        spot.shadow.intensity = .67;
      }
    spots.push(spot);
    group.add(spot,spot.target);
  }
  group.add(towers.mesh(metal),lenses.mesh(glowing,false),sky,sun,sun.target);
  function setMode(mode: LightMode, light?: SolarReading) {
    const power = light ? artificialPower(light.altitude) : mode === 'night' ? 1 : 0;
    const daylight = light ? T.MathUtils.smoothstep(light.altitude, -7, 14) : 1 - power;
    sky.color.set('#b1c2ed').lerp(new T.Color('#f1f2f6'), daylight);
    sky.groundColor.set('#525369').lerp(new T.Color('#8f7865'), daylight);
    sky.intensity = T.MathUtils.lerp(1.02, 1.87, daylight);
    if (light) sun.position.set(...light.direction).multiplyScalar(165);
    else sun.position.set(-82, 110, -37);
    sun.visible = light ? light.altitude > 0 : mode === 'day';
    sun.intensity = light ? 2.78 * Math.pow(Math.max(0, light.direction[1]), .52) : 2.39;
    sun.color.set(light && light.altitude < 15 ? '#ffd4ae' : '#ffe7c3');
    sun.shadow.needsUpdate = sun.visible;
    glowing.emissiveIntensity = 3.5 * power;
    for (const projector of spots) {
      projector.visible = power > .002;
      projector.intensity = (projector.castShadow ? 790 : 525) * power;
    }
  }
  setMode('day');
  return {group,setMode};
}
