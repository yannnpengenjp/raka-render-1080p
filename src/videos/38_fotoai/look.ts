// "FOTO YANG TAK PERNAH KUAMBIL" — LOOK. Glitch hijau-ungu foto AI, oranye hangat toko Bu Mega, kuning kaos tiga kancing.
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [[0.00, 'day'], [4.24, 'day'], [11.61, 'day'], [19.71, 'indoor'], [23.37, 'day'], [28.20, 'day'], [35.74, 'golden'], [39.53, 'indoor'], [51.50, 'day'], [57.57, 'golden']];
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
  if (n === 's1') return 0.45;
  if (n === 's2') return 0.35;
  if (n === 's3') return 0.4;
  if (n === 's4') return 0.3;
  if (n === 's5') return 0.45;
  if (n === 's6') return 0.5;
  if (n === 's7') return 0.35;
  if (n === 's8') return 0.4;
  return 0;
};
