// "IBU KIRIM UANG, PADAHAL HP-NYA DI TANGANKU" — staging v2 (perbaikan visual).
// Kamera JAUH lebih dekat: komposisi vertikal bertumpuk (Raka besar kiri,
// kartu HP besar kanan-atas, Ibu tidur kanan-bawah) mengisi frame 9:16.
// Sinkron ketat ke timing kata asli (lf = frame lokal adegan, 30fps):
// elemen teks/notifikasi TIDAK muncul sebelum kata pemicunya (logika di set.tsx),
// ekspresi/gaze/posisi di sini juga digeser ke lf kata yang sama.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// Pusat prop untuk framing kamera (kotak kecil di takes.ts -> kamera dekat).
export const PROP_HP1: V3 = [0.45, 1.78, 7.0];   // kartu notifikasi s1 (muncul lf49)
export const PROP_HP2: V3 = [0.42, 1.74, 7.0];   // layar HP s2-s5
export const PROP_PINTU: V3 = [0.62, 1.32, 6.9]; // pintu dapur s6
export const PROP_HP7: V3 = [0.0, 2.02, 7.0];    // kartu akun s7
export const PROP_TEH: V3 = [0.0, 1.22, 7.3];    // gelas teh + uap s8 (kotak vertikal)
export const PROP_HP9: V3 = [0.0, 1.98, 7.0];    // nominal + jam s9
export const PROP_HP10: V3 = [0.0, 1.98, 7.0];   // kirim balik / CTA s10

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), ibraka = P('ibraka'), darso = P('darso');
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

  if (name === 's1') return { ...B, // HOOK: Raka besar kaget, dua HP di tangan, Ibu TIDUR berbaring kanan-bawah
    people: [
      raka([-0.42, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'shock']]), gaze: [0.45, 1.7, 7.0] }),
      // Ibu berbaring: sit + badan diturunkan, kepala rendah di bantal, selimut menutup badan (set.tsx), mata tertutup sejak awal
      ibraka([0.32, -0.48, 7.3], { ry: 180, sit: true, ...seq(lf, [[0, 'slump', 'closed']]), gaze: [0.58, 0.4, 7.3] }),
    ],
    // judul hanya setelah kata "HP ibuku" (2.45s = lf74)
    fx: { ...NOFX, title: lf >= 74 ? "HP IBU DI TANGANKU?!" : null } };
  if (name === 's2') return { ...B, // layar HP besar; nominal lf9, catatan lf91, menoleh jam + lelah lf136
    people: [
      raka([-0.48, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'surprised'], [91, 'present', 'worried'], [136, 'slump', 'tired']]),
        gaze: lf >= 136 ? [-0.95, 2.25, 6.6] : [0.42, 1.7, 7.0] }),
    ], fx: NOFX };
  if (name === 's3') return { ...B, // piring kosong besar sejak awal; notifikasi lf35, catatan lf77, belum makan lf146
    people: [
      raka([-0.48, -0.08, 7.2], { ry: 0, sit: true, ...seq(lf, [[0, 'slump', 'tired'], [77, 'present', 'surprised'], [146, 'slump', 'sad']]),
        gaze: lf >= 146 ? [-0.3, 0.6, 7.55] : [0.42, 1.7, 7.0] }),
    ], fx: NOFX };
  if (name === 's4') return { ...B, // chat teman lf8 DULU, notifikasi menimpa lf38, catatan lf68
    people: [
      raka([-0.48, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [38, 'present', 'surprised'], [68, 'present', 'worried']]),
        gaze: [0.42, 1.7, 7.0] }),
    ], fx: NOFX };
  if (name === 's5') return { ...B, // HP Ibu dimatikan+diletakkan jauh lf22-56, HP Raka menyala lf89, catatan lf111
    people: [
      raka([-0.48, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [89, 'present', 'shock']]),
        gaze: lf < 22 ? [0.3, 0.85, 7.4] : lf < 80 ? [-0.3, 0.9, 7.4] : [0.42, 1.7, 7.0] }),
    ], fx: NOFX };
  if (name === 's6') return { ...B, // pura-pura tidur mata TERBUKA di kasur; cahaya+langkah Ayah lf57, jam lf114
    people: [
      raka([-0.5, -0.05, 7.25], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'worried'], [57, 'idle', 'surprised']]),
        gaze: [0.62, 1.3, 6.9] }),
      // Ayah baru masuk frame saat kata "dengar langkah" (27.61s = lf57), berjalan pelan di pintu bercahaya
      ...(lf >= 57 ? [darso([1.12 - 0.4 * ease((lf - 57) / 63), 0, 6.95],
        { ry: 180, ...seq(lf, [[57, 'walk', 'neutral'], [125, 'idle', 'neutral']]), gaze: [-0.5, 0.8, 7.25] })] : []),
    ], fx: NOFX };
  if (name === 's7') return { ...B, // TWIST dapur hangat: Ayah pegang HP akun Ibu, Raka di pintu; teks AKUN IBU lf48
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'shock'], [90, 'idle', 'surprised']]), gaze: [0.5, 1.1, 7.2] }),
      darso([0.5, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'present', 'surprised'], [1, 'talk', 'worried'], [86, 'present', 'worried']]),
        talk: lf >= 1 && lf < 86, gaze: [-0.52, 1.1, 7.2] }),
    ],
    // judul hanya setelah kata "ayahku" (36.14s, lf161)
    fx: { ...NOFX, title: lf >= 161 ? "TERNYATA AYAH?!" : null } };
  if (name === 's8') return { ...B, // Ayah menatap gelas teh fisik besar, Raka di seberang; tanpa sign
    people: [
      raka([-0.47, -0.05, 7.2], { ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [0.47, 1.0, 7.2] }),
      darso([0.47, -0.05, 7.2], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'sad'], [1, 'talk', 'sad'], [100, 'idle', 'sad']]),
        talk: lf >= 1 && lf < 100, gaze: [0, 0.75, 7.5] }),
    ], fx: NOFX };
  if (name === 's9') return { ...B, // nominal sejak lf0, jam 03.03 lf41 (lahir), paham lf126, judul lf185 (kelahiranku)
    people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [126, 'present', 'happy']]), gaze: [0.5, 1.1, 7.2] }),
      darso([0.5, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'present', 'happy'], [1, 'talk', 'happy'], [91, 'present', 'happy']]),
        talk: lf >= 1 && lf < 91, gaze: [-0.52, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 185 ? "03.03 = JAM LAHIRKU" : null } };
  // CLOSING: kirim balik lf26, catatan lf62, peluk lf75-92 rapat, CTA bertahap lf92/137/157
  const hug = ease((lf - 75) / 17);
  return { ...B,
    people: [
      raka([-0.55 + 0.2 * hug, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [0.45, 1.1, 7.2] }),
      darso([0.55 - 0.2 * hug, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-0.45, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, cta: lf >= 157 ? 3 : lf >= 137 ? 2 : lf >= 92 ? 1 : 0 } };
};
