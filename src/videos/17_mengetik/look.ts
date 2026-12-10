// "Sedang Mengetik..." — LOOK (grading, penanda warna, palet).
// Palet naskah: biru muda untuk Nadia (kardigan, jepit bintang, emoji),
// kuning untuk Raka. Masa sekolah dalam biru-abu yang sepi, masa dewasa dalam
// malam hujan biru gelap, reuni dan resolusi dalam kuning hangat.
// TOD: 'indoor' (sekolah/kamar s1-s4/s6/s7/s9/s10) -> 'day' (mobil malam hujan
// s5/s8b — grade gelap lewat MOOD) -> 'golden' (kilas balik pastel s8a).
// MOOD (night mood 0..1): kamar/mobil/halaman malam 0.6-0.7; kelas/kantin/
// perpus siang 0.2; reuni/resolusi hangat 0.1; kilas balik 0.1.
// INTERIOR: hanya sekolah (centre x 0) — mobil (x -14) + aula/halaman (x +14)
// pakai grade TOD + lampu visual saja (INTERIOR hanya mendukung satu centre).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'indoor'],     // s1  kamar Raka remaja malam
  [6.53, 'indoor'],  // s2  kelas SMP siang
  [12.16, 'indoor'], // s3  kantin siang
  [16.82, 'indoor'], // s4  perpustakaan sore
  [21.34, 'day'],    // s5  mobil tua malam hujan
  [29.52, 'indoor'], // s6  aula reuni, lampu kuning
  [39.67, 'indoor'], // s7  close-up Nadia
  [42.44, 'golden'], // s8a kilas balik pastel (cermin + studio)
  [48.21, 'day'],    // s8b mobil malam, Raka teringat
  [53.64, 'indoor'], // s9  halaman sekolah malam
  [57.00, 'indoor'], // s10 close-up layar retak
];
export const INTERIOR = {
  shots: ['s1', 's2', 's3', 's4', 's6', 's7', 's9', 's10'] as string[],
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
  if (n === 's1' || n === 's5' || n === 's8b' || n === 's10') return 0.7; // malam gelap
  if (n === 's9') return 0.6; // halaman malam
  if (n === 's2' || n === 's3' || n === 's4') return 0.2; // sekolah siang
  return 0.1; // reuni hangat (s6/s7), kilas balik pastel (s8a)
};
