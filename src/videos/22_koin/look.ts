// "HARI KE-1.095" — LOOK (grading per adegan dari palet naskah).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0.00, 'indoor'],  // s1
  [5.26, 'day'],  // s2
  [11.48, 'day'],  // s3
  [17.28, 'indoor'],  // s4
  [21.53, 'indoor'],  // s5
  [24.96, 'indoor'],  // s6
  [30.25, 'indoor'],  // s7
  [37.51, 'indoor'],  // s8
  [49.05, 'golden'],  // s9
  [54.25, 'golden'],  // s10
];
export const INTERIOR = {
  shots: ['s1', 's2', 's4', 's5', 's6', 's7', 's8'] as string[],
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
  if (n === 's1') return 0.8;
  if (n === 's2') return 0.1;
  if (n === 's3') return 0.2;
  if (n === 's4') return 0.6;
  if (n === 's5') return 0.8;
  if (n === 's6') return 0.5;
  if (n === 's7') return 0.3;
  if (n === 's8') return 0.2;
  if (n === 's9') return 0.1;
  return 0;
};
