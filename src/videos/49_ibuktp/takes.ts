// EP49 takes: ECU pola 47.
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
  T('s1',0,["raka","ibraka","prop:top"]), T('s2',143,["ibraka","kakdimas","prop:top"]),
  T('s3',329,["raka","ibraka","prop:top"]), T('s4',485,["raka","ibraka","prop:top"]),
  T('s5',686,["raka","ibraka","prop:card"]), T('s6',898,["raka","prop:door"]),
  T('s7',1043,["raka","prop:card"]), T('s8',1208,["raka","prop:door"]),
  T('s9',1361,["raka","istridimas","prop:top"]), T('s10',1513,["raka","ibraka","istridimas","prop:top"]),
];
