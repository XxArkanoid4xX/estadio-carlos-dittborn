import assert from 'node:assert/strict';
import test from 'node:test';
import { findSeat,INVENTORY,SEATS_BY_ID } from '../src/data/seats.ts';
import { bowl,CAPACITY,FIELD,FRONT_RADIUS,LOOP,ROW_SPAN,rowBlocks,rowDepth,rowHeight,SECTORS,TRACK } from '../src/model/layout.ts';
import { laneLoop,OUTER_TRACK } from '../src/model/track.ts';
import { INITIAL,select } from '../src/ui/selection.ts';
import { fromSeat,viewPose } from '../src/view/poses.ts';

test('el terreno y la pista de ocho carriles caben dentro de un anillo continuo',()=>{
  assert.deepEqual(FIELD,{width:68,length:105});
  assert.equal(TRACK.lanes,8);
  assert.ok(OUTER_TRACK<FRONT_RADIUS);
  const loop=laneLoop(OUTER_TRACK,0);
  const segment=loop.map(([x,,z],i)=>Math.hypot(x-loop[(i+1)%loop.length][0],z-loop[(i+1)%loop.length][2]));
  assert.equal(segment.filter(d=>Math.abs(d-2*TRACK.half)<1e-5).length,2);
  assert.deepEqual(bowl(0,0,0),bowl(LOOP,0,0));
  assert.ok(Math.hypot(FIELD.width/2, FIELD.length/2-TRACK.half)<TRACK.radius);
});

test('las 9746 localidades tienen código único, espaciado y posición sobre su grada',()=>{
  assert.equal(SEATS_BY_ID.size,CAPACITY);
  assert.equal(SECTORS.length,7);
  const occupied=new Set<string>();
  for(const sector of SECTORS) {
    const seats=INVENTORY.get(sector.id)!;
    const blocks=rowBlocks(sector);
    assert.ok(seats.some(s=>s.status==='occupied')&&seats.some(s=>s.status==='unavailable')&&seats.some(s=>s.status==='available'));
    for(const [i,seat] of seats.entries()) {
      const level=seat.row-1+sector.first;
      const [from,to]=blocks[seat.block];
      assert.ok(seat.station>from&&seat.station<to);
      assert.deepEqual(seat.position,bowl(seat.station,rowDepth(level)+ROW_SPAN*.63,rowHeight(level)));
      const coordinates=seat.position.map(value=>value.toFixed(7)).join(',');
      assert.ok(!occupied.has(coordinates));
      occupied.add(coordinates);
      const previous=seats[i-1];
      if(previous?.row===seat.row&&previous.block===seat.block)
        assert.ok(Math.hypot(seat.position[0]-previous.position[0],seat.position[2]-previous.position[2])>.503);
    }
  }
});

test('la búsqueda normaliza el código y las cámaras dependen de la butaca',()=>{
  const a=findSeat(' pa 4 10 ')!,b=findSeat('AN-04-010')!;
  assert.equal(a.id,'PA-04-010');
  assert.equal(b.sector,'andes');
  assert.equal(findSeat('PA-77-999'),undefined);
  assert.equal(findSeat('PA-04'),undefined);
  assert.ok(Math.abs(fromSeat(a).position[1]-a.position[1]-1.16)<1e-10);
  assert.notDeepEqual(fromSeat(a).position,fromSeat(b).position);
  assert.notDeepEqual(viewPose('exterior',1.5,null,null),viewPose('interior',1.5,null,null));
});

test('la navegación conserva la selección y exige un resumen antes de confirmar',()=>{
  const available=INVENTORY.get('pacifico')!.find(seat=>seat.status==='available')!;
  const found=select(INITIAL,{type:'seat',seat:available});
  const looking=select(found,{type:'view',view:'seat'});
  const back=select(looking,{type:'view',view:'location'});
  assert.equal(back.seat,available);
  assert.equal(select(back,{type:'light',light:'night'}).seat,available);
  assert.equal(select(back,{type:'confirm'}).checkout,'none');
  const summary=select(back,{type:'summary'});
  assert.equal(summary.checkout,'summary');
  assert.equal(select(summary,{type:'confirm'}).checkout,'confirmed');
  assert.equal(select(summary,{type:'dismiss'}).seat,available);
});

test('el simulador distingue ocupadas de no disponibles y bloquea ambos casos',()=>{
  for(const status of ['occupied','unavailable']) {
    const seat=INVENTORY.get('sur')!.find(seat=>seat.status===status)!;
    const state=select(INITIAL,{type:'seat',seat});
    assert.equal(select(state,{type:'summary'}).checkout,'none');
    assert.equal(select(state,{type:'confirm'}).checkout,'none');
  }
});
