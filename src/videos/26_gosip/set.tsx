// "AKUN GOSIP SEKOLAH" — set (3 ruang dari primitif kit, tanpa aset luar).
// Prop layar/kertas = tekstur kanvas; judul layar = TitleCard depthWrite false.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import { SCENE_ZONE, ZONE_X, type Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/26_gosip_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

const ZONES: Record<string, { floor: string; wall: string }> = {"A": {"floor": "#c4a070", "wall": "#e8ddc2"}, "B": {"floor": "#8a8ab8", "wall": "#d8d8f0"}, "C": {"floor": "#7aa88a", "wall": "#d8ecd8"}};
const TEX: Record<string, { bg: string; accent: string; shape: string; title: string; lines: string[] }> = {"bisik": {"bg": "#1a1030", "accent": "#e88ac8", "shape": "cat", "title": "BISIK SEKOLAH", "lines": ["Siapa ketua geng", "yang nyontek pakai", "kalkulator catatan?", "pling!"]}, "cetak": {"bg": "#f8f4ea", "accent": "#2f6f53", "shape": "none", "title": "LAPORAN TIM IT", "lines": ["Unggahan dari", "wifi alamat", "rumah Raka", "jam 19.00"]}, "unggahan": {"bg": "#1a1030", "accent": "#e88ac8", "shape": "cat", "title": "BISIK SEKOLAH", "lines": ["nyontek", "malak uang jajan", "sembunyiin sepatu", "selalu 19.00"]}, "admin": {"bg": "#1a1030", "accent": "#f28c28", "shape": "cat", "title": "ADMIN", "lines": ["Bisik Sekolah", "admin: Nala", "kelas 4 SD", "stiker kucing oranye"]}, "folder": {"bg": "#f2e8c8", "accent": "#f28c28", "shape": "cat", "title": "BUAT BU GURU", "lines": ["bukti perundungan", "video geng Gilang", "surat Nala"]}, "pesan": {"bg": "#e8f2e8", "accent": "#2f6f53", "shape": "cat", "title": "BU WATI", "lines": ["Kasus ditangani.", "Kamu aman, Raka.", "pling!"]}};

