// "PACAR TANPA KAMERA" — LOOK (TOD/MOOD/INTERIOR wajib).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
export const TOD: [number, Tod][] = [
  [0.0, 'indoor'], // s1
  [6.39, 'indoor'], // s2
  [13.98, 'day'], // s3
  [21.84, 'day'], // s4
  [25.73, 'indoor'], // s5
  [27.94, 'indoor'], // s6
  [34.77, 'day'], // s7
  [37.61, 'golden'], // s8
  [52.88, 'golden'], // s9
  [55.84, 'golden'], // s10
];
export const INTERIOR = {
  shots: ["s1", "s2", "s5", "s6"] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
const MOODS: Record<string, number> = {"s1": 0.6, "s2": 0.5, "s3": 0, "s4": 0, "s5": 0.5, "s6": 0.6, "s7": 0, "s8": 0, "s9": 0, "s10": 0};
export const MOOD = (f: number) => MOODS[shotAt(f).name] ?? 0;
