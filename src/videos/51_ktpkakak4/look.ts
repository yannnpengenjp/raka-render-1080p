// EP51 LOOK: dapur malam hangat (s1,s3), malam biru (s2,s4,s6,s7,s9,s10), pagi harapan (s5,s8).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
export const TOD: [number, Tod][] = [
  [0,'indoor'],[5,'indoor'],[11,'indoor'],[17,'indoor'],[23,'day'],
  [29,'indoor'],[35,'indoor'],[42,'golden'],[49,'indoor'],[56,'indoor'],
];
export const INTERIOR = {
  shots: ["s1","s2","s3","s4","s5","s6","s7","s8","s9","s10"] as string[],
  centre: [0,7] as [number,number], pool: [0,0,7] as [number,number,number],
  lamp: [0,2.3,7] as [number,number,number], lampPt: [0,2.25,7] as [number,number,number],
  cool: [0,2.2,6] as [number,number,number], warm: [0,2.7,8] as [number,number,number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n==='s1') return 0.85; if (n==='s2') return 0.9; if (n==='s3') return 0.85;
  if (n==='s4') return 0.85; if (n==='s5') return 0.25; if (n==='s6') return 0.8;
  if (n==='s7') return 0.9; if (n==='s8') return 0.2; if (n==='s9') return 0.85;
  return 0.85;
};
