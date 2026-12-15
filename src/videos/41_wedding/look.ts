// "STOP THE WEDDING" — LOOK. Putih-emas pelaminan, merah peringatan pengintaian, cokelat batik Ayah.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [[0.00, 'day'], [5.91, 'indoor'], [11.71, 'day'], [16.49, 'indoor'], [19.60, 'day'], [24.70, 'golden'], [30.22, 'day'], [34.96, 'golden'], [45.93, 'golden'], [51.07, 'golden']];
export const INTERIOR = {
  shots: ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10"] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's1') return 0.5;
  if (n === 's2') return 0.4;
  if (n === 's3') return 0.45;
  if (n === 's4') return 0.3;
  if (n === 's5') return 0.5;
  if (n === 's6') return 0.15;
  if (n === 's7') return 0.35;
  if (n === 's8') return 0.1;
  return 0;
};
