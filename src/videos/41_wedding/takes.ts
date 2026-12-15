// "STOP THE WEDDING" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_PELAMINAN, PROP_FYP, PROP_KAFE, PROP_ISYARAT, PROP_FOTOBRAM, PROP_GURU, PROP_PAKR, PROP_PINTUAYAH, PROP_KELUARGA } from './stage';

export const PROPS: Props = {
  pelaminan: [PROP_PELAMINAN, 0.6],
  fyp: [PROP_FYP, 0.6],
  kafe: [PROP_KAFE, 0.6],
  isyarat: [PROP_ISYARAT, 0.6],
  fotobram: [PROP_FOTOBRAM, 0.6],
  guru: [PROP_GURU, 0.6],
  pakr: [PROP_PAKR, 0.6],
  pintuayah: [PROP_PINTUAYAH, 0.6],
  keluarga: [PROP_KELUARGA, 0.6],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0 / 30, ["raka", "wedding_laras", "wedding_bram"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(177 / 30, ["raka", "wedding_bram"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(351 / 30, ["raka", "wedding_bram", "wanita"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(495 / 30, ["raka", "nekijah", "wedding_bram"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(588 / 30, ["raka", "wedding_bram", "nekijah"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(741 / 30, ["raka", "wedding_bram", "nekijah"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(907 / 30, ["raka", "wedding_bram"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1049 / 30, ["raka", "wedding_laras", "wedding_bram", "wedding_ayah"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1378 / 30, ["raka", "wedding_ayah", "wedding_laras"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1532 / 30, ["nekijah", "wedding_laras", "wedding_bram", "raka"], 'MS', -20, 4, 40, { track: 6 })] },
];
