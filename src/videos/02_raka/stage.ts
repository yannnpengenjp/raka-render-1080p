// RAKA character test staging: Raka alone on the sidewalk. Gaze is a fixed world
// point to his right (NOT 'cam') so his face stays in a 3/4 turn, per the series rule:
// Raka NEVER looks at the camera.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const GAZE: V3 = [2.5, 0.75, 7.4];   // off-lens gaze target, head height, to Raka's right
export function stage(f: number): Stage {
  const s = shotAt(f), P: PersonP[] = [];
  switch (s.name) {
    case 'front': P.push({who: 'raka', p: [0, 0, 7.4], act: 'idle', expr: 'neutral', gaze: GAZE}); break;
    case 'side': P.push({who: 'raka', p: [0, 0, 7.4], act: 'idle', expr: 'surprised', gaze: GAZE}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
