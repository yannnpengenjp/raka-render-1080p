// "Lumi yang Mengetik Pelan" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: RUMAH offset x 0 (dinding belakang z 5), KELAS offset x -14
// (dinding belakang z 5), KABIN TRUK offset x +14 (dinding belakang z 5).
// Kasur/meja/kursi BUKAN solid — prop/mesh saja (pola pemenang: bangku kayu
// BUKAN solid; pelajaran roti: counter sebagai solid menutupi aktor di beat lain).
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- RUMAH (centre 0) ----
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-home-back'],
  // ---- KELAS (centre -14) ----
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'wall-class-back'],
  // ---- KABIN TRUK (centre +14) ----
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'wall-truck-back'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
