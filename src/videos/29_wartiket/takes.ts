// "WAR TIKET JAM SEPULUH" — takes (kamera statis per adegan, az -20; TIDAK ada fasad
// +z di zona mana pun, dinding hanya z 5.25 di belakang aktor).
// Nilai `at` = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { CARD_POS } from './stage';
export const PROPS: Props = { card: [CARD_POS.s1, 0.8] };
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];
export const TAKES: Take[] = [
  { name: 's1', keys: [K(0.0, ["raka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(6.033333333333333, ["raka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(12.2, ["raka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(15.833333333333334, ["ayahtruk", "raka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(19.2, ["raka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(22.666666666666668, ["ayahtruk", "raka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(29.866666666666667, ["magee", "raka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(37.9, ["magee", "raka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(46.86666666666667, ["raka", "ayahtruk"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(53.46666666666667, ["ayahtruk", "raka"], 'MS', -20, 4, 40, { track: 6, smooth: 0 })] },
];
