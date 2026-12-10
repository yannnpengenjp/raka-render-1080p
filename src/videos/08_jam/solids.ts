// "Jam Tangan yang Mati" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: SEKOLAH offset x -14 (lantai 10x7, z 5..10.5, dinding belakang z 5, dinding kiri
// x -19, 2 meja SMA), PANTI offset x 0 (lantai 7x5.5, dinding belakang z 5, meja panjang,
// meja belajar — RANJANG SUSUN BUKAN solid: tempat duduk/tidur tidak memblokir LOGIC,
// pola kursi/surat), GERBANG offset x +14 (pagar z 5.5 + 2 pilar, TANPA dinding belakang —
// halaman terbuka, jalan di z 4.5), KANTOR offset x +28 (lantai 7x5.5, dinding belakang z 5,
// meja kantor), WISUDA offset x -28 (lantai 10x7, dinding belakang z 5; deret kursi tamu
// + tangga BUKAN solid). Aktor TIDAK BOLEH berdiri di dalam solid (aturan LOGIC).
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- SEKOLAH (centre -14) ----
  // dinding belakang (z 5)
  [-19, -9, 0, 3.2, 4.95, 5.05, 'wall-school-back'],
  // dinding kiri (x -19)
  [-19.05, -18.95, 0, 3.2, 5, 10.5, 'wall-school-left'],
  // meja SMA (2x) — top y 0.72
  [-16.75, -15.65, 0, 0.72, 8.0, 8.6, 'desk-school-1'],
  [-13.75, -12.65, 0, 0.72, 8.0, 8.6, 'desk-school-2'],
  // ---- PANTI (centre 0) ----
  // dinding belakang (z 5)
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-panti-back'],
  // meja panjang ruang makan
  [-1.2, 1.2, 0, 0.75, 7.9, 8.5, 'table-panti'],
  // meja belajar (s5c, pindah ke x +1.5 agar jauh dari ranjang susun)
  [1.0, 2.0, 0, 0.72, 7.1, 7.7, 'desk-study'],
  // ---- GERBANG (centre +14) ----
  // pagar z 5.5 (kiri + kanan bukaan gerbang x 12.7..15.3)
  [9, 12.3, 0, 1.6, 5.3, 5.5, 'fence-left'],
  [15.7, 19, 0, 1.6, 5.3, 5.5, 'fence-right'],
  // 2 pilar gerbang
  [12.3, 12.7, 0, 2.2, 5.3, 5.7, 'pillar-left'],
  [15.3, 15.7, 0, 2.2, 5.3, 5.7, 'pillar-right'],
  // ---- KANTOR (centre +28) ----
  // dinding belakang (z 5)
  [24.5, 31.5, 0, 3.2, 4.95, 5.05, 'wall-office-back'],
  // meja kantor
  [27.4, 28.6, 0, 0.75, 7.7, 8.3, 'desk-office'],
  // ---- WISUDA (centre -28) ----
  // dinding belakang (z 5)
  [-33, -23, 0, 3.2, 4.95, 5.05, 'wall-hall-back'],
  // deret kursi tamu + tangga BUKAN solid (tempat duduk, pola kursi/surat).
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
