// "Bias yang Membalas" — LOOK. Biru langit Nova, ungu hoodie Dita,
// abu sepi kamar dihangatkan bintang kuning.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'], [5.82, 'day'], [13.27, 'indoor'], [17.46, 'indoor'],
  [21.31, 'indoor'], [23.85, 'indoor'], [33.86, 'indoor'],
  [39.59, 'golden'], [50.56, 'golden'], [51.76, 'golden'],
];
export const INTERIOR = {
  shots: ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10'] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's2') return 0;
  if (n === 's8' || n === 's9' || n === 's10') return 0.1;
  return 0.45; // malam jam sembilan
};
