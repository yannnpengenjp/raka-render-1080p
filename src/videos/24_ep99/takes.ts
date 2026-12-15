// "EPISODE 99" — takes (kamera statis per adegan, pola 21_lumi).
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
  phoneC: [[14.6, 1.2, 7.2], 0.5],
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0.0, ['kidraka12', 'grandma', 'prop:phoneA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(4.7, ['kidraka12', 'grandma', 'prop:paperA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(12.7, ['grandma', 'prop:phoneA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(16.0, ['grandma', 'prop:paperA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(19.2, ['kidraka12', 'grandma', 'prop:paperA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(23.6, ['kidraka12', 'grandma', 'prop:boardB'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(30.733333333333334, ['kidraka12', 'grandma', 'prop:paperA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(37.766666666666666, ['kidraka12', 'grandma', 'prop:paperA'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(46.266666666666666, ['kidraka12', 'grandma', 'prop:paperC'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(52.53333333333333, ['kidraka12', 'grandma', 'prop:phoneC'], 'MS', -20, 4, 40, { track: 6 })] },
];
