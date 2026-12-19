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
    people: [raka([-0.42, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [23, 'present', 'shock']]),
      gaze: [0.42, 1.7, 7.0] })],
    fx: { ...NOFX, title: lf >= 58 ? 'TABUNGANKU TINGGAL 47 RIBU' : null } };
  if (name === 's2') return { ...B, // flashback menabung -> hilang semalam
    people: [raka([-0.42, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'happy'], [85, 'present', 'surprised'], [123, 'slump', 'shock']]),
      gaze: lf < 85 ? [-0.1, 0.8, 7.5] : [0.42, 1.7, 7.0] })],
    fx: { ...NOFX, title: lf >= 123 ? 'TABUNGAN 2 TAHUN HILANG SEMALAM' : null } };
  if (name === 's3') return { ...B, // pinjol atas namaku, KTP dipakai Kak Dimas
    people: [raka([-0.42, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [73, 'present', 'shock'], [115, 'present', 'angry']]),
      gaze: [0.42, 1.7, 7.0] })],
    fx: { ...NOFX, title: lf >= 104 ? 'PINJOL ATAS NAMAKU?!' : null } };
  if (name === 's4') return { ...B, // Ibu di dapur membelakangi, membela kakak
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [70, 'slump', 'sad']]), gaze: [0.47, 1.1, 7.2] }),
      ibraka([0.5, 0, 7.05], { ry: 180, view: 'back', ...seq(lf, [[0, 'idle', 'neutral'], [70, 'talk', 'worried'], [146, 'idle', 'sad']]),
        talk: lf >= 70 && lf < 146, gaze: [-0.47, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 70 ? 'IBU MALAH MEMBELA KAKAK' : null } };
  if (name === 's5') return { ...B, // 3 aplikasi, total 9 juta
    people: [raka([-0.42, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [35, 'present', 'surprised'], [70, 'present', 'shock']]),
      gaze: [0.42, 1.7, 7.0] })],
    fx: { ...NOFX, title: lf >= 81 ? '3 APLIKASI, 9 JUTA?!' : null } };
  if (name === 's6') return { ...B, // penagih datang, yang dicari aku
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [52, 'present', 'surprised'], [125, 'slump', 'shock']]),
        gaze: [0.47, 1.1, 7.2] }),
      ...(lf >= 10 ? [penagih([1.15 - 0.65 * ease((lf - 10) / 32), 0, 7.15],
        { ry: 180, ...seq(lf, [[10, 'walk', 'angry'], [42, 'present', 'angry']]), gaze: [-0.47, 1.1, 7.2] })] : []),
    ],
    fx: { ...NOFX, title: lf >= 125 ? 'YANG DITAGIH MALAH AKU' : null } };
  if (name === 's7') return { ...B, // malam: Dimas mengaku, HP Raka merekam di saku
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [113, 'idle', 'angry'], [175, 'idle', 'surprised']]),
        gaze: [0.47, 1.1, 7.2] }),
      kakdimas([0.5, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [51, 'talk', 'sad'], [124, 'slump', 'sad']]),
        talk: lf >= 51 && lf < 124, gaze: [-0.47, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 175 ? 'DIA NGGAK TAHU DIREKAM' : null } };
  if (name === 's8') return { ...B, // Raka melawan di dapur, rekaman di aku
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'angry'], [105, 'present', 'proud']]), gaze: [0.47, 1.1, 7.2] }),
      ibraka([0.5, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [105, 'slump', 'sad']]), gaze: [-0.47, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 105 ? 'REKAMANNYA ADA DI AKU' : null } };
  if (name === 's9') return { ...B, // cliffhanger: Ibu yang kasih KTP
    people: [
      raka([-0.47, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'worried'], [118, 'slump', 'shock']]), gaze: [0.47, 1.1, 7.2] }),
      ibraka([0.5, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'slump', 'sad'], [118, 'talk', 'sad'], [204, 'slump', 'sad']]),
        talk: lf >= 118 && lf < 204, gaze: [-0.47, 1.1, 7.2] }),
    ],
    fx: { ...NOFX, title: lf >= 170 ? 'IBU YANG KASIH KTP-KU?!' : null } };
  // s10 CTA moral
  return { ...B,
    people: [raka([-0.42, 0, 7.2], { ry: 0, ...seq(lf, [[0, 'present', 'sad'], [71, 'present', 'worried']]),
      gaze: [0.42, 1.7, 7.0] })],
    fx: { ...NOFX, cta: lf >= 102 ? 2 : lf >= 71 ? 1 : 0 } };
};
