// "Komentar Pertama" — takes (kamera). Pola mabar (12_mabar).
// Aturan: s7 CU kartu pengaturan akun (prop, pola roti s8a buku CU);
// s10 CU kartu video tari Nayla + komentar baru (prop).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { SETTINGS_CARD, VIDEO_CARD } from './stage';

export const PROPS: Props = {
  settings: [SETTINGS_CARD, 0.4], // kartu pengaturan akun s7 CU
  videoCard: [VIDEO_CARD, 0.4],   // kartu video tari Nayla s10 CU
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['teenraka'], 'WS', -20, 8, 40, { track: 6 })] },
  { name: 's2', keys: [K(5.933333333333333, ['teenraka'], 'WS', -20, 8, 40, { track: 6 })] },
  { name: 's3', keys: [K(9.5, ['bima15', 'teenraka', 'nayla'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4a', keys: [K(12.533333333333333, ['mila', 'teenraka'], 'WS', -20, 6, 40, { track: 6 })] },
  { name: 's4b', keys: [K(15.1, ['mila', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5a', keys: [K(19.966666666666665, ['teenraka', 'bima15'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5b', keys: [K(23.4, ['bima15', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(25.2, ['teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(29.333333333333332, 'prop:settings', 'CU', -10, 35, 40)] },
  { name: 's8a', keys: [K(36.36666666666667, ['mila', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8b', keys: [K(42.46666666666667, ['teenraka', 'mila'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9a', keys: [K(48.3, ['teenraka', 'nayla'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9b', keys: [K(51.733333333333334, ['teenraka', 'nayla'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(56.0, 'prop:videoCard', 'WS', -10, 8, 40)] },
];
