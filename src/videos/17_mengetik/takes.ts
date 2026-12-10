// "Sedang Mengetik..." — takes (kamera). Pola roti/ojol/layar.
// Aturan: jangan perlihatkan wajah/nama asli penyiar "Kak Senja" sebelum s8a —
// s5 hanya suara radio (tanpa wajah, tanpa nama di layar); s8a papan nama
// "Kak Senja" pertama kali terlihat. s7 CU Nadia (transisi pengenalan suara).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PHONE_CHAT, BOARD_KELAS, BOOK_NADIA, PHK_LETTER, PHONE_DRAF, MIRROR_POS, NAME_SENJA, BENCH_HALAMAN, PHONE_BALAS } from './stage';

export const PROPS: Props = {
  phoneChat: [PHONE_CHAT, 0.5], // layar retak: chat Nadia s1/s10
  boardKelas: [BOARD_KELAS, 0.6], // papan tulis kelas s2
  bookNadia: [BOOK_NADIA, 0.5], // buku catatan Nadia s4
  phkLetter: [PHK_LETTER, 0.5], // surat PHK s5/s8b
  phoneDraf: [PHONE_DRAF, 0.5], // folder Draf HP Nadia s6
  mirror: [MIRROR_POS, 0.6], // cermin latihan Nadia s8a
  nameSenja: [NAME_SENJA, 0.5], // papan nama "Kak Senja" s8a
  bench: [BENCH_HALAMAN, 0.9], // bangku halaman s9
  phoneBalas: [PHONE_BALAS, 0.5], // chat terkirim + balasan s9
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['teenraka', 'prop:phoneChat'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(6.533333333333333, ['nadiamuda', 'teenraka', 'teman1'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(12.166666666666666, ['dimas', 'teenraka', 'nadiamuda'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(16.833333333333332, ['teenraka', 'nadiamuda', 'prop:bookNadia'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(21.333333333333332, ['raka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(29.533333333333335, ['nadiadew', 'raka', 'prop:phoneDraf'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(39.666666666666664, ['nadiadew', 'raka'], 'CU', -20, 10, 40, { track: 6 })] },
  { name: 's8a', keys: [K(42.43333333333333, ['nadiamuda', 'nadiadew'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8b', keys: [K(48.2, ['raka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(53.63333333333333, ['raka', 'nadiadew', 'prop:phoneBalas'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(57.0, 'prop:phoneChat', 'CU', -10, 35, 40)] },
];
