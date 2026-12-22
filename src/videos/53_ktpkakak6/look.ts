import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
export const TOD: [number, Tod][] = [
  [0,'indoor'],[6,'indoor'],[14,'indoor'],[19,'indoor'],[21,'indoor'],[26,'indoor'],
  [33,'indoor'],[40,'day'],[43,'indoor'],[53,'indoor'],[58,'indoor'],[65,'indoor'],
];
export const INTERIOR = {
  shots: ["s1","s2","s3","s4","s5","s6","s7","s8","s9","s10","s11","s12"] as string[],
  centre: [0,7] as [number,number], pool: [0,0,7] as [number,number,number],
  lamp: [0,2.3,7] as [number,number,number], lampPt: [0,2.25,7] as [number,number,number],
  cool: [0,2.2,6] as [number,number,number], warm: [0,2.7,8] as [number,number,number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n==='s1') return 0.9; if (n==='s9'||n==='s10') return 0.85;
  if (n==='s12') return 0.95; if (n==='s8') return 0.6;
  return 0.8;
};
