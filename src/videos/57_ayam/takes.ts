import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { GRILL_L, GRILL_R, TABLE } from './stage';
export const PROPS: Props = { grillL:[GRILL_L,[0.42,0.35,0.12]], grillR:[GRILL_R,[0.42,0.35,0.12]], table:[TABLE,[0.7,0.4,0.12]] };
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];
export const TAKES: Take[] = [
 {name:'s1',keys:[K(0.3,['pakrtgaram', 'raka', 'prop:grillL'],'MCU',-4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s2',keys:[K(11.693,['pakrtgaram', 'raka'],'MCU',4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s3',keys:[K(27.82,['pakrtgaram', 'raka', 'man'],'MCU',-4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s4',keys:[K(56.075,['pakrtgaram', 'raka', 'prop:grillL'],'MCU',4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s5',keys:[K(70.054,['pakrtgaram', 'raka', 'prop:grillL'],'MCU',-4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s6',keys:[K(89.129,['raka', 'pakrtgaram', 'prop:grillR'],'MCU',4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s7',keys:[K(103.937,['pakrtgaram', 'raka', 'prop:table'],'MCU',-4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s8',keys:[K(114.864,['tetanggakos', 'man', 'ibutetangga', 'prop:table'],'MCU',4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s9',keys:[K(121.679,['pakguru', 'pakrtgaram', 'raka'],'MCU',-4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s10',keys:[K(159.86,['pakrtgaram', 'raka'],'MCU',4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
];
