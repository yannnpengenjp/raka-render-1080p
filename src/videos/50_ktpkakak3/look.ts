// EP50 LOOK: pagi kontrakan hangat (s1,s8 sama), malam biru (s2-s6,s9,s10), kantor siang (s7).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
export const TOD: [number, Tod][] = [
  [0,'golden'],[5,'indoor'],[11,'indoor'],[17,'indoor'],[23,'indoor'],
  [29,'indoor'],[35,'day'],[41,'golden'],[47,'indoor'],[54,'indoor'],
];
export const INTERIOR = {
  shots: ["s1","s2","s3","s4","s5","s6","s7","s8","s9","s10"] as string[],
  centre: [0,7] as [number,number], pool: [0,0,7] as [number,number,number],
  lamp: [0,2.3,7] as [number,number,number], lampPt: [0,2.25,7] as [number,number,number],
  cool: [0,2.2,6] as [number,number,number], warm: [0,2.7,8] as [number,number,number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n==='s1') return 0.15; if (n==='s2') return 0.8; if (n==='s3') return 0.85;
  if (n==='s4') return 0.85; if (n==='s5') return 0.85; if (n==='s6') return 0.8;
  if (n==='s7') return 0.1; if (n==='s8') return 0.15; if (n==='s9') return 0.9;
  return 0.85;
};
