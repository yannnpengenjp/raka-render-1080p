// EP51 "NAMA IBU JUGA DIPAKAI" (Part 4) — staging sinkron lf kata ASLI
// (51_ktpkakak4_timing.json, 75,55 dtk). Beat: s1 tagihan lf99, sendiri lf127,
// Lima lf147; s2 keempat lf50, Ibu lf102, kirim lf161; s3 kasih lf37, juga lf111;
// s4 Tagihan Ibu lf73, Totalnya lf124, Saldoku lf203; s5 pertama lf32, lapor
// lf111, dibekukan lf191; s6 rekaman lf113, kukirim lf174, ketahuan lf209;
// s7 email lf34, ditolak lf99, hitam lf197; s8 salah lf106, dibekukan lf175;
// s9 menelepon lf46, Gaji lf70, SKCK lf144, bersih lf190; s10 korban lf120,
// memaafkan lf162, Tulis lf234. HP Raka hijau selalu tangan kanan.
// Geleng/angguk = kepala saja badan diam. Keringat HANYA Raka syok s2 lf44-74 +
// s7 lf93-123 (±1 dtk). Ibu air mata ber-beat di set.tsx, TANPA keringat.
// Anti-tenggelam: badan utuh, prop tidak menutup tokoh, kepala sejajar.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_CARD: V3 = [0.3, 1.78, 7.0];
export const PROP_TOP: V3 = [0, 2.0, 7.0];
export const PROP_DOOR: V3 = [0.4, 0.92, 7.2];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), ibraka = P('ibraka');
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

  if (name === 's1') return { ...B, // twist depan greget: Ibu pegang tagihan namanya
    people: [
      raka([-0.55, 0, 7.25], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [99, 'present', 'sad']]),
        talk: lf < 180, gaze: [0.45, 1.0, 7.15] }),
      ibraka([0.30, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'slump', 'shock'], [127, 'slump', 'sad']]),
        gaze: [0.1, 1.3, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 12 ? 'NAMA IBU JUGA DIPAKAI, 5 JUTA?!' : null } };
  if (name === 's2') return { ...B, // mundur semalam: notif keempat + pesan Dimas
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [44, 'shock', 'shock'], [80, 'present', 'sad']]),
        talk: lf < 220, sweat: lf >= 44 && lf < 74, gaze: [0.3, 1.6, 7.0] }),
      ibraka([0.58, 0, 7.1], { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [102, 'shakeHead', 'shock'], [150, 'slump', 'sad']]),
        gaze: [0.0, 1.4, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 161 ? 'BARU KIRIM 200 RIBU, HILANG LAGI' : null } };
  if (name === 's3') return { ...B, // Ibu syok dikhianati, dialog gemetar
    people: [
      raka([-0.52, 0, 7.25], { ry: 0, ...seq(lf, [[0, 'crouch', 'sad'], [80, 'idle', 'sad']]),
        gaze: [0.5, 1.0, 7.15] }),
      ibraka([0.5, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'talk', 'sad'], [80, 'shakeHead', 'sad']]),
        talk: lf < 140, gaze: [-0.52, 1.0, 7.25] }),
    ],
    fx: { ...NOFX, title: lf >= 80 ? 'ANAK KESAYANGAN MENGKHIANATI IBU' : null } };
  if (name === 's4') return { ...B, // taruhan naik total 16,4jt lawan saldo 47rb
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [124, 'present', 'shock'], [203, 'present', 'sad']]),
        talk: lf < 255, gaze: [0.3, 1.6, 7.0] }),
      ibraka([0.58, 0, 7.1], { ry: 180, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [0.1, 1.4, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 124 ? 'TOTAL 16,4 JUTA, SALDO 47 RIBU' : null } };
  if (name === 's5') return { ...B, // Ibu pertama kali di pihak Raka, lapor aplikasi
    people: [
      raka([-0.42, 0, 7.25], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [80, 'present', 'happy']]),
        talk: lf < 210, gaze: [0.3, 1.5, 7.0] }),
      ibraka([0.48, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [32, 'nodHead', 'worried'], [90, 'present', 'worried']]),
        gaze: [0.0, 1.4, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 32 ? 'IBU AKHIRNYA DI PIHAKKU' : null } };
  if (name === 's6') return { ...B, // bukti rekaman, ragu kirim
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [174, 'present', 'sad']]),
        talk: lf < 225, gaze: [0.3, 1.6, 7.0] }),
      ibraka([0.58, 0, 7.1], { ry: 180, ...seq(lf, [[0, 'slump', 'sad'], [174, 'nodHead', 'sad']]),
        gaze: [0.0, 1.4, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 174 ? 'KIRIM REKAMAN = KAKAK KETAHUAN' : null } };
  if (name === 's7') return { ...B, // twist daftar hitam kerja ditolak
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [93, 'shock', 'shock'], [140, 'slump', 'sad']]),
        talk: lf < 210, sweat: lf >= 93 && lf < 123, gaze: [0.3, 1.6, 7.0] }),
      ibraka([0.58, 0, 7.1], { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [99, 'idle', 'shock']]),
        gaze: [-0.2, 1.2, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 99 ? 'GARA-GARA KAKAK, KERJAKU DITOLAK?!' : null } };
  if (name === 's8') return { ...B, // payoff: Ibu bela Raka + tagihan Ibu dibekukan
    people: [
      raka([-0.45, 0, 7.25], { ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [132, 'present', 'worried'], [175, 'present', 'happy']]),
        talk: lf >= 132 && lf < 235, gaze: [0.3, 1.5, 7.0] }),
      ibraka([0.48, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'talk', 'worried'], [86, 'present', 'sad'], [175, 'present', 'happy']]),
        talk: lf < 120, gaze: [-0.45, 1.0, 7.25] }),
    ],
    fx: { ...NOFX, title: lf >= 175 ? 'TAGIHAN IBU DIBEKUKAN!' : null } };
  if (name === 's9') return { ...B, // cliffhanger perusahaan impian telepon
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [46, 'present', 'surprised'], [70, 'present', 'happy'], [144, 'present', 'shock']]),
        talk: lf < 200, gaze: [0.3, 1.6, 7.0] }),
      ibraka([0.58, 0, 7.1], { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [144, 'shakeHead', 'sad']]),
        gaze: [0.0, 1.4, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 144 ? 'GAJI 7 JUTA, SYARATNYA MUSTAHIL?!' : null } };
  // s10 CTA push-in kalimat berbalik
  return { ...B,
    people: [
      ibraka([-0.52, 0, 7.1], { ry: 0, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [0, 1.1, 7.2] }),
      raka([0, 0, 7.3], { ry: 0, ...seq(lf, [[0, 'present', 'sad'], [147, 'present', 'worried']]), talk: lf < 295, gaze: [0, 1.0, 9] }),
    ],
    fx: { ...NOFX, cta: lf >= 234 ? 2 : lf >= 147 ? 1 : 0 } };
};
