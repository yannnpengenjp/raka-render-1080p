import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
// Langit per adegan digambar di set (subuh/pagi/siang/hujan/senja); TOD engine: golden=subuh/pagi/senja, day=siang.
// Timing ASLI timing10.json (starts VO).
export const TOD: [number, Tod][] = [[0.3,'golden'],[15.686,'day'],[32.686,'day'],[44.659,'day'],[57.513,'day'],[71.541,'day'],[83.477,'day'],[98.166,'day'],[111.423,'day'],[123.873,'golden']];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0,7] as [number,number], pool: [0,0,7] as [number,number,number],
  lamp: [0,2.3,7] as [number,number,number], lampPt: [0,2.25,7] as [number,number,number],
  cool: [0,2.2,6] as [number,number,number], warm: [0,2.7,8] as [number,number,number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n==='s1') return 0.1; if (n==='s4') return 0.34; if (n==='s10') return 0.12; // s4 hujan gelap listrik padam; subuh/senja diterangkan agar polo kuning terbaca
  if (n==='s5'||n==='s9') return 0.06;
  return 0.04;
};
