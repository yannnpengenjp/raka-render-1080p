// "Pesan dari Nomor Asing" — LOOK (grading, penanda warna, palet).
// Palet naskah: kamar kos malam biru-kelabu (hanya cahaya HP); flashback rumah
// kampung kuning hangat; kantor siang neon putih dingin; teras kampung malam;
// teras kos senja keemasan + lampu teras kuning. Jas hujan hijau Ayah + nasi
// bungkus kertas cokelat + karet merah = titik warna hangat di malam hari.
// TOD: 'indoor' (kos malam s1/s2b/s2c/s6/s7b/s8a/s8c, koridor s3a) -> 'golden'
// (flashback s2a, teras s9/s10) -> 'day' (halaman malam s3b/s8d, kantor s4/s5,
// kampung malam s7a/s8b — grade gelap lewat MOOD).
// MOOD (night mood 0..1): kos malam 0.7; halaman malam 0.7; kampung malam 0.6;
// kantor 0; flashback/teras/s10 0.1.
// INTERIOR: hanya kos (centre x 0) — kantor + koridor pakai grade TOD + lampu
// visual saja (INTERIOR hanya mendukung satu centre, pola jam s8).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'],      // s1  kos malam (gelap, cahaya HP)
  [3.48, 'golden'],   // s2a flashback rumah kampung (kuning hangat)
  [5.02, 'indoor'],   // s2b/s2c kos malam
  [8.23, 'indoor'],   // s3a koridor kos malam
  [11.50, 'day'],     // s3b halaman kos malam (grade gelap lewat MOOD)
  [16.48, 'day'],     // s4 kantor siang (neon putih)
  [20.26, 'day'],     // s5 pantry kantor siang
  [25.64, 'indoor'],  // s6  kos malam, hujan
  [28.71, 'day'],     // s7a teras kampung malam
  [33.50, 'indoor'],  // s7b kos malam
  [38.32, 'indoor'],  // s8a kos malam
  [40.06, 'day'],     // s8b teras kampung malam
  [45.66, 'indoor'],  // s8c kos malam, jendela
  [47.00, 'day'],     // s8d halaman kos malam, hujan
  [48.67, 'golden'],  // s9a teras kos, hujan mereda, lampu kuning
  [51.76, 'golden'],  // s9b teras kos, lampu kuning
  [54.91, 'golden'],  // s10 HP CU, hangat
];
export const INTERIOR = {
  shots: ['s1', 's2a', 's2b', 's2c', 's6', 's7b', 's8a', 's8c'] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
/** night mood 0..1 per shot (lihat SPEC.md) */
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's1' || n === 's2b' || n === 's2c' || n === 's3a' ||
      n === 's6' || n === 's7b' || n === 's8a' || n === 's8c') return 0.7; // kos malam
  if (n === 's3b' || n === 's8d') return 0.7; // halaman malam
  if (n === 's7a' || n === 's8b') return 0.6; // kampung malam
  if (n === 's4' || n === 's5') return 0; // kantor siang terang
  return 0.1; // flashback (s2a), teras (s9a/s9b), s10
};
