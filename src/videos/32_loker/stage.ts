// "Loker HP Nomor Sembilan" — staging (10 adegan, 60 detik). Naskah #021.
// Audio asli: beats s1 0.00 s2 6.68 s3 13.91 s4 17.54 s5 21.98 s6 27.23
// s7 35.33 s8 40.21 s9 54.12 s10 56.45 CTA VO (gap dirapatkan 0.10, 15 Des).
// ZONA: SEKOLAH x0 (lorong loker/kelas s1,s2,s4,s5,s6,s7), KANTIN-KEBUN
// x-14 (misi surat s3), PASAR x+14 (flashback Ibu s8, lapak s9/s10).
// Motif: "klang" loker + garis hijau muda wangi minyak kayu putih.
// Raka TIDAK menatap kamera. Pak Hadi = pakharun (kumis putih), Ibu =
// buningsih (kerudung krem + celemek) — karakter lama, cukup dekat.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const LOKER: V3 = [0.9, 1.3, 6.9];   // deretan loker hijau no.9
export const SURAT: V3 = [0.0, 1.35, 6.9];  // amplop / surat misi
export const BUKU: V3 = [0.0, 1.3, 6.9];    // buku tahunan lama
export const LAPAK: V3 = [14.0, 1.1, 6.9];  // lapak kue Ibu

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('teenraka'), hadi = P('pakharun'), ibu = P('buningsih');
const teman1 = P('teman1'), teman2 = P('teman2'), murid = P('murid');
const kebun = P('paktris'), kepsek = P('pakhendra'), pembeli = P('wanita');

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; loker: boolean; surat: boolean; buku: boolean;
        lapak: boolean; wangi: boolean; pelangi: boolean; cta: boolean };
};
const NOFX = { title: null as string | null, loker: false, surat: false, buku: false,
  lapak: false, wangi: false, pelangi: false, cta: false };

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 8, nStoryCars: 0 };

  if (name === 's1') return { ...B, // HOOK lorong loker: amplop di loker 9
    people: [raka([-0.8, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [90, 'idle', 'worried']]), gaze: [0.9, 1.3, 6.9] })],
    fx: { ...NOFX, title: lf >= 40 ? 'SURAT MISTERIUS DI LOKER' : null, loker: true, surat: true, wangi: lf >= 100 } };
  if (name === 's2') return { ...B, // LATAR aturan baru, siswa berduka
    people: [
      kepsek([1.2, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'present', 'proud']]), gaze: [-0.8, 1.2, 7.6] }),
      raka([-0.8, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [150, 'talk', 'angry']]), talk: lf >= 153 && lf < 217, gaze: [1.2, 1.2, 7.2] }),
      teman1([-1.9, 0, 7.9], { ry: 0, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [0.9, 1.3, 6.9] }),
    ],
    fx: { ...NOFX, loker: true } };
  if (name === 's3') return { ...B, // SURAT-SURAT misi di kantin/kebun
    people: [
      raka([-14.8, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [60, 'idle', 'happy']]), gaze: [-13.4, 1.1, 7.6] }),
      murid([-13.4, 0, 7.6], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'sad'], [60, 'idle', 'happy']]), gaze: [-14.8, 1.2, 7.6] }),
      kebun([-12.2, 0, 8.0], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-14.8, 1.2, 7.6] }),
    ],
    fx: { ...NOFX, surat: true, wangi: true, pelangi: lf >= 70 } };
  if (name === 's4') return { ...B, // MISDIRECT secret admirer, Raka GR
    people: [
      raka([-0.8, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'smug'], [70, 'idle', 'happy']]), gaze: [0.9, 1.3, 6.9] }),
      teman1([0.9, 0, 7.9], { ry: 180, ...seq(lf, [[0, 'bounce', 'grin']]), gaze: [-0.8, 1.2, 7.6] }),
      teman2([1.9, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'cheer', 'happy']]), gaze: [-0.8, 1.2, 7.6] }),
    ],
    fx: { ...NOFX, title: lf >= 30 ? 'SECRET ADMIRER?' : null, loker: true } };
  if (name === 's5') return { ...B, // PETUNJUK: Pak Hadi menulis kidal di papan
    people: [
      hadi([1.1, 0, 7.3], { ry: 180, ...seq(lf, [[0, 'present', 'angry']]), gaze: [-0.9, 1.2, 7.6] }),
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [100, 'idle', 'shock']]), gaze: [1.1, 1.2, 7.3] }),
    ],
    fx: { ...NOFX, title: lf >= 90 ? 'PAK HADI?!' : null, surat: true, wangi: lf >= 40 } };
  if (name === 's6') return { ...B, // TWIST 1 subuh: Pak Hadi cuma kurir
    people: [
      raka([-1.1, 0, 7.8], { ry: 0, ...seq(lf, [[0, 'talk', 'surprised'], [55, 'idle', 'surprised']]), talk: lf < 54, gaze: [0.9, 1.2, 7.4] }),
      hadi([0.9, 0, 7.4], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [58, 'talk', 'smirk'], [175, 'present', 'neutral']]), talk: lf >= 58 && lf < 173, gaze: [-1.1, 1.2, 7.8] }),
    ],
    fx: { ...NOFX, loker: true, surat: lf >= 175, wangi: lf >= 175 } };
  if (name === 's7') return { ...B, // PETUNJUK TERAKHIR buku tahunan
    people: [
      hadi([1.0, 0, 7.4], { ry: 180, ...seq(lf, [[0, 'present', 'sad'], [15, 'talk', 'sad']]), talk: lf < 144, gaze: [-0.9, 1.2, 7.6] }),
      raka([-0.9, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [0, 1.3, 6.9] }),
    ],
    fx: { ...NOFX, buku: true } };
  if (name === 's8') return { ...B, // TWIST 2 flashback pasar subuh: Ibu menulis
    people: [
      ibu([14.9, 0, 7.5], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'tired']]), gaze: [14.0, 1.0, 6.9] }),
      raka([13.1, 0, 7.7], { ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [200, 'idle', 'sad']]), gaze: [14.9, 1.1, 7.5] }),
    ],
    fx: { ...NOFX, title: lf >= 210 ? 'IBU YANG NULIS' : null, lapak: true, surat: true, wangi: true } };
  if (name === 's9') return { ...B, // RESOLUSI lapak: gantian kirim misi
    people: [
      raka([13.2, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [8, 'talk', 'happy']]), talk: lf < 68, gaze: [14.8, 1.1, 7.5] }),
      ibu([14.8, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [35, 'idle', 'happy']]), gaze: [13.2, 1.2, 7.6] }),
    ],
    fx: { ...NOFX, lapak: true, surat: true, wangi: true } };
  return { ...B, // s10 penutup + CTA: Raka jaga lapak, Ibu tidur di bangku
    people: [
      raka([13.4, 0, 7.6], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [2, 'talk', 'happy']]), talk: lf >= 2 && lf < 98, gaze: [15.0, 1.1, 7.6] }),
      ibu([14.2, 0, 8.1], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'closed']]), gaze: [14.0, 1.0, 6.9] }),
      pembeli([15.2, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [13.4, 1.2, 7.6] }),
    ],
    fx: { ...NOFX, lapak: true, cta: true } };
};
