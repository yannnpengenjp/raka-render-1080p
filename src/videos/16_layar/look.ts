// "Ibu dan Layar yang Tak Pernah Mati" — LOOK (grading, penanda warna, palet).
// Palet naskah: biru dingin untuk cahaya layar dan malam, ungu RGB untuk kamar
// Raka (dunia online), kuning hangat untuk ruang makan. Bintang kuning = Ibu;
// kaos kuning = Raka, keduanya sewarna sejak awal tanpa penonton sadar.
// TOD: 'indoor' (rumah malam s1/s2/s4/s5/s6/s7/s8a/s9/s10) -> 'day' (kamar Raka
// ungu s3 — grade gelap lewat MOOD) -> 'golden' (kilas balik pastel s8b).
// MOOD (night mood 0..1): lorong/dapur/kamar Ibu malam 0.6-0.7; ruang makan
// kuning redup 0.3; kamar Raka ungu 0.5; siang s4 0.2; kilas balik 0.1.
// INTERIOR: hanya rumah (centre x 0) — kamar Raka (x -14) + kamar Ibu (x +14)
// pakai grade TOD + lampu visual saja (INTERIOR hanya mendukung satu centre).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'],     // s1  lorong tengah malam
  [6.63, 'indoor'],  // s2  ruang makan malam, lampu kuning redup
  [15.55, 'day'],    // s3  kamar Raka, lampu RGB ungu
  [22.91, 'indoor'], // s4  ruang tamu siang
  [30.86, 'indoor'], // s5  dapur malam
  [34.46, 'indoor'], // s6  kamar Ibu malam, insert layar
  [40.00, 'indoor'], // s7  kamar Ibu, daftar aplikasi
  [42.65, 'indoor'], // s8a kamar Ibu, laci buku tulis
  [45.82, 'golden'], // s8b kilas balik pastel
  [48.98, 'indoor'], // s9  ruang makan malam berikutnya
  [57.00, 'indoor'], // s10 Raka dewasa, chat Ibu
];
export const INTERIOR = {
  shots: ['s1', 's2', 's4', 's5', 's6', 's7', 's8a', 's9', 's10'] as string[],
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
  if (n === 's1' || n === 's5') return 0.7; // lorong/dapur malam
  if (n === 's6' || n === 's7' || n === 's8a') return 0.6; // kamar Ibu malam
  if (n === 's3') return 0.5; // kamar Raka ungu
  if (n === 's2' || n === 's9' || n === 's10') return 0.3; // ruang makan kuning redup
  if (n === 's4') return 0.2; // ruang tamu siang
  return 0.1; // kilas balik pastel (s8b)
};
