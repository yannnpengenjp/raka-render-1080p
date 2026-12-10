// "Kaleng Goceng Dimas" — takes (kamera). Pola pemenang (09_pemenang) + roti (11_roti).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL — lihat
// penjelasan di takes.ts 10_pesan (clamp kamera mendarat 1 frame di bawah batas).
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { CAN_TIN, GOCENG, LETTER_CAN, FORM_KARYA, PHONE_GAME } from './stage';

export const PROPS: Props = {
  canTin: [CAN_TIN, 0.6], // kaleng biskuit penyok s7/s9/s10
  goceng: [GOCENG, 0.4], // lipatan goceng segitiga s1
  letterCan: [LETTER_CAN, 0.5], // surat di dasar kaleng s8a
  formKarya: [FORM_KARYA, 0.5], // formulir karyawisata s5
  phoneGame: [PHONE_GAME, 0.5], // HP game "Diamond: 0" s6
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['dimas', 'teenraka', 'prop:goceng'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(5.4, ['ibucuci', 'teenraka', 'dimas'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(13.566666666666666, ['dimas', 'teenraka'], 'WS', -20, 6, 40, { track: 6 })] },
  { name: 's4', keys: [K(16.866666666666667, ['dimas', 'ibucuci', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(22.066666666666666, ['pakguru', 'teenraka', 'dimas'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(31.133333333333333, ['teenraka', 'prop:phoneGame'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(33.7, ['dimas', 'teenraka', 'prop:canTin'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8a', keys: [K(38.46666666666667, ['teenraka', 'prop:letterCan'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8b', keys: [K(44.8, ['ibucuci', 'dimas'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(55.36666666666667, ['ibucuci', 'teenraka', 'dimas'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(58.5, 'prop:canTin', 'CU', -10, 35, 40)] },
];
