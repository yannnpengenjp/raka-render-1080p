// "Kurang Tiga Ratus Meter" — LOOK. Merah peta/notifikasi (amarah),
// cokelat-hijau daun pisang (Nek Sum), biru pagi lembut penutup.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'], [5.94, 'day'], [12.24, 'indoor'], [17.06, 'day'],
  [22.43, 'golden'], [24.65, 'golden'], [34.47, 'indoor'],
  [41.20, 'golden'], [52.44, 'day'], [57.70, 'day'],
];
export const INTERIOR = {
  shots: ['s1', 's3'] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's1' || n === 's3' || n === 's7') return 0.45;
  if (n === 's5' || n === 's6' || n === 's8') return 0.15;
  return 0;
};
