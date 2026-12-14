// "Kamus Brainrot Adik" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { BUKU, BERITA } from './stage';

export const PROPS: Props = {
  buku: [BUKU, 0.6],
  berita: [BERITA, 0.55],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['brainrot_bintang', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(266 / 30, ['teenraka', 'brainrot_bintang'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(551 / 30, ['brainrot_bintang', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(714 / 30, ['brainrot_bintang', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(882 / 30, ['nadia', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(1112 / 30, ['teenraka', 'brainrot_bintang'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(1267 / 30, ['teenraka', 'prop:buku'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1336 / 30, ['kidraka12', 'brainrot_bintang'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1597 / 30, ['teenraka', 'brainrot_bintang'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1710 / 30, ['teenraka', 'brainrot_bintang'], 'MS', -20, 4, 40, { track: 6 })] },
];
