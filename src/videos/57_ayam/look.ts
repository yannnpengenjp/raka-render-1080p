import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
export const TOD: [number, Tod][] = [[0.3, "golden"], [11.597, "golden"], [27.645, "golden"], [53.283, "golden"], [67.145, "golden"], [86.125, "golden"], [100.766, "golden"], [111.525, "golden"], [118.166, "golden"], [156.125, "golden"]];
export const INTERIOR = { shots: [] as string[], centre:[0,7] as [number,number], pool:[0,0,7] as [number,number,number], lamp:[0,2.3,7] as [number,number,number], lampPt:[0,2.25,7] as [number,number,number], cool:[0,2.2,6] as [number,number,number], warm:[0,2.7,8] as [number,number,number] };
export const MOOD = (f:number) => 0.1;
