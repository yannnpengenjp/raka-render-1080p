// EP52 set STICKMAN UPGRADE: kartu zoom HP hijau tangan kanan, angka penuh,
// judul safe zone, alphaTest anti kotak. Backsound hanya s1/s9/s10 (mix).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import type { Stage } from './stage';
import { Bg, BgKind, Card, Chip, Phone, Title, Tears, Burst, HP_R, HP_R_LOW,
  phoneCard, recCard, ibuBillTex, babyTex, tasTex } from './kit';
export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/52_ktpkakak5_final_audio.wav', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
const CARDS: Record<string, THREE.CanvasTexture> = {};
function cards() {
  if (CARDS.email) return CARDS;
  CARDS.email = phoneCard('EMAIL PERUSAHAAN', '#5a5a6a', [
    { t: 'MAAF, ANDA TIDAK', s: 62 }, { t: 'DAPAT KAMI TERIMA', s: 62 },
    { t: 'GAJI Rp7.000.000 BATAL', s: 54, c: '#ff8a7a' }], '#14141c');
  CARDS.nilai = phoneCard('PANGGILAN MASUK', '#2f5fd0', [
    { t: 'NILAI TERTINGGI', s: 66, c: '#ffd97a' }, { t: 'besok tanda tangan', s: 54, c: '#c9d4ee' },
    { t: 'KONTRAK', s: 84, c: '#7fe8a8' }]);
  CARDS.gaji = phoneCard('SELAMAT, MAS RAKA', '#1f9d55', [
    { t: 'GAJI', s: 62, c: '#c9d4ee' }, { t: 'Rp7.000.000', s: 96, c: '#7fe8a8' },
    { t: 'MULAI SENIN', s: 72, c: '#ffd97a' }]);
  CARDS.tunggakan = phoneCard('VERIFIKASI KREDIT', '#c8432a', [
    { t: 'TUNGGAKAN', s: 66 }, { t: 'Rp11.400.000', s: 92, c: '#ff8a7a' },
    { t: 'ATAS NAMA: RAKA', s: 58, c: '#ffd97a' }], '#220f16');
  CARDS.rec = recCard('Pengakuan Kak Dimas');
  CARDS.saldo = phoneCard('SALDO TABUNGAN', '#1f9d55', [
    { t: 'Rp47.000', s: 112, c: '#ff8a7a' }, { t: 'obat Ibu belum kebeli', s: 50, c: '#c9d4ee' }]);
  CARDS.istri = phoneCard('PANGGILAN MASUK', '#c87a8a', [
    { t: 'ISTRI KAKAK', s: 72 }, { t: 'susu bayi habis', s: 60, c: '#ffd97a' },
    { t: 'Dimas tidak terhubung', s: 48, c: '#ff8a7a' }], '#221016');
  CARDS.uang300 = phoneCard('KERJA SERABUTAN', '#8a6238', [
    { t: 'Rp300.000', s: 104, c: '#ffd97a' }, { t: 'semua yang kupunya', s: 54, c: '#c9d4ee' }]);
  CARDS.ibuBill = ibuBillTex();
  CARDS.pengakuan = phoneCard('SYARAT RAKA', '#8a2a3a', [
    { t: 'PENGAKUAN', s: 80 }, { t: 'TERTULIS', s: 88, c: '#ffd97a' },
    { t: 'di depan Ibu + penagih', s: 48, c: '#c9d4ee' }], '#160f22');
  CARDS.gajiBatal = phoneCard('GAJI BATAL', '#5a5a6a', [
    { t: 'Rp7.000.000', s: 96, c: '#ff8a7a' }, { t: 'gara-gara janji kakak', s: 50, c: '#c9d4ee' }], '#14141c');
  CARDS.transfer = phoneCard('TRANSFER KELUAR', '#c8432a', [
    { t: 'Rp300.000', s: 108, c: '#ff8a7a' }, { t: 'KE SITUS JUDI', s: 72, c: '#ffd97a' },
    { t: '02.00 — Kak Dimas', s: 52, c: '#c9d4ee' }], '#220f16');
  CARDS.baby = babyTex();
  CARDS.tas = tasTex();
  return CARDS;
}
const BG: Record<string, BgKind> = {
  s1: 'night', s2: 'kitchen', s3: 'office', s4: 'office', s5: 'kitchen',
  s6: 'doorNight', s7: 'night', s8: 'night', s9: 'terrace', s10: 'night',
};
const CARD_POS: V3 = [0.24, 1.52, 7.0];
export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const C = cards();
  return (
    <group>
      <Bg kind={BG[name]} />
      {name === 's1' && <>
        <Phone v="raka" st="off" pos={HP_R} />
        {lf >= 110 && <Card t={C.email} pos={[0.18, 1.45, 7.0]} w={0.98} h={1.22} lf={lf} at={110} from={HP_R} />}
        <Burst pos={[0.68, 2.10, 7.05]} lf={lf} at={116} s={0.55} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.46, 1.36, 7.4]} lf={lf} at={0} />
      </>}
      {name === 's2' && <>
        <Phone v="raka" st="call" pos={HP_R} />
        {lf >= 70 && <Card t={C.nilai} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={70} from={HP_R} />}
        <Chip text="IBU" bg="#5a6a5e" pos={[0.58, 1.36, 7.4]} lf={lf} at={0} />
        <Tears pos={[0.58, 0.92, 7.45]} lf={lf} beats={[160]} />
      </>}
      {name === 's3' && <>
        <Phone v="raka" st="idle" pos={HP_R_LOW} />
        {lf >= 45 && <Card t={C.gaji} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={45} from={[0.55, 0.9, 7.4]} />}
        <Chip text="HR" bg="#3f9a8c" pos={[0.55, 1.38, 7.4]} lf={lf} at={0} />
      </>}
      {name === 's4' && <>
        <Phone v="raka" st={lf >= 225 ? 'rec' : 'notif'} pos={HP_R} />
        {lf >= 85 && lf < 225 && <Card t={C.tunggakan} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={85} from={[0.55, 0.9, 7.4]} />}
        {lf >= 225 && <Card t={C.rec} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={225} from={HP_R} />}
        <Burst pos={[0.68, 2.10, 7.05]} lf={lf} at={70} s={0.52} />
        <Chip text="HR" bg="#3f9a8c" pos={[0.55, 1.38, 7.4]} lf={lf} at={0} />
      </>}
      {name === 's5' && <>
        <Phone v="raka" st={lf >= 175 ? 'call' : 'idle'} pos={HP_R} />
        {lf >= 115 && lf < 175 && <Card t={C.saldo} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={115} from={HP_R} />}
        {lf >= 175 && <Card t={C.istri} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={175} from={HP_R} />}
        {lf >= 175 && <Card t={C.baby} pos={[0.58, 0.78, 7.45]} w={0.52} h={0.61} lf={lf} at={175} />}
        <Chip text={lf >= 175 ? 'ISTRI KAKAK' : 'IBU'} bg={lf >= 175 ? '#c87a8a' : '#5a6a5e'} pos={[0.50, 1.36, 7.4]} lf={lf} at={0} w={0.74} />
        <Tears pos={[0.58, 0.92, 7.45]} lf={lf} beats={[150, 210]} />
      </>}
      {name === 's6' && <>
        <Phone v="raka" st="idle" pos={HP_R_LOW} />
        <Card t={C.tas} pos={[0.98, 0.62, 7.45]} w={0.42} h={0.51} lf={lf} at={40} />
        {lf >= 235 && <Card t={C.uang300} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={235} from={[0.55, 0.7, 7.4]} />}
        <Chip text="KAK DIMAS" bg="#2a2a34" pos={[0.55, 1.38, 7.4]} lf={lf} at={40} />
        <Tears pos={[0.55, 0.92, 7.45]} lf={lf} beats={[185]} />
      </>}
      {name === 's7' && <>
        {lf >= 105 && <Card t={C.ibuBill} pos={[0.24, 1.52, 7.0]} w={0.82} h={1.05} lf={lf} at={105} from={[0.55, 0.9, 7.4]} />}
        <Chip text="IBU" bg="#5a6a5e" pos={[0.55, 1.38, 7.4]} lf={lf} at={0} />
        <Tears pos={[-0.58, 0.82, 7.45]} lf={lf} beats={[30]} />
        <Tears pos={[0.55, 0.92, 7.45]} lf={lf} beats={[120]} />
      </>}
      {name === 's8' && <>
        <Phone v="raka" st="idle" pos={HP_R_LOW} />
        {lf >= 55 && lf < 95 && <Card t={C.gajiBatal} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={55} from={HP_R_LOW} />}
        {lf >= 95 && <Card t={C.pengakuan} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={95} from={[0.1, 0.7, 7.4]} />}
        <Chip text="KAK DIMAS" bg="#2a2a34" pos={[0.55, 1.38, 7.4]} lf={lf} at={0} />
      </>}
      {name === 's9' && <>
        <Card t={C.pengakuan} pos={[-0.38, 0.55, 7.5]} w={0.44} h={0.55} lf={lf} at={0} rotZ={0.03} />
        <Burst pos={[0.68, 2.10, 7.05]} lf={lf} at={150} s={0.55} />
        <Tears pos={[0.68, 0.94, 7.45]} lf={lf} beats={[215]} />
      </>}
      {name === 's10' && <>
        <Phone v="raka" st={lf >= 60 ? 'notif' : 'idle'} pos={[0.28, 0.92, 7.58]} />
        {lf >= 60 && <Card t={C.transfer} pos={[0.02, 1.58, 7.0]} w={0.92} h={1.15} lf={lf} at={60} from={[0.28, 0.92, 7.5]} />}
        <Burst pos={[0.68, 2.14, 7.05]} lf={lf} at={151} s={0.55} />
        <Chip text="IBU" bg="#5a6a5e" pos={[-0.62, 1.3, 7.4]} lf={lf} at={0} />
        {st.fx.cta >= 1 && <Title text="KESEMPATAN KEDUA ATAU SEKALI KHIANAT?" pos={[0, 2.34, 7.65]} w={0.98} />}
        {st.fx.cta >= 2 && <Title text="TULIS DI KOMENTAR" pos={[0, 2.14, 7.65]} w={0.94} />}
        {lf >= 260 && <Title text="PART 6 BESOK" pos={[0, 1.90, 7.65]} w={0.9} />}
      </>}
      {st.fx.title && (st.fx.title.length > 22
        ? <><Title text={st.fx.title.slice(0, st.fx.title.lastIndexOf(' ', 20))} pos={[0, 2.08, 7.65]} w={1.12} />
            <Title text={st.fx.title.slice(st.fx.title.lastIndexOf(' ', 20) + 1)} pos={[0, 1.92, 7.65]} w={1.12} /></>
        : <Title text={st.fx.title} pos={[0, 2.04, 7.65]} w={1.12} />)}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
