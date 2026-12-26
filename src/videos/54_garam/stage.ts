// 54_garam — Raka tabur garam sumur vs pompa Pak RT. Pose/aksi beda tiap adegan.
// Koreksi Edrian 26 Des: jongkok dalam terbaca (bukan berdiri), tabur HANYA s1+s9,
// s4 berteduh di teras saat hujan, ekspresi/gaze/talk per beat naskah, kaki napak tanah/teras.
// Tokoh: raka (kaos kuning), pakrtgaram (peci+kumis+batik cokelat), ibutetangga (sanggul hijau).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
export const SUMUR: V3 = [-0.85, 0.8, 7.0];
export const POMPA: V3 = [0.88, 0.7, 7.0];
export const KERAK: V3 = [0, 1.18, 7.12];
export const EMBER: V3 = [0.08, 0.32, 7.68];
const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), rt = P('pakrtgaram'), ibu = P('ibutetangga');
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: number; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: 0, props: [] as string[], motif: false };
export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 6, nStoryCars: 0 };
  if (name === 's1') return { ...B, people: [ // subuh: Raka JONGKOK menabur garam (seluruh adegan), Ibu heran berbisik
      raka([-0.4, 0, 7.54], { dir: -1, ...seq(lf, [[0,'jongkok','neutral'],[183,'jongkok','surprised']]),
        talk: lf < 183, gaze: lf < 183 ? [-0.85,0.55,7.0] : [0.16,0.95,8.04] }),
      ibu([0.16, 0, 8.04], { dir: -1, ...seq(lf, [[0,'present','worried'],[120,'shakeHead','surprised'],[183,'present','worried']]),
        talk: lf >= 183, gaze: [-0.3,0.55,7.5] }),
    ], fx: NOFX };
  if (name === 's2') return { ...B, people: [ // wide: sumur tua vs pompa mahal, tiga langkah
      raka([-0.32, 0, 7.55], { dir: -1, ...seq(lf, [[0,'present','happy'],[88,'point','proud']]), talk: true, gaze: [-0.85,0.8,7.0] }),
      rt([0.4, 0, 7.55], { ...seq(lf, [[0,'proud','smug'],[220,'point','proud']]), gaze: [0.88,0.8,7.0] }),
    ], fx: NOFX };
  if (name === 's3') return { ...B, people: [ // kontras modal: Raka jongkok pegang mangkuk (TANPA menabur), RT bangga flex
      raka([-0.34, 0, 7.5], { dir: -1, ...seq(lf, [[0,'jongkokDiam','neutral'],[200,'idle','smirk']]),
        talk: lf < 217, gaze: lf < 200 ? [-0.34,0.35,7.74] : [0.48,1.0,7.42] }),
      rt([0.48, 0, 7.42], { ...seq(lf, [[0,'proud','proud'],[73,'proud','grin'],[217,'proud','smug']]),
        talk: lf >= 217, gaze: [-0.34,0.8,7.5] }),
    ], fx: NOFX };
  if (name === 's4') return { ...B, people: [ // hujan 3 hari: semua BERTEDUH di gazebo (platform y0.18), hujan deras di luar, sumur/pompa kehujanan
      raka([-2.43, 0.18, 6.55], { ...seq(lf, [[0,'shock','shock'],[80,'idle','worried']]), talk: lf < 188, sweat: lf < 30, gaze: [0.2,1.6,7.8] }),
      ibu([-2.05, 0.18, 6.48], { ...seq(lf, [[0,'shock','surprised'],[90,'shakeHead','worried']]), gaze: [-1.67,1.1,6.55] }),
      rt([-1.67, 0.18, 6.55], { ...seq(lf, [[0,'genggam','shock'],[80,'genggam','worried'],[188,'genggam','smug']]),
        talk: lf >= 188, sweat: lf >= 10 && lf < 40, gaze: [0.88,0.7,7.0] }),
    ], fx: NOFX };
  if (name === 's5') return { ...B, people: [ // ember kuning karat vs jernih, RT jongkok periksa lalu menuduh menunjuk
      raka([-0.52, 0, 7.52], { ...seq(lf, [[0,'idle','smirk'],[110,'present','happy'],[202,'shrug','surprised']]),
        talk: lf < 202, gaze: [0.55,0.9,7.45] }),
      rt([0.55, 0, 7.45], { dir: -1, ...seq(lf, [[0,'shock','shock'],[80,'jongkokDiam','worried'],[202,'point','angry']]),
        talk: lf >= 202, sweat: lf < 30, gaze: lf < 202 ? [0.42,0.35,7.78] : [-0.52,1.0,7.52] }),
    ], fx: NOFX };
  if (name === 's6') return { ...B, people: [ // RT frustrasi: tuang obat, pompa/kuras, menyerah slump
      raka([-0.95, 0, 7.7], { ...seq(lf, [[0,'idle','worried'],[223,'shakeHead','sad']]), talk: true, gaze: [0.4,0.9,7.48] }),
      rt([0.55, 0, 7.52], { ...seq(lf, [[0,'tuang','worried'],[90,'push','angry'],[210,'crouch','tired'],[260,'slump','sad']]),
        gaze: [0.88,0.6,7.0] }),
    ], fx: NOFX };
  if (name === 's7') return { ...B, people: [ // kerak besi: Raka menjelaskan (tanpa menabur), RT mikir lalu angguk
      raka([-0.66, 0, 7.52], { ...seq(lf, [[0,'present','neutral'],[170,'point','happy'],[251,'present','proud']]),
        talk: true, gaze: [0,1.18,7.12] }),
      rt([0.7, 0, 7.42], { dir: -1, ...seq(lf, [[0,'think','surprised'],[200,'nodHead','neutral'],[270,'idle','happy']]),
        gaze: [0,1.18,7.12] }),
    ], fx: NOFX };
  if (name === 's8') return { ...B, people: [ // analogi ketel: Raka tunjuk ketel, RT silang tangan -> mikir -> angguk
      raka([-0.68, 0, 7.52], { ...seq(lf, [[0,'point','neutral'],[193,'present','worried']]), talk: true, gaze: [0,1.1,7.12] }),
      rt([0.72, 0, 7.42], { dir: -1, ...seq(lf, [[0,'cross','smug'],[170,'think','surprised'],[260,'nodHead','neutral']]),
        gaze: [0,1.1,7.12] }),
    ], fx: NOFX };
  if (name === 's9') return { ...B, people: [ // demo 3 cara: tabur (jongkok) -> diamkan -> timba pagi -> peringatan
      raka([-0.4, 0, 7.54], { dir: -1, ...seq(lf, [[0,'present','happy'],[44,'jongkok','neutral'],[169,'idle','closed'],[194,'timba','proud'],[306,'point','worried']]),
        talk: true, gaze: lf < 44 ? 'cam' : lf < 194 ? [-0.85,0.55,7.0] : [-0.72,0.8,7.4] }),
      rt([0.58, 0, 7.42], { dir: -1, ...seq(lf, [[0,'idle','neutral'],[138,'think','neutral'],[260,'nodHead','happy'],[380,'idle','happy']]),
        gaze: [-0.45,0.9,7.55] }),
    ], fx: NOFX };
  return { ...B, people: [ // s10: RT PEGANG mangkuk kosong dua tangan minta diajarin, Raka wave CTA
      raka([-0.56, 0, 7.52], { dir: -1, ...seq(lf, [[0,'idle','smirk'],[154,'present','smirk'],[286,'wave','grin']]),   // gate9: dir sama s1/s3, plester tetap pipi kanan
        talk: lf >= 154, gaze: lf >= 286 ? 'cam' : [0.58,0.9,7.48] }),
      ibu([0.1, 0, 7.4], { dir: -1, ...seq(lf, [[0,'idle','smug'],[200,'nodHead','smug'],[286,'wave','grin']]),
        gaze: lf >= 286 ? 'cam' : [0.58,0.9,7.48] }),
      rt([0.7, 0, 7.48], { dir: -1, ...seq(lf, [[0,'pegang','sad'],[116,'pegang','worried'],[170,'pegang','happy']]),
        talk: lf >= 116 && lf < 154, gaze: [-0.5,1.0,7.52] }),
    ], fx: { ...NOFX, cta: lf >= 286 ? 1 : 0 } };
};
