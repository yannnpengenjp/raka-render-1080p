// "TIKET PULANG AKHIR TAHUN" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_HARGA, PROP_FOTO, PROP_TIKET, PROP_PETUNJUK, PROP_PINTU, PROP_KARDUS, PROP_KARDUS2 } from './stage';

export const PROPS: Props = {
  harga: [PROP_HARGA, 0.6],
  foto: [PROP_FOTO, 0.6],
  tiket: [PROP_TIKET, 0.6],
  petunjuk: [PROP_PETUNJUK, 0.6],
  pintu: [PROP_PINTU, 0.6],
  kardus: [PROP_KARDUS, 0.6],
  kardus2: [PROP_KARDUS2, 0.6],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0 / 30, ["raka", "prop:harga"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(257 / 30, ["raka", "prop:harga"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(496 / 30, ["raka", "prop:foto"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(623 / 30, ["raka", "prop:tiket"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(787 / 30, ["raka", "sopir"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(892 / 30, ["raka", "prop:pintu"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(952 / 30, ["raka", "prop:pintu"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1055 / 30, ["lastri", "sopir", "ibucuci"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1482 / 30, ["raka", "prop:kardus2"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1716 / 30, ["raka", "lastri", "sopir"], 'MS', -20, 4, 40, { track: 6 })] },
];
