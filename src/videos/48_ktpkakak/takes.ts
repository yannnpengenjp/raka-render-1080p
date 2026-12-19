// EP48 takes: ECU pola 47, kotak prop kecil, az -6 frontal.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_CARD, PROP_TOP, PROP_DOOR } from './stage';
export const PROPS: Props = {
  card: [PROP_CARD, [0.44,0.46,0.05]],
  top: [PROP_TOP, [0.44,0.42,0.05]],
  door: [PROP_DOOR, [0.42,0.66,0.05]],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];
const T = (name: string, frame: number, subs: string[]) =>
  ({ name, keys: [K(frame/30, subs, 'ECU', -6, 3, 36, { track: 6, push: 1.0, sy: -0.08 })] } as Take);
export const TAKES: Take[] = [
  T('s1',0,["raka","prop:card"]), T('s2',136,["raka","prop:card"]),
  T('s3',311,["raka","prop:card"]), T('s4',526,["raka","ibraka","prop:top"]),
  T('s5',656,["raka","prop:card"]), T('s6',840,["raka","prop:door"]),
  T('s7',962,["raka","kakdimas","prop:top"]), T('s8',1179,["raka","ibraka","prop:top"]),
  T('s9',1365,["raka","ibraka","prop:top"]), T('s10',1579,["raka","prop:card"]),
];
