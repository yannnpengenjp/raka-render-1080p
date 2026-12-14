// "REKAP TAHUNAN RAKA" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_REKAP, PROP_RIWAYAT, PROP_TABLET, PROP_CHAT, PROP_SHARE } from './stage';

export const PROPS: Props = {
  rekap: [PROP_REKAP, 0.6],
  riwayat: [PROP_RIWAYAT, 0.6],
  tablet: [PROP_TABLET, 0.6],
  chat: [PROP_CHAT, 0.6],
  share: [PROP_SHARE, 0.6],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0 / 30, ["teenraka", "prop:rekap"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(197 / 30, ["teenraka", "teman1"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(384 / 30, ["teenraka", "prop:riwayat"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(504 / 30, ["teenraka", "prop:tablet"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(607 / 30, ["teenraka", "nadia"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(783 / 30, ["teenraka", "kidraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(1011 / 30, ["teenraka", "nadia"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1257 / 30, ["teenraka", "prop:chat"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1600 / 30, ["teenraka", "nadia"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1710 / 30, ["teenraka", "prop:share"], 'MS', -20, 4, 40, { track: 6 })] },
];
