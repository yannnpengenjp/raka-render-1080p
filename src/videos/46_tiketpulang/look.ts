// "TIKET PULANG AKHIR TAHUN" — LOOK. Abu kos + biru kereta malam, kembang api warna-warni dua layar, kuning pagi peron.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0.0, 'indoor'], [8.57, 'indoor'], [16.52, 'indoor'], [20.77, 'indoor'], [26.22, 'indoor'], [29.72, 'indoor'], [31.72, 'indoor'], [35.15, 'golden'], [49.39, 'golden'], [57.21, 'golden'],
];
export const INTERIOR = {
  shots: ["s1", "s2", "s3", "s4", "s5"] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's1' || n === 's7') return 0.4;
  if (n === 's2') return 0.35;
  if (n === 's3') return 0.5;
  if (n === 's4') return 0.25;
  if (n === 's5') return 0.3;
  if (n === 's6') return 0.55;
  if (n === 's8') return 0.1;
  return 0;
};
