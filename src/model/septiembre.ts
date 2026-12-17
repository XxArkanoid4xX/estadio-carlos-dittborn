import { Group } from 'three';
import { GROUND } from './layout.ts';
import { MeshBatch } from './mesh.ts';

export function septiembreFrontage() {
  const group = new Group(), street = new MeshBatch(), fronts = new MeshBatch();
  const grade = GROUND - .06;
  street.box([0, grade - .22, -113], [143, .38, 24], '#b4a98d');
  street.box([0, grade - .12, -130], [175, .14, 13], '#5d5953');
  street.box([0, grade - .06, -130], [173, .035, .14], '#d5c888');
  for (const side of [-1, 1]) {
    street.box([0, grade - .09, -130 + side * 8.6], [169, .22, 4.25], '#c4b49a');
  }
  for (const x of [-32, 27]) {
    for (let i = -4; i <= 4; i++) {
      street.box([x + i * .49, grade - .039, -130], [.27, .015, 9], '#ded3bd');
    }
    for (const z of [-122.4, -137.7]) {
      fronts.beam([x + 4, grade, z], [x + 4, grade + 3.8, z], .06, '#5f635e');
      fronts.box([x + 4.6, grade + 3.8, z], [1.35, .15, .44], '#a8a499');
    }
  }
  for (const [index, w] of [22, 26, 20, 22, 25, 20].entries()) {
    const x = -69 + index * 25.8;
    const h = [3.8, 4.5, 5.8, 7.4, 4.3, 5][index];
    const z = -149 - index % 2 * 2;
    fronts.box([x, grade + h * .5, z], [w, h, 13.5], ['#c6b9a3', '#b99984', '#dac6a9'][index % 3]);
    fronts.box([x, grade + h, z], [w + .44, .24, 13.9], '#968a77');
    for (const local of [-.27, 0, .27]) {
      fronts.box([x + local * w, grade + 1.67, z + 6.79], [2.46, 1.56, .17], '#625950');
    }
  }
  group.name = 'Entorno de avenida 18 de Septiembre';
  group.add(street.mesh(undefined, false), fronts.mesh());
  return group;
}
