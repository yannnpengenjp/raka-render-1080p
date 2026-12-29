import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { WADAH, KULKAS, KERANJANG, CARD } from './stage';
// PROPS = setengah ukuran ASLI prop di set.tsx (pola gate9 55_bawang): box kecil agar
// kamera CU/MCU tokoh besar, bukan mundur jadi WS rumput kosong.
export const PROPS: Props = {
  wadah: [WADAH, [0.5, 0.31, 0.12]],
  kulkas: [[0.78, 0.98, 6.94], [0.46, 1.02, 0.15]],
  keranjang: [KERANJANG, [0.39, 0.32, 0.15]],
  card: [CARD, [0.51, 0.51, 0.05]],
  demo: [[0.25, 2.02, 7.3], [0.46, 0.22, 0.05]],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];
// Kamera CU/MCU tokoh besar semua adegan (pola gate9 bawang), sy positif, el rendah.
// Adegan dua fokus (wadah Raka vs kulkas RT) dipecah key dolly mengikuti fokus adegan.
export const TAKES: Take[] = [
  // gate9 fix rumput kosong: sy KECIL 0.0-0.06 (sy besar = tokoh naik, rumput makin luas; terverifikasi preview-final2).
  // s1 subuh: Raka jongkok+wadah+Ibu kaget besar, dolly trio saat RT tertawa (9.6dtk)
  { name: 's1', keys: [
    K(0, ['raka', 'ibutetangga', 'prop:wadah'], 'CU', -5, 1, 38, { track: 6, push: 1.12, sy: -0.16, sx: 0.03 }),
    K(9.6, ['raka', 'ibutetangga', 'pakrtgaram'], 'MCU', 3, 1, 38, { track: 6, push: 1.14, sy: -0.08, sx: -0.02, move: 'dolly', dur: 0.8 }),
  ] },
  // s2: RT bangga kulkas terbuka -> trio saat Raka bertanya (23.45dtk)
  { name: 's2', keys: [
    K(471 / 30, ['raka', 'ibutetangga', 'pakrtgaram', 'prop:kulkas'], 'MCU', 5, 1, 37, { track: 6, push: 1.04, sy: -0.14, sx: 0.0 }),
    K(23.45, ['raka', 'ibutetangga', 'pakrtgaram'], 'MCU', -3, 1, 37, { track: 6, push: 1.14, sy: -0.08, sx: 0.0, move: 'dolly', dur: 0.8 }),
  ] },
  // s3: kulkas berkedip RT -> Raka tegur -> Raka catat wadah -> RT punchline
  { name: 's3', keys: [
    K(981 / 30, ['pakrtgaram', 'prop:kulkas'], 'MCU', 7, 2, 37, { track: 6, push: 1.14, sy: 0.00, sx: -0.05 }),
    K(38.09, ['raka', 'pakrtgaram'], 'MCU', -4, 1, 37, { track: 6, push: 1.18, sy: -0.16, sx: 0.0, move: 'dolly', dur: 0.8 }),
    K(39.78, ['raka', 'prop:wadah'], 'CU', -6, 2, 37, { track: 6, push: 1.16, sy: 0.02, sx: 0.02, move: 'dolly', dur: 0.8 }),
    K(42.78, ['raka', 'pakrtgaram'], 'MCU', 4, 1, 37, { track: 6, push: 1.18, sy: 0.05, sx: -0.02, move: 'dolly', dur: 0.8 }),
  ] },
  // s4 hujan padam berteduh trio rapat -> Ibu menahan RT
  { name: 's4', keys: [
    K(1340 / 30, ['raka', 'ibutetangga', 'pakrtgaram'], 'MCU', -5, 1, 37, { track: 6, push: 1.12, sy: -0.16, sx: 0.0 }),
    K(51.47, ['raka', 'ibutetangga', 'pakrtgaram'], 'MCU', 6, 1, 37, { track: 6, push: 1.08, sy: -0.08, sx: -0.04, move: 'dolly', dur: 0.8 }),
  ] },
  // s5: trio catatan+wadah -> Raka+Ibu saat Ibu bertanya aman dimakan
  { name: 's5', keys: [
    K(1725 / 30, ['raka', 'ibutetangga', 'pakrtgaram'], 'MCU', -5, 1, 37, { track: 6, push: 1.12, sy: -0.16, sx: 0.0 }),
    K(66.7, ['raka', 'ibutetangga'], 'CU', -4, 1, 37, { track: 6, push: 1.18, sy: 0.04, sx: 0.02, move: 'dolly', dur: 0.8 }),
  ] },
  // s6: kulkas baru + RT (kulkas digeser kiri di set, tidak kepotong kanan) -> trio punchline
  { name: 's6', keys: [
    K(2146 / 30, ['pakrtgaram', 'prop:kulkas'], 'MCU', 5, 1, 37, { track: 6, push: 1.10, sy: 0.16, sx: -0.08 }),
    K(76.01, ['raka', 'ibutetangga', 'pakrtgaram'], 'MCU', -4, 1, 37, { track: 6, push: 1.12, sy: -0.16, sx: 0.0, move: 'dolly', dur: 0.8 }),
  ] },
  // s7 kartu telur pori+embun, Raka presenter + RT rapat ke kartu
  { name: 's7', keys: [K(2504 / 30, ['raka', 'pakrtgaram'], 'CU', -4, 1, 37, { track: 6, push: 1.20, sy: 0.00 })] },
  // s8 kacamata berembun trio rapat
  { name: 's8', keys: [K(2945 / 30, ['raka', 'ibutetangga', 'pakrtgaram'], 'MCU', -4, 1, 37, { track: 6, push: 1.14, sy: -0.16, sx: 0.0 })] },
  // s9 dapur 3 kunci: Raka + kartu demo -> Raka+RT punchline
  { name: 's9', keys: [
    K(3343 / 30, ['raka', 'prop:demo'], 'CU', -6, 2, 37, { track: 6, push: 1.12, sy: 0.0, sx: 0.02 }),
    K(120.39, ['raka', 'pakrtgaram'], 'MCU', -4, 1, 37, { track: 6, push: 1.14, sy: 0.06, sx: 0.02, move: 'dolly', dur: 0.8 }),
  ] },
  // s10 senja CTA trio rapat, keranjang telur di tangan RT
  { name: 's10', keys: [K(3716 / 30, ['raka', 'ibutetangga', 'pakrtgaram'], 'MCU', -4, 1, 38, { track: 6, push: 1.14, sy: -0.08, sx: -0.02 })] },
];
