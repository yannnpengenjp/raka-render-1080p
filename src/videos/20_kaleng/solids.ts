// "Kaleng Goceng Dimas" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: SEKOLAH offset x 0 (dinding belakang z 5), RUMAH offset x -14
// (dinding belakang z 5), KONTER offset x +14 (dinding belakang z 5).
// Bangku kelas + meja + counter konter BUKAN solid — prop/mesh saja
// (pola pemenang: bangku kayu BUKAN solid; pelajaran roti: counter sebagai
// solid menutupi aktor di beat lain).
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- SEKOLAH (centre 0) ----
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-school-back'],
  // ---- RUMAH (centre -14) ----
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'wall-home-back'],
  // ---- KONTER (centre +14) ----
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'wall-counter-back'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
