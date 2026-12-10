// "Pemenang yang Kalah" — set (rumah offset x -14 + stadion offset x 0 + ruang juri
// offset x +14 + bangku luar offset x -28, dibangun dari primitif kit). TIDAK ada aset luar.
// Rumah: lantai kayu + dinding papan + bangku kayu + foto sobek di dinding.
// Stadion: lintasan merah bata + garis finis kotak-kotak + tribun 3 anak tangga.
// Ruang juri: meja + rak piala berdebu + amplop beasiswa + laci.
// Bangku luar: bangku kayu, senja oranye.
// Nomor dada "07" (kain pudar, benang merah) + "01" (putih di kaos merah Arya) sebagai
// plane di dada; stopwatch perak "1996"; medali emas 1996.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { drawWood } from '../../engine/look/draw';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  FINISH_LINE, PHOTO_TORN, MEDAL_BENCH,
  NUMBER07_BENCH, ENVELOPE_JURY, BENCH_HOME, BENCH_OUT, DESK_JURY, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/09_pemenang_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- tekstur kanvas (pola jam) ----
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
    const words = text.split(' ');
    let a = '', b = '', acc = 0;
    const half = text.length / 2;
    for (const wd of words) {
      if (a === '' || acc + wd.length <= half) { a += (a ? ' ' : '') + wd; acc += wd.length + 1; }
      else { b += (b ? ' ' : '') + wd; }
    }
    g.font = '900 64px "Archivo Black", Impact, sans-serif';
    g.lineWidth = 12;
    g.strokeText(a, 512, 48);
    g.strokeText(b, 512, 116);
    g.fillStyle = '#fff';
    g.fillText(a, 512, 48);
    g.fillText(b, 512, 116);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Nomor dada: kain pudar + angka benang merah (Raka) / angka putih (Arya).
function numberTexture(num: string, fg: string, bg: string | null): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 192;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 192);
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, 256, 192); }
  // jahitan tepi (benang merah putus-putus)
  g.strokeStyle = '#c8432a'; g.lineWidth = 4; g.setLineDash([10, 8]);
  g.strokeRect(8, 8, 240, 176);
  g.setLineDash([]);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 120px "Archivo Black", Impact, sans-serif';
  g.fillText(num, 128, 100);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Foto sobek 1996 (sepia): kiri pelari nomor 07, kanan sobek — hanya sepatu merah
