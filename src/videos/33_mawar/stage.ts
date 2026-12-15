// "Gift Mawar di Live Kakek" — staging (10 adegan, 60 detik). Naskah #022.
// Beats asli: s1 0.00 s2 6.02 s3 12.47 s4 15.58 s5 19.25 s6 23.90
// s7 30.71 s8 40.16 s9 51.85 s10 57.00.
// ZONA: KOS x0 (s1-s4), RUMAH KAKEK x+14 (s5-s10, foto Nenek di dinding).
// Motif: gift mawar melayang "plip" + foto Nenek berbingkai.
// Raka dewasa (raka), Kakek = mawar_kakek (baru), pemuda = bima.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const LAYAR: V3 = [0.8, 1.3, 6.9];   // layar live HP di kos
export const BUKU: V3 = [14.0, 1.25, 6.9];  // buku catatan Kakek
export const KERTAS: V3 = [14.0, 1.35, 6.9]; // kertas kuning surat

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), kakek = P('mawar_kakek'), pemuda = P('bima');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; layar: boolean; buku: boolean; kertas: boolean;
        foto: boolean; mawar: boolean; notif: boolean; tiket: boolean; cta: boolean };
};
const NOFX = { title: null as string | null, layar: false, buku: false, kertas: false,
  foto: false, mawar: false, notif: false, tiket: false, cta: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 3, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK kos jam 3: live Kakek, mawar melayang
    people: [raka([-0.8, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'shock']]), gaze: [0.8, 1.3, 6.9] })],
    fx: { ...NOFX, title: lf >= 40 ? 'KAKEKKU NGEMIS ONLINE?' : null, layar: true, mawar: true } };
  if (name === 's2') return { ...B, // LATAR FYP eksploitasi, telepon tak diangkat
    people: [raka([-0.8, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [140, 'talk', 'angry']]), talk: lf >= 147 && lf < 193, gaze: [0.8, 1.3, 6.9] })],
    fx: { ...NOFX, layar: true, mawar: lf < 100 } };
  if (name === 's3') return { ...B, // MISDIRECT 1 pemuda di belakang Kakek; beli tiket
    people: [raka([-0.8, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'angry'], [55, 'walk', 'worried']]), pace: 0.5, gaze: [0.8, 1.3, 6.9] })],
    fx: { ...NOFX, title: lf >= 20 ? 'SIAPA COWOK ITU?' : null, layar: true, tiket: lf >= 55 } };
  if (name === 's4') return { ...B, // PETUNJUK kertas kuning, buku, notif uang kuliah
    people: [raka([-0.8, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'neutral'], [60, 'idle', 'happy']]), gaze: [0.8, 1.3, 6.9] })],
    fx: { ...NOFX, layar: true, notif: lf >= 55, mawar: true } };
  if (name === 's5') return { ...B, // MISDIRECT 2 rumah Kakek: pemuda cuma tetangga
    people: [
      raka([13.1, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'talk', 'angry'], [45, 'idle', 'surprised']]), talk: lf < 43, gaze: [14.9, 1.2, 7.5] }),
      pemuda([14.9, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [48, 'talk', 'worried']]), talk: lf >= 48 && lf < 139, gaze: [13.1, 1.2, 7.6] }),
      kakek([14.0, 0, 8.2], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [13.1, 1.2, 7.6] }),
    ],
    fx: { ...NOFX, title: lf >= 90 ? 'BUKAN DIA?' : null, foto: true } };
  if (name === 's6') return { ...B, // TWIST 1 buku catatan: uang kuliah Raka
    people: [
      kakek([14.8, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'present', 'sad'], [12, 'talk', 'sad']]), talk: lf < 122, gaze: [13.2, 1.2, 7.6] }),
      raka([13.2, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [130, 'idle', 'sad']]), gaze: [14.0, 1.25, 6.9] }),
    ],
    fx: { ...NOFX, buku: true, foto: true, mawar: lf >= 130 } };
  if (name === 's7') return { ...B, // KEBENARAN surat ke-312 dibacakan
    people: [
      kakek([14.8, 0, 7.5], { ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf < 191, gaze: [14.0, 1.35, 6.9] }),
      raka([13.2, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [195, 'idle', 'sad']]), gaze: [14.8, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, kertas: true, foto: true, mawar: true } };
  if (name === 's8') return { ...B, // TWIST 2 mawar untuk Nenek
    people: [
      kakek([14.8, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf < 240, gaze: [14.0, 1.9, 5.4] }),
      raka([13.2, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [245, 'idle', 'happy']]), gaze: [14.0, 1.9, 5.4] }),
    ],
    fx: { ...NOFX, foto: true, mawar: true } };
  if (name === 's9') return { ...B, // RESOLUSI live berdua, surat ke-313
    people: [
      raka([13.4, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf < 140, gaze: [14.7, 1.1, 7.5] }),
      kakek([14.7, 0, 7.5], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [13.4, 1.1, 7.6] }),
    ],
    fx: { ...NOFX, kertas: true, foto: true, mawar: true } };
  return { ...B, // s10 penutup + CTA mawar besar ke foto Nenek
    people: [
      raka([13.4, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'talk', 'happy'], [90, 'idle', 'happy']]), talk: lf < 88, gaze: [14.0, 1.9, 5.4] }),
      kakek([14.7, 0, 7.5], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [14.0, 1.9, 5.4] }),
    ],
    fx: { ...NOFX, foto: true, mawar: true, cta: true } };
};
