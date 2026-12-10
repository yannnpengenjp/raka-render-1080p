// "Pesan dari Nomor Asing" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: KOS offset x 0 (lantai 7x5.5, dinding belakang z 5, dinding kiri x -3.5,
// meja kos), KANTOR offset x -14 (lantai 7x5.5, dinding belakang z 5, meja Raka,
// pantry counter), KAMPUNG offset x +14 (terbuka, dinding rumah z 5), LORONG
// offset x -28 (dinding belakang z 5). Kasur (bed) BUKAN solid — tempat duduk
// (pola pemenang: bangku kayu BUKAN solid). Tangga teras BUKAN solid — Raka +
// Ayah duduk di anak tangga (p.y 0.55, sit). Aktor TIDAK BOLEH berdiri di dalam
// solid (aturan LOGIC).
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- KOS (centre 0) ----
  // dinding belakang (z 5)
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-kos-back'],
  // dinding kiri (x -3.5)
  [-3.55, -3.45, 0, 3.2, 5, 10.5, 'wall-kos-left'],
  // meja kos
  [1.3, 2.3, 0, 0.75, 7.7, 8.3, 'desk-kos'],
  // ---- KANTOR (centre -14) ----
  // dinding belakang (z 5)
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'wall-office-back'],
  // meja Raka
  [-14.6, -13.4, 0, 0.75, 7.7, 8.3, 'desk-office'],
  // pantry counter
  [-12.8, -11.8, 0, 0.9, 6.9, 7.5, 'counter-pantry'],
  // ---- KAMPUNG (centre +14) ----
  // dinding rumah (z 5)
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'wall-kampung-back'],
  // ---- LORONG (centre -28) ----
  // dinding belakang (z 5)
  [-31.5, -24.5, 0, 3.2, 4.95, 5.05, 'wall-corridor-back'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
