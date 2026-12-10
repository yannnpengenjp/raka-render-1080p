// "Jawaban Yang Sama" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: KELAS offset x 0 (dinding belakang z 5), LORONG/GERBANG offset x -14
// (mading di dinding z 5.25 — mesh saja, tanpa solid), WARUNG/RUANG GURU
// offset x +14 (dinding belakang z 5). Bangku kelas + meja warung + meja guru
// BUKAN solid — tempat duduk / prop (pola pemenang: bangku kayu BUKAN solid).
// Mobil hitam BUKAN solid — aktor berdiri di sampingnya, bukan di dalamnya.
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- KELAS (centre 0) ----
  // dinding belakang (z 5)
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-class-back'],
  // ---- LORONG/GERBANG (centre -14) ----
  // TANPA solid dinding belakang: dinding z 5.25 hanya mesh (kamera s2/s8
  // az -20 ada di sisi +z; dinding jauh z 12.5 DULU menutupi kamera s2 —
  // dipindah ke z 5.25, mading ikut ke z 5.32).
  // ---- WARUNG/RUANG GURU (centre +14) ----
  // dinding belakang (z 5) — aktor s4/s6/s7/s9 berdiri z >= 6.4, di luar kotak.
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'wall-teacher-back'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
