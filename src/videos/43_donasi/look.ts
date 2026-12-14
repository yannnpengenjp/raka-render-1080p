// "DONASI NENEK KUE" — LOOK. Merah-biru notifikasi donasi dingin vs cokelat-hijau pandan dunia Nek Ijah, tetesan gula keemasan.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0.0, 'indoor'], [5.98, 'indoor'], [13.48, 'golden'], [18.18, 'day'], [21.43, 'golden'], [29.3, 'indoor'], [36.04, 'indoor'], [39.6, 'golden'], [47.63, 'day'], [53.69, 'golden'],
];
export const INTERIOR = {
  shots: ["s1", "s2", "s6", "s7", "s9"] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's1') return 0.4;
  if (n === 's2') return 0.3;
  if (n === 's6') return 0.35;
  if (n === 's7') return 0.45;
  return 0;
};
