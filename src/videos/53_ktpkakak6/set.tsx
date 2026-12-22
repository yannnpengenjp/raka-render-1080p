// EP53 set: kartu zoom HP hijau tangan kanan, angka penuh, judul safe zone.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import type { Stage } from './stage';
import { Bg, BgKind, Card, Chip, Phone, Title, Tears, Burst, HP_R, HP_R_LOW,
  phoneCard, recCard, ibuBillTex, babyTex, tasTex } from './kit';
export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/53_ktpkakak6_final_audio.wav', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
const CARDS: Record<string, THREE.CanvasTexture> = {};
function cards() {
  if (CARDS.transfer) return CARDS;
  CARDS.transfer = phoneCard('TRANSFER KELUAR', '#c8432a', [
    { t: 'Rp300.000', s: 108, c: '#ff8a7a' }, { t: 'KE SITUS JUDI', s: 72, c: '#ffd97a' },
    { t: '02.00 — Kak Dimas', s: 52, c: '#c9d4ee' }], '#220f16');
  CARDS.mutasi = phoneCard('MUTASI REKENING', '#c8432a', [
    { t: '-Rp300.000', s: 100, c: '#ff8a7a' }, { t: '02.00', s: 84, c: '#ffd97a' }], '#220f16');
  CARDS.kertas = phoneCard('PENGAKUAN TERTULIS', '#8a2a3a', [
    { t: 'MASIH KOSONG', s: 76, c: '#ff8a7a' }, { t: 'belum ditulis', s: 54, c: '#c9d4ee' }], '#160f22');
  CARDS.saldo = phoneCard('SALDO TABUNGAN', '#1f9d55', [
    { t: 'Rp47.000', s: 112, c: '#ff8a7a' }]);
  CARDS.rec = recCard('Pengakuan Kak Dimas');
  CARDS.ibuBill = ibuBillTex();
  CARDS.baby = babyTex();
  CARDS.tas = tasTex();
  CARDS.pesan = phoneCard('NOMOR TAK DIKENAL', '#3a3a4a', [
    { t: 'JANGAN LAPOR.', s: 68, c: '#ffd97a' }, { t: 'Utangmu bisa', s: 56 },
    { t: 'kami hapus.', s: 56 }, { t: 'Syaratnya satu.', s: 52, c: '#ff8a7a' }], '#101018');
  CARDS.kirim = phoneCard('KIRIM REKAMAN?', '#8a2a3a', [
    { t: 'Pengakuan', s: 64 }, { t: 'Kak Dimas', s: 64, c: '#ffd97a' },
    { t: '[ KIRIM ]', s: 84, c: '#7fe8a8' }], '#160f22');
  return CARDS;
}
const BG: Record<string, BgKind> = {
  s1:'night', s2:'night', s3:'kitchen', s4:'night', s5:'doorNight', s6:'doorNight',
  s7:'kitchen', s8:'doorDay', s9:'kitchen', s10:'doorNight', s11:'night', s12:'night',
};
const CARD_POS: V3 = [0.24, 1.52, 7.0];
export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const C = cards();
  return (
    <group>
      <Bg kind={BG[name]} />
      {name === 's1' && <>
        <Phone v="raka" st="notif" pos={HP_R} />
        <Card t={C.transfer} pos={[0.18,1.45,7.0]} w={0.98} h={1.22} lf={lf} at={8} from={HP_R} />
        <Burst pos={[0.68,2.10,7.05]} lf={lf} at={58} s={0.55} />
        <Chip text="KAK DIMAS" bg="#2a2a34" pos={[0.55,1.38,7.4]} lf={lf} at={0} />
      </>}
      {name === 's2' && <>
        <Card t={C.kertas} pos={CARD_POS} w={0.9} h={1.12} lf={lf} at={30} from={[0.05,0.7,7.4]} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.62,1.36,7.4]} lf={lf} at={0} />
        <Tears pos={[-0.62,0.82,7.45]} lf={lf} beats={[40,110]} />
        <Tears pos={[0.7,0.92,7.45]} lf={lf} beats={[80]} />
      </>}
      {name === 's3' && <>
        <Card t={C.kertas} pos={CARD_POS} w={0.9} h={1.12} lf={lf} at={20} from={[0.1,0.7,7.4]} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.55,1.36,7.4]} lf={lf} at={0} />
      </>}
      {name === 's4' && <>
        <Phone v="raka" st="notif" pos={HP_R} />
        <Card t={C.mutasi} pos={[0.18,1.45,7.0]} w={0.98} h={1.22} lf={lf} at={5} from={HP_R} />
      </>}
      {name === 's5' && <>
        <Phone v="raka" st="call" pos={HP_R} />
        <Chip text="KAK DIMAS" bg="#2a2a34" pos={[0.55,1.38,7.4]} lf={lf} at={0} />
      </>}
      {name === 's6' && <>
        <Card t={C.baby} pos={[0.58,0.78,7.45]} w={0.52} h={0.61} lf={lf} at={0} />
        <Chip text="ISTRI KAKAK" bg="#c87a8a" pos={[0.42,1.36,7.4]} lf={lf} at={0} w={0.66} />
        <Tears pos={[0.58,0.92,7.45]} lf={lf} beats={[120]} />
      </>}
      {name === 's7' && <>
        <Card t={C.baby} pos={[0.58,0.78,7.45]} w={0.52} h={0.61} lf={lf} at={0} />
        {lf>=185 && <Card t={C.saldo} pos={CARD_POS} w={0.9} h={1.12} lf={lf} at={185} from={HP_R_LOW} />}
        <Phone v="raka" st="idle" pos={HP_R_LOW} />
        <Chip text="ISTRI KAKAK" bg="#c87a8a" pos={[0.42,1.36,7.4]} lf={lf} at={0} w={0.66} />
        <Tears pos={[0.58,0.92,7.45]} lf={lf} beats={[30,100,160]} />
      </>}
      {name === 's8' && <>
        <Card t={C.ibuBill} pos={[-0.1,1.35,7.0]} w={0.78} h={1.0} lf={lf} at={10} from={[-0.6,0.9,7.4]} />
        <Card t={C.baby} pos={[0.55,0.78,7.45]} w={0.52} h={0.61} lf={lf} at={0} />
        <Chip text="IBU" bg="#5a6a5e" pos={[-0.6,1.36,7.4]} lf={lf} at={0} />
      </>}
      {name === 's9' && <>
        <Burst pos={[0.1,1.35,7.3]} lf={lf} at={4} s={0.6} />
        <Chip text="IBU" bg="#5a6a5e" pos={[-0.62,1.38,7.4]} lf={lf} at={0} />
        <Tears pos={[-0.62,0.94,7.45]} lf={lf} beats={[60,150,240]} />
        <Tears pos={[0.6,0.82,7.45]} lf={lf} beats={[140]} />
      </>}
      {name === 's10' && <>
        <Chip text="IBU" bg="#5a6a5e" pos={[-0.62,1.38,7.4]} lf={lf} at={0} />
        <Tears pos={[-0.62,0.94,7.45]} lf={lf} beats={[40,100]} />
        <Tears pos={[0.6,0.82,7.45]} lf={lf} beats={[80]} />
      </>}
      {name === 's11' && <>
        <Phone v="raka" st="rec" pos={HP_R} />
        {lf>=60 && <Card t={C.kirim} pos={CARD_POS} w={0.92} h={1.15} lf={lf} at={60} from={HP_R} />}
        <Chip text="IBU" bg="#5a6a5e" pos={[0.55,1.36,7.4]} lf={lf} at={0} />
      </>}
      {name === 's12' && <>
        <Phone v="raka" st="notif" pos={[0.28,0.92,7.58]} />
        {lf<45 && <Card t={C.pesan} pos={[0.02,1.58,7.0]} w={0.92} h={1.15} lf={lf} at={2} from={[0.28,0.92,7.5]} />}
        <Chip text="IBU" bg="#5a6a5e" pos={[-0.68,1.3,7.4]} lf={lf} at={0} />
        {st.fx.cta>=1 && <><Title text="TIM LAPORKAN ATAU" pos={[0,2.34,7.65]} w={1.05} /><Title text="KESEMPATAN TERAKHIR?" pos={[0,2.18,7.65]} w={1.05} /></>}
        {lf>=95 && <Title text="PART 7 BESOK" pos={[0,2.02,7.65]} w={0.9} />}
      </>}
      {st.fx.title && (st.fx.title.length > 22
        ? <><Title text={st.fx.title.slice(0, st.fx.title.lastIndexOf(' ', 20))} pos={[0,2.30,7.65]} w={1.12} />
            <Title text={st.fx.title.slice(st.fx.title.lastIndexOf(' ', 20)+1)} pos={[0,2.14,7.65]} w={1.12} /></>
        : <Title text={st.fx.title} pos={[0,2.26,7.65]} w={1.12} />)}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
