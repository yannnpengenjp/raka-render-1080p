// "REKAP TAHUNAN RAKA" — staging (10 adegan, 60 detik). Naskah #028.
// Beats asli: s1 0.00 s2 6.56 s3 12.80 s4 16.79 s5 20.23 s6 26.11 s7 33.70 s8 41.91 s9 53.34 s10 57.00.
// ZONA: RUMAH x0 (s1,s3-s10), TEMAN x-14 (s2). Motif melodi nina bobo + bintang kecil berkedip. Ibu = nadia (kerudung lavender).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_REKAP: V3 = [0.55, 1.5, 6.9];
export const PROP_RIWAYAT: V3 = [0.55, 1.5, 6.9];
export const PROP_TABLET: V3 = [0.35, 1.25, 6.9];
export const PROP_CHAT: V3 = [0.1, 1.55, 6.9];
export const PROP_SHARE: V3 = [0.55, 1.5, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const teenraka = P('teenraka'), teman1 = P('teman1'), teman2 = P('teman2'), nadia = P('nadia'), kidraka = P('kidraka');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: boolean; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: false, props: [] as string[], motif: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK rekap nina bobo
    people: [
      teenraka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock'], [90, 'idle', 'worried']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 75 ? "SIAPA YANG MUTER LAGU INI?" : null, cta: false, props: ['rekap'], motif: true } };
  if (name === 's2') return { ...B, // LATAR teman pamer rekap
    people: [
      teman1([-15.25, 0, 7.7], { ry: 0, ...seq(lf, [[0, 'bounce', 'grin']]), gaze: [-14, 1.1, 7.5] }),
      teenraka([-14, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [1, 'talk', 'worried'], [95, 'idle', 'worried']]), talk: lf >= 0 && lf < 95, gaze: [-15.25, 1.1, 7.5] }),
      teman2([-12.75, 0, 7.7], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-14, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['rekap'], motif: false } };
  if (name === 's3') return { ...B, // MISDIRECT riwayat 01-03 pagi
    people: [
      teenraka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 60 ? "AKUNKU DIRETAS ATAU SESUATU?" : null, cta: false, props: ['riwayat'], motif: true } };
  if (name === 's4') return { ...B, // tablet nyala kabel ke kamar Ibu
    people: [
      teenraka([-1.15, 0, 7.7], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.35, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['tablet'], motif: true } };
  if (name === 's5') return { ...B, // Ibu tidur earphone tersenyum
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [100, 'idle', 'sad']]), gaze: [0.8, 1.1, 7.5] }),
      nadia([0.8, 0, 7.7], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'closed']]), gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['tablet'], motif: true } };
  if (name === 's6') return { ...B, // TWIST suara Raka umur enam
    people: [
      teenraka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock'], [110, 'idle', 'sad']]), gaze: [0.9, 1.1, 7.5] }),
      kidraka([0.9, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'bounce', 'happy'], [1, 'talk', 'happy'], [82, 'bounce', 'happy']]), talk: lf >= 0 && lf < 82, gaze: [-0.9, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 80 ? "ITU SUARAKU" : null, cta: false, props: ['tablet'], motif: true } };
  if (name === 's7') return { ...B, // Ibu bangun mengaku
    people: [
      teenraka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [186, 'talk', 'surprised'], [242, 'idle', 'surprised']]), talk: lf >= 186 && lf < 242, gaze: [0.85, 1.1, 7.5] }),
      nadia([0.85, 0, 7.6], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy'], [1, 'talk', 'happy'], [182, 'idle', 'happy']]), talk: lf >= 0 && lf < 182, gaze: [-0.9, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: [...(lf >= 210 ? ['chat'] : [])], motif: true } };
  if (name === 's8') return { ...B, // TWIST chat ok dan y
    people: [
      teenraka([-1.15, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [0.1, 1.1, 7.5] }),
      nadia([1.3, 0, 7.7], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [1, 'talk', 'sad'], [172, 'idle', 'sad']]), talk: lf >= 0 && lf < 172, gaze: [-1.15, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['chat'], motif: true } };
  if (name === 's9') return { ...B, // RESOLUSI Raka nyanyi buat Ibu
    people: [
      teenraka([-0.85, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy'], [1, 'talk', 'happy'], [97, 'idle', 'happy']]), talk: lf >= 0 && lf < 97, gaze: [0.8, 1.1, 7.5] }),
      nadia([0.8, 0, 7.7], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'closed']]), gaze: [-0.85, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: [], motif: true } };
  return { ...B, // PENUTUP bagikan rekap CTA
    people: [
      teenraka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: true, props: ['share'], motif: true } };
};
