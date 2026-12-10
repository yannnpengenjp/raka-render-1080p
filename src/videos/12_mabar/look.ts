// "Teman Mabar Rank Satu" — LOOK (grading, penanda warna, palet).
// Palet naskah: biru neon dingin untuk game center, kelabu untuk rumah kontrakan,
// jingga hangat untuk ksatria SENJA_09 dan ruang belakang di akhir. Kaos kuning
// Raka dan jubah jingga SENJA_09 sengaja serasi ("satu tim" sejak awal).
// TOD: 'indoor' (game center malam s1/s3/s4a/s4b/s5a/s5b/s6/s7, ruang belakang
// malam s8a/s8b/s9a/s9b) -> 'day' (rumah sore s2a/s2b, ruang tamu cerah s10).
// MOOD (night mood 0..1): game center malam 0.7; rumah sore 0.3; ruang belakang
// malam 0.4 (s9 hangat 0.3); ruang tamu s10 0.1.
// INTERIOR: hanya game center (centre x 0) — rumah + ruang belakang pakai grade
// TOD + lampu visual saja (INTERIOR hanya mendukung satu centre, pola roti).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'],      // s1  game center malam (monitor biru)
  [5.00, 'day'],      // s2a rumah kontrakan sore
  [7.40, 'day'],      // s2b rumah sore, keluar rumah
  [9.93, 'indoor'],   // s3  game center malam (montase + Bayu)
  [13.77, 'indoor'],  // s4a lorong antarbilik malam
  [20.46, 'indoor'],  // s4b kasir game center malam
  [22.37, 'indoor'],  // s5a game center, chat close-up
  [25.00, 'indoor'],  // s5b game center, Raka mengetik
  [30.77, 'indoor'],  // s6  game center, TOLAK (hening)
  [32.77, 'indoor'],  // s7  game center, twist pertama
  [37.94, 'indoor'],  // s8a ruang belakang malam (komputer tua)
  [42.23, 'indoor'],  // s8b ruang belakang malam (Ayah terungkap)
  [47.14, 'indoor'],  // s9a ruang belakang malam (kursi diseret)
  [49.91, 'indoor'],  // s9b ruang belakang malam (mabar sebelahan)
  [56.00, 'day'],     // s10 13 tahun kemudian, ruang tamu cerah
];
export const INTERIOR = {
  shots: ['s1', 's3', 's4a', 's4b', 's5a', 's5b', 's6', 's7'] as string[],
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
  if (n === 's1' || n === 's3' || n === 's4a' || n === 's4b' || n === 's5a' || n === 's5b' || n === 's6' || n === 's7') return 0.7; // game center malam
  if (n === 's2a' || n === 's2b') return 0.3; // rumah sore kelabu
  if (n === 's8a' || n === 's8b' || n === 's9a') return 0.4; // ruang belakang malam
  if (n === 's9b') return 0.3; // mabar sebelahan, hangat
  return 0.1; // s10 ruang tamu cerah
};
