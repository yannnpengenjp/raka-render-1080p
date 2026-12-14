// "Kamus Brainrot Adik" — LOOK. Huruf neon brainrot, hijau dinosaurus
// rahasia kakak-adik, kuning pagi resolusi.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'day'], [8.87, 'day'], [18.37, 'day'], [23.81, 'day'],
  [29.41, 'day'], [37.06, 'indoor'], [42.24, 'indoor'],
  [44.54, 'golden'], [53.23, 'day'], [57.00, 'golden'],
];
export const INTERIOR = {
  shots: ['s1', 's2', 's3', 's4', 's6', 's7', 's8', 's10'] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's6' || n === 's7') return 0.4; // malam kamar Bintang
  if (n === 's8' || n === 's10') return 0.1;
  return 0;
};
