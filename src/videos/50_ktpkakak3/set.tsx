// EP50 set STICKMAN UPGRADE: sinkron lf kata ASLI, kartu zoom dari HP hijau tangan
// kanan Raka, gembok besar s1=s8 posisi sama lalu masuk saku, amplop bos->Raka->ibu kos,
// bayi bedong biru sama Part 2 selalu di gendongan istri. Judul area aman tengah-atas.
// Audio final 60,00dtk: backsound kecil jauh di bawah VO (tegang 1-7/tenang 8/potong
// mendadak 9), jeda sebelum twist s9, SFX notifikasi jelas s6+s9 — sudah di mix final.
// Impact burst hemat di notif s6/s9 + gembok batal s8; smear trail amplop berpindah.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import type { Stage } from './stage';
import { Bg, BgKind, Card, Chip, Phone, Title, Tears, Burst, Smear, HP_R, HP_R_LOW,
  phoneCard, recCard, babyTex, gembokTex, amplopTex, kontrakanTex, warungTex,
  notifStackCard, tasTex, ease, lerp } from './kit';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/50_ktpkakak3_final_audio.wav', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

const CARDS: Record<string, THREE.CanvasTexture> = {};
function cards() {
  if (CARDS.rec) return CARDS;
  CARDS.rec = recCard('Pengakuan Kak Dimas');
  CARDS.saldo47 = phoneCard('SALDO TABUNGAN', '#1f9d55', [
    { t: 'Rp47.000', s: 112, c: '#ff8a7a' }, { t: 'sisa tabungan', s: 62, c: '#c9d4ee' }]);
  CARDS.tagStack = notifStackCard();
  CARDS.call = phoneCard('MEMANGGIL', '#2f5fd0', [
    { t: 'KAK DIMAS', s: 84 }, { t: '•••', s: 80, c: '#c9d4ee' }]);
  CARDS.callFail = phoneCard('PANGGILAN GAGAL', '#5a5a6a', [
    { t: 'KAK DIMAS', s: 80 }, { t: 'NOMOR TIDAK', s: 72, c: '#ff8a7a' }, { t: 'AKTIF', s: 72, c: '#ff8a7a' }], '#14141c');
  CARDS.transfer = phoneCard('TRANSFER MASUK', '#1f9d55', [
    { t: 'Rp200.000', s: 104, c: '#7fe8a8' }, { t: 'TANPA NAMA', s: 68, c: '#ffd97a' },
    { t: 'dari nomor asing', s: 54, c: '#c9d4ee' }]);
  CARDS.pesan = phoneCard('PESAN MASUK', '#2f5fd0', [
    { t: '"Maaf, Ka.', s: 76 }, { t: 'Jangan cari', s: 76 }, { t: 'aku."', s: 76 },
    { t: 'nomor tidak dikenal', s: 50, c: '#c9d4ee' }]);
  CARDS.pinjamanIbu = phoneCard('PINJAMAN DISETUJUI', '#c8432a', [
    { t: 'Rp5.000.000', s: 96, c: '#ff8a7a' }, { t: 'ATAS NAMA:', s: 62, c: '#c9d4ee' },
    { t: 'IBU', s: 110, c: '#ffd97a' }], '#220f16');
  CARDS.kontrakan = kontrakanTex();
  CARDS.warung = warungTex();
  return CARDS;
}
const BG: Record<string, BgKind> = {
  s1: 'doorDay', s2: 'doorNight', s3: 'night', s4: 'night', s5: 'kos',
  s6: 'night', s7: 'office', s8: 'doorDay', s9: 'night', s10: 'night',
};
// Posisi kanonik s1 = s8 PERSIS (sudut/pakaian/posisi gembok sama, masukan AI YouTube):
const GEMBOK_AWAL: V3 = [0.45, 0.70, 7.55];       // di tangan ibu kos depan pintu
const HP_S1: V3 = [-0.28, 0.84, 7.55];            // Raka x=-0,72, HP hijau tangan kanan
const BAYI_S1: V3 = [-0.12, 0.74, 7.45]; // dada istri, bukan lantai          // gendongan istri x=0,12

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const C = cards();
  const babyMat = useMemo(() => new THREE.MeshBasicMaterial({ map: babyTex(), transparent: true, alphaTest: 0.5 }), []);
  const gembokMat = useMemo(() => new THREE.MeshBasicMaterial({ map: gembokTex(), transparent: true, alphaTest: 0.5 }), []);
  const amplopMat = useMemo(() => new THREE.MeshBasicMaterial({ map: amplopTex(), transparent: true, alphaTest: 0.5 }), []);
  const tasMat = useMemo(() => new THREE.MeshBasicMaterial({ map: tasTex(), transparent: true, alphaTest: 0.5 }), []);
  const istriX2 = 1.05 - 0.63 * ease((lf - 24) / 30);              // s2 istri masuk lf24-54
  const amplopBosK = ease((lf - 116) / 30);                       // s7 bos -> Raka kata "bayi"
  const amplopKosK = ease((lf - 18) / 36);                        // s8 Raka -> ibu kos kata "kubayar"
  const gembokSakuK = ease((lf - 93) / 26);                       // s8 gembok turun masuk saku kata "batal"
  const HP_C: V3 = [0.5, 0.92, 7.58];                             // s10 Raka tengah

  return (
    <group>
      <Bg kind={BG[name]} />

      {name === 's1' && <>
        <Phone v="raka" st="idle" pos={HP_S1} />
        <mesh material={babyMat} position={BAYI_S1}><planeGeometry args={[0.5, 0.58]} /></mesh>
        <mesh material={gembokMat} position={GEMBOK_AWAL} rotation={[0, 0, -0.06]}
          scale={[1 + 0.85 * Math.max(0, 1 - lf / 20), 1 + 0.85 * Math.max(0, 1 - lf / 20), 1]}>
          <planeGeometry args={[0.46, 0.57]} /></mesh>
        <Burst pos={[0.45, 0.78, 7.62]} lf={lf} at={12} s={0.55} />
        <Chip text="IBU KOS" bg="#8a4a7a" pos={[0.78, 1.36, 7.5]} lf={lf} at={11} />
        <Chip text="ISTRI KAKAK" bg="#7a3b4a" pos={[0.12, 1.38, 7.45]} lf={lf} at={23} />
        <Tears pos={[0.12, 0.98, 7.5]} lf={lf} beats={[84]} />
      </>}
      {name === 's2' && <>
        <Phone v="raka" st="idle" pos={HP_R_LOW} />
        <Chip text="SEMALAM SEBELUMNYA" bg="#2c3556" pos={[0, 2.42, 7.6]} lf={lf} at={0} w={1.05} />
        {lf >= 23 && <>
          <mesh material={babyMat} position={[istriX2 - 0.32, 0.78, 7.45]}><planeGeometry args={[0.52, 0.6]} /></mesh>
          <mesh material={tasMat} position={[istriX2 + 0.40, 0.72, 7.4]} rotation={[0, 0, 0.08]}>
            <planeGeometry args={[0.34, 0.42]} /></mesh>
          <Chip text="ISTRI KAKAK" bg="#7a3b4a" pos={[0.42, 1.38, 7.45]} lf={lf} at={52} />
        </>}
      </>}
      {name === 's3' && <>
        <Phone v="raka" st="idle" pos={HP_R_LOW} />
        <mesh material={babyMat} position={[0.20, 0.78, 7.5]}><planeGeometry args={[0.52, 0.6]} /></mesh>
        <Chip text="ISTRI KAKAK" bg="#7a3b4a" pos={[0.50, 1.40, 7.45]} lf={lf} at={0} />
        <Tears pos={[0.50, 0.98, 7.55]} lf={lf} beats={[102]} />
        {lf >= 153 && <Card t={C.kontrakan} pos={[0.02, 1.64, 7.0]} w={0.86} h={1.1} lf={lf} at={153}
          from={[0.36, 0.85, 7.5]} rotZ={-0.04} />}
      </>}
      {name === 's4' && <>
        <Phone v="raka" st={lf >= 81 && lf < 129 ? 'notif' : lf >= 129 ? 'rec' : 'idle'} pos={HP_R} />
        {lf < 81 && <Card t={C.saldo47} pos={[0.30, 1.58, 7.0]} w={0.98} h={1.22} lf={lf} at={0} from={HP_R} />}
        {lf >= 81 && lf < 129 && <Card t={C.tagStack} pos={[0.30, 1.58, 7.0]} w={0.98} h={1.22} lf={lf} at={81} />}
        {lf >= 129 && <Card t={C.rec} pos={[0.30, 1.58, 7.0]} w={0.98} h={1.22} lf={lf} at={129} />}
        <Chip text="IBU" bg="#5a6a5e" pos={[0.58, 1.36, 7.45]} lf={lf} at={0} />
        <Tears pos={[0.58, 0.80, 7.5]} lf={lf} beats={[170]} />
      </>}
      {name === 's5' && <>
        <Phone v="raka" st="call" pos={HP_R} />
        {lf < 31 && <Card t={C.call} pos={[0.30, 1.58, 7.0]} w={0.98} h={1.22} lf={lf} at={0} from={HP_R} />}
        {lf >= 31 && lf < 93 && <Card t={C.callFail} pos={[0.30, 1.58, 7.0]} w={0.98} h={1.22} lf={lf} at={31} />}
        <Chip text="KOS KAK DIMAS" bg="#2c3556" pos={[0.55, 1.36, 7.45]} lf={lf} at={62} />
        {lf >= 93 && <Chip text="TETANGGA" bg="#5a7a3a" pos={[0.45, 1.36, 7.45]} lf={lf} at={115} />}
        {lf >= 166 && <Card t={C.warung} pos={[0.12, 1.60, 7.0]} w={0.92} h={0.69} lf={lf} at={166}
          from={[0.45, 0.8, 7.45]} rotZ={0.04} />}
      </>}
      {name === 's6' && <>
        <Phone v="raka" st={lf >= 25 ? 'notif' : 'idle'} pos={HP_R} />
        <Burst pos={[0.66, 2.08, 7.05]} lf={lf} at={25} s={0.52} />
        <mesh material={babyMat} position={[0.16, 0.78, 7.5]}><planeGeometry args={[0.52, 0.6]} /></mesh>
        <Chip text="ISTRI KAKAK" bg="#7a3b4a" pos={[0.48, 1.38, 7.45]} lf={lf} at={0} />
        {lf >= 25 && <Card t={C.transfer} pos={[0.24, 1.58, 7.0]} w={0.98} h={1.22} lf={lf} at={25} from={HP_R} />}
      </>}
      {name === 's7' && <>
        <Phone v="raka" st="idle" pos={[-0.10, 0.80, 7.55]} />
        <Chip text="BOS" bg="#2e4a6a" pos={[0.45, 1.36, 7.3]} lf={lf} at={97} />
        {lf >= 59 && lf < 149 && <Card t={C.kontrakan} pos={[-0.02, 1.52, 7.45]} w={0.46} h={0.59} lf={lf} at={59} rotZ={-0.04} />}
        <Smear mat={amplopMat} from={[0.18, 0.92, 7.6]} to={[-0.28, 0.66, 7.6]} k={amplopBosK} w={0.52} h={0.35} />
        {lf >= 128 && <mesh material={amplopMat} rotation={[0, 0, lerp(0.06, -0.05, amplopBosK)]}
          position={[lerp(0.18, -0.28, amplopBosK), lerp(0.92, 0.66, amplopBosK) + Math.sin(amplopBosK * Math.PI) * 0.08, 7.6]}>
          <planeGeometry args={[0.52, 0.35]} /></mesh>}
      </>}
      {name === 's8' && <>
        <Phone v="raka" st="idle" pos={HP_S1} />
        <mesh material={babyMat} position={BAYI_S1}><planeGeometry args={[0.5, 0.58]} /></mesh>
        {lf >= 19 && lf < 101 && <Card t={C.transfer} pos={[0.05, 1.86, 7.0]} w={0.84} h={1.05} lf={lf} at={19} from={HP_S1} />}
        <Smear mat={amplopMat} from={[-0.42, 0.55, 7.6]} to={[0.52, 0.60, 7.6]} k={amplopKosK} w={0.52} h={0.35} />
        {lf >= 9 && <mesh material={amplopMat} rotation={[0, 0, lerp(-0.05, 0.05, amplopKosK)]}
          position={[lerp(-0.42, 0.52, amplopKosK), lerp(0.55, 0.60, amplopKosK) + Math.sin(amplopKosK * Math.PI) * 0.07, 7.6]}>
          <planeGeometry args={[0.52, 0.35]} /></mesh>}
        <mesh material={gembokMat} rotation={[0, 0, lerp(-0.06, 0.25, gembokSakuK)]}
          position={[lerp(GEMBOK_AWAL[0], 0.98, gembokSakuK), lerp(GEMBOK_AWAL[1], 0.42, gembokSakuK), GEMBOK_AWAL[2]]}
          scale={[1 - 0.55 * gembokSakuK, 1 - 0.55 * gembokSakuK, 1]}>
          <planeGeometry args={[0.46, 0.57]} /></mesh>
        <Chip text="IBU KOS" bg="#8a4a7a" pos={[0.78, 1.36, 7.5]} lf={lf} at={0} />
        <Tears pos={[0.12, 0.98, 7.5]} lf={lf} beats={[101, 125]} />
        <Burst pos={[0.55, 0.72, 7.62]} lf={lf} at={101} s={0.5} />
      </>}
      {name === 's9' && <>
        <Phone v="raka" st={lf >= 88 ? 'notif' : 'idle'} pos={HP_R} />
        {lf >= 88 && lf < 268 && <Card t={C.pesan} pos={[0.24, 1.58, 7.0]} w={0.98} h={1.22} lf={lf} at={88} from={HP_R} />}
        {lf >= 268 && <Card t={C.pinjamanIbu} pos={[0.24, 1.58, 7.0]} w={0.98} h={1.22} lf={lf} at={268} />}
        <Burst pos={[0.68, 2.10, 7.05]} lf={lf} at={268} s={0.58} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.62, 1.36, 7.4]} lf={lf} at={0} />
        <Tears pos={[0.62, 0.80, 7.45]} lf={lf} beats={[329]} />
      </>}
      {name === 's10' && <>
        <Phone v="raka" st="rec" pos={HP_C} />
        <mesh material={babyMat} position={[0.42, 0.76, 7.45]}><planeGeometry args={[0.44, 0.51]} /></mesh>
        <Chip text="IBU" bg="#5a6a5e" pos={[-0.68, 1.3, 7.45]} lf={lf} at={0} />
        <Chip text="ISTRI KAKAK" bg="#7a3b4a" pos={[0.68, 1.3, 7.45]} lf={lf} at={0} />
        {st.fx.cta >= 1 && <Title text="REKAMANNYA MASIH KUSIMPAN?" pos={[0, 2.34, 7.65]} w={0.94} />}
        {st.fx.cta >= 2 && <Title text="TULIS DI KOMENTAR" pos={[0, 2.14, 7.65]} w={0.94} />}
        {lf >= 249 && <Title text="PART 4 BESOK" pos={[0, 1.90, 7.65]} w={0.9} />}
      </>}
      {st.fx.title && (st.fx.title.length > 22
        ? <><Title text={st.fx.title.slice(0, st.fx.title.lastIndexOf(' ', 20))} pos={[0, 2.38, 7.65]} w={1.12} />
            <Title text={st.fx.title.slice(st.fx.title.lastIndexOf(' ', 20) + 1)} pos={[0, 2.20, 7.65]} w={1.12} /></>
        : <Title text={st.fx.title} pos={[0, 2.32, 7.65]} w={1.12} />)}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
