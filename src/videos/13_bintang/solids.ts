// "Penonton Jam Dua Pagi" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: KAMAR offset x 0 (lantai 7x5.5, dinding belakang z 5, meja kamar),
// DAPUR offset x -14 (dinding belakang z 5, meja dapur, wastafel),
// KELAS offset x +14 (dinding belakang z 5).
// Ranjang + kursi rotan + bangku kelas BUKAN solid — tempat duduk (pola roti).
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- KAMAR (centre 0) ----
  // dinding belakang (z 5)
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-kamar-back'],
  // meja kamar (x 1.0-2.2, z 6.9-7.5)
  [1.0, 2.2, 0, 0.75, 6.9, 7.5, 'desk-kamar'],
  // ---- DAPUR (centre -14) ----
  // dinding belakang (z 5)
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'wall-dapur-back'],
  // meja dapur (x -13.8..-12.6, z 7.9-8.5) — aktor TIDAK PERNAH berdiri di dalamnya:
  // nekijah s2b z 8.8, s9a/s9b z 9.0; teenraka x -14.5 (di luar kotak x).
  [-13.8, -12.6, 0, 0.75, 7.9, 8.5, 'meja-dapur'],
  // wastafel (x -15.6..-14.6, z 6.9-7.5) — nekijah s6a/s6b z 7.8 (di depan wastafel).
  [-15.6, -14.6, 0, 0.9, 6.9, 7.5, 'sink'],
  // ---- KELAS (centre +14) ----
  // dinding belakang (z 5)
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'wall-kelas-back'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
