// "Kursi Nomor 13" — TAKES (kamera; 30 fps, satu kunci per beat, hard cut antar beat).
// az 0 = kamera di +z menatap -z; az 80 = sisi (untuk jendela kiri kelas, s5b).
// Beat pendek: s4a 48f (jalan cepat), s5a/s5b/s5c ~51f (montase cepat), s8b 54f,
// s9b 45f — semua di atas 40f, cukup untuk 1 kunci.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { CHAIR13, LUNCH_CHAIR, PAPER, WIN } from './stage';

export const PROPS: Props = {
  lunch: [LUNCH_CHAIR, 0.35],                 // kotak bekal di atas kursi 13
  lunchDesk: [[-16.2, 0.81, 8.3], 0.35],      // kotak bekal di atas meja murid 1 (s5c)
  chair13: [CHAIR13, 0.45],                   // kursi 13 (s6a: kursi kosong harus utuh di frame)
  arm: [[-18.4, 1.0, 9.0], 1.0],              // titik tengah lengan hijau (s5b)
  paper: [PAPER, 0.35],                       // kliping koran (s8a) — CU lebih rapat
  plaque: [[-17.45, 0.62, 8.45], 0.3],        // papan kecil di sandaran kursi 13 (s10)
};

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['kidraka', 'prop:lunch'], 'CU', 20, 6, 40, { push: 1.04 })] },
  { name: 's2a', keys: [K(3, 'ibraka', 'MS', 20, 4, 40)] },
  { name: 's2b', keys: [K(8.3, 'kidraka', 'MCU', -10, 6, 40, { push: 1.03 })] },
  { name: 's3a', keys: [K(13.2, ['dodi', 'wulan', 'kidraka'], 'MS', 20, 4, 40, { track: 6 })] },
  { name: 's3b', keys: [K(18.5, ['kidraka', 'wulan'], 'MS', -20, 6, 40, { push: 1.03 })] },
  { name: 's4a', keys: [K(21, 'kidraka', 'MS', 20, 4, 40, { track: 4, smooth: 2 })] },
  { name: 's5a', keys: [K(22.6, ['kidraka', 'prop:lunch'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's5b', keys: [K(24.3, ['kidraka', 'prop:arm'], 'MS', 80, 6, 40, { track: 6 })] },
  { name: 's5c', keys: [K(26, ['kidraka', 'prop:lunchDesk'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's6a', keys: [K(27.6, ['kidraka', 'prop:chair13'], 'MS', -20, 6, 40, { push: 1.03 })] },
  { name: 's7a', keys: [K(30.5, ['lastri', 'kidraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7b', keys: [K(34.7, 'lastri', 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8a', keys: [K(39.3, 'prop:paper', 'CU', -10, 35, 40, { track: 6 })] },
  { name: 's8b', keys: [K(45.5, ['lastri', 'kidraka'], 'MS', -20, 4, 40)] },
  { name: 's8c', keys: [K(47.3, ['bagas', 'todraka'], 'MS', 20, 4, 40, { track: 6 })] },
  { name: 's8d', keys: [K(50.6, ['kidraka', 'lastri'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9a', keys: [K(53, ['raka', 'wulan'], 'WS', -20, 4, 40, { push: 1.02, sy: 0.08 })] },
  { name: 's9b', keys: [K(56, 'lastrigrey', 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(57.5, ['prop:lunch', 'prop:plaque'], 'MCU', -10, 8, 40, { push: 1.02 })] },
];

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];
