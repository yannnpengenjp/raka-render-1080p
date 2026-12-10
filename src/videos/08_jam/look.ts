// "Jam Tangan yang Mati" — LOOK (grading, penanda warna, palet).
// Palet naskah: putih menyilaukan untuk sekolah (dingin, terasing), cokelat
// hangat untuk dapur/ruang makan panti, merah mencolok untuk Nyonya Widya
// (umpan visual), keemasan untuk wisuda. Perak jam = benang merah Raka dan ibunya.
// TOD: 'indoor' (sekolah putih s1/s2) -> 'day' (panti pagi s3) -> 'golden'
// (halaman sore s4a) -> 'day' (montase s5) -> 'indoor' (kantor malam s6) ->
// 'day' (wisuda pagi s7) -> 'golden' (lorong luar s8, halaman s9, CU jam s10).
// MOOD (night mood 0..1): s6 0.6 (kantor malam), s1/s2 0.1 (putih dingin),
// s4a/s8/s9/s10 0.1 (jingga meredup), sisanya 0.
// INTERIOR: hanya sekolah (centre x -14) — panti/kantor/wisuda/gerbang pakai
// grade TOD + lampu visual saja (INTERIOR hanya mendukung satu centre, pola kursi s8).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'], [12.73, 'day'], [16.59, 'golden'], [22.33, 'day'],
  [26.65, 'indoor'], [36.92, 'day'], [44.27, 'golden'],
];
export const INTERIOR = {
  shots: ['s1', 's2a', 's2b'] as string[],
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
  if (n === 's6a' || n === 's6b') return 0.6;
  if (n === 's1' || n === 's2a' || n === 's2b') return 0.1;
  if (n === 's4a' || n === 's5a' || n === 's5b' || n === 's5c') return 0.1;
  if (n === 's8a' || n === 's8a2' || n === 's8b' || n === 's8c' || n === 's9a' || n === 's9b' || n === 's10') return 0.1;
  return 0;
};
