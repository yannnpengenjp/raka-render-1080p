// "SILENT WALK JAM LIMA" — LOOK (grading per adegan dari palet naskah).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0.00, 'day'],  // s1
  [5.23, 'indoor'],  // s2
  [13.19, 'day'],  // s3
  [18.23, 'day'],  // s4
  [21.51, 'day'],  // s5
  [23.25, 'day'],  // s6
  [27.80, 'golden'],  // s7
  [38.00, 'golden'],  // s8
  [48.23, 'golden'],  // s9
  [51.58, 'golden'],  // s10
];
export const INTERIOR = {
  shots: ['s2', 's4'] as string[],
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
  if (n === 's1') return 0.6;
  if (n === 's2') return 0.4;
  if (n === 's3') return 0.5;
  if (n === 's4') return 0.2;
  if (n === 's5') return 0.5;
  if (n === 's6') return 0.3;
  if (n === 's7') return 0.1;
  if (n === 's8') return 0.1;
  return 0;
};
