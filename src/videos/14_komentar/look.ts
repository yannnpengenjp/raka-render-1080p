// "Komentar Pertama" — LOOK (grading, penanda warna, palet).
// Palet naskah: biru gelap dan dingin untuk malam-malam komentar, abu-abu untuk
// avatar anonim, kuning hangat hanya untuk Raka dan stiker bintang. Lilac
// untuk Nayla. Bintang kuning menghubungkan akun anonim, tablet Mila, dan
// lampu tidur Mila.
// TOD: 'indoor' (kamar malam s1/s2/s6/s7, ruang keluarga malam s4a/s4b,
// kamar Mila malam s8a/s8b, s10 layar) -> 'day' (kelas pagi s3, kantin siang
// s5a/s5b, depan kelas pagi cerah s9a/s9b).
// MOOD (night mood 0..1): kamar malam 0.8 (biru gelap dingin); ruang keluarga
// malam 0.6; kamar Mila 0.6; s10 0.5; kelas/kantin/s9 0.
// INTERIOR: hanya kamar Raka (centre x 0) — ruang keluarga + kelas pakai grade
// TOD + lampu visual saja (INTERIOR hanya mendukung satu centre, pola roti).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'],      // s1  kamar gelap, cahaya ponsel
  [5.92, 'indoor'],   // s2  kamar, montase video
  [9.50, 'day'],      // s3  kelas SMP pagi
  [12.54, 'indoor'],  // s4a ruang keluarga malam
  [15.11, 'indoor'],  // s4b ruang keluarga malam (stiker bintang)
  [19.95, 'day'],     // s5a kantin siang
  [23.41, 'day'],     // s5b kantin siang
  [25.20, 'indoor'],  // s6  kamar malam, hujan di jendela
  [29.34, 'indoor'],  // s7  layar pengaturan akun CU
  [36.37, 'indoor'],  // s8a kamar Mila, lampu bintang
  [42.46, 'indoor'],  // s8b kamar Mila (pelukan)
  [48.29, 'day'],     // s9a depan kelas, pagi cerah
  [51.74, 'day'],     // s9b depan kelas (Nayla tersenyum)
  [56.00, 'indoor'],  // s10 video tari Nayla CU
];
export const INTERIOR = {
  shots: ['s1', 's2', 's6', 's7', 's10'] as string[],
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
  if (n === 's1' || n === 's2' || n === 's6' || n === 's7') return 0.8; // kamar malam biru gelap
  if (n === 's4a' || n === 's4b' || n === 's8a' || n === 's8b') return 0.6; // ruang keluarga / kamar Mila malam
  if (n === 's10') return 0.5; // layar video
  return 0; // kelas, kantin, s9 pagi cerah
};
