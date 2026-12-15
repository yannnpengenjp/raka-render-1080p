// "UJI NYALI RUMAH KOSONG" — LOOK. Hitam pekat + senter untuk horor, hijau lumut kebaya Mbok, matahari pagi kuning di akhir.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [[0.00, 'indoor'], [5.11, 'golden'], [15.17, 'indoor'], [20.00, 'indoor'], [23.23, 'indoor'], [25.23, 'indoor'], [34.36, 'indoor'], [39.66, 'indoor'], [50.07, 'day'], [53.73, 'golden']];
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
  if (n === 's1') return 0.65;
  if (n === 's2') return 0.25;
  if (n === 's3') return 0.65;
  if (n === 's4') return 0.55;
  if (n === 's5') return 0.6;
  if (n === 's6') return 0.45;
  if (n === 's7') return 0.35;
  if (n === 's8') return 0.2;
  return 0;
};
