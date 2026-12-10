// "Jawaban Yang Sama" — LOOK (grading, penanda warna, palet).
// Palet naskah: abu-abu dingin untuk ruang ujian dan ruang guru, mobil hitam
// mengilap sebagai simbol "kaya" yang menipu, jingga senja untuk reveal di
// gerbang. Kuning = Raka, putih penghapus = Bima. Kertas beasiswa merah muda.
// TOD: 'day' (kelas siang s1/s3/s5, lorong s2, warung sore s4, ruang guru s6/s7,
// ruang kepala sekolah s9, kelas s10) -> 'golden' (gerbang senja jingga s8).
// MOOD (night mood 0..1): siang 0; senja s8 0.1; ruang guru sore 0.2.
// INTERIOR: hanya kelas (centre x 0) — lorong/gerbang + warung/ruang guru pakai
// grade TOD + lampu visual saja (INTERIOR hanya mendukung satu centre).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'day'],        // s1  kelas ujian siang
  [5.06, 'day'],     // s2  lorong + mading
  [12.42, 'day'],    // s3  kelas pengumuman nilai
  [23.50, 'day'],    // s4  warung sore
  [27.94, 'day'],    // s5  montase kelas
  [32.66, 'day'],    // s6  ruang guru sore
  [35.39, 'day'],    // s7  ruang guru, kertas diterawang
  [43.63, 'golden'], // s8  gerbang senja jingga
  [54.15, 'day'],    // s9  ruang kepala sekolah pagi
  [57.50, 'day'],    // s10 kelas 16 tahun kemudian
];
export const INTERIOR = {
  shots: ['s1', 's3', 's5', 's10'] as string[],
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
  if (n === 's8') return 0.1; // senja jingga
  if (n === 's6' || n === 's7') return 0.2; // ruang guru sore
  return 0; // siang terang
};
