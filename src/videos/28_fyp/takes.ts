// "LIMA TANDA DI FYP" — takes (kamera statis per adegan, az -20; TIDAK ada fasad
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
  { name: 's1', keys: [K(0.0, ["teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(5.533333333333333, ["teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(13.133333333333333, ["teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(17.5, ["tio", "teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(22.166666666666668, ["wanita", "teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(31.0, ["teenraka", "tio"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(36.733333333333334, ["teenraka", "tio"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(42.8, ["tio", "teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(51.8, ["teenraka", "tio"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(57.53333333333333, ["teenraka"], 'MS', -20, 4, 40, { track: 6, smooth: 0 })] },
];
