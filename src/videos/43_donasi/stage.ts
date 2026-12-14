// "DONASI NENEK KUE" — staging (10 adegan, 60 detik). Naskah #032.
// Beats asli: s1 0.00 s2 5.98 s3 13.48 s4 18.18 s5 21.43 s6 29.30 s7 36.04 s8 39.60 s9 47.63 s10 53.69.
// ZONA: KAMAR RAKA x0 (s1,s2,s6,s7,s9), RUMAH NEK IJAH x-14 (s3,s4,s5,s8,s10). Motif tampah + plok klepon, tetesan gula emas. Nek Ijah = nekijah (sudah ada), Pak RT = pakrt.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_VIRAL: V3 = [0.55, 1.5, 6.9];
export const PROP_KOMENTAR: V3 = [0.55, 1.5, 6.9];
export const PROP_TAMPAH: V3 = [-13.85, 1.15, 6.9];
export const PROP_ZOOM: V3 = [-13.45, 1.5, 6.9];
export const PROP_AKUN: V3 = [0.55, 1.5, 6.9];
export const PROP_ZOOM2: V3 = [0.55, 1.5, 6.9];
export const PROP_FOLDER: V3 = [0.55, 1.5, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), nekijah = P('nekijah'), murid = P('murid'), wulan = P('wulan'), tole = P('tole');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: boolean; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: false, props: [] as string[], motif: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK donasi 100 juta
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock'], [90, 'idle', 'angry']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 75 ? "DONASI 100 JUTA BUAT SIAPA?" : null, cta: false, props: ['viral'], motif: true } };
  if (name === 's2') return { ...B, // LATAR komentar donasi
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [163, 'talk', 'worried'], [220, 'idle', 'worried']]), talk: lf >= 163 && lf < 220, gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['komentar'], motif: true } };
  if (name === 's3') return { ...B, // MISDIRECT rumah atap bocor
    people: [
      raka([-15.05, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'angry']]), gaze: [-13.15, 1.1, 7.5] }),
      nekijah([-13.15, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-15.05, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 60 ? "NENEK INI PENIPU?" : null, cta: false, props: ['tampah'], motif: true } };
  if (name === 's4') return { ...B, // PETUNJUK zoom sudut video
    people: [
      raka([-14.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'think', 'worried']]), gaze: [-13.45, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['zoom'], motif: true } };
  if (name === 's5') return { ...B, // tanya langsung Nek Ijah
    people: [
      raka([-14.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [1, 'talk', 'worried'], [61, 'idle', 'worried']]), talk: lf >= 0 && lf < 61, gaze: [-13.15, 1.1, 7.5] }),
      nekijah([-13.15, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy'], [65, 'talk', 'happy'], [137, 'present', 'happy']]), talk: lf >= 65 && lf < 137, gaze: [-14.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 120 ? "NENEK NGGAK DAPAT SEPESER PUN" : null, cta: false, props: ['tampah'], motif: true } };
  if (name === 's6') return { ...B, // TWIST akun donasi bodong
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'angry']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 70 ? "DONASI BODONG" : null, cta: false, props: ['akun'], motif: true } };
  if (name === 's7') return { ...B, // sudut jendela kamarku
    people: [
      raka([-0.6, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock'], [1, 'talk', 'shock'], [36, 'idle', 'shock']]), talk: lf >= 0 && lf < 36, gaze: [-2.05, 1.55, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['zoom2'], motif: false } };
  if (name === 's8') return { ...B, // TWIST video asliku kue gratis
    people: [
      nekijah([-13.9, 0, 7.7], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-15.1, 1.1, 7.5] }),
      murid([-15.15, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'bounce', 'grin']]), gaze: [-13.9, 1.1, 7.5] }),
      wulan([-13.22, 0, 8.35], { ry: 180, ...seq(lf, [[0, 'bounce', 'happy']]), gaze: [-13.9, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['tampah'], motif: true } };
  if (name === 's9') return { ...B, // RESOLUSI upload asli + Pak RT
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'proud'], [1, 'talk', 'proud'], [177, 'present', 'proud']]), talk: lf >= 0 && lf < 177, gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['folder'], motif: false } };
  return { ...B, // PENUTUP antre kue gratis CTA
    people: [
      nekijah([-13.9, 0, 7.7], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-15.15, 1.1, 7.5] }),
      raka([-15.15, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-13.9, 1.1, 7.5] }),
      tole([-13.22, 0, 8.35], { ry: 180, ...seq(lf, [[0, 'bounce', 'grin']]), gaze: [-13.9, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: true, props: ['tampah'], motif: true } };
};
