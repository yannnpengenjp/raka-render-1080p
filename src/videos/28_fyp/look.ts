// "LIMA TANDA DI FYP" — LOOK (TOD/MOOD/INTERIOR wajib).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
export const TOD: [number, Tod][] = [
  [0.0, 'indoor'], // s1
  [5.53, 'indoor'], // s2
  [13.13, 'indoor'], // s3
  [17.51, 'day'], // s4
  [22.17, 'day'], // s5
  [31.01, 'day'], // s6
  [36.74, 'day'], // s7
  [42.8, 'golden'], // s8
  [51.81, 'day'], // s9
  [57.52, 'indoor'], // s10
];
export const INTERIOR = {
  shots: ["s1", "s2", "s3", "s10"] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
const MOODS: Record<string, number> = {"s1": 0.7, "s2": 0.7, "s3": 0.6, "s4": 0, "s5": 0, "s6": 0.2, "s7": 0.1, "s8": 0.1, "s9": 0, "s10": 0.4};
export const MOOD = (f: number) => MOODS[shotAt(f).name] ?? 0;
