// "Payung Kuning" — takes (21 beat, satu per segmen; hard cut hanya di
// pergantian beat = pergantian adegan/waktu/lokasi, sesuai grammar kit).
// PELAJARAN dari kerupuk (348 -> 25 hard fail) + draf 6 adegan:
//  - JANGAN framing grup lebar di frame vertikal: WS anak+halte menaruh kamera
//    di z jauh DI BELAKANG fasad (OCCL). Framing orang saja; halte/rumah cukup
//    kelihatan di latar. Grup max ~1.5 m lebar (2 orang berdekatan).
//  - Dialog di halte (s2) WAJIB shot/reverse-shot: tiap beat SATU kunci.
//    Multi-key take di dekat halte berisiko CAMIN (kamera di dalam kotak
//    atap/tiang) + FGBLOCK (tiang halte di depan subjek).
//  - s9a pakai WS (bukan MS): judul "15 TAHUN KEMUDIAN" butuh ruang kepala
//    (pelajaran kerupuk s9: MS terlalu sempit, judul jatuh di luar frame).
//  - Tidak ada kunci 'prop:' untuk prop yang bergerak (payung/sepeda di tangan).
//  - Sepeda: kamera mengikuti RIDER (kidraka12), bukan prop sepeda —
//    sepeda bergerak bersama rider, PROPS statis tidak bisa mengikutinya.
import { V3 } from '../../engine/core/clock';
import { K, Take, Kick, Whip, Flash } from '../../engine/camera/takes_api';
import { FENCE_UMB, ROPE_Y } from './stage';

export const PROPS: Record<string, [V3, number | V3]> = {
  fence: [FENCE_UMB, [0.5, 0.3, 0.3]],
  bench: [[-4.5, 0.9, 7.5], [1.2, 0.5, 0.5]],
  rope: [[-13.5, ROPE_Y, 5.08], [0.5, 0.25, 0.3]],
  rack: [[-2.9, 1.7, 7.5], [0.9, 0.7, 0.5]],
};

