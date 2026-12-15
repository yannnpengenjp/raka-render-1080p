// "Kamus Brainrot Adik" — staging (10 adegan, 60 detik). Naskah #025.
// Beats asli: s1 0.00 s2 8.87 s3 18.37 s4 23.81 s5 29.41 s6 37.06
// s7 42.24 s8 44.54 s9 53.23 s10 57.00.
// ZONA: RUMAH x0 (s1-s4, s6-s8, s10), SEKOLAH BINTANG x-14 (s5, s9).
// Motif: kata diulang 3x + buku dinosaurus hijau; huruf stiker melompat.
// Bintang = brainrot_bintang (baru), Ibu = lastri (kerudung hijau),
// Bu Lina = nadia (kerudung merah muda). Gagap digambarkan dengan hormat.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const BUKU: V3 = [0.0, 1.35, 6.9];    // buku kamus dinosaurus hijau
export const BERITA: V3 = [0.8, 1.4, 6.9];   // kartu berita brainrot

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('teenraka'), bintang = P('brainrot_bintang'), ibu = P('lastri');
const lina = P('nadia'), anak1 = P('murid'), anak2 = P('wulan'), raka12 = P('kidraka12');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; buku: boolean; berita: boolean; huruf: boolean;
        halaman: boolean; cta: boolean };
};
const NOFX = { title: null as string | null, buku: false, berita: false, huruf: false,
  halaman: false, cta: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK sigma skibidi tatapan tajam
    people: [
      bintang([0.7, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'talk', 'angry'], [85, 'idle', 'neutral']]), talk: lf < 81, gaze: [-0.8, 1.2, 7.6] }),
      raka([-0.8, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [90, 'idle', 'worried']]), gaze: [0.7, 0.9, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 100 ? 'KODE RAHASIA ANAK GEN ALPHA' : null, huruf: lf < 90 } };
  if (name === 's2') return { ...B, // LATAR Raka belajar, Bintang rizz, Ibu ambil HP
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'talk', 'angry'], [75, 'idle', 'angry']]), talk: lf < 71, gaze: [0.7, 0.9, 7.5] }),
      bintang([0.7, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [76, 'talk', 'happy'], [125, 'idle', 'sad']]), talk: lf >= 76 && lf < 121, gaze: [-0.9, 1.1, 7.6] }),
      ibu([1.8, 0, 8.1], { ry: 180, ...seq(lf, [[0, 'idle', 'tired'], [130, 'present', 'tired']]), gaze: [0.7, 0.9, 7.5] }),
    ],
    fx: { ...NOFX, huruf: lf >= 76 && lf < 130 } };
  if (name === 's3') return { ...B, // MISDIRECT berita brainrot, HP disita
    people: [
      bintang([0.7, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [122, 'talk', 'sad']]), talk: lf >= 122 && lf < 159, gaze: [-0.8, 1.2, 7.6] }),
      raka([-0.8, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.8, 1.4, 6.9] }),
      ibu([1.8, 0, 8.1], { ry: 180, ...seq(lf, [[0, 'present', 'tired']]), gaze: [0.7, 0.9, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 30 ? 'OTAKNYA RUSAK KARENA HP?' : null, berita: true, huruf: lf >= 122 } };
  if (name === 's4') return { ...B, // PETUNJUK lancar vs gagap, buku disembunyikan
    people: [
      bintang([0.7, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [105, 'talk', 'worried']]), talk: lf >= 105 && lf < 164, gaze: [-0.8, 1.2, 7.6] }),
      raka([-0.8, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [110, 'idle', 'surprised']]), gaze: [0.7, 0.9, 7.5] }),
    ],
    fx: { ...NOFX, buku: lf >= 60, huruf: lf >= 140 } };
  if (name === 's5') return { ...B, // MISDIRECT 2 sekolah: Bu Lina, ejekan teman
    people: [
      lina([-14.9, 0, 7.5], { ry: 0, ...seq(lf, [[0, 'talk', 'worried'], [100, 'idle', 'worried']]), talk: lf < 97, gaze: [-13.3, 1.2, 7.6] }),
      raka([-13.3, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [105, 'idle', 'angry']]), gaze: [-14.9, 1.1, 7.5] }),
      bintang([-14.1, 0, 8.2], { ry: 0, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [-13.3, 1.2, 7.6] }),
      anak1([-12.4, 0, 8.0], { ry: 180, ...seq(lf, [[0, 'bounce', 'grin'], [110, 'idle', 'neutral']]), gaze: [-14.1, 0.9, 8.2] }),
    ],
    fx: { ...NOFX, title: lf >= 120 ? 'BUKAN BRAINROT...' : null } };
  if (name === 's6') return { ...B, // TWIST 1 kamus dibuka: sigma = temenin aku
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'surprised'], [100, 'idle', 'sad']]), gaze: [0, 1.35, 6.9] }),
      bintang([0.9, 0, 7.7], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'sad'], [110, 'idle', 'happy']]), gaze: [-0.9, 1.1, 7.6] }),
    ],
    fx: { ...NOFX, buku: true, huruf: lf >= 60 } };
  if (name === 's7') return { ...B, // HALAMAN PERTAMA bukan tulisan Bintang
    people: [raka([-0.6, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'shock']]), gaze: [0, 1.35, 6.9] })],
    fx: { ...NOFX, buku: true, halaman: true } };
  if (name === 's8') return { ...B, // TWIST 2 flashback terapi + Ibu dari pintu
    people: [
      raka12([-0.9, 0, 7.7], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [0.6, 0.8, 7.6] }),
      bintang([0.6, 0, 7.6], { ry: 180, sit: true, ...seq(lf, [[0, 'bounce', 'happy']]), gaze: [-0.9, 1.0, 7.7] }),
      ibu([1.9, 0, 8.1], { ry: 180, ...seq(lf, [[0, 'talk', 'happy'], [112, 'idle', 'happy']]), talk: lf < 108, gaze: [-0.9, 1.0, 7.7] }),
    ],
    fx: { ...NOFX, buku: true, halaman: true, huruf: lf >= 120 } };
  if (name === 's9') return { ...B, // RESOLUSI sekolah pagi: sigma / rizz, pelukan
    people: [
      raka([-14.7, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'talk', 'happy'], [50, 'idle', 'happy']]), talk: lf < 46, gaze: [-13.4, 0.9, 7.5] }),
      bintang([-13.4, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [51, 'talk', 'grin'], [95, 'bounce', 'happy']]), talk: lf >= 51 && lf < 93, gaze: [-14.7, 1.0, 7.6] }),
      anak1([-12.5, 0, 8.1], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-13.4, 0.9, 7.5] }),
      anak2([-15.6, 0, 8.1], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-13.4, 0.9, 7.5] }),
    ],
    fx: { ...NOFX, huruf: true } };
  return { ...B, // s10 buku halaman baru "Kakak = rumah" + CTA
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'talk', 'happy'], [88, 'idle', 'happy']]), talk: lf < 86, gaze: [0.7, 0.9, 7.5] }),
      bintang([0.7, 0, 7.5], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-0.9, 1.1, 7.6] }),
    ],
    fx: { ...NOFX, buku: true, halaman: true, cta: true } };
};
