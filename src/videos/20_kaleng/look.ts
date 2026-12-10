// "Kaleng Goceng Dimas" — LOOK (grading, penanda warna, palet).
// Palet naskah: kuning Raka dan biru tas Dimas di sekolah yang terang; konter
// pulsa neon ungu-hijau untuk kesan "boros"; rumah ungu pudar dan hangat;
// kilas balik sepia. Lipatan goceng segitiga selalu jadi titik fokus.
// TOD: 'day' (kantin siang s1, rumah pagi s2, konter sore s3, gang sore s4,
// kelas pagi s5, kelas Jumat s7, rumah sore s9) -> 'indoor' (kamar malam s6,
// surat s8a) -> 'golden' (kilas balik sepia s8b, kaleng s10).
// MOOD (night mood 0..1): siang 0; kamar malam s6 + surat s8a 0.5; kilas balik 0.1.
// INTERIOR: hanya sekolah (centre x 0) — rumah + konter pakai grade TOD +
// lampu visual saja (INTERIOR hanya mendukung satu centre).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'day'],        // s1  kantin siang
  [5.40, 'day'],     // s2  rumah pagi
  [13.58, 'day'],    // s3  konter sore
  [16.88, 'day'],    // s4  gang sore
  [22.05, 'day'],    // s5  kelas pagi
  [31.12, 'indoor'], // s6  kamar malam
  [33.69, 'day'],    // s7  kelas Jumat pagi
  [38.46, 'indoor'], // s8a surat di kaleng
  [44.80, 'golden'], // s8b kilas balik sepia
  [55.35, 'day'],    // s9  rumah sore
  [58.50, 'golden'], // s10 kaleng "TABUNGAN BERDUA"
];
export const INTERIOR = {
  shots: ['s1', 's5', 's7', 's8a'] as string[],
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
  if (n === 's6') return 0.5; // kamar malam
  if (n === 's8a') return 0.5; // surat, lampu temaram
  if (n === 's8b' || n === 's10') return 0.1; // sepia / hangat
  return 0; // siang terang
};
