// "SELFIE PEGANG KTP" — takes (kamera statis per adegan, pola 21_lumi).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL.
// az -20 aman di semua ruang video ini: dinding hanya di z 5.25 (belakang aktor),
// tidak ada geometri fasad di sisi +z.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';

export const PROPS: Props = {
  phoneA: [[0.6, 1.2, 7.2], 0.5],
  paperA: [[0.7, 1.15, 6.9], 0.5],
  boardB: [[-14, 1.9, 5.34], 0.6],
  paperC: [[14.7, 1.15, 6.9], 0.5],
  phoneB: [[-13.4, 1.2, 7.2], 0.5],
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0.0, ['teenraka', 'prop:phoneA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(4.8, ['teenraka', 'prop:paperA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(8.966666666666667, ['teenraka', 'nadiadew', 'prop:phoneA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(15.933333333333334, ['nadiadew', 'prop:boardB'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(19.366666666666667, ['teenraka', 'prop:paperC'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(22.7, ['teenraka', 'prop:paperC'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(26.866666666666667, ['teenraka', 'nadiadew'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(36.2, ['teenraka', 'nadiadew', 'prop:boardB'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(46.766666666666666, ['teenraka', 'nadiadew', 'prop:phoneB'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(54.666666666666664, ['teenraka', 'prop:phoneB'], 'MS', -20, 4, 40, { track: 6 })] },
];
