// "Surat di Rak Tujuh" — takes (20 beat, satu per segmen; hard cut hanya di
// pergantian beat = pergantian adegan/waktu/lokasi, sesuai grammar kit).
// PELAJARAN dari payung/kerupuk:
//  - JANGAN framing grup lebar di frame vertikal: grup max ~1.5 m lebar.
//  - Dialog memakai shot/reverse-shot: tiap beat SATU kunci.
//  - s9a pakai WS (bukan MS): judul "20 TAHUN KEMUDIAN" butuh ruang kepala.
//  - Kamera mengikuti ORANG, bukan prop yang bergerak (buku di tangan).
//  - Track ketat (track: 4, smooth: 2) di kunci orang bergerak (s4a).
import { V3 } from '../../engine/core/clock';
import { K, Take, Kick, Whip, Flash } from '../../engine/camera/takes_api';
import { NOTE3, NOTE4, NOTE5B, NOTE6, NOTE10, LIST8, CARD7 } from './stage';

export const PROPS: Record<string, [V3, number | V3]> = {
  note3: [NOTE3, [0.5, 0.65, 0.3]],
  note4: [NOTE4, [0.5, 0.65, 0.3]],
  note5a: [[-11.2, 0.95, 5.85], [0.4, 0.5, 0.3]],
  note5b: [NOTE5B, [0.5, 0.65, 0.3]],
  note5c: [[-11.2, 0.95, 5.85], [0.4, 0.5, 0.3]],
  note6: [NOTE6, [0.7, 0.5, 0.3]],
  note8b: [[-11.55, 1.0, 6.35], [0.5, 0.65, 0.3]],
  note9b: [[-11.9, 1.0, 6.3], [0.5, 0.65, 0.3]],
  note10: [NOTE10, [0.5, 0.65, 0.3]],
  list8: [LIST8, [0.9, 0.5, 0.3]],
  card7: [CARD7, [0.5, 0.4, 0.3]],
};

