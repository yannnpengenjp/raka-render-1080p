// "Komentar Pertama" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: KAMAR offset x 0 (lantai 7x5.5, dinding belakang z 5, meja kamar),
// KELAS offset x -14 (dinding belakang z 5, meja kelas kosong),
// RUANG offset x +14 (dinding belakang z 5, meja ruang).
// Ranjang + sofa + bangku kelas BUKAN solid — tempat duduk (pola roti).
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- KAMAR (centre 0) ----
  // dinding belakang (z 5)
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-kamar-back'],
  // meja kamar (x 1.0-2.2, z 6.9-7.5)
  [1.0, 2.2, 0, 0.75, 6.9, 7.5, 'desk-kamar'],
  // ---- KELAS (centre -14) ----
  // dinding belakang (z 5)
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'wall-kelas-back'],
  // meja kelas kosong (x -15.6..-14.4, z 7.9-8.5) — nayla duduk z 7.4 (di depan
  // meja); teenraka s3 z 8.8 (di belakang meja); bima x -13.2 (di luar kotak x).
  [-15.6, -14.4, 0, 0.75, 7.9, 8.5, 'meja-kelas'],
  // ---- RUANG (centre +14) ----
  // dinding belakang (z 5)
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'wall-ruang-back'],
  // meja ruang (x 13.6-14.6, z 7.9-8.5) — teenraka s8b z 9.0 (di belakang meja);
  // teenraka s4a jalan x 12.2-13.0 (di luar kotak x); mila x 15.2 (di luar kotak x).
  [13.6, 14.6, 0, 0.5, 7.9, 8.5, 'meja-ruang'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
