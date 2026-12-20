// EP49 set: sinkron lf kata, kartu zoom dari HP hijau tangan kanan Raka,
// KTP berpindah tangan terlihat (s2), bayi prop konsisten (s8-s10).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import type { Stage } from './stage';
import { Bg, BgKind, Card, Chip, Phone, Title, Tears, Impact, HP_R, HP_R_LOW,
  phoneCard, recCard, ktpTex, billTex, babyTex, ease, lerp } from './kit';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/49_ibuktp_chibi_final_audio.wav', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

const CARDS: Record<string, THREE.CanvasTexture> = {};
function cards() {
  if (CARDS.rec) return CARDS;
  CARDS.rec = recCard('Pengakuan Kak Dimas');
  CARDS.ktp = ktpTex();
  CARDS.tag9 = phoneCard('NOTIFIKASI TAGIHAN', '#c8432a', [
    { t: 'Rp9.000.000', s: 96, c: '#ff8a7a' }], '#220f16');
  CARDS.tag114 = phoneCard('TAGIHAN NAIK!', '#c8432a', [
    { t: 'Rp11.400.000', s: 92, c: '#ff8a7a' }, { t: 'dari Rp9.000.000', s: 56, c: '#c9d4ee' }], '#220f16');
  CARDS.bill114 = billTex('Rp11.400.000');
  CARDS.call = phoneCard('MEMANGGIL', '#2f5fd0', [
    { t: 'KAK DIMAS', s: 84 }, { t: '•••', s: 80, c: '#c9d4ee' }]);
  CARDS.callFail = phoneCard('PANGGILAN GAGAL', '#5a5a6a', [
    { t: 'KAK DIMAS', s: 80 }, { t: 'NOMOR TIDAK', s: 72, c: '#ff8a7a' }, { t: 'AKTIF', s: 72, c: '#ff8a7a' }], '#14141c');
  CARDS.saldo47 = phoneCard('SALDO TABUNGAN', '#1f9d55', [
    { t: 'Rp47.000', s: 112, c: '#ff8a7a' }, { t: 'sisa tabungan', s: 62, c: '#c9d4ee' }]);
  return CARDS;
}
const BG: Record<string, BgKind> = {
  s1: 'kitchen', s2: 'kitchen', s3: 'kitchen', s4: 'kitchen', s5: 'night',
  s6: 'terrace', s7: 'kos', s8: 'doorNight', s9: 'doorNight', s10: 'night',
};

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const C = cards();
  const babyMat = useMemo(() => new THREE.MeshBasicMaterial({ map: babyTex(), transparent: true, alphaTest: 0.5 }), []);
  const ktpMat = useMemo(() => new THREE.MeshBasicMaterial({ map: ktpTex(), transparent: true, alphaTest: 0.5 }), []);
  // s2: KTP di tangan Ibu -> berpindah ke tangan Dimas lf99-124 (pinjam KTP seminggu)
  const ktpK = ease((lf - 99) / 25);
  const ktpPos: V3 = [lerp(-0.02, 0.18, ktpK), lerp(0.95, 0.62, ktpK) + Math.sin(ktpK * Math.PI) * 0.1, 7.5];
  // s6 penagih masuk lf24-60; s8 istri masuk lf46-76 (sama dengan stage)
  const penX = 1.15 - 0.65 * ease((lf - 24) / 36);
  const istriX = 1.05 - 0.55 * ease((lf - 46) / 30);
  const billK = ease((lf - 60) / 14);
  // s10 HP Raka di tangan kanan (Raka di tengah x=0)
  const HP_C: V3 = [0.5, 0.92, 7.58];

  return (
    <group>
      <Bg kind={BG[name]} />

      {name === 's1' && <>
        <Phone v="raka" st="notif" pos={HP_R} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.42, 1.78, 7.5]} lf={lf} at={97} />
        <Tears pos={[0.5, 1.28, 7.55]} lf={lf} beats={[97, 122]} />
      </>}
      {name === 's2' && <>
        <Chip text="IBU" bg="#5a6a5e" pos={[-0.5, 1.78, 7.5]} lf={lf} at={0} />
        <Chip text="KAK DIMAS" bg="#2a2a34" pos={[0.45, 1.35, 7.5]} lf={lf} at={37} />
        <Tears pos={[0.45, 0.95, 7.55]} lf={lf} beats={[62, 99]} />
        {/* KTP fisik: di tangan Ibu sejak awal, diserahkan terlihat lf99-124, lalu di tangan Dimas */}
        <mesh material={ktpMat} position={ktpPos} rotation={[0, 0, lerp(-0.08, 0.1, ktpK)]}>
          <planeGeometry args={[0.44, 0.275]} /></mesh>
        {lf >= 124 && <Card t={C.ktp} pos={[0, 1.9, 7.0]} w={1.15} h={0.72} lf={lf} at={124} />}
      </>}
      {name === 's3' && <>
        <Phone v="raka" st="rec" pos={HP_R} />
        {lf >= 16 && <Card t={C.rec} pos={[0, 1.92, 7.0]} w={0.92} h={1.1} lf={lf} at={16} from={HP_R} />}
        <Chip text="IBU" bg="#5a6a5e" pos={[0.42, 1.78, 7.5]} lf={lf} at={79} />
      </>}
      {name === 's4' && <>
        {/* HP Raka tetap tangan kanan diturunkan; Ibu memegang tangan kirinya */}
        <Phone v="raka" st="rec" pos={[0.12, 0.58, 7.48]} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.38, 1.78, 7.5]} lf={lf} at={0} />
        <Tears pos={[0.38, 1.28, 7.55]} lf={lf} beats={[56, 129, 173]} />
      </>}
      {name === 's5' && <>
        <Phone v="raka" st={lf >= 40 ? 'notif' : 'idle'} pos={HP_R} />
        {lf >= 40 && lf < 145 && <Card t={C.tag9} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={40} from={HP_R} />}
        {lf >= 145 && <Card t={C.tag114} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={145} />}
        <Impact pos={[-0.47, 1.45, 7.55]} lf={lf} at={148} />
      </>}
      {name === 's6' && <>
        <Phone v="raka" st="notif" pos={HP_R_LOW} />
        <Chip text="PENAGIH" bg="#23232e" pos={[0.42, 1.78, 7.5]} lf={lf} at={24} />
        <Chip text="TETANGGA" bg="#7a4a6a" pos={[-0.98, 1.72, 7.0]} lf={lf} at={60} />
        {lf >= 60 && <Card t={C.bill114} pos={[lerp(penX - 0.35, -0.05, billK), lerp(0.95, 1.35, billK), 7.45]}
          w={0.62} h={0.8} lf={lf} at={60} rotZ={-0.05} />}
      </>}
      {name === 's7' && <>
        <Phone v="raka" st="call" pos={HP_R} />
        {lf >= 15 && lf < 61 && <Card t={C.call} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={15} from={HP_R} />}
        {lf >= 61 && <Card t={C.callFail} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={61} />}
        <Impact pos={[-0.47, 1.45, 7.55]} lf={lf} at={139} />
        <Chip text="KOS KAK DIMAS" bg="#2c3556" pos={[0.62, 1.55, 7.5]} lf={lf} at={91} />
      </>}
      {name === 's8' && <>
        <Phone v="raka" st="notif" pos={HP_R_LOW} />
        <Chip text="ISTRI KAKAK" bg="#7a3b4a" pos={[0.42, 1.85, 7.5]} lf={lf} at={58} />
        {lf >= 46 && <mesh material={babyMat} position={[istriX - 0.28, 0.78, 7.5]}>
          <planeGeometry args={[0.52, 0.6]} /></mesh>}
        {lf >= 46 && <Tears pos={[istriX, 1.28, 7.5]} lf={lf} beats={[70, 112]} />}
      </>}
      {name === 's9' && <>
        <Phone v="raka" st={lf >= 104 ? 'notif' : 'idle'} pos={HP_R} />
        {/* bayi besar di gendongan istri, menangis */}
        <Tears pos={[0.58, 1.28, 7.55]} lf={lf} beats={[20, 46, 104]} />
        <mesh material={babyMat} position={[0.24, 0.82, 7.55]}><planeGeometry args={[0.66, 0.77]} /></mesh>
        <Chip text="ISTRI KAKAK" bg="#7a3b4a" pos={[0.42, 1.85, 7.5]} lf={lf} at={0} />
        {lf >= 104 && <Card t={C.saldo47} pos={[-0.15, 2.0, 7.0]} w={0.92} h={1.1} lf={lf} at={104} from={HP_R} />}
        <Impact pos={[-0.47, 1.45, 7.55]} lf={lf} at={107} />
      </>}
      {name === 's10' && <>
        <Phone v="raka" st="idle" pos={HP_C} />
        <mesh material={babyMat} position={[0.42, 0.72, 7.45]}><planeGeometry args={[0.48, 0.56]} /></mesh>
        <Chip text="IBU" bg="#5a6a5e" pos={[-0.55, 1.6, 7.45]} lf={lf} at={0} />
        <Chip text="ISTRI KAKAK" bg="#7a3b4a" pos={[0.55, 1.6, 7.45]} lf={lf} at={0} />
        {st.fx.cta >= 1 && <Title text="DIBANTU" pos={[0, 2.32, 7.65]} w={1.3} />}
        {st.fx.cta >= 2 && <Title text="ATAU DIBIARKAN?" pos={[0, 2.04, 7.65]} w={1.3} />}
        {lf >= 166 && <Title text="PART 3 BESOK" pos={[0, 1.72, 7.65]} w={1.24} />}
      </>}
      {st.fx.title && (st.fx.title.length > 22
        ? <><Title text={st.fx.title.slice(0, st.fx.title.lastIndexOf(' ', 20))} pos={[0, 2.52, 7.65]} w={1.02} />
            <Title text={st.fx.title.slice(st.fx.title.lastIndexOf(' ', 20) + 1)} pos={[0, 2.34, 7.65]} w={1.02} /></>
        : <Title text={st.fx.title} pos={[0, 2.46, 7.65]} w={1.02} />)}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
