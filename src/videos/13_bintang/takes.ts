// "Penonton Jam Dua Pagi" — takes (kamera). Pola mabar (12_mabar).
// Aturan: s8b CU ponsel layar retak bintang (prop, pola roti s8a buku CU).
// s4 WS (Nek Ijah tertidur + Raka lewat + buku di meja).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PHONE_STAR } from './stage';

export const PROPS: Props = {
  phoneStar: [PHONE_STAR, 0.4], // ponsel layar retak bintang s8b CU
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['teenraka'], 'WS', -20, 8, 40, { track: 6 })] },
  { name: 's2a', keys: [K(5.633333333333333, ['teenraka', 'nekijah'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2b', keys: [K(7.3, ['nekijah', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3a', keys: [K(12.666666666666666, ['dimas', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3b', keys: [K(16.966666666666667, ['teenraka', 'wulan'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(20.133333333333333, ['nekijah', 'teenraka'], 'WS', -20, 6, 40, { track: 6 })] },
  { name: 's5', keys: [K(24.066666666666666, ['teenraka', 'nekijah'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6a', keys: [K(29.533333333333335, ['teenraka', 'nekijah'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6b', keys: [K(32.9, ['nekijah', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(35.86666666666667, ['teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8a', keys: [K(41.766666666666666, ['nekijah', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8b', keys: [K(44.53333333333333, 'prop:phoneStar', 'CU', -10, 35, 40)] },
  { name: 's9a', keys: [K(50.733333333333334, ['teenraka', 'nekijah'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9b', keys: [K(53.166666666666664, ['teenraka', 'nekijah'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(56.0, ['raka'], 'WS', -20, 8, 40, { track: 6 })] },
];
