import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
// Langit per adegan digambar di set (subuh/siang/hujan/senja/malam); TOD engine: golden=subuh/senja, day=siang.
export const TOD: [number, Tod][] = [
  [0,'golden'],[10.35,'day'],[20.4,'day'],[31.37,'day'],[40.54,'golden'],
  [51.87,'golden'],[61.76,'day'],[73.53,'day'],[83.9,'golden'],[99.99,'golden'],
];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0,7] as [number,number], pool: [0,0,7] as [number,number,number],
  lamp: [0,2.3,7] as [number,number,number], lampPt: [0,2.25,7] as [number,number,number],
  cool: [0,2.2,6] as [number,number,number], warm: [0,2.7,8] as [number,number,number],
};
// mood = faktor malam engine (rendah saja, langit asli dari backdrop set)
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n==='s1') return 0.3; if (n==='s4') return 0.42; if (n==='s9') return 0.34;
  if (n==='s6') return 0.22; if (n==='s5'||n==='s10') return 0.12;
  return 0.04;
};
