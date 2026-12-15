// "IBU KIRIM UANG, PADAHAL HP-NYA DI TANGANKU" — staging (10 adegan, 60 detik).
// Standar baru: Raka BESAR di frame, ekspresi terbaca, satu aksi + satu benda
// penting (HP/notifikasi BESAR) per adegan, background bersih, Raka tidak
// menatap kamera. s1-s6 kamar malam biru, s7-s10 dapur hangat.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// Kartu HP besar di kanan frame (pusat prop untuk framing kamera).
export const PROP_HP1: V3 = [0.68, 1.55, 6.9];
export const PROP_HP2: V3 = [0.68, 1.55, 6.9];
export const PROP_HP3: V3 = [0.68, 1.55, 6.9];
export const PROP_CHAT: V3 = [0.68, 1.55, 6.9];
export const PROP_HP5: V3 = [0.68, 1.55, 6.9];
export const PROP_PINTU: V3 = [0.3, 1.95, 6.9];
export const PROP_HP7: V3 = [0.1, 2.15, 6.9];
export const PROP_TEH: V3 = [0.05, 2.15, 6.9];
export const PROP_HP9: V3 = [0.1, 2.15, 6.9];
export const PROP_HP10: V3 = [1.15, 1.6, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), ibraka = P('ibraka'), darso = P('darso');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: boolean; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: false, props: [] as string[], motif: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 3, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK: transfer dari Ibu, HP Ibu di tangan Raka, Ibu tidur di sebelah
    people: [
      raka([-0.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'shock']]), gaze: [0.68, 1.5, 6.9] }),
      ibraka([1.25, 0, 7.9], { ry: 180, sit: true, ...seq(lf, [[0, 'slump', 'closed']]), gaze: [1.25, 0.8, 7.9] }),
    ],
    fx: { ...NOFX, title: lf >= 12 ? "HP IBU DI TANGANKU?!" : null, props: ["hp1"], motif: true } };
  if (name === 's2') return { ...B, // Rp3.030 + "Jangan begadang." + jam 03.03
    people: [
      raka([-0.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'surprised'], [80, 'idle', 'worried']]), gaze: [0.68, 1.5, 6.9] }),
    ],
    fx: { ...NOFX, props: ["hp2"], motif: true } };
  if (name === 's3') return { ...B, // piring kosong + "Makan dulu, baru mikir."
    people: [
      raka([-0.85, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'slump', 'tired'], [75, 'present', 'surprised']]), gaze: [0.68, 1.5, 6.9] }),
    ],
    fx: { ...NOFX, props: ["hp3"], motif: true } };
  if (name === 's4') return { ...B, // chat teman ditimpa notifikasi transfer
    people: [
      raka([-0.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [60, 'present', 'surprised']]), gaze: [0.68, 1.5, 6.9] }),
    ],
    fx: { ...NOFX, props: ["chat"], motif: true } };
  if (name === 's5') return { ...B, // HP Ibu dimatikan, uang tetap masuk
    people: [
      raka([-0.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [85, 'idle', 'shock']]), gaze: [0.68, 1.5, 6.9] }),
    ],
    fx: { ...NOFX, title: lf >= 95 ? "HP IBU MATI, TAPI...?!" : null, props: ["hp5"], motif: true } };
  if (name === 's6') return { ...B, // pura-pura tidur, langkah pelan ke dapur
    people: [
      raka([-0.95, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'slump', 'closed'], [55, 'idle', 'worried']]), gaze: [1.1, 1.2, 6.9] }),
      darso([1.35, 0, 6.7], { ry: 180, ...seq(lf, [[0, 'walk', 'neutral']]), gaze: [0.4, 1.1, 6.9] }),
    ],
    fx: { ...NOFX, props: ["pintu"], motif: true } };
  if (name === 's7') return { ...B, // TWIST: Ayah pegang akun Ibu di dapur hangat
    people: [
      raka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock']]), gaze: [0.85, 1.1, 7.5] }),
      darso([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'surprised'], [1, 'talk', 'worried'], [86, 'present', 'worried']]), talk: lf >= 1 && lf < 86, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 92 ? "TERNYATA AYAH?!" : null, props: ["hp7"], motif: true } };
  if (name === 's8') return { ...B, // Ayah tidak pandai bilang sayang, gelas teh
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [0.85, 1.0, 7.5] }),
      darso([0.85, 0, 7.6], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'sad'], [1, 'talk', 'sad'], [100, 'idle', 'sad']]), talk: lf >= 1 && lf < 100, gaze: [0.3, 0.7, 7.6] }),
    ],
    fx: { ...NOFX, props: ["teh"], motif: true } };
  if (name === 's9') return { ...B, // TWIST EMOSI: 03.03 jam kelahiran
    people: [
      raka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [95, 'present', 'happy']]), gaze: [0.85, 1.1, 7.5] }),
      darso([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [91, 'present', 'happy']]), talk: lf >= 1 && lf < 91, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 100 ? "03.03 = JAM LAHIRKU" : null, props: ["hp9"], motif: true } };
  return { ...B, // CLOSING: kirim balik + peluk Ayah + CTA besar
    people: [
      raka([-0.45, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [0.45, 1.1, 7.5] }),
      darso([0.45, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-0.45, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, cta: lf >= 92, props: ["hp10"], motif: true } };
};
