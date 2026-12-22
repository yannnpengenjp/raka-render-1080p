// EP53 Part 6 — KETAHUAN BOHONG LAGI, IBU USIR KAKAKKU. HP Raka hijau tangan kanan.
// Bahu Raka turun s7 (slump sesudah tegang), tahan wajah Ibu s9 akhir, jempol s11.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
export const PROP_CARD: V3 = [0.3, 1.78, 7.0];
export const PROP_TOP: V3 = [0, 2.0, 7.0];
export const PROP_DOOR: V3 = [0.4, 0.92, 7.2];
const P = (who: string) => (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who, p, ...o } as PersonP);
const raka = P('raka'), ibraka = P('ibraka'), kakdimas = P('kakdimas'), istridimas = P('istridimas');
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; cta: number; props: string[]; motif: boolean };
};
const NOFX = { title: null as string | null, cta: 0, props: [] as string[], motif: false };
export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 3, nStoryCars: 0 };
  if (name === 's1') return { ...B, people: [
      raka([-0.55, 0, 7.25], { ry: 0, ...seq(lf, [[0,'present','worried'],[55,'shock','shock'],[120,'present','sad']]), talk: lf>=55, sweat: lf>=55&&lf<85, gaze:[0.3,1.5,7.0] }),
      kakdimas([0.62, 0, 7.1], { ry: 180, ...seq(lf, [[0,'crouch','sad']]), talk: lf<55, gaze:[-0.55,0.9,7.25] }),
    ], fx: { ...NOFX, title: lf>=55 ? 'JAM 2 PAGI TRANSFER LAGI?!' : 'JANJI BERHENTI JUDI' } };
  if (name === 's2') return { ...B, people: [
      kakdimas([-0.62, 0, 7.15], { ry: 0, ...seq(lf, [[0,'crouch','sad'],[140,'crouch','worried']]), talk: lf<140, gaze:[0.3,1.0,7.2] }),
      raka([0.05, 0, 7.3], { ry: 0, ...seq(lf, [[0,'idle','sad'],[140,'present','worried']]), talk: lf>=140, gaze:[-0.62,0.9,7.15] }),
      ibraka([0.7, 0, 7.1], { ry: 180, ...seq(lf, [[0,'slump','sad']]), gaze:[-0.62,0.9,7.15] }),
    ], fx: { ...NOFX, title: lf>=140 ? 'SEKALI LAGI, KULAPORKAN!' : null } };
  if (name === 's3') return { ...B, people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0,'present','worried'],[70,'slump','sad']]), talk: true, gaze:[0.3,1.0,7.0] }),
      ibraka([0.6, 0, 7.1], { ry: 180, ...seq(lf, [[0,'idle','worried'],[70,'shakeHead','sad']]), gaze:[-0.52,1.0,7.2] }),
    ], fx: { ...NOFX, title: lf>=40 ? 'KERTASNYA MASIH KOSONG' : null } };
  if (name === 's4') return { ...B, people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0,'present','shock']]), talk: lf<40, sweat: lf<30, gaze:[0.3,1.5,7.0] }),
    ], fx: { ...NOFX, title: '-Rp300.000 | 02.00' } };
  if (name === 's5') return { ...B, people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0,'present','worried'],[75,'present','sad']]), talk: lf>=75, gaze:[0.3,1.5,7.0] }),
      kakdimas([0.6, 0, 7.1], { ry: 180, ...seq(lf, [[0,'talk','worried'],[75,'shakeHead','sad']]), talk: lf<75, gaze:[-0.52,1.0,7.2] }),
    ], fx: { ...NOFX, title: lf>=75 ? 'DIBAJAK ATAU NGGAK BISA BERHENTI?' : 'AKUNKU DIBAJAK?!' } };
  if (name === 's6') return { ...B, people: [
      raka([-0.55, 0, 7.25], { ry: 0, ...seq(lf, [[0,'idle','worried'],[160,'present','worried']]), talk: lf>=160, gaze:[0.58,1.0,7.1] }),
      istridimas([0.58, 0, 7.1], { ry: 180, ...seq(lf, [[0,'talk','sad'],[160,'slump','sad']]), talk: lf<160, gaze:[-0.55,1.0,7.25] }),
    ], fx: { ...NOFX, title: lf>=160 ? 'MBAK TAHU DIA MASIH JUDI?' : 'PULANG JAM TIGA' } };
  if (name === 's7') return { ...B, people: [
      raka([-0.55, 0, 7.25], { ry: 0, ...seq(lf, [[0,'present','worried'],[150,'slump','sad']]), talk: lf>=185, gaze:[0.58,0.9,7.1] }),
      istridimas([0.58, 0, 7.1], { ry: 180, ...seq(lf, [[0,'talk','sad'],[150,'crouch','sad']]), talk: lf<185, gaze:[-0.55,1.0,7.25] }),
    ], fx: { ...NOFX, title: lf>=185 ? 'SALDO 47 RIBU' : lf>=60 ? 'AKU YANG NUTUPIN' : null } };
  if (name === 's8') return { ...B, people: [
      ibraka([-0.6, 0, 7.15], { ry: 0, ...seq(lf, [[0,'present','shock'],[45,'present','sad']]), talk: true, gaze:[0.55,1.0,7.15] }),
      istridimas([0.55, 0, 7.1], { ry: 180, ...seq(lf, [[0,'slump','sad']]), gaze:[-0.6,1.0,7.15] }),
    ], fx: { ...NOFX, title: 'KALIAN BOHONGI IBU?!' } };
  if (name === 's9') return { ...B, people: [
      ibraka([-0.62, 0, 7.15], { ry: 0, ...seq(lf, [[0,'present','worried'],[150,'present','sad'],[230,'idle','sad']]), talk: lf<255, gaze:[0.6,0.9,7.15] }),
      kakdimas([0.6, 0, 7.1], { ry: 180, ...seq(lf, [[0,'shock','shock'],[120,'crouch','sad'],[230,'crouch','sad']]), sweat: lf<30, gaze:[-0.62,1.0,7.15] }),
    ], fx: { ...NOFX, title: lf>=230 ? 'JANGAN SUJUD!' : lf>=120 ? 'KAMU ANAK IBU ATAU BUKAN?!' : 'NAMA IBU JUGA DIPAKAI!' } };
  if (name === 's10') return { ...B, people: [
      ibraka([-0.62, 0, 7.15], { ry: 0, ...seq(lf, [[0,'present','worried'],[60,'present','sad']]), talk: true, gaze:[0.6,0.9,7.15] }),
      kakdimas([0.6, 0, 7.1], { ry: 180, ...seq(lf, [[0,'crouch','sad'],[90,'slump','sad']]), gaze:[0.1,0.8,7.3] }),
      raka([0.02, 0, 7.35], { ry: 0, ...seq(lf, [[0,'idle','sad']]), gaze:[-0.62,1.0,7.15] }),
    ], fx: { ...NOFX, title: 'KELUAR! MALAM INI JUGA!' } };
  if (name === 's11') return { ...B, people: [
      raka([-0.52, 0, 7.2], { ry: 0, ...seq(lf, [[0,'present','sad'],[100,'present','worried']]), talk: true, gaze:[0.3,1.5,7.0] }),
      ibraka([0.6, 0, 7.1], { ry: 180, ...seq(lf, [[0,'slump','sad']]), gaze:[-0.52,1.0,7.2] }),
    ], fx: { ...NOFX, title: lf>=100 ? 'BESOK KULAPORKAN KAKAKKU' : null } };
  return { ...B, people: [
      raka([0, 0, 7.3], { ry: 0, ...seq(lf, [[0,'present','shock'],[45,'present','sad']]), talk: lf>=45, sweat: lf<30, gaze:[0.3,1.5,7.0] }),
      ibraka([-0.68, 0, 7.1], { ry: 0, ...seq(lf, [[0,'slump','sad']]), gaze:[0,1.0,7.3] }),
      kakdimas([0.72, 0, 7.1], { ry: 180, ...seq(lf, [[0,'slump','sad']]), gaze:[0,0.9,7.3] }),
    ], fx: { ...NOFX, cta: lf>=45 ? 1 : 0 } };
};
