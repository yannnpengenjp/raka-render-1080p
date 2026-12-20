// EP50 takes: ECU pola EP49; s1=s8 subjek+prop sama persis (sudut sama), s10 push-in CTA.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_CARD, PROP_TOP, PROP_DOOR } from './stage';
export const PROPS: Props = {
  card: [PROP_CARD, [0.48,0.54,0.05]],
  top: [PROP_TOP, [0.47,0.5,0.05]],
  door: [PROP_DOOR, [0.42,0.66,0.05]],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];
const T = (name: string, frame: number, subs: string[], push = 1.0) =>
  ({ name, keys: [K(frame/30, subs, 'ECU', -6, 3, 36, { track: 6, push, sy: -0.16 })] } as Take);
export const TAKES: Take[] = [
  T('s1',0,["raka","istridimas","ibukos","prop:door"]), T('s2',150,["raka","prop:top"]),
  T('s3',330,["raka","istridimas","prop:top"]), T('s4',510,["raka","ibraka","prop:card"]),
  T('s5',690,["raka","prop:card"]), T('s6',870,["raka","istridimas","prop:card"]),
  T('s7',1050,["raka","bosraka","prop:top"]), T('s8',1230,["raka","istridimas","ibukos","prop:door"]),
  T('s9',1410,["raka","ibraka","prop:card"]), T('s10',1620,["raka","prop:top"], 1.10)  // push-in ke wajah Raka (subjek raka saja, pola s2/s6 EP49),
];