function titleTexture(text: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 160;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 1024, 160);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.strokeStyle = '#000'; g.lineJoin = 'round';
  g.font = '900 84px "Archivo Black", Impact, sans-serif';
  if (g.measureText(text).width <= 950) {
    g.lineWidth = 14; g.strokeText(text, 512, 84);
    g.fillStyle = '#fff'; g.fillText(text, 512, 84);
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

function propTexture(key: string): THREE.CanvasTexture {
  const d = TEX[key];
  const c = document.createElement('canvas');
  c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = d.bg; g.fillRect(0, 0, 512, 640);
  g.fillStyle = d.accent; g.fillRect(0, 0, 512, 14);
  // motif bentuk
  if (d.shape === 'wheel') {
    const cols = ['#c8432a', '#f28c28', '#f2b234', '#2f9a5a', '#2a7ad8', '#8f6aa8'];
    cols.forEach((col, i) => {
      g.fillStyle = col; g.beginPath(); g.moveTo(256, 250);
      g.arc(256, 250, 120, (i * Math.PI) / 3, ((i + 1) * Math.PI) / 3); g.closePath(); g.fill();
    });
    g.fillStyle = '#fff'; g.beginPath(); g.arc(256, 250, 34, 0, Math.PI * 2); g.fill();
  } else if (d.shape === 'coin') {
    g.fillStyle = '#f2b234'; g.beginPath(); g.arc(256, 250, 95, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#b8860b'; g.lineWidth = 10; g.stroke();
    g.fillStyle = '#8a6b00'; g.font = '900 90px system-ui, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Rp', 256, 255);
  } else if (d.shape === 'cat') {
    g.fillStyle = '#f28c28';
    g.beginPath(); g.arc(256, 270, 95, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(185, 215); g.lineTo(200, 140); g.lineTo(245, 195); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(327, 215); g.lineTo(312, 140); g.lineTo(267, 195); g.closePath(); g.fill();
    g.fillStyle = '#241726';
    g.beginPath(); g.arc(220, 260, 11, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(292, 260, 11, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#241726'; g.lineWidth = 6;
    g.beginPath(); g.arc(256, 295, 26, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  } else if (d.shape === 'cup') {
    g.fillStyle = '#f8f4ea'; g.beginPath(); g.arc(256, 260, 105, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#c89a6a'; g.beginPath(); g.arc(256, 260, 82, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f8ecd8';
    g.beginPath(); g.ellipse(256, 235, 34, 48, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(222, 300, 26, 34, 0.6, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(290, 300, 26, 34, -0.6, 0, Math.PI * 2); g.fill();
  }
  const dark = ['#f8f4ea', '#f2e8c8', '#fff8e8', '#e8ddc2', '#d8ecf8', '#e8f2e8', '#f2e2cc'].includes(d.bg);
  g.fillStyle = dark ? '#2a2018' : '#f8f4ea';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 44px system-ui, sans-serif';
  const titleWords = d.title.split(' ');
  let tl1 = '', tl2 = '';
  for (const w of titleWords) {
    if (g.measureText(tl1 + ' ' + w).width < 460) tl1 += (tl1 ? ' ' : '') + w;
    else tl2 += (tl2 ? ' ' : '') + w;
  }
  g.fillText(tl1, 256, 70);
  if (tl2) g.fillText(tl2, 256, 122);
  g.font = '700 36px system-ui, sans-serif';
  d.lines.forEach((ln, i) => g.fillText(ln, 256, 430 + i * 52));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const TitleCard: React.FC<{ text: string; pos: V3; w: number; ry?: number }> = ({ text, pos, w, ry = 0 }) => {
  const tex = useMemo(() => titleTexture(text), [text]);
  return (
    <mesh position={pos} rotation={[0, ry, 0]}>
      <planeGeometry args={[w, (w * 160) / 1024]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
};

const PropPlane: React.FC<{ texKey: string; pos: V3; w: number; h: number }> = ({ texKey, pos, w, h }) => {
  const tex = useMemo(() => propTexture(texKey), [texKey]);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: tex }), [tex]);
  return (
    <mesh material={mat} position={pos}>
      <planeGeometry args={[w, h]} />
    </mesh>
  );
};

const Desk: React.FC<{ pos: V3; w?: number; d?: number }> = ({ pos, w = 1.6, d = 0.7 }) => {
  const wood = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos}>
      <mesh material={wood} position={[0, 0.72, 0]}><boxGeometry args={[w, 0.06, d]} /></mesh>
      {[[-w/2+0.05, -d/2+0.05], [w/2-0.05, -d/2+0.05], [-w/2+0.05, d/2-0.05], [w/2-0.05, d/2-0.05]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={leg} position={[dx, 0.36, dz]}><boxGeometry args={[0.06, 0.72, 0.06]} /></mesh>
      ))}
    </group>
  );
};

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name } = shotAt(f);
  const zone = SCENE_ZONE[name] || 'A';
  const zx = ZONE_X[zone];
  const floorMat = useMemo(() => lookToon({ color: ZONES[zone].floor }), [zone]);
  const wallMat = useMemo(() => lookToon({ color: ZONES[zone].wall }), [zone]);
  const woodMat = useMemo(() => lookToon({ color: '#7a5a3a' }), []);
  const sofaMat = useMemo(() => lookToon({ color: '#5a7aa8' }), []);
  const doorMat = useMemo(() => lookToon({ color: '#4a3520' }), []);
  const glowMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd25e' }), []);
  const leafMat = useMemo(() => lookToon({ color: '#2f6f53' }), []);
  const trunkMat = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const glassMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#cfe8f2', transparent: true, opacity: 0.28 }), []);
  const coinMat = useMemo(() => lookToon({ color: '#f2b234' }), []);

  return (
    <group>
      <mesh material={floorMat} position={[zx, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 5.5]} />
      </mesh>
      <mesh material={wallMat} position={[zx, 1.9, 5.25]}>
        <boxGeometry args={[7, 3.8, 0.12]} />
      </mesh>
      {/* hiasan dinding z > 5.31 */}
      <mesh material={woodMat} position={[zx - 2.2, 2.2, 5.34]}><boxGeometry args={[0.7, 0.9, 0.04]} /></mesh>
      <mesh material={woodMat} position={[zx + 2.2, 2.2, 5.34]}><boxGeometry args={[0.7, 0.9, 0.04]} /></mesh>

      {st.fx.desk && <Desk pos={[zx + 0.3, 0, 6.7]} />}
      {st.fx.bench && (
        <group position={[zx + 0.3, 0, 7.85]}>
          <mesh material={woodMat} position={[0, 0.42, 0]}><boxGeometry args={[2.2, 0.08, 0.45]} /></mesh>
          <mesh material={woodMat} position={[-0.9, 0.21, 0]}><boxGeometry args={[0.08, 0.42, 0.4]} /></mesh>
          <mesh material={woodMat} position={[0.9, 0.21, 0]}><boxGeometry args={[0.08, 0.42, 0.4]} /></mesh>
        </group>
      )}
      {st.fx.sofa && (
        <group position={[zx + 0.3, 0, 6.55]}>
          <mesh material={sofaMat} position={[0, 0.35, 0]}><boxGeometry args={[2.4, 0.5, 0.9]} /></mesh>
          <mesh material={sofaMat} position={[0, 0.75, -0.35]}><boxGeometry args={[2.4, 0.7, 0.2]} /></mesh>
        </group>
      )}
      {st.fx.door && (
        <group>
          <mesh material={doorMat} position={[zx + 1.2, 1.2, 6.2]}><boxGeometry args={[1.0, 2.4, 0.08]} /></mesh>
          <mesh material={glowMat} position={[zx + 0.72, 1.2, 6.2]}><planeGeometry args={[0.1, 2.3]} /></mesh>
        </group>
      )}
      {st.fx.tree && (
        <group position={[zx - 2.0, 0, 6.6]}>
          <mesh material={trunkMat} position={[0, 0.8, 0]}><cylinderGeometry args={[0.09, 0.12, 1.6, 10]} /></mesh>
          <mesh material={leafMat} position={[0, 2.0, 0]}><sphereGeometry args={[0.75, 16, 12]} /></mesh>
          <mesh material={leafMat} position={[0.5, 1.7, 0.2]}><sphereGeometry args={[0.5, 16, 12]} /></mesh>
        </group>
      )}
      {st.fx.lamp && (
        <group position={[zx + 2.0, 0, 6.8]}>
          <mesh material={trunkMat} position={[0, 1.1, 0]}><cylinderGeometry args={[0.04, 0.04, 2.2, 8]} /></mesh>
          <mesh material={glowMat} position={[0, 2.3, 0]}><sphereGeometry args={[0.16, 14, 10]} /></mesh>
        </group>
      )}
      {st.fx.shelf && (
        <group position={[zx + 0.7, 0, 6.4]}>
          <mesh material={woodMat} position={[0, 0.5, 0]}><boxGeometry args={[1.2, 0.06, 0.35]} /></mesh>
          <mesh material={woodMat} position={[0, 0.95, 0]}><boxGeometry args={[1.2, 0.06, 0.35]} /></mesh>
        </group>
      )}
      {st.fx.jar && (
        <group position={[zx + 0.55, 0, 7.0]}>
          <mesh material={glassMat} position={[0, 0.95, 0]}><cylinderGeometry args={[0.24, 0.24, 0.5, 18]} /></mesh>
          {[0.78, 0.88, 0.98, 1.08].map((y, i) => (
            <mesh key={y} material={coinMat} position={[(i % 2) * 0.14 - 0.07, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.13, 0.13, 0.025, 16]} />
            </mesh>
          ))}
        </group>
      )}

      {st.fx.board && <PropPlane texKey={st.fx.board} pos={[zx, 1.9, 5.34]} w={1.7} h={1.15} />}
      {st.fx.paper && <PropPlane texKey={st.fx.paper} pos={[zx + 0.7, 1.15, 6.9]} w={0.55} h={0.69} />}
      {st.fx.phone && <PropPlane texKey={st.fx.phone} pos={[zx + 0.6, 1.2, 7.2]} w={0.36} h={0.64} />}

      {st.fx.title && <TitleCard text={st.fx.title} pos={[zx + 0.1, 2.15, 7.6]} w={2.0} />}
      {st.fx.cta && (<>
        <TitleCard text="TEMAN DIBULLY:" pos={[zx + 0.05, 1.78, 7.4]} w={1.55} />
        <TitleCard text="TIM LAPOR" pos={[zx + 0.05, 1.52, 7.4]} w={1.55} />
        <TitleCard text="ATAU TIM DIAM?" pos={[zx + 0.05, 1.26, 7.4]} w={1.55} />
        <TitleCard text="JAWAB DI KOMENTAR!" pos={[zx + 0.05, 1.00, 7.4]} w={1.55} />
      </>)}
    </group>
  );
};

// ---- SetAfter: celemek cokelat / stiker kucing melekat di torso aktor ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const apronMat = useMemo(() => lookToon({ color: '#6b4a2a' }), []);
  const beanMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#3a2415' }), []);
  const stickerMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#f28c28' }), []);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];
  const attach = (who: string, key: string, w: number, h: number, mat: THREE.Material, dy: number) => {
    const a = find(who);
    if (!a) return;
    const mid = a.pts.shoulders.clone().lerp(a.pts.hips, 0.45);
    const dir = new THREE.Vector3(cam.x - mid.x, 0, cam.z - mid.z).normalize();
    const pos = mid.add(dir.multiplyScalar(0.2));
    const ry = Math.atan2(cam.x - pos.x, cam.z - pos.z);
    out.push(
      <mesh key={key} material={mat} position={[pos.x, pos.y + dy, pos.z]} rotation={[0, ry, 0]}>
        <planeGeometry args={[w, h]} />
      </mesh>,
    );
  };
  if (st.fx.apron) {
    attach(st.fx.apron, 'apron', 0.36, 0.44, apronMat, -0.05);
    attach(st.fx.apron, 'bean', 0.13, 0.17, beanMat, -0.02);
  }
  if (st.fx.sticker) attach(st.fx.sticker, 'sticker', 0.17, 0.17, stickerMat, 0.08);
  return <>{out}</>;
};
