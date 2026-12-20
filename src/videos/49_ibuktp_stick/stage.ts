// EP49 "IBU YANG KASIH KTP-KU" (Part 2) — staging sinkron lf kata asli:
// s1 judul lf97; s2 KTP pindah lf99-124; s3 rekaman lf16 gemetar lf127;
// s4 Ibu bicara lf56; s5 notif lf40 naik lf145; s6 penagih lf24 tetangga lf60;
// s7 panggilan lf15 tidak aktif lf61; s8 istri masuk lf46; s9 saldo lf104;
// s10 CTA lf94/118. HP Raka hijau selalu tangan kanan.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_CARD: V3 = [0.42, 1.74, 7.0];
export const PROP_TOP: V3 = [0, 2.0, 7.0];
export const PROP_DOOR: V3 = [0.55, 1.3, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), ibraka = P('ibraka'), kakdimas = P('kakdimas'),
  penagih = P('penagih'), istridimas = P('istridimas'), wanita = P('wanita');
const cl = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: number; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: 0, props: [] as string[], motif: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 3, nStoryCars: 0 };

  if (name === 's1') return { ...B, // hook: Ibu menangis di dapur
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'shock'], [97, 'slump', 'sad']]), talk: lf < 129, gaze: [0.47, 1.1, 7.2] }),
      ibraka([0.5, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [-0.47, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 97 ? 'IBU YANG KASIH KTP-KU' : null } };
  if (name === 's2') return { ...B, // flashback: Dimas berlutut, KTP berpindah tangan
    people: [
      ibraka([-0.5, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [99, 'present', 'sad']]), gaze: [0.45, 0.7, 7.2] }),
      kakdimas([0.45, -0.42, 7.2], { ry: 180, sit: true, ...seq(lf, [[0, 'slump', 'sad'], [99, 'present', 'sad']]),
        gaze: [-0.5, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 124 ? 'KATANYA CUMA SEMINGGU' : null } };
  if (name === 's3') return { ...B, // rekaman diputar, Ibu diam gemetar
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'angry'], [79, 'present', 'worried']]), talk: lf < 143, gaze: [0.47, 1.1, 7.2] }),
      ibraka([0.5 + (lf >= 127 ? 0.012 * Math.sin(lf * 1.4) : 0), 0, 7.2],
        { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [63, 'think', 'shock'], [127, 'crouch', 'sad']]), gaze: [-0.1, 1.4, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 79 ? 'REKAMANNYA KUPUTAR DI DEPAN IBU' : null } };
  if (name === 's4') return { ...B, // Ibu memohon, memegang tangan Raka
    people: [
      raka([-0.38, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'angry'], [129, 'slump', 'sad']]), talk: lf < 50, sweat: lf >= 56 && lf < 86, gaze: [0.38, 1.1, 7.2] }),
      ibraka([0.38, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'present', 'sad'], [56, 'talk', 'sad'], [188, 'slump', 'sad']]),
        talk: lf >= 56 && lf < 188, gaze: [-0.38, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 56 ? 'JANGAN LAPOR, IBU YANG SALAH' : null } };
  if (name === 's5') return { ...B, // notifikasi: tagihan naik 11,4 juta
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [40, 'present', 'surprised'], [145, 'shock', 'shock'], [163, 'present', 'shock']]), talk: lf < 196, sweat: lf >= 145 && lf < 175,
        gaze: [0.42, 1.7, 7.0] }),
      ibraka([0.62, 0, 7.05], { ry: 180, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [-0.47, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 158 ? 'TAGIHAN NAIK JADI 11,4 JUTA' : null } };
  if (name === 's6') return { ...B, // penagih kedua, tetangga keluar melihat
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [60, 'slump', 'sad'], [120, 'shock', 'shock'], [138, 'slump', 'shock']]), talk: lf < 132, sweat: lf >= 120 && lf < 150,
        gaze: [0.47, 1.1, 7.2] }),
      ...(lf >= 24 ? [penagih([1.15 - 0.65 * ease((lf - 24) / 36), 0, 7.15],
        { ry: 180, gait: { u: 0.5 + 4 * ease((lf - 24) / 36), step: 0.65 / 4 }, ...seq(lf, [[24, 'walk', 'angry'], [60, 'present', 'angry']]), gaze: [-0.47, 1.1, 7.2] })] : []),
      ...(lf >= 60 ? [wanita([-0.98, 0, 6.75], { ry: 0, ...seq(lf, [[60, 'shock', 'surprised'], [80, 'idle', 'surprised']]), gaze: [-0.47, 1.1, 7.2] })] : []),
    ],
    fx: { ...NOFX, title: lf >= 120 ? 'DITAGIH DI DEPAN TETANGGA' : null } };
  if (name === 's7') return { ...B, // telepon gagal, kos kosong, kakak hilang
    people: [raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [61, 'present', 'surprised'], [136, 'shock', 'shock'], [154, 'slump', 'shock']]), talk: lf < 152, sweat: lf >= 136 && lf < 166,
      gaze: [0.42, 1.7, 7.0] })],
    fx: { ...NOFX, title: lf >= 136 ? 'KAKAKKU HILANG' : null } };
  if (name === 's8') return { ...B, // istri Kak Dimas datang menggendong bayi
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [46, 'present', 'surprised']]), talk: lf < 140, gaze: [0.47, 1.1, 7.2] }),
      ...(lf >= 46 ? [istridimas([1.05 - 0.55 * ease((lf - 46) / 30), 0, 7.15],
        { ry: 180, gait: { u: 0.5 + 4 * ease((lf - 46) / 30), step: 0.55 / 4 }, ...seq(lf, [[46, 'walk', 'sad'], [76, 'present', 'sad']]), gaze: [-0.47, 1.1, 7.2] })] : []),
    ],
    fx: { ...NOFX, title: lf >= 93 ? 'ISTRINYA JUGA NGGAK TAHU' : null } };
  if (name === 's9') return { ...B, // bayi menangis, saldo 47 ribu, dia minta pinjam
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'sad'], [104, 'shock', 'shock'], [122, 'slump', 'shock']]), talk: lf < 139, sweat: lf >= 104 && lf < 134,
        gaze: lf < 104 ? [0.5, 1.0, 7.2] : [0.42, 1.7, 7.0] }),
      istridimas([0.52, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'present', 'sad']]), gaze: [-0.47, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 104 ? 'SALDOKU 47 RIBU, DIA MINTA PINJAM' : null } };
  // s10 CTA: Raka di antara Ibu dan istri kakak
  return { ...B,
    people: [
      ibraka([-0.68, 0, 7.1], { ry: 0, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [0, 1.1, 7.2] }),
      raka([0, 0, 7.3], { ry: 0, ...seq(lf, [[0, 'present', 'sad'], [94, 'present', 'worried']]), talk: lf < 202, gaze: [0.68, 1.0, 7.1] }),
      istridimas([0.68, 0, 7.1], { ry: 180, ...seq(lf, [[0, 'present', 'sad']]), gaze: [0, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, cta: lf >= 118 ? 2 : lf >= 94 ? 1 : 0 } };
};
