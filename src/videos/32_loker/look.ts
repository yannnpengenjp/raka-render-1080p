// "Loker HP Nomor Sembilan" — LOOK. Palet: hijau besi loker + putih kapur
// (sekolah), garis hijau muda wangi kayu putih, jingga pasar subuh (Ibu).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'day'],        // s1 lorong pagi
  [6.68, 'day'],     // s2 aturan baru
  [13.91, 'day'],    // s3 misi kantin
  [17.54, 'day'],    // s4 secret admirer
  [21.98, 'day'],    // s5 petunjuk papan
  [27.23, 'indoor'], // s6 subuh lorong loker
  [35.78, 'indoor'], // s7 buku tahunan
  [40.71, 'golden'], // s8 flashback pasar subuh
  [54.72, 'golden'], // s9 lapak subuh
  [57.10, 'golden'], // s10 penutup
];
export const INTERIOR = {
  shots: ['s1', 's2', 's4', 's5', 's6', 's7'] as string[],
  centre: [0, 7] as [number, number],
  pool: [0, 0, 7] as [number, number, number],
  lamp: [0, 2.3, 7] as [number, number, number],
  lampPt: [0, 2.25, 7] as [number, number, number],
  cool: [0, 2.2, 6] as [number, number, number],
  warm: [0, 2.7, 8] as [number, number, number],
};
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's6' || n === 's7') return 0.4; // subuh
  if (n === 's8' || n === 's9' || n === 's10') return 0.1; // pasar hangat
  return 0;
};
