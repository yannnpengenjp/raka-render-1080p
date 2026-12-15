// "UJI NYALI RUMAH KOSONG" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_LIVE, PROP_FYP, PROP_LORONG, PROP_TEKO, PROP_SAPU, PROP_MATILIVE, PROP_KUSEN, PROP_FOTO, PROP_HALAMAN, PROP_GARIS17 } from './stage';

export const PROPS: Props = {
  live: [PROP_LIVE, 0.6],
  fyp: [PROP_FYP, 0.6],
  lorong: [PROP_LORONG, 0.6],
  teko: [PROP_TEKO, 0.6],
  sapu: [PROP_SAPU, 0.6],
  matilive: [PROP_MATILIVE, 0.6],
  kusen: [PROP_KUSEN, 0.6],
  foto: [PROP_FOTO, 0.6],
  halaman: [PROP_HALAMAN, 0.6],
  garis17: [PROP_GARIS17, 0.6],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0 / 30, ["teenraka", "nayla"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(153 / 30, ["teenraka", "ujinyali_gilbert", "nayla"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(455 / 30, ["teenraka", "ujinyali_mbok"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(600 / 30, ["teenraka", "prop:teko"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(697 / 30, ["teenraka", "ujinyali_mbok"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(757 / 30, ["teenraka", "ujinyali_mbok"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(1031 / 30, ["teenraka", "ujinyali_mbok"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1190 / 30, ["teenraka", "ujinyali_mbok"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1502 / 30, ["teenraka", "ujinyali_mbok", "ibraka"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1612 / 30, ["teenraka", "ujinyali_mbok"], 'MS', -20, 4, 40, { track: 6 })] },
];
