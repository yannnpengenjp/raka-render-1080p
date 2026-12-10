// "Satu Pertanyaan" — look (palet naskah: masa kecil oranye sore hangat;
// masa penantian biru keabu-abuan; masa dewasa cerah pagi).
// TOD: 'golden' (sore oranye) untuk jalanan masa kecil (0-36 dtk),
// 'indoor' untuk perpustakaan + kelas (36-60 dtk).
// MOOD (night mood 0..1, dari kit grocery): s5a malam 0.9 (baca di bawah
// lampu jalan), s7 penantian 0.45 (biru keabu-abuan, sendu). Sisanya 0.
// INTERIOR: hanya kelas (s9-s12, centre x +14). Perpustakaan (s8) TIDAK
// masuk daftar — pakai grade 'indoor' + lampu gantung hijau visual saja
// (INTERIOR hanya mendukung satu centre).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [[0, 'golden'], [36, 'indoor']];
export const INTERIOR = {
  shots: ['s9', 's10', 's10c', 's11', 's12'] as string[],
  centre: [14, 7] as [number, number],
  pool: [14, 0, 7] as [number, number, number],
  lamp: [14, 2.3, 7] as [number, number, number],
  lampPt: [14, 2.25, 7] as [number, number, number],
  cool: [14, 2.2, 6] as [number, number, number],
  warm: [14, 2.7, 8] as [number, number, number],
};
/** night mood 0..1: s5a malam (baca di bawah lampu jalan) 0.9; s7 penantian 0.45. */
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  return n === 's5a' ? 0.9 : n === 's7' ? 0.45 : 0;
};
