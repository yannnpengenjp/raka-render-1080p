// "Kaleng Goceng Dimas" — set (sekolah x 0 + rumah x -14 + konter x +14,
// dibangun dari primitif kit). TIDAK ada aset luar.
// SEKOLAH: lantai + dinding + papan tulis + bangku kelas + counter kantin.
// RUMAH: lantai + dinding + tumpukan cucian + ranjang + meja setrika.
// KONTER: neon ungu-hijau + poster "TOP UP DIAMOND MURAH" + stiker "AGEN BANK".
// Goceng lipat segitiga: prisma segitiga hijau. Kaleng biskuit: silinder +
// label "TABUNGAN BERDUA" (s10). Surat Ibu: tekstur kanvas.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  CAN_TIN, GOCENG, LETTER_CAN, FORM_KARYA, PHONE_GAME, COUNTER_TOPUP, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/20_kaleng_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- tekstur kanvas (pola jam/pesan/roti) ----
function titleTexture(text: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 160;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 1024, 160);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.strokeStyle = '#000'; g.lineJoin = 'round';
  g.font = '900 84px "Archivo Black", Impact, sans-serif';
  if (g.measureText(text).width <= 950) {
    g.lineWidth = 14;
    g.strokeText(text, 512, 84);
    g.fillStyle = '#fff';
    g.fillText(text, 512, 84);
  } else {
    g.font = '900 64px "Archivo Black", Impact, sans-serif';
    const words = text.split(' ');
    let line1 = '', line2 = '';
    for (const w of words) {
      if (g.measureText(line1 + ' ' + w).width < 950) line1 += (line1 ? ' ' : '') + w;
      else line2 += (line2 ? ' ' : '') + w;
    }
    g.lineWidth = 12;
    g.strokeText(line1, 512, 52); g.fillStyle = '#fff'; g.fillText(line1, 512, 52);
    g.strokeText(line2, 512, 116); g.fillText(line2, 512, 116);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Surat Ibu di dasar kaleng (s8a).
function letterTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f2e8c8'; g.fillRect(0, 0, 720, 480);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 3; g.strokeRect(4, 4, 712, 472);
  g.fillStyle = '#2a2018'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = 'italic 700 36px system-ui, sans-serif';
  const lines = [
    'Dimas, tolong pinjam',
    'lima ribu dari Raka',
    'tiap hari. Kalau di',
    'tangan Raka, habis',
    'buat game. Nanti Ibu',
    'tambahin dari upah',
    'nyetrika.',
  ];
  lines.forEach((l, i) => g.fillText(l, 48, 70 + i * 52));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Formulir karyawisata (s5).
function formTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 3; g.strokeRect(4, 4, 504, 376);
  g.fillStyle = '#2a2018'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 52px system-ui, sans-serif';
  g.fillText('KARYAWISATA', 256, 110);
  g.font = '900 64px system-ui, sans-serif';
  g.fillText('Rp600.000', 256, 200);
  g.font = '700 36px system-ui, sans-serif';
  g.fillText('Batas: Jumat', 256, 290);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Layar HP game (s2/s6): notifikasi gacha + Diamond 0.
function phoneGameTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#c8432a'; g.fillRect(0, 60, 360, 90);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 30px system-ui, sans-serif';
  g.fillText('GACHA SPESIAL!', 180, 92);
  g.fillText('TOP UP SEKARANG', 180, 128);
  g.fillStyle = '#f8f4ea'; g.font = '700 34px system-ui, sans-serif';
  g.fillText('Diamond: 0', 180, 300);
  g.fillStyle = '#2f6f73'; g.fillRect(40, 360, 280, 60);
  g.fillStyle = '#fff'; g.font = '900 28px system-ui, sans-serif';
  g.fillText('TOP UP', 180, 390);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Poster konter (s3): TOP UP DIAMOND MURAH + AGEN BANK.
function posterTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2a1a4a'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = '#7af2c8'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 368);
  g.fillStyle = '#7af2c8'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 52px system-ui, sans-serif';
  g.fillText('TOP UP', 256, 100);
  g.fillText('DIAMOND', 256, 170);
  g.fillText('MURAH', 256, 240);
  g.fillStyle = '#f8f4ea'; g.font = '700 30px system-ui, sans-serif';
  g.fillText('AGEN BANK', 256, 320);
  g.fillText('BISA SETOR TABUNGAN', 256, 352);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Label kaleng "TABUNGAN BERDUA" (s10).
function canLabelTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#c8432a'; g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 56px system-ui, sans-serif';
  g.fillText('TABUNGAN', 256, 90);
  g.fillText('BERDUA', 256, 170);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---- judul layar (plane kanvas) ----
const TitleCard: React.FC<{ text: string; pos: V3; w: number; ry?: number }> = ({ text, pos, w, ry = 0 }) => {
  const tex = useMemo(() => titleTexture(text), [text]);
  return (
    <mesh position={pos} rotation={[0, ry, 0]}>
      <planeGeometry args={[w, w * 160 / 1024]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
};

// ---- goceng lipat segitiga: prisma segitiga hijau ----
const Goceng: React.FC<{ pos: V3; s?: number }> = ({ pos, s = 1 }) => {
  const billMat = useMemo(() => lookToon({ color: '#3a8a4a' }), []);
  return (
    <mesh material={billMat} position={pos} rotation={[Math.PI / 2, 0, 0.5]} scale={[s, s, s]}>
      <cylinderGeometry args={[0.09, 0.09, 0.015, 3]} />
    </mesh>
  );
};

// ---- kaleng biskuit penyok: silinder + tutup + label ----
const Can: React.FC<{ pos: V3; label?: boolean }> = ({ pos, label = false }) => {
  const tinMat = useMemo(() => lookToon({ color: '#b8b0a0' }), []);
  const lidMat = useMemo(() => lookToon({ color: '#8a8078' }), []);
  const labelTex = useMemo(() => canLabelTexture(), []);
  const labelMat = useMemo(() => new THREE.MeshBasicMaterial({ map: labelTex }), [labelTex]);
  return (
    <group position={pos}>
      <mesh material={tinMat} position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.3, 16]} />
      </mesh>
      <mesh material={lidMat} position={[0, 0.31, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.03, 16]} />
      </mesh>
      {label && (
        <mesh material={labelMat} position={[0, 0.15, 0.205]}>
          <planeGeometry args={[0.36, 0.18]} />
        </mesh>
      )}
    </group>
  );
};

// ---- SetBefore (ruang + set dressing per adegan) ----
export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const floorMat = useMemo(() => lookToon({ color: '#c4a070' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const wallDark = useMemo(() => lookToon({ color: '#3a4148' }), []);
  const boardMat = useMemo(() => lookToon({ color: '#2f6f73' }), []);
  const deskMat = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const counterMat = useMemo(() => lookToon({ color: '#7a5a3a' }), []);
  const laundryMat = useMemo(() => lookToon({ color: '#8f6aa8' }), []);
  const ironMat = useMemo(() => lookToon({ color: '#4a4a48' }), []);
  const neonMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#a86af2' }), []);
  const letterTex = useMemo(() => letterTexture(), []);
  const formTex = useMemo(() => formTexture(), []);
  const phoneTex = useMemo(() => phoneGameTexture(), []);
  const posterTex = useMemo(() => posterTexture(), []);
  const letterMat = useMemo(() => new THREE.MeshBasicMaterial({ map: letterTex }), [letterTex]);
  const formMat = useMemo(() => new THREE.MeshBasicMaterial({ map: formTex }), [formTex]);
  const phoneMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneTex }), [phoneTex]);
  const posterMat = useMemo(() => new THREE.MeshBasicMaterial({ map: posterTex }), [posterTex]);

  const isSekolah = name === 's1' || name === 's5' || name === 's7' || name === 's8a';
  const isRumah = name === 's2' || name === 's4' || name === 's6' || name === 's8b' || name === 's9';
  const isKonter = name === 's3';

  return (
    <group>
      {/* ============ SEKOLAH (x 0) ============ */}
      {isSekolah && (
        <group>
          <mesh material={floorMat} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[0, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          <mesh material={boardMat} position={[0, 1.8, 5.32]}>
            <planeGeometry args={[3.0, 1.2]} />
          </mesh>
          {/* bangku kelas */}
          <mesh material={deskMat} position={[-0.9, 0.45, 8.0]}>
            <boxGeometry args={[1.2, 0.08, 0.6]} />
          </mesh>
          <mesh material={deskMat} position={[0.3, 0.45, 8.0]}>
            <boxGeometry args={[1.2, 0.08, 0.6]} />
          </mesh>
          {/* counter kantin (s1) */}
          {name === 's1' && (
            <mesh material={counterMat} position={[1.8, 0.45, 6.4]}>
              <boxGeometry args={[1.6, 0.9, 0.6]} />
            </mesh>
          )}
          {/* formulir karyawisata (s5) */}
          {name === 's5' && (
            <mesh material={formMat} position={[FORM_KARYA[0], FORM_KARYA[1], FORM_KARYA[2]]}>
              <planeGeometry args={[0.5, 0.38]} />
            </mesh>
          )}
          {/* kaleng biskuit di meja Raka (s7) */}
          {st.fx.canTin && name === 's7' && <Can pos={[CAN_TIN[0], 0.5, CAN_TIN[2]]} />}
          {/* surat di dasar kaleng (s8a CU) */}
          {st.fx.letterCan && (
            <group>
              <mesh material={wallDark} position={[0, 1.5, 6.8]}>
                <planeGeometry args={[4, 3]} />
              </mesh>
              <mesh material={letterMat} position={LETTER_CAN}>
                <planeGeometry args={[0.72, 0.48]} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* ============ RUMAH (x -14) ============ */}
      {isRumah && (
        <group>
          <mesh material={floorMat} position={[-14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[-14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* tumpukan cucian orang (s2) */}
          {name === 's2' && (
            <mesh material={laundryMat} position={[-15.8, 0.3, 8.6]}>
              <boxGeometry args={[1.2, 0.6, 0.8]} />
            </mesh>
          )}
          {/* ranjang Raka (s6) */}
          {name === 's6' && (
            <mesh material={laundryMat} position={[-13.0, 0.25, 8.6]}>
              <boxGeometry args={[1.6, 0.5, 1.0]} />
            </mesh>
          )}
          {/* layar HP game (s6) */}
          {st.fx.phoneGame && (
            <mesh material={phoneMat} position={[PHONE_GAME[0], PHONE_GAME[1], PHONE_GAME[2]]}>
              <planeGeometry args={[0.36, 0.64]} />
            </mesh>
          )}
          {/* meja setrika + setrika (s9) */}
          {name === 's9' && (
            <group>
              <mesh material={deskMat} position={[-14.8, 0.45, 6.6]}>
                <boxGeometry args={[1.4, 0.08, 0.6]} />
              </mesh>
              <mesh material={ironMat} position={[-14.8, 0.55, 6.6]}>
                <boxGeometry args={[0.22, 0.1, 0.14]} />
              </mesh>
              {/* kaleng kosong di samping Raka (s9) — DULU di [-14.0, 0.8, 7.6] = posisi Raka sendiri, kaleng menutup wajahnya (terverifikasi: hapus kaleng -> wajah kembali) */}
              {st.fx.canTin && <Can pos={[-13.4, 0, 8.0]} />}
            </group>
          )}
        </group>
      )}

      {/* ============ KONTER (x +14) ============ */}
      {isKonter && (
        <group>
          <mesh material={floorMat} position={[14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallDark} position={[14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* neon ungu + poster */}
          <mesh material={neonMat} position={[14, 2.6, 5.4]}>
            <boxGeometry args={[2.0, 0.1, 0.08]} />
          </mesh>
          <mesh material={posterMat} position={[14, 1.45, 5.32]}>
            <planeGeometry args={[1.2, 0.9]} />
          </mesh>
          {/* counter konter */}
          <mesh material={counterMat} position={[COUNTER_TOPUP[0], 0.45, COUNTER_TOPUP[2]]}>
            <boxGeometry args={[1.6, 0.9, 0.6]} />
          </mesh>
        </group>
      )}

      {/* kaleng close-up s10 (tanpa aktor, tanpa ruang — pola pesan s10) */}
      {name === 's10' && (
        <group>
          <mesh material={wallDark} position={[-0.2, 1.5, 6.8]}>
            <planeGeometry args={[4, 3]} />
          </mesh>
          <Can pos={[-0.2, 0.5, 8.0]} label />
          <Goceng pos={[-0.6, 0.85, 7.2]} />
        </group>
      )}

      {/* judul layar — pola pemenang: kartu kecil di dekat kepala subjek */}
      {st.fx.title === '120 HARI. NGGAK PERNAH DIBALIKIN.' && (
        <TitleCard text="120 HARI. NGGAK PERNAH DIBALIKIN." pos={[-0.2, 2.05, 7.6]} w={1.7} />
      )}
      {st.fx.title === 'DIMANFAATIN SAHABAT SENDIRI?' && (
        <TitleCard text="DIMANFAATIN SAHABAT SENDIRI?" pos={[14, 2.05, 7.0]} w={1.6} />
      )}
      {st.fx.title === 'DIA NGGAK PERNAH NGAMBIL.' && (
        <TitleCard text="DIA NGGAK PERNAH NGAMBIL." pos={[-0.2, 2.05, 7.6]} w={1.6} />
      )}
      {st.fx.title === 'SEPULANG SEKOLAH' && (
        <TitleCard text="SEPULANG SEKOLAH" pos={[-14, 2.05, 7.6]} w={1.4} />
      )}
      {/* CTA s10: 4 kartu pendek (pola pesan s10) */}
      {st.fx.cta && (<>
        <TitleCard text="KAMU PERNAH SALAH" pos={[-0.2, 1.38, 7.4]} w={1.1} />
        <TitleCard text="MENILAI TEMAN YANG" pos={[-0.2, 1.19, 7.4]} w={1.1} />
        <TitleCard text="TERNYATA PALING PEDULI?" pos={[-0.2, 1.0, 7.4]} w={1.1} />
        <TitleCard text="TULIS DI KOMENTAR." pos={[-0.2, 0.81, 7.4]} w={1.05} />
      </>)}
    </group>
  );
};

// ---- SetAfter (prop melekat pada aktor: goceng, tas selempang biru) ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat).
  const bagMat = useMemo(() => lookToon({ color: '#2f6fbf' }), []);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];

  // Goceng lipat segitiga di tangan Raka (s1, saat memberi) atau Ibu (s4/s8b).
  if (st.fx.gocengHand) {
    const who = name === 's1' ? 'teenraka' : 'ibucuci';
    const w = find(who);
    if (w) {
      const h = w.pts.handR;
      out.push(<Goceng key="gocengHand" pos={[h.x, h.y, h.z]} />);
    }
  }
  // Tas selempang biru tambalan yang dipeluk Dimas erat (s5, saat dibentak).
  if (st.fx.bagHug) {
    const w = find('dimas');
    if (w) {
      const sh = w.pts.shoulders, hp = w.pts.hips;
      const c = new THREE.Vector3((sh.x + hp.x) / 2, (sh.y + hp.y) / 2 - 0.1, (sh.z + hp.z) / 2);
      out.push(
        <mesh key="bagHug" material={bagMat} position={[c.x, c.y, c.z]}>
          <boxGeometry args={[0.24, 0.3, 0.08]} />
        </mesh>,
      );
    }
  }
  return <>{out}</>;
};
