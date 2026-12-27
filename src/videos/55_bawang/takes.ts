import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { NAMPAN, POT, KERANJANG, CARD } from './stage';
// PROPS = setengah ukuran ASLI prop di set.tsx (bukan box raksasa): box lama (pot 1.9x1.8,
// nampan 2.5x1.52) memaksa kamera mundur -> tokoh kecil + rumput kosong separuh frame.
export const PROPS: Props = {
  nampan: [NAMPAN, [0.62, 0.38, 0.1]],
  pot: [POT, [0.5, 0.46, 0.15]],
  keranjang: [KERANJANG, [0.39, 0.32, 0.15]],
  card: [CARD, [0.51, 0.51, 0.05]],
  karung: [[1.05, 0.33, 7.2], [0.25, 0.33, 0.12]],
  demo: [[0.2, 2.42, 7.3], [0.46, 0.22, 0.05]],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];
// Kamera gate9: CU tokoh besar di semua adegan, sy POSITIF (tokoh terangkat, kaki ~80% frame,
// rumput foreground <=20%), el rendah 1-2 (bukan menunduk ke rumput). Adegan dua fokus
// (pot RT vs nampan Raka) dipecah 2-3 key dolly mengikuti kalimat VO, bukan satu WS jauh.
export const TAKES: Take[] = [
  // s1 subuh: Raka utuh di tangga + Ibu heran, dua-duanya besar
  { name: 's1', keys: [K(0, ['raka', 'ibutetangga'], 'CU', -5, 1, 38, { track: 6, push: 1.1, sy: 0.08, sx: 0.07 })] },
  // s2: RT tertawa -> pamer pot+karung -> Raka jawab
  { name: 's2', keys: [
    K(316 / 30, ['raka', 'pakrtgaram'], 'MCU', 3, 1, 37, { track: 6, push: 1.08, sy: 0.08, sx: -0.08 }),
    K(15.0, ['pakrtgaram', 'prop:pot'], 'MCU', 10, 2, 37, { track: 6, push: 1.08, sy: -0.2, sx: -0.02, move: 'dolly', dur: 0.8 }),
    K(18.0, ['raka', 'pakrtgaram'], 'MCU', -3, 1, 37, { track: 6, push: 1.1, sy: 0.08, sx: -0.05, move: 'dolly', dur: 0.8 }),
  ] },
  // s3: RT siram pot -> Raka cek jari+siram nampan di tangga -> kontras hijau vs pucat
  { name: 's3', keys: [
    K(597 / 30, ['pakrtgaram', 'prop:pot'], 'MCU', 8, 2, 37, { track: 6, push: 1.08, sy: -0.2, sx: -0.02 }),
    K(23.85, ['raka', 'prop:nampan'], 'CU', -6, 2, 37, { track: 6, push: 1.08, sy: 0.1, sx: 0.02, move: 'dolly', dur: 0.8 }),
    K(29.3, ['raka', 'pakrtgaram'], 'MCU', 4, 1, 37, { track: 6, push: 1.1, sy: 0.15, sx: -0.04, move: 'dolly', dur: 0.8 }),
  ] },
  // s4 hujan: berteduh berdua -> pot tergenang -> Raka cek nampan berpelindung (nampan ikut frame atas)
  { name: 's4', keys: [
    K(983 / 30, ['raka', 'pakrtgaram'], 'MCU', -8, 1, 37, { track: 6, push: 1.08, sy: 0.06, sx: 0.02 }),
    K(34.5, ['pakrtgaram', 'prop:pot'], 'MCU', 10, 2, 37, { track: 6, push: 1.08, sy: -0.2, sx: 0.02, move: 'dolly', dur: 0.8 }),
    K(37.5, ['raka', 'pakrtgaram'], 'MCU', -5, 1, 37, { track: 6, push: 1.1, sy: -0.02, sx: 0.02, move: 'dolly', dur: 0.8 }),
  ] },
  // s5: umbi RT busuk -> panen Raka + Ibu heran
  { name: 's5', keys: [
    K(1346 / 30, ['pakrtgaram', 'prop:pot'], 'MCU', 6, 1, 37, { track: 6, push: 1.08, sy: -0.18, sx: 0.02 }),
    K(48.1, ['raka', 'ibutetangga', 'pakrtgaram'], 'MCU', -6, 1, 37, { track: 6, push: 1.02, sy: 0.06, sx: 0.0, move: 'dolly', dur: 0.8 }),
  ] },
  // s6: Raka MASUK frame utuh di tangga kiri + RT frustrasi pot kanan
  { name: 's6', keys: [K(1661 / 30, ['raka', 'pakrtgaram'], 'MCU', 6, 1, 37, { track: 6, push: 1.1, sy: 0.02, sx: -0.05 })] },
  // s7/s8 kartu reveal di tengah, tokoh rapat ke kartu
  { name: 's7', keys: [K(1979 / 30, ['raka', 'pakrtgaram'], 'CU', -4, 1, 37, { track: 6, push: 1.14, sy: -0.04 })] },
  { name: 's8', keys: [K(2322 / 30, ['raka', 'pakrtgaram'], 'CU', 5, 1, 37, { track: 6, push: 1.14, sy: -0.04 })] },
  // s9 solusi: Raka siram di tangga (gayung di tangan) + RT angguk, kartu 3 kunci kanan-atas
  { name: 's9', keys: [
    K(2651 / 30, ['raka', 'prop:demo'], 'CU', -6, 2, 37, { track: 6, push: 1.06, sy: 0.08, sx: 0.02 }),
    K(93.8, ['raka', 'prop:nampan'], 'CU', -6, 2, 37, { track: 6, push: 1.08, sy: 0.1, sx: 0.02, move: 'dolly', dur: 0.8 }),
    K(97.2, ['raka', 'pakrtgaram'], 'MCU', -4, 1, 37, { track: 6, push: 1.1, sy: 0.04, sx: 0.04, move: 'dolly', dur: 0.8 }),
  ] },
  // s10 senja CTA bertiga rapat
  { name: 's10', keys: [K(2983 / 30, ['raka', 'ibutetangga', 'pakrtgaram'], 'MCU', -4, 1, 38, { track: 6, push: 1.12, sy: -0.03, sx: -0.02 })] },
];
