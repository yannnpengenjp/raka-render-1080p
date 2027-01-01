import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { POT, WADAH } from './stage';
export const PROPS: Props = { pot:[POT,[0.42,0.35,0.12]], wadah:[WADAH,[0.42,0.35,0.12]] };
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];
export const TAKES: Take[] = [
 {name:'s1',keys:[K(0.3,['pakrtgaram', 'raka'],'MCU',-4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s2',keys:[K(13.499,['ibutetangga', 'pakrtgaram', 'raka'],'MCU',4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s3',keys:[K(34.523,['pakrtgaram', 'raka'],'MCU',-4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s4',keys:[K(47.373,['pakrtgaram', 'raka'],'MCU',4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s5',keys:[K(61.534,['pakrtgaram', 'raka'],'MCU',-4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s6',keys:[K(75.849,['pakrtgaram', 'raka'],'MCU',4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s7',keys:[K(92.147,['pakrtgaram', 'raka'],'MCU',-4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
 {name:'s8',keys:[K(115.962,['pakrtgaram', 'raka', 'wadah'],'MS',4,1,37,{track:6,push:1.04,sy:-0.04,sx:0.08})] },
 {name:'s9',keys:[K(132.183,['pakrtgaram', 'raka', 'wadah'],'MS',-4,1,37,{track:6,push:1.04,sy:-0.04,sx:0.08})] },
 {name:'s10',keys:[K(157.752,['pakrtgaram', 'raka'],'MCU',4,1,37,{track:6,push:1.24,sy:-0.04,sx:0})] },
];
