// "Pencuri Roti" — SOLIDS (dinding/ruang penghalang; satuan meter; koordinat dunia).
// Box = [x0, x1, y0, y1, z0, z1, name] (nama wajib — check_logic membaca b[6]).
// Ruang: TOKO offset x 0 (lantai 7x5.5, dinding belakang z 5, oven, meja nampan,
// counter depan), JALAN offset x -14 (dinding bangunan z 5), JEMBATAN offset
// x +14 (tiang beton — aktor TIDAK BOLEH berdiri di dalam solid).
// Kardus + peti kayu BUKAN solid — tempat duduk / prop (pola pemenang: bangku
// kayu BUKAN solid). Api kaleng BUKAN solid.
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  // ---- TOKO (centre 0) ----
  // dinding belakang (z 5)
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-shop-back'],
  // oven dapur (x 1.2-2.4, z 5.05-5.65)
  [1.2, 2.4, 0, 1.2, 5.05, 5.65, 'oven'],
  // meja nampan roti
  [0.0, 1.2, 0, 0.75, 7.7, 8.3, 'tray-table'],
  // counter toko depan DITARIK dari solids (8 Des, ronde gates 2): checker
  // memakai solids sebagai occluder di SEMUA beat — counter menutupi Tole /
  // Raka / piring di s2/s8b/s9/s10 padahal mesh-nya hanya tampil di s3a.
  // Counter tetap dirender sebagai mesh di s3a (set.tsx); tanpa solid, tak ada
  // aktor yang berdiri di dalam kotak counter di beat mana pun.
  // ---- JALAN (centre -14) ----
  // TANPA dinding belakang z 5: kamera s4 az 180 ada di sisi -z (pola penjaga
  // pesan s3b) — dinding di sana menutupi semua subjek. Fasad jauh z 12.5
  // hanya mesh (tanpa solid, tak ada aktor di sana).
  // ---- JEMBATAN (centre +14) ----
  // tiang beton kiri (x 12.2-13.0, z 5.8-6.6)
  [12.2, 13.0, 0, 3.0, 5.8, 6.6, 'pillar-left'],
  // tiang beton kanan (x 15.2-16.0, z 5.8-6.6)
  [15.2, 16.0, 0, 3.0, 5.8, 6.6, 'pillar-right'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
