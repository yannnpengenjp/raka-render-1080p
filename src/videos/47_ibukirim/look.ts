// "IBU KIRIM UANG" — LOOK. Standar baru: satu grade hangat lembut konsisten;
// s1-s6 malam biru gelap tapi wajah+HP terbaca (MOOD tinggi = cahaya biru malam),
// s7-s10 dapur hangat kekuningan lembut (MOOD turun bertahap, tidak mengagetkan mata).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0.00, 'indoor'], [5.33, 'indoor'], [10.63, 'indoor'], [15.93, 'indoor'],
  [20.37, 'indoor'], [25.70, 'indoor'], [30.76, 'golden'], [36.63, 'golden'],
  [44.61, 'golden'], [51.46, 'golden'],
];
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
  if (n === 's1') return 0.8;
  if (n === 's2') return 0.8;
  if (n === 's3') return 0.78;
  if (n === 's4') return 0.8;
  if (n === 's5') return 0.85;
  if (n === 's6') return 0.9;
  if (n === 's7') return 0.25;
  if (n === 's8') return 0.12;
  if (n === 's9') return 0.06;
  return 0.04;
};
