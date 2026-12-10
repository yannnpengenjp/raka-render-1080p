// "Jam Tangan yang Mati" — TAKES (kamera; 30 fps, satu kunci per beat, hard cut antar beat).
// az 0 = kamera di +z menatap -z; az 80 = sisi. s1 CU jam di pergelangan (pola kursi s1:
// hook CU depan az 20, bukan sisi). s6b/s8a2/s10 = shot prop murni (pola kursi s8a/s10,
// tanpa orang di-frame — aman dari CAMFACE).
// Beat pendek: s5a/s5b/s5c ~43f (montase cepat), s8a 58f, s8a2 55f, s10 46f —
// semua di atas 40f, cukup untuk 1 kunci.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';

export const PROPS: Props = {
  watch: [[-14.15, 1.0, 8.9], 0.3],        // jam perak di pergelangan kiri Raka remaja (s1, pose 'present')
  watchTwin: [[-27.3, 1.0, 9.4], 0.25],   // jam perak kembaran Bu Ningsih (s8a2 CU, prop lengan + jam)
  noteOffice: [[28.0, 0.78, 8.0], 0.35],  // catatan keranjang di atas meja kantor (s6b CU)
  watchPair: [[-28.0, 1.0, 8.8], 0.6],    // dua jam perak berdampingan (s10 CU)
  gate: [[14.0, 1.2, 5.5], 1.2],           // gerbang panti (s5a)
  tea: [[1.5, 0.85, 7.4], 0.25],          // segelas teh hangat di meja belajar (s5c)
};

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['teenraka', 'prop:watch'], 'CU', 20, 6, 40, { push: 1.04 })] },
  { name: 's2a', keys: [K(3, ['tio', 'teenraka', 'teman1', 'teman2'], 'MS', 20, 4, 40, { track: 6 })] },
  { name: 's2b', keys: [K(8.33, 'teenraka', 'MCU', -10, 6, 40, { push: 1.03 })] },
  { name: 's3', keys: [K(12.73, ['buningsih', 'kidraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4a', keys: [K(16.59, ['widya', 'pakharun', 'teenraka'], 'MS', 20, 4, 40, { track: 6 })] },
  { name: 's5a', keys: [K(22.33, ['kidraka', 'prop:gate'], 'MS', 20, 6, 40, { track: 6 })] },
  { name: 's5b', keys: [K(23.8, ['kidraka', 'buningsih'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5c', keys: [K(25.2, ['teenraka', 'prop:tea'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's6a', keys: [K(26.65, ['pakharun', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6b', keys: [K(33.19, 'prop:noteOffice', 'CU', -10, 35, 40, { track: 6 })] },
  { name: 's7a', keys: [K(36.92, ['raka', 'widya', 'youngwoman'], 'MS', -20, 4, 40, { push: 1.02, sy: 0.08 })] },
  { name: 's7b', keys: [K(40.1, ['widya', 'youngwoman', 'raka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8a', keys: [K(44.27, ['buningsih', 'raka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8a2', keys: [K(46.2, 'prop:watchTwin', 'CU', -10, 30, 40, { track: 6 })] },
  { name: 's8b', keys: [K(48.02, ['buningsih', 'raka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8c', keys: [K(51.5, 'buningsih', 'MS', 20, 4, 40, { track: 6 })] },
  { name: 's9a', keys: [K(53.76, ['raka', 'buningsih'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9b', keys: [K(56, ['raka', 'buningsih'], 'MCU', -10, 6, 40, { push: 1.02 })] },
  { name: 's10', keys: [K(58.46, ['prop:watchPair'], 'MCU', -10, 8, 40, { push: 1.02 })] },
];

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];
