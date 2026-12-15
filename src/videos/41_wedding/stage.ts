// "STOP THE WEDDING" — staging (10 adegan, 60 detik). Naskah #030.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_PELAMINAN: V3 = [0.55, 1.5, 6.9];
export const PROP_FYP: V3 = [0.55, 1.5, 6.9];
export const PROP_KAFE: V3 = [0.55, 1.5, 6.9];
export const PROP_ISYARAT: V3 = [0.55, 1.5, 6.9];
export const PROP_FOTOBRAM: V3 = [0.55, 1.5, 6.9];
export const PROP_GURU: V3 = [0.55, 1.5, 6.9];
export const PROP_PAKR: V3 = [0.55, 1.5, 6.9];
export const PROP_PINTUAYAH: V3 = [0.55, 1.5, 6.9];
export const PROP_KELUARGA: V3 = [0.55, 1.5, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const nekijah = P('nekijah'), raka = P('raka'), wanita = P('wanita'), wedding_ayah = P('wedding_ayah'), wedding_bram = P('wedding_bram'), wedding_laras = P('wedding_laras');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: boolean; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: false, props: [] as string[], motif: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK Raka teriak STOP di pelaminan
    people: [
      raka([-1.05, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'angry'], [1, 'talk', 'angry'], [19, 'present', 'angry']]), talk: lf >= 1 && lf < 19, gaze: [0.65, 1.1, 7.5] }),
      wedding_laras([0.35, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'shock']]), gaze: [-1.05, 1.1, 7.5] }),
      wedding_bram([1.1, 0, 7.85], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-1.05, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 79 ? "STOP THE WEDDING" : null, cta: false, props: ["pelaminan"], motif: true } };
  if (name === 's2') return { ...B, // LATAR FYP + Bram telepon diam-diam
    people: [
      raka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.85, 1.1, 7.5] }),
      wedding_bram([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [1.4, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["fyp"], motif: true } };
  if (name === 's3') return { ...B, // MISDIRECT Bram + perempuan + amplop
    people: [
      raka([-1.15, 0, 7.85], { ry: 0, ...seq(lf, [[0, 'idle', 'angry']]), gaze: [0.55, 1.1, 7.5] }),
      wedding_bram([0.15, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [1.0, 1.1, 7.5] }),
      wanita([1.0, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [0.15, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 65 ? "CALON KAKAK IPARKU SELINGKUH?" : null, cta: false, props: ["kafe"], motif: true } };
  if (name === 's4') return { ...B, // PETUNJUK isyarat + topi batik
    people: [
      raka([-1.05, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.35, 1.1, 7.5] }),
      nekijah([0.35, 0, 7.6], { ry: 180, sit: true, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-1.05, 1.1, 7.5] }),
      wedding_bram([1.05, 0, 7.85], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [0.35, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["isyarat"], motif: true } };
  if (name === 's5') return { ...B, // PELAMINAN Raka tuduh Bram jalan ke Nenek
    people: [
      raka([-1.05, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'angry'], [1, 'talk', 'angry'], [74, 'present', 'surprised']]), talk: lf >= 1 && lf < 74, gaze: [0.65, 1.1, 7.5] }),
      wedding_bram([0.35, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [1.1, 1.1, 7.5] }),
      nekijah([1.1, 0, 7.85], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-1.05, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["fotobram"], motif: true } };
  if (name === 's6') return { ...B, // TWIST Bram isyarat minta restu Nenek
    people: [
      raka([-1.05, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock'], [173, 'idle', 'sad']]), gaze: [0.65, 1.1, 7.5] }),
      wedding_bram([0.35, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [1.1, 1.1, 7.5] }),
      nekijah([1.1, 0, 7.85], { ry: 180, sit: true, ...seq(lf, [[0, 'present', 'happy']]), gaze: [0.35, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 74 ? "DIA BELAJAR DEMI NENEK" : null, cta: false, props: ["guru"], motif: true } };
  if (name === 's7') return { ...B, // PERTANYAAN Pak R siapa
    people: [
      raka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [1, 'talk', 'worried'], [51, 'idle', 'worried']]), talk: lf >= 1 && lf < 51, gaze: [0.85, 1.1, 7.5] }),
      wedding_bram([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'smirk'], [55, 'talk', 'smirk'], [138, 'idle', 'smirk']]), talk: lf >= 55 && lf < 138, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["pakr"], motif: true } };
  if (name === 's8') return { ...B, // TWIST Ayah datang jadi wali nikah
    people: [
      raka([-1.1, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock'], [188, 'idle', 'sad']]), gaze: [0.9, 1.1, 7.5] }),
      wedding_laras([-0.25, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [0.9, 1.1, 7.5] }),
      wedding_bram([0.45, 0, 7.85], { ry: 180, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [93, 'present', 'happy']]), talk: lf >= 1 && lf < 93, gaze: [-1.1, 1.1, 7.5] }),
      wedding_ayah([1.15, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [98, 'talk', 'sad'], [158, 'idle', 'sad']]), talk: lf >= 98 && lf < 158, gaze: [-1.1, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 148 ? "PAK R = AYAH" : null, cta: false, props: ["pintuayah"], motif: true } };
  if (name === 's9') return { ...B, // RESOLUSI silakan Yah nggak jadi stop
    people: [
      raka([-1.0, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [54, 'present', 'happy']]), talk: lf >= 1 && lf < 54, gaze: [0.9, 1.1, 7.5] }),
      wedding_ayah([0.35, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-1.0, 1.1, 7.5] }),
      wedding_laras([1.05, 0, 7.85], { ry: 180, ...seq(lf, [[0, 'bounce', 'happy']]), gaze: [-1.0, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["keluarga"], motif: true } };
  return { ...B, // PENUTUP foto keluarga isyarat sayang CTA
    people: [
      nekijah([-1.15, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'present', 'happy']]), gaze: [0.2, 1.1, 7.5] }),
      wedding_laras([-0.45, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [0.2, 1.1, 7.5] }),
      wedding_bram([0.25, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-0.45, 1.1, 7.5] }),
      raka([0.95, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy'], [113, 'talk', 'happy'], [172, 'present', 'happy']]), talk: lf >= 113 && lf < 172, gaze: [-0.45, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: true, props: ["keluarga"], motif: true } };
};
