// "Pemenang yang Kalah" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: RUMAH offset x -14 (lantai 7x5.5, dinding belakang z 5; bangku kayu BUKAN
// solid: tempat duduk, pola kursi/surat), STADION offset x 0 (terbuka, TANPA dinding
// — lintasan + tribun; anak tangga tribun BUKAN solid: tempat duduk), RUANG JURI
// offset x +14 (lantai 7x5.5, dinding belakang z 5, meja juri), BANGKU LUAR offset
// x -28 (terbuka senja; bangku BUKAN solid). Aktor TIDAK BOLEH berdiri di dalam
// solid (aturan LOGIC).
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- RUMAH (centre -14) ----
  // dinding belakang (z 5)
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'wall-home-back'],
  // dinding kiri (x -17.5)
  [-17.55, -17.45, 0, 3.2, 5, 10.5, 'wall-home-left'],
  // ---- RUANG JURI (centre +14) ----
  // dinding belakang (z 5)
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'wall-office-back'],
  // meja juri
  [13.4, 14.6, 0, 0.75, 7.7, 8.3, 'desk-jury'],
  // rak piala di dinding (z 5.2, di atas meja — aktor tidak sampai sini, tapi
  // dicatat agar LOGIC tahu: rak menempel dinding, bukan ruang jalan)
  [12.8, 15.2, 1.2, 2.0, 5.05, 5.25, 'shelf-trophy'],
  // ---- STADION + BANGKU LUAR: terbuka, tanpa solid ----
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
