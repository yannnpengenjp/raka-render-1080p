// "JOKI TUGAS NOMOR SATU" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_CHATK, PROP_TUMPUKAN, PROP_ESAI2, PROP_TINTAHIJAU, PROP_KERTAS20, PROP_HPK, PROP_BERKAS, PROP_FORMULIR, PROP_TUTUPAKUN, PROP_BUKU } from './stage';

export const PROPS: Props = {
  chatk: [PROP_CHATK, 0.6],
  tumpukan: [PROP_TUMPUKAN, 0.6],
  esai2: [PROP_ESAI2, 0.6],
  tintahijau: [PROP_TINTAHIJAU, 0.6],
  kertas20: [PROP_KERTAS20, 0.6],
  hpk: [PROP_HPK, 0.6],
  berkas: [PROP_BERKAS, 0.6],
  formulir: [PROP_FORMULIR, 0.6],
  tutupakun: [PROP_TUTUPAKUN, 0.6],
  buku: [PROP_BUKU, 0.6],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0 / 30, ["raka", "prop:chatk"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(195 / 30, ["raka", "prop:tumpukan"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(299 / 30, ["raka", "prop:esai2"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(423 / 30, ["raka", "joki_kirana"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(534 / 30, ["raka", "joki_kirana"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(749 / 30, ["raka", "joki_kirana"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(1021 / 30, ["raka", "joki_kirana"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1264 / 30, ["raka", "joki_kirana"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1632 / 30, ["raka", "prop:tutupakun"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1705 / 30, ["raka", "prop:buku"], 'MS', -20, 4, 40, { track: 6 })] },
];
