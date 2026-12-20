// EP51 set STICKMAN UPGRADE: sinkron lf kata ASLI, kartu zoom HP hijau tangan
// kanan Raka, kertas tagihan Ibu Rp5.000.000 kontinuitas s1->s3->s8->s10,
// rekaman dikirim s8 atas kata Ibu, email ditolak s7, SKCK s9. Judul safe zone.
// Backsound kecil hanya s1/s8/s9 (mix), dialog bersih. Burst hemat s2/s7/s8.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import type { Stage } from './stage';
import { Bg, BgKind, Card, Chip, Phone, Title, Tears, Burst, HP_R, HP_R_LOW,
  phoneCard, recCard, ibuBillTex, skckTex, notifStackCard, ease, lerp } from './kit';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/51_ktpkakak4_final_audio.wav', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

const CARDS: Record<string, THREE.CanvasTexture> = {};
function cards() {
  if (CARDS.rec) return CARDS;
  CARDS.rec = recCard('Pengakuan Kak Dimas');
  CARDS.saldo47 = phoneCard('SALDO TABUNGAN', '#1f9d55', [
    { t: 'Rp47.000', s: 112, c: '#ff8a7a' }, { t: 'sisa tabungan', s: 62, c: '#c9d4ee' }]);
  CARDS.tagStack = notifStackCard();
  CARDS.pinjamanIbu = phoneCard('PINJAMAN DISETUJUI', '#c8432a', [
    { t: 'Rp5.000.000', s: 96, c: '#ff8a7a' }, { t: 'ATAS NAMA:', s: 62, c: '#c9d4ee' },
    { t: 'IBU', s: 110, c: '#ffd97a' }], '#220f16');
  CARDS.pesan = phoneCard('PESAN MASUK', '#2f5fd0', [
    { t: '"Maaf, Ka.', s: 76 }, { t: 'Jangan cari', s: 76 }, { t: 'aku."', s: 76 },
    { t: 'Kak Dimas — Rp200.000', s: 50, c: '#ffd97a' }]);
  CARDS.total = phoneCard('TOTAL KELUARGA', '#c8432a', [
    { t: 'Rp16.400.000', s: 92, c: '#ff8a7a' }, { t: 'Raka Rp11.400.000', s: 54, c: '#c9d4ee' },
    { t: 'Ibu Rp5.000.000', s: 54, c: '#ffd97a' }], '#220f16');
  CARDS.laporan = phoneCard('LAPORAN APLIKASI', '#2f5fd0', [
    { t: 'PENYALAHGUNAAN', s: 64 }, { t: 'DATA', s: 64 },
    { t: 'minta pembekuan', s: 54, c: '#ffd97a' }]);
  CARDS.kasbon = phoneCard('KASBON BOS', '#8a6238', [
    { t: 'Rp1.300.000', s: 84, c: '#ffd97a' }, { t: 'BELUM LUNAS', s: 58, c: '#ff8a7a' }]);
  CARDS.kirim = phoneCard('BUKTI TERKUAT', '#8a2a3a', [
    { t: 'KIRIM BUKTI?', s: 78, c: '#ffd97a' }, { t: 'rekaman Kak Dimas', s: 54, c: '#c9d4ee' }], '#160f22');
  CARDS.ditolak = phoneCard('EMAIL MASUK', '#5a5a6a', [
    { t: 'PENGAJUAN KERJA', s: 62 }, { t: 'DITOLAK', s: 96, c: '#ff8a7a' },
    { t: 'riwayat kredit bermasalah', s: 46, c: '#ffd97a' }], '#14141c');
  CARDS.dibekukan = phoneCard('TAGIHAN IBU', '#1f9d55', [
    { t: 'DIBEKUKAN', s: 84, c: '#7fe8a8' }, { t: 'SEMENTARA', s: 72, c: '#7fe8a8' },
    { t: 'denda berhenti', s: 54, c: '#ffd97a' }]);
  CARDS.perusahaan = phoneCard('PANGGILAN MASUK', '#2f5fd0', [
    { t: 'PERUSAHAAN', s: 72 }, { t: 'IMPIAN', s: 84, c: '#ffd97a' },
    { t: 'gaji Rp7.000.000', s: 56, c: '#7fe8a8' }]);
  CARDS.ibuBill = ibuBillTex();
  CARDS.skck = skckTex();
  return CARDS;
}
const BG: Record<string, BgKind> = {
  s1: 'kitchen', s2: 'night', s3: 'kitchen', s4: 'night', s5: 'terrace',
  s6: 'night', s7: 'night', s8: 'terrace', s9: 'night', s10: 'night',
};
const CARD_POS: V3 = [0.24, 1.52, 7.0];

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const C = cards();
  const HP_C: V3 = [0.5, 0.92, 7.58];
  return (
    <group>
      <Bg kind={BG[name]} />
      {name === 's1' && <>
        <Phone v="raka" st="idle" pos={[-0.12, 0.80, 7.5]} />
        <Card t={C.ibuBill} pos={[0.02, 1.60, 7.0]} w={0.92} h={1.18} lf={lf} at={6}
          from={[0.45, 0.85, 7.4]} rotZ={-0.03} />
        <Burst pos={[0.62, 2.05, 7.05]} lf={lf} at={99} s={0.52} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.30, 1.36, 7.4]} lf={lf} at={12} />
        <Tears pos={[0.30, 0.92, 7.45]} lf={lf} beats={[127]} />
      </>}
      {name === 's2' && <>
        <Phone v="raka" st={lf >= 50 ? 'notif' : 'idle'} pos={HP_R} />
        <Chip text="SEMALAM SEBELUMNYA" bg="#2c3556" pos={[0, 2.18, 7.6]} lf={lf} at={0} w={1.05} />
        {lf >= 50 && lf < 161 && <Card t={C.pinjamanIbu} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={50} from={HP_R} />}
        {lf >= 161 && <Card t={C.pesan} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={161} />}
        <Burst pos={[0.68, 2.10, 7.05]} lf={lf} at={50} s={0.55} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.58, 1.36, 7.4]} lf={lf} at={80} />
        <Tears pos={[0.58, 0.92, 7.45]} lf={lf} beats={[204]} />
      </>}
      {name === 's3' && <>
        <Phone v="raka" st="idle" pos={HP_R_LOW} />
        <Card t={C.ibuBill} pos={[0.02, 0.80, 7.55]} w={0.44} h={0.57} lf={lf} at={0} rotZ={0.04} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.5, 1.38, 7.4]} lf={lf} at={0} />
        <Tears pos={[0.5, 0.94, 7.45]} lf={lf} beats={[62, 111]} />
      </>}
      {name === 's4' && <>
        <Phone v="raka" st={lf >= 203 ? 'idle' : 'notif'} pos={HP_R} />
        {lf < 73 && <Card t={C.tagStack} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={5} from={HP_R} />}
        {lf >= 73 && lf < 124 && <Card t={C.pinjamanIbu} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={73} />}
        {lf >= 124 && lf < 203 && <Card t={C.total} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={124} />}
        {lf >= 203 && <Card t={C.saldo47} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={203} />}
        <Chip text="IBU" bg="#5a6a5e" pos={[0.58, 1.36, 7.4]} lf={lf} at={0} />
      </>}
      {name === 's5' && <>
        <Phone v="raka" st="call" pos={[0.02, 0.80, 7.5]} />
        {lf >= 111 && <Card t={C.laporan} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={111} from={[0.02, 0.8, 7.5]} />}
        {lf < 111 && <Card t={C.kasbon} pos={[-0.38, 1.66, 7.1]} w={0.60} h={0.75} lf={lf} at={20} rotZ={-0.03} />}
        <Chip text="IBU" bg="#5a6a5e" pos={[0.48, 1.38, 7.4]} lf={lf} at={0} />
        <Tears pos={[0.48, 0.94, 7.45]} lf={lf} beats={[80]} />
      </>}
      {name === 's6' && <>
        <Phone v="raka" st="rec" pos={HP_R} />
        {lf >= 113 && lf < 174 && <Card t={C.rec} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={113} from={HP_R} />}
        {lf >= 174 && <Card t={C.kirim} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={174} />}
        <Chip text="IBU" bg="#5a6a5e" pos={[0.58, 1.36, 7.4]} lf={lf} at={0} />
        <Tears pos={[0.58, 0.92, 7.45]} lf={lf} beats={[209]} />
      </>}
      {name === 's7' && <>
        <Phone v="raka" st={lf >= 34 ? 'notif' : 'idle'} pos={HP_R} />
        {lf >= 34 && <Card t={C.ditolak} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={34} from={HP_R} />}
        <Burst pos={[0.68, 2.10, 7.05]} lf={lf} at={99} s={0.52} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.58, 1.36, 7.4]} lf={lf} at={0} />
      </>}
      {name === 's8' && <>
        <Phone v="raka" st={lf >= 175 ? 'idle' : 'rec'} pos={[0.0, 0.80, 7.5]} />
        {lf >= 132 && lf < 175 && <Card t={C.rec} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={132} from={[0.0, 0.8, 7.5]} />}
        {lf >= 175 && <Card t={C.dibekukan} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={175} />}
        <Burst pos={[0.68, 2.10, 7.05]} lf={lf} at={175} s={0.55} />
        <Chip text="IBU" bg="#5a6a5e" pos={[0.48, 1.38, 7.4]} lf={lf} at={0} />
        <Tears pos={[0.48, 0.94, 7.45]} lf={lf} beats={[106, 208]} />
      </>}
      {name === 's9' && <>
        <Phone v="raka" st="call" pos={HP_R} />
        {lf >= 46 && lf < 144 && <Card t={C.perusahaan} pos={CARD_POS} w={0.98} h={1.22} lf={lf} at={46} from={HP_R} />}
        {lf >= 144 && <Card t={C.skck} pos={[0.24, 1.60, 7.0]} w={0.98} h={0.98} lf={lf} at={144} />}
        <Chip text="IBU" bg="#5a6a5e" pos={[0.58, 1.36, 7.4]} lf={lf} at={0} />
      </>}
      {name === 's10' && <>
        <Phone v="raka" st="rec" pos={HP_C} />
        <Card t={C.ibuBill} pos={[0.68, 0.72, 7.5]} w={0.5} h={0.64} lf={lf} at={75} rotZ={0.05} />
        <Chip text="IBU" bg="#5a6a5e" pos={[-0.52, 1.3, 7.4]} lf={lf} at={0} />
        {st.fx.cta >= 1 && <Title text="TIM MAAFKAN ATAU TIM LAPOR?" pos={[0, 2.34, 7.65]} w={0.94} />}
        {st.fx.cta >= 2 && <Title text="TULIS DI KOMENTAR" pos={[0, 2.14, 7.65]} w={0.94} />}
        {lf >= 266 && <Title text="PART 5 BESOK" pos={[0, 1.90, 7.65]} w={0.9} />}
      </>}
      {st.fx.title && (st.fx.title.length > 22
        ? <><Title text={st.fx.title.slice(0, st.fx.title.lastIndexOf(' ', 20))} pos={[0, 2.08, 7.65]} w={1.12} />
            <Title text={st.fx.title.slice(st.fx.title.lastIndexOf(' ', 20) + 1)} pos={[0, 1.92, 7.65]} w={1.12} /></>
        : <Title text={st.fx.title} pos={[0, 2.04, 7.65]} w={1.12} />)}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
