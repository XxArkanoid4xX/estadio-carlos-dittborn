import * as T from 'three';
import { bowl, GROUND, LOOP, ROW_SPAN, rowDepth, rowHeight, SECTORS, STRAIGHT, WEST, type Point } from './layout.ts';
import { MeshBatch, metal } from './mesh.ts';
import { band } from './terraces.ts';

const concrete='#c2b8a6', plaster='#d2c8b8', steel='#647176';
const full: [number,number]=[0,LOOP];

function wallSign(text:string,w:number,h:number,foreground:string,background?:string) {
  const paper=document.createElement('canvas');paper.width=1024;paper.height=Math.round(1024*h/w);
  const ctx=paper.getContext('2d')!;
  if(background) {ctx.fillStyle=background;ctx.fillRect(0,0,paper.width,paper.height);}
  ctx.font='700 '+Math.round(paper.height*.55)+'px Arial';
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=foreground;
  ctx.fillText(text,512,paper.height*.54,972);
  const map=new T.CanvasTexture(paper);
  map.colorSpace=T.SRGBColorSpace;
  return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({ map,transparent:!background,alphaTest:background ? 0 : .2 }));
}

function concourse(mass:MeshBatch,details:MeshBatch) {
  const standSectors=SECTORS.filter(sector=>sector.first===0);
  for(const sector of standSectors) {
    const last=sector.rows-1,d=rowDepth(last)+ROW_SPAN,y=rowHeight(last);
    const walk=sector.id==='andes' ? 17.25 : sector.id==='pacifico' ? 19.4 : 16.6;
    band(mass,sector.span,d,walk,y,y-.14,plaster);
    band(mass,sector.span,d,walk,y-.49,y-.57,'#aa9f88');
    band(mass,sector.span,walk,walk,y-.57,y-.14,'#aaa18e');
    band(mass,sector.span,walk-1.4,walk-1.4,GROUND,y-1,'#615e57');
    const count=Math.max(2,Math.ceil((sector.span[1]-sector.span[0])/5.5));
    for(let i=0;i<count;i++) {
      const s=sector.span[0]+(sector.span[1]-sector.span[0])*(i+.5)/count;
      const p=bowl(s,walk-.43,(y+GROUND)/2-.35),q=bowl(s,walk+1.2,p[1]);
      const yaw=Math.atan2(q[0]-p[0],q[2]-p[2]);
      mass.box(p,[.87,y-GROUND-.67,.99],concrete,yaw);
      mass.quad(bowl(s-.34,walk-2.37,y-.65),bowl(s+.34,walk-2.37,y-.65),
        bowl(s+.34,walk-.42,y-2.56),bowl(s-.34,walk-.42,y-2.56),'#b4ab99');
      details.beam(bowl(s,walk-.11,y-.14),bowl(s,walk-.11,y+.93),.039,steel);
      if(i<count-1) {
        const next=s+(sector.span[1]-sector.span[0])/count;
        details.beam(bowl(s,walk-.11,y+.93),bowl(next,walk-.11,y+.93),.030,'#808b8d');
      }
    }
    if (sector.id==='pacifico'||sector.id==='visita') continue;
    const center=(sector.span[0]+sector.span[1])/2;
    for(let step=0;step<12;step++) {
      const f=(step+1)/12,h=T.MathUtils.lerp(GROUND,y-.17,f);
      band(mass,[center-1.95,center+1.95],walk+4.8-step*.435,walk+5.25-step*.435,h,h,'#d0b36e',1.35);
      band(mass,[center-1.95,center+1.95],walk+5.25-step*.435,walk+5.25-step*.435,h-(y-.17-GROUND)/12,h,'#b69a59',1.35);
    }
  }
  band(mass,full,18.7,24.7,GROUND,GROUND,'#bbb19b');
  band(mass,full,24.7,30.1,GROUND,GROUND-.02,'#9d9281');
  band(mass,full,30.1,31.3,GROUND-.02,GROUND-.07,'#c6baa1');
  band(mass,full,31.3,31.3,GROUND-.84,GROUND-.07,'#786f62');
  for(let s=2;s<LOOP;s+=4.75) {
    if(s>STRAIGHT+TURN_HALF-5 && s<STRAIGHT+TURN_HALF+5 || s>WEST+30 && s<WEST+67) continue;
    const a=bowl(s,26.7,GROUND),b=bowl(s,26.7,GROUND+1.75);
    details.beam(a,b,.057,'#455052');
    for(let bar=0;bar<9;bar++) {
      const t=s+.48*bar;
      details.beam(bowl(t,26.7,GROUND+.23),bowl(t,26.7,GROUND+1.62),.023,'#545b55');
    }
    if(s+4.75<LOOP) details.beam(b,bowl(s+4.75,26.7,GROUND+1.75),.033,'#505851');
  }
}
const TURN_HALF=(WEST-STRAIGHT)/2;

