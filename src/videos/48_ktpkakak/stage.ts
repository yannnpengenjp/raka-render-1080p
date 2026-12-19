// EP48 "KTP-KU DIPAKAI KAKAKKU" — staging. Sinkron lf kata asli (timeline.ts):
// s1 saldo lf23, judul lf58; s2 Rp4,7jt lf85 turun lf123; s3 pinjol lf73 KTP lf115;
// s4 Ibu bicara lf70; s5 kartu lf35/47 total lf70; s6 penagih masuk lf10 kertas lf52;
// s7 Dimas bicara lf51-113 REC lf175; s8 rekaman lf105; s9 HP turun lf118 judul lf170;
// s10 CTA lf71/102. Raka tidak menatap kamera; HP hijau selalu tangan kanan.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const PROP_CARD: V3 = [0.42, 1.74, 7.0];
export const PROP_TOP: V3 = [0, 2.0, 7.0];
export const PROP_DOOR: V3 = [0.55, 1.3, 6.9];

const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), ibraka = P('ibraka'), kakdimas = P('kakdimas'), penagih = P('penagih');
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

  if (name === 's1') return { ...B, // HOOK saldo 47 ribu
    people: [raka([-0.42, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [28, 'present', 'shock']]),
      gaze: [0.42, 1.7, 7.0] })],
    fx: { ...NOFX, title: lf >= 53 ? 'TABUNGANKU TINGGAL 47 RIBU' : null } };
  if (name === 's2') return { ...B, // flashback menabung -> hilang semalam
    people: [raka([-0.42, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [101, 'present', 'surprised'], [145, 'slump', 'shock']]),
      gaze: lf < 101 ? [-0.1, 0.8, 7.5] : [0.42, 1.7, 7.0] })],
    fx: { ...NOFX, title: lf >= 145 ? 'TABUNGAN 2 TAHUN HILANG SEMALAM' : null } };
  if (name === 's3') return { ...B, // pinjol atas namaku, KTP dipakai Kak Dimas
    people: [raka([-0.42, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [98, 'present', 'shock'], [141, 'present', 'angry']]),
      gaze: [0.42, 1.7, 7.0] })],
    fx: { ...NOFX, title: lf >= 121 ? 'PINJOL ATAS NAMAKU?!' : null } };
  if (name === 's4') return { ...B, // Ibu di dapur membelakangi, membela kakak
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [62, 'slump', 'sad']]), gaze: [0.47, 1.1, 7.2] }),
      ibraka([0.5, 0, 7.05], { ry: 180, view: 'back', ...seq(lf, [[0, 'idle', 'neutral'], [62, 'talk', 'worried'], [122, 'idle', 'sad']]),
        talk: lf >= 62 && lf < 122, gaze: [-0.47, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 62 ? 'IBU MALAH MEMBELA KAKAK' : null } };
  if (name === 's5') return { ...B, // 3 aplikasi, total 9 juta
    people: [raka([-0.42, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [50, 'present', 'surprised'], [98, 'present', 'shock']]),
      gaze: [0.42, 1.7, 7.0] })],
    fx: { ...NOFX, title: lf >= 98 ? '3 APLIKASI, 9 JUTA?!' : null } };
  if (name === 's6') return { ...B, // penagih datang, yang dicari aku
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [40, 'present', 'surprised'], [97, 'slump', 'shock']]),
        gaze: [0.47, 1.1, 7.2] }),
      ...(lf >= 8 ? [penagih([1.15 - 0.65 * ease((lf - 8) / 32), 0, 7.15],
        { ry: 180, ...seq(lf, [[8, 'walk', 'angry'], [40, 'present', 'angry']]), gaze: [-0.47, 1.1, 7.2] })] : []),
    ],
    fx: { ...NOFX, title: lf >= 97 ? 'YANG DITAGIH MALAH AKU' : null } };
  if (name === 's7') return { ...B, // malam: Dimas mengaku, HP Raka merekam di saku
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [110, 'idle', 'angry'], [186, 'idle', 'surprised']]),
        gaze: [0.47, 1.1, 7.2] }),
      kakdimas([0.5, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [56, 'talk', 'sad'], [118, 'slump', 'sad']]),
        talk: lf >= 56 && lf < 118, gaze: [-0.47, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 186 ? 'DIA NGGAK TAHU DIREKAM' : null } };
  if (name === 's8') return { ...B, // Raka melawan di dapur, rekaman di aku
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'angry'], [104, 'present', 'proud']]), gaze: [0.47, 1.1, 7.2] }),
      ibraka([0.5, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [104, 'slump', 'sad']]), gaze: [-0.47, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 104 ? 'REKAMANNYA ADA DI AKU' : null } };
  if (name === 's9') return { ...B, // cliffhanger: Ibu yang kasih KTP
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [120, 'slump', 'shock']]), gaze: [0.47, 1.1, 7.2] }),
      ibraka([0.5, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'slump', 'sad'], [120, 'talk', 'sad'], [200, 'slump', 'sad']]),
        talk: lf >= 120 && lf < 200, gaze: [-0.47, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 182 ? 'IBU YANG KASIH KTP-KU?!' : null } };
  // s10 CTA moral
  return { ...B,
    people: [raka([-0.42, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'sad'], [57, 'present', 'worried']]),
      gaze: [0.42, 1.7, 7.0] })],
    fx: { ...NOFX, cta: lf >= 78 ? 2 : lf >= 57 ? 1 : 0 } };
};
