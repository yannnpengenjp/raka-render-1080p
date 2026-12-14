// "REKAP TAHUNAN RAKA" — LOOK. Biru tua tengah malam + cahaya tablet, lavender Ibu, bintang kuning kecil.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0.0, 'indoor'], [6.56, 'day'], [12.8, 'indoor'], [16.79, 'indoor'], [20.23, 'indoor'], [26.11, 'indoor'], [33.7, 'indoor'], [41.91, 'golden'], [53.34, 'golden'], [57.0, 'golden'],
];
export const INTERIOR = {
  shots: ["s1", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10"] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's1' || n === 's5') return 0.45;
  if (n === 's3') return 0.5;
  if (n === 's4') return 0.55;
  if (n === 's6') return 0.35;
  if (n === 's7') return 0.2;
  if (n === 's8') return 0.1;
  return 0;
};
