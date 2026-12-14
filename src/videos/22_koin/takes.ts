// "HARI KE-1.095" — takes (kamera statis per adegan, pola 21_lumi).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL.
// az -20 aman di semua ruang video ini: dinding hanya di z 5.25 (belakang aktor),
// tidak ada geometri fasad di sisi +z.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';

export const PROPS: Props = {
  phoneB: [[-13.4, 1.2, 7.2], 0.5],
  phoneA: [[0.6, 1.2, 7.2], 0.5],
  paperA: [[0.7, 1.15, 6.9], 0.5],
  jarA: [[0.55, 0.95, 7.0], 0.5],
  phoneC: [[14.6, 1.2, 7.2], 0.5],
  jarC: [[14.55, 0.95, 7.0], 0.5],
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0.0, ['teenraka', 'darso'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(5.266666666666667, ['ibupaket', 'teenraka', 'darso'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(11.466666666666667, ['teenraka', 'prop:phoneB'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(17.266666666666666, ['darso', 'teenraka', 'prop:phoneA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(21.533333333333335, ['teenraka', 'darso', 'prop:phoneA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(24.966666666666665, ['teenraka', 'darso', 'prop:paperA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(30.266666666666666, ['teenraka', 'darso', 'prop:jarA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(37.5, ['teenraka', 'darso', 'prop:paperA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(49.06666666666667, ['teenraka', 'darso', 'prop:phoneC'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(54.266666666666666, ['teenraka', 'darso', 'prop:jarC'], 'MS', -20, 4, 40, { track: 6 })] },
];
