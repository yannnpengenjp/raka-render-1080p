// "Teman Mabar Rank Satu" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: GAME offset x 0 (lantai 7x5.5, dinding belakang z 5, 2 meja bilik,
// counter kasir), RUMAH offset x -14 (dinding belakang z 5, meja), BELAKANG
// offset x +14 (dinding belakang z 5, meja komputer tua).
// Kursi/stool BUKAN solid — tempat duduk (pola roti: bangku kayu BUKAN solid).
// Pel bersandar BUKAN solid.
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- GAME (centre 0) ----
  // dinding belakang (z 5)
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-game-back'],
  // meja bilik 9 (x -1.1..0.1, z 6.9-7.5)
  [-1.1, 0.1, 0, 0.75, 6.9, 7.5, 'desk-bilik9'],
  // meja bilik Bayu (x -3.0..-1.8, z 6.9-7.5)
  [-3.0, -1.8, 0, 0.75, 6.9, 7.5, 'desk-bayu'],
  // counter kasir (x 1.3-2.5, z 7.3-7.9) — aktor TIDAK PERNAH berdiri di dalamnya:
  // mbakkasir z 7.0 (di belakang counter), teenraka s4b z 8.6 (di depan counter).
  [1.3, 2.5, 0, 0.9, 7.3, 7.9, 'counter-kasir'],
  // ---- RUMAH (centre -14) ----
  // dinding belakang (z 5)
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'wall-home-back'],
  // meja rumah (x -13.4..-12.2, z 7.9-8.5)
  [-13.4, -12.2, 0, 0.75, 7.9, 8.5, 'meja-rumah'],
  // ---- BELAKANG (centre +14) ----
  // dinding belakang (z 5)
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'wall-back-back'],
  // meja komputer tua (x 13.9-15.1, z 6.9-7.5)
  [13.9, 15.1, 0, 0.75, 6.9, 7.5, 'desk-komputer'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
