// "Kurang Tiga Ratus Meter" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { LAYAR, NASI, PINTU } from './stage';

export const PROPS: Props = {
  layar: [LAYAR, 0.55],
  nasi: [NASI, 0.5],
  pintu: [PINTU, 0.6],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['teenraka', 'prop:layar'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(178 / 30, ['teenraka', 'dion'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(367 / 30, ['teenraka', 'prop:layar'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(512 / 30, ['nekijah', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(673 / 30, ['teenraka', 'prop:pintu'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(740 / 30, ['dion', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(1034 / 30, ['dion', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1236 / 30, ['nekijah', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1573 / 30, ['teenraka', 'dion'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1731 / 30, ['teenraka', 'nekijah'], 'MS', -20, 4, 40, { track: 6 })] },
];
