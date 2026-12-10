// "Pencuri Roti" — LOOK (grading, penanda warna, palet).
// Palet naskah: malam biru-kelabu dingin (jalan + kolong jembatan); dapur toko
// oranye hangat; celah cahaya kuning pintu + kaos kuning Raka = warna "kebaikan";
// kilas balik sepia lembut (TOD golden, MOOD rendah).
// TOD: 'indoor' (dapur malam s1/s2/s3b/s10) -> 'day' (toko pagi s3a, jalan malam
// s4, jembatan malam s5/s6a/s7/s8a, toko pagi s9 — grade gelap lewat MOOD)
// -> 'golden' (kilas balik sepia s6b/s8b, s9 pagi cerah ikut golden).
// MOOD (night mood 0..1): dapur/jalan/jembatan malam 0.7; toko pagi 0;
// kilas balik + s9 pagi 0.1.
// INTERIOR: hanya toko (centre x 0) — jalan + jembatan pakai grade TOD + lampu
// visual saja (INTERIOR hanya mendukung satu centre, pola jam s8 / pesan).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'],      // s1  dapur malam (lampu oven oranye)
  [4.94, 'indoor'],   // s2  dapur malam
  [10.05, 'day'],     // s3a toko depan pagi
  [12.40, 'indoor'],  // s3b montase dapur malam
  [15.82, 'day'],     // s4  jalan kampung malam (grade gelap lewat MOOD)
  [20.95, 'day'],     // s5  kolong jembatan malam
  [26.08, 'day'],     // s6a kolong jembatan, api oranye
  [28.40, 'golden'],  // s6b kilas balik sepia
  [32.40, 'day'],     // s7  kolong jembatan malam
  [38.20, 'day'],     // s8a buku catatan (kolong jembatan)
  [42.48, 'golden'],  // s8b kilas balik sepia
  [49.13, 'golden'],  // s9  toko pagi cerah
  [56.00, 'indoor'],  // s10 dapur malam, pintu terbuka
];
export const INTERIOR = {
  shots: ['s1', 's2', 's3a', 's3b', 's6b', 's8b', 's9', 's10'] as string[],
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
  if (n === 's1' || n === 's2' || n === 's3b' || n === 's10') return 0.7; // dapur malam
  if (n === 's4' || n === 's5' || n === 's6a' || n === 's7' || n === 's8a') return 0.7; // jalan/jembatan malam
  if (n === 's3a') return 0; // toko pagi terang
  return 0.1; // kilas balik sepia (s6b/s8b), toko pagi cerah (s9)
};