// bergaris putih yang tersisa di potongan kanan bawah.
function photoTornTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#d8c8a0'; g.fillRect(0, 0, 256, 320);
  g.strokeStyle = '#5a3d24'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 310);
  // lintasan (garis putih)
  g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(10, 250); g.lineTo(246, 250); g.stroke();
  // pelari nomor 07 (kiri): kepala + badan kuning + kaki
  g.fillStyle = '#f0d2b6'; g.beginPath(); g.arc(80, 110, 22, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f6c90e'; g.fillRect(58, 132, 44, 62);
  g.fillStyle = '#c8432a'; g.font = '900 26px Georgia, serif'; g.textAlign = 'center';
  g.fillText('07', 80, 168);
  g.fillStyle = '#1c1c1e'; g.fillRect(62, 194, 12, 46); g.fillRect(86, 194, 12, 46);
  // sobekan zigzag vertikal di x ~150 (kanan foto hilang)
  g.fillStyle = '#f8f4e8';
  g.beginPath();
  g.moveTo(150, 5); g.lineTo(170, 60); g.lineTo(148, 110); g.lineTo(172, 170);
  g.lineTo(150, 230); g.lineTo(168, 280); g.lineTo(150, 315); g.lineTo(251, 315);
  g.lineTo(251, 5); g.closePath(); g.fill();
  // sepatu merah bergaris putih (sisa potongan kanan, bawah)
  g.fillStyle = '#c8432a';
  g.beginPath(); g.ellipse(205, 275, 34, 14, -0.15, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f8f4ea'; g.fillRect(185, 268, 40, 6);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Potongan foto dari laci Hendra: Hendra muda berlari paling depan, sepatu merah.
function photoHalfTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#d8c8a0'; g.fillRect(0, 0, 256, 320);
  g.strokeStyle = '#5a3d24'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 310);
  g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(10, 250); g.lineTo(246, 250); g.stroke();
  // Hendra muda: kepala + badan biru gelap + topi hitam
  g.fillStyle = '#f0d2b6'; g.beginPath(); g.arc(128, 100, 22, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#1c1c1e'; g.fillRect(104, 74, 48, 10);
  g.fillStyle = '#2e3c62'; g.fillRect(106, 122, 44, 62);
  g.fillStyle = '#1c1c1e'; g.fillRect(110, 184, 12, 46); g.fillRect(134, 184, 12, 46);
  // sepatu merah bergaris putih (dua-duanya)
  g.fillStyle = '#c8432a';
  g.beginPath(); g.ellipse(112, 236, 20, 9, -0.1, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(150, 236, 20, 9, -0.1, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f8f4ea'; g.fillRect(96, 232, 32, 4); g.fillRect(134, 232, 32, 4);
  // "1996" kecil di pojok
  g.fillStyle = '#5a3d24'; g.font = '900 22px Georgia, serif'; g.textAlign = 'center';
  g.fillText('1996', 128, 292);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Amplop beasiswa: putih + tulisan "BEASISWA OLAHRAGA".
function envelopeTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 512, 320);
  g.strokeStyle = '#2e3c62'; g.lineWidth = 6; g.strokeRect(4, 4, 504, 312);
  g.fillStyle = '#2e3c62'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 44px "Archivo Black", Impact, sans-serif';
  g.fillText('BEASISWA', 256, 120);
  g.fillText('OLAHRAGA', 256, 180);
  g.strokeStyle = '#2e3c62'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(40, 230); g.lineTo(472, 230); g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Garis finis kotak-kotak hitam-putih.
function finishTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d')!;
  for (let y = 0; y < 2; y++) for (let x = 0; x < 8; x++) {
    g.fillStyle = (x + y) % 2 === 0 ? '#1c1c1e' : '#f8f4ea';
    g.fillRect(x * 32, y * 32, 32, 32);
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

// ---- stopwatch perak "1996" (muka + rantai + ukiran) ----
const Stopwatch: React.FC<{ pos: V3; ry: number; size?: number }> = ({ pos, ry, size = 1 }) => {
  const rimMat = useMemo(() => lookToon({ color: '#8a8e94' }), []);
  const faceMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#e8eaec' }), []);
  const handMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#1a1a1a' }), []);
  const goldMat = useMemo(() => lookToon({ color: '#c8a03a' }), []);
  const r = 0.09 * size;
  return (
    <group position={pos} rotation={[0, ry, 0]} scale={[size, size, size]}>
      {/* rantai melingkar di atas */}
      <mesh material={rimMat} position={[0, 0.11, 0]} rotation={[0, 0, 0.5]}>
        <torusGeometry args={[0.03, 0.008, 8, 16]} />
      </mesh>
      <mesh material={rimMat} position={[0, 0, 0]}>
        <circleGeometry args={[r + 0.012, 24]} />
      </mesh>
      <mesh material={faceMat} position={[0, 0, 0.002]}>
        <circleGeometry args={[r, 24]} />
      </mesh>
      {/* tick 12 jam */}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <mesh key={i} material={handMat} position={[Math.sin(a) * r * 0.8, Math.cos(a) * r * 0.8, 0.004]} rotation={[0, 0, -a]}>
            <boxGeometry args={[0.006, 0.02, 0.002]} />
          </mesh>
        );
      })}
      {/* jarum diam (stopwatch berhenti) */}
      <mesh material={handMat} position={[0, 0.03, 0.004]} rotation={[0, 0, -0.6]}>
        <boxGeometry args={[0.008, 0.06, 0.002]} />
      </mesh>
      <mesh material={handMat} position={[0, 0, 0.006]}>
        <circleGeometry args={[0.008, 10]} />
      </mesh>
      {/* ukiran "1996" di bawah muka */}
      <mesh material={goldMat} position={[0, -0.13, 0]}>
        <boxGeometry args={[0.1, 0.02, 0.004]} />
      </mesh>
    </group>
  );
};

