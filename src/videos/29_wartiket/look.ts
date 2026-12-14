// "WAR TIKET JAM SEPULUH" — LOOK (TOD/MOOD/INTERIOR wajib).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
export const TOD: [number, Tod][] = [
  [0.0, 'day'], // s1
  [6.03, 'day'], // s2
  [12.2, 'day'], // s3
  [15.84, 'golden'], // s4
  [19.2, 'day'], // s5
  [22.68, 'day'], // s6
  [29.87, 'indoor'], // s7
  [37.9, 'indoor'], // s8
  [46.87, 'golden'], // s9
  [53.45, 'golden'], // s10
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
const MOODS: Record<string, number> = {"s1": 0.2, "s2": 0, "s3": 0, "s4": 0.1, "s5": 0, "s6": 0, "s7": 0.6, "s8": 0.5, "s9": 0.1, "s10": 0};
export const MOOD = (f: number) => MOODS[shotAt(f).name] ?? 0;
