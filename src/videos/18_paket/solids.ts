// "Paket Tanpa Pengirim" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: RUMAH offset x 0 (lantai 7x5.5, dinding belakang z 5, pintu depan),
// KELAS offset x -14 (bangku kelas — mesh saja, BUKAN solid: aktor berdiri di
// depannya, pola roti: bangku kayu BUKAN solid), LAUNDRY offset x +14
// (mesin cuci di dinding belakang, counter — mesh saja di s6, BUKAN solid:
// checker memakai solids sebagai occluder di SEMUA beat, counter akan menutupi
// Ibu/motor di s8b padahal mesh-nya hanya tampil di s6 — pelajaran roti).
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- RUMAH (centre 0) ----
  // dinding belakang (z 5)
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-house-back'],
  // laci lemari kamar Ibu (x 1.2-2.4, z 7.5-8.1) — Raka berdiri di depannya (z 7.6)
  // DITARIK: Raka s7 berdiri z 7.6 di dalam kotak z 7.5-8.1. Laci hanya mesh.
  // ---- KELAS (centre -14) ----
  // TANPA dinding belakang z 5: kamera s3 az -20 ada di sisi +z, dinding jauh
  // z 12.5 hanya mesh (tanpa solid, tak ada aktor di sana).
  // ---- LAUNDRY (centre +14) ----
  // mesin cuci di dinding belakang (x 12.2-15.8, z 5.05-5.65) — aktor s6/s8b
  // berdiri z >= 6.4, di luar kotak.
  [12.2, 15.8, 0, 1.2, 5.05, 5.65, 'washers'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
