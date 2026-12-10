// "Lumi yang Mengetik Pelan" — LOOK (grading, penanda warna, palet).
// Palet naskah: kamar Raka malam gelap biru (layar HP); ruang tengah hangat;
// kelas sore terang; kabin truk sepia (kilas balik). Cahaya biru layar HP
// adalah penanda visual Lumi di s1/s3/s5/s6.
// TOD: 'indoor' (kamar malam s1/s5, lorong s6, kamar Ayah s7/s8a) -> 'day'
// (ruang tengah s2/s9, kelas s4, montase s3) -> 'golden' (kilas balik s8b, s10).
// MOOD (night mood 0..1): malam 0.5 (s1/s5/s6/s7/s8a); kilas balik 0.1; lain 0.
// INTERIOR: hanya rumah (centre x 0) — kelas + kabin truk pakai grade TOD +
// lampu visual saja (INTERIOR hanya mendukung satu centre).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'],   // s1  kamar Raka malam
  [5.63, 'day'],   // s2  ruang tengah malam (hangat)
  [10.10, 'day'],  // s3  montase chat
  [20.63, 'day'],  // s4  kelas sore
  [29.16, 'indoor'], // s5  kamar Raka malam
  [33.66, 'indoor'], // s6  lorong gelap
  [37.63, 'indoor'], // s7  kamar Ayah
  [42.80, 'indoor'], // s8a kamar Ayah
  [47.96, 'golden'], // s8b kilas balik sepia kabin truk
  [54.03, 'day'],  // s9  ruang tengah
  [57.60, 'golden'], // s10 HP close-up
];
export const INTERIOR = {
  shots: ['s1', 's2', 's3', 's5', 's6', 's7', 's8a', 's9'] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
/** night mood 0..1 per shot */
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's1' || n === 's5' || n === 's6' || n === 's7' || n === 's8a') return 0.5; // malam
  if (n === 's8b' || n === 's10') return 0.1; // sepia / hangat
  return 0; // terang
};
