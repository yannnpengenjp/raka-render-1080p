// "FOTO YANG TAK PERNAH KUAMBIL" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_FOTOMALING, PROP_COKELAT, PROP_KAPTEN, PROP_EMPATKANCING, PROP_LAPANGAN, PROP_FOLDER, PROP_FOTOMYOTEK, PROP_LAYARFAJAR, PROP_DUAFOTO, PROP_TOKOCOKELAT } from './stage';

export const PROPS: Props = {
  fotomaling: [PROP_FOTOMALING, 0.6],
  cokelat: [PROP_COKELAT, 0.6],
  kapten: [PROP_KAPTEN, 0.6],
  empatkancing: [PROP_EMPATKANCING, 0.6],
  lapangan: [PROP_LAPANGAN, 0.6],
  folder: [PROP_FOLDER, 0.6],
  fotomyotek: [PROP_FOTOMYOTEK, 0.6],
  layarfajar: [PROP_LAYARFAJAR, 0.6],
  duafoto: [PROP_DUAFOTO, 0.6],
  tokocokelat: [PROP_TOKOCOKELAT, 0.6],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0 / 30, ["teenraka", "prop:fotomaling"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(127 / 30, ["teenraka", "sinta"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(348 / 30, ["teenraka", "dion", "bayu"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(591 / 30, ["teenraka", "bayu"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(701 / 30, ["teenraka", "dion"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(846 / 30, ["teenraka", "bayu"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(1072 / 30, ["teenraka", "bayu"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1186 / 30, ["teenraka", "bayu"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1545 / 30, ["teenraka", "bayu", "sinta"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1727 / 30, ["teenraka", "bayu"], 'MS', -20, 4, 40, { track: 6 })] },
];
