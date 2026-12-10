// "Pesan dari Nomor Asing" — set (kos offset x 0 + kantor x -14 + kampung x +14 +
// lorong/teras kos x -28 + halaman kos x 0, dibangun dari primitif kit).
// TIDAK ada aset luar.
// KOS: lantai kayu + dinding papan + kasur + meja + jendela bertirai + jam dinding
// 21:00 + tumpukan piring + tikar lantai. KANTOR: lantai keramik + meja + pantry
// counter + cangkir kopi. KAMPUNG: teras + bangku + sawah hijau. LORONG: pintu +
// nasi bungkus di gagang. TERAS: tangga 3 anak tangga + lampu teras kuning.
// HALAMAN: tanah basah gelap (hujan malam).
// HP: layar "Sudah makan?" (s1, di tangan Raka, diperbesar), kontak "Ayah –
// DIBLOKIR" (s2b CU), "Jangan lupa minum juga." (s5), buka blokir + ketik pesan
// (s10 CU). Papan nama "RAHM..." di dada penjaga (s3b/s8d).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  PHONE_BLOCKED, PHONE_UNBLOCK, BED_KOS, DESK_KOS, WINDOW_KOS, CLOCK_KOS,
  DISHES_KOS, MAT_KOS, DESK_OFFICE, COUNTER_PANTRY, BENCH_KAMPUNG,
  DOOR_CORRIDOR, NASI_DOOR, STAIRS_TERRACE, LAMP_TERRACE, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/10_pesan_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- tekstur kanvas (pola jam/pemenang) ----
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

