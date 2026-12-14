// "FOTO YANG TAK PERNAH KUAMBIL" — staging (10 adegan, 60 detik). Naskah #027.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_FOTOMALING: V3 = [0.55, 1.5, 6.9];
export const PROP_COKELAT: V3 = [0.55, 1.5, 6.9];
export const PROP_KAPTEN: V3 = [0.55, 1.5, 6.9];
export const PROP_EMPATKANCING: V3 = [0.55, 1.5, 6.9];
export const PROP_LAPANGAN: V3 = [0.55, 1.5, 6.9];
export const PROP_FOLDER: V3 = [0.55, 1.5, 6.9];
export const PROP_FOTOMYOTEK: V3 = [0.55, 1.5, 6.9];
export const PROP_LAYARFAJAR: V3 = [0.55, 1.5, 6.9];
export const PROP_DUAFOTO: V3 = [0.55, 1.5, 6.9];
export const PROP_TOKOCOKELAT: V3 = [0.55, 1.5, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const bayu = P('bayu'), dion = P('dion'), sinta = P('sinta'), teenraka = P('teenraka');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: boolean; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: false, props: [] as string[], motif: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK foto maling di grup kelas
    people: [
      teenraka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 57 ? "FOTO ASLI ATAU AI?" : null, cta: false, props: ["fotomaling"], motif: true } };
  if (name === 's2') return { ...B, // LATAR Bu Mega bawa cetakan foto
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [67, 'talk', 'worried'], [116, 'idle', 'worried']]), talk: lf >= 67 && lf < 116, gaze: [0.85, 1.1, 7.5] }),
      sinta([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'angry'], [1, 'talk', 'angry'], [63, 'idle', 'worried']]), talk: lf >= 1 && lf < 63, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["cokelat"], motif: true } };
  if (name === 's3') return { ...B, // MISDIRECT Fajar menyeringai
    people: [
      teenraka([-1.05, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'angry']]), gaze: [0.75, 1.1, 7.5] }),
      dion([0.75, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'smirk'], [1, 'talk', 'smirk'], [65, 'idle', 'smirk']]), talk: lf >= 1 && lf < 65, gaze: [-1.05, 1.1, 7.5] }),
      bayu([-0.05, 0, 7.85], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [176, 'talk', 'worried'], [239, 'idle', 'worried']]), talk: lf >= 176 && lf < 239, gaze: [-1.05, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 109 ? "FAJAR PELAKUNYA?" : null, cta: false, props: ["kapten"], motif: true } };
  if (name === 's4') return { ...B, // PETUNJUK empat kancing zoom laptop
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [0.55, 1.1, 7.5] }),
      bayu([0.95, 0, 7.85], { ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["empatkancing"], motif: true } };
  if (name === 's5') return { ...B, // MISDIRECT tuduh Fajar di lapangan
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'angry'], [1, 'talk', 'angry'], [28, 'idle', 'surprised']]), talk: lf >= 1 && lf < 28, gaze: [0.85, 1.1, 7.5] }),
      dion([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'smirk'], [32, 'talk', 'smirk'], [141, 'idle', 'smirk']]), talk: lf >= 32 && lf < 141, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["lapangan"], motif: true } };
  if (name === 's6') return { ...B, // TWIST Ardi mengaku folder proyek_lucu
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [0.85, 1.1, 7.5] }),
      bayu([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [1, 'talk', 'sad'], [133, 'idle', 'sad']]), talk: lf >= 1 && lf < 133, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 101 ? "SAHABATKU SENDIRI" : null, cta: false, props: ["folder"], motif: true } };
  if (name === 's7') return { ...B, // KONFRONTASI Ardi persis tahu
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'angry'], [1, 'talk', 'angry'], [63, 'idle', 'surprised']]), talk: lf >= 1 && lf < 63, gaze: [0.85, 1.1, 7.5] }),
      bayu([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [67, 'talk', 'sad'], [109, 'idle', 'sad']]), talk: lf >= 67 && lf < 109, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["fotomyotek"], motif: true } };
  if (name === 's8') return { ...B, // TWIST Ardi korban tahun lalu Fajar menyebar
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [0.85, 1.1, 7.5] }),
      bayu([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [1, 'talk', 'sad'], [205, 'idle', 'sad']]), talk: lf >= 1 && lf < 205, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["layarfajar"], motif: true } };
  if (name === 's9') return { ...B, // RESOLUSI depan kelas dua foto palsu
    people: [
      teenraka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'neutral'], [1, 'talk', 'neutral'], [177, 'present', 'neutral']]), talk: lf >= 1 && lf < 177, gaze: [0.55, 1.1, 7.5] }),
      bayu([0.35, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-0.95, 1.1, 7.5] }),
      sinta([1.15, 0, 7.85], { ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["duafoto"], motif: true } };
  return { ...B, // PENUTUP beli cokelat buat Ardi CTA
    people: [
      teenraka([-0.85, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [53, 'present', 'happy']]), talk: lf >= 1 && lf < 53, gaze: [0.75, 1.1, 7.5] }),
      bayu([0.75, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'bounce', 'happy']]), gaze: [-0.85, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: true, props: ["tokocokelat"], motif: true } };
};
