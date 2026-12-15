// "Bias yang Membalas" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { LAYAR, GALERI } from './stage';

export const PROPS: Props = {
  layar: [LAYAR, 0.55],
  galeri: [GALERI, 0.6],
  foto: [[-0.35, 1.95, 5.42], 0.6],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['teenraka', 'prop:layar'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(175 / 30, ['teenraka', 'prop:layar'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(398 / 30, ['teenraka', 'prop:layar'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(524 / 30, ['teenraka', 'prop:layar'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(639 / 30, ['teenraka', 'prop:layar'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(716 / 30, ['teenraka', 'bias_dita'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(1016 / 30, ['bias_dita', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1188 / 30, ['teenraka', 'bias_dita'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1517 / 30, ['teenraka', 'bias_dita'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1553 / 30, ['teenraka', 'prop:foto'], 'WS', -20, 4, 40, { track: 6 })] },
];
