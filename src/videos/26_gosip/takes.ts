// "AKUN GOSIP SEKOLAH" — takes (kamera statis per adegan, pola 21_lumi).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL.
// az -20 aman di semua ruang video ini: dinding hanya di z 5.25 (belakang aktor),
// tidak ada geometri fasad di sisi +z.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';

export const PROPS: Props = {
  phoneB: [[-13.4, 1.2, 7.2], 0.5],
  paperC: [[14.7, 1.15, 6.9], 0.5],
  phoneA: [[0.6, 1.2, 7.2], 0.5],
  boardA: [[0, 1.9, 5.34], 0.6],
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0.0, ['teman1', 'teenraka', 'teman2'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(4.966666666666667, ['teenraka', 'tio', 'prop:phoneB'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(9.966666666666667, ['teenraka', 'lastri', 'prop:paperC'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(16.366666666666667, ['teenraka', 'tio', 'prop:phoneB'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(22.833333333333332, ['teenraka', 'mila', 'prop:phoneA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(25.866666666666667, ['teenraka', 'mila', 'prop:phoneA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(33.06666666666667, ['teenraka', 'mila', 'prop:phoneA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(37.6, ['teenraka', 'mila', 'prop:boardA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(48.03333333333333, ['teenraka', 'mila', 'lastri'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(55.43333333333333, ['teenraka', 'mila', 'prop:phoneA'], 'MS', -20, 4, 40, { track: 6 })] },
];
