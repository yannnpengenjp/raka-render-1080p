// "PRANK LUPA ULANG TAHUN" — LOOK (TOD/MOOD/INTERIOR wajib).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
export const TOD: [number, Tod][] = [
  [0.0, 'day'], // s1
  [3.9, 'day'], // s2
  [11.29, 'day'], // s3
  [18.24, 'day'], // s4
  [21.16, 'indoor'], // s5
  [27.53, 'day'], // s6
  [35.18, 'day'], // s7
  [39.42, 'golden'], // s8
  [49.42, 'golden'], // s9
  [56.12, 'golden'], // s10
];
export const INTERIOR = {
  shots: ["s1", "s2", "s5", "s10"] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
const MOODS: Record<string, number> = {"s1": 0.1, "s2": 0, "s3": 0, "s4": 0.2, "s5": 0.5, "s6": 0, "s7": 0.1, "s8": 0.1, "s9": 0, "s10": 0};
export const MOOD = (f: number) => MOODS[shotAt(f).name] ?? 0;
