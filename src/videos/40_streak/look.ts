// "STREAK 365 HARI" — LOOK. Abu sepi kamar + oranye api streak, hijau pesantren, hangat di akhir.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [[0.00, 'indoor'], [7.24, 'day'], [15.81, 'indoor'], [20.34, 'indoor'], [25.06, 'indoor'], [28.42, 'indoor'], [36.46, 'indoor'], [44.25, 'day'], [54.37, 'golden'], [57.75, 'golden']];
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
  if (n === 's3') return 0.45;
  if (n === 's4') return 0.6;
  if (n === 's5') return 0.35;
  if (n === 's6') return 0.25;
  if (n === 's7') return 0.15;
  return 0;
};
