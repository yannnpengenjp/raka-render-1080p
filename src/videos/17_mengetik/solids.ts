// "Sedang Mengetik..." — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: SEKOLAH offset x 0 (INTERIOR, dinding belakang z 5, meja kantin/perpus),
// MOBIL offset x -14 (TERBUKA + grade — kursi mobil BUKAN solid),
// AULA/HALAMAN offset x +14 (TERBUKA + grade — bangku + cermin BUKAN solid,
// pola pemenang: bangku kayu BUKAN solid).
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- SEKOLAH (centre 0) ----
  // dinding belakang (z 5)
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-school-back'],
  // meja kantin/perpus (x -0.6 s.d. 0.6, z 7.7-8.3)
  [-0.6, 0.6, 0, 0.75, 7.7, 8.3, 'table-school'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
