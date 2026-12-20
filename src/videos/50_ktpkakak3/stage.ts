// EP50 "KAKAKKU HILANG, UTANGNYA TINGGAL DI AKU" (Part 3) — staging sinkron lf kata ASLI
// (50_ktpkakak3_timing.json). Beat: s1 gembok lf16, bayar lf111; s2 istri lf30, bayi lf76;
// s3 diusir lf85, satu lf128; s4 sebelas lf50, rekaman lf80, kusimpan lf105, Ibu lf115;
// s5 Tidak lf28, Kosnya lf56, tetangga lf84, warung lf150; s6 transfer lf27, Dua lf61;
// s7 bosku lf76, bayi lf116; s8 kubayar lf18, batal lf93; s9 Maaf lf53, keempat lf162
// (jeda 0,45dtk sebelumnya di audio), Ibu lf199; s10 semua lf74, Rekaman lf82, Tulis lf128.
// Jalan = gait planted-foot IK (u terkunci jarak root, anti kaki meluncur).
// HP Raka hijau selalu tangan kanan. Geleng = act shakeHead (kepala saja, badan diam).
// Keringat HANYA Raka syok s2 lf71-101 + s9 lf156-186 (±1 dtk). Ibu/istri air mata
// ber-beat di set.tsx, tanpa keringat. s8 posisi/sudut/pakaian/gembok = s1 persis.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_CARD: V3 = [0.3, 1.78, 7.0];
export const PROP_TOP: V3 = [0, 2.0, 7.0];
export const PROP_DOOR: V3 = [0.4, 0.92, 7.2];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), ibraka = P('ibraka'), istridimas = P('istridimas'),
  ibukos = P('ibukos'), bosraka = P('bosraka'), tetanggakos = P('tetanggakos');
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

  if (name === 's1') return { ...B, // twist depan: pagi pengusiran, Raka masuk frame
    people: [
      raka([-1.12 + 0.4 * ease(lf / 23), 0, 7.25], { ry: 0, gait: { u: 2 * ease(lf / 23), step: 0.2 }, ...seq(lf, [[0, 'walk', 'angry'], [23, 'present', 'angry'], [84, 'idle', 'worried']]),
        talk: lf < 78, gaze: [0.78, 1.0, 7.2] }),
      istridimas([0.12, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [-0.6, 1.0, 7.25] }),
      ibukos([0.78, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'present', 'angry']]), gaze: [-0.6, 1.0, 7.25] }),
    ],
    fx: { ...NOFX, title: lf >= 9 ? 'SALDOKU 47 RIBU, AKU JANJI BAYAR?!' : null } };
  if (name === 's2') return { ...B, // mundur: semalam sebelumnya, istri datang malam
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [70, 'shock', 'shock'], [89, 'present', 'worried']]),
        talk: lf < 140, sweat: lf >= 70 && lf < 98, gaze: [0.55, 1.0, 7.15] }),
      ...(lf >= 23 ? [istridimas([1.05 - 0.63 * ease((lf - 23) / 30), 0, 7.15],
        { ry: 180, gait: { u: 3 * ease((lf - 23) / 30), step: 0.21 }, ...seq(lf, [[23, 'walk', 'sad'], [52, 'slump', 'sad']]), gaze: [-0.52, 1.0, 7.2] })] : []),
    ],
    fx: { ...NOFX, title: lf >= 82 ? 'DIA NGGAK TAHU APA-APA' : null } };
  if (name === 's3') return { ...B, // istri duduk cerita, kartu kontrakan di kata angka
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [102, 'idle', 'sad'], [153, 'present', 'surprised']]),
        gaze: [0.50, 1.0, 7.2] }),
      istridimas([0.50, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'talk', 'sad'], [153, 'present', 'sad']]),
        talk: lf < 233, gaze: [-0.52, 1.0, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 102 ? 'BESOK DIUSIR, 1,5 JUTA' : null } };
  if (name === 's4') return { ...B, // saldo -> notif penuh 11,4jt -> rekaman; Ibu geleng kepala saja
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [81, 'present', 'shock'], [129, 'present', 'sad']]),
        talk: lf < 463, gaze: [0.3, 1.7, 7.0] }),
      ibraka([0.58, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'slump', 'sad'], [186, 'shakeHead', 'sad'], [267, 'slump', 'sad']]),
        gaze: [-0.2, 1.4, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 81 ? '47 RIBU LAWAN 11,4 JUTA' : null } };
  if (name === 's5') return { ...B, // panggilan gagal, kos kosong, tetangga geleng + menunjuk
    people: [
      raka([-0.55, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [31, 'present', 'surprised'], [62, 'idle', 'angry']]),
        talk: lf < 196, gaze: lf < 93 ? [0.3, 1.7, 7.0] : [0.45, 1.0, 7.15] }),
      ...(lf >= 82 ? [tetanggakos([1.15 - 0.70 * ease((lf - 82) / 33), 0, 7.45],
        { ry: 180, gait: { u: 4 * ease((lf - 82) / 26), step: 0.175 }, ...seq(lf, [[82, 'walk', 'worried'], [115, 'shakeHead', 'worried']]), pointUp: lf >= 115,
          gaze: [-0.55, 1.0, 7.2] })] : []),
    ],
    fx: { ...NOFX, title: lf >= 93 ? 'KAKAKKU HILANG, UTANGNYA TINGGAL' : null } };
  if (name === 's6') return { ...B, // transfer misterius 200 ribu pop di kata transfer
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'sad'], [25, 'present', 'surprised'], [87, 'present', 'worried']]),
        talk: lf < 137, gaze: lf < 87 ? [0.3, 1.7, 7.0] : [0.58, 1.0, 7.2] }),
      istridimas([0.48, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'slump', 'sad'], [25, 'idle', 'surprised']]),
        gaze: [-0.1, 1.5, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 57 ? '200 RIBU DARI SIAPA?' : null } };
  if (name === 's7') return { ...B, // kasbon ke bos, amplop berpindah di kata bayi
    people: [
      raka([-0.58, 0, 7.25], { ry: 0, ...seq(lf, [[0, 'crouch', 'worried'], [59, 'present', 'worried'], [149, 'idle', 'happy']]),
        talk: lf < 261, gaze: [0.58, 1.0, 7.30] }),
      bosraka([0.58, 0, 7.30], { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [128, 'nodHead', 'neutral'], [170, 'present', 'happy']]),
        gaze: [-0.58, 1.0, 7.25] }),
    ],
    fx: { ...NOFX, title: lf >= 149 ? 'KASBON BUAT BAYI KAKAKKU' : null } };
  if (name === 's8') return { ...B, // momen s1 persis (posisi/sudut/gembok sama), gembok masuk saku
    people: [
      raka([-0.72, 0, 7.25], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [101, 'idle', 'happy']]),
        talk: lf < 184, gaze: [0.78, 1.0, 7.2] }),
      istridimas([0.12, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'slump', 'sad'], [101, 'idle', 'happy']]), gaze: [-0.6, 1.0, 7.25] }),
      ibukos([0.78, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'present', 'angry'], [67, 'nodHead', 'neutral'], [111, 'idle', 'happy']]),
        gaze: [-0.6, 1.0, 7.25] }),
    ],
    fx: { ...NOFX, title: lf >= 101 ? 'GEMBOK BATAL, BAYINYA AMAN' : null } };
  if (name === 's9') return { ...B, // pesan Dimas + notif pinjaman 5jt atas nama Ibu
    people: [
      raka([-0.48, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [88, 'present', 'surprised'], [261, 'shock', 'shock'], [308, 'slump', 'shock']]),
        talk: lf < 566, sweat: lf >= 443 && lf < 526, gaze: [0.28, 1.7, 7.0] }),
      ibraka([0.62, 0, 7.05], { ry: 180, ...seq(lf, [[0, 'slump', 'sad'], [268, 'shakeHead', 'shock']]),
        gaze: [0.1, 1.5, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 268 ? 'SEKARANG NAMA IBU JUGA DIPAKAI?!' : null } };
  // s10 CTA push-in: Raka di antara Ibu dan istri kakak + bayi, HP rekaman
  return { ...B,
    people: [
      ibraka([-0.72, 0, 7.1], { ry: 0, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [0, 1.1, 7.2] }),
      raka([0, 0, 7.3], { ry: 0, ...seq(lf, [[0, 'present', 'sad'], [135, 'present', 'worried']]), talk: lf < 481, gaze: [0, 1.0, 9] }),
      istridimas([0.72, 0, 7.1], { ry: 180, ...seq(lf, [[0, 'present', 'sad']]), gaze: [0, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, cta: lf >= 211 ? 2 : lf >= 135 ? 1 : 0 } };
};
