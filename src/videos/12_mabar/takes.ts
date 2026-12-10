// "Teman Mabar Rank Satu" — takes (kamera). Pola roti (11_roti).
// Aturan: kamera tidak pernah menyorot wajah petugas kebersihan sebelum s8b —
// s4a ayahgame view back + kamera az -20 (dari depan lorong, punggung ke kamera);
// s8a darso view back; s8b az 90 (samping, wajah Ayah terlihat 3/4, pola roti s6a).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL — lihat
// penjelasan di takes.ts 10_pesan (clamp kamera mendarat 1 frame di bawah batas).
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { SCREEN1, FOTO_KELUARGA, SCREEN_TUA } from './stage';

export const PROPS: Props = {
  screen1: [SCREEN1, 0.5], // monitor bilik 9 (undangan SENJA_09) s1/s5
  foto: [FOTO_KELUARGA, 0.5], // foto Ayah seragam kru kapal s2a
  screenTua: [SCREEN_TUA, 0.5], // layar komputer tua (ksatria jingga) s8a
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['teenraka', 'prop:screen1'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's2a', keys: [K(5.0, ['teenraka', 'prop:foto'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2b', keys: [K(7.4, ['teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(9.933333333333334, ['teenraka', 'senja', 'bayu'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4a', keys: [K(13.766666666666667, ['teenraka', 'ayahgame'], 'WS', -20, 6, 40, { track: 6 })] },
  { name: 's4b', keys: [K(20.466666666666665, ['teenraka', 'mbakkasir'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5a', keys: [K(22.366666666666667, ['teenraka', 'bayu'], 'MCU', -20, 8, 40, { track: 6 })] },
  { name: 's5b', keys: [K(25.0, ['teenraka'], 'MCU', -20, 8, 40, { track: 6 })] },
  { name: 's6', keys: [K(30.766666666666666, ['teenraka', 'senja'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(32.766666666666666, ['teenraka', 'senja'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's8a', keys: [K(37.93333333333333, ['darso', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8b', keys: [K(42.233333333333334, ['darso', 'teenraka'], 'MS', 90, 6, 40, { track: 6 })] },
  { name: 's9a', keys: [K(47.13333333333333, ['teenraka', 'darso'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9b', keys: [K(49.9, ['teenraka', 'darso'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(56.0, ['raka', 'darso'], 'MS', -20, 4, 40, { track: 6 })] },
];