// ---- medali emas 1996 (lingkaran emas + pita merah) ----
const Medal: React.FC<{ pos: V3; ry?: number; size?: number }> = ({ pos, ry = 0, size = 1 }) => {
  const goldMat = useMemo(() => lookToon({ color: '#d8a838' }), []);
  const ribbonMat = useMemo(() => lookToon({ color: '#c8432a' }), []);
  return (
    <group position={pos} rotation={[0, ry, 0]} scale={[size, size, size]}>
      <mesh material={ribbonMat} position={[0, 0.06, 0]} rotation={[0, 0, 0.4]}>
        <boxGeometry args={[0.03, 0.12, 0.01]} />
      </mesh>
      <mesh material={ribbonMat} position={[0, 0.06, 0]} rotation={[0, 0, -0.4]}>
        <boxGeometry args={[0.03, 0.12, 0.01]} />
      </mesh>
      <mesh material={goldMat} position={[0, 0, 0.005]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.012, 20]} />
      </mesh>
      <mesh material={goldMat} position={[0, 0, 0.012]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.014, 20]} />
      </mesh>
    </group>
  );
};

// ---- bangku kayu (pola jam) ----
const Bench: React.FC<{ pos: V3; ry?: number }> = ({ pos, ry = 0 }) => {
  const wood = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos} rotation={[0, ry, 0]}>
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

// ---- meja (pola jam) ----
const Desk: React.FC<{ pos: V3; w?: number; d?: number }> = ({ pos, w = 1.1, d = 0.6 }) => {
  const top = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos}>
      <mesh material={top} position={[0, 0.72, 0]}>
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

// ---- piala kecil (rak piala ruang juri) ----
const Trophy: React.FC<{ pos: V3; s?: number }> = ({ pos, s = 1 }) => {
  const goldMat = useMemo(() => lookToon({ color: '#d8a838' }), []);
  const darkMat = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos} scale={[s, s, s]}>
      <mesh material={darkMat} position={[0, 0.01, 0]}>
        <boxGeometry args={[0.09, 0.02, 0.09]} />
      </mesh>
      <mesh material={goldMat} position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.015, 0.02, 0.08, 8]} />
      </mesh>
      <mesh material={goldMat} position={[0, 0.13, 0]}>
        <cylinderGeometry args={[0.045, 0.025, 0.06, 12]} />
      </mesh>
    </group>
  );
};

