// "Komentar Pertama" — set (kamar Raka x 0 + kelas x -14 + ruang keluarga /
// kamar Mila x +14, dibangun dari primitif kit). TIDAK ada aset luar.
// KAMAR: lantai + dinding + ranjang + meja + jendela hujan (s6) + kartu
// komentar + avatar + 3 thumbnail video (s2) + kartu pengaturan akun (s7 CU) +
// kartu video tari Nayla (s10 CU).
// KELAS: lantai + dinding + papan tulis + meja kelas kosong + bangku.
// RUANG: lantai + dinding + sofa + meja ruang + lampu tidur bintang (s8) +
// tablet biru stiker bintang kuning (s4/s8).
// Avatar akun anonim: lingkaran abu-abu dengan bintang kuning kecil.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  BED_POS, DESK_KAMAR, SOFA_POS, STAR_LAMP, SETTINGS_CARD, VIDEO_CARD,
  type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/14_komentar_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- tekstur kanvas (pola mabar/roti) ----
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

// Kartu komentar jahat (s1/s6): avatar abu-abu + bintang kuning + teks.
function commentTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 300;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1c2430'; g.fillRect(0, 0, 720, 300);
  g.strokeStyle = '#5a6a7a'; g.lineWidth = 6; g.strokeRect(6, 6, 708, 288);
  // avatar: lingkaran abu-abu + bintang kuning kecil
  g.fillStyle = '#8a94a6';
  g.beginPath(); g.arc(70, 80, 44, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffd25e';
  g.beginPath();
  for (let k = 0; k < 5; k++) {
    const a = -Math.PI / 2 + k * (Math.PI * 2 / 5);
    const a2 = a + Math.PI / 5;
    g.lineTo(70 + Math.cos(a) * 22, 80 + Math.sin(a) * 22);
    g.lineTo(70 + Math.cos(a2) * 9, 80 + Math.sin(a2) * 9);
  }
  g.closePath(); g.fill();
  g.fillStyle = '#8a94a6'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '600 34px system-ui, sans-serif';
  g.fillText('akun tanpa nama', 140, 80);
  g.fillStyle = '#f8f4ea'; g.font = '700 40px system-ui, sans-serif';
  g.fillText('skip aja, beban FYP', 32, 180);
  g.fillText('bgt bgt', 32, 240);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// 3 thumbnail video Raka (s2): gitar / mi / joget.
function thumbsTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 300;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1c2430'; g.fillRect(0, 0, 720, 300);
  const panels: [number, string, string][] = [
    [16, '#6b4a2a', 'main gitar'], [252, '#c86d2a', 'masak mi'], [488, '#7a5ac8', 'joget kecil'],
  ];
  for (const [x, color, label] of panels) {
    g.fillStyle = color; g.fillRect(x, 16, 216, 200);
    g.fillStyle = '#f2b234';
    g.beginPath(); g.arc(x + 108, 100, 30, 0, Math.PI * 2); g.fill();
    g.fillRect(x + 88, 130, 40, 40);
    g.fillStyle = '#f8f4ea'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '600 28px system-ui, sans-serif';
    g.fillText(label, x + 108, 250);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Halaman pengaturan akun (s7 CU): tanggal dibuat + email lama Raka.
function settingsTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, 720, 480);
  g.fillStyle = '#2a2a2a'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '900 44px system-ui, sans-serif';
  g.fillText('Pengaturan Akun', 40, 60);
  g.font = '600 34px system-ui, sans-serif';
  g.fillStyle = '#5a5a5a';
  g.fillText('Tanggal dibuat: 12 Mar 2025', 40, 140);
  g.fillText('Email terdaftar:', 40, 210);
  g.fillStyle = '#c8432a'; g.font = '700 38px system-ui, sans-serif';
  g.fillText('raka.lama@mail.com', 40, 270);
  g.fillStyle = '#5a5a5a'; g.font = '600 34px system-ui, sans-serif';
  g.fillText('Nama akun: (tanpa nama)', 40, 350);
  g.fillText('Status: AKTIF', 40, 420);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Tablet biru keluarga + stiker bintang kuning (s4/s8).
function tabletTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2f6f9f'; g.fillRect(0, 0, 360, 480);
  g.fillStyle = '#0f141c'; g.fillRect(24, 24, 312, 400);
  g.fillStyle = '#f2b234';
  g.beginPath(); g.arc(180, 180, 40, 0, Math.PI * 2); g.fill();
  g.fillRect(160, 220, 40, 40);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '600 26px system-ui, sans-serif';
  g.fillText('video terbaru Raka', 24, 300);
  // stiker bintang kuning di pojok casing
  g.fillStyle = '#ffd25e';
  g.beginPath();
  for (let k = 0; k < 5; k++) {
    const a = -Math.PI / 2 + k * (Math.PI * 2 / 5);
    const a2 = a + Math.PI / 5;
    g.lineTo(320 + Math.cos(a) * 26, 440 + Math.sin(a) * 26);
    g.lineTo(320 + Math.cos(a2) * 11, 440 + Math.sin(a2) * 11);
  }
  g.closePath(); g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Layar tablet Mila: komentar yang sama ke video anak kecil (s8b).
function tabletKidTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2f6f9f'; g.fillRect(0, 0, 360, 480);
  g.fillStyle = '#0f141c'; g.fillRect(24, 24, 312, 400);
  g.fillStyle = '#7a5ac8'; g.fillRect(24, 60, 312, 180);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '600 26px system-ui, sans-serif';
  g.fillText('video anak kecil menangis', 24, 280);
  g.fillStyle = '#f8f4ea'; g.font = '700 28px system-ui, sans-serif';
  g.fillText('skip aja, beban FYP', 24, 330);
  g.fillText('bgt bgt', 24, 370);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Video tari Nayla yang baru diunggah + komentar baru Raka (s10 CU).
function videoTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0f141c'; g.fillRect(0, 0, 720, 480);
  // Nayla menari (sosok lilac di panggung)
  g.fillStyle = '#8a6ac8'; g.fillRect(40, 40, 640, 260);
  g.fillStyle = '#c8a8f0';
  g.beginPath(); g.arc(360, 150, 42, 0, Math.PI * 2); g.fill();
  g.fillRect(330, 190, 60, 70);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 36px system-ui, sans-serif';
  g.fillText('Nayla menari lagi', 40, 340);
  g.fillStyle = '#ffd25e'; g.font = '700 38px system-ui, sans-serif';
  g.fillText('Raka: "Kamu keren banget.', 40, 400);
  g.fillText('Lanjut, ya."', 40, 448);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Layar ponsel Bima: penuh gim (s5b).
function gameTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 560;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1a2a1a'; g.fillRect(0, 0, 360, 560);
  g.fillStyle = '#2a8a3a'; g.fillRect(24, 60, 312, 220);
  g.fillStyle = '#ffd25e';
  g.beginPath(); g.arc(180, 170, 30, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 30px system-ui, sans-serif';
  g.fillText('GIM ONLINE', 24, 320);
  g.font = '600 26px system-ui, sans-serif';
  g.fillText('riwayat komentar: kosong', 24, 370);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Layar ponsel Raka (komentar + 0 suka).
function phoneTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 560;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0f141c'; g.fillRect(0, 0, 360, 560);
  g.fillStyle = '#2f6f9f'; g.fillRect(24, 60, 312, 220);
  g.fillStyle = '#f2b234';
  g.beginPath(); g.arc(180, 170, 42, 0, Math.PI * 2); g.fill();
  g.fillRect(150, 210, 60, 60);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 30px system-ui, sans-serif';
  g.fillText('0 suka', 24, 320);
  g.font = '600 26px system-ui, sans-serif';
  g.fillText('skip aja, beban FYP', 24, 370);
  g.fillText('bgt bgt', 24, 410);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Jendela hujan (s6): biru gelap + garis hujan.
function rainTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1a2a4a'; g.fillRect(0, 0, 360, 480);
  g.strokeStyle = 'rgba(200,220,255,0.6)'; g.lineWidth = 3;
  for (let i = 0; i < 30; i++) {
    const x = (i * 37) % 360, y = (i * 53) % 480;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - 12, y + 36); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Lampu tidur berbentuk bintang (s8).
function starTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 200; c.height = 200;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 200, 200);
  g.fillStyle = '#ffd25e';
  g.beginPath();
  for (let k = 0; k < 5; k++) {
    const a = -Math.PI / 2 + k * (Math.PI * 2 / 5);
    const a2 = a + Math.PI / 5;
    g.lineTo(100 + Math.cos(a) * 90, 100 + Math.sin(a) * 90);
    g.lineTo(100 + Math.cos(a2) * 38, 100 + Math.sin(a2) * 38);
  }
  g.closePath(); g.fill();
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

// ---- meja: papan + 4 kaki (pola roti Desk) ----
const Desk: React.FC<{ pos: V3; w?: number; d?: number }> = ({ pos, w = 1.2, d = 0.6 }) => {
  const wood = useMemo(() => lookToon({ color: '#8a6a4a' }), []);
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
  const floorKamar = useMemo(() => lookToon({ color: '#2a3040' }), []);
  const wallKamar = useMemo(() => lookToon({ color: '#232a38' }), []);
  const floorKelas = useMemo(() => lookToon({ color: '#9a8a6a' }), []);
  const wallKelas = useMemo(() => lookToon({ color: '#d8d2c2' }), []);
  const floorRuang = useMemo(() => lookToon({ color: '#c8a86a' }), []);
  const wallRuang = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const wallDark = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
  const bedMat = useMemo(() => lookToon({ color: '#5a6a9a' }), []);
  const blanketMat = useMemo(() => lookToon({ color: '#f2b234' }), []);
  const pillowMat = useMemo(() => lookToon({ color: '#f8f4ea' }), []);
  const sofaMat = useMemo(() => lookToon({ color: '#7a5a3a' }), []);
  const benchMat = useMemo(() => lookToon({ color: '#6b4a2a' }), []);
  const commentTex = useMemo(() => commentTexture(), []);
  const thumbsTex = useMemo(() => thumbsTexture(), []);
  const settingsTex = useMemo(() => settingsTexture(), []);
  const tabletTex = useMemo(() => tabletTexture(), []);
  const tabletKidTex = useMemo(() => tabletKidTexture(), []);
  const videoTex = useMemo(() => videoTexture(), []);
  const rainTex = useMemo(() => rainTexture(), []);
  const starTex = useMemo(() => starTexture(), []);
  const commentMat = useMemo(() => new THREE.MeshBasicMaterial({ map: commentTex }), [commentTex]);
  const thumbsMat = useMemo(() => new THREE.MeshBasicMaterial({ map: thumbsTex }), [thumbsTex]);
  const settingsMat = useMemo(() => new THREE.MeshBasicMaterial({ map: settingsTex }), [settingsTex]);
  const tabletMat = useMemo(() => new THREE.MeshBasicMaterial({ map: tabletTex }), [tabletTex]);
  const tabletKidMat = useMemo(() => new THREE.MeshBasicMaterial({ map: tabletKidTex }), [tabletKidTex]);
  const videoMat = useMemo(() => new THREE.MeshBasicMaterial({ map: videoTex }), [videoTex]);
  const rainMat = useMemo(() => new THREE.MeshBasicMaterial({ map: rainTex }), [rainTex]);
  const starMat = useMemo(() => new THREE.MeshBasicMaterial({ map: starTex, transparent: true }), [starTex]);

  const isKamar = name === 's1' || name === 's2' || name === 's6' || name === 's7' || name === 's10';
  const isKelas = name === 's3' || name === 's5a' || name === 's5b' || name === 's9a' || name === 's9b';
  const isRuang = name === 's4a' || name === 's4b' || name === 's8a' || name === 's8b';

  return (
    <group>
      {/* ============ KAMAR RAKA (x 0) ============ */}
      {isKamar && (
        <group>
          <mesh material={floorKamar} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallKamar} position={[0, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* ranjang (BUKAN solid — tempat duduk) */}
          <mesh material={bedMat} position={[BED_POS[0], 0.25, BED_POS[2]]}>
            <boxGeometry args={[1.6, 0.5, 1.0]} />
          </mesh>
          <mesh material={pillowMat} position={[BED_POS[0] - 0.5, 0.55, BED_POS[2]]}>
            <boxGeometry args={[0.4, 0.12, 0.7]} />
          </mesh>
          <mesh material={blanketMat} position={[BED_POS[0] + 0.4, 0.52, BED_POS[2]]}>
            <boxGeometry args={[0.7, 0.06, 0.9]} />
          </mesh>
          {/* meja kamar */}
          <Desk pos={DESK_KAMAR} w={1.2} d={0.6} />
          {/* jendela hujan (s6) */}
          {name === 's6' && (
            <mesh material={rainMat} position={[-1.8, 1.8, 5.32]}>
              <planeGeometry args={[0.9, 1.2]} />
            </mesh>
          )}
          {/* kartu komentar jahat (s1/s6) */}
          {st.fx.comment && (
            <mesh material={commentMat} position={[0.3, 0.85, 8.6]}>
              <planeGeometry args={[0.9, 0.38]} />
            </mesh>
          )}
          {/* 3 thumbnail video Raka (s2) */}
          {st.fx.thumbs && (
            <mesh material={thumbsMat} position={[0.3, 1.25, 8.6]}>
              <planeGeometry args={[0.9, 0.38]} />
            </mesh>
          )}
          {/* CU kartu pengaturan akun (s7): dinding gelap di belakang agar
              DOF tidak mengaburkan kartu — pola roti s8a / pesan s10 */}
          {name === 's7' && (
            <group>
              <mesh material={wallDark} position={[0.3, 1.5, 7.5]}>
                <planeGeometry args={[4, 3.2]} />
              </mesh>
              <mesh material={settingsMat} position={SETTINGS_CARD}>
                <planeGeometry args={[0.72, 0.48]} />
              </mesh>
            </group>
          )}
          {/* CU kartu video tari Nayla (s10) */}
          {name === 's10' && (
            <group>
              <mesh material={wallDark} position={[0.3, 1.5, 7.5]}>
                <planeGeometry args={[4, 3.2]} />
              </mesh>
              <mesh material={videoMat} position={VIDEO_CARD}>
                <planeGeometry args={[0.72, 0.48]} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* ============ KELAS (x -14) ============ */}
      {isKelas && (
        <group>
          <mesh material={floorKelas} position={[-14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallKelas} position={[-14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* meja kelas kosong */}
          <Desk pos={[-15.0, 0, 8.2]} w={1.2} d={0.6} />
          {/* bangku (Nayla duduk — BUKAN solid) */}
          <mesh material={benchMat} position={[-15.2, 0.25, 7.4]}>
            <boxGeometry args={[0.6, 0.5, 0.6]} />
          </mesh>
          {/* bangku Bima */}
          <mesh material={benchMat} position={[-13.2, 0.25, 8.0]}>
            <boxGeometry args={[0.6, 0.5, 0.6]} />
          </mesh>
        </group>
      )}

      {/* ============ RUANG KELUARGA / KAMAR MILA (x +14) ============ */}
      {isRuang && (
        <group>
          <mesh material={floorRuang} position={[14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallRuang} position={[14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* sofa (BUKAN solid — tempat duduk Mila) */}
          <mesh material={sofaMat} position={[SOFA_POS[0], 0.25, SOFA_POS[2]]}>
            <boxGeometry args={[1.6, 0.5, 1.0]} />
          </mesh>
          <mesh material={pillowMat} position={[SOFA_POS[0] + 0.5, 0.55, SOFA_POS[2]]}>
            <boxGeometry args={[0.4, 0.12, 0.7]} />
          </mesh>
          {/* meja ruang */}
          <Desk pos={[14.1, 0, 8.2]} w={1.0} d={0.6} />
          {/* lampu tidur berbentuk bintang (s8a/s8b) */}
          {(name === 's8a' || name === 's8b') && (
            <mesh material={starMat} position={STAR_LAMP}>
              <planeGeometry args={[0.5, 0.5]} />
            </mesh>
          )}
          {/* tablet biru di pangkuan Mila (s4a/s4b/s8a) — stiker bintang hanya
              tampil 2 detik di s4b (fx.sticker, lf < 60) */}
          {st.fx.tablet && (
            <mesh material={tabletMat} position={[15.2, 0.55, 8.4]} rotation={[-Math.PI / 2, 0, 0.2]}>
              <planeGeometry args={[0.2, 0.27]} />
            </mesh>
          )}
          {/* layar tablet: komentar ke video anak kecil (s8b) */}
          {st.fx.tabletKid && (
            <mesh material={tabletKidMat} position={[15.2, 0.55, 8.4]} rotation={[-Math.PI / 2, 0, 0.2]}>
              <planeGeometry args={[0.2, 0.27]} />
            </mesh>
          )}
        </group>
      )}

      {/* judul layar */}
      {st.fx.title === 'SIAPA DIA?' && (
        <TitleCard text="SIAPA DIA?" pos={[0.3, 2.05, 7.9]} w={1.2} />
      )}
      {st.fx.title === '17 VIDEO DIHAPUS' && (
        <TitleCard text="17 VIDEO DIHAPUS" pos={[0.3, 2.05, 7.9]} w={1.5} />
      )}
      {st.fx.title === 'PASTI DIA.' && (
        <TitleCard text="PASTI DIA." pos={[-14, 2.0, 7.9]} w={1.2} />
      )}
      {st.fx.title === 'SALAH ORANG?' && (
        <TitleCard text="SALAH ORANG?" pos={[-14, 2.0, 7.9]} w={1.3} />
      )}
      {/* CTA s10: 4 kartu pendek (pola roti s10) */}
      {st.fx.cta && (<>
        <TitleCard text="PERNAH NULIS KOMENTAR" pos={[0.3, 1.89, 7.6]} w={1.1} />
        <TitleCard text="YANG KAMU SESALI?" pos={[0.3, 1.71, 7.6]} w={1.1} />
        <TitleCard text="CERITAKAN DI" pos={[0.3, 1.53, 7.6]} w={1.1} />
        <TitleCard text="KOMENTAR." pos={[0.3, 1.35, 7.6]} w={1.1} />
      </>)}
    </group>
  );
};

// ---- SetAfter (prop melekat pada aktor: ponsel / tablet) ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat).
  const phoneBodyMat = useMemo(() => lookToon({ color: '#111418' }), []);
  const phoneTex = useMemo(() => phoneTexture(), []);
  const gameTex = useMemo(() => gameTexture(), []);
  const phoneMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneTex }), [phoneTex]);
  const gameMat = useMemo(() => new THREE.MeshBasicMaterial({ map: gameTex }), [gameTex]);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];

  // Ponsel di tangan Raka (s1/s2/s5a/s6) atau Bima (s3/s5b — s5b layar gim).
  const phoneBeats: Record<string, string> = { s1: 'teenraka', s2: 'teenraka', s3: 'bima15', s5a: 'teenraka', s5b: 'bima15', s6: 'teenraka' };
  const who = phoneBeats[name];
  if (who) {
    const w = find(who);
    if (w) {
      const h = w.pts.handR;
      out.push(
        <group key="phone" position={[h.x, h.y, h.z]}>
          <mesh material={phoneBodyMat} position={[0, 0, 0]}>
            <boxGeometry args={[0.1, 0.18, 0.02]} />
          </mesh>
          <mesh material={name === 's5b' ? gameMat : phoneMat} position={[0, 0, 0.012]}>
            <planeGeometry args={[0.08, 0.14]} />
          </mesh>
        </group>,
      );
    }
  }
  return <>{out}</>;
};
