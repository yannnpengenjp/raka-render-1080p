// "PACAR TANPA KAMERA" — takes (kamera statis per adegan, az -20; TIDAK ada fasad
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
  { name: 's2', keys: [K(6.4, ["teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(13.966666666666667, ["dimas", "teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(21.833333333333332, ["ibubiru", "teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(25.733333333333334, ["teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(27.933333333333334, ["teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(34.766666666666666, ["teenraka", "dimas"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(37.6, ["ibubiru", "teenraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(52.86666666666667, ["teenraka", "ibubiru"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(55.833333333333336, ["dimas", "teenraka", "ibubiru"], 'MS', -20, 4, 40, { track: 6, smooth: 0 })] },
];
