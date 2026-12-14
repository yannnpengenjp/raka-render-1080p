// "GENERASI ROTI LAPIS" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_BANK, PROP_BAYAR, PROP_UTAS, PROP_LAPIS, PROP_TELEPON, PROP_BANK2, PROP_TABUNGAN } from './stage';

export const PROPS: Props = {
  bank: [PROP_BANK, 0.6],
  bayar: [PROP_BAYAR, 0.6],
  utas: [PROP_UTAS, 0.6],
  lapis: [PROP_LAPIS, 0.6],
  telepon: [PROP_TELEPON, 0.6],
  bank2: [PROP_BANK2, 0.6],
  tabungan: [PROP_TABUNGAN, 0.6],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0 / 30, ["raka", "prop:bank"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(180 / 30, ["raka", "prop:bayar"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(386 / 30, ["raka", "prop:utas"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(543 / 30, ["sinta", "pakudin"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(634 / 30, ["raka", "prop:telepon"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(900 / 30, ["raka", "sinta", "pakudin"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(1155 / 30, ["raka", "pakudin"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1220 / 30, ["pakudin", "sinta", "raka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1633 / 30, ["raka", "sinta", "pakudin"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1752 / 30, ["raka", "sinta", "nayla", "bima15"], 'MS', -20, 4, 40, { track: 6 })] },
];
