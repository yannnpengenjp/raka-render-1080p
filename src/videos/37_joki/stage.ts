// "JOKI TUGAS NOMOR SATU" — staging (10 adegan, 60 detik). Naskah #026.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_CHATK: V3 = [0.55, 1.5, 6.9];
export const PROP_TUMPUKAN: V3 = [0.55, 1.5, 6.9];
export const PROP_ESAI2: V3 = [0.55, 1.5, 6.9];
export const PROP_TINTAHIJAU: V3 = [0.55, 1.5, 6.9];
export const PROP_KERTAS20: V3 = [0.55, 1.5, 6.9];
export const PROP_HPK: V3 = [0.55, 1.5, 6.9];
export const PROP_BERKAS: V3 = [0.55, 1.5, 6.9];
export const PROP_FORMULIR: V3 = [0.55, 1.5, 6.9];
export const PROP_TUTUPAKUN: V3 = [0.55, 1.5, 6.9];
export const PROP_BUKU: V3 = [0.55, 1.5, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const joki_kirana = P('joki_kirana'), raka = P('raka');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: boolean; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: false, props: [] as string[], motif: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK chat klien K bayar 3x
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 87 ? "KLIEN INI SIAPA?" : null, cta: false, props: ["chatk"], motif: true } };
  if (name === 's2') return { ...B, // LATAR lima tugas sekaligus
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'smug'], [110, 'idle', 'sad']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["tumpukan"], motif: true } };
  if (name === 's3') return { ...B, // MISDIRECT K tahu kelas enam
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 56 ? "AKU MAU DIJEBAK?" : null, cta: false, props: ["esai2"], motif: true } };
  if (name === 's4') return { ...B, // PETUNJUK tinta hijau Bu Kirana
    people: [
      raka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.85, 1.1, 7.5] }),
      joki_kirana([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'neutral']]), gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["tintahijau"], motif: true } };
  if (name === 's5') return { ...B, // MISDIRECT dipanggil 20 tugas
    people: [
      raka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'shock']]), gaze: [0.85, 1.1, 7.5] }),
      joki_kirana([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [1, 'talk', 'neutral'], [102, 'idle', 'neutral']]), talk: lf >= 1 && lf < 102, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 96 ? "KETAHUAN!" : null, cta: false, props: ["kertas20"], motif: true } };
  if (name === 's6') return { ...B, // TWIST klien K = Bu Kirana
    people: [
      raka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [104, 'talk', 'surprised'], [167, 'idle', 'surprised']]), talk: lf >= 104 && lf < 167, gaze: [0.85, 1.1, 7.5] }),
      joki_kirana([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'smirk'], [1, 'talk', 'smirk'], [100, 'present', 'smirk']]), talk: lf >= 1 && lf < 100, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 122 ? "KLIEN K = BU KIRANA!" : null, cta: false, props: ["hpk"], motif: true } };
  if (name === 's7') return { ...B, // ALASAN juri cerpen kelas 6
    people: [
      raka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [160, 'idle', 'sad']]), gaze: [0.85, 1.1, 7.5] }),
      joki_kirana([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [238, 'present', 'happy']]), talk: lf >= 1 && lf < 238, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["berkas"], motif: true } };
  if (name === 's8') return { ...B, // TWIST Bu Kirana dulu juga joki
    people: [
      raka([-0.95, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [220, 'idle', 'happy']]), gaze: [0.85, 1.1, 7.5] }),
      joki_kirana([0.85, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [1, 'talk', 'happy'], [214, 'idle', 'happy']]), talk: lf >= 1 && lf < 214, gaze: [-0.95, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["formulir"], motif: true } };
  if (name === 's9') return { ...B, // RESOLUSI hapus akun joki
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'happy'], [1, 'talk', 'happy'], [65, 'idle', 'happy']]), talk: lf >= 1 && lf < 65, gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: false, props: ["tutupakun"], motif: true } };
  return { ...B, // PENUTUP buku kelas 6 CTA
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [74, 'present', 'happy']]), talk: lf >= 1 && lf < 74, gaze: [0.55, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: null, cta: true, props: ["buku"], motif: true } };
};
