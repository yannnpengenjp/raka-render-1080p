// "Kursi Nomor 13" — LOOK (grading, penanda warna, palet).
// Palet naskah: hijau = Bagas + Bu Lastri; kuning = Raka; resleting kuning di jaket
// hijau = perpaduan keduanya. Rumah/pagi buta biru-kelabu sepi; kantin jingga hangat;
// kelas pucat, kotak bekal hijau satu-satunya warna menonjol.
// TOD: 'indoor' (pagi buta s1 + rumah s2) -> 'day' (kelas siang s3) -> 'indoor'
// (lorong s4a) -> 'day' (montase s5a) -> 'indoor' (hujan s5b) -> 'day' (s5c)
// -> 'indoor' (s6a sendu) -> 'golden' (kantin sore s7/s8) -> 'day' (flashback
// pastel s8c) -> 'golden' (pelukan s8d) -> 'day' (pagi cerah s9/s10).
// MOOD (night mood 0..1): s1 0.5 (pagi buta), s2 0.7 (subuh gelap), s5b 0.4
// (hujan kelabu), s6a 0.3 (sendu), s7/s8 0.2 (jingga meredup), sisanya 0.
// INTERIOR: hanya kelas (centre x -14) — rumah/kantin/sungai pakai grade
// TOD + lampu visual saja (INTERIOR hanya mendukung satu centre, pola kerupuk s8).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'], [13.2, 'day'], [21, 'indoor'], [22.6, 'day'], [24.3, 'indoor'],
  [26, 'day'], [27.6, 'indoor'], [30.5, 'golden'], [47.3, 'day'], [50.6, 'golden'], [53, 'day'],
];
export const INTERIOR = {
  shots: ['s1', 's3a', 's3b', 's5a', 's5b', 's5c', 's6a', 's9a', 's9b', 's10'] as string[],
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
  if (n === 's1') return 0.5;
  if (n === 's2a' || n === 's2b') return 0.7;
  if (n === 's4a' || n === 's5a' || n === 's5c') return 0.1;
  if (n === 's5b') return 0.4;
  if (n === 's6a') return 0.3;
  if (n === 's7a' || n === 's7b' || n === 's8a' || n === 's8b' || n === 's8d') return 0.2;
  return 0;
};
