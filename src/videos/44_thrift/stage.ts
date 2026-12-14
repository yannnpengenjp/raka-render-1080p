// "JAKET THRIFT BERNAMA" — staging (10 adegan, 60 detik). Naskah #033.
// Beats asli: s1 0.00 s2 5.17 s3 15.17 s4 19.56 s5 24.40 s6 30.10 s7 36.79 s8 39.72 s9 52.90 s10 57.00.
// ZONA: PASAR LOAK x0 (s1,s2,s8 kilas balik,s10), RUMAH x-14 (s3,s4,s5,s6,s7,s9). Motif label R.A. + kancing kuning ting. Pak Bonar = rancher (topi koboi, kumis), Ayah = sopir (sopir angkot).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_JAKET: V3 = [0.35, 1.35, 6.9];
export const PROP_AMPLOP: V3 = [0.55, 1.5, 6.9];
export const PROP_SURAT: V3 = [-13.45, 1.5, 6.9];
export const PROP_TAGIHAN: V3 = [-13.45, 1.5, 6.9];
export const PROP_JAKET2: V3 = [-13.65, 1.35, 6.9];
export const PROP_HALAMAN2: V3 = [0.1, 1.5, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const teenraka = P('teenraka'), rancher = P('rancher'), sopir = P('sopir');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: boolean; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: false, props: [] as string[], motif: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK surat di saku jaket
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock']]), gaze: [0.35, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 70 ? "SURAT DI JAKET BEKAS" : null, cta: false, props: ['jaket', ...(lf >= 90 ? ['amplop'] : [])], motif: true } };
  if (name === 's2') return { ...B, // LATAR lapak Pak Bonar
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [0.9, 1.1, 7.5] }),
      rancher([0.9, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'grin'], [1, 'talk', 'grin'], [111, 'present', 'grin']]), talk: lf >= 0 && lf < 111, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['jaket'], motif: true } };
  if (name === 's3') return { ...B, // MISDIRECT surat 16 tahun lalu
    people: [
      teenraka([-14.95, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-13.45, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 80 ? "KEBETULAN ATAU TAKDIR?" : null, cta: false, props: ['surat'], motif: false } };
  if (name === 's4') return { ...B, // PETUNJUK label R.A. tagihan Ayah
    people: [
      teenraka([-15.05, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'think', 'worried']]), gaze: [-13.45, 1.1, 7.5] }),
      sopir([-13.15, 0, 8.35], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-15.05, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['tagihan'], motif: true } };
  if (name === 's5') return { ...B, // MISDIRECT Raka lain
    people: [
      teenraka([-14.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [-13.45, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['surat'], motif: false } };
  if (name === 's6') return { ...B, // TWIST itu jaket Ayah
    people: [
      teenraka([-14.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock']]), gaze: [-13.1, 1.1, 7.5] }),
      sopir([-13.1, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [1, 'talk', 'sad'], [49, 'idle', 'sad']]), talk: lf >= 0 && lf < 49, gaze: [-13.65, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 90 ? "JAKET AYAH SENDIRI" : null, cta: false, props: ['jaket2'], motif: true } };
  if (name === 's7') return { ...B, // kok bisa sampai ke aku
    people: [
      teenraka([-14.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'surprised'], [1, 'talk', 'surprised'], [83, 'present', 'surprised']]), talk: lf >= 0 && lf < 83, gaze: [-13.1, 1.1, 7.5] }),
      sopir([-13.1, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-13.65, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['jaket2'], motif: false } };
  if (name === 's8') return { ...B, // TWIST kilas balik Ayah titip jaket
    people: [
      sopir([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [1, 'talk', 'worried'], [174, 'present', 'worried']]), talk: lf >= 0 && lf < 174, gaze: [0.9, 1.1, 7.5] }),
      rancher([0.9, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [179, 'talk', 'happy'], [219, 'idle', 'happy']]), talk: lf >= 179 && lf < 219, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['jaket', ...(lf >= 200 ? ['halaman2'] : [])], motif: true } };
  if (name === 's9') return { ...B, // RESOLUSI pakai jaket Ayah
    people: [
      teenraka([-14.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [87, 'present', 'happy']]), talk: lf >= 0 && lf < 87, gaze: [-13.15, 1.1, 7.5] }),
      sopir([-13.15, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [120, 'bounce', 'grin']]), gaze: [-14.85, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['jaket2'], motif: true } };
  return { ...B, // PENUTUP thrift paling mahal CTA
    people: [
      teenraka([-0.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'cheer', 'grin']]), gaze: [0.35, 1.1, 7.5] }),
      sopir([0.95, 0, 7.7], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-0.85, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: true, props: ['jaket'], motif: true } };
};
