import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
// Langit per adegan digambar di set (subuh/pagi/siang/hujan/senja); TOD engine: golden=subuh/pagi/senja, day=siang.
export const TOD: [number, Tod][] = [[0.3,'golden'],[10.548,'day'],[19.915,'day'],[32.769,'day'],[44.852,'day'],[55.357,'day'],[65.972,'day'],[77.394,'day'],[88.376,'golden'],[99.432,'golden']];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0,7] as [number,number], pool: [0,0,7] as [number,number,number],
  lamp: [0,2.3,7] as [number,number,number], lampPt: [0,2.25,7] as [number,number,number],
  cool: [0,2.2,6] as [number,number,number], warm: [0,2.7,8] as [number,number,number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n==='s1') return 0.1; if (n==='s4') return 0.3; if (n==='s10') return 0.12; // gate9: mood gelap lama bikin polo kuning s1 jadi olive gelap tak terbaca
  if (n==='s5'||n==='s9') return 0.06;
  return 0.04;
};
