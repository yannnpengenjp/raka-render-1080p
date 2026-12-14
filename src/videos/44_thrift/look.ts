// "JAKET THRIFT BERNAMA" — LOOK. Biru jins kenangan, kuning kancing/kaos Raka, cokelat hangat pasar loak pagi.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0.0, 'day'], [5.17, 'day'], [15.17, 'day'], [19.56, 'day'], [24.4, 'golden'], [30.1, 'golden'], [36.79, 'golden'], [39.72, 'golden'], [52.9, 'golden'], [57.0, 'golden'],
];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's5') return 0.25;
  if (n === 's6') return 0.15;
  return 0;
};
