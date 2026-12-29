// 56_telur — Raka kubur telur di pasir vs kulkas Pak RT. Adaptasi visual 55_bawang,
// identitas premium2d terkunci sama: raka (polo kuning 3 kancing, poni+plester pipi),
// ibutetangga (sanggul, hijau), pakrtgaram (peci+kumis, batik cokelat).
// LIP-SYNC: talk HANYA pembicara dialog, jendela lf tidak pernah tumpang tindih;
// narasi = semua mulut diam; Raka presenter s7-s9 mulut gerak (RT/Ibu diam);
// s10 Raka -> Pak RT -> Raka CTA berurutan.
// Timing ASLI timing10.json 138.21dtk. Jendela talk = kata dialog VO (proporsional karakter);
// s1 lf = kata+9 (VO mulai 0.3dtk), adegan lain lf ~= kata. Narasi semua diam.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
export const WADAH: V3 = [-0.88, 0.32, 7.18];   // wadah pasir telur, napak tanah kiri
export const KULKAS: V3 = [0.92, 0.95, 6.95];   // kulkas dua pintu Pak RT, napak tanah kanan
export const CARD: V3 = [0, 1.24, 7.12];        // kartu edukasi s7
export const KERANJANG: V3 = [0.55, 0.52, 7.82]; // keranjang telur dipegang RT s10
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
  if (name === 's1') return { ...B, people: [ // subuh: Raka jongkok kubur telur pegang sekop; Ibu "Rakaaa!...ayam?" lf120-213; Raka "Tenang Bu..." 213-272; RT "telur itu di kulkas..." 307-385; Raka "Kita lihat..." 385-457
      raka([-0.5, 0, 7.68], { dir: -1, ...seq(lf, [[0,'jongkok','neutral'],[213,'jongkokDiam','happy'],[385,'jongkokDiam','smirk']]),
        talk: (lf >= 213 && lf < 272) || (lf >= 385 && lf < 457), gaze: lf < 213 ? WADAH : [0.22,1.0,7.55] }),
      ibu([0.22, 0, 7.55], { dir: -1, ...seq(lf, [[0,'present','worried'],[105,'shock','surprised'],[213,'present','worried']]),
        talk: lf >= 120 && lf < 213, gaze: WADAH }),
      rt([1.08, 0, 6.75], { dir: -1, ...seq(lf, [[0,'idle','grin'],[287,'bounce','grin'],[385,'cross','smug']]),
        talk: lf >= 307 && lf < 385, gaze: [-0.5,0.7,7.68] }),
    ], fx: NOFX };
  if (name === 's2') return { ...B, people: [ // RT pamer kulkas "Nah, begini..." 97-233; Raka "suhu kulkasnya stabil, Pak?" 263-334; RT "Ya jelas stabil..." 334-411; Raka "Semoga listriknya..." 411-497. Ibu diam kagum.
      raka([-0.55, 0, 7.52], { dir: -1, ...seq(lf, [[0,'pegang','neutral'],[263,'pegang','smirk']]),
        talk: (lf >= 263 && lf < 334) || (lf >= 411 && lf < 497), gaze: KULKAS }),
      ibu([-0.05, 0, 7.45], { dir: -1, ...seq(lf, [[0,'idle','surprised'],[150,'present','happy']]),
        talk: false, gaze: KULKAS }),
      rt([0.42, 0, 7.5], { dir: -1, ...seq(lf, [[0,'proud','grin'],[97,'point','proud'],[334,'proud','smug']]),
        talk: (lf >= 97 && lf < 233) || (lf >= 334 && lf < 411), gaze: lf < 97 ? [-0.55,1.0,7.52] : KULKAS }),
    ], fx: NOFX };
  if (name === 's3') return { ...B, people: [ // siang kulkas berhenti; RT "Lho, kok mati lagi?" 123-162; Raka "Pak, jangan dibuka terus!" 162-213; narasi catat diam; RT "Pasir ya tetap pasir!" 303-346
      raka([-0.42, 0, 7.6], { dir: -1, ...seq(lf, [[0,'jongkokDiam','neutral'],[162,'pegang','worried'],[213,'pegang','neutral']]),
        talk: lf >= 162 && lf < 213, gaze: lf < 213 ? [0.42,1.0,7.5] : WADAH }),
      rt([0.42, 0, 7.5], { dir: -1, ...seq(lf, [[0,'point','worried'],[123,'shock','surprised'],[213,'push','angry'],[303,'cross','smug']]),
        talk: (lf >= 123 && lf < 162) || (lf >= 303 && lf < 346), sweat: lf >= 213 && lf < 303, gaze: KULKAS }),
    ], fx: NOFX };
  if (name === 's4') return { ...B, people: [ // hujan padam berteduh; RT "Waduh, mati lagi!" 88-125; Ibu "jangan dibuka Pak..." 204-305; Raka catat diam
      raka([-0.58, 0, 7.52], { dir: -1, ...seq(lf, [[0,'pegang','worried'],[305,'pegang','neutral']]),
        talk: false, gaze: lf < 305 ? [0.1,1.0,7.45] : WADAH }),
      ibu([0.02, 0, 7.45], { dir: -1, ...seq(lf, [[0,'present','worried'],[180,'pull','worried'],[305,'present','neutral']]),
        talk: lf >= 204 && lf < 305, gaze: [0.5,1.0,7.5] }),
      rt([0.5, 0, 7.5], { dir: -1, ...seq(lf, [[0,'push','shock'],[88,'genggam','worried'],[305,'slump','sad']]),
        talk: lf >= 88 && lf < 125, sweat: lf < 88, gaze: KULKAS }),
    ], fx: NOFX };
  if (name === 's5') return { ...B, people: [ // 7 hari kemudian; RT "Berhasil diawetkan?" 102-144; Raka "Belum tentu Pak..." 144-276; Ibu "Jadi telur...dimakan?" 276-386; Raka "Betul Bu." 386-407
      raka([-0.55, 0, 7.52], { dir: -1, ...seq(lf, [[0,'point','proud'],[144,'present','happy'],[386,'present','proud']]),
        talk: (lf >= 144 && lf < 276) || (lf >= 386 && lf < 407), gaze: lf < 144 ? WADAH : [0.1,1.0,7.45] }),
      ibu([0.02, 0, 7.45], { dir: -1, ...seq(lf, [[0,'think','worried'],[276,'present','worried']]),
        talk: lf >= 276 && lf < 386, gaze: WADAH }),
      rt([0.52, 0, 7.5], { dir: -1, ...seq(lf, [[0,'think','worried'],[102,'present','worried'],[276,'jongkokDiam','worried']]),
        talk: lf >= 102 && lf < 144, gaze: WADAH }),
    ], fx: NOFX };
  if (name === 's6') return { ...B, people: [ // kulkas baru besar; RT "Sekarang telur saya makin aman!" 73-134; Raka "Masalahnya bukan ukuran..." 134-253; Ibu "Waduh...cicilannya!" 253-345
      raka([-0.58, 0, 7.52], { dir: -1, ...seq(lf, [[0,'idle','smirk'],[134,'present','neutral'],[253,'bounce','grin']]),
        talk: lf >= 134 && lf < 253, gaze: lf < 134 ? KULKAS : [0.4,1.0,7.5] }),
      ibu([-0.08, 0, 7.45], { dir: -1, ...seq(lf, [[0,'idle','surprised'],[253,'bounce','grin']]),
        talk: lf >= 253 && lf < 345, gaze: KULKAS }),
      rt([0.38, 0, 7.5], { dir: -1, ...seq(lf, [[0,'proud','grin'],[134,'proud','proud'],[253,'slump','sad']]),
        talk: lf >= 73 && lf < 134, gaze: lf < 134 ? [-0.58,1.0,7.52] : KULKAS }),
    ], fx: NOFX };
  if (name === 's7') return { ...B, people: [ // edukasi pori+embun; Raka presenter 0-427, RT diam
      raka([-0.6, 0, 7.52], { dir: -1, ...seq(lf, [[0,'present','neutral'],[180,'point','happy'],[344,'present','proud']]),
        talk: lf < 427, gaze: CARD }),
      rt([0.6, 0, 7.42], { dir: -1, ...seq(lf, [[0,'think','surprised'],[260,'nodHead','neutral'],[360,'idle','happy']]),
        talk: false, gaze: CARD }),
    ], fx: NOFX };
  if (name === 's8') return { ...B, people: [ // kacamata berembun; Raka presenter 0-121; Ibu "Lho kok berembun?" 121-155; Raka 155-235; RT "Jadi telur juga bisa begitu?" 235-290; Raka 290-384
      raka([-0.55, 0, 7.52], { dir: -1, ...seq(lf, [[0,'present','neutral'],[290,'present','happy']]),
        talk: lf < 121 || (lf >= 155 && lf < 235) || (lf >= 290 && lf < 384), gaze: lf < 155 ? [-0.55,0.62,7.86] : [0.05,1.0,7.45] }),
      ibu([0.0, 0, 7.45], { dir: -1, ...seq(lf, [[0,'present','surprised'],[121,'shock','surprised'],[235,'think','surprised']]),
        talk: lf >= 121 && lf < 155, gaze: [-0.55,0.7,7.8] }),
      rt([0.52, 0, 7.42], { dir: -1, ...seq(lf, [[0,'cross','smug'],[180,'think','surprised'],[235,'present','surprised'],[320,'nodHead','happy']]),
        talk: lf >= 235 && lf < 290, gaze: [-0.55,0.7,7.8] }),
    ], fx: NOFX };
  if (name === 's9') return { ...B, people: [ // dapur 3 kunci; Raka presenter 0-269; RT "Wah, ternyata...ilmunya!" 269-360
      raka([-0.52, 0, 7.52], { dir: -1, ...seq(lf, [[0,'present','happy'],[102,'point','neutral'],[189,'present','proud'],[269,'present','happy']]),
        talk: lf < 269, gaze: lf < 40 ? 'cam' : [0.25,2.02,7.3] }),
      rt([0.48, 0, 7.45], { dir: -1, ...seq(lf, [[0,'idle','neutral'],[150,'think','neutral'],[269,'present','happy']]),
        talk: lf >= 269 && lf < 360, gaze: [-0.52,1.0,7.52] }),
    ], fx: NOFX };
  return { ...B, people: [ // s10 senja; narasi diam; RT "Ka, boleh ajarin..." 77-179; Raka "Boleh Pak..." + CTA komentar 179-394; Ibu diam tertawa
      raka([-0.55, 0, 7.52], { dir: -1, ...seq(lf, [[0,'idle','smirk'],[179,'present','happy'],[352,'wave','grin']]),
        talk: lf >= 179 && lf < 394, gaze: lf >= 352 ? 'cam' : [0.55,1.0,7.48] }),
      ibu([0, 0, 7.45], { dir: -1, ...seq(lf, [[0,'idle','smug'],[240,'bounce','grin'],[352,'wave','grin']]),
        talk: false, gaze: lf >= 352 ? 'cam' : [0.55,1.0,7.48] }),
      rt([0.55, 0, 7.48], { dir: -1, ...seq(lf, [[0,'pegang','sad'],[179,'pegang','happy'],[352,'pegang','grin']]),
        talk: lf >= 77 && lf < 179, gaze: [-0.55,1.0,7.52] }),
    ], fx: { ...NOFX, cta: lf >= 352 ? 1 : 0 } };
};
