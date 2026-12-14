// "JAKET THRIFT BERNAMA" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_JAKET, PROP_AMPLOP, PROP_SURAT, PROP_TAGIHAN, PROP_JAKET2, PROP_HALAMAN2 } from './stage';

export const PROPS: Props = {
  jaket: [PROP_JAKET, 0.6],
  amplop: [PROP_AMPLOP, 0.6],
  surat: [PROP_SURAT, 0.6],
  tagihan: [PROP_TAGIHAN, 0.6],
  jaket2: [PROP_JAKET2, 0.6],
  halaman2: [PROP_HALAMAN2, 0.6],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0 / 30, ["teenraka", "prop:jaket"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(155 / 30, ["teenraka", "rancher"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(455 / 30, ["teenraka", "prop:surat"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(587 / 30, ["teenraka", "sopir"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(732 / 30, ["teenraka", "prop:surat"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(903 / 30, ["teenraka", "sopir"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(1104 / 30, ["teenraka", "sopir"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1192 / 30, ["sopir", "rancher"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1587 / 30, ["teenraka", "sopir"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1710 / 30, ["teenraka", "sopir"], 'MS', -20, 4, 40, { track: 6 })] },
];
