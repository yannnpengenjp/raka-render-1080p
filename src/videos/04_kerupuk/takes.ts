// "Satu Pertanyaan" — takes (16 beat, satu per segmen; hard cut hanya di
// pergantian beat = pergantian adegan/waktu/lokasi, sesuai grammar kit).
// PELAJARAN dari draf 6 adegan (348 -> 25 hard fail) + Bagian 2 (FGBLOCK):
//  - JANGAN framing grup lebar di frame vertikal: WS anak+mobil menaruh kamera
//    di z 33, DI BELAKANG fasad jauh (OCCL x290). Framing orang saja; mobil
//    cukup kelihatan di latar. Grup max ~1.5 m lebar (2 orang berdekatan).
//  - TIDAK ADA murid duduk latar di kelas (proyeksi degenerat -> OCCL/FGBLOCK).
//  - Bu Laras SELALU inCar (di jendela mobil) — framing MCU-nya dari sisi jalan.
//  - Dialog anak <-> Bu Laras (s2/s6) WAJIB shot/reverse-shot: tiap beat SATU
//    kunci, hard cut antar beat. Multi-key take di dekat mobil GAGAL total:
//    kamera MS anak (d ~2 m, y ~0.5) di dalam kotak mobil (CAMIN), busur/dolly
//    antar kunci menyapu badan mobil (CAMIN), dan Bu Laras 0.4 m di depan
//    bidang kamera anak menutupi subjek 100% (FGBLOCK). Bu Laras hanya ada di
//    stage saat beat MCU-nya (s2b/s6b/s6c); di beat anak dia tidak dirender.
//  - Tidak ada kunci 'prop:' untuk prop yang bergerak (tas/koran/buku di tangan).
import { V3 } from '../../engine/core/clock';
import { K, Take, Kick, Whip, Flash } from '../../engine/camera/takes_api';
import { LIGHT, BOARD } from './stage';

export const PROPS: Record<string, [V3, number | V3]> = {
  light: [LIGHT, [0.35, 0.8, 0.35]],
  board: [BOARD, [1.2, 0.6, 0.05]],
};

