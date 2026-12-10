// "Surat di Rak Tujuh" — look (palet naskah: oranye hangat perpustakaan,
// biru-kelabu rumah sepi, pagi cerah masa dewasa).
// TOD: 'golden' (sore oranye s1) -> 'indoor' (s2-s8) -> 'day' (pagi cerah s9-s10).
// MOOD (night mood 0..1): rumah malam s2 0.7, s6a 0.3 / s6b 0.5 (lampu padam,
// sendu), rumah siang s7 0.35, s8a 0.3, flashback tengah malam s8b 0.85,
// s8c 0.3. Sisanya 0.
// INTERIOR: hanya perpustakaan (centre x -14) — rumah pakai grade 'indoor'
// + lampu visual saja (INTERIOR hanya mendukung satu centre, pola kerupuk s8).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [[0, 'golden'], [3, 'indoor'], [49, 'day']];
export const INTERIOR = {
  shots: ['s1', 's3a', 's3b', 's4a', 's4b', 's5a', 's5b', 's5c', 's6a', 's6b', 's8b', 's9a', 's9b', 's10'] as string[],
  centre: [-14, 7] as [number, number],
  pool: [-14, 0, 7] as [number, number, number],
  lamp: [-14, 2.3, 7] as [number, number, number],
  lampPt: [-14, 2.25, 7] as [number, number, number],
  cool: [-14, 2.2, 6] as [number, number, number],
  warm: [-14, 2.7, 8] as [number, number, number],
};
/** night mood 0..1 per shot (lihat SPEC.md) */
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's2a' || n === 's2b') return 0.7;
  if (n === 's6a') return 0.3;
  if (n === 's6b') return 0.5;
  if (n === 's7a' || n === 's7b') return 0.35;
  if (n === 's8a' || n === 's8c') return 0.3;
  if (n === 's8b') return 0.85;
  return 0;
};
