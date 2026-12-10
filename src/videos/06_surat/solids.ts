// "Surat di Rak Tujuh" — solids (perpustakaan offset x -14 + rumah offset x +14).
// Box = [x0, x1, y0, y1, z0, z1, label].
// TIDAK ADA townSolids di sini: video ini TIDAK merender Town (semua interior),
// dan kotak-kotak Town (mailbox [-12.5, 7.55], hydrant [-11.6, 7.6], tiang
// lampu [-15.75, 7.9]) tepat menabrak staging perpustakaan sehingga checker
// melaporkan OCCL palsu. Kerupuk/payung memakainya karena mereka merender Town.
// Dinding perpustakaan/rumah di x +/-10.5..17.5: sengaja JAUH dari staging
// lawan (pola kerupuk), supaya ray kamera tidak pernah melewati dinding (OCCL palsu).
// Rak perpustakaan (y 0..2.4, z 5.05..5.65): orang berdiri >= 0.85 m di depannya.
// Meja stempel / meja rumah rendah (y 0..0.75): ray ke orang lewat DI ATAS meja.
// Kasur (y 0..0.4) + lemari: orang duduk/berdiri DI LUAR kotaknya (cek LOGIC).
// Kursi TIDAK masuk SOLIDS (furnitur yang diduduki tidak dicek LOGIC, pola kerupuk).

type Box = [number, number, number, number, number, number, string];

const OWN: Box[] = [
  // --- perpustakaan (x -14) ---
  [-19, -9, 0, 3.2, 4.95, 5.05, 'library wall'],
  [-17.2, -10.8, 0, 2.4, 5.05, 5.65, 'library shelf'],
  [-16.3, -15.3, 0, 0.75, 7.3, 7.9, 'stamp table'],
  // --- rumah (x +14) ---
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'house wall'],
  [12.9, 13.7, 0, 0.75, 7.3, 7.9, 'house table'],
  [13.4, 14.2, 0, 0.75, 7.2, 7.8, 'house table 2'],
  [16.5, 17.4, 0, 0.4, 6.7, 8.5, 'bed'],
  [16.5, 17.4, 0, 2.0, 5.5, 6.3, 'wardrobe'],
];

export const SOLIDS: Box[] = [...OWN];
// LOGIC_SOLIDS: cek 2D (x/z saja, tanpa tinggi) — dinding masuk (pola kerupuk:
// orang tidak pernah overlap dinding di x/z); meja/kasur/lemari masuk karena
// orang berdiri di luar kotaknya.
export const LOGIC_SOLIDS: Box[] = [...OWN];

export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
