// "Pesan dari Nomor Asing" — takes (kamera). Pola pemenang (09_pemenang).
// Aturan: kamera tidak pernah menyorot wajah penjaga malam sebelum s8d — s3b
// az 180 (kamera di belakangnya, ia berjalan menjauh). s8d az 90 (samping, wajah
// Ayah terlihat 3/4 saat menengadah ke jendela).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL — SHOT_REAL (mis.
// 8.23) dan SHOT_START/30 (247/30 = 8.2333) selisih 0,1 frame; clamp kamera
// tk.t1-1/30 mendarat TEPAT di batas frame 247 dalam floating point (247.0000),
// sehingga 3 frame terakhir s2c membingkai staging s3a (CROP + OCCL). Dengan
// at = SHOT_START/30, clamp mendarat 1 frame penuh di bawah batas. Pergeseran
// cut <= 0,013 dtk, tidak terlihat.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PHONE_BLOCKED, PHONE_UNBLOCK } from './stage';

export const PROPS: Props = {
  phoneBlocked: [PHONE_BLOCKED, 0.5], // CU layar HP: "Ayah – DIBLOKIR"
  phoneUnblock: [PHONE_UNBLOCK, 0.85], // CU layar HP: buka blokir + ketik pesan (radius diperbesar agar frame MCU cukup lebar untuk kartu CTA)
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['raka'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's2a', keys: [K(3.466666666666667, ['kidraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2b', keys: [K(5.033333333333333, 'prop:phoneBlocked', 'CU', -10, 35, 40)] },
  { name: 's2c', keys: [K(6.8, ['raka'], 'WS', 25, 6, 40, { track: 6 })] },
  { name: 's3a', keys: [K(8.233333333333333, ['raka'], 'WS', 20, 4, 40, { track: 6, smooth: 0 })] },
  { name: 's3b', keys: [K(11.5, ['penjaga'], 'MS', 180, 6, 40, { track: 6 })] },
  { name: 's4', keys: [K(16.466666666666665, ['raka', 'nadia'], 'MS', -20, 4, 40, { track: 6, smooth: 0 })] },
  { name: 's5', keys: [K(20.266666666666666, ['raka', 'nadia'], 'MS', 20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(25.633333333333333, ['raka'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's7a', keys: [K(28.7, ['pakudin'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7b', keys: [K(33.5, ['raka'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's8a', keys: [K(38.333333333333336, 'raka', 'CU', -10, 6, 40, { push: 1.02 })] },
  { name: 's8b', keys: [K(40.06666666666667, ['pakudin'], 'MS', 20, 4, 40, { track: 6 })] },
  { name: 's8c', keys: [K(45.666666666666664, ['raka'], 'WS', -20, 4, 40, { track: 6 })] },
  { name: 's8d', keys: [K(47.0, ['pakrahmat'], 'MS', 90, 10, 40, { track: 6 })] },
  { name: 's9a', keys: [K(48.666666666666664, ['pakrahmat', 'raka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9b', keys: [K(51.766666666666666, ['pakrahmat', 'raka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(54.9, 'prop:phoneUnblock', 'MCU', -10, 8, 40)] },
];
