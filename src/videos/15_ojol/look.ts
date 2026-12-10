// "Ojol Malaikat" — LOOK (grading, penanda warna, palet).
// Palet naskah: kelabu dan biru hujan untuk adegan malu dan rahasia; oranye
// jaket Ayah sebagai warna hangat yang "hilang" di tengah cerita lalu kembali
// di adegan 10. Kuning: Raka dan stiker bintang di helm, penghubung ayah-anak.
// TOD: 'day' (gerbang hujan s1/s2/s6/s7, aula siang s5/s9, gerbang cerah s10 —
// grade gelap lewat MOOD) -> 'indoor' (rumah malam s3/s4/s8a) ->
// 'golden' (kilas balik pastel s8b).
// MOOD (night mood 0..1): hujan/malam 0.7; aula siang 0; kilas balik + s10 cerah 0.1.
// INTERIOR: hanya rumah (centre x -14) — aula pakai grade TOD + lampu visual
// saja (INTERIOR hanya mendukung satu centre, pola jam s8 / pesan).
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';

export const TOD: [number, Tod][] = [
  [0, 'day'],      // s1  gerbang sore hujan deras
  [7.12, 'day'],   // s2  ujung gang pagi kelabu
  [13.53, 'indoor'], // s3  ruang tamu malam
  [15.82, 'indoor'], // s4  rumah malam hujan
  [19.84, 'day'],  // s5  aula siang
  [30.25, 'day'],  // s6  gerbang sore hujan
  [34.62, 'day'],  // s7a gerbang hujan, klakson
  [36.69, 'day'],  // s7b gerbang hujan, visor terangkat
  [39.38, 'indoor'], // s8a pos ronda malam (ruang rumah)
  [44.20, 'golden'], // s8b kilas balik pastel (warung)
  [48.57, 'day'],  // s9  aula siang, presentasi
  [56.70, 'golden'], // s10 gerbang sore cerah
];
export const INTERIOR = {
  shots: ['s3', 's4', 's8a', 's8b'] as string[],
  centre: [-14, 7] as [number, number],
  pool: [-14, 0, 7] as [number, number, number],
  lamp: [-14, 2.3, 7] as [number, number, number],
  lampPt: [-14, 2.25, 7] as [number, number, number],
  cool: [-14, 2.2, 6] as [number, number, number],
  warm: [-14, 2.7, 8] as [number, number, number],
};
/** night mood 0..1 per shot */
export const MOOD = (f: number) => {
  const n = shotAt(f).name;
  if (n === 's1' || n === 's6' || n === 's7a' || n === 's7b') return 0.7; // hujan sore
  if (n === 's3' || n === 's4' || n === 's8a') return 0.7; // rumah/pos ronda malam
  if (n === 's2') return 0.4; // gang pagi kelabu
  if (n === 's5' || n === 's9') return 0; // aula siang terang
  return 0.1; // kilas balik pastel (s8b), gerbang sore cerah (s10)
};
