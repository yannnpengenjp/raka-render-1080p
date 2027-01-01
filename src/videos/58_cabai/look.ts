import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
export const TOD: [number, Tod][] = [[0.3, "golden"], [12.68, "golden"], [32.441, "golden"], [45.388000000000005, "golden"], [59.047000000000004, "golden"], [72.955, "golden"], [88.717, "golden"], [112.12100000000001, "golden"], [128.00199999999998, "golden"], [152.90099999999998, "golden"]];
export const INTERIOR = { shots: [] as string[], centre:[0,7] as [number,number], pool:[0,0,7] as [number,number,number], lamp:[0,2.3,7] as [number,number,number], lampPt:[0,2.25,7] as [number,number,number], cool:[0,2.2,6] as [number,number,number], warm:[0,2.7,8] as [number,number,number] };
export const MOOD = (f:number) => 0.1;
