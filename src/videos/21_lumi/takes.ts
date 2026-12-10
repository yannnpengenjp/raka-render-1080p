// "Lumi yang Mengetik Pelan" — takes (kamera). Pola pemenang (09_pemenang) + roti (11_roti).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL — lihat
// penjelasan di takes.ts 10_pesan (clamp kamera mendarat 1 frame di bawah batas).
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PHONE_LUMI, PHONE_AYAH, BOOK_BACA, CARD_KELAS, PLATE_TELUR } from './stage';

export const PROPS: Props = {
  phoneLumi: [PHONE_LUMI, 0.5], // HP chat Lumi s1/s3/s5/s10
  phoneAyah: [PHONE_AYAH, 0.5], // HP di kasur Ayah s6/s7/s8b
  bookBaca: [BOOK_BACA, 0.5], // buku tulis cokelat s8a/s9
  cardKelas: [CARD_KELAS, 0.4], // kartu "KELAS BACA MALAM" s8a
  plateTelur: [PLATE_TELUR, 0.5], // telur ceplok s3
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['teenraka', 'prop:phoneLumi'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(5.633333333333333, ['ayahtruk', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(10.1, ['teenraka', 'prop:phoneLumi'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(20.633333333333333, ['bima15', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(29.166666666666668, ['teenraka', 'prop:phoneLumi'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(33.666666666666664, ['teenraka', 'ayahtruk'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(37.63333333333333, ['teenraka', 'ayahtruk', 'prop:phoneAyah'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8a', keys: [K(42.8, ['ayahtruk', 'teenraka', 'prop:bookBaca'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8b', keys: [K(47.96666666666667, ['ayahtruk'], 'MS', -20, 4, 40, { track: 6 })] }, // HP s8b di tangan Ayah (SetAfter), bukan prop x0
  { name: 's9', keys: [K(54.0, ['ayahtruk', 'teenraka', 'prop:bookBaca'], 'MS', -20, 4, 40, { track: 6, smooth: 0 })] }, // at = 1620/30 = 54.0 (bukan 54.0333 — take 1 frame lewat batas staging s9 memicu CROP s8b f1616-1620); smooth 0 = snap loncat zona x+14->x0
  { name: 's10', keys: [K(57.6, 'prop:phoneLumi', 'CU', -10, 35, 40)] },
];
