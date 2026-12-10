// "Payung Kuning" — solids (jalan town kit + halte + rumah Raka + gang).
// Box = [x0, x1, y0, y1, z0, z1, label].
// Bangku halte TIDAK masuk SOLIDS (Darmo duduk di atasnya — pola kursi
// kerupuk s11: furnitur yang diduduki tidak dicek LOGIC). Rak payung juga
// tidak (prop kecil, framing dicek visual di stills). Sepeda/payung/sapu/
// tongkat/tali bukan solid (prop, bukan bangunan).
// Pagar rumah: 2 segmen + 2 tiang gapura (celah x 6.55-7.45 buat jalan Raka).
import { townSolids } from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];

const OWN: Box[] = [
  // --- halte (x -4.5, z 7.3): 2 tiang DEPAN + atap seng kantilever ---
  // HANYA tiang depan (z 6.9): tiang belakang (z 7.7) DIHAPUS — sinar
  // kamera ke wajah orang di halte (z 7.0-7.5) selalu melewati tiang
  // belakang dan menggores pipi (OCCL) saat orang berjalan melewatinya.
  // Atap kantilever ditopang tiang depan + penopang diagonal (set.tsx).
  [-5.66, -5.54, 0, 2.1, 6.84, 6.96, 'halte post'],
  [-3.46, -3.34, 0, 2.1, 6.84, 6.96, 'halte post'],
  [-5.8, -3.2, 2.1, 2.35, 6.8, 7.8, 'halte roof'],
  // --- rumah Raka: fasad + pagar (x 5.5-8.5, z 4.2 / 5.2) ---
  [5.5, 8.5, 0, 3.0, 4.15, 4.3, 'house wall'],
  [5.5, 6.55, 0, 1.0, 5.15, 5.25, 'house fence'],
  [8.5 - 1.05, 8.5, 0, 1.0, 5.15, 5.25, 'house fence'],
  [6.55, 6.65, 0, 1.15, 5.15, 5.25, 'gate post'],
  [7.35, 7.45, 0, 1.15, 5.15, 5.25, 'gate post'],
  // --- gang rumah Pak Darmo (offset x -14): dinding kayu ---
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'alley wall'],
];

export const SOLIDS: Box[] = [...townSolids(), ...OWN];
// LOGIC_SOLIDS: cek 2D (x/z saja, tanpa tinggi) — atap halte dan dinding
// gang TIDAK masuk: orang berdiri DI BAWAH atap / DI DEPAN dinding, dan
// cek 2D tidak bisa melihat tinggi. Atap/dinding tetap di SOLIDS (cek
// 3D OCCL/CAMIN yang benar-benar memakai tinggi).
export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...OWN.filter((b) => b[6] !== 'halte roof' && b[6] !== 'alley wall'),
];

export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
