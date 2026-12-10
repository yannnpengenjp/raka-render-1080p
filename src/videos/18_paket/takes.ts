// "Paket Tanpa Pengirim" — takes (kamera). Pola pemenang (09_pemenang) + roti (11_roti).
// Aturan: wajah kurir TIDAK PERNAH terlihat sebelum s8a — s4 kurir pakai
// view:'back' (rig memaksa render punggung apa pun posisi kamera), jadi kamera
// az -20 normal; dinding rumah tetap utuh (pelajaran roti: az 180 menaruh
// kamera di balik dinding z 5 -> OCCL x384). s8a az -20: kurir punggung di awal
// beat, Ibu menghadap Raka setelah lf 54 (swap model di stage).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL — lihat
// penjelasan di takes.ts 10_pesan (clamp kamera mendarat 1 frame di bawah batas).
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PACK_STACK, PHONE_CU, BOOK_LACI, MOTOR_POS } from './stage';

export const PROPS: Props = {
  packStack: [PACK_STACK, 0.6], // tumpukan paket berlakban biru s1/s4/s5/s10
  phoneCu: [PHONE_CU, 0.5], // layar HP keranjang belanja s2/s9
  bookLaci: [BOOK_LACI, 0.5], // buku catatan + lakban biru s7
  motor: [MOTOR_POS, 0.9], // motor bebek tua penuh paket s8b
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['teenraka', 'prop:packStack'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's2', keys: [K(6.966666666666667, ['teenraka', 'ibupaket', 'prop:phoneCu'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(13.366666666666667, ['teenraka', 'dodi', 'nadiamuda'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(21.966666666666665, ['kurir', 'teenraka'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's5', keys: [K(25.166666666666668, ['teenraka', 'prop:packStack'], 'MS', -20, 6, 40, { track: 6 })] },
  { name: 's6', keys: [K(28.166666666666668, ['teenraka', 'mbakkasir'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(36.3, ['teenraka', 'prop:bookLaci'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8a', keys: [K(41.5, ['kurir', 'ibupaket', 'teenraka'], 'MS', -20, 6, 40, { track: 6 })] }, // target kurir+ibu sekaligus: sebelum lf54 kurir ada, sesudahnya ibu ada (posisi sama) — jumlah subjek tetap 2, framing stabil (sebelumnya: kurir hilang -> kamera runtuh ke wajah Raka)
  { name: 's8b', keys: [K(48.5, ['ibupaket', 'prop:motor'], 'WS', -20, 6, 40, { track: 6 })] },
  { name: 's9', keys: [K(53.76666666666667, ['teenraka', 'prop:phoneCu'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(57.5, ['raka', 'prop:packStack'], 'MS', -20, 6, 40, { track: 6 })] },
];
