export type Point = [number, number, number];
export type Interval = [from: number, to: number];
export type SectorId = 'pacifico' | 'lateral' | 'vip' | 'andes' | 'norte' | 'sur' | 'visita';

export const FIELD = { width: 68, length: 105 } as const;
export const TRACK = { half: 42.2, radius: 36.55, laneWidth: 1.22, lanes: 8 } as const;
export const CAPACITY = 9746;
export const FRONT_RADIUS = 47.6;
export const STRAIGHT = TRACK.half * 2;
export const TURN = Math.PI * FRONT_RADIUS;
export const WEST = STRAIGHT + TURN;
export const SOUTH = WEST + STRAIGHT;
export const LOOP = SOUTH + TURN;
export const ROW_SPAN = .72;
export const CROSS_ROW = 8;
export const CROSS_WIDTH = 1.66;
export const GROUND = -.9;

export interface Sector {
  id: SectorId;
  code: string;
  name: string;
  side: string;
  detail: string;
  span: Interval;
  blocks: number;
  first: number;
  rows: number;
  price: number;
}

export const SECTORS: Sector[] = [
  { id:'pacifico', code:'PA', name:'Tribuna Pacífico', side:'Poniente', detail:'Localidades frente a las bancas, bajo la cubierta curva de la tribuna principal.', span:[WEST+19,SOUTH], blocks:7, first:0, rows:18, price:12000 },
  { id:'lateral', code:'PL', name:'Pacífico Lateral Norte', side:'Norponiente', detail:'Prolongación de Pacífico junto a la curva de Galería Norte.', span:[WEST,WEST+19], blocks:2, first:0, rows:15, price:9500 },
  { id:'vip', code:'VI', name:'VIP', side:'Pacífico central', detail:'Zona alta de demostración junto al edificio de hospitalidad.', span:[WEST+29,WEST+62], blocks:3, first:18, rows:3, price:18500 },
  { id:'andes', code:'AN', name:'Tribuna Andes', side:'Oriente', detail:'Lateral abierto frente a Pacífico y su cubierta.', span:[0,STRAIGHT], blocks:8, first:0, rows:13, price:7500 },
  { id:'norte', code:'GN', name:'Galería Norte', side:'Norte', detail:'Graderías curvas detrás del arco norte, hacia la avenida 18 de Septiembre.', span:[STRAIGHT,WEST], blocks:10, first:0, rows:11, price:4500 },
  { id:'sur', code:'GS', name:'Galería Sur', side:'Sur', detail:'Cabecera del marcador, con vista a la pista y al resto del óvalo.', span:[SOUTH,SOUTH+101], blocks:7, first:0, rows:11, price:4500 },
  { id:'visita', code:'VS', name:'Visita', side:'Curva sur', detail:'Zona de muestra en la Galería Sur. La habilitación depende de cada partido.', span:[SOUTH+101,LOOP], blocks:3, first:0, rows:11, price:4500 },
];
export const SECTOR_BY_ID = new Map(SECTORS.map(sector => [sector.id, sector]));

export function bowl(station: number, depth: number, height: number): Point {
  const s = (station + LOOP) % LOOP, radius = FRONT_RADIUS + depth;
  if (s < STRAIGHT) return [radius + .85 * Math.sin(Math.PI * s / STRAIGHT), height, TRACK.half - s];
  if (s < WEST) {
    const a = (s - STRAIGHT) / FRONT_RADIUS;
    return [Math.cos(a) * radius, height, -TRACK.half - Math.sin(a) * radius];
  }
  if (s < SOUTH) return [-radius - .85 * Math.sin(Math.PI * (s - WEST) / STRAIGHT), height, -TRACK.half + (s - WEST)];
  const a = Math.PI + (s - SOUTH) / FRONT_RADIUS;
  return [Math.cos(a) * radius, height, TRACK.half - Math.sin(a) * radius];
}

export function rowDepth(level: number) {
  return level * ROW_SPAN + (level >= CROSS_ROW ? CROSS_WIDTH : 0);
}
export function rowHeight(level: number) {
  return .98 + level * .31 + (level >= CROSS_ROW ? .18 : 0);
}

export function rowBlocks(sector: Sector): Interval[] {
  const size = (sector.span[1] - sector.span[0]) / sector.blocks;
  return Array.from({ length: sector.blocks }, (_, i) => [sector.span[0] + i * size + .66, sector.span[0] + (i + 1) * size - .66]);
}

export function zoneAt(station: number) {
  return SECTORS.find(sector => sector.first === 0 && station >= sector.span[0] && station <= sector.span[1]) ?? SECTORS[0];
}

export function outlineSamples(span: Interval, depth: number) {
  const samples = [{ s: span[0], length: 0 }];
  let distance = 0, last = bowl(span[0],depth,0);
  for(let i = 1; i <= 12; i++) {
    const s = span[0] + (span[1] - span[0]) * i / 12;
    const next = bowl(s,depth,0);
    distance += Math.hypot(next[0]-last[0],next[2]-last[2]);
    samples.push({ s, length: distance });
    last = next;
  }
  return { distance, samples };
}
