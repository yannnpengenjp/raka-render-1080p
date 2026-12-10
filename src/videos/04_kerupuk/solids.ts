// "Satu Pertanyaan" — solids (jalan town kit + lampu merah + perpustakaan
// offset x -14 + kelas offset x +14 dengan dinding kiri BERJENDELA).
// Box = [x0, x1, y0, y1, z0, z1, label].
// Dinding kelas/perpustakaan di x +/-10.5..17.5: sengaja JAUH dari staging jalan
// (x -7..4), supaya ray kamera jalan tidak pernah melewati dinding (OCCL palsu).
// Dinding kiri kelas (x 10.5) = 4 segmen dengan BUKAAN jendela z 8.8..10,
// y 1.0..2.2 — ray kamera s10c (dari dalam kelas ke Bu Laras beruban di luar)
// lewat bukaan itu. Meja kelas rendah (y 0..0.75): ray ke guru lewat DI ATAS meja.
// Rak perpustakaan (y 0..2.4, z 5.05..5.65): remaja berdiri 0.85 m di depannya.
// Tiang lampu di [-1.6, 0, 8.0]; tiang lampu jalan (town) di x -6.75, z 7.9 —
// anak s5a duduk di (-6.75, 7.0), 0.9 m di depan tiang, kamera az +20.
import { townSolids } from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];

const OWN: Box[] = [
  [-1.75, -1.45, 0, 3.3, 7.85, 8.15, 'traffic light'],
  // --- kelas (x +14) ---
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'class wall'],
  [12.7, 15.3, 1.0, 2.0, 5.05, 5.12, 'blackboard'],
  [11.25, 12.35, 0, 0.75, 8.0, 8.6, 'desk L'],
  [16.25, 17.35, 0, 0.75, 8.0, 8.6, 'desk R'],
  // dinding kiri kelas (x 10.5) dengan jendela z 8.8..10, y 1.0..2.2
  [10.45, 10.55, 0, 3.2, 5.0, 8.8, 'class wall L'],
  [10.45, 10.55, 0, 3.2, 10.0, 10.5, 'class wall L'],
  [10.45, 10.55, 0, 1.0, 8.8, 10.0, 'class wall L sill'],
  [10.45, 10.55, 2.2, 3.2, 8.8, 10.0, 'class wall L header'],
  // --- perpustakaan (x -14) ---
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'library wall'],
  [-17.2, -10.8, 0, 2.4, 5.05, 5.65, 'library shelf'],
];

export const SOLIDS: Box[] = [...townSolids(), ...OWN];
export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...OWN,
];

export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