// Layar HP: gelap + cahaya biru + teks pesan + jam. Dipakai s1/s5/s10.
function phoneScreenTexture(lines: string[], time: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0b1526'; g.fillRect(0, 0, 360, 640);
  // glow biru di atas
  const grad = g.createLinearGradient(0, 0, 0, 200);
  grad.addColorStop(0, 'rgba(90,160,255,0.5)'); grad.addColorStop(1, 'rgba(90,160,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 360, 200);
  g.fillStyle = '#e8f0ff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 34px system-ui, sans-serif';
  g.fillText(time, 180, 60);
  g.textAlign = 'left';
  g.font = '600 30px system-ui, sans-serif';
  let y = 180;
  for (const line of lines) {
    // gelembung chat
    const w = Math.min(300, g.measureText(line).width + 28);
    g.fillStyle = '#1e3a5f';
    g.beginPath(); g.roundRect(24, y - 26, w, 52, 14); g.fill();
    g.fillStyle = '#fff';
    g.fillText(line, 38, y);
    y += 76;
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Daftar kontak HP (s2b CU): "Ayah – DIBLOKIR" merah.
function phoneBlockedTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0b1526'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#e8f0ff'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 36px system-ui, sans-serif';
  g.fillText('Kontak', 24, 60);
  const rows: [string, string, string][] = [
    ['Bu Kos', '0812-xxxx-xxxx', '#9fb2cc'],
    ['Nadia', '0813-xxxx-xxxx', '#9fb2cc'],
    ['Ayah', 'DIBLOKIR', '#ff5a4e'],
    ['Pak Udin', '0857-xxxx-xxxx', '#9fb2cc'],
  ];
  let y = 140;
  for (const [name, sub, col] of rows) {
    g.fillStyle = name === 'Ayah' ? '#3a1520' : '#16283f';
    g.beginPath(); g.roundRect(16, y - 34, 328, 68, 12); g.fill();
    g.fillStyle = name === 'Ayah' ? '#ff8a80' : '#fff';
    g.font = '700 32px system-ui, sans-serif';
    g.fillText(name, 32, y - 6);
    g.fillStyle = col; g.font = '600 26px system-ui, sans-serif';
    g.fillText(sub, 32, y + 22);
    y += 84;
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// HP s10 CU: kontak "Ayah" (blokir dibuka) + pesan yang sedang diketik.
function phoneUnblockTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0b1526'; g.fillRect(0, 0, 360, 640);
  const grad = g.createLinearGradient(0, 0, 0, 200);
  grad.addColorStop(0, 'rgba(255,210,90,0.35)'); grad.addColorStop(1, 'rgba(255,210,90,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 360, 200);
  g.fillStyle = '#e8f0ff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 36px system-ui, sans-serif';
  g.fillText('Ayah', 180, 60);
  g.font = '600 26px system-ui, sans-serif';
  g.fillStyle = '#7ee787';
  g.fillText('Blokir dibuka', 180, 100);
  // gelembung pesan yang diketik
  g.textAlign = 'left';
  g.font = '600 30px system-ui, sans-serif';
  const msg = 'Sudah makan, Yah?';
  const w = g.measureText(msg).width + 28;
  g.fillStyle = '#1e5f3a';
  g.beginPath(); g.roundRect(360 - 24 - w, 200, w, 52, 14); g.fill();
  g.fillStyle = '#fff';
  g.fillText(msg, 360 - 24 - w + 14, 226);
  const msg2 = 'Besok aku traktir.';
  const w2 = g.measureText(msg2).width + 28;
  g.fillStyle = '#1e5f3a';
  g.beginPath(); g.roundRect(360 - 24 - w2, 270, w2, 52, 14); g.fill();
  g.fillStyle = '#fff';
  g.fillText(msg2, 360 - 24 - w2 + 14, 296);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Jam dinding: muka putih, jarum di 21:00 (jarum pendek ke 9, panjang ke 12).
function clockTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#1c1c1e'; g.lineWidth = 8;
  g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.strokeStyle = '#1c1c1e'; g.lineWidth = i % 3 === 0 ? 6 : 3;
    g.beginPath();
    g.moveTo(128 + Math.sin(a) * 102, 128 - Math.cos(a) * 102);
    g.lineTo(128 + Math.sin(a) * 112, 128 - Math.cos(a) * 112);
    g.stroke();
  }
  // jarum pendek -> 9 (kiri), jarum panjang -> 12 (atas)
  g.strokeStyle = '#1c1c1e'; g.lineWidth = 10; g.lineCap = 'round';
  g.beginPath(); g.moveTo(128, 128); g.lineTo(128 - 55, 128); g.stroke();
  g.lineWidth = 7;
  g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 128 - 80); g.stroke();
  g.fillStyle = '#c8432a'; g.beginPath(); g.arc(128, 128, 8, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Papan nama kecil: "RAHM..." (tertutup jas hujan sebagian).
function nameTagTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 96;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 256, 96);
  g.strokeStyle = '#1c1c1e'; g.lineWidth = 4; g.strokeRect(2, 2, 252, 92);
  g.fillStyle = '#1c1c1e'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 44px system-ui, sans-serif';
  g.fillText('RAHM...', 128, 50);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Sawah: petak hijau dengan baris tanaman.
function sawahTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#5a8a3c'; g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#6fa04a';
  for (let y = 0; y < 8; y++) for (let x = 0; x < 16; x++) {
    g.fillRect(x * 32 + 4, y * 32 + 4, 24, 24);
  }
  g.strokeStyle = '#3f6b2a'; g.lineWidth = 3;
  for (let y = 0; y <= 8; y++) {
    g.beginPath(); g.moveTo(0, y * 32); g.lineTo(512, y * 32); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Tirai: garis vertikal cokelat-krem.
function curtainTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#8a6b46'; g.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 16) {
    g.fillStyle = 'rgba(0,0,0,0.25)';
    g.fillRect(x, 0, 6, 128);
  }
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

// ---- nasi bungkus: kotak kertas cokelat + dua karet gelang merah menyilang ----
const NasiBungkus: React.FC<{ pos: V3; s?: number }> = ({ pos, s = 1 }) => {
  const paperMat = useMemo(() => lookToon({ color: '#d8c8a0' }), []);
  const bandMat = useMemo(() => lookToon({ color: '#c8432a' }), []);
  return (
    <group position={pos} scale={[s, s, s]}>
      <mesh material={paperMat} position={[0, 0, 0]}>
        <boxGeometry args={[0.22, 0.14, 0.16]} />
      </mesh>
      <mesh material={bandMat} position={[0, 0.075, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.23, 0.012, 0.02]} />
      </mesh>
      <mesh material={bandMat} position={[0, 0.075, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[0.17, 0.012, 0.02]} />
      </mesh>
    </group>
  );
};

// ---- kasur: rangka + kasur + bantal ----
const Bed: React.FC<{ pos: V3 }> = ({ pos }) => {
  const frameMat = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const matMat = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const pilMat = useMemo(() => lookToon({ color: '#f8f4ea' }), []);
  return (
    <group position={pos}>
      <mesh material={frameMat} position={[0, 0.18, 0]}>
        <boxGeometry args={[1.1, 0.36, 1.9]} />
      </mesh>
      <mesh material={matMat} position={[0, 0.4, 0]}>
        <boxGeometry args={[1.0, 0.12, 1.8]} />
      </mesh>
      <mesh material={pilMat} position={[0, 0.48, -0.6]}>
        <boxGeometry args={[0.7, 0.1, 0.4]} />
      </mesh>
    </group>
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

// ---- bangku kayu (pola pemenang Bench) ----
const Bench: React.FC<{ pos: V3 }> = ({ pos }) => {
  const wood = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos}>
      <mesh material={wood} position={[0, 0.42, 0]}>
        <boxGeometry args={[1.6, 0.06, 0.4]} />
      </mesh>
      <mesh material={wood} position={[0, 0.75, -0.18]}>
        <boxGeometry args={[1.6, 0.5, 0.05]} />
      </mesh>
      {[[-0.7, -0.15], [0.7, -0.15], [-0.7, 0.15], [0.7, 0.15]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={leg} position={[dx, 0.21, dz]}>
          <boxGeometry args={[0.06, 0.42, 0.06]} />
        </mesh>
      ))}
    </group>
  );
};

// ---- tangga teras: 3 anak tangga (turun dari pintu z 7.75 ke halaman z 9.25) ----
const Steps: React.FC<{ pos: V3 }> = ({ pos }) => {
  const stepMat = useMemo(() => lookToon({ color: '#8e8a7d' }), []);
  const stepMat2 = useMemo(() => lookToon({ color: '#7a766a' }), []);
  return (
    <group position={pos}>
      <mesh material={stepMat} position={[0, 0.45, -0.5]}>
        <boxGeometry args={[2, 0.9, 0.5]} />
      </mesh>
      <mesh material={stepMat2} position={[0, 0.275, 0]}>
        <boxGeometry args={[2, 0.55, 0.5]} />
      </mesh>
      <mesh material={stepMat} position={[0, 0.1, 0.5]}>
        <boxGeometry args={[2, 0.2, 0.5]} />
      </mesh>
    </group>
  );
};

// ---- lampu teras kuning: tiang + kotak lampu hangat ----
const Lamp: React.FC<{ pos: V3 }> = ({ pos }) => {
  const postMat = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
  const lampMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd25e' }), []);
  return (
    <group position={pos}>
      <mesh material={postMat} position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 2.2, 8]} />
      </mesh>
      <mesh material={lampMat} position={[0, 2.25, 0]}>
        <boxGeometry args={[0.22, 0.18, 0.22]} />
      </mesh>
    </group>
  );
};

// ---- SetBefore (ruang + set dressing per adegan) ----
export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const floorMat = useMemo(() => lookToon({ color: '#c4a070' }), []);
  const tileMat = useMemo(() => lookToon({ color: '#d9d4c8' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const wallDark = useMemo(() => lookToon({ color: '#d9c9a4' }), []);
  const wallWhite = useMemo(() => lookToon({ color: '#e8eaec' }), []);
  const wallWarm = useMemo(() => lookToon({ color: '#e8b49c' }), []);
  const grassMat = useMemo(() => lookToon({ color: '#a8b878' }), []);
  const wetMat = useMemo(() => lookToon({ color: '#2a323e' }), []);
  const doorMat = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const handleMat = useMemo(() => lookToon({ color: '#d8a838' }), []);
  const dishMat = useMemo(() => lookToon({ color: '#e8eaec' }), []);
  const matMat = useMemo(() => lookToon({ color: '#b8a888' }), []);
  const winMat = useMemo(() => lookToon({ color: '#1e3a5f' }), []);
  const cupMat = useMemo(() => lookToon({ color: '#f8f4ea' }), []);
  const phoneBlockedTex = useMemo(() => phoneBlockedTexture(), []);
  const phoneUnblockTex = useMemo(() => phoneUnblockTexture(), []);
  const clockTex = useMemo(() => clockTexture(), []);
  const sawahTex = useMemo(() => sawahTexture(), []);
  const curtainTex = useMemo(() => curtainTexture(), []);
  const clockMat = useMemo(() => new THREE.MeshBasicMaterial({ map: clockTex }), [clockTex]);
  const sawahMat = useMemo(() => new THREE.MeshBasicMaterial({ map: sawahTex }), [sawahTex]);
  const curtainMat = useMemo(() => new THREE.MeshBasicMaterial({ map: curtainTex }), [curtainTex]);
  const phoneBlockedMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneBlockedTex }), [phoneBlockedTex]);
  const phoneUnblockMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneUnblockTex }), [phoneUnblockTex]);

  const isKos = name === 's1' || name === 's2a' || name === 's2b' || name === 's2c' ||
    name === 's6' || name === 's7b' || name === 's8a' || name === 's8c';
  const isOffice = name === 's4' || name === 's5';
  const isKampung = name === 's7a' || name === 's8b';
  const isCorridor = name === 's3a';
  const isYard = name === 's3b' || name === 's8d';
  const isTerrace = name === 's9a' || name === 's9b';

  // tirai s8c membuka seiring lf (geser ke kiri 0.3 m)
  const curtainShift = name === 's8c' ? Math.min(1, lf / 30) * 0.3 : 0;

  return (
    <group>
      {/* ============ KOS (x 0) ============ */}
      {isKos && (
        <group>
          <mesh material={floorMat} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[0, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          <mesh material={wallDark} position={[-3.5, 1.9, 8]}>
            <boxGeometry args={[0.12, 3.8, 5.5]} />
          </mesh>
          <Bed pos={BED_KOS} />
          <Desk pos={DESK_KOS} w={1.2} d={0.6} />
          {/* jendela + tirai di dinding belakang */}
          <mesh material={winMat} position={[WINDOW_KOS[0], WINDOW_KOS[1], WINDOW_KOS[2] - 0.02]}>
            <boxGeometry args={[0.9, 1.3, 0.04]} />
          </mesh>
          <mesh material={curtainMat} position={[WINDOW_KOS[0] - curtainShift, WINDOW_KOS[1], WINDOW_KOS[2] + 0.02]}>
            <planeGeometry args={[0.95, 1.35]} />
          </mesh>
          {/* jam dinding 21:00 */}
          <mesh material={clockMat} position={[CLOCK_KOS[0], CLOCK_KOS[1], CLOCK_KOS[2]]}>
            <circleGeometry args={[0.22, 24]} />
          </mesh>
          {/* tumpukan piring belum dicuci */}
          <mesh material={dishMat} position={[DISHES_KOS[0], 0.03, DISHES_KOS[2]]}>
            <cylinderGeometry args={[0.14, 0.14, 0.06, 16]} />
          </mesh>
          <mesh material={dishMat} position={[DISHES_KOS[0], 0.09, DISHES_KOS[2]]}>
            <cylinderGeometry args={[0.13, 0.13, 0.06, 16]} />
          </mesh>
          <mesh material={dishMat} position={[DISHES_KOS[0], 0.15, DISHES_KOS[2]]}>
            <cylinderGeometry args={[0.12, 0.12, 0.06, 16]} />
          </mesh>
          {/* tikar lantai (s7b Raka terduduk) */}
          <mesh material={matMat} position={[MAT_KOS[0], 0.01, MAT_KOS[2]]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.4, 1.0]} />
          </mesh>
          {/* CU HP s2b: kontak "Ayah – DIBLOKIR" (pola pemenang s2b) */}
          {st.fx.phoneBlocked && (
            <mesh material={phoneBlockedMat} position={PHONE_BLOCKED}>
              <planeGeometry args={[0.5, 0.89]} />
            </mesh>
          )}
        </group>
      )}

      {/* ============ KANTOR (x -14) ============ */}
      {isOffice && (
        <group>
          <mesh material={tileMat} position={[-14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallWhite} position={[-14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          <Desk pos={DESK_OFFICE} w={1.4} d={0.7} />
          {/* pantry counter */}
          <mesh material={tileMat} position={[COUNTER_PANTRY[0], 0.45, COUNTER_PANTRY[2]]}>
            <boxGeometry args={[1.0, 0.9, 0.6]} />
          </mesh>
          {/* cangkir kopi di meja Raka */}
          {st.fx.coffee && (
            <mesh material={cupMat} position={[-13.6, 0.8, 8.1]}>
              <cylinderGeometry args={[0.05, 0.04, 0.09, 12]} />
            </mesh>
          )}
        </group>
      )}

      {/* ============ KAMPUNG (x +14) ============ */}
      {isKampung && (
        <group>
          <mesh material={tileMat} position={[14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallDark} position={[14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          <Bench pos={BENCH_KAMPUNG} />
          {/* sawah hijau di depan teras */}
          <mesh material={sawahMat} position={[14, 0.005, 12.3]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[8, 4.5]} />
          </mesh>
        </group>
      )}

      {/* ============ LORONG KOS (x -28, lantai 2) ============ */}
      {isCorridor && (
        <group>
          <mesh material={tileMat} position={[-28, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[-28, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* pintu kamar kos (z 5.36 = di depan muka dinding 5.31) */}
          <mesh material={doorMat} position={[DOOR_CORRIDOR[0], 1.1, 5.36]}>
            <boxGeometry args={[1.0, 2.2, 0.08]} />
          </mesh>
          <mesh material={handleMat} position={[-27.7, 1.0, 5.42]}>
            <sphereGeometry args={[0.04, 10, 10]} />
          </mesh>
          {/* nasi bungkus tergantung di gagang pintu */}
          {st.fx.nasiDoor && <NasiBungkus pos={NASI_DOOR} />}
        </group>
      )}

      {/* ============ HALAMAN KOS (x 0, z 9..14, hujan malam) ============ */}
      {isYard && (
        <group>
          <mesh material={wetMat} position={[0, -0.01, 12.3]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[8, 4.5]} />
          </mesh>
          <mesh material={grassMat} position={[0, -0.02, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[8, 5.5]} />
          </mesh>
        </group>
      )}

      {/* ============ TERAS KOS (x -28, bawah) ============ */}
      {isTerrace && (
        <group>
          <mesh material={tileMat} position={[-28, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={grassMat} position={[-28, -0.02, 11.5]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[8, 4]} />
          </mesh>
          <Steps pos={STAIRS_TERRACE} />
          <Lamp pos={LAMP_TERRACE} />
          {/* nasi bungkus terbuka di anak tangga (s9b) */}
          {st.fx.nasiOpen && (
            <group>
              <NasiBungkus pos={[-28.1, 0.62, 8.5]} s={0.9} />
              <mesh material={matMat} position={[-27.9, 0.6, 8.5]}>
                <boxGeometry args={[0.2, 0.03, 0.15]} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* judul layar — pola pemenang: kartu kecil di dekat kepala subjek,
          BUKAN y 2.6 w 3.4 (di luar frame MS/CU). */}
      {st.fx.title === 'SIAPA YANG MASIH PEDULI?' && (
        <TitleCard text="SIAPA YANG MASIH PEDULI?" pos={[0.3, 2.0, 8.5]} w={1.6} />
      )}
      {st.fx.title === 'DIA ORANGNYA?' && (
        <TitleCard text="DIA ORANGNYA?" pos={[-13.6, 2.0, 8.5]} w={1.4} />
      )}
      {st.fx.title === 'LALU SIAPA?' && (
        <TitleCard text="LALU SIAPA?" pos={[-12.6, 2.0, 7.8]} w={1.4} />
      )}
      {st.fx.title === 'AYAH?' && (
        <TitleCard text="AYAH?" pos={[0, 2.0, 8.5]} w={1.2} />
      )}
      {/* CTA s10: 2 kartu pendek di atas HP (pola pemenang s10) — w 0.95 agar
          muat dalam frame MCU (radius prop 0.85); teks dipendekkan per kartu
          supaya 1 baris pada font 64px (dulu w 1.4 terpotong di tepi) */}
      {st.fx.cta && (<>
        <TitleCard text="KAPAN TERAKHIR KAMU TANYA" pos={[0, 1.92, 8.0]} w={0.95} />
        <TitleCard text="'SUDAH MAKAN?' KE ORANG TUAMU?" pos={[0, 1.74, 8.0]} w={0.95} />
      </>)}
      {/* CU HP s10: buka blokir + ketik pesan (pola pemenang s10). Dinding hangat
          di belakang HP (z 7.5, 0,5 m di belakang HP) — tanpa dinding, depth
          di belakang kartu CTA adalah bg tak-hingga dan DOF Post mengaburkan
          kartu total (terbukti ronde 2). Dinding juga memberi latar hangat. */}
      {st.fx.phoneUnblock && (<>
        <mesh material={wallWarm} position={[0, 1.5, 7.5]}>
          <planeGeometry args={[5, 3.5]} />
        </mesh>
        <mesh material={phoneUnblockMat} position={PHONE_UNBLOCK}>
          <planeGeometry args={[0.5, 0.89]} />
        </mesh>
      </>)}
    </group>
  );
};

// ---- SetAfter (prop melekat pada aktor: HP, nasi bungkus, papan nama) ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat).
  const phoneMsgTex = useMemo(() => phoneScreenTexture(['Sudah makan?'], '21:00'), []);
  const phoneMsg2Tex = useMemo(() => phoneScreenTexture(['Jangan lupa minum juga.'], '12:04'), []);
  const phoneDarkTex = useMemo(() => phoneScreenTexture([], '21:00'), []);
  const nameTagTex = useMemo(() => nameTagTexture(), []);
  const phoneMsgMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneMsgTex }), [phoneMsgTex]);
  const phoneMsg2Mat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneMsg2Tex }), [phoneMsg2Tex]);
  const phoneDarkMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneDarkTex }), [phoneDarkTex]);
  const nameTagMat = useMemo(() => new THREE.MeshBasicMaterial({ map: nameTagTex, transparent: true }), [nameTagTex]);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];
  const camDir = (p: THREE.Vector3) => new THREE.Vector3(cam.x - p.x, 0, cam.z - p.z).normalize();
  const ryOf = (p: THREE.Vector3) => Math.atan2(cam.x - p.x, cam.z - p.z);

  // HP besar di tangan Raka (s1 hook): diperbesar + didorong ke arah kamera
  // agar teks "Sudah makan?" terbaca di MS.
  if (st.fx.phoneMsg) {
    const w = find('raka');
    if (w) {
      const h = w.pts.handR;
      const dir = camDir(h);
      out.push(
        <mesh key="phoneMsg" material={phoneMsgMat} position={[h.x + dir.x * 0.35, h.y + 0.1, h.z + dir.z * 0.35]} rotation={[0, ryOf(h), 0]}>
          <planeGeometry args={[0.35, 0.62]} />
        </mesh>,
      );
    }
  }
  // HP di tangan Raka (s5): pesan "Jangan lupa minum juga." muncul siang hari.
  if (st.fx.phoneMsg2) {
    const w = find('raka');
    if (w) {
      const h = w.pts.handR;
      const dir = camDir(h);
      out.push(
        <mesh key="phoneMsg2" material={phoneMsg2Mat} position={[h.x + dir.x * 0.12, h.y, h.z + dir.z * 0.12]} rotation={[0, ryOf(h), 0]}>
          <planeGeometry args={[0.16, 0.28]} />
        </mesh>,
      );
    }
  }
  // HP gelap di tangan saat menelepon (s6 Raka, s7a Pak Udin, s7b Raka,
  // s8a Raka, s8b Pak Udin).
  const callShot: [string, string][] = [
    ['s6', 'raka'], ['s7a', 'pakudin'], ['s7b', 'raka'], ['s8a', 'raka'], ['s8b', 'pakudin'],
  ];
  for (const [shot, who] of callShot) {
    if (name === shot) {
      const w = find(who);
      if (w) {
        const h = w.pts.handR;
        const dir = camDir(h);
        out.push(
          <mesh key={'phone-' + shot} material={phoneDarkMat} position={[h.x + dir.x * 0.1, h.y, h.z + dir.z * 0.1]} rotation={[0, ryOf(h), 0]}>
            <planeGeometry args={[0.16, 0.28]} />
          </mesh>,
        );
      }
    }
  }
  // Nasi bungkus di tangan Ayah (s9a).
  if (st.fx.nasiHand) {
    const w = find('pakrahmat');
    if (w) {
      const h = w.pts.handR;
      out.push(<NasiBungkus key="nasiHand" pos={[h.x, h.y, h.z]} s={0.9} />);
    }
  }
  // Papan nama "RAHM..." di dada penjaga (s3b) / Ayah (s8d).
  if (st.fx.nameTag) {
    const who = name === 's8d' ? 'pakrahmat' : 'penjaga';
    const w = find(who);
    if (w) {
      const sh = w.pts.shoulders, hp = w.pts.hips;
      const c = new THREE.Vector3((sh.x + hp.x) / 2, (sh.y + hp.y) / 2, (sh.z + hp.z) / 2);
      const dir = camDir(c);
      out.push(
        <mesh key="nameTag" material={nameTagMat} position={[c.x + dir.x * 0.1, c.y, c.z + dir.z * 0.1]} rotation={[0, ryOf(c), 0]}>
          <planeGeometry args={[0.14, 0.05]} />
        </mesh>,
      );
    }
  }
  return <>{out}</>;
};
