// "Gift Mawar di Live Kakek" — LOOK. Biru gelap kos + neon live; merah
// muda mawar/kebaya Nenek; kuning bohlam rumah kampung.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'], [6.02, 'indoor'], [12.47, 'indoor'], [15.58, 'indoor'],
  [19.25, 'indoor'], [23.90, 'indoor'], [30.71, 'indoor'],
  [40.16, 'golden'], [51.85, 'golden'], [57.00, 'golden'],
];
export const INTERIOR = {
  shots: ['s1', 's2', 's3', 's4'] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's1' || n === 's2' || n === 's3' || n === 's4') return 0.5;
  if (n === 's5' || n === 's6' || n === 's7') return 0.3;
  return 0.1;
};
