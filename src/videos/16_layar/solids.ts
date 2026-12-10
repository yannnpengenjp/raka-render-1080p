// "Ibu dan Layar yang Tak Pernah Mati" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: RUMAH offset x 0 (INTERIOR, dinding belakang z 5, meja makan),
// KAMAR RAKA offset x -14 (TERBUKA + grade — tanpa dinding belakang z 5;
// kamera default dari sisi -z... kasur BUKAN solid), KAMAR IBU offset x +14
// (TERBUKA + grade — laci + buku BUKAN solid, pola pemenang: bangku bukan solid).
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- RUMAH (centre 0) ----
  // dinding belakang (z 5)
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-home-back'],
  // meja makan (x -0.6 s.d. 0.6, z 7.7-8.3)
  [-0.6, 0.6, 0, 0.75, 7.7, 8.3, 'table-dine'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
