// "Kursi Nomor 13" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Ruang: KELAS offset x -14 (lantai 10x7, z 5..10.5, dinding belakang z 5, dinding kiri
// x -19 berjendela bukaan z 8.8..10, y 1.0..2.2), RUMAH offset x +14 (pola rumah surat),
// KANTIN offset x 0 (lantai 7x5.5, dinding belakang z 5), TEPI SUNGAI offset x -28
// (lapangan terbuka, tanpa dinding). Aktor TIDAK BOLEH berdiri di dalam solid (aturan LOGIC).
export const SOLIDS: [number, number, number, number, number, number][] = [
  // ---- KELAS (centre -14) ----
  // dinding belakang (z 5)
  [-19, -9, 0, 3.2, 4.95, 5.05],
  // dinding kiri (x -19): segmen z 5..8.8, z 10..10.5, bawah jendela, atas jendela
  [-19.05, -18.95, 0, 3.2, 5, 8.8],
  [-19.05, -18.95, 0, 3.2, 10, 10.5],
  [-19.05, -18.95, 0, 1.0, 8.8, 10],
  [-19.05, -18.95, 2.2, 3.2, 8.8, 10],
  // meja murid (2x) — top y 0.72, kaki ramping
  [-16.75, -15.65, 0, 0.72, 8.0, 8.6],
  [-11.75, -10.65, 0, 0.72, 8.0, 8.6],
  // ---- RUMAH (centre +14) ----
  // dinding belakang (z 5)
  [10.5, 17.5, 0, 3.2, 4.95, 5.05],
  // meja makan
  [12.9, 13.7, 0, 0.75, 7.3, 7.9],
  // ---- KANTIN (centre 0) ----
  // dinding belakang (z 5)
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05],
  // kompor + panci di kiri (stove)
  [-1.8, -0.8, 0, 0.9, 5.6, 6.4],
  // rak bekal di dinding kanan (dangkal, menempel dinding)
  [1.2, 2.4, 0, 2.0, 5.05, 5.35],
  // bangku panjang (Lastri duduk, s7) — BUKAN solid: kursi/bangku tempat duduk
  // tidak memblokir LOGIC (pola kerupuk/surat: kursi tidak masuk SOLIDS).
  // ---- TEPI SUNGAI (centre -28): tanpa dinding; rumput terbuka ----
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
