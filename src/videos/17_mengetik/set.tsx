// "Sedang Mengetik..." — set (sekolah x 0 + mobil x -14 + aula/halaman x +14,
// dibangun dari primitif kit). TIDAK ada aset luar.
// SEKOLAH: lantai + dinding + kasur (s1) + papan tulis (s2) + meja (s3/s4) +
// buku catatan Nadia (s4) + layar retak chat Nadia (s1/s10).
// MOBIL: lantai gelap + kursi mobil + surat PHK (s5/s8b). Hujan = grade + SFX.
// AULA/HALAMAN: lantai + dinding + bangku (s9) + cermin (s8a) + papan nama
// "Kak Senja" (s8a) + folder Draf (s6) + chat terkirim/balasan (s9).
// HP di tangan: kotak hitam kecil di tangan kanan (SetAfter, pola roti).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  PHONE_CHAT, BOARD_KELAS, TABLE_SEKOLAH, BOOK_NADIA, PHK_LETTER,
  PHONE_DRAF, MIRROR_POS, NAME_SENJA, BENCH_HALAMAN, PHONE_BALAS, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/17_mengetik_voice.mp3', bed: null };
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

// Layar retak: chat Nadia s1 + balasan s10 (dipakai dua kali, teks beda via flag).
function phoneChatTexture(reply: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '900 34px system-ui, sans-serif';
  g.fillText('Nadia', 24, 50);
  // retak di pojok kanan atas
  g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(360, 0); g.lineTo(300, 40); g.lineTo(330, 80); g.lineTo(290, 110); g.stroke();
  if (!reply) {
    g.fillStyle = '#2a4a2a'; g.fillRect(20, 120, 320, 130);
    g.fillStyle = '#f8f4ea'; g.font = '600 28px system-ui, sans-serif';
    g.fillText('Selamat malam.', 40, 160);
    g.fillText('Kamu hebat hari ini.', 40, 195);
    g.fillStyle = '#8a8a9a'; g.font = '600 24px system-ui, sans-serif';
    g.fillText('Dibaca 21.04', 40, 240);
    g.fillStyle = '#8a8a9a'; g.font = '600 28px system-ui, sans-serif';
    g.fillText('sedang mengetik...', 40, 300);
  } else {
    g.fillStyle = '#2a4a2a'; g.fillRect(20, 120, 320, 130);
    g.fillStyle = '#f8f4ea'; g.font = '600 28px system-ui, sans-serif';
    g.fillText('Selamat malam.', 40, 160);
    g.fillText('Kamu hebat hari ini.', 40, 195);
    g.fillStyle = '#8aff9a'; g.font = '600 24px system-ui, sans-serif';
    g.fillText('Terkirim. Dibaca.', 40, 240);
    g.fillStyle = '#2a3a5a'; g.fillRect(20, 300, 320, 130);
    g.fillStyle = '#f8f4ea'; g.font = '600 28px system-ui, sans-serif';
    g.fillText('Kamu juga.', 40, 340);
    g.fillText('Dari dulu.', 40, 375);
    g.fillStyle = '#6a9ae0'; g.font = '900 56px system-ui, sans-serif';
    g.fillText('⭐', 40, 440);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Papan tulis kelas s2.
function boardTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2a4a3a'; g.fillRect(0, 0, 1024, 384);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 10; g.strokeRect(6, 6, 1012, 372);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 110px system-ui, sans-serif';
  g.fillText('PUISI', 512, 120);
  g.font = '600 52px system-ui, sans-serif';
  g.fillText('Baca dengan lantang.', 512, 260);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Buku catatan Nadia s4: "Se... Selamat malam..." + brosur radio.
function bookNadiaTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f2e8c8'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 2;
  for (let y = 48; y < 384; y += 48) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  g.fillStyle = '#2a2018'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 40px system-ui, sans-serif';
  g.fillText('Se... Selamat malam...', 24, 80);
  g.fillText('Se... Selamat malam...', 24, 140);
  g.fillText('Se... Selamat malam...', 24, 200);
  g.fillStyle = '#c8432a'; g.font = '900 36px system-ui, sans-serif';
  g.fillText('LOMBA SIARAN RADIO', 24, 300);
  g.fillText('PELAJAR', 24, 340);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Surat PHK s5/s8b.
function phkTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 4; g.strokeRect(4, 4, 504, 376);
  g.fillStyle = '#2a2018'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 64px system-ui, sans-serif';
  g.fillText('SURAT PHK', 256, 100);
  g.font = '600 36px system-ui, sans-serif';
  g.fillText('Pemutusan Hubungan', 256, 200);
  g.fillText('Kerja', 256, 250);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Folder Draf HP Nadia s6: ratusan pesan tak terkirim.
function phoneDrafTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '900 34px system-ui, sans-serif';
  g.fillText('Draf', 24, 50);
  g.font = '600 26px system-ui, sans-serif'; g.fillStyle = '#8a8a9a';
  g.fillText('312 pesan belum terkirim', 24, 85);
  const rows = ['Makasih, Raka.', 'Kamu juga hebat.', 'Aku nunggu kamu', 'chat tiap malam.'];
  rows.forEach((r, i) => {
    g.fillStyle = '#2a2a3a'; g.fillRect(20, 120 + i * 90, 320, 70);
    g.fillStyle = '#f8f4ea'; g.font = '600 28px system-ui, sans-serif';
    g.fillText(r, 40, 155 + i * 90);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Papan nama "Kak Senja" s8a.
function nameSenjaTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 160;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1a2a4a'; g.fillRect(0, 0, 512, 160);
  g.strokeStyle = '#ffd25e'; g.lineWidth = 6; g.strokeRect(6, 6, 500, 148);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 64px system-ui, sans-serif';
  g.fillText('Kak Senja', 256, 84);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Chat terkirim + balasan s9.
function phoneBalasTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '900 34px system-ui, sans-serif';
  g.fillText('Nadia', 24, 50);
  g.fillStyle = '#2a4a2a'; g.fillRect(20, 120, 320, 130);
  g.fillStyle = '#f8f4ea'; g.font = '600 28px system-ui, sans-serif';
  g.fillText('Selamat malam.', 40, 160);
  g.fillText('Kamu hebat hari ini.', 40, 195);
  g.fillStyle = '#8aff9a'; g.font = '600 24px system-ui, sans-serif';
  g.fillText('Terkirim. Dibaca.', 40, 240);
  g.fillStyle = '#2a3a5a'; g.fillRect(20, 300, 320, 130);
  g.fillStyle = '#f8f4ea'; g.font = '600 28px system-ui, sans-serif';
  g.fillText('Kamu juga.', 40, 340);
  g.fillText('Dari dulu.', 40, 375);
  g.fillStyle = '#6a9ae0'; g.font = '900 56px system-ui, sans-serif';
  g.fillText('⭐', 40, 440);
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

// ---- meja: papan + 4 kaki (pola pemenang Desk) ----
const Desk: React.FC<{ pos: V3; w?: number; d?: number }> = ({ pos, w = 1.2, d = 0.6 }) => {
  const wood = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos}>
      <mesh material={wood} position={[0, 0.72, 0]}>
        <boxGeometry args={[w, 0.06, d]} />
      </mesh>
      {[[-w / 2 + 0.05, -d / 2 + 0.05], [w / 2 - 0.05, -d / 2 + 0.05], [-w / 2 + 0.05, d / 2 - 0.05], [w / 2 - 0.05, d / 2 - 0.05]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={leg} position={[dx, 0.36, dz]}>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
        </mesh>
      ))}
    </group>
  );
};

// ---- bangku halaman: papan + kaki ----
const Bench: React.FC<{ pos: V3 }> = ({ pos }) => {
  const wood = useMemo(() => lookToon({ color: '#7a5a3a' }), []);
  return (
    <group position={pos}>
      <mesh material={wood} position={[0, 0.42, 0]}>
        <boxGeometry args={[1.6, 0.08, 0.45]} />
      </mesh>
      {[[-0.7, 0], [0.7, 0]].map(([dx]) => (
        <mesh key={dx} material={wood} position={[dx, 0.21, 0]}>
          <boxGeometry args={[0.08, 0.42, 0.4]} />
        </mesh>
      ))}
    </group>
  );
};

// ---- SetBefore (ruang + set dressing per adegan) ----
export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const floorWood = useMemo(() => lookToon({ color: '#c4a070' }), []);
  const floorDark = useMemo(() => lookToon({ color: '#2e3440' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const wallBlue = useMemo(() => lookToon({ color: '#3a4a6a' }), []);
  const bedMat = useMemo(() => lookToon({ color: '#5a4a8a' }), []);
  const seatMat = useMemo(() => lookToon({ color: '#3a3a40' }), []);
  const dashMat = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
  const mirrorMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#cfe8f2' }), []);
  const ctaBackMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#181822' }), []);
  const lampMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd25e' }), []);
  const phoneChatTex = useMemo(() => phoneChatTexture(false), []);
  const phoneReplyTex = useMemo(() => phoneChatTexture(true), []);
  const boardTex = useMemo(() => boardTexture(), []);
  const bookNadiaTex = useMemo(() => bookNadiaTexture(), []);
  const phkTex = useMemo(() => phkTexture(), []);
  const phoneDrafTex = useMemo(() => phoneDrafTexture(), []);
  const nameSenjaTex = useMemo(() => nameSenjaTexture(), []);
  const phoneBalasTex = useMemo(() => phoneBalasTexture(), []);
  const phoneChatMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneChatTex }), [phoneChatTex]);
  const phoneReplyMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneReplyTex }), [phoneReplyTex]);
  const boardMat = useMemo(() => new THREE.MeshBasicMaterial({ map: boardTex }), [boardTex]);
  const bookNadiaMat = useMemo(() => new THREE.MeshBasicMaterial({ map: bookNadiaTex }), [bookNadiaTex]);
  const phkMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phkTex }), [phkTex]);
  const phoneDrafMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneDrafTex }), [phoneDrafTex]);
  const nameSenjaMat = useMemo(() => new THREE.MeshBasicMaterial({ map: nameSenjaTex }), [nameSenjaTex]);
  const phoneBalasMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneBalasTex }), [phoneBalasTex]);

  const isSchool = name === 's1' || name === 's2' || name === 's3' || name === 's4' || name === 's10';
  const isCar = name === 's5' || name === 's8b';
  const isAula = name === 's6' || name === 's7' || name === 's8a' || name === 's9';

  return (
    <group>
      {/* ============ SEKOLAH (x 0, INTERIOR) ============ */}
      {isSchool && (
        <group>
          <mesh material={floorWood} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[0, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* kasur kamar Raka (s1) */}
          {name === 's1' && (
            <mesh material={bedMat} position={[0.9, 0.25, 8.9]}>
              <boxGeometry args={[1.6, 0.5, 1.0]} />
            </mesh>
          )}
          {/* papan tulis kelas (s2) */}
          {st.fx.boardKelas && (
            <mesh material={boardMat} position={[BOARD_KELAS[0], BOARD_KELAS[1], BOARD_KELAS[2]]}>
              <planeGeometry args={[2.4, 0.9]} />
            </mesh>
          )}
          {/* meja kantin/perpus (s3/s4) */}
          {(name === 's3' || name === 's4') && <Desk pos={TABLE_SEKOLAH} w={1.2} d={0.6} />}
          {/* buku catatan Nadia (s4) */}
          {st.fx.bookNadia && (
            <mesh material={bookNadiaMat} position={[BOOK_NADIA[0], BOOK_NADIA[1], BOOK_NADIA[2]]} rotation={[-Math.PI / 2, 0, 0.1]}>
              <planeGeometry args={[0.5, 0.38]} />
            </mesh>
          )}
          {/* layar retak: chat Nadia (s1) / balasan (s10) */}
          {st.fx.phoneChat && (
            <mesh material={phoneChatMat} position={[PHONE_CHAT[0], PHONE_CHAT[1], PHONE_CHAT[2]]}>
              <planeGeometry args={[0.45, 0.8]} />
            </mesh>
          )}
          {st.fx.phoneReply && (
            <mesh material={phoneReplyMat} position={[PHONE_CHAT[0], PHONE_CHAT[1], PHONE_CHAT[2]]}>
              <planeGeometry args={[0.45, 0.8]} />
            </mesh>
          )}
        </group>
      )}

      {/* ============ MOBIL (x -14, malam hujan) ============ */}
      {isCar && (
        <group>
          <mesh material={floorDark} position={[-14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          {/* kursi pengemudi + penumpang */}
          <mesh material={seatMat} position={[-14.5, 0.35, 8.0]}>
            <boxGeometry args={[0.7, 0.7, 0.6]} />
          </mesh>
          <mesh material={seatMat} position={[-13.5, 0.35, 8.0]}>
            <boxGeometry args={[0.7, 0.7, 0.6]} />
          </mesh>
          {/* dasbor */}
          <mesh material={dashMat} position={[-14, 0.7, 6.6]}>
            <boxGeometry args={[2.0, 0.4, 0.4]} />
          </mesh>
          {/* surat PHK di kursi penumpang */}
          {st.fx.phkLetter && (
            <mesh material={phkMat} position={[PHK_LETTER[0], PHK_LETTER[1], PHK_LETTER[2]]} rotation={[-Math.PI / 2, 0, 0.2]}>
              <planeGeometry args={[0.5, 0.38]} />
            </mesh>
          )}
        </group>
      )}

      {/* ============ AULA / HALAMAN (x +14) ============ */}
      {isAula && (
        <group>
          <mesh material={floorWood} position={[14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallBlue} position={[14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* folder Draf HP Nadia (s6) */}
          {st.fx.phoneDraf && (
            <mesh material={phoneDrafMat} position={[PHONE_DRAF[0], PHONE_DRAF[1], PHONE_DRAF[2]]}>
              <planeGeometry args={[0.45, 0.8]} />
            </mesh>
          )}
          {/* cermin latihan (s8a) */}
          {st.fx.mirror && (
            <mesh material={mirrorMat} position={[MIRROR_POS[0], MIRROR_POS[1], MIRROR_POS[2]]}>
              <planeGeometry args={[0.8, 1.2]} />
            </mesh>
          )}
          {/* papan nama "Kak Senja" (s8a) */}
          {st.fx.nameSenja && (
            <mesh material={nameSenjaMat} position={[NAME_SENJA[0], NAME_SENJA[1], NAME_SENJA[2]]}>
              <planeGeometry args={[0.7, 0.22]} />
            </mesh>
          )}
          {/* bangku halaman + lampu taman (s9) */}
          {st.fx.bench && (
            <group>
              <Bench pos={BENCH_HALAMAN} />
              <mesh material={lampMat} position={[14, 2.25, 6.4]}>
                <boxGeometry args={[0.22, 0.18, 0.22]} />
              </mesh>
            </group>
          )}
          {/* chat terkirim + balasan (s9) */}
          {st.fx.phoneBalas && (
            <mesh material={phoneBalasMat} position={[PHONE_BALAS[0], PHONE_BALAS[1], PHONE_BALAS[2]]}>
              <planeGeometry args={[0.45, 0.8]} />
            </mesh>
          )}
        </group>
      )}

      {/* judul layar — backing gelap: teks putih hilang di dinding putih
          terang (cek sheet1 f60/f110: "1.095 PESAN. 0 BALASAN." nyaris tak
          terbaca tanpa backing) */}
      {st.fx.title === '1.095 PESAN. 0 BALASAN.' && (<>
        <mesh material={ctaBackMat} position={[0, 2.05, 7.18]}>
          <planeGeometry args={[1.9, 0.42]} />
        </mesh>
        <TitleCard text="1.095 PESAN. 0 BALASAN." pos={[0, 2.05, 7.2]} w={1.6} />
      </>)}
      {st.fx.title === 'DIA NGETAWAIN CHAT GUE?' && (
        <TitleCard text="DIA NGETAWAIN CHAT GUE?" pos={[0, 2.05, 7.2]} w={1.6} />
      )}
      {st.fx.title === '10 TAHUN KEMUDIAN' && (
        <TitleCard text="10 TAHUN KEMUDIAN" pos={[-14, 2.05, 7.2]} w={1.6} />
      )}
      {/* CTA s10: 3 kartu pendek (pola pesan s10) — backing gelap: tanpa itu
          teks putih hilang di lantai/dinding terang (cek sheet3 f1740/f1780:
          "PERNAH NUNGGU..." nyaris tak terbaca) */}
      {st.fx.cta && (<>
        <mesh material={ctaBackMat} position={[0, 0.47, 7.38]}>
          <planeGeometry args={[1.4, 0.62]} />
        </mesh>
        <TitleCard text="PERNAH NUNGGU BALASAN" pos={[0, 0.62, 7.4]} w={1.1} />
        <TitleCard text="CHAT DARI SESEORANG?" pos={[0, 0.47, 7.4]} w={1.1} />
        <TitleCard text="CERITAIN DI KOMENTAR." pos={[0, 0.32, 7.4]} w={1.1} />
      </>)}
    </group>
  );
};

// ---- SetAfter (prop melekat pada aktor: HP di tangan kanan) ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat).
  const phoneMat = useMemo(() => lookToon({ color: '#141416' }), []);
  const screenMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#4a90e0' }), []);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];

  // HP di tangan kanan Raka remaja (s1/s3).
  if (st.fx.phoneHand) {
    const w = find('teenraka');
    if (w) {
      const h = w.pts.handR;
      out.push(
        <group key="phoneHand" position={[h.x, h.y, h.z]}>
          <mesh material={phoneMat}>
            <boxGeometry args={[0.09, 0.16, 0.02]} />
          </mesh>
          <mesh material={screenMat} position={[0, 0, 0.012]}>
            <planeGeometry args={[0.07, 0.13]} />
          </mesh>
        </group>,
      );
    }
  }
  return <>{out}</>;
};
