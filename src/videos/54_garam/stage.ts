// 54_garam — Raka tabur garam sumur vs pompa Pak RT. Pose/aksi beda tiap adegan.
// Tokoh: raka (kaos kuning), pakrtgaram (peci+kumis+batik cokelat lebar), ibutetangga (sanggul hijau).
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
  if (name === 's1') return { ...B, people: [ // subuh: Raka jongkok tabur garam, Ibu menunjuk heran
      raka([-0.3, 0, 7.5], { dir: -1, ...seq(lf, [[0,'crouch','neutral'],[110,'crouch','smirk'],[205,'point','surprised']]), talk: true, gaze: [-0.85,0.6,7.0] }),
      ibu([0.62, 0, 7.32], { dir: -1, ...seq(lf, [[0,'point','worried'],[150,'shakeHead','surprised'],[235,'point','worried']]), gaze: [-0.3,0.8,7.5] }),
    ], fx: NOFX };
  if (name === 's2') return { ...B, people: [ // wide: sumur tua vs pompa mahal, tiga langkah
      raka([-0.32, 0, 7.55], { dir: -1, ...seq(lf, [[0,'present','happy'],[160,'point','proud']]), talk: true, gaze: [-0.85,0.8,7.0] }),
      rt([0.4, 0, 7.55], { ...seq(lf, [[0,'proud','smug'],[160,'point','proud']]), gaze: [0.88,0.8,7.0] }),
    ], fx: NOFX };
  if (name === 's3') return { ...B, people: [ // kontras: garam segenggam vs pompa+filter+obat, RT bangga
      raka([-0.34, 0, 7.5], { dir: -1, ...seq(lf, [[0,'crouch','neutral'],[170,'idle','smirk']]), talk: lf < 185, gaze: [-0.85,0.6,7.0] }),
      rt([0.48, 0, 7.42], { ...seq(lf, [[0,'proud','proud'],[185,'flex','grin'],[260,'proud','smug']]), talk: lf >= 185, gaze: [-0.34,1.0,7.5] }),
    ], fx: NOFX };
  if (name === 's4') return { ...B, people: [ // hujan 3 hari: semua kaget, RT pegang botol obat
      raka([-0.62, 0, 7.5], { ...seq(lf, [[0,'shock','shock'],[70,'idle','worried']]), talk: lf < 190, sweat: lf < 30, gaze: [0,2.2,6.0] }),
      ibu([-0.02, 0, 7.28], { ...seq(lf, [[0,'shock','surprised'],[80,'shakeHead','worried']]), gaze: [0.62,1.0,7.5] }),
      rt([0.64, 0, 7.5], { ...seq(lf, [[0,'shock','shock'],[70,'present','worried'],[190,'point','smug']]), talk: lf >= 190, sweat: lf >= 10 && lf < 40, gaze: [0.88,0.7,7.0] }),
    ], fx: NOFX };
  if (name === 's5') return { ...B, people: [ // ember kuning karat vs jernih, RT menuduh menunjuk
      raka([-0.52, 0, 7.52], { ...seq(lf, [[0,'idle','smirk'],[110,'present','happy'],[230,'shrug','surprised']]), talk: lf < 230, gaze: [0.55,1.0,7.45] }),
      rt([0.55, 0, 7.45], { dir: -1, ...seq(lf, [[0,'shock','shock'],[95,'crouch','worried'],[230,'point','angry']]), talk: lf >= 230, sweat: lf < 30, gaze: [-0.52,1.0,7.52] }),
    ], fx: NOFX };
  if (name === 's6') return { ...B, people: [ // RT frustrasi: tuang obat, kuras/pompa, menyerah
      raka([-0.88, 0, 7.25], { ...seq(lf, [[0,'idle','worried'],[200,'shakeHead','sad']]), talk: true, gaze: [0.4,0.9,7.45] }),
      rt([0.4, 0, 7.48], { ...seq(lf, [[0,'present','worried'],[90,'push','angry'],[210,'crouch','tired'],[285,'slump','sad']]), gaze: [0.88,0.6,7.0] }),
    ], fx: NOFX };
  if (name === 's7') return { ...B, people: [ // zoom kerak besi: Raka menjelaskan, RT mikir lalu angguk
      raka([-0.66, 0, 7.52], { ...seq(lf, [[0,'present','neutral'],[150,'point','happy'],[270,'present','proud']]), talk: true, gaze: [0,1.18,7.12] }),
      rt([0.7, 0, 7.42], { dir: -1, ...seq(lf, [[0,'think','surprised'],[200,'nodHead','neutral'],[300,'idle','happy']]), gaze: [0,1.18,7.12] }),
    ], fx: NOFX };
  if (name === 's8') return { ...B, people: [ // analogi ketel: Raka tunjuk ketel, RT silang tangan -> mikir
      raka([-0.68, 0, 7.52], { ...seq(lf, [[0,'point','neutral'],[160,'present','worried']]), talk: true, gaze: [0,1.1,7.12] }),
      rt([0.72, 0, 7.42], { dir: -1, ...seq(lf, [[0,'cross','smug'],[170,'think','surprised'],[260,'nodHead','neutral']]), gaze: [0,1.1,7.12] }),
    ], fx: NOFX };
  if (name === 's9') return { ...B, people: [ // demo 3 cara: tabur -> diamkan semalaman -> timba pagi
      raka([-0.42, 0, 7.52], { dir: -1, ...seq(lf, [[0,'present','happy'],[70,'crouch','neutral'],[175,'idle','closed'],[250,'pull','proud'],[345,'point','worried']]), talk: true, gaze: [-0.85,0.7,7.0] }),
      rt([0.58, 0, 7.42], { dir: -1, ...seq(lf, [[0,'idle','neutral'],[175,'think','neutral'],[300,'nodHead','happy'],[400,'idle','happy']]), gaze: [-0.42,0.9,7.52] }),
    ], fx: NOFX };
  return { ...B, people: [ // s10: RT bawa mangkuk kosong minta diajarin, Raka wave CTA
      raka([-0.5, 0, 7.52], { ...seq(lf, [[0,'idle','happy'],[170,'present','happy'],[255,'wave','grin']]), talk: lf >= 170, gaze: lf >= 255 ? 'cam' : [0.55,0.9,7.45] }),
      ibu([0.0, 0, 7.4], { dir: -1, ...seq(lf, [[0,'idle','happy'],[200,'nodHead','happy']]), gaze: [-0.5,1.0,7.52] }),
      rt([0.58, 0, 7.48], { dir: -1, ...seq(lf, [[0,'crouch','sad'],[85,'present','worried'],[170,'idle','happy'],[255,'wave','happy']]), talk: lf >= 85 && lf < 170, gaze: [-0.5,1.0,7.52] }),
    ], fx: { ...NOFX, cta: lf >= 255 ? 1 : 0 } };
};
