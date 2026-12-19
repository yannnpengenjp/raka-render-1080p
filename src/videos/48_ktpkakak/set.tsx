// EP48 set: elemen muncul tepat kata pemicu (lf), kartu zoom dari HP fisik hijau
// tangan kanan Raka. Kontinuitas: CONTINUITY.md.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import type { Stage } from './stage';
import { Bg, BgKind, Card, Chip, Phone, Title, Tears, HP_R, HP_R_LOW,
  phoneCard, recCard, ktpTex, billTex, jarTex, ease, lerp } from './kit';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/48_ktpkakak_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

const CARDS: Record<string, THREE.CanvasTexture> = {};
function cards() {
  if (CARDS.saldo47) return CARDS;
  CARDS.saldo47 = phoneCard('SALDO TABUNGAN', '#1f9d55', [
    { t: 'Rp47.000', s: 112, c: '#ff8a7a' }, { t: 'sisa tabungan', s: 62, c: '#c9d4ee' }]);
  CARDS.saldo47jt = phoneCard('SALDO TABUNGAN', '#1f9d55', [
    { t: 'Rp4.700.000', s: 96, c: '#7dffb0' }, { t: 'tabungan 2 tahun', s: 58, c: '#c9d4ee' }]);
  CARDS.pinjol = phoneCard('PINJAMAN ONLINE', '#c8432a', [
    { t: 'TAGIHAN', s: 84 }, { t: 'atas nama', s: 62, c: '#c9d4ee' }, { t: 'RAKA', s: 110, c: '#ffd97a' }], '#220f16');
  CARDS.ktp = ktpTex();
  CARDS.tag1 = phoneCard('APLIKASI 1', '#c8432a', [{ t: 'TAGIHAN', s: 76 }, { t: 'JATUH TEMPO', s: 64, c: '#ffd97a' }], '#220f16');
  CARDS.tag2 = phoneCard('APLIKASI 2', '#c8432a', [{ t: 'TAGIHAN', s: 76 }, { t: 'JATUH TEMPO', s: 64, c: '#ffd97a' }], '#220f16');
  CARDS.tag3 = phoneCard('APLIKASI 3', '#c8432a', [{ t: 'TAGIHAN', s: 76 }, { t: 'JATUH TEMPO', s: 64, c: '#ffd97a' }], '#220f16');
  CARDS.total9 = phoneCard('TOTAL TAGIHAN', '#c8432a', [
    { t: 'Rp9.000.000', s: 96, c: '#ff8a7a' }, { t: '3 aplikasi', s: 64, c: '#ffd97a' }], '#220f16');
  CARDS.bill9 = billTex('Rp9.000.000');
  CARDS.rec = recCard('Pengakuan Kak Dimas');
  return CARDS;
}
const BG: Record<string, BgKind> = {
  s1: 'night', s2: 'kitchen', s3: 'night', s4: 'kitchen', s5: 'night',
  s6: 'doorDay', s7: 'night', s8: 'kitchen', s9: 'kitchen', s10: 'night',
};

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const C = cards();
  const jarMat = useMemo(() => new THREE.MeshBasicMaterial({ map: jarTex(), transparent: true }), []);
  // s9: HP Raka turun perlahan lf118-170 (kata Ibu mulai bicara -> kasih)
  const hpS9: V3 = [HP_R[0], lerp(HP_R[1], HP_R_LOW[1], ease((lf - 118) / 52)), HP_R[2]];
  // s6: penagih berjalan masuk lf10-42 (sama dengan stage), kertas disodorkan lf52
  const penX = 1.15 - 0.65 * ease((lf - 10) / 32);
  const billK = ease((lf - 52) / 14);
  const recPulse = 1 + 0.25 * Math.sin(lf * 0.5);

  return (
    <group>
      <Bg kind={BG[name]} />

      {name === 's1' && <>
        <Phone v="raka" st={lf >= 23 ? 'notif' : 'idle'} pos={HP_R} />
        <Card t={C.saldo47} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={23} from={HP_R} />
        <Chip text="KAKAKKU SENDIRI" bg="#8a2a2a" pos={[0.3, 0.98, 7.5]} lf={lf} at={104} />
      </>}
      {name === 's2' && <>
        {/* celengan tabungan sejak awal flashback; saldo besar lf85, turun lf123 */}
        <mesh material={jarMat} position={[-0.02, 0.66, 7.55]}><planeGeometry args={[0.72, 0.84]} /></mesh>
        <Phone v="raka" st={lf >= 123 ? 'notif' : 'idle'} pos={HP_R} />
        {lf >= 85 && lf < 123 && <Card t={C.saldo47jt} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={85} from={HP_R} />}
        {lf >= 123 && <Card t={C.saldo47} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={123} />}
      </>}
      {name === 's3' && <>
        <Phone v="raka" st={lf >= 73 ? 'notif' : 'idle'} pos={HP_R} />
        {lf >= 73 && lf < 115 && <Card t={C.pinjol} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={73} from={HP_R} />}
        {lf >= 115 && <Card t={C.ktp} pos={[0.35, 1.85, 7.0]} w={1.25} h={0.78} lf={lf} at={115} from={HP_R} />}
        <Chip text="KAK DIMAS" bg="#2a2a34" pos={[0.3, 1.15, 7.5]} lf={lf} at={146} />
      </>}
      {name === 's4' && <>
        <Phone v="raka" st="notif" pos={HP_R} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.42, 1.62, 7.5]} lf={lf} at={25} />
      </>}
      {name === 's5' && <>
        <Phone v="raka" st={lf >= 35 ? 'notif' : 'idle'} pos={HP_R} />
        {lf >= 35 && lf < 70 && <Card t={C.tag1} pos={[0.05, 1.95, 7.0]} w={0.62} h={0.78} lf={lf} at={35} from={HP_R} rotZ={-0.06} />}
        {lf >= 47 && lf < 70 && <Card t={C.tag2} pos={[0.48, 1.82, 7.02]} w={0.62} h={0.78} lf={lf} at={47} rotZ={0.05} />}
        {lf >= 58 && lf < 70 && <Card t={C.tag3} pos={[0.9, 1.95, 7.0]} w={0.62} h={0.78} lf={lf} at={58} rotZ={-0.04} />}
        {lf >= 70 && <Card t={C.total9} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={70} />}
      </>}
      {name === 's6' && <>
        <Phone v="raka" st="notif" pos={HP_R_LOW} />
        <Chip text="PENAGIH" bg="#23232e" pos={[0.42, 1.78, 7.5]} lf={lf} at={21} />
        {lf >= 42 && <Card t={C.bill9} pos={[lerp(penX - 0.35, -0.05, billK), lerp(0.95, 1.35, billK), 7.45]}
          w={0.62} h={0.8} lf={lf} at={42} rotZ={-0.05} />}
      </>}
      {name === 's7' && <>
        {/* HP Raka di saku hoodie (tangan kanan bawah), indikator REC lf175 kata "merekam" */}
        <Phone v="raka" st={lf >= 175 ? 'rec' : 'off'} pos={[-0.02, 0.64, 7.48]} s={0.9} />
        <Chip text="KAK DIMAS" bg="#2a2a34" pos={[0.42, 1.78, 7.5]} lf={lf} at={31} />
        {lf >= 175 && <mesh position={[0.1, 0.88, 7.55]} scale={[recPulse, recPulse, 1]}>
          <circleGeometry args={[0.045, 24]} /><meshBasicMaterial color="#e8433a" /></mesh>}
        {lf >= 175 && <Chip text="● REC" bg="#8a2a3a" pos={[0.3, 2.15, 7.5]} lf={lf} at={175} />}
      </>}
      {name === 's8' && <>
        <Phone v="raka" st={lf >= 105 ? 'rec' : 'idle'} pos={HP_R} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.42, 1.78, 7.5]} lf={lf} at={21} />
        {lf >= 105 && <Card t={C.rec} pos={[0, 2.05, 7.0]} w={0.92} h={1.1} lf={lf} at={105} from={HP_R} />}
      </>}
      {name === 's9' && <>
        <Phone v="raka" st="rec" pos={hpS9} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.42, 1.78, 7.5]} lf={lf} at={33} />
        <Tears pos={[0.5, 1.28, 7.55]} lf={lf} at={11} />
        {lf >= 170 && <Card t={C.ktp} pos={[0, 2.1, 7.0]} w={1.15} h={0.72} lf={lf} at={170} />}
      </>}
      {name === 's10' && <>
        <Phone v="raka" st="rec" pos={HP_R} />
        {lf >= 41 && lf < 71 && <Card t={C.rec} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={41} from={HP_R} />}
        {st.fx.cta >= 1 && <Title text="REKAMANNYA DIPAKAI" pos={[0, 2.45, 7.35]} w={1.3} />}
        {st.fx.cta >= 2 && <Title text="ATAU DIHAPUS?" pos={[0, 2.12, 7.35]} w={1.3} />}
        {lf >= 132 && <Title text="TULIS DI KOMENTAR" pos={[0, 1.72, 7.35]} w={1.05} />}
        {lf >= 163 && <Title text="PART 2 BESOK" pos={[0, 1.45, 7.35]} w={1.05} />}
      </>}
      {st.fx.title && (st.fx.title.length > 22
        ? <><Title text={st.fx.title.slice(0, st.fx.title.lastIndexOf(' ', 20))} pos={[0, 2.68, 7.35]} w={1.3} />
            <Title text={st.fx.title.slice(st.fx.title.lastIndexOf(' ', 20) + 1)} pos={[0, 2.42, 7.35]} w={1.3} /></>
        : <Title text={st.fx.title} pos={[0, 2.62, 7.35]} w={1.3} />)}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
