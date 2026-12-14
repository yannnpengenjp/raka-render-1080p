// "Gift Mawar di Live Kakek" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { LAYAR, BUKU, KERTAS } from './stage';

export const PROPS: Props = {
  layar: [LAYAR, 0.55],
  buku: [BUKU, 0.55],
  kertas: [KERTAS, 0.5],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['raka', 'prop:layar'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(181 / 30, ['raka', 'prop:layar'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(374 / 30, ['raka', 'prop:layar'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(467 / 30, ['raka', 'prop:layar'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(578 / 30, ['raka', 'bima'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(717 / 30, ['mawar_kakek', 'raka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(921 / 30, ['mawar_kakek', 'raka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1205 / 30, ['mawar_kakek', 'raka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1556 / 30, ['raka', 'mawar_kakek'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1710 / 30, ['raka', 'mawar_kakek'], 'MS', -20, 4, 40, { track: 6 })] },
];
