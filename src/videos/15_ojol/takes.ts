// "Ojol Malaikat" — takes (kamera). Pola pemenang (09_pemenang) + roti (11_roti).
// Aturan: kamera tidak pernah menyorot wajah sang ojol sebelum s7b — s1/s2/s6
// ayahojol view 'back' (pola Harun roti s4/s5); s1/s2/s6/s10 az 180 (kamera di
// sisi -z, melihat punggung ojol + fasad jauh sebagai latar). PERINGATAN: az -20
// DILARANG di GERBANG — kamera az -20 mendarat di z 12.6-19.1, DI BALIK fasad
// jauh (z 12.5), sehingga frame s2/s6/s10 kosong total (ditemukan 10 Des saat
// cek contact sheet; gates TIDAK menangkapnya — gates tidak memeriksa subjek
// terlihat di frame). s7a az 90 (samping, sisi helm + stiker bintang);
// s7b az 90 (wajah darso 3/4, pola Harun roti s6a).
// Nilai `at` = SHOT_START/30 (batas staging), BUKAN SHOT_REAL — lihat
// penjelasan di takes.ts 10_pesan (clamp kamera mendarat 1 frame di bawah batas).
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { MOTOR_POS, SCREEN_AULA, BENCH_RT, TRASH_POS } from './stage';

export const PROPS: Props = {
  motor: [MOTOR_POS, 0.9], // motor tua Ayah s1/s2/s6/s7a/s7b/s10
  screenAula: [SCREEN_AULA, 0.6], // layar besar aula s5/s9
  benchRt: [BENCH_RT, 0.9], // bangku pos ronda s8a
  trash: [TRASH_POS, 0.9], // tong sampah + jaket oranye s3
};

export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['ayahojol', 'teenraka', 'murid'], 'WS', 180, 8, 40, { track: 6 })] },
  { name: 's2', keys: [K(7.133333333333333, ['ayahojol', 'teenraka'], 'MS', 180, 6, 40, { track: 6 })] },
  { name: 's3', keys: [K(13.533333333333333, ['darso', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(15.833333333333334, ['darso', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(19.833333333333332, ['dion', 'teenraka', 'teman1', 'teman2'], 'WS', -20, 6, 40, { track: 6 })] },
  { name: 's6', keys: [K(30.266666666666666, ['teenraka', 'ayahojol'], 'WS', 180, 6, 40, { track: 6 })] },
  { name: 's7a', keys: [K(34.63333333333333, ['ayahojol', 'teenraka'], 'MS', 90, 10, 40, { track: 6 })] },
  { name: 's7b', keys: [K(36.7, ['darso', 'teenraka'], 'MS', 90, 10, 40, { track: 6 })] },
  { name: 's8a', keys: [K(39.36666666666667, ['pakrt', 'teenraka'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8b', keys: [K(44.2, ['darso'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(48.56666666666667, ['teenraka', 'dion', 'teman1', 'teman2', 'prop:screenAula'], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(56.7, ['ayahojol', 'teenraka'], 'MS', 180, 6, 40, { track: 6 })] },
];
