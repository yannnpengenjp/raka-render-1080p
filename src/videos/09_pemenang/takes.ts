// "Pemenang yang Kalah" — TAKES (kamera; 30 fps, satu kunci per beat, hard cut antar beat).
// az 0 = kamera di +z menatap -z; az 20 = depan-miring. s2b/s8a/s10 = shot prop murni
// (pola jam s6b/s8a2/s10, tanpa orang di-frame — aman dari CAMFACE).
// Beat pendek: s5 76f, s8a 117f, s9a 69f, s10 138f — semua di atas 40f, cukup untuk 1 kunci.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';

export const PROPS: Props = {
  finishLine: [[2.8, 0.02, 8.5], 1.0],   // garis finis lintasan (s1/s4)
  photoTorn: [[-13.0, 1.7, 5.33], 0.35], // foto sobek di dinding rumah (s2b CU; z 5.33 = di depan muka dinding 5.31)
  photoHalf: [[13.9, 0.78, 8.2], 0.35],  // potongan foto dari laci Hendra (s8a, depan meja)
  stopwatch: [[3.2, 1.0, 7.6], 0.3],     // stopwatch Hendra di pinggir lintasan (s4)
  medal: [[-27.65, 0.95, 9.06], 0.5],    // medali emas 1996 disandarkan di sandaran bangku (s10)
  number07: [[-28.35, 0.95, 9.06], 0.6], // nomor dada 07 pudar disandarkan di sandaran bangku (s10 MCU)
  envelope: [[14.5, 0.78, 8.15], 0.35],  // amplop BEASISWA OLAHRAGA di meja juri (s7, sisi kanan meja)
};

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['kidraka12'], 'MS', 45, 6, 40, { track: 6 })] },
  { name: 's2a', keys: [K(3.51, ['paktris', 'kidraka12'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2b', keys: [K(8.14, 'prop:photoTorn', 'CU', -10, 35, 40)] },
  { name: 's3', keys: [K(10.77, ['pakhendra', 'kidraka12', 'arya'], 'MS', 20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(17.17, ['kidraka12', 'arya'], 'MS', 80, 6, 40, { track: 6 })] },
  { name: 's5', keys: [K(20.56, ['kidraka12', 'paktris'], 'WS', -20, 6, 40, { track: 6 })] },
  { name: 's6', keys: [K(23.08, ['pakhendra', 'kidraka12'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(27.85, ['pakhendra', 'arya', 'kidraka12'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8a', keys: [K(36.11, ['pakhendra', 'kidraka12'], 'MS', -20, 4, 40, { track: 6 })] },
  // s8b: az -90 = kamera di belakang pelari (mereka lari MENJAUH) — wajah Hendra
  // muda TIDAK terlihat (batasan naskah).
  { name: 's8b', keys: [K(40.0, ['pakhendra', 'kidraka12'], 'MS', -90, 4, 40, { track: 6 })] },
  { name: 's8c', keys: [K(45.12, 'kidraka12', 'CU', -10, 6, 40, { push: 1.02 })] },
  { name: 's9a', keys: [K(48.46, ['paktris', 'pakhendra'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9b', keys: [K(50.92, ['paktris', 'kidraka12'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(55.41, ['prop:number07', 'prop:medal'], 'MCU', -10, 8, 40, { push: 1.02 })] },
];

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];
