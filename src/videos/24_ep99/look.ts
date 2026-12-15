// "EPISODE 99" — LOOK (grading per adegan dari palet naskah).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0.00, 'indoor'],  // s1
  [4.70, 'day'],  // s2
  [12.69, 'day'],  // s3
  [16.00, 'indoor'],  // s4
  [19.20, 'day'],  // s5
  [23.60, 'day'],  // s6
  [30.73, 'indoor'],  // s7
  [37.77, 'golden'],  // s8
  [46.25, 'golden'],  // s9
  [52.52, 'golden'],  // s10
];
export const INTERIOR = {
  shots: ['s1', 's2', 's3', 's4', 's5', 's7', 's8'] as string[],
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
  if (n === 's1') return 0.5;
  if (n === 's2') return 0.1;
  if (n === 's3') return 0.2;
  if (n === 's4') return 0.4;
  if (n === 's5') return 0.2;
  if (n === 's6') return 0.1;
  if (n === 's7') return 0.3;
  if (n === 's8') return 0.1;
  return 0;
};
