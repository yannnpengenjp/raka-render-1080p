// EP49 LOOK: dapur hangat sedih (s1-s4), malam biru (s5,s7-s10), sore teras (s6).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
export const TOD: [number, Tod][] = [
  [0.00,'golden'],[4.75,'golden'],[10.97,'golden'],[16.17,'golden'],[22.87,'indoor'],
  [29.92,'golden'],[34.77,'indoor'],[40.27,'indoor'],[45.36,'indoor'],[50.43,'indoor'],
];
export const INTERIOR = {
  shots: ["s1","s2","s3","s4","s5","s6","s7","s8","s9","s10"] as string[],
  centre: [0,7] as [number,number], pool: [0,0,7] as [number,number,number],
  lamp: [0,2.3,7] as [number,number,number], lampPt: [0,2.25,7] as [number,number,number],
  cool: [0,2.2,6] as [number,number,number], warm: [0,2.7,8] as [number,number,number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n==='s1') return 0.3; if (n==='s2') return 0.15; if (n==='s3') return 0.3;
  if (n==='s4') return 0.35; if (n==='s5') return 0.7; if (n==='s6') return 0.2;
  if (n==='s7') return 0.85; if (n==='s8') return 0.8; if (n==='s9') return 0.85;
  return 0.8;
};
