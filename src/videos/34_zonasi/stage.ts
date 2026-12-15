// "Kurang Tiga Ratus Meter" — staging (10 adegan, 60 detik). Naskah #023.
// Beats asli: s1 0.00 s2 5.94 s3 12.24 s4 17.06 s5 22.43 s6 24.65
// s7 34.47 s8 41.20 s9 52.44 s10 57.70.
// ZONA: KAMAR x0 (s1-s3), GERBANG SMA x-14 (s4, s10), RUMAH PETAK x+14 (s5-s9).
// Motif: nasi uduk daun pisang karet merah + "tuk" garis merah peta.
// Kevin = dion (klimis), Nek Sum = nekijah. Alamat TIDAK ditampilkan jelas.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const LAYAR: V3 = [0.8, 1.3, 6.9];   // layar pengumuman/thread
export const NASI: V3 = [-14.0, 1.25, 6.9]; // bungkus nasi uduk karet merah
export const PINTU: V3 = [14.6, 1.25, 6.6]; // pintu rumah petak

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('teenraka'), kevin = P('dion'), nek = P('nekijah');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; layar: boolean; nasi: boolean; pintu: boolean;
        petunjuk: boolean; cta: boolean };
};
const NOFX = { title: null as string | null, layar: false, nasi: false, pintu: false,
  petunjuk: false, cta: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 21, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK kamar malam: tidak diterima, 1,3 km
    people: [raka([-0.8, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'angry']]), gaze: [0.8, 1.3, 6.9] })],
    fx: { ...NOFX, title: lf >= 60 ? 'TITIP KK? AKU BONGKAR' : null, layar: true } };
  if (name === 's2') return { ...B, // LATAR Kevin terlihat kaya
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'angry'], [140, 'talk', 'angry']]), talk: lf >= 141 && lf < 185, gaze: [0.9, 1.2, 7.5] }),
      kevin([0.9, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'idle', 'smug']]), gaze: [-0.9, 1.2, 7.6] }),
    ],
    fx: { ...NOFX } };
  if (name === 's3') return { ...B, // MISDIRECT thread viral 100 ribu
    people: [raka([-0.8, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'proud'], [70, 'cheer', 'grin']]), gaze: [0.8, 1.3, 6.9] })],
    fx: { ...NOFX, title: lf >= 40 ? 'VIRAL: 100 RIBU VIEWS' : null, layar: true } };
  if (name === 's4') return { ...B, // PETUNJUK gerbang: Nek Sum "bayar nanti"
    people: [
      nek([-14.9, 0, 7.5], { ry: 0, ...seq(lf, [[0, 'talk', 'happy'], [50, 'present', 'happy']]), talk: lf < 46, gaze: [-13.2, 1.2, 7.6] }),
      raka([-13.2, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [90, 'idle', 'worried']]), gaze: [-14.9, 1.1, 7.5] }),
      kevin([-12.3, 0, 8.1], { ry: 180, ...seq(lf, [[0, 'walk', 'neutral']]), pace: 0.4, gaze: [-14.0, 1.2, 7.0] }),
    ],
    fx: { ...NOFX, nasi: true, petunjuk: lf >= 55 } };
  if (name === 's5') return { ...B, // MISDIRECT 2 gang sempit rumah petak
    people: [raka([13.3, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'talk', 'smug']]), talk: lf < 62, gaze: [14.6, 1.25, 6.6] })],
    fx: { ...NOFX, title: lf >= 25 ? 'INI DIA ALAMATNYA' : null, pintu: true } };
  if (name === 's6') return { ...B, // TWIST 1 Kevin memang tinggal di sini
    people: [
      kevin([14.7, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'talk', 'surprised'], [65, 'idle', 'sad']]), talk: lf < 61, gaze: [13.2, 1.2, 7.6] }),
      raka([13.2, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock'], [80, 'idle', 'sad']]), gaze: [14.7, 1.2, 7.5] }),
    ],
    fx: { ...NOFX, pintu: true } };
  if (name === 's7') return { ...B, // SADAR thread menyerang Kevin
    people: [
      kevin([14.7, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'talk', 'sad'], [68, 'slump', 'sad']]), talk: lf < 63, gaze: [13.2, 1.2, 7.6] }),
      raka([13.2, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [14.7, 1.2, 7.5] }),
    ],
    fx: { ...NOFX, pintu: true, layar: false } };
  if (name === 's8') return { ...B, // TWIST 2 Nek Sum nenek Kevin
    people: [
      nek([14.8, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'talk', 'happy'], [140, 'present', 'happy']]), talk: lf < 137, gaze: [13.2, 1.2, 7.6] }),
      raka([13.2, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [145, 'idle', 'sad']]), gaze: [14.8, 1.1, 7.5] }),
      kevin([14.0, 0, 8.2], { ry: 180, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [13.2, 1.2, 7.6] }),
    ],
    fx: { ...NOFX, pintu: true, nasi: true } };
  if (name === 's9') return { ...B, // RESOLUSI video klarifikasi wajah asli
    people: [
      raka([13.6, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf < 154, gaze: [14.8, 1.2, 7.4] }),
      kevin([14.9, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [100, 'idle', 'happy']]), gaze: [13.6, 1.2, 7.6] }),
    ],
    fx: { ...NOFX, pintu: true } };
  return { ...B, // s10 pagi gerbang: bayar nasi uduk pertama + CTA
    people: [
      raka([-13.3, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf < 106, gaze: [-14.9, 1.1, 7.5] }),
      nek([-14.9, 0, 7.5], { ry: 0, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-13.3, 1.2, 7.6] }),
      kevin([-12.5, 0, 7.9], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-13.3, 1.2, 7.6] }),
    ],
    fx: { ...NOFX, nasi: true, cta: true } };
};
