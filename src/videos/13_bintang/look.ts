// "Penonton Jam Dua Pagi" — LOOK (grading, penanda warna, palet).
// Palet naskah: biru layar ponsel yang dingin untuk kamar Raka di malam hari,
// krem dan cokelat hangat untuk dapur dan Nek Ijah, ungu-merah muda neon untuk
// dunia FYP Dimas. Kaos kuning Raka dan kerudung krem Nek Ijah baru tampil satu
// frame penuh di adegan 9.
// TOD: 'indoor' (kamar malam s1/s5/s7/s8a/s8b, dapur malam s6a/s6b) ->
// 'day' (dapur sore s2a/s2b, kelas siang s3a/s3b, ruang tengah pagi s4,
// ruang tengah siang s9a/s9b, profil s10).
// MOOD (night mood 0..1): kamar malam 0.7; dapur sore 0.2; kelas 0;
// ruang tengah pagi 0.1; dapur malam 0.6; s9 siang cerah 0.1; s10 0.1.
// INTERIOR: hanya kamar Raka (centre x 0) — dapur + kelas pakai grade TOD +
// lampu visual saja (INTERIOR hanya mendukung satu centre, pola roti).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'],      // s1  kamar gelap, cahaya ponsel
  [5.62, 'day'],      // s2a dapur sore (joget + lampu cincin)
  [7.30, 'day'],      // s2b dapur sore (Nek mundur)
  [12.66, 'day'],     // s3a kelas siang (Dimas)
  [16.98, 'day'],     // s3b kelas siang (Wulan menguap)
  [20.13, 'day'],     // s4  ruang tengah pagi (Nek tertidur)
  [24.05, 'indoor'],  // s5  kamar malam (montase views)
  [29.53, 'indoor'],  // s6a dapur malam (konflik)
  [32.90, 'indoor'],  // s6b dapur malam (Nek minta maaf)
  [35.86, 'indoor'],  // s7  kamar tengah malam (putar ulang)
  [41.77, 'indoor'],  // s8a kamar Nek Ijah jam 02.00
  [44.52, 'indoor'],  // s8b layar retak bintang CU
  [50.72, 'day'],     // s9a ruang tengah siang cerah
  [53.17, 'day'],     // s9b ruang tengah siang (joget bareng)
  [56.00, 'day'],     // s10 10 tahun kemudian, profil lama
];
export const INTERIOR = {
  shots: ['s1', 's5', 's7', 's8a', 's8b', 's10'] as string[],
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
  if (n === 's1' || n === 's5' || n === 's7' || n === 's8a' || n === 's8b') return 0.7; // kamar malam
  if (n === 's6a' || n === 's6b') return 0.6; // dapur malam
  if (n === 's2a' || n === 's2b') return 0.2; // dapur sore
  if (n === 's4') return 0.1; // ruang tengah pagi
  return 0.1; // kelas siang, s9 siang cerah, s10
};
