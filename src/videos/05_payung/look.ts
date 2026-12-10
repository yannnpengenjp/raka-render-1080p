// "Payung Kuning" — look (palet naskah: dunia hujan kelabu-biru; payung
// kuning + kaos Raka satu-satunya warna cerah).
// TOD: 'day' di mana-mana kecuali s8b/s8c (flash fajar) = 'golden'.
// MOOD (night mood 0..1): hujan 0.55, malam s3 0.85, gang s7 0.35,
// s8a/s8d 0.3, s9 hujan ringan 0.4, s10 0.3, pagi s4 0.
// INTERIOR: tidak dipakai (gang rumah Pak Darmo pakai grade 'day' + MOOD,
// pola perpustakaan kerupuk yang tidak masuk INTERIOR).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [[0, 'day'], [44.5, 'golden'], [51, 'day']];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};
/** night mood 0..1 per shot (lihat SPEC.md) */
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's3') return 0.85;
  if (['s1', 's2a', 's2b', 's2c', 's5a', 's5b', 's5c', 's6a', 's6b'].includes(n)) return 0.55;
  if (n === 's7a' || n === 's7b') return 0.35;
  if (n === 's8a' || n === 's8d') return 0.3;
  if (n === 's9a' || n === 's9b') return 0.4;
  if (n === 's10') return 0.3;
  return 0;
};