// ---- SetBefore (ruang + set dressing per adegan) ----
export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const floorMat = useMemo(() => lookToon({ color: '#c4a070' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const wallDark = useMemo(() => lookToon({ color: '#d9c9a4' }), []);
  const trackMat = useMemo(() => lookToon({ color: '#a85438' }), []);
  const grassMat = useMemo(() => lookToon({ color: '#a8b878' }), []);
  const stepMat = useMemo(() => lookToon({ color: '#8e8a7d' }), []);
  const stepMat2 = useMemo(() => lookToon({ color: '#7a766a' }), []);
  const deskMat = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const photoTornTex = useMemo(() => photoTornTexture(), []);
  const photoHalfTex = useMemo(() => photoHalfTexture(), []);
  const envelopeTex = useMemo(() => envelopeTexture(), []);
  const finishTex = useMemo(() => finishTexture(), []);
  const woodTex = useMemo(() => drawWood(256, 128, 0, '#a85438'), []);
  void woodTex;

  const isHome = name === 's2a' || name === 's2b';
  const isTrack = name === 's1' || name === 's3' || name === 's4' || name === 's5' || name === 's6' || name === 's8b';
  const isJury = name === 's7' || name === 's8a' || name === 's8c';
  const isBench = name === 's9a' || name === 's9b' || name === 's10';

  const photoTornRim = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const envelopeMat = useMemo(() => new THREE.MeshBasicMaterial({ map: envelopeTex }), [envelopeTex]);
  const finishMat = useMemo(() => new THREE.MeshBasicMaterial({ map: finishTex }), [finishTex]);
  const num07Tex = useMemo(() => numberTexture('07', '#c8432a', '#e8dcc0'), []);
  const num07Mat = useMemo(() => new THREE.MeshBasicMaterial({ map: num07Tex, transparent: true }), [num07Tex]);

  // posisi foto sobek di meja juri s8a: dua potongan menyatu (lf 0->120 menyatu)
  const mergeX = Math.min(1, lf / 120) * 0.22;

  return (
    <group>
      {/* ============ RUMAH (x -14) ============ */}
      {isHome && (
        <group>
          <mesh material={floorMat} position={[-14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[-14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          <mesh material={wallDark} position={[-17.5, 1.9, 8]}>
            <boxGeometry args={[0.12, 3.8, 5.5]} />
          </mesh>
          <Bench pos={BENCH_HOME} />
          {/* foto sobek 1996 di dinding belakang rumah */}
          <mesh material={photoTornRim} position={[PHOTO_TORN[0], PHOTO_TORN[1], PHOTO_TORN[2] - 0.01]}>
            <boxGeometry args={[0.55, 0.68, 0.02]} />
          </mesh>
          <mesh position={PHOTO_TORN}>
            <planeGeometry args={[0.5, 0.62]} />
            <meshBasicMaterial map={photoTornTex} />
          </mesh>
        </group>
      )}

      {/* ============ STADION (x 0, terbuka) ============ */}
      {isTrack && (
        <group>
          <mesh material={grassMat} position={[0, -0.02, 6]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[14, 10]} />
          </mesh>
          {/* lintasan merah bata */}
          <mesh material={trackMat} position={[0, 0, 8.5]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[9, 3.2]} />
          </mesh>
          {/* garis lintasan putih */}
          {[7.0, 8.0, 9.0, 10.0].map((z) => (
            <mesh key={z} position={[0, 0.005, z]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[9, 0.06]} />
              <meshBasicMaterial color="#f8f4ea" />
            </mesh>
          ))}
          {/* garis finis kotak-kotak */}
          <mesh material={finishMat} position={[FINISH_LINE[0], 0.01, FINISH_LINE[2]]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.5, 3.2]} />
          </mesh>
          {/* tribun: 3 anak tangga di belakang lintasan */}
          <mesh material={stepMat} position={[0, 0.2, 5.4]}>
            <boxGeometry args={[8, 0.4, 0.5]} />
          </mesh>
          <mesh material={stepMat2} position={[0, 0.55, 5.75]}>
            <boxGeometry args={[8, 0.7, 0.5]} />
          </mesh>
          <mesh material={stepMat} position={[0, 0.9, 6.1]}>
            <boxGeometry args={[8, 1.0, 0.5]} />
          </mesh>
        </group>
      )}

      {/* ============ RUANG JURI (x +14) ============ */}
      {isJury && (
        <group>
          <mesh material={floorMat} position={[14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallDark} position={[14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          <Desk pos={DESK_JURY} w={1.4} d={0.7} />
          {/* rak piala berdebu di dinding belakang */}
          <mesh material={deskMat} position={[15.5, 1.3, 5.32]}>
            <boxGeometry args={[2.2, 0.05, 0.3]} />
          </mesh>
          <Trophy pos={[15.0, 1.32, 5.32]} />
          <Trophy pos={[15.5, 1.32, 5.32]} s={0.9} />
          <Trophy pos={[16.0, 1.32, 5.32]} s={0.8} />
          <mesh material={deskMat} position={[15.5, 1.9, 5.32]}>
            <boxGeometry args={[2.2, 0.05, 0.3]} />
          </mesh>
          <Trophy pos={[15.2, 1.92, 5.32]} s={0.85} />
          <Trophy pos={[15.8, 1.92, 5.32]} s={0.75} />
          {/* amplop beasiswa di meja juri (s7) — sisi kanan meja, dimiringkan 45°
              agar tidak terlihat dari samping saja (dulu datar, hampir tak terlihat) */}
          {st.fx.envelope && (
            <mesh material={envelopeMat} position={[ENVELOPE_JURY[0], 0.82, 8.1]} rotation={[-Math.PI / 4, 0, 0.15]}>
              <planeGeometry args={[0.5, 0.31]} />
            </mesh>
          )}
          {/* stopwatch perak "1996" di atas meja juri (s8a) — diletakkan di meja
              bersama foto (tangan Hendra tertutup Raka dari kamera, jadi stopwatch
              di tangan tidak terlihat; di meja ia terbaca jelas) */}
          {st.fx.stopwatchOpen && (
            <Stopwatch pos={[14.5, 0.85, 8.2]} ry={0} size={1.3} />
          )}
          {/* dua potongan foto di meja juri (s8a): menyatu seiring lf — di DEPAN meja
              (z 8.2), dimiringkan 45° agar terbaca dari kamera MS (dulu datar) */}
          {st.fx.photoHalf && (
            <group>
              <mesh position={[13.65 - mergeX, 0.85, 8.2]} rotation={[-Math.PI / 4, 0, 0.1]}>
                <planeGeometry args={[0.22, 0.28]} />
                <meshBasicMaterial map={photoTornTex} />
              </mesh>
              <mesh position={[13.9, 0.85, 8.2]} rotation={[-Math.PI / 4, 0, -0.05]}>
                <planeGeometry args={[0.22, 0.28]} />
                <meshBasicMaterial map={photoHalfTex} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* ============ BANGKU LUAR (x -28, senja) ============ */}
      {isBench && (
        <group>
          <mesh material={grassMat} position={[-28, -0.02, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[8, 8]} />
          </mesh>
          <Bench pos={BENCH_OUT} />
          {/* nomor 07 pudar + medali emas 1996 (s10, pola jam): DISANDARKAN TEGAK di
              sandaran bangku (y ~0.95) agar terbaca di MCU — dulu tergeletak datar
              di kursi, hampir tak terlihat dari kamera */}
          {name === 's10' && st.fx.number07 && (
            <mesh material={num07Mat} position={[NUMBER07_BENCH[0], NUMBER07_BENCH[1], NUMBER07_BENCH[2]]} rotation={[0, 0, 0.1]}>
              <planeGeometry args={[0.4, 0.3]} />
            </mesh>
          )}
          {name === 's10' && st.fx.medal && (
            <Medal pos={[MEDAL_BENCH[0], MEDAL_BENCH[1], MEDAL_BENCH[2]]} size={1.6} />
          )}
        </group>
      )}

      {/* judul layar — pola jam: kartu kecil di dekat kepala subjek (y 1.9-2.2),
          BUKAN y 2.6 w 3.4 (di luar frame MS/CU). s3 WS tetap lebar di atas.
          s1 TIDAK PAKAI judul: frame MS terlalu ketat, kartu selalu terpotong —
          hook dibawa VO + caption saja. */}
      {st.fx.title === 'KENAPA JURI ITU MARAH?' && (
        <TitleCard text="KENAPA JURI ITU MARAH?" pos={[0.8, 2.6, 8.5]} w={3.4} />
      )}
      {st.fx.title === 'DIDISKUALIFIKASI?' && (
        <TitleCard text="DIDISKUALIFIKASI?" pos={[0.8, 1.9, 8.5]} w={1.4} />
      )}
      {st.fx.title === 'BEASISWA?!' && (
        <TitleCard text="BEASISWA?!" pos={[14, 2.2, 8.5]} w={1.6} />
      )}
      {/* CTA s10: 2 kartu di atas nomor 07 + medali (pola jam s10) — y 1.45/1.28,
          w 1.2; radius prop diperbesar (0.6/0.5) agar frame MCU cukup lebar
          untuk kartu (dulu 1.35/1.18 terpotong di tepi atas/kanan) */}
      {st.fx.cta && (<>
        <TitleCard text="KALAU KAMU JADI RAKA," pos={[-28, 1.45, 9.0]} w={1.4} />
        <TitleCard text="BERHENTI ATAU TERUS LARI?" pos={[-28, 1.28, 9.0]} w={1.4} />
      </>)}
    </group>
  );
};

// ---- SetAfter (prop melekat pada aktor: nomor dada, stopwatch, medali) ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat).
  const num07Tex = useMemo(() => numberTexture('07', '#c8432a', '#e8dcc0'), []);
  const num01Tex = useMemo(() => numberTexture('01', '#ffffff', null), []);
  const num07Mat = useMemo(() => new THREE.MeshBasicMaterial({ map: num07Tex, transparent: true }), [num07Tex]);
  const num01Mat = useMemo(() => new THREE.MeshBasicMaterial({ map: num01Tex, transparent: true }), [num01Tex]);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];
  const camDir = (p: THREE.Vector3) => new THREE.Vector3(cam.x - p.x, 0, cam.z - p.z).normalize();
  const ryOf = (p: THREE.Vector3) => Math.atan2(cam.x - p.x, cam.z - p.z);

  // Nomor dada Raka (07): plane di tengah dada (tengah shoulders–hips), menghadap
  // kamera. Kecuali s10 — di sana nomor tergeletak di bangku (SetBefore).
  if (st.fx.number07 && name !== 's10') {
    const w = find('kidraka12');
    if (w) {
      const sh = w.pts.shoulders, hp = w.pts.hips;
      const c = new THREE.Vector3((sh.x + hp.x) / 2, (sh.y + hp.y) / 2, (sh.z + hp.z) / 2);
      const dir = camDir(c);
      out.push(
        <mesh key="num07" material={num07Mat} position={[c.x + dir.x * 0.1, c.y, c.z + dir.z * 0.1]} rotation={[0, ryOf(c), 0]}>
          <planeGeometry args={[0.24, 0.18]} />
        </mesh>,
      );
    }
  }
  // Nomor dada Arya (01): angka putih di kaos merah.
  if (st.fx.number01) {
    const w = find('arya');
    if (w) {
      const sh = w.pts.shoulders, hp = w.pts.hips;
      const c = new THREE.Vector3((sh.x + hp.x) / 2, (sh.y + hp.y) / 2, (sh.z + hp.z) / 2);
      const dir = camDir(c);
      out.push(
        <mesh key="num01" material={num01Mat} position={[c.x + dir.x * 0.1, c.y, c.z + dir.z * 0.1]} rotation={[0, ryOf(c), 0]}>
          <planeGeometry args={[0.24, 0.18]} />
        </mesh>,
      );
    }
  }
  // Stopwatch di tangan Hendra (s3, s6) — BUKAN s8a: di s8a stopwatch diletakkan
  // di atas meja (SetBefore) karena tangan Hendra tertutup Raka dari kamera.
  if (st.fx.stopwatch) {
    const w = find('pakhendra');
    if (w) {
      const h = w.pts.handR;
      out.push(<Stopwatch key="sw" pos={[h.x, h.y, h.z]} ry={ryOf(h)} />);
    }
  }
  // Medali emas 1996 di tangan Hendra (s9a/s9b). Kecuali s10 — di bangku.
  if (st.fx.medal && name !== 's10') {
    const w = find('pakhendra');
    if (w) {
      const h = w.pts.handR;
      out.push(<Medal key="medal" pos={[h.x, h.y, h.z]} ry={ryOf(h)} />);
    }
  }
  return <>{out}</>;
};
