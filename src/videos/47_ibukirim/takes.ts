// "IBU KIRIM UANG" — takes v2. at = SHOT_START/30.
// Perbaikan: ECU/CU + kotak prop KECIL (radius lama 0.75 memaksa kamera mundur
// jauh -> karakter kecil di ruang biru kosong). Komposisi vertikal bertumpuk
// mengisi frame 9:16; az -6 frontal supaya teks HP terbaca, tanpa fasad +z.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_HP1, PROP_HP2, PROP_PINTU, PROP_HP7, PROP_TEH, PROP_HP9, PROP_HP10 } from './stage';

export const PROPS: Props = {
  hp1: [PROP_HP1, [0.49, 0.58, 0.05]],
  hp2: [PROP_HP2, [0.51, 0.64, 0.05]],
  pintu: [PROP_PINTU, [0.36, 1.02, 0.05]],
  hp7: [PROP_HP7, [0.45, 0.42, 0.05]],
  teh: [PROP_TEH, [0.3, 0.82, 0.05]],
  hp9: [PROP_HP9, [0.5, 0.48, 0.05]],
  hp10: [PROP_HP10, [0.48, 0.5, 0.05]],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0 / 30, ["raka", "ibraka", "prop:hp1"], 'ECU', -6, 3, 36, { track: 6, push: 1.0, sy: -0.22 })] },
  { name: 's2', keys: [K(160 / 30, ["raka", "prop:hp2"], 'ECU', -6, 3, 36, { track: 6, push: 1.0, sy: -0.22 })] },
  { name: 's3', keys: [K(319 / 30, ["raka", "prop:hp2"], 'ECU', -6, 3, 36, { track: 6, push: 1.0, sy: -0.22 })] },
  { name: 's4', keys: [K(478 / 30, ["raka", "prop:hp2"], 'ECU', -6, 3, 36, { track: 6, push: 1.0, sy: -0.22 })] },
  { name: 's5', keys: [K(611 / 30, ["raka", "prop:hp2"], 'ECU', -6, 3, 36, { track: 6, push: 1.0, sy: -0.22 })] },
  { name: 's6', keys: [K(771 / 30, ["raka", "prop:pintu"], 'ECU', -6, 3, 36, { track: 6, push: 1.0, sy: -0.22 })] },
  { name: 's7', keys: [K(923 / 30, ["raka", "darso", "prop:hp7"], 'ECU', -6, 3, 36, { track: 6, push: 1.0, sy: -0.22 })] },
  { name: 's8', keys: [K(1099 / 30, ["raka", "darso", "prop:teh"], 'ECU', -6, 3, 36, { track: 6, push: 1.0, sy: -0.22 })] },
  { name: 's9', keys: [K(1338 / 30, ["raka", "darso", "prop:hp9"], 'ECU', -6, 3, 36, { track: 6, push: 1.0, sy: -0.22 })] },
  { name: 's10', keys: [K(1544 / 30, ["raka", "darso", "prop:hp10"], 'ECU', -6, 3, 36, { track: 6, push: 1.0, sy: -0.22 })] },
];
