// "Ojol Malaikat" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: GERBANG offset x 0 (TERBUKA — tanpa dinding belakang z 5, kamera s1
// az 180 ada di sisi -z; fasad jauh z 12.5 hanya mesh), RUMAH offset x -14
// (INTERIOR, dinding belakang z 5, meja makan), AULA offset x +14 (TERBUKA +
// grade — tanpa dinding belakang z 5; layar besar hanya mesh di z 5.34).
// Tiang gerbang + motor + bangku BUKAN solid — aktor tidak berdiri di dalam
// kotaknya (pola pemenang: bangku kayu BUKAN solid). Meja makan rumah ADALAH
// solid (aktor s3/s4/s8b berdiri di luar kotaknya).
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- RUMAH (centre -14) ----
  // dinding belakang (z 5)
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'wall-home-back'],
  // meja makan (x -14.1 s.d. -12.9, z 7.7-8.3)
  [-14.1, -12.9, 0, 0.75, 7.7, 8.3, 'table-home'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
