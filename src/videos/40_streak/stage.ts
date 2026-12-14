// "STREAK 365 HARI" — staging (10 adegan, 60 detik). Naskah #029.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_CHAT365: V3 = [0.55, 1.5, 6.9];
export const PROP_RUMAHDIJUAL: V3 = [0.55, 1.5, 6.9];
export const PROP_PESAN: V3 = [0.55, 1.5, 6.9];
export const PROP_UTAS: V3 = [0.55, 1.5, 6.9];
export const PROP_KRAYON: V3 = [0.55, 1.5, 6.9];
export const PROP_CHATLARAS: V3 = [0.55, 1.5, 6.9];
export const PROP_VIDEOCALL: V3 = [0.55, 1.5, 6.9];
export const PROP_KARDUS365: V3 = [0.55, 1.5, 6.9];
export const PROP_SURAT1: V3 = [0.55, 1.5, 6.9];
export const PROP_API366: V3 = [0.55, 1.5, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const bagas = P('bagas'), kidraka = P('kidraka'), mila = P('mila'), streak_juna = P('streak_juna'), teenraka = P('teenraka');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: boolean; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: false, props: [] as string[], motif: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK chat streak 365
    people: [
      teenraka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 97 ? "YANG BALAS ITU SIAPA?" : null, cta: false, props: ["chat365"], motif: true } };
  if (name === 's2') return { ...B, // LATAR kilas balik gelang merah + rumah dijual
    people: [
      kidraka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'bounce', 'happy'], [200, 'talk', 'happy'], [253, 'bounce', 'worried']]), talk: lf >= 200 && lf < 253, gaze: [0.35, 1.1, 7.5] }),
      bagas([0.35, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'bounce', 'happy']]), gaze: [-0.9, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["rumahdijual"], motif: true } };
  if (name === 's3') return { ...B, // MISDIRECT pesan panjang balasan api
    people: [
      teenraka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 61 ? "INI BOT?" : null, cta: false, props: ["pesan"], motif: true } };
  if (name === 's4') return { ...B, // MISDIRECT takut pesan terjadwal
    people: [
      teenraka([-0.7, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'worried'], [80, 'idle', 'sad']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["utas"], motif: true } };
  if (name === 's5') return { ...B, // PETUNJUK krayon + telat 06.03
    people: [
      teenraka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["krayon"], motif: true } };
  if (name === 's6') return { ...B, // TWIST yang balas Laras
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock'], [150, 'idle', 'surprised']]), gaze: [0.85, 1.1, 7.5] }),
      mila([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [1, 'talk', 'worried'], [98, 'idle', 'happy']]), talk: lf >= 1 && lf < 98, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 108 ? "BUKAN JUNA?!" : null, cta: false, props: ["chatlaras"], motif: true } };
  if (name === 's7') return { ...B, // KEBENARAN video call pesantren
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [162, 'talk', 'surprised'], [229, 'idle', 'surprised']]), talk: lf >= 162 && lf < 229, gaze: [0.85, 1.1, 7.5] }),
      mila([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [158, 'present', 'happy']]), talk: lf >= 1 && lf < 158, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["videocall"], motif: true } };
  if (name === 's8') return { ...B, // TWIST Juna pulang bawa 365 surat
    people: [
      teenraka([-1.15, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [170, 'idle', 'happy']]), gaze: [0.45, 1.1, 7.5] }),
      streak_juna([0.35, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [106, 'present', 'happy']]), talk: lf >= 1 && lf < 106, gaze: [-1.15, 1.1, 7.5] }),
      mila([1.22, 0, 7.85], { ry: 180, ...seq(lf, [[0, 'wave', 'happy']]), gaze: [-1.15, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["kardus365"], motif: true } };
  if (name === 's9') return { ...B, // RESOLUSI peluk gelang merah
    people: [
      teenraka([-0.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'happy'], [1, 'talk', 'happy'], [97, 'idle', 'happy']]), talk: lf >= 1 && lf < 97, gaze: [0.55, 1.1, 7.5] }),
      streak_juna([0.55, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-0.85, 1.1, 7.5] }),
      mila([1.22, 0, 7.85], { ry: 180, ...seq(lf, [[0, 'wave', 'happy']]), gaze: [-0.85, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["surat1"], motif: true } };
  return { ...B, // PENUTUP baca surat api 366 CTA
    people: [
      teenraka([-0.9, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [52, 'present', 'happy']]), talk: lf >= 1 && lf < 52, gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: true, props: ["api366"], motif: true } };
};
