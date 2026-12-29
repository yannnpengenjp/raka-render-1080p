// 55_bawang — Raka tanam bawang di atap vs pot Pak RT. Pose/aksi beda tiap adegan, konteks naskah:
// siram HANYA s3+s9, hujan s4 semua berteduh gazebo, panen s5, nampan kosong dipegang RT s10.
// LIP-SYNC: talk HANYA pembicara dialog (timing kata VO) / Raka presenter s7-s9+CTA; narasi = semua mulut diam.
// Tokoh: raka (polo kuning 3 kancing, poni+plester), pakrtgaram (peci+kumis+batik), ibutetangga (sanggul hijau, muka bersih).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
export const NAMPAN: V3 = [-1.0, 2.35, 6.35];
export const POT: V3 =[0.56, 0.46, 7.05];
export const KERANJANG: V3 = [-0.62, 0.3, 7.95];
export const CARD: V3 = [0, 1.24, 7.12];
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
  if (name === 's1') return { ...B, people: [ // subuh: Raka di tangga PEGANG nampan bawang menuju atap seng, Ibu heran di bawah
      raka([-0.55, 0.72, 6.6], { dir: -1, ...seq(lf, [[0,'pegang','neutral'],[229,'pegang','happy']]),
        talk: lf >= 239 && lf < 303, gaze: lf < 118 ? [-1.0,2.35,6.35] : [0.3,1.0,7.3] }),
      ibu([0.3, 0, 7.3], { dir: -1, ...seq(lf, [[0,'present','worried'],[123,'shakeHead','surprised'],[229,'present','worried']]),
        talk: lf >= 156 && lf < 239, gaze: [-0.55,1.6,6.72] }),
    ], fx: NOFX };
  if (name === 's2') return { ...B, people: [ // pagi dua rumah: RT ketawa sombong pot+karung, Raka tenang
      raka([-0.58, 0, 7.55], { dir: -1, ...seq(lf, [[0,'idle','smirk'],[214,'present','happy']]),
        talk: lf >= 226 && lf < 267, gaze: [0.18,1.0,7.5] }),
      rt([0.18, 0, 7.5], { ...seq(lf, [[0,'proud','grin'],[80,'point','smug'],[166,'proud','proud'],[214,'idle','smug']]),
        talk: lf >= 32 && lf < 127, gaze: lf < 80 ? [-0.58,1.0,7.55] : [0.66,0.5,7.05] }),
    ], fx: NOFX };
  if (name === 's3') return { ...B, people: [ // siang terik: RT siram berkali-kali sampai genang, Raka cek jari lalu siram secukupnya di tangga
      raka([-0.55, 1.42, 6.55], { dir: -1, ...seq(lf, [[0,'point','neutral'],[167,'tuang','neutral'],[298,'idle','smirk']]),
        talk: false, gaze: [-1.0,2.35,6.35] }),
      rt([0.18, 0, 7.5], { ...seq(lf, [[0,'tuang','proud'],[130,'tuang','grin'],[305,'shock','surprised']]),
        talk: false, sweat: lf >= 305, gaze: [0.66,0.55,7.05] }),
    ], fx: NOFX };
  if (name === 's4') return { ...B, people: [ // hujan deras: BERTEDUH gazebo, pot RT tergenang di luar, nampan berpelindung transparan
      raka([-0.62, 0, 7.55], { ...seq(lf, [[0,'idle','worried'],[174,'point','neutral'],[286,'idle','smirk']]),
        talk: false, gaze: [-1.0,2.35,6.35] }),
      rt([0.08, 0, 7.55], { ...seq(lf, [[0,'shock','shock'],[122,'genggam','worried'],[286,'genggam','sad']]),
        talk: lf >= 287, sweat: lf < 30, gaze: [0.66,0.5,7.05] }),
    ], fx: NOFX };
  if (name === 's5') return { ...B, people: [ // pagi cerah: panen bawang segar, umbi RT busuk, Ibu heran
      raka([-0.62, 0, 7.55], { dir: -1, ...seq(lf, [[0,'pegang','proud'],[166,'present','happy'],[247,'idle','smirk']]),
        talk: false, gaze: lf < 166 ? [-0.62,0.35,7.95] : [0.02,1.0,7.6] }),
      ibu([0.02, 0, 7.6], { dir: -1, ...seq(lf, [[0,'idle','surprised'],[247,'present','surprised']]),
        talk: lf >= 236, gaze: [-0.62,0.6,7.7] }),
      rt([0.26, 0, 7.5], { dir: -1, ...seq(lf, [[0,'jongkokDiam','worried'],[166,'slump','sad']]),
        sweat: lf < 26, gaze: [0.66,0.4,7.05] }),
    ], fx: NOFX };
  if (name === 's6') return { ...B, people: [ // eskalasi: RT tambah pupuk/ganti tanah mahal tetap genang, garuk kepala; Raka tenang di tangga
      raka([-0.55, 1.05, 6.6], { dir: -1, ...seq(lf, [[0,'idle','smirk'],[213,'shakeHead','sad']]), gaze: [0.22,1.0,7.5] }),
      rt([0.22, 0, 7.5], { ...seq(lf, [[0,'tuang','angry'],[137,'push','angry'],[220,'think','tired']]),
        talk: lf >= 212, sweat: lf >= 137 && lf < 220, gaze: lf < 220 ? [0.66,0.5,7.05] : [-1.15,1.6,6.95] }),
    ], fx: NOFX };
  if (name === 's7') return { ...B, people: [ // reveal penampang tanah: Raka jelaskan, RT mikir lalu angguk
      raka([-0.52, 0, 7.52], { dir: -1, ...seq(lf, [[0,'present','neutral'],[148,'point','happy'],[263,'present','proud']]),
        talk: true, gaze: [0,1.24,7.12] }),
      rt([0.52, 0, 7.42], { dir: -1, ...seq(lf, [[0,'think','surprised'],[230,'nodHead','neutral'],[290,'idle','happy']]),
        gaze: [0,1.24,7.12] }),
    ], fx: NOFX };
  if (name === 's8') return { ...B, people: [ // analogi sepatu: Raka tunjuk kartu, RT silang tangan -> mikir -> angguk
      raka([-0.52, 0, 7.52], { dir: -1, ...seq(lf, [[0,'point','neutral'],[190,'present','worried']]),
        talk: true, gaze: [0,1.24,7.12] }),
      rt([0.52, 0, 7.42], { dir: -1, ...seq(lf, [[0,'cross','smug'],[174,'think','surprised'],[269,'nodHead','neutral']]),
        gaze: [0,1.24,7.12] }),
    ], fx: NOFX };
  if (name === 's9') return { ...B, people: [ // solusi 3 kunci: Raka siram pagi di tangga + naungan, RT angguk paham
      raka([-0.55, 1.42, 6.55], { dir: -1, ...seq(lf, [[0,'present','happy'],[175,'tuang','neutral'],[270,'point','worried']]),
        talk: true, gaze: lf < 64 ? 'cam' : [-1.0,2.35,6.35] }),
      rt([0.45, 0, 7.45], { dir: -1, ...seq(lf, [[0,'idle','neutral'],[127,'think','neutral'],[239,'nodHead','happy']]),
        gaze: [-0.55,1.9,6.55] }),
    ], fx: NOFX };
  return { ...B, people: [ // s10 senja: RT PEGANG nampan kosong minta diajarin, Raka+Ibu wave CTA
      raka([-0.55, 0, 7.52], { dir: -1, ...seq(lf, [[0,'idle','smirk'],[121,'present','smirk'],[290,'wave','grin']]),
        talk: (lf >= 96 && lf < 190) || lf >= 257, gaze: lf >= 290 ? 'cam' : [0.55,1.0,7.48] }),
      ibu([0, 0, 7.45], { dir: -1, ...seq(lf, [[0,'idle','smug'],[201,'nodHead','smug'],[290,'wave','grin']]),
        gaze: lf >= 290 ? 'cam' : [0.55,1.0,7.48] }),
      rt([0.55, 0, 7.48], { dir: -1, ...seq(lf, [[0,'pegang','sad'],[222,'pegang','happy'],[290,'pegang','grin']]),
        talk: lf >= 190 && lf < 257, gaze: [-0.55,1.0,7.52] }),
    ], fx: { ...NOFX, cta: lf >= 290 ? 1 : 0 } };
};
