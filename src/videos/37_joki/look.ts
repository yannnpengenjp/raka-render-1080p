// "JOKI TUGAS NOMOR SATU" — LOOK. Biru layar kos + putih kertas, hijau tinta Bu Kirana, kuning lampu meja di akhir.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [[0.00, 'indoor'], [6.51, 'indoor'], [9.95, 'indoor'], [14.11, 'day'], [17.81, 'day'], [24.96, 'day'], [34.05, 'golden'], [42.13, 'golden'], [54.39, 'golden'], [56.83, 'golden']];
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
  if (n === 's1') return 0.4;
  if (n === 's2') return 0.3;
  if (n === 's3') return 0.5;
  if (n === 's4') return 0.2;
  if (n === 's5') return 0.55;
  if (n === 's6') return 0.25;
  if (n === 's7') return 0.1;
  return 0;
};
