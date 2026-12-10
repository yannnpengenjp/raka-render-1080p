// "Pencuri Roti" — takes (kamera). Pola pemenang (09_pemenang) + pesan (10_pesan).
// Aturan: kamera tidak pernah menyorot wajah Pak Harun sebelum s6a — s4/s5
// az 180 (kamera di belakangnya, pola penjaga pesan s3b). s6a az 90 (samping,
// wajah Harun terlihat 3/4 saat berbalik ke api, pola Ayah pesan s8d).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL — lihat
// penjelasan di takes.ts 10_pesan (clamp kamera mendarat 1 frame di bawah batas).
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { SIGN_ROTI, BOOK_CU, PLATE_DOOR, DOOR_BACK } from './stage';

export const PROPS: Props = {
  signRoti: [SIGN_ROTI, 0.6], // papan nama "ROTI RAKA" (+ "...RUN" samar) s3b
  bookCu: [BOOK_CU, 0.5], // buku catatan CU s8a
  plateDoor: [PLATE_DOOR, 0.9], // piring roti + "Ambil saja." s10
  doorBack: [DOOR_BACK, 0.9], // pintu belakang toko s1
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['rakabaker', 'prop:doorBack'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's2', keys: [K(4.933333333333333, ['rakabaker', 'tole'], 'WS', -20, 6, 40, { track: 6 })] },
  { name: 's3a', keys: [K(10.066666666666666, ['sinta', 'rakabaker'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3b', keys: [K(12.4, ['rakabaker'], 'WS', 25, 6, 40, { track: 6 })] },
  { name: 's4', keys: [K(15.833333333333334, ['rakabaker', 'tole', 'harun'], 'WS', 180, 8, 40, { track: 6 })] },
  { name: 's5', keys: [K(20.966666666666665, ['rakabaker', 'harun'], 'MS', 180, 6, 40, { track: 6 })] },
  { name: 's6a', keys: [K(26.066666666666666, ['harun'], 'MS', 90, 10, 40, { track: 6 })] },
  { name: 's6b', keys: [K(28.4, ['teenraka', 'harun'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(32.4, ['harun', 'tole'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8a', keys: [K(38.2, 'prop:bookCu', 'CU', -10, 35, 40)] },
  { name: 's8b', keys: [K(42.46666666666667, ['kidraka', 'harun'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(49.13333333333333, ['harun', 'tole', 'rakabaker', 'prop:signRoti'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(56.0, 'prop:plateDoor', 'MCU', -10, 20, 40)] },
];
