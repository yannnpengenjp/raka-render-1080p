import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
export const TOD: [number, Tod][] = [[0.3, "golden"], [13.199, "golden"], [34.223000000000006, "golden"], [47.073, "golden"], [61.234, "golden"], [75.549, "golden"], [91.84700000000001, "golden"], [115.662, "golden"], [131.88299999999998, "golden"], [157.452, "golden"]];
export const INTERIOR = { shots: [] as string[], centre:[0,7] as [number,number], pool:[0,0,7] as [number,number,number], lamp:[0,2.3,7] as [number,number,number], lampPt:[0,2.25,7] as [number,number,number], cool:[0,2.2,6] as [number,number,number], warm:[0,2.7,8] as [number,number,number] };
export const MOOD = (f:number) => 0.1;
