// EP52 takes: ECU pola EP50; s1 opening punch, s10 push-in CTA.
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
  T('s1',0,["raka", "ibraka"], 0.95),
  T('s2',183,["raka", "ibraka", "prop:card"]),
  T('s3',398,["raka", "wanita", "prop:card"]),
  T('s4',616,["raka", "wanita", "prop:card"]),
  T('s5',983,["raka", "ibraka", "prop:card"]),
  T('s6',1331,["raka", "kakdimas", "prop:card"]),
  T('s7',1617,["kakdimas", "ibraka", "prop:card"]),
  T('s8',1746,["raka", "kakdimas", "prop:card"]),
  T('s9',1910,["kakdimas", "raka", "ibraka"]),
  T('s10',2157,["raka", "ibraka", "kakdimas"], 0.9),
];
