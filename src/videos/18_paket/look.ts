// "Paket Tanpa Pengirim" — LOOK (grading, penanda warna, palet).
// Palet naskah: biru kelabu untuk malam dan kamar, cahaya layar ponsel putih
// dingin, jaket hujan biru + lakban biru sebagai warna "pengirim", stiker
// bintang kuning penghubung Ibu dan kaos kuning Raka. Flashback pastel lembut.
// TOD: 'indoor' (teras/kamar malam s1/s2/s4/s5/s7/s8a/s9) -> 'day' (kelas siang
// s3, laundry malam s6 — grade gelap lewat MOOD) -> 'golden' (flashback pastel
// s8b, teras pagi s10).
// MOOD (night mood 0..1): malam 0.7; kelas siang 0; flashback + pagi s10 0.1.
// INTERIOR: hanya rumah (centre x 0) — kelas + laundry pakai grade TOD +
// lampu visual saja (INTERIOR hanya mendukung satu centre, pola jam s8 / pesan).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'],      // s1  teras malam
  [6.98, 'indoor'],   // s2  kamar Raka malam
  [13.36, 'day'],     // s3  kelas siang
  [21.95, 'indoor'],  // s4  teras Jumat malam
  [25.15, 'indoor'],  // s5  montase teras malam
  [28.17, 'day'],     // s6  laundry malam (grade gelap lewat MOOD)
  [36.31, 'indoor'],  // s7  kamar Ibu, lampu temaram
  [41.49, 'indoor'],  // s8a teras hujan rintik
  [48.51, 'golden'],  // s8b flashback pastel lampu merah
  [53.77, 'indoor'],  // s9  kamar Raka malam
  [57.50, 'golden'],  // s10 teras pagi 15 tahun kemudian
];
export const INTERIOR = {
  shots: ['s1', 's2', 's4', 's5', 's7', 's8a', 's9', 's10'] as string[],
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
  if (n === 's1' || n === 's2' || n === 's4' || n === 's5' || n === 's7' || n === 's8a' || n === 's9') return 0.7; // malam
  if (n === 's6') return 0.7; // laundry malam
  if (n === 's3') return 0; // kelas siang terang
  return 0.1; // flashback pastel (s8b), teras pagi (s10)
};
