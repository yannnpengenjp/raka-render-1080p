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
  T('s1',0,["raka","kakdimas","prop:card"],0.9),
  T('s2',174,["kakdimas","raka","ibraka"]),
  T('s3',427,["raka","ibraka","prop:card"]),
  T('s4',571,["raka","prop:card"],0.9),
  T('s5',634,["raka","kakdimas"]),
  T('s6',778,["raka","istridimas"]),
  T('s7',985,["raka","istridimas"]),
  T('s8',1204,["ibraka","istridimas","prop:card"]),
  T('s9',1294,["ibraka","kakdimas"]),
  T('s10',1597,["ibraka","kakdimas","raka"]),
  T('s11',1750,["raka","ibraka","prop:card"]),
  T('s12',1950,["raka","ibraka","kakdimas"],0.9),
];