export const TAKES: Take[] = [
  {
    name: 's1', why: 'HOOK: CU Raka kecil membuka buku; surat terlipat jatuh ke lantai (lf 45). Judul "DARI SIAPA?" muncul.',
    keys: [
      K(0, 'kidraka', 'CU', 80, 6, 40, { push: 1.06 }),
    ],
  },
  {
    name: 's2a', why: 'RUMAH malam: MS Ayah di pintu pamit kerja (dialog lf 48-122). Raka makan di meja, latar.',
    keys: [
      K(3, 'darso', 'MS', -20, 4, 40),
    ],
  },
  {
    name: 's2b', why: 'MCU Raka menatap kursi kosong di depannya; VO2 mulai (lf 5).',
    keys: [
      K(7.2, 'kidraka', 'MCU', -10, 6, 40),
    ],
  },
  {
    name: 's3a', why: 'PERPUSTAKAAN rak 7: Raka menulis di sobekan kertas (MS Raka saja — Bu Sari di meja barat 3.6 m, grup mustahil; ia tetap di scene sebagai latar).',
    keys: [
      K(9, 'kidraka', 'MS', -20, 4, 40),
    ],
  },
  {
    name: 's3b', why: 'CU surat tulisan anak + "TAK!" stempel (judul lf >= 40).',
    keys: [
      K(12, 'prop:note3', 'CU', -10, 8, 40),
    ],
  },
  {
    name: 's4a', why: 'Raka berjalan ke rak 7, mengambil buku yang sama (buku muncul di tangan lf 45).',
    keys: [
      K(15, 'kidraka', 'MS', 20, 4, 40, { track: 4, smooth: 2 }),
    ],
  },
  {
    name: 's4b', why: 'MS Raka + surat balasan tulisan rapi miring; lampu hijau berkedip; judul misteri lf >= 30.',
    keys: [
      K(18, ['kidraka', 'prop:note4'], 'MS', -20, 4, 40),
    ],
  },
  {
    name: 's5a', why: 'MONTASE 1: Raka + surat balasan bergambar matahari (grup — kamera Raka saja tidak mencakup surat di sampingnya).',
    keys: [
      K(21, ['kidraka', 'prop:note5a'], 'MS', 20, 4, 40),
    ],
  },
  {
    name: 's5b', why: 'MONTASE 2: CU balasan "Besok pasti lebih baik. Aku bangga sama kamu." (Raka menulis sambil menangis).',
    keys: [
      K(23.67, 'prop:note5b', 'CU', -10, 8, 40),
    ],
  },
  {
    name: 's5c', why: 'MONTASE 3: Raka remaja + surat balasan "Kamu anak paling berani yang aku kenal." (grup, seperti s5a).',
    keys: [
      K(26.33, ['teenraka', 'prop:note5c'], 'MS', 20, 4, 40),
    ],
  },
  {
    name: 's6a', why: 'KONFLIK: Raka remaja membuka buku. Kosong. Membuka buku lain. Kosong.',
    keys: [
      K(29, 'teenraka', 'MS', -20, 4, 40),
    ],
  },
  {
    name: 's6b', why: 'MS Raka + surat besar "Kamu ke mana?" (grup — surat di sampingnya); jam dinding di muka rak berputar cepat; lampu hijau padam.',
    keys: [
      K(32, ['teenraka', 'prop:note6'], 'MS', -20, 4, 40),
    ],
  },
  {
    name: 's7a', why: 'RUMAH siang: Ayah terbaring sakit di kasur; Raka membereskan lemari (grup 1 m).',
    keys: [
      K(35, ['darso', 'teenraka'], 'MS', -20, 4, 40),
    ],
  },
  {
    name: 's7b', why: 'CU kartu nama "DARSO – PETUGAS MALAM" + seragam biru jatuh dari lipatan baju (el 35: kartu di atas lipatan, kamera agak dari atas).',
    keys: [
      K(38, 'prop:card7', 'CU', -10, 35, 40),
    ],
  },
  {
    name: 's8a', why: 'TWIST: MS Raka + daftar belanja disandingkan surat-surat (tulisan sama persis); VO4 "Ayah tidak pernah kerja di pabrik."',
    keys: [
      K(41, ['teenraka', 'prop:list8'], 'MS', -20, 4, 40),
    ],
  },
  {
    name: 's8b', why: 'FLASHBACK tengah malam: Ayah + surat yang dibacanya (grup — surat di sampingnya); sapu + senter, berbisik (lf 8-105).',
    keys: [
      K(44, ['darso', 'prop:note8b'], 'MS', -20, 4, 40),
    ],
  },
  {
    name: 's8c', why: 'Raka memeluk ayahnya yang terbaring; Ayah membuka mata, tersenyum lemah (grup 0.7 m).',
    keys: [
      K(47.5, ['teenraka', 'darso'], 'MS', -20, 4, 40),
    ],
  },
  {
    name: 's9a', why: 'RESOLUSI "20 TAHUN KEMUDIAN": WS Raka dewasa (pustakawan) + Dimas menyelipkan kertas (ruang kepala buat judul).',
    keys: [
      K(49, ['raka', 'murid'], 'WS', 25, 4, 40, { push: 1.02, sy: 0.08 }),
    ],
  },
  {
    name: 's9b', why: 'MS Raka dewasa + surat balasan yang ditulisnya (grup — surat di sampingnya); lampu hijau berkedip lagi.',
    keys: [
      K(52.5, ['raka', 'prop:note9b'], 'MS', -20, 4, 40),
    ],
  },
  {
    name: 's10', why: 'Penutup: CU surat balasan Raka (tulisan rapi miring persis tulisan ayahnya) + "TAK!" terakhir (lf >= 30). CTA di layar.',
    keys: [
      K(56, 'prop:note10', 'CU', -10, 8, 40),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
