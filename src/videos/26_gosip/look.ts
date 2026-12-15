// "AKUN GOSIP SEKOLAH" — LOOK (grading per adegan dari palet naskah).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0.00, 'day'],  // s1
  [4.95, 'day'],  // s2
  [9.95, 'day'],  // s3
  [16.37, 'day'],  // s4
  [22.83, 'indoor'],  // s5
  [25.87, 'day'],  // s6
  [33.07, 'indoor'],  // s7
  [37.61, 'golden'],  // s8
  [48.04, 'day'],  // s9
  [55.42, 'golden'],  // s10
];
export const INTERIOR = {
  shots: ['s5', 's6', 's7', 's8', 's10'] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
/** night mood 0..1 per shot */
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's1') return 0.3;
  if (n === 's2') return 0.2;
  if (n === 's3') return 0.1;
  if (n === 's4') return 0.3;
  if (n === 's5') return 0.4;
  if (n === 's6') return 0.2;
  if (n === 's7') return 0.3;
  if (n === 's8') return 0.1;
  return 0;
};
