// "GENERASI ROTI LAPIS" — LOOK. Abu-biru dingin kontrakan vs oranye-cokelat keemasan kue lapis, hangat dapur pagi.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0.0, 'indoor'], [5.99, 'indoor'], [12.88, 'indoor'], [18.09, 'golden'], [21.13, 'indoor'], [29.99, 'day'], [38.51, 'day'], [40.68, 'golden'], [54.42, 'golden'], [58.39, 'golden'],
];
export const INTERIOR = {
  shots: ["s1", "s2", "s3", "s5"] as string[],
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
  if (n === 's3') return 0.45;
  if (n === 's5') return 0.5;
  return 0;
};
