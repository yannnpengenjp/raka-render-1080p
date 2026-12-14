// "GENERASI ROTI LAPIS" — staging (10 adegan, 60 detik). Naskah #034.
// Beats asli: s1 0.00 s2 5.99 s3 12.88 s4 18.09 s5 21.13 s6 29.99 s7 38.51 s8 40.68 s9 54.42 s10 58.39.
// ZONA: KONTRAKAN x0 (s1,s2,s3,s5), RUMAH ORANG TUA x-14 (s4,s6,s7,s8,s9,s10). Motif tring + angka 312.000 + lapis kue muncul. Ayah = pakudin (peci+kacamata), Ibu = sinta (kerudung oranye), Dina = nayla, Fikri = bima15.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_BANK: V3 = [0.55, 1.5, 6.9];
export const PROP_BAYAR: V3 = [0.55, 1.5, 6.9];
export const PROP_UTAS: V3 = [0.55, 1.5, 6.9];
export const PROP_LAPIS: V3 = [-13.85, 1.2, 6.9];
export const PROP_TELEPON: V3 = [0.55, 1.5, 6.9];
export const PROP_BANK2: V3 = [-13.85, 1.5, 6.9];
export const PROP_TABUNGAN: V3 = [-13.9, 1.5, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), sinta = P('sinta'), pakudin = P('pakudin'), nayla = P('nayla'), bima15 = P('bima15');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: boolean; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: false, props: [] as string[], motif: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK transfer 312 ribu
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'shock']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 80 ? "SIAPA YANG TRANSFER?" : null, cta: false, props: ['bank'], motif: true } };
  if (name === 's2') return { ...B, // LATAR bayar semua kebutuhan
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'tired'], [147, 'talk', 'tired'], [202, 'idle', 'tired']]), talk: lf >= 147 && lf < 202, gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['bayar'], motif: true } };
  if (name === 's3') return { ...B, // MISDIRECT jebakan pinjol
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 70 ? "JEBAKAN PINJOL?" : null, cta: false, props: ['utas'], motif: false } };
  if (name === 's4') return { ...B, // PETUNJUK Ibu bungkus kue Ayah servis
    people: [
      sinta([-14.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-13.85, 1.1, 7.5] }),
      pakudin([-12.95, 0, 7.7], { ry: 180, sit: true, ...seq(lf, [[0, 'think', 'neutral']]), gaze: [-13.85, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['lapis'], motif: true } };
  if (name === 's5') return { ...B, // MISDIRECT telepon nomor asing
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock'], [150, 'idle', 'worried']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 160 ? "NASABAH SIAPA?" : null, cta: false, props: ['telepon'], motif: false } };
  if (name === 's6') return { ...B, // TWIST Ayah Ibu diam-diam kerja
    people: [
      raka([-15.15, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [1, 'talk', 'surprised'], [54, 'idle', 'surprised']]), talk: lf >= 0 && lf < 54, gaze: [-13.85, 1.1, 7.5] }),
      sinta([-13.85, 0, 7.7], { ry: 180, ...seq(lf, [[0, 'present', 'happy'], [58, 'talk', 'happy'], [107, 'present', 'happy']]), talk: lf >= 58 && lf < 107, gaze: [-15.15, 1.1, 7.5] }),
      pakudin([-13.15, 0, 8.35], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-15.15, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['lapis'], motif: true } };
  if (name === 's7') return { ...B, // kenapa selalu 312 ribu
    people: [
      raka([-14.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'point', 'worried'], [1, 'talk', 'worried'], [60, 'point', 'worried']]), talk: lf >= 0 && lf < 60, gaze: [-13.15, 1.1, 7.5] }),
      pakudin([-13.15, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-14.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['bank2'], motif: true } };
  if (name === 's8') return { ...B, // TWIST buku tabungan Raka
    people: [
      pakudin([-15.15, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [193, 'present', 'happy']]), talk: lf >= 0 && lf < 193, gaze: [-13.9, 1.1, 7.5] }),
      sinta([-12.95, 0, 7.7], { ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [198, 'talk', 'happy'], [292, 'idle', 'happy']]), talk: lf >= 198 && lf < 292, gaze: [-15.15, 1.1, 7.5] }),
      raka([-13.9, 0, 8.35], { ry: 180, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-13.9, 1.5, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['tabungan'], motif: true } };
  if (name === 's9') return { ...B, // RESOLUSI pelukan dapur
    people: [
      raka([-14.6, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [114, 'present', 'happy']]), talk: lf >= 0 && lf < 114, gaze: [-13.3, 1.1, 7.5] }),
      sinta([-13.3, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-14.6, 1.1, 7.5] }),
      pakudin([-13.05, 0, 8.35], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-14.6, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['lapis'], motif: true } };
  return { ...B, // PENUTUP makan kue lapis CTA
    people: [
      raka([-15.15, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-13.85, 1.1, 7.5] }),
      sinta([-13.85, 0, 7.7], { ry: 180, sit: true, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-15.15, 1.1, 7.5] }),
      nayla([-13.05, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'bounce', 'happy']]), gaze: [-13.85, 1.1, 7.5] }),
      bima15([-12.45, 0, 8.45], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-13.85, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: true, props: ['lapis'], motif: true } };
};
