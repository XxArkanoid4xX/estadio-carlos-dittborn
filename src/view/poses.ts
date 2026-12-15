import type { Seat } from '../data/seats.ts';
import { bowl, rowDepth, rowHeight, SECTOR_BY_ID, type Point, type SectorId } from '../model/layout.ts';

export type ViewMode='overview'|'aerial'|'exterior'|'interior'|'sector'|'location'|'seat';
export interface Pose {position:Point;target:Point}

export function fromSeat(seat:Seat):Pose {
  const [x,y,z]=seat.position;
  return {position:[x+Math.sin(seat.yaw)*.14,y+1.16,z+Math.cos(seat.yaw)*.14],target:[0,.65,0]};
}

export function sectorCenter(id:SectorId):Point {
  const sector=SECTOR_BY_ID.get(id)!;
  const row=sector.first+Math.floor(sector.rows*.56);
  return bowl((sector.span[0]+sector.span[1])/2,rowDepth(row),rowHeight(row));
}

export function viewPose(mode:ViewMode,aspect:number,sector:SectorId|null,seat:Seat|null):Pose {
  if(mode==='seat'&&seat)return fromSeat(seat);
  const narrow=aspect<1.04 ? 1.10/Math.max(.56,aspect) : 1;
  if(mode==='aerial')return {position:[0,323*Math.max(1,.77/Math.max(.56,aspect)),.5],target:[0,2.6,0]};
  if(mode==='exterior')return {position:[-158*narrow,41*narrow,-69*narrow],target:[-60,3.5,-4]};
  if(mode==='interior')return {position:[37.8,2.12,-35],target:[-11,1.55,4]};
  if(mode==='location'&&seat){
    const [x,y,z]=seat.position;
    return {position:[x+Math.sin(seat.yaw)*10*narrow,y+9.4*narrow,z+Math.cos(seat.yaw)*10*narrow],target:[x,y+.49,z]};
  }
  if(mode==='sector'&&sector){
    const [x,y,z]=sectorCenter(sector),r=Math.hypot(x,z);
    const distance=(sector==='vip'?55:74)*narrow;
    return {position:[x-x/r*distance,y+(sector==='vip'?11:32)*narrow,z-z/r*distance],target:[x,y,z]};
  }
  return {position:[147*narrow,129*narrow,-167*narrow],target:[0,1.8,-8]};
}
