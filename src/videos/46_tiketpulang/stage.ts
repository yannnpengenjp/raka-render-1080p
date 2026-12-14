// "TIKET PULANG AKHIR TAHUN" — staging (10 adegan, 60 detik). Naskah #035.
// Beats asli: s1 0.00 s2 8.57 s3 16.52 s4 20.77 s5 26.22 s6 29.72 s7 31.72 s8 35.15 s9 49.39 s10 57.21.
// ZONA: KOS/KERETA x0 (s1-s5), RUMAH KAMPUNG x-14 (s6,s7,s9), KOS KOTA x14 (s8 orang tua+Bu Kos), PERON x-14 pagi (s10). Motif tok-tok-tok + kardus rafia merah + kembang api. Ibu = lastri (kerudung hijau), Ayah = sopir (batik cokelat), Bu Kos = ibucuci (daster ungu). Raka berbisik ke kamera s4 sesuai naskah eksplisit.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_HARGA: V3 = [0.55, 1.5, 6.9];
export const PROP_FOTO: V3 = [0.55, 1.5, 6.9];
export const PROP_TIKET: V3 = [0.55, 1.5, 6.9];
export const PROP_PETUNJUK: V3 = [0.55, 1.5, 6.9];
export const PROP_PINTU: V3 = [-13.45, 1.45, 6.9];
export const PROP_KARDUS: V3 = [14.1, 1.15, 6.9];
export const PROP_KARDUS2: V3 = [-13.45, 1.35, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), sopir = P('sopir'), lastri = P('lastri'), ibucuci = P('ibucuci');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: boolean; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: false, props: [] as string[], motif: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK bohong ke Ibu
    people: [
      raka([-0.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [1, 'talk', 'sad'], [69, 'idle', 'sad']]), talk: lf >= 0 && lf < 69, gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 90 ? "AKU BOHONG KE IBU" : null, cta: false, props: ['harga'], motif: false } };
  if (name === 's2') return { ...B, // LATAR tiket mahal telepon Ibu
    people: [
      raka([-0.85, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['harga'], motif: false } };
  if (name === 's3') return { ...B, // MISDIRECT foto keluarga
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 60 ? "ANAK RANTAU YANG NGGAK PULANG" : null, cta: false, props: ['foto'], motif: false } };
  if (name === 's4') return { ...B, // TWIST ternyata di kereta
    people: [
      raka([-0.85, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'grin'], [1, 'talk', 'grin'], [17, 'idle', 'grin']]), talk: lf >= 0 && lf < 17, gaze: [-0.85, 1.3, 4.0] }),
    ],
    fx: { ...NOFX, title: lf >= 70 ? "PLOT TWIST: AKU OTW PULANG" : null, cta: false, props: ['tiket'], motif: true } };
  if (name === 's5') return { ...B, // PETUNJUK grup keluarga sepi
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [0.55, 1.1, 7.5] }),
      sopir([0.72, 0, 8.45], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-0.9, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['petunjuk'], motif: false } };
  if (name === 's6') return { ...B, // kejutan kosong pintu gelap
    people: [
      raka([-14.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'grin'], [110, 'idle', 'sad']]), gaze: [-13.45, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['pintu'], motif: true } };
  if (name === 's7') return { ...B, // video call Ibu pintu mana
    people: [
      raka([-14.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [69, 'talk', 'surprised'], [98, 'idle', 'surprised']]), talk: lf >= 69 && lf < 98, gaze: [-13.45, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['pintu'], motif: true } };
  if (name === 's8') return { ...B, // TWIST orang tua di pintu kos
    people: [
      lastri([12.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [14.35, 1.1, 7.5] }),
      sopir([14.35, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [129, 'present', 'happy']]), talk: lf >= 0 && lf < 129, gaze: [12.95, 1.1, 7.5] }),
      ibucuci([14.72, 0, 8.45], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [133, 'talk', 'surprised'], [251, 'idle', 'surprised']]), talk: lf >= 133 && lf < 251, gaze: [12.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['kardus'], motif: true } };
  if (name === 's9') return { ...B, // RESOLUSI ketemu di tengah
    people: [
      raka([-14.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [123, 'talk', 'happy'], [230, 'present', 'happy']]), talk: lf >= 123 && lf < 230, gaze: [-13.45, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ['kardus2'], motif: true } };
  return { ...B, // PENUTUP peron pelukan CTA
    people: [
      raka([-14.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'bounce', 'grin']]), gaze: [-13.65, 1.1, 7.5] }),
      lastri([-13.65, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'cheer', 'happy']]), gaze: [-14.95, 1.1, 7.5] }),
      sopir([-13.28, 0, 8.45], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-14.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: true, props: ['kardus'], motif: true } };
};