function roof(block:MeshBatch,timber:MeshBatch,group:T.Group) {
  const roofProfile: [number,number][]=[[-76,3.4],[-74,7.1],[-71,10.8],[-67,14.3],[-63,16.1],[-59,16.6],[-55,16.4],[-50,15.13],[-46.9,13.72]];
  const start=-26.5,end=37.6,segments=32;
  const edge=(i:number,z:number,raise=0): Point => [roofProfile[i][0],roofProfile[i][1]+raise,z];
  for(let z=0;z<segments;z++) {
    const near=T.MathUtils.lerp(start,end,z/segments),far=T.MathUtils.lerp(start,end,(z+1)/segments);
    for(let i=1;i<roofProfile.length;i++) {
      block.quad(edge(i-1,near),edge(i,near),edge(i,far),edge(i-1,far),z%3===0 ? '#dedaCE' : '#e8e4d6');
      timber.quad(edge(i-1,far,-.12),edge(i,far,-.12),edge(i,near,-.12),edge(i-1,near,-.12),'#c18d4f');
      timber.beam(edge(i-1,near,-.2),edge(i,near,-.2),z%4===0 ? .155 : .078,'#9e6d3e');
    }
  }
  for(const z of [start,end]) {
    for(let i=1;i<roofProfile.length;i++) timber.beam(edge(i-1,z,-.16),edge(i,z,-.16),.24,'#b18048');
  }
  block.box([-70.45,3.10,5.5],[9.35,8.0,60], '#a99b89');
  block.box([-65.76,7.73,5.5],[.23,4.74,58.6],'#465a62');
  block.box([-65.57,8.06,5.5],[.18,.22,59.3],'#d1cbba');
  block.box([-65.4,5.38,5.5],[.44,.45,59.45],'#c1b5a0');
  for(let z=-23;z<=34;z+=2.18) {
    timber.box([-65.47,7.73,z],[.20,4.68,.097],'#b7b5a8');
    block.box([-75.18,4.71,z],[.17,2.15,1.70],'#5a635f');
  }
  for(const side of [-1,1]) {
    const z=side<0?-26.1:37.1;
    block.box([-70.55,4.56,z],[8.7,8.8,2.6],'#b19878');
    for(let i=0;i<9;i++) block.box([-78.1+i*.64,GROUND+i*.29,z+side*2.62],[1.1,.32,3.15],'#b8a46f');
  }
  const name=wallSign('ESTADIO CARLOS DITTBORN',28.6,1.95,'#f9f1dd','#4c4942');
  name.position.set(-75.24,2.23,3.7); name.rotation.y=-Math.PI/2;
  group.add(name);
}

function northAndSouth(built:MeshBatch,details:MeshBatch,group:T.Group) {
  const poleY=12.3, z=103.5;
  for(const side of [-1,1]) {
    built.box([side*2.34,4.69,z],[.50,11.18,.63],'#8a8d89');
    details.beam([side*2.34,GROUND,z+2.3],[side*2.34,10.18,z],.09,'#626964');
  }
  built.box([0,poleY,z],[7.03,4.87,.72],'#686460');
  const display=wallSign('ARICA • 1962',6.16,4.02,'#d0ecfc','#1c2830');
  display.position.set(0,poleY,z-.39);display.rotation.y=Math.PI;
  group.add(display);
  built.box([0,2.11,-105.9],[14.6,6.0,4.3],'#c4b7a1');
  built.box([0,1.08,-108.1],[9.4,3.82,.16],'#56554d');
  built.box([0,3.55,-109.08],[16.8,.48,3.9],'#afa38e');
  const front=wallSign('CARLOS DITTBORN',12.9,1.31,'#4d493e');
  front.position.set(0,4.5,-108.29);front.rotation.y=Math.PI;
  group.add(front);
  for(let i=-4;i<=4;i++) {
    details.box([i*.99,1.01,-108.32],[.078,3.49,.18],'#80765f');
  }
}

function palm(batch:MeshBatch,x:number,z:number,index:number) {
  const top=GROUND+5.1+(index%4)*.62;
  batch.beam([x,GROUND,z],[x+.31,top,z-.21],.18,'#84745d');
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/4+index*.13, c=Math.cos(a),s=Math.sin(a);
    const c1:Point=[x+.31,top,z-.21];
    const c2:Point=[x+c*1.62,top+.67,z+s*1.62];
    const c3:Point=[x+c*2.72,top-.45,z+s*2.72];
    batch.quad(c1,[c2[0]-.46*s,c2[1],c2[2]+.46*c],c3,[c2[0]+.46*s,c2[1],c2[2]-.46*c],i%3===0?'#6c815b':'#546b53');
  }
}

export function buildArchitecture() {
  const group=new T.Group(), concrete=new MeshBatch(), detail=new MeshBatch();
  concourse(concrete,detail);
  roof(concrete,detail,group);
  northAndSouth(concrete,detail,group);
  for(const [i,[x,z]] of [[-72,-53],[-80,35],[-77,54],[69,-43],[66,51],[-52,95],[53,86],[-41,-96],[41,-98],[12,-111],[-20,-114]].entries()) {
    concrete.box([x,GROUND+.03,z],[3.1,.10,3.2],'#aeaa86');
    palm(detail,x,z,i);
  }
  for (const [depth, y, color] of [[.15,-.069,'#aa9d87'],[31.3,GROUND-.095,'#a69780']] as const) {
    const boundary = new T.Shape();
    for (let i=0;i<=180;i++) {
      const [x,,z] = bowl(LOOP*i/180,depth,0);
      if(i===0) boundary.moveTo(x,-z); else boundary.lineTo(x,-z);
    }
    const floor = new T.Mesh(new T.ShapeGeometry(boundary),new T.MeshStandardMaterial({color,roughness:1}));
    floor.rotation.x=-Math.PI/2;floor.position.y=y;floor.receiveShadow=true;
    group.add(floor);
  }
  group.add(concrete.mesh(),detail.mesh(metal));
  return group;
}
