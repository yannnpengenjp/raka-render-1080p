// "Ibu dan Layar yang Tak Pernah Mati" — set (rumah x 0 + kamar Raka x -14 +
// kamar Ibu x +14, dibangun dari primitif kit). TIDAK ada aset luar.
// RUMAH: lantai kayu + dinding + pintu kamar Ibu (celah cahaya biru di bawah
// pintu) + meja makan + mesin jahit + buku "B-I-N-T-A-N-G" + dua HP tertelungkup.
// KAMAR RAKA: lantai ungu + kasur + layar gim (avatar bintang Bintang_77).
// KAMAR IBU: lantai + laci + tumpukan buku tulis + layar HP (profil Bintang_77,
// daftar aplikasi "Belajar Membaca Dewasa", riwayat chat).
// HP di tangan: kotak hitam kecil di tangan kanan (SetAfter, pola roti breadHand).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  DOOR_IBU, TABLE_DINE, PHONE_GAME, PHONE_CHAT, PHONE_BINTANG,
  PHONE_APP, BOOKS_STACK, PHONE_IBU10, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/16_layar_voice.mp3', bed: null };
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

// Layar gim HP Raka s3: avatar bintang Bintang_77 + chat + REVIVE.
function phoneGameTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1a1030'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#2a1a50'; g.fillRect(0, 0, 360, 120);
  g.fillStyle = '#ffd25e'; g.beginPath(); g.arc(60, 60, 30, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '900 34px system-ui, sans-serif';
  g.fillText('Bintang_77', 105, 50);
  g.font = '600 26px system-ui, sans-serif'; g.fillStyle = '#8aff9a';
  g.fillText('Online', 105, 85);
  g.fillStyle = '#3a2a6a'; g.fillRect(20, 300, 320, 110);
  g.fillStyle = '#f8f4ea'; g.font = '600 28px system-ui, sans-serif';
  g.fillText('kamu hebat td.', 40, 335);
  g.fillText('makan dulu ya.', 40, 375);
  g.fillStyle = '#ffd25e'; g.font = '900 40px system-ui, sans-serif';
  g.textAlign = 'center';
  g.fillText('REVIVE!', 180, 500);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Chat Dimas s4 (insert): dua bubble.
function phoneChatTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '900 34px system-ui, sans-serif';
  g.fillText('Dimas', 24, 50);
  g.fillStyle = '#2a3a2a'; g.fillRect(20, 100, 320, 120);
  g.fillStyle = '#f8f4ea'; g.font = '600 28px system-ui, sans-serif';
  g.fillText('Ibu lu chat sama', 40, 135);
  g.fillText('cowok kali.', 40, 170);
  g.fillStyle = '#2a3a2a'; g.fillRect(20, 240, 320, 120);
  g.fillStyle = '#f8f4ea';
  g.fillText('Cek aja', 40, 275);
  g.fillText('screen time-nya.', 40, 310);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Profil Bintang_77 di HP Ibu s6: avatar bintang + nama + aplikasi gim.
function phoneBintangTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#1a1030'; g.fillRect(0, 0, 360, 240);
  g.fillStyle = '#ffd25e'; g.beginPath(); g.arc(180, 110, 55, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f8f4ea'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 40px system-ui, sans-serif';
  g.fillText('Bintang_77', 180, 200);
  g.fillStyle = '#8aff9a'; g.font = '600 28px system-ui, sans-serif';
  g.fillText('Online', 180, 235);
  g.fillStyle = '#2a2a3a'; g.fillRect(20, 280, 320, 90);
  g.fillStyle = '#f8f4ea'; g.font = '600 30px system-ui, sans-serif'; g.textAlign = 'left';
  g.fillText('Arena Langit', 40, 325);
  g.fillStyle = '#8a8a9a'; g.font = '600 24px system-ui, sans-serif';
  g.fillText('2 jam 32 mnt hari ini', 40, 355);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Daftar aplikasi HP Ibu s7: Belajar Membaca Dewasa 5 jam 40 menit.
function phoneAppTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '900 32px system-ui, sans-serif';
  g.fillText('Screen Time', 24, 50);
  g.fillStyle = '#2a2a3a'; g.fillRect(20, 80, 320, 130);
  g.fillStyle = '#ffd25e'; g.font = '900 30px system-ui, sans-serif';
  g.fillText('Belajar Membaca', 40, 120);
  g.fillText('Dewasa', 40, 155);
  g.fillStyle = '#f8f4ea'; g.font = '700 30px system-ui, sans-serif';
  g.fillText('5 jam 40 mnt', 40, 195);
  g.fillStyle = '#2a2a3a'; g.fillRect(20, 230, 320, 110);
  g.fillStyle = '#c8c8d8'; g.font = '600 28px system-ui, sans-serif';
  g.fillText('Arena Langit', 40, 270);
  g.fillText('2 jam 32 mnt', 40, 305);
  g.fillStyle = '#ffd25e'; g.font = '900 36px system-ui, sans-serif';
  g.fillText('TOTAL: 9 JAM 12 MNT', 24, 420);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Buku tulis B-I-N-T-A-N-G s4: huruf besar berulang.
function bookBintangTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f2e8c8'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 2;
  for (let y = 48; y < 384; y += 48) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  g.fillStyle = '#2a4a8a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 72px system-ui, sans-serif';
  g.fillText('B-I-N-T-A-N-G', 256, 100);
  g.font = '900 64px system-ui, sans-serif';
  g.fillText('B-I-N-T-A-N-G', 256, 200);
  g.fillText('B-I-N-T-A-N-G', 256, 300);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Tumpukan buku tulis s8a: huruf makin rapi + K-A-M-U H-E-B-A-T.
function booksTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#6b4a2a'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = '#f2e8c8'; g.fillRect(16, 16, 480, 352);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 2;
  for (let y = 60; y < 368; y += 44) { g.beginPath(); g.moveTo(16, y); g.lineTo(496, y); g.stroke(); }
  g.fillStyle = '#2a4a8a'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 34px system-ui, sans-serif';
  g.fillText('B I N T A N G', 40, 60);
  g.fillText('K A M U', 40, 150);
  g.font = '900 44px system-ui, sans-serif';
  g.fillText('K-A-M-U H-E-B-A-T', 40, 250);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Riwayat chat Bintang s8b: chat pertama (emoji bintang) + terbaru.
function chatFlashTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 28px system-ui, sans-serif';
  g.fillText('Setahun lalu', 24, 50);
  g.fillStyle = '#2a2a3a'; g.fillRect(20, 80, 200, 80);
  g.font = '900 56px system-ui, sans-serif'; g.fillStyle = '#ffd25e';
  g.fillText('⭐', 60, 122);
  g.fillStyle = '#f8f4ea'; g.font = '700 28px system-ui, sans-serif';
  g.fillText('Hari ini', 24, 250);
  g.fillStyle = '#3a2a6a'; g.fillRect(20, 280, 320, 110);
  g.fillStyle = '#f8f4ea'; g.font = '600 28px system-ui, sans-serif';
  g.fillText('kamu hebat td.', 40, 315);
  g.fillText('makan dulu ya.', 40, 355);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Chat Ibu ke Raka dewasa s10: kalimat panjang + emoji bintang.
function phoneIbuTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '900 34px system-ui, sans-serif';
  g.fillText('Ibu', 24, 50);
  g.fillStyle = '#2a3a4a'; g.fillRect(20, 100, 320, 220);
  g.fillStyle = '#f8f4ea'; g.font = '600 28px system-ui, sans-serif';
  g.fillText('Nak, Ibu sudah bisa', 40, 140);
  g.fillText('baca sekarang.', 40, 175);
  g.fillText('Terima kasih sudah', 40, 210);
  g.fillText('sabar sama Ibu.', 40, 245);
  g.fillStyle = '#ffd25e'; g.font = '900 60px system-ui, sans-serif';
  g.fillText('⭐', 40, 300);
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

// ---- SetBefore (ruang + set dressing per adegan) ----
export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const floorWood = useMemo(() => lookToon({ color: '#c4a070' }), []);
  const floorPurple = useMemo(() => lookToon({ color: '#4a3a6a' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const wallPurple = useMemo(() => lookToon({ color: '#3a2a5a' }), []);
  const wallBlue = useMemo(() => lookToon({ color: '#2a3a5a' }), []);
  const doorMat = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const glowBlue = useMemo(() => new THREE.MeshBasicMaterial({ color: '#4a90e0', transparent: true, opacity: 0.55 }), []);
  const glowPurple = useMemo(() => new THREE.MeshBasicMaterial({ color: '#8a5ae0', transparent: true, opacity: 0.25 }), []);
  const bedMat = useMemo(() => lookToon({ color: '#5a4a8a' }), []);
  const machineMat = useMemo(() => lookToon({ color: '#3a3a40' }), []);
  const plateMat = useMemo(() => lookToon({ color: '#f8f4ea' }), []);
  const phoneDownMat = useMemo(() => lookToon({ color: '#141416' }), []);
  const drawerMat = useMemo(() => lookToon({ color: '#7a5a3a' }), []);
  const bookMat = useMemo(() => lookToon({ color: '#6b4a2a' }), []);
  const ctaBackMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#181822' }), []);
  const phoneGameTex = useMemo(() => phoneGameTexture(), []);
  const phoneChatTex = useMemo(() => phoneChatTexture(), []);
  const phoneBintangTex = useMemo(() => phoneBintangTexture(), []);
  const phoneAppTex = useMemo(() => phoneAppTexture(), []);
  const bookBintangTex = useMemo(() => bookBintangTexture(), []);
  const booksTex = useMemo(() => booksTexture(), []);
  const chatFlashTex = useMemo(() => chatFlashTexture(), []);
  const phoneIbuTex = useMemo(() => phoneIbuTexture(), []);
  const phoneGameMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneGameTex }), [phoneGameTex]);
  const phoneChatMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneChatTex }), [phoneChatTex]);
  const phoneBintangMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneBintangTex }), [phoneBintangTex]);
  const phoneAppMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneAppTex }), [phoneAppTex]);
  const bookBintangMat = useMemo(() => new THREE.MeshBasicMaterial({ map: bookBintangTex }), [bookBintangTex]);
  const booksMat = useMemo(() => new THREE.MeshBasicMaterial({ map: booksTex }), [booksTex]);
  const chatFlashMat = useMemo(() => new THREE.MeshBasicMaterial({ map: chatFlashTex }), [chatFlashTex]);
  const phoneIbuMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneIbuTex }), [phoneIbuTex]);

  const isHome = name === 's1' || name === 's2' || name === 's4' || name === 's5' || name === 's9' || name === 's10';
  const isKamarRaka = name === 's3';
  const isKamarIbu = name === 's6' || name === 's7' || name === 's8a' || name === 's8b';

  return (
    <group>
      {/* ============ RUMAH (x 0, INTERIOR) ============ */}
      {isHome && (
        <group>
          <mesh material={floorWood} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[0, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* pintu kamar Ibu + celah cahaya biru di bawah pintu (s1) */}
          {st.fx.doorGlow && (
            <group>
              <mesh material={doorMat} position={[DOOR_IBU[0], DOOR_IBU[1], DOOR_IBU[2]]}>
                <boxGeometry args={[1.0, 2.2, 0.08]} />
              </mesh>
              <mesh material={glowBlue} position={[0, 0.01, 5.9]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.9, 0.5]} />
              </mesh>
            </group>
          )}
          {/* meja makan */}
          <Desk pos={TABLE_DINE} w={1.2} d={0.6} />
          {/* mesin jahit + buku B-I-N-T-A-N-G (s4) */}
          {st.fx.sewing && (
            <group>
              <mesh material={machineMat} position={[-1.2, 0.9, 8.0]}>
                <boxGeometry args={[0.5, 0.3, 0.3]} />
              </mesh>
              <mesh material={bookBintangMat} position={[-0.2, 0.78, 8.1]} rotation={[-Math.PI / 2, 0, 0.1]}>
                <planeGeometry args={[0.5, 0.38]} />
              </mesh>
            </group>
          )}
          {/* chat Dimas (insert layar HP, s4) */}
          {name === 's4' && (
            <mesh material={phoneChatMat} position={[PHONE_CHAT[0], PHONE_CHAT[1], PHONE_CHAT[2]]}>
              <planeGeometry args={[0.45, 0.8]} />
            </mesh>
          )}
          {/* dua HP tertelungkup + buku terbuka (s9) */}
          {st.fx.phoneDown && (
            <group>
              <mesh material={phoneDownMat} position={[-0.3, 0.77, 7.9]} rotation={[0, 0.2, 0]}>
                <boxGeometry args={[0.16, 0.02, 0.3]} />
              </mesh>
              <mesh material={phoneDownMat} position={[0.3, 0.77, 8.1]} rotation={[0, -0.3, 0]}>
                <boxGeometry args={[0.16, 0.02, 0.3]} />
              </mesh>
            </group>
          )}
          {st.fx.bookOpen && (
            <mesh material={booksMat} position={[0, 0.78, 8.0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.5, 0.38]} />
            </mesh>
          )}
          {/* HP Raka dewasa: chat Ibu (s10) */}
          {st.fx.phoneIbu && (
            <mesh material={phoneIbuMat} position={[PHONE_IBU10[0], PHONE_IBU10[1], PHONE_IBU10[2]]}>
              <planeGeometry args={[0.45, 0.8]} />
            </mesh>
          )}
        </group>
      )}

      {/* ============ KAMAR RAKA (x -14, RGB ungu) ============ */}
      {isKamarRaka && (
        <group>
          <mesh material={floorPurple} position={[-14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallPurple} position={[-14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* cahaya ungu RGB */}
          <mesh material={glowPurple} position={[-14, 1.5, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          {/* kasur */}
          <mesh material={bedMat} position={[-14.5, 0.25, 8.8]}>
            <boxGeometry args={[1.6, 0.5, 1.0]} />
          </mesh>
          {/* layar gim HP Raka */}
          <mesh material={phoneGameMat} position={[PHONE_GAME[0], PHONE_GAME[1], PHONE_GAME[2]]}>
            <planeGeometry args={[0.45, 0.8]} />
          </mesh>
        </group>
      )}

      {/* ============ KAMAR IBU (x +14) ============ */}
      {isKamarIbu && (
        <group>
          <mesh material={floorWood} position={[14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallBlue} position={[14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* layar HP Ibu: profil Bintang_77 (s6) */}
          {st.fx.phoneBintang && (
            <mesh material={phoneBintangMat} position={[PHONE_BINTANG[0], PHONE_BINTANG[1], PHONE_BINTANG[2]]}>
              <planeGeometry args={[0.45, 0.8]} />
            </mesh>
          )}
          {/* layar HP Ibu: daftar aplikasi (s7) */}
          {st.fx.phoneApp && (
            <mesh material={phoneAppMat} position={[PHONE_APP[0], PHONE_APP[1], PHONE_APP[2]]}>
              <planeGeometry args={[0.45, 0.8]} />
            </mesh>
          )}
          {/* laci + tumpukan buku tulis (s8a) */}
          {st.fx.booksStack && (
            <group>
              <mesh material={drawerMat} position={[13.2, 0.3, 7.0]}>
                <boxGeometry args={[1.0, 0.6, 0.5]} />
              </mesh>
              <mesh material={booksMat} position={[BOOKS_STACK[0], BOOKS_STACK[1], BOOKS_STACK[2]]}>
                <planeGeometry args={[0.6, 0.45]} />
              </mesh>
              <mesh material={bookMat} position={[13.2, 0.68, 7.6]} rotation={[0, 0.2, 0]}>
                <boxGeometry args={[0.4, 0.08, 0.3]} />
              </mesh>
              <mesh material={bookMat} position={[13.2, 0.76, 7.6]} rotation={[0, -0.1, 0]}>
                <boxGeometry args={[0.36, 0.07, 0.28]} />
              </mesh>
            </group>
          )}
          {/* riwayat chat Bintang (s8b flashback) */}
          {st.fx.chatFlash && (
            <mesh material={chatFlashMat} position={[14, 1.2, 7.4]}>
              <planeGeometry args={[0.45, 0.8]} />
            </mesh>
          )}
        </group>
      )}

      {/* judul layar */}
      {st.fx.title === 'IBU CHAT SAMA SIAPA TIAP MALAM?' && (
        <TitleCard text="IBU CHAT SAMA SIAPA TIAP MALAM?" pos={[0, 2.05, 7.2]} w={1.7} />
      )}
      {st.fx.title === 'TEMAN ONLINE LEBIH PEDULI?' && (
        <TitleCard text="TEMAN ONLINE LEBIH PEDULI?" pos={[-14, 2.05, 7.2]} w={1.6} />
      )}
      {st.fx.title === '9 JAM 12 MENIT' && (
        <TitleCard text="9 JAM 12 MENIT" pos={[0, 2.05, 7.4]} w={1.4} />
      )}
      {/* CTA s10: 4 kartu pendek (pola pesan s10) — x -0.6 (kiri): sebelumnya di
          x 0.9 menumpuk tepat di atas plane HP + terpotong kepala Raka (cek
          contact sheet 10 Des: teks "KAPAN TERAKH..." terpotong, HP tak terlihat).
          Backing gelap di belakang kartu: tanpa itu teks putih hilang di dinding
          putih terang (cek f1740/f1780 ronde 1: teks nyaris tak terbaca). */}
      {st.fx.cta && (<>
        <mesh material={ctaBackMat} position={[-0.6, 1.12, 7.38]}>
          <planeGeometry args={[1.3, 0.75]} />
        </mesh>
        <TitleCard text="KAPAN TERAKHIR KAMU" pos={[-0.6, 1.35, 7.4]} w={1.0} />
        <TitleCard text="NGOBROL SAMA IBUMU" pos={[-0.6, 1.2, 7.4]} w={1.0} />
        <TitleCard text="TANPA HP?" pos={[-0.6, 1.05, 7.4]} w={1.0} />
        <TitleCard text="TULIS DI KOMENTAR." pos={[-0.6, 0.9, 7.4]} w={0.95} />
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

  // HP di tangan kanan Raka (remaja s1/s2/s3/s5, dewasa s10) — layar biru menyala.
  if (st.fx.phoneHand) {
    const w = find('teenraka') ?? find('raka');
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
  // Avatar bintang kuning melayang di atas layar gim (s3, "revive").
  if (st.fx.starAvatar) {
    out.push(
      <mesh key="starAvatar" position={[-14, 1.9, 7.6]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshBasicMaterial color="#ffd25e" />
      </mesh>,
    );
  }
  return <>{out}</>;
};
