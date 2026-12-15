// "Bias yang Membalas" — staging (10 adegan, 60 detik). Naskah #024.
// Beats asli: s1 0.00 s2 5.82 s3 13.27 s4 17.46 s5 21.31 s6 23.85
// s7 33.86 s8 39.59 s9 50.56 s10 51.76 (VO penutup di s10).
// Satu zona KAMAR RAKA x0; Kak Dita tampil sebagai video call besar di
// samping layar (s6-s9). Motif: notifikasi bintang "bling" + "semnagat".
// Raka teenraka lengan digips (kotak putih), Dita = bias_dita (baru).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const LAYAR: V3 = [0.8, 1.3, 6.9];   // layar HP/chat Nova
export const POSTER: V3 = [-1.5, 1.95, 5.42]; // poster Nova di dinding
export const GALERI: V3 = [0.0, 1.4, 6.9];  // galeri semnagat dilingkari

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('teenraka'), dita = P('bias_dita'), ibu = P('ibupaket');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; layar: boolean; poster: boolean; galeri: boolean;
        bintang: boolean; gips: boolean; foto: boolean; cta: boolean };
};
const NOFX = { title: null as string | null, layar: false, poster: true, galeri: false,
  bintang: false, gips: true, foto: false, cta: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 21, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK dibalas idol jam 9 malam pas
    people: [raka([-0.8, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'shock'], [80, 'bounce', 'grin']]), gaze: [0.8, 1.3, 6.9] })],
    fx: { ...NOFX, title: lf >= 45 ? 'AKU DIPILIH IDOLA?' : null, layar: true, bintang: true } };
  if (name === 's2') return { ...B, // LATAR digips, rumah sepi, Ibu kerja
    people: [
      raka([-0.8, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad'], [150, 'idle', 'tired']]), gaze: [0.8, 1.3, 6.9] }),
      ibu([2.3, 0, 8.3], { ry: 180, ...seq(lf, [[0, 'walk', 'tired']]), pace: 0.4, gaze: [-0.8, 1.1, 7.6] }),
    ],
    fx: { ...NOFX, layar: true } };
  if (name === 's3') return { ...B, // MISDIRECT fans pilihan, semnagat
    people: [raka([-0.8, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy'], [70, 'cheer', 'grin']]), gaze: [0.8, 1.3, 6.9] })],
    fx: { ...NOFX, title: lf >= 40 ? 'FANS PILIHAN NOVA' : null, layar: true, bintang: true } };
  if (name === 's4') return { ...B, // akun palsu tanpa centang
    people: [raka([-0.8, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'worried'], [70, 'idle', 'shock']]), gaze: [0.8, 1.3, 6.9] })],
    fx: { ...NOFX, layar: true, bintang: lf < 60 } };
  if (name === 's5') return { ...B, // KONFRONTASI chat tiga titik
    people: [raka([-0.8, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'angry'], [45, 'idle', 'surprised']]), gaze: [0.8, 1.3, 6.9] })],
    fx: { ...NOFX, layar: true } };
  if (name === 's6') return { ...B, // TWIST 1 video call: itu Kakak
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'shock'], [140, 'idle', 'surprised']]), gaze: [1.0, 1.2, 7.5] }),
      dita([1.0, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'talk', 'sad'], [130, 'idle', 'sad']]), talk: lf < 125, gaze: [-0.9, 1.1, 7.6] }),
    ],
    fx: { ...NOFX, title: lf >= 150 ? 'NOVA = KAKAKKU?!' : null, layar: true, bintang: lf >= 200 } };
  if (name === 's7') return { ...B, // PENGAKUAN Dita, lihat galeriku
    people: [
      dita([1.0, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'talk', 'sad'], [112, 'idle', 'worried']]), talk: lf < 108, gaze: [-0.9, 1.1, 7.6] }),
      raka([-0.9, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy'], [118, 'talk', 'happy']]), talk: lf >= 118 && lf < 172, gaze: [1.0, 1.2, 7.5] }),
    ],
    fx: { ...NOFX, layar: true } };
  if (name === 's8') return { ...B, // TWIST 2 galeri semnagat dilingkari
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'talk', 'happy'], [135, 'idle', 'happy']]), talk: lf < 127, gaze: [1.0, 1.2, 7.5] }),
      dita([1.0, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [140, 'bounce', 'grin']]), gaze: [0, 1.4, 6.9] }),
    ],
    fx: { ...NOFX, galeri: true, bintang: lf >= 180 } };
  if (name === 's9') return { ...B, // RESOLUSI ngobrol sebagai Kak Dita
    people: [
      raka([-0.9, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [1.0, 1.2, 7.5] }),
      dita([1.0, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf < 36, gaze: [-0.9, 1.1, 7.6] }),
    ],
    fx: { ...NOFX, layar: true, bintang: true } };
  return { ...B, // s10 poster Nova + foto Raka-Dita berbintang + CTA
    people: [raka([-0.8, 0, 7.6], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy'], [133, 'talk', 'happy']]), talk: lf >= 133 && lf < 240, gaze: [-1.5, 1.95, 5.42] })],
    fx: { ...NOFX, foto: true, bintang: true, cta: lf >= 133 } };  // CTA VO 56.21 (lf133)
};
