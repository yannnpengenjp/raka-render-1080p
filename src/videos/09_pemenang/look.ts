// "Pemenang yang Kalah" — LOOK (grading, penanda warna, palet).
// Palet naskah: lintasan merah bata + langit biru terang saat lomba; tribun ramai
// warna tapi pudar saat Raka ditertawakan; flashback 1996 sepia; resolusi senja
// oranye. Kaos kuning + nomor 07 = titik warna paling hangat di layar.
// TOD: 'day' (stadion siang s1/s3/s4/s5) -> 'indoor' (rumah pagi s2, ruang juri
// s7/s8a/s8c) -> 'golden' (sore s6, flashback sepia s8b, senja s9/s10).
// MOOD (night mood 0..1): s8b flashback 0.2 (senja-sepia), s6/s9/s10 0.1, sisanya 0.
// INTERIOR: hanya rumah (centre x -14) — ruang juri pakai grade TOD + lampu visual
// saja (INTERIOR hanya mendukung satu centre, pola jam s8).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'day'], [3.51, 'indoor'], [10.77, 'day'], [23.08, 'golden'],
  [27.85, 'indoor'], [40.0, 'golden'], [45.12, 'indoor'], [48.46, 'golden'],
];
export const INTERIOR = {
  shots: ['s2a', 's2b'] as string[],
  centre: [-14, 7] as [number, number],
  pool: [-14, 0, 7] as [number, number, number],
  lamp: [-14, 2.3, 7] as [number, number, number],
  lampPt: [-14, 2.25, 7] as [number, number, number],
  cool: [-14, 2.2, 6] as [number, number, number],
  warm: [-14, 2.7, 8] as [number, number, number],
};
/** night mood 0..1 per shot (lihat SPEC.md) */
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's8b') return 0.2;
  if (n === 's6' || n === 's9a' || n === 's9b' || n === 's10') return 0.1;
  return 0;
};
