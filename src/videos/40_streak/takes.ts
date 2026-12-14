// "STREAK 365 HARI" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_CHAT365, PROP_RUMAHDIJUAL, PROP_PESAN, PROP_UTAS, PROP_KRAYON, PROP_CHATLARAS, PROP_VIDEOCALL, PROP_KARDUS365, PROP_SURAT1, PROP_API366 } from './stage';

export const PROPS: Props = {
  chat365: [PROP_CHAT365, 0.6],
  rumahdijual: [PROP_RUMAHDIJUAL, 0.6],
  pesan: [PROP_PESAN, 0.6],
  utas: [PROP_UTAS, 0.6],
  krayon: [PROP_KRAYON, 0.6],
  chatlaras: [PROP_CHATLARAS, 0.6],
  videocall: [PROP_VIDEOCALL, 0.6],
  kardus365: [PROP_KARDUS365, 0.6],
  surat1: [PROP_SURAT1, 0.6],
  api366: [PROP_API366, 0.6],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0 / 30, ["teenraka", "prop:chat365"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(217 / 30, ["kidraka", "bagas"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(474 / 30, ["teenraka", "prop:pesan"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(610 / 30, ["teenraka", "prop:utas"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(752 / 30, ["teenraka", "prop:krayon"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(853 / 30, ["teenraka", "mila"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(1094 / 30, ["teenraka", "mila"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1328 / 30, ["teenraka", "streak_juna", "mila"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1631 / 30, ["teenraka", "streak_juna", "mila"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1733 / 30, ["teenraka", "prop:api366"], 'MS', -20, 4, 40, { track: 6 })] },
];