export const TAKES: Take[] = [
  {
    name: 's1', why: 'HOOK: MCU anak + tas (menatap kamera — pengecualian Edrian), lalu pull-back ke MS anak + lampu merah.',
    keys: [
      K(0, 'kidraka', 'MCU', -15, 6, 40, { push: 1.06 }),
      K(1.5, ['kidraka', 'prop:light'], 'MS', -25, 4, 40, { move: 'pullpush', dur: 0.8 }),
    ],
  },
  {
    name: 's2a', why: 'Anak lari mendekat ke mobil biru (FS; Bu Laras belum dirender — jendela masih naik).',
    keys: [
      K(3, 'kidraka', 'FS', -25, 6, 42, { push: 1.02 }),
    ],
  },
  {
    name: 's2b', why: 'Jendela turun: MCU Bu Laras bertanya "Hari ini kamu belajar apa?" Anak mendengarkan di latar.',
    keys: [
      K(5.5, 'bularas', 'MCU', -20, 4, 40),
    ],
  },
  {
    name: 's2c', why: 'Reaksi: FS anak kaget, mata membesar, mulut sedikit terbuka.',
    keys: [
      K(7, 'kidraka', 'FS', -15, 4, 40),
    ],
  },
  {
    name: 's3', why: 'CU lampu berubah hijau, potong ke Raka menunduk diam; mobil pergi di latar.',
    keys: [
      K(8, 'prop:light', 'CU', -20, 10, 40),
      K(9.5, 'kidraka', 'MS', -15, 4, 40, { move: 'arc', dur: 0.8 }),
    ],
  },
  {
    name: 's4', why: 'Top shot anak duduk membaca koran, lalu CU membaca; kata melayang dari koran.',
    keys: [
      K(12, 'kidraka', 'MS', -20, 55, 40, { push: 1.02 }),
      K(15, 'kidraka', 'CU', -10, 8, 40, { move: 'arc', dur: 0.8 }),
    ],
  },
  {
    name: 's5a', why: 'MONTASE 1: malam, anak membaca di bawah lampu jalan.',
    keys: [
      K(18, 'kidraka', 'MS', 20, 4, 40),
    ],
  },
  {
    name: 's5b', why: 'MONTASE 2: anak menghafal di lampu merah, mulut komat-kamit.',
    keys: [
      K(20, 'kidraka', 'MS', -20, 4, 40),
    ],
  },
  {
    name: 's5c', why: 'MONTASE 3: anak menulis di kardus bekas dengan pensil pendek.',
    keys: [
      K(22, 'kidraka', 'MS', -15, 10, 40),
    ],
  },
  {
    name: 's6a', why: 'Mobil biru lagi; anak mendengarkan pertanyaan Bu Laras (FS; Bu Laras belum dirender).',
    keys: [
      K(24, 'kidraka', 'FS', -20, 4, 40, { push: 1.02 }),
    ],
  },
  {
    name: 's6b', why: 'Raka menjawab percaya diri; MCU Bu Laras mendengarkan lalu tertawa (present).',
    keys: [
      K(26, 'bularas', 'MCU', -20, 4, 40),
    ],
  },
  {
    name: 's6c', why: 'Bu Laras menyerahkan uang + mengambil kerupuk; MS dua pengamen cilik yang senang dapat kerupuk.',
    keys: [
      K(27.5, ['kid', 'paperboy'], 'MS', -25, 4, 40),
    ],
  },
  {
    name: 's7', why: 'KONFLIK: Raka menunggu, menoleh kiri-kanan; daun gugur; hujan; bahu turun. (Dipendekkan 29-36 -> 32-36 karena s6 diperpanjang biar muat dialog; 3 kunci dirapatkan.)',
    keys: [
      K(32, 'kidraka', 'MS', -20, 4, 40, { push: 1.02 }),
      K(34, 'kidraka', 'MS', -15, 4, 40, { move: 'arc', dur: 0.8 }),
      K(35.5, 'kidraka', 'MS', -20, 6, 40, { move: 'arc', dur: 0.8 }),
    ],
  },
  {
    name: 's8', why: 'PERPUSTAKAAN: remaja di pintu (FS, dolly in), ambil buku dari rak, duduk baca; di key terakhir dia sudah dewasa.',
    keys: [
      K(36, 'teenraka', 'FS', -15, 4, 40, { push: 1.1 }),
      K(38, 'teenraka', 'MS', -20, 4, 40, { move: 'arc', dur: 0.8 }),
      K(40.5, 'raka', 'CU', -10, 6, 40, { move: 'arc', dur: 0.8 }),
    ],
  },
  {
    name: 's9', why: 'KELAS pagi: guru di depan kelas (WS — memberi ruang kepala untuk judul 20 TAHUN KEMUDIAN di atas kepalanya; MS terlalu sempit, judul jatuh di luar frame atas), Nara jalan ke depan, CU kacamata Nara.',
    keys: [
      K(42, 'raka', 'WS', 25, 4, 40, { push: 1.02 }),
      K(44.5, ['raka', 'nara'], 'MS', -20, 4, 40, { move: 'arc', dur: 0.8 }),
      K(46.5, 'nara', 'CU', -10, 6, 40, { move: 'arc', dur: 0.8 }),
    ],
  },
  {
    name: 's10', why: 'TWIST: CU Nara bertanya, CU Raka terpaku.',
    keys: [
      K(48, 'nara', 'CU', -10, 6, 40),
      K(49.5, 'raka', 'CU', 10, 6, 40, { move: 'arc', dur: 0.8 }),
    ],
  },
  {
    name: 's10b', why: 'FLASH 1 detik: Bu Laras tersenyum dari jendela mobil biru.',
    keys: [
      K(51, 'bularas', 'MCU', -20, 4, 40),
    ],
  },
  {
    name: 's10c', why: 'Raka menoleh ke jendela kelas; Bu Laras beruban melambai di luar, mobil biru terparkir. Move dolly: busur menukik ke y 0.85 dan menembus ambang jendela kelas (CAMIN sill).',
    keys: [
      K(52, 'raka', 'MS', 25, 4, 40),
      K(53, 'bularasgrey', 'MS', 90, 4, 40, { move: 'dolly', dur: 0.8 }),
    ],
  },
  {
    name: 's11', why: 'Raka duduk di kursi sejajar Nara, tersenyum sambil mengusap air mata; lalu MCU Raka.',
    keys: [
      K(54, ['raka', 'nara'], 'MS', -15, 4, 40, { push: 1.02 }),
      K(56, 'raka', 'MCU', -10, 4, 40, { move: 'arc', dur: 0.8 }),
    ],
  },
  {
    name: 's12', why: 'Penutup: guru + Nara diam, fade ke hitam, CTA di layar.',
    keys: [
      K(58, ['raka', 'nara'], 'MS', -15, 4, 40),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
