// "IBU KIRIM UANG" — takes. at = SHOT_START/30.
// Kamera lebih frontal (az -14, tanpa fasad +z) supaya teks HP besar terbaca;
// adegan Raka+HP sendirian pakai MCU agar Raka dan notifikasi BESAR di frame.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_HP1, PROP_HP2, PROP_HP3, PROP_CHAT, PROP_HP5, PROP_PINTU, PROP_HP7, PROP_TEH, PROP_HP9, PROP_HP10 } from './stage';

export const PROPS: Props = {
  hp1: [PROP_HP1, 0.75],
  hp2: [PROP_HP2, 0.75],
  hp3: [PROP_HP3, 0.75],
  chat: [PROP_CHAT, 0.75],
  hp5: [PROP_HP5, 0.75],
  pintu: [PROP_PINTU, 0.7],
  hp7: [PROP_HP7, 0.65],
  teh: [PROP_TEH, 0.65],
  hp9: [PROP_HP9, 0.65],
  hp10: [PROP_HP10, 0.65],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0 / 30, ["raka", "ibraka", "prop:hp1"], 'MS', -14, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(160 / 30, ["raka", "prop:hp2"], 'MCU', -14, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(319 / 30, ["raka", "prop:hp3"], 'MCU', -14, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(478 / 30, ["raka", "prop:chat"], 'MCU', -14, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(611 / 30, ["raka", "prop:hp5"], 'MCU', -14, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(771 / 30, ["raka", "darso", "prop:pintu"], 'MS', -14, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(923 / 30, ["raka", "darso"], 'MCU', -14, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1099 / 30, ["raka", "darso"], 'MCU', -14, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1338 / 30, ["raka", "darso"], 'MCU', -14, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1544 / 30, ["raka", "darso", "prop:hp10"], 'MCU', -14, 4, 40, { track: 6 })] },
];
