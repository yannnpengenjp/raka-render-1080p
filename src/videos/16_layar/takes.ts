// "Ibu dan Layar yang Tak Pernah Mati" — takes (kamera). Pola roti/ojol.
// Aturan: jangan sorot isi layar HP Ibu sebelum s6 — s1/s2 hanya cahaya biru
// + HP di tangan (tanpa isi layar); s3 layar HP Raka (chat Bintang) boleh;
// s6/s7 CU insert layar HP Ibu (pola buku roti s8a). s8b az -20 (flashback).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { DOOR_IBU, PHONE_GAME, PHONE_CHAT, PHONE_BINTANG, PHONE_APP, BOOKS_STACK, PHONE_IBU10, CTA_LAYAR } from './stage';

export const PROPS: Props = {
  doorIbu: [DOOR_IBU, 0.9], // pintu kamar Ibu s1
  phoneGame: [PHONE_GAME, 0.5], // layar gim HP Raka s3
  phoneChat: [PHONE_CHAT, 0.5], // chat Dimas (insert) s4
  phoneBintang: [PHONE_BINTANG, 0.5], // layar HP Ibu: profil Bintang_77 s6
  phoneApp: [PHONE_APP, 0.5], // layar HP Ibu: daftar aplikasi s7
  booksStack: [BOOKS_STACK, 0.5], // tumpukan buku tulis s8a
  phoneIbu: [PHONE_IBU10, 0.5], // HP Raka dewasa: chat Ibu s10
  ctaLayar: [CTA_LAYAR, [0.55, 0.35, 0.1]], // blok CTA s10 (kiri; ikut di-frame agar terbaca)
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['teenraka', 'prop:doorIbu'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's2', keys: [K(6.633333333333333, ['teenraka', 'ibubiru'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(15.566666666666666, ['teenraka', 'prop:phoneGame'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(22.9, ['ibubiru', 'teenraka'], 'WS', -20, 6, 40, { track: 6 })] },
  { name: 's5', keys: [K(30.866666666666667, ['teenraka', 'ibubiru'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(34.46666666666667, ['teenraka', 'ibubiru', 'prop:phoneBintang'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(40.0, ['teenraka', 'ibubiru', 'prop:phoneApp'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8a', keys: [K(42.666666666666664, ['ibubiru', 'teenraka', 'prop:booksStack'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8b', keys: [K(45.833333333333336, ['ibubiru', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(48.96666666666667, ['teenraka', 'ibubiru'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(57.0, ['raka', 'prop:phoneIbu', 'prop:ctaLayar'], 'MS', -20, 4, 40, { track: 6 })] },
];
