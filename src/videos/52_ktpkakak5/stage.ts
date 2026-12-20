// EP52 "GARA-GARA KAKAK, AKU GAGAL KERJA" (Part 5) — staging lf kata
// HP Raka hijau selalu tangan kanan. Geleng/angguk kepala saja badan diam.
// Keringat HANYA Raka syok s4/s6/s10 ±1 dtk. Air mata ber-beat set.tsx TANPA
// keringat. Anti-tenggelam badan utuh, bayi di dada istri s5.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
export const PROP_CARD: V3 = [0.3, 1.78, 7.0];
export const PROP_TOP: V3 = [0, 2.0, 7.0];
export const PROP_DOOR: V3 = [0.4, 0.92, 7.2];
const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), ibraka = P('ibraka'), kakdimas = P('kakdimas'),
  istridimas = P('istridimas'), hr = P('wanita');
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: number; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: 0, props: [] as string[], motif: false };
export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 3, nStoryCars: 0 };
  if (name === 's1') return { ...B,
    people: [
      raka([-0.55, 0, 7.25], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [145, 'shock', 'shock'], [130, 'present', 'sad']]), talk: lf < 210, gaze: [0.3, 1.5, 7.0] }),
      ibraka([0.58, 0, 7.1], { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [90, 'shakeHead', 'shock'], [150, 'slump', 'sad']]), gaze: [-0.2, 1.2, 7.2] }),
    ], fx: { ...NOFX, title: lf >= 12 ? 'GAJI 7 JUTA, BATAL?!' : null } };
  if (name === 's2') return { ...B,
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'surprised'], [60, 'present', 'happy'], [150, 'idle', 'happy']]), talk: lf < 145, gaze: [0.3, 1.5, 7.0] }),
      ibraka([0.58, 0, 7.1], { ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [145, 'talk', 'happy']]), talk: lf >= 145, gaze: [-0.52, 1.0, 7.25] }),
    ], fx: { ...NOFX, title: lf >= 60 ? 'NILAIKU TERTINGGI' : null } };
  if (name === 's3') return { ...B,
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [50, 'present', 'happy']]), talk: lf >= 165, gaze: [0.55, 1.0, 7.15] }),
      hr([0.55, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'talk', 'happy'], [130, 'idle', 'happy']]), talk: lf < 165, gaze: [-0.52, 1.0, 7.2] }),
    ], fx: { ...NOFX, title: lf >= 50 ? 'LOLOS! GAJI 7 JUTA' : null } };
  if (name === 's4') return { ...B,
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [70, 'shock', 'shock'], [120, 'present', 'sad'], [300, 'slump', 'sad']]), talk: lf >= 165 && lf < 300, sweat: lf >= 70 && lf < 100, gaze: [0.3, 1.5, 7.0] }),
      hr([0.55, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'talk', 'worried'], [165, 'shakeHead', 'sad'], [300, 'talk', 'sad']]), talk: lf < 165 || lf >= 300, gaze: [-0.52, 1.0, 7.2] }),
    ], fx: { ...NOFX, title: lf >= 150 ? 'ITU BUKAN UTANGKU!' : null } };
  if (name === 's5') return { ...B,
    people: lf < 175 ? [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'crouch', 'sad'], [120, 'present', 'sad']]), talk: lf < 170, gaze: [0.3, 1.4, 7.0] }),
      ibraka([0.58, 0, 7.1], { ry: 180, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [-0.2, 1.0, 7.2] }),
    ] : [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[175, 'present', 'worried'], [275, 'slump', 'sad']]), talk: lf >= 275, gaze: [0.3, 1.5, 7.0] }),
      istridimas([0.58, 0, 7.1], { ry: 180, ...seq(lf, [[175, 'talk', 'sad']]), talk: lf < 275, gaze: [-0.52, 1.0, 7.2] }),
    ], fx: { ...NOFX, title: lf >= 175 ? 'SUSU BAYI HABIS' : lf >= 120 ? 'SALDO 47 RIBU' : null } };
  if (name === 's6') return { ...B,
    people: [
      raka([-0.58, 0, 7.25], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [55, 'shock', 'shock'], [100, 'present', 'sad']]), talk: lf < 150, sweat: lf >= 55 && lf < 85, gaze: [0.55, 1.0, 7.15] }),
      kakdimas([0.55, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'slump', 'sad'], [150, 'crouch', 'sad']]), talk: lf >= 150, gaze: [-0.58, 0.9, 7.25] }),
    ], fx: { ...NOFX, title: lf >= 55 ? 'KAKAK PULANG?!' : null } };
  if (name === 's7') return { ...B,
    people: [
      kakdimas([-0.58, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'crouch', 'sad']]), talk: lf < 85, gaze: [0.55, 1.0, 7.15] }),
      ibraka([0.55, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [85, 'shakeHead', 'sad']]), talk: lf >= 85, gaze: [-0.58, 0.9, 7.2] }),
    ], fx: { ...NOFX, title: lf >= 85 ? 'NAMA IBU JUGA DIPAKAI' : 'JANJI LAGI?!' } };
  if (name === 's8') return { ...B,
    people: [
      raka([-0.58, 0, 7.25], { ry: 0, ...seq(lf, [[0, 'present', 'sad'], [70, 'present', 'worried']]), talk: lf < 200, gaze: [0.55, 0.9, 7.15] }),
      kakdimas([0.55, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'crouch', 'sad'], [140, 'crouch', 'worried']]), gaze: [0.1, 0.8, 7.3] }),
    ], fx: { ...NOFX, title: lf >= 95 ? 'SYARATKU: NGAKU TERTULIS!' : null } };
  if (name === 's9') return { ...B,
    people: [
      kakdimas([-0.66, 0, 7.15], { ry: 0, ...seq(lf, [[0, 'crouch', 'sad'], [40, 'nodHead', 'sad']]), talk: lf < 80, gaze: [0.2, 1.0, 7.2] }),
      raka([0.05, 0, 7.3], { ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [165, 'present', 'happy']]), talk: lf >= 165, gaze: [-0.66, 0.9, 7.15] }),
      ibraka([0.68, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [80, 'present', 'worried'], [165, 'present', 'happy']]), talk: lf >= 80 && lf < 165, gaze: [-0.66, 0.9, 7.15] }),
    ], fx: { ...NOFX, title: lf >= 120 ? 'IBU MEMBELAKU!' : null } };
  return { ...B,
    people: [
      ibraka([-0.62, 0, 7.1], { ry: 0, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [0, 1.1, 7.2] }),
      raka([0, 0, 7.3], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [145, 'shock', 'shock'], [180, 'present', 'sad']]), talk: lf < 280, sweat: lf >= 145 && lf < 175, gaze: [0.3, 1.5, 7.0] }),
      kakdimas([0.74, 0, 7.1], { ry: 180, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [0, 0.9, 7.2] }),
    ], fx: { ...NOFX, cta: lf >= 250 ? 2 : lf >= 200 ? 1 : 0 } };
};
