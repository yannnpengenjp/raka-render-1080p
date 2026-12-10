// "Jawaban Yang Sama" — takes (kamera). Pola pemenang (09_pemenang) + roti (11_roti).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL — lihat
// penjelasan di takes.ts 10_pesan (clamp kamera mendarat 1 frame di bawah batas).
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PAPER_DUO, MADING, CAR_BLACK, PAPER_HOLD, FORMULIR } from './stage';

export const PROPS: Props = {
  paperDuo: [PAPER_DUO, 0.5], // dua lembar jawaban berdampingan s1/s5/s6
  mading: [MADING, 0.9], // kertas beasiswa pink s2
  carBlack: [CAR_BLACK, 0.9], // mobil hitam mengilap s2/s8
  paperHold: [PAPER_HOLD, 0.5], // kertas Bima diterawang s7
  formulir: [FORMULIR, 0.5], // formulir "2 PENERIMA" s9
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['teenraka', 'bima15', 'prop:paperDuo'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(5.066666666666666, ['teenraka', 'dodi', 'prop:mading'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(12.433333333333334, ['buratna', 'teenraka', 'bima15'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(23.5, ['bima15', 'mbakkasir', 'sopir'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(27.933333333333334, ['teenraka', 'bima15', 'prop:paperDuo'], 'WS', -20, 6, 40, { track: 6 })] },
  { name: 's6', keys: [K(32.666666666666664, ['buratna', 'bima15'], 'WS', -20, 6, 40, { track: 6, smooth: 0 })] }, // snap: kamera loncat zona x0->x+14, tanpa frame transit (CROP f980-982)
  { name: 's7', keys: [K(35.4, ['buratna', 'bima15', 'prop:paperHold'], 'WS', -20, 6, 40, { track: 6 })] },
  { name: 's8', keys: [K(43.63333333333333, ['bima15', 'teenraka', 'sopir', 'prop:carBlack'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's9', keys: [K(54.166666666666664, ['buratna', 'teenraka', 'bima15'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(57.5, ['raka', 'murid', 'teman1'], 'WS', -20, 6, 40, { track: 6 })] }, // WS 3 subjek: papan 'Ujian Matematika' muat di frame, CTA tak menutup wajah
];
