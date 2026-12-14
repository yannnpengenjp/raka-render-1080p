// "AKUN BAYI SERIBU PENGIKUT" — takes (kamera statis per adegan, az -20; TIDAK ada fasad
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
  { name: 's1', keys: [K(0.0, ["teenraka", "teman1", "teman2"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(5.666666666666667, ["teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(11.866666666666667, ["teenraka", "nurse"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(20.733333333333334, ["teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(24.466666666666665, ["teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(27.333333333333332, ["nurse", "teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(35.233333333333334, ["nurse", "teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(39.333333333333336, ["nurse", "teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(53.56666666666667, ["teenraka", "nurse"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(56.56666666666667, ["teenraka", "nurse"], 'MS', -20, 4, 40, { track: 6, smooth: 0 })] },
];
