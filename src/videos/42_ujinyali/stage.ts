// "UJI NYALI RUMAH KOSONG" — staging (10 adegan, 60 detik). Naskah #031.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_LIVE: V3 = [0.55, 1.5, 6.9];
export const PROP_FYP: V3 = [0.55, 1.5, 6.9];
export const PROP_LORONG: V3 = [0.55, 1.5, 6.9];
export const PROP_TEKO: V3 = [0.55, 1.5, 6.9];
export const PROP_SAPU: V3 = [0.55, 1.5, 6.9];
export const PROP_MATILIVE: V3 = [0.55, 1.5, 6.9];
export const PROP_KUSEN: V3 = [0.55, 1.5, 6.9];
export const PROP_FOTO: V3 = [0.55, 1.5, 6.9];
export const PROP_HALAMAN: V3 = [0.55, 1.5, 6.9];
export const PROP_GARIS17: V3 = [0.55, 1.5, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const ibraka = P('ibraka'), nayla = P('nayla'), teenraka = P('teenraka'), ujinyali_gilbert = P('ujinyali_gilbert'), ujinyali_mbok = P('ujinyali_mbok');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: boolean; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: false, props: [] as string[], motif: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK live ada di belakangmu
    people: [
      teenraka([-0.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock']]), gaze: [0.55, 1.1, 7.5] }),
      nayla([0.85, 0, 7.85], { ry: 180, ...seq(lf, [[0, 'present', 'worried']]), gaze: [-0.85, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 68 ? "JANGAN NENGOK!" : null, cta: false, props: ["live"], motif: true } };
  if (name === 's2') return { ...B, // LATAR sore FYP uji nyali Gilbert gemetar
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'smug'], [154, 'talk', 'smug'], [219, 'present', 'smug']]), talk: lf >= 154 && lf < 219, gaze: [0.85, 1.1, 7.5] }),
      ujinyali_gilbert([0.35, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [223, 'talk', 'worried'], [297, 'idle', 'worried']]), talk: lf >= 223 && lf < 297, gaze: [-0.95, 1.1, 7.5] }),
      nayla([1.15, 0, 7.85], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["fyp"], motif: true } };
  if (name === 's3') return { ...B, // MISDIRECT sosok rambut putih lorong
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.85, 1.1, 7.5] }),
      ujinyali_mbok([0.85, 0, 7.3], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 65 ? "HANTU PENJAGA RUMAH?" : null, cta: false, props: ["lorong"], motif: true } };
  if (name === 's4') return { ...B, // PETUNJUK lantai bersih teh hangat
    people: [
      teenraka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["teko"], motif: true } };
  if (name === 's5') return { ...B, // MISDIRECT Mbok angkat sapu lidi
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock']]), gaze: [0.85, 1.1, 7.5] }),
      ujinyali_mbok([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'angry'], [1, 'talk', 'angry'], [56, 'present', 'worried']]), talk: lf >= 1 && lf < 56, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 27 ? "DIA NYATA!" : null, cta: false, props: ["sapu"], motif: true } };
  if (name === 's6') return { ...B, // TWIST nenek tinggal sendirian live dimatikan
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [0.85, 1.1, 7.5] }),
      ujinyali_mbok([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [1, 'talk', 'sad'], [86, 'idle', 'sad']]), talk: lf >= 1 && lf < 86, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 123 ? "LIVE DIHENTIKAN" : null, cta: false, props: ["matilive"], motif: true } };
  if (name === 's7') return { ...B, // PETUNJUK kusen R 2 tahun
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [150, 'idle', 'sad']]), gaze: [0.55, 1.1, 7.5] }),
      ujinyali_mbok([0.95, 0, 7.85], { ry: 180, ...seq(lf, [[0, 'present', 'sad'], [1, 'talk', 'sad'], [155, 'present', 'sad']]), talk: lf >= 1 && lf < 155, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["kusen"], motif: true } };
  if (name === 's8') return { ...B, // TWIST foto Raka dan Mbok Den Raka
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [260, 'idle', 'happy']]), gaze: [0.85, 1.1, 7.5] }),
      ujinyali_mbok([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [112, 'present', 'happy']]), talk: lf >= 1 && lf < 112, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 140 ? "RUMAH PERTAMAKU" : null, cta: false, props: ["foto"], motif: true } };
  if (name === 's9') return { ...B, // RESOLUSI pagi bersihkan halaman Ibu peluk Mbok
    people: [
      teenraka([-1.05, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [105, 'present', 'happy']]), talk: lf >= 1 && lf < 105, gaze: [0.45, 1.1, 7.5] }),
      ujinyali_mbok([0.15, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-1.05, 1.1, 7.5] }),
      ibraka([0.95, 0, 7.85], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [0.15, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["halaman"], motif: true } };
  return { ...B, // PENUTUP garis R 17 tahun CTA
    people: [
      teenraka([-0.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [102, 'talk', 'happy'], [171, 'present', 'happy']]), talk: lf >= 102 && lf < 171, gaze: [0.75, 1.1, 7.5] }),
      ujinyali_mbok([0.75, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-0.85, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: true, props: ["garis17"], motif: true } };
};
