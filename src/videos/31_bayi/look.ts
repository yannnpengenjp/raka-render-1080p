// "AKUN BAYI SERIBU PENGIKUT" — LOOK (TOD/MOOD/INTERIOR wajib).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
export const TOD: [number, Tod][] = [
  [0.0, 'day'], // s1
  [5.67, 'day'], // s2
  [11.88, 'day'], // s3
  [20.74, 'indoor'], // s4
  [24.47, 'indoor'], // s5
  [27.34, 'indoor'], // s6
  [35.22, 'golden'], // s7
  [39.33, 'golden'], // s8
  [53.58, 'golden'], // s9
  [56.58, 'golden'], // s10
];
export const INTERIOR = {
  shots: ["s2", "s4", "s5", "s6", "s8", "s9", "s10"] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
const MOODS: Record<string, number> = {"s1": 0, "s2": 0.1, "s3": 0, "s4": 0.4, "s5": 0.6, "s6": 0.4, "s7": 0.2, "s8": 0.1, "s9": 0, "s10": 0};
export const MOOD = (f: number) => MOODS[shotAt(f).name] ?? 0;
