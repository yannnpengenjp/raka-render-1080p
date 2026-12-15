// "Loker HP Nomor Sembilan" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { LOKER, SURAT, BUKU } from './stage';

export const PROPS: Props = {
  loker: [LOKER, 0.6],
  surat: [SURAT, 0.5],
  buku: [BUKU, 0.5],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['teenraka', 'prop:loker'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(199 / 30, ['pakhendra', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(413 / 30, ['teenraka', 'murid'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(520 / 30, ['teenraka', 'teman1'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(652 / 30, ['pakharun', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(808 / 30, ['teenraka', 'pakharun'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(1060 / 30, ['pakharun', 'teenraka', 'prop:buku'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1206 / 30, ['buningsih', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1624 / 30, ['teenraka', 'buningsih'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1694 / 30, ['teenraka', 'wanita'], 'MS', -20, 4, 40, { track: 6 })] },
];
