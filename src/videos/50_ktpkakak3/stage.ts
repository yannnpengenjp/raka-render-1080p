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
      raka([-1.12 + 0.4 * ease(lf / 30), 0, 7.25], { ry: 0, gait: { u: 2 * ease(lf / 30), step: 0.2 }, ...seq(lf, [[0, 'walk', 'angry'], [30, 'present', 'angry'], [111, 'idle', 'worried']]),
        talk: lf < 136, gaze: [0.78, 1.0, 7.2] }),
      istridimas([0.12, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [-0.6, 1.0, 7.25] }),
      ibukos([0.78, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'present', 'angry']]), gaze: [-0.6, 1.0, 7.25] }),
    ],
    fx: { ...NOFX, title: lf >= 30 ? 'SALDOKU 47 RIBU, AKU JANJI BAYAR?!' : null } };
  if (name === 's2') return { ...B, // mundur: semalam sebelumnya, istri datang malam
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [72, 'shock', 'shock'], [92, 'present', 'worried']]),
        talk: lf < 150, sweat: lf >= 76 && lf < 106, gaze: [0.55, 1.0, 7.15] }),
      ...(lf >= 24 ? [istridimas([1.05 - 0.63 * ease((lf - 24) / 30), 0, 7.15],
        { ry: 180, gait: { u: 3 * ease((lf - 24) / 30), step: 0.21 }, ...seq(lf, [[24, 'walk', 'sad'], [54, 'slump', 'sad']]), gaze: [-0.52, 1.0, 7.2] })] : []),
    ],
    fx: { ...NOFX, title: lf >= 85 ? 'DIA NGGAK TAHU APA-APA' : null } };
  if (name === 's3') return { ...B, // istri duduk cerita, kartu kontrakan di kata angka
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [85, 'idle', 'sad'], [128, 'present', 'surprised']]),
        gaze: [0.55, 0.75, 7.2] }),
      istridimas([0.55, -0.42, 7.2], { ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'sad'], [128, 'present', 'sad']]),
        talk: lf < 163, gaze: [-0.52, 1.0, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 85 ? 'BESOK DIUSIR, 1,5 JUTA' : null } };
  if (name === 's4') return { ...B, // saldo -> notif penuh 11,4jt -> rekaman; Ibu geleng kepala saja
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [50, 'present', 'shock'], [80, 'present', 'sad']]),
        talk: lf < 177, gaze: [0.3, 1.7, 7.0] }),
      ibraka([0.58, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'slump', 'sad'], [115, 'shakeHead', 'sad'], [165, 'slump', 'sad']]),
        gaze: [-0.2, 1.4, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 50 ? '47 RIBU LAWAN 11,4 JUTA' : null } };
  if (name === 's5') return { ...B, // panggilan gagal, kos kosong, tetangga geleng + menunjuk
    people: [
      raka([-0.55, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [28, 'present', 'surprised'], [56, 'idle', 'angry']]),
        talk: lf < 161, gaze: lf < 84 ? [0.3, 1.7, 7.0] : [0.45, 1.0, 7.15] }),
      ...(lf >= 74 ? [tetanggakos([1.15 - 0.70 * ease((lf - 74) / 26), 0, 7.15],
        { ry: 180, gait: { u: 4 * ease((lf - 74) / 26), step: 0.175 }, ...seq(lf, [[74, 'walk', 'worried'], [104, 'shakeHead', 'worried']]), pointUp: lf >= 104,
          gaze: [-0.55, 1.0, 7.2] })] : []),
    ],
    fx: { ...NOFX, title: lf >= 84 ? 'KAKAKKU HILANG, UTANGNYA TINGGAL' : null } };
  if (name === 's6') return { ...B, // transfer misterius 200 ribu pop di kata transfer
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'sad'], [27, 'present', 'surprised'], [93, 'present', 'worried']]),
        talk: lf < 158, gaze: lf < 93 ? [0.3, 1.7, 7.0] : [0.58, 1.0, 7.2] }),
      istridimas([0.48, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'slump', 'sad'], [27, 'idle', 'surprised']]),
        gaze: [-0.1, 1.5, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 61 ? '200 RIBU DARI SIAPA?' : null } };
  if (name === 's7') return { ...B, // kasbon ke bos, amplop berpindah di kata bayi
    people: [
      raka([-0.58, 0, 7.25], { ry: 0, ...seq(lf, [[0, 'crouch', 'worried'], [46, 'present', 'worried'], [116, 'idle', 'happy']]),
        talk: lf < 159, gaze: [0.45, 1.0, 6.95] }),
      bosraka([0.45, 0, 6.95], { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [100, 'nodHead', 'neutral'], [133, 'present', 'happy']]),
        gaze: [-0.58, 1.0, 7.25] }),
    ],
    fx: { ...NOFX, title: lf >= 116 ? 'KASBON BUAT BAYI KAKAKKU' : null } };
  if (name === 's8') return { ...B, // momen s1 persis (posisi/sudut/gembok sama), gembok masuk saku
    people: [
      raka([-0.72, 0, 7.25], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [93, 'idle', 'happy']]),
        talk: lf < 157, gaze: [0.78, 1.0, 7.2] }),
      istridimas([0.12, 0, 7.15], { ry: 180, ...seq(lf, [[0, 'slump', 'sad'], [93, 'idle', 'happy']]), gaze: [-0.6, 1.0, 7.25] }),
      ibukos([0.78, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'present', 'angry'], [62, 'nodHead', 'neutral'], [103, 'idle', 'happy']]),
        gaze: [-0.6, 1.0, 7.25] }),
    ],
    fx: { ...NOFX, title: lf >= 93 ? 'GEMBOK BATAL, BAYINYA AMAN' : null } };
  if (name === 's9') return { ...B, // pesan Dimas + notif pinjaman 5jt atas nama Ibu
    people: [
      raka([-0.48, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [53, 'present', 'surprised'], [158, 'shock', 'shock'], [186, 'slump', 'shock']]),
        talk: lf < 207, sweat: lf >= 162 && lf < 192, gaze: [0.28, 1.7, 7.0] }),
      ibraka([0.62, 0, 7.05], { ry: 180, ...seq(lf, [[0, 'slump', 'sad'], [162, 'shakeHead', 'shock']]),
        gaze: [0.1, 1.5, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 162 ? 'SEKARANG NAMA IBU JUGA DIPAKAI?!' : null } };
  // s10 CTA push-in: Raka di antara Ibu dan istri kakak + bayi, HP rekaman
  return { ...B,
    people: [
      ibraka([-0.72, 0, 7.1], { ry: 0, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [0, 1.1, 7.2] }),
      raka([0, 0, 7.3], { ry: 0, ...seq(lf, [[0, 'present', 'sad'], [82, 'present', 'worried']]), talk: lf < 177, gaze: [0, 1.0, 9] }),
      istridimas([0.72, 0, 7.1], { ry: 180, ...seq(lf, [[0, 'present', 'sad']]), gaze: [0, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, cta: lf >= 128 ? 2 : lf >= 82 ? 1 : 0 } };
};