export const TAKES: Take[] = [
  {
    name: 's1', why: 'HOOK: CU Raka mengayuh di hujan deras (wajah + kaos kuning basah), lalu pull-back ke MS + sepeda.',
    keys: [
      K(0, 'kidraka12', 'CU', 80, 6, 40, { push: 1.06 }),
      K(1.5, 'kidraka12', 'MS', 55, 4, 40, { move: 'pullpush', dur: 0.8 }),
    ],
  },
  {
    name: 's2a', why: 'Raka mengerem di halte (FS; Pak Darmo belum menoleh — masih memeluk sapu).',
    keys: [
      K(3, 'kidraka12', 'FS', 25, 6, 42, { push: 1.02, track: 4, smooth: 2 }),
    ],
  },
  {
    name: 's2b', why: 'MCU Pak Darmo menoleh ke arah bel, tersenyum, bicara "Raka, ya?" Raka mendengarkan di latar.',
    keys: [
      K(4.2, 'pakdarmo', 'MCU', -20, 4, 40),
    ],
  },
  {
    name: 's2c', why: 'Raka menyandarkan payung di atas kepala Darmo (grup, lf 0-30), lalu berjalan ke sepeda dan mengayuh pergi (kunci 2: Raka saja, pan 0.8 dtk — grup melebar saat ia pergi, kamera grup mundur sampai ke lajur far car).',
    keys: [
      K(6.8, ['kidraka12', 'pakdarmo'], 'MS', 25, 4, 40, { push: 1.02 }),
      K(7.8, 'kidraka12', 'MS', 25, 4, 40, { move: 'pan', dur: 0.8, track: 4, smooth: 2 }),
    ],
  },
  {
    name: 's3', why: 'MALAM di gapura: Ibu bertanya, lalu melembut mengusap kepala Raka; Raka nyengir (MCU).',
    keys: [
      K(9, ['ibraka', 'kidraka12'], 'MS', -20, 4, 40),
      K(11.5, 'kidraka12', 'MCU', -10, 6, 40, { move: 'arc', dur: 0.8 }),
    ],
  },
  {
    name: 's4a', why: 'PAGI: Raka keluar gapura, berhenti, bingung menoleh kiri-kanan; judul misteri muncul.',
    keys: [
      K(14, 'kidraka12', 'MS', -20, 4, 40, { push: 1.02 }),
    ],
  },
  {
    name: 's4b', why: 'CU payung kuning terlipat rapi di pagar (kering) — "kring" lembut.',
    keys: [
      K(17, 'prop:fence', 'CU', -10, 8, 40),
    ],
  },
  {
    name: 's5a', why: 'MONTASE 1: hujan, Raka meninggalkan payung di halte (sudah di atas kepala Darmo), mengayuh pergi.',
    keys: [
      K(20, 'kidraka12', 'MS', 20, 4, 40, { track: 4, smooth: 2 }),
    ],
  },
  {
    name: 's5b', why: 'MONTASE 2: Raka sedikit lebih tinggi, sepeda dicat ulang (biru), pola sama.',
    keys: [
      K(22, 'teenraka', 'MS', 20, 4, 40, { track: 4, smooth: 2 }),
    ],
  },
  {
    name: 's5c', why: 'MONTASE 3: Raka berseragam SMA, pola sama. Payung makin pudar.',
    keys: [
      K(24, 'raka-sma', 'MS', 20, 10, 40, { track: 4, smooth: 2 }),
    ],
  },
  {
    name: 's6a', why: 'KONFLIK: Raka mengerem di halte (FS), "kring-kring" — lalu sadar halte kosong.',
    keys: [
      K(26, 'kidraka12', 'FS', 20, 4, 40, { push: 1.02, track: 4, smooth: 2 }),
    ],
  },
  {
    name: 's6b', why: 'Bangku KOSONG: hanya sapu lidi basah. Raka berdiri lama di hujan memegang payung.',
    keys: [
      K(28.5, ['kidraka12', 'prop:bench'], 'MS', -25, 4, 40),
    ],
  },
  {
    name: 's7a', why: 'GANG rumah Pak Darmo: Raka mengetuk pintu; Bima membuka (lf 18), mata sembab, bertanya. Dua kunci: Raka dulu, lalu reframing pan ke grup saat Bima muncul (cek framing dilewati selama pan).',
    keys: [
      K(32, 'kidraka12', 'MS', -20, 4, 40),
      K(32.6, ['kidraka12', 'bima'], 'MS', -20, 4, 40, { move: 'pan', dur: 0.6 }),
    ],
  },
  {
    name: 's7b', why: 'Kamera ke tali panjang dengan simpul-simpul di dinding kayu.',
    keys: [
      K(36, 'prop:rope', 'CU', -10, 6, 40),
    ],
  },
  {
    name: 's8a', why: 'TWIST: CU tangan Bima menyentuh simpul-simpul di tali sambil bicara.',
    keys: [
      K(38, 'prop:rope', 'CU', -10, 6, 40),
    ],
  },
  {
    name: 's8b', why: 'FLASH fajar: Pak Darmo berjalan pelan di trotoar dengan tongkat (side profile), berbisik menghitung.',
    keys: [
      K(44.5, 'pakdarmo', 'FS', 10, 4, 40, { push: 1.02 }),
    ],
  },
  {
    name: 's8c', why: 'FLASH lanjutan: Darmo menggantung payung di pagar rumah Raka dengan hati-hati. Grup Darmo + pagar supaya payung yang digantung (x 6.4) masuk frame.',
    keys: [
      K(48.5, ['pakdarmo', 'prop:fence'], 'MS', -20, 4, 40),
    ],
  },
  {
    name: 's8d', why: 'CU Raka terpaku, air mata mengalir, tangan menggenggam payung erat.',
    keys: [
      K(51, 'kidraka12', 'CU', -10, 6, 40),
    ],
  },
  {
    name: 's9a', why: 'RESOLUSI: 15 TAHUN KEMUDIAN — Raka dewasa memasang rak payung di halte (WS, ruang kepala buat judul).',
    keys: [
      K(53, 'raka', 'WS', 25, 4, 40, { push: 1.02, sy: 0.08 }),
    ],
  },
  {
    name: 's9b', why: 'Anak SD berlari (kunci 1: murid saja, kamera dekat — jauh dari far car), mengambil satu payung dari rak, menoleh ke Raka dan tersenyum; Raka mengangguk (kunci 2: grup, pan 0.8 dtk).',
    keys: [
      K(55.5, 'murid', 'MS', -20, 4, 40, { track: 4, smooth: 2 }),
      K(57, ['raka', 'murid'], 'MS', -20, 4, 40, { move: 'pan', dur: 0.8 }),
    ],
  },
  {
    name: 's10', why: 'Penutup: CU payung kuning tua di rak paling atas, pudar tapi terlipat rapi. CTA di layar.',
    keys: [
      K(58, 'prop:rack', 'CU', -10, 6, 40),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
