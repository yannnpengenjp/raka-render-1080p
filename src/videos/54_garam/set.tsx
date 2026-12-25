// 54_garam set: kampung detail — sumur batu beratap+timba, pompa Pak RT+botol obat,
// rumah atap merah jendela menyala, gazebo lampu hangat, pagar bambu, pohon/palem,
// batu pijakan, rumput, langit subuh/siang/hujan/senja/malam per adegan.
// Audio TIDAK di render (mux audio10.wav + subtitle kecil saat finishing).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import type { Stage } from './stage';
import { tex, rr, fit, Card, Chip, Burst, glowTex, ease, cl } from './kit';
export const AUDIO: { voice: string | null; bed: string | null } = { voice: null, bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- langit per adegan ----------
type SkyKind = 'subuh' | 'siang' | 'hujan' | 'senja' | 'malam' | 'pagi';
const SKY: Record<string, SkyKind> = { s1:'subuh', s2:'siang', s3:'siang', s4:'hujan', s5:'pagi', s6:'senja', s7:'siang', s8:'siang', s9:'subuh', s10:'pagi' };
function skyTex(kind: SkyKind) {
  return tex(1024, 640, (g) => {
    const grad = g.createLinearGradient(0, 0, 0, 640);
    const stops: Record<SkyKind, [string, string, string]> = {
      subuh: ['#3a2a6e', '#f07a4e', '#ffc46e'], siang: ['#2e8fe8', '#7ec8f2', '#d8f2d8'],
      hujan: ['#3a4452', '#5a6672', '#8a949c'], senja: ['#4a2a6e', '#e86a3a', '#ffc46e'],
      malam: ['#0e1633', '#1d2a52', '#33477a'], pagi: ['#3a9ae0', '#9ad4f2', '#ffe0a8'],
    };
    const [a, b, c] = stops[kind];
    grad.addColorStop(0, a); grad.addColorStop(0.55, b); grad.addColorStop(1, c);
    g.fillStyle = grad; g.fillRect(0, 0, 1024, 640);
    if (kind === 'malam' || kind === 'subuh') { // bintang
      g.fillStyle = 'rgba(255,255,255,0.85)';
      for (let i = 0; i < 90; i++) { const x = hash(i) * 1024, y = hash(i + 99) * 300; g.beginPath(); g.arc(x, y, 1.6 + hash(i + 7) * 1.8, 0, 7); g.fill(); }
    }
    if (kind === 'malam') { // bulan
      g.fillStyle = '#f4ead0'; g.beginPath(); g.arc(830, 105, 44, 0, 7); g.fill();
      g.fillStyle = '#1d2a52'; g.beginPath(); g.arc(855, 92, 38, 0, 7); g.fill();
    } else if (kind !== 'hujan') { // matahari rendah subuh/senja, tinggi siang
      const sy = kind === 'siang' ? 110 : 400, sx = kind === 'senja' ? 240 : 790;
      const rg = g.createRadialGradient(sx, sy, 8, sx, sy, 190);
      rg.addColorStop(0, 'rgba(255,230,160,0.95)'); rg.addColorStop(0.25, 'rgba(255,190,100,0.55)'); rg.addColorStop(1, 'rgba(255,170,80,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 1024, 640);
      g.fillStyle = '#ffe9b0'; g.beginPath(); g.arc(sx, sy, kind === 'siang' ? 42 : 54, 0, 7); g.fill();
    }
    // awan
    g.fillStyle = kind === 'hujan' ? 'rgba(40,48,58,0.85)' : kind === 'malam' ? 'rgba(30,42,78,0.7)' : 'rgba(255,244,230,0.5)';
    for (let i = 0; i < 7; i++) {
      const x = hash(i + 31) * 1024, y = 36 + hash(i + 57) * (kind === 'hujan' ? 120 : 170), w = 80 + hash(i + 3) * 110;
      g.beginPath(); g.ellipse(x, y, w / 2, w / 6.5, 0, 0, 7); g.fill();
      g.beginPath(); g.ellipse(x + w / 4, y - w / 12, w / 3.2, w / 7.5, 0, 0, 7); g.fill();
    }
    // bukit jauh + siluet palem
    g.fillStyle = kind === 'malam' ? '#16223f' : kind === 'hujan' ? '#46525a' : '#4a7a52';
    g.beginPath(); g.moveTo(0, 640);
    for (let x = 0; x <= 1024; x += 64) g.lineTo(x, 520 - Math.sin(x / 170) * 46 - hash(x) * 22);
    g.lineTo(1024, 640); g.closePath(); g.fill();
    g.strokeStyle = kind === 'malam' ? '#101a30' : '#33523a'; g.lineWidth = 9; g.lineCap = 'round';
    [90, 950].forEach((x) => {
      g.beginPath(); g.moveTo(x, 640); g.quadraticCurveTo(x + 26, 470, x + 8, 360); g.stroke();
      for (let i = 0; i < 6; i++) { const a2 = Math.PI * (0.08 + i * 0.17);
        g.beginPath(); g.moveTo(x + 8, 360);
        g.quadraticCurveTo(x + 8 + Math.cos(a2) * 95, 360 - Math.sin(a2) * 70 - 18, x + 8 + Math.cos(a2) * 150, 360 - Math.sin(a2) * 42 + 34); g.stroke(); }
    });
  });
}

// ---------- prop canvas ----------
const botolTex = () => tex(300, 520, (g) => {
  g.clearRect(0, 0, 300, 520);
  g.fillStyle = '#c8432a'; rr(g, 108, 8, 84, 52, 12); g.fill();               // tutup merah
  g.fillStyle = '#dceef4'; rr(g, 118, 58, 64, 44, 8); g.fill();               // leher
  const grad = g.createLinearGradient(0, 100, 0, 510);
  grad.addColorStop(0, '#bfe0ea'); grad.addColorStop(1, '#7fb8cc');
  g.fillStyle = grad; rr(g, 42, 100, 216, 404, 44); g.fill();                 // badan botol
  g.strokeStyle = '#241726'; g.lineWidth = 9; rr(g, 42, 100, 216, 404, 44); g.stroke();
  g.fillStyle = '#fff8ea'; rr(g, 62, 196, 176, 208, 20); g.fill();            // label
  g.strokeStyle = '#c8432a'; g.lineWidth = 6; rr(g, 62, 196, 176, 208, 20); g.stroke();
  g.fillStyle = '#c8432a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'OBAT', 160, 64); g.fillText('OBAT', 150, 252);
  g.fillStyle = '#33507a'; fit(g, 'PENJERNIH', 160, 40); g.fillText('PENJERNIH', 150, 316);
  fit(g, 'AIR', 160, 40); g.fillText('AIR', 150, 362);
  g.fillStyle = 'rgba(255,255,255,0.5)'; rr(g, 66, 122, 34, 330, 16); g.fill(); // kilau
});
const mangkukTex = () => tex(480, 300, (g) => {
  g.clearRect(0, 0, 480, 300);
  g.fillStyle = '#f4f6f8'; g.beginPath(); g.ellipse(240, 96, 205, 52, 0, 0, 7); g.fill(); // bibir mangkuk
  g.strokeStyle = '#241726'; g.lineWidth = 9; g.stroke();
  g.fillStyle = '#dfe8ee'; g.beginPath(); g.ellipse(240, 96, 168, 38, 0, 0, 7); g.fill(); // kosong di dalam
  const grad = g.createLinearGradient(0, 96, 0, 290);
  grad.addColorStop(0, '#eef3f6'); grad.addColorStop(1, '#b8c8d2');
  g.fillStyle = grad; g.beginPath();
  g.moveTo(35, 96); g.quadraticCurveTo(70, 262, 240, 272); g.quadraticCurveTo(410, 262, 445, 96);
  g.quadraticCurveTo(240, 148, 35, 96); g.closePath(); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 9; g.stroke();
  g.strokeStyle = '#2f6f9f'; g.lineWidth = 10;
  g.beginPath(); g.moveTo(70, 150); g.quadraticCurveTo(240, 205, 410, 150); g.stroke();  // garis biru
});
const garamTex = () => tex(420, 320, (g) => { // mangkuk garam putih menggunung
  g.clearRect(0, 0, 420, 320);
  g.fillStyle = '#ffffff'; g.beginPath();
  g.moveTo(90, 190); g.quadraticCurveTo(160, 60, 210, 52); g.quadraticCurveTo(265, 60, 332, 190);
  g.closePath(); g.fill(); g.strokeStyle = '#b8c4cc'; g.lineWidth = 6; g.stroke();
  g.fillStyle = '#e8f0f4';
  [[150,150],[210,110],[268,150],[185,175],[240,175]].forEach(([x,y]) => { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); });
  g.fillStyle = '#8a5a3a'; g.beginPath();
  g.moveTo(28, 192); g.quadraticCurveTo(60, 300, 210, 306); g.quadraticCurveTo(360, 300, 392, 192);
  g.quadraticCurveTo(210, 238, 28, 192); g.closePath(); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 8; g.stroke();
});
// Penampang dinding sumur: kerak besi oranye tebal + garam melarutkan
const kerakTex = () => tex(640, 800, (g) => {
  g.clearRect(0, 0, 640, 800);
  g.fillStyle = '#3a2c22'; rr(g, 8, 8, 624, 784, 40); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 10; rr(g, 8, 8, 624, 784, 40); g.stroke();
  // dinding batu kiri-kanan
  const batu = (x: number) => {
    for (let r = 0; r < 7; r++) for (let c = 0; c < 2; c++) {
      g.fillStyle = (r + c) % 2 ? '#7d7468' : '#776655';
      rr(g, x + c * 62 + (r % 2) * 14, 96 + r * 92, 58, 84, 14); g.fill();
      g.strokeStyle = '#4a3c30'; g.lineWidth = 5; g.stroke();
    }
  };
  batu(36); batu(452);
  // kerak besi oranye menempel di dinding dalam
  const kerak = (x: number, dir: number) => {
    for (let i = 0; i < 46; i++) {
      const y = 110 + hash(i + x) * 620, r = 16 + hash(i + 40) * 30;
      g.fillStyle = ['#d96a1e', '#b84e12', '#e88a2e', '#9a3e0e'][i % 4];
      g.beginPath(); g.arc(x + dir * hash(i + 80) * 42, y, r, 0, 7); g.fill();
    }
  };
  kerak(196, 1); kerak(444, -1);
  // air di tengah
  const grad = g.createLinearGradient(0, 120, 0, 760);
  grad.addColorStop(0, '#7fc4e8'); grad.addColorStop(1, '#2f6f9f');
  g.fillStyle = grad; rr(g, 238, 118, 164, 642, 26); g.fill();
  g.fillStyle = 'rgba(255,244,230,0.5)';
  for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(262 + hash(i + 5) * 116, 160 + hash(i + 21) * 560, 5 + hash(i) * 7, 0, 7); g.fill(); }
  // garam jatuh dari atas + kilau larut
  g.fillStyle = '#ffffff';
  for (let i = 0; i < 26; i++) { const x = 250 + hash(i + 60) * 140, y = 30 + hash(i + 90) * 150;
    g.save(); g.translate(x, y); g.rotate(hash(i) * 3); g.fillRect(-6, -6, 12, 12); g.restore(); }
  g.fillStyle = '#ffe45e'; g.textAlign = 'center'; g.textBaseline = 'middle';
  [[222, 300], [418, 430], [222, 560], [418, 640]].forEach(([x, y]) => {
    g.beginPath(); g.moveTo(x, y - 26); g.lineTo(x + 8, y - 8); g.lineTo(x + 26, y); g.lineTo(x + 8, y + 8);
    g.lineTo(x, y + 26); g.lineTo(x - 8, y + 8); g.lineTo(x - 26, y); g.lineTo(x - 8, y - 8); g.closePath(); g.fill();
  });
  g.fillStyle = '#c8432a'; rr(g, 118, 716, 404, 62, 18); g.fill();
  g.fillStyle = '#fff'; fit(g, 'KERAK BESI ORANYE', 380, 42); g.fillText('KERAK BESI ORANYE', 320, 749);
});
// Ketel penampang: kerak di dasar, air kuning di atasnya
const ketelTex = () => tex(720, 760, (g) => {
  g.clearRect(0, 0, 720, 760);
  // uap
  g.strokeStyle = 'rgba(220,235,245,0.9)'; g.lineWidth = 15; g.lineCap = 'round';
  [290, 370, 450].forEach((x, i) => {
    g.beginPath(); g.moveTo(x, 150);
    g.bezierCurveTo(x - 34, 104, x + 34, 76, x - 6, 26 + i * 8); g.stroke();
  });
  // gagang
  g.strokeStyle = '#3a3230'; g.lineWidth = 26;
  g.beginPath(); g.arc(370, 330, 196, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
  // badan ketel
  const grad = g.createLinearGradient(0, 220, 0, 700);
  grad.addColorStop(0, '#c8d4dc'); grad.addColorStop(1, '#7e94a4');
  g.fillStyle = grad; g.beginPath();
  g.moveTo(210, 252); g.quadraticCurveTo(120, 430, 158, 600); g.quadraticCurveTo(180, 700, 370, 704);
  g.quadraticCurveTo(560, 700, 582, 600); g.quadraticCurveTo(620, 430, 530, 252);
  g.closePath(); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 10; g.stroke();
  // corong + tutup
  g.fillStyle = '#9db4c2'; g.beginPath();
  g.moveTo(548, 420); g.lineTo(682, 300); g.lineTo(706, 344); g.lineTo(584, 500); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#5a6a74'; rr(g, 272, 196, 196, 58, 24); g.fill(); g.stroke();
  g.fillStyle = '#241726'; g.beginPath(); g.arc(370, 186, 26, 0, 7); g.fill();
  // air kuning (penampang)
  g.save(); g.beginPath();
  g.moveTo(232, 300); g.quadraticCurveTo(168, 450, 196, 592); g.quadraticCurveTo(216, 664, 370, 668);
  g.quadraticCurveTo(524, 664, 544, 592); g.quadraticCurveTo(572, 450, 508, 300);
  g.closePath(); g.clip();
  g.fillStyle = '#e8b83a'; g.fillRect(150, 300, 440, 380);
  // kerak oranye tebal di dasar
  for (let i = 0; i < 60; i++) {
    const x = 190 + hash(i + 13) * 360, y = 596 + hash(i + 44) * 66, r = 18 + hash(i + 71) * 30;
    g.fillStyle = ['#d96a1e', '#b84e12', '#e88a2e', '#9a3e0e'][i % 4];
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  g.fillStyle = 'rgba(255,255,255,0.55)';
  for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(240 + hash(i + 8) * 260, 340 + hash(i + 29) * 200, 6 + hash(i) * 8, 0, 7); g.fill(); }
  g.restore();
  g.fillStyle = '#c8432a'; rr(g, 168, 700, 404, 54, 16); g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'KERAK DI DASAR KETEL', 380, 38); g.fillText('KERAK DI DASAR KETEL', 370, 729);
});
const demoTex = (n: string, title: string, sub: string, col: string) => tex(640, 300, (g) => {
  g.clearRect(0, 0, 640, 300);
  g.fillStyle = 'rgba(16,24,36,0.92)'; rr(g, 8, 8, 624, 284, 36); g.fill();
  g.strokeStyle = col; g.lineWidth = 8; rr(g, 8, 8, 624, 284, 36); g.stroke();
  g.fillStyle = col; g.beginPath(); g.arc(104, 150, 68, 0, 7); g.fill();
  g.fillStyle = '#10202c'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 92px system-ui'; g.fillText(n, 104, 156);
  g.fillStyle = '#fff'; g.textAlign = 'left';
  fit(g, title, 380, 54); g.fillText(title, 198, 112);
  g.fillStyle = '#ffd97a'; fit(g, sub, 380, 40, 700); g.fillText(sub, 198, 196);
});

// ---------- primitif 3D ----------
const M = (c: string) => lookToon({ color: c });
const Box: React.FC<{ p: V3; s: V3; c: string; r?: [number, number, number] }> = ({ p, s, c, r }) => {
  const m = useMemo(() => M(c), [c]);
  return <mesh material={m} position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s} /></mesh>;
};
const Cyl: React.FC<{ p: V3; rt: number; rb: number; h: number; c: string; r?: [number, number, number]; seg?: number }> =
  ({ p, rt, rb, h, c, r, seg = 20 }) => {
    const m = useMemo(() => M(c), [c]);
    return <mesh material={m} position={p} rotation={r} castShadow receiveShadow><cylinderGeometry args={[rt, rb, h, seg]} /></mesh>;
  };
const Sph: React.FC<{ p: V3; s: V3; c: string }> = ({ p, s, c }) => {
  const m = useMemo(() => M(c), [c]);
  return <mesh material={m} position={p} scale={s} castShadow><sphereGeometry args={[1, 20, 14]} /></mesh>;
};
const Disc: React.FC<{ p: V3; r: number; c: string; o?: number }> = ({ p, r, c, o = 1 }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o }), [c, o]);
  return <mesh material={m} position={p} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[r, 28]} /></mesh>;
};
const Glow: React.FC<{ p: V3; s: number }> = ({ p, s }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ map: glowTex(), transparent: true, alphaTest: 0.02, depthWrite: false }), []);
  return <mesh material={m} position={p}><planeGeometry args={[s, s]} /></mesh>;
};
const PlaneTex: React.FC<{ t: THREE.CanvasTexture; p: V3; w: number; h: number; rz?: number }> = ({ t, p, w, h, rz = 0 }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.5 }), [t]);
  return <mesh material={m} position={p} rotation={[0, 0, rz]}><planeGeometry args={[w, h]} /></mesh>;
};

// rumah kampung atap merah, jendela menyala
const House: React.FC<{ x: number; z: number; w: number; roof: string; wall: string; glowWin: boolean }> =
  ({ x, z, w, roof, wall, glowWin }) => (
    <group>
      <Box p={[x, 0.85, z]} s={[w, 1.7, 0.7]} c={wall} />
      <Box p={[x, 0.12, z + 0.37]} s={[w + 0.16, 0.24, 0.06]} c="#8a7a68" />
      {/* atap limas kampung */}
      <mesh material={M(roof)} position={[x, 2.06, z]} rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 0.66]} castShadow>
        <cylinderGeometry args={[0.1, w * 0.82, 0.78, 4]} /></mesh>
      <Box p={[x, 1.72, z]} s={[w + 0.3, 0.09, 1.06]} c="#7a3520" />
      {/* pintu + jendela menyala */}
      <Box p={[x, 0.55, z + 0.36]} s={[0.42, 1.1, 0.05]} c="#5a3a22" />
      <Sph p={[x + 0.14, 0.55, z + 0.4]} s={[0.035, 0.035, 0.035]} c="#d8b040" />
      {[-0.62, 0.62].map((dx, i) => (
        <group key={i}>
          <Box p={[x + dx * w / 1.6, 1.02, z + 0.36]} s={[0.44, 0.56, 0.05]} c="#5a3a22" />
          <Box p={[x + dx * w / 1.6, 1.02, z + 0.39]} s={[0.36, 0.48, 0.03]} c={glowWin ? '#ffd97a' : '#bfe0f0'} />
          <Box p={[x + dx * w / 1.6, 1.02, z + 0.41]} s={[0.04, 0.48, 0.02]} c="#5a3a22" />
          <Box p={[x + dx * w / 1.6, 1.02, z + 0.41]} s={[0.36, 0.04, 0.02]} c="#5a3a22" />
          {glowWin && <Glow p={[x + dx * w / 1.6, 1.02, z + 0.46]} s={0.85} />}
        </group>
      ))}
      {/* pot tanaman depan rumah */}
      <Cyl p={[x - w / 2 + 0.18, 0.14, z + 0.55]} rt={0.13} rb={0.1} h={0.28} c="#a8542e" />
      <Sph p={[x - w / 2 + 0.18, 0.42, z + 0.55]} s={[0.19, 0.17, 0.19]} c="#3f7d3a" />
    </group>
  );

// gazebo lampu hangat
const Gazebo: React.FC<{ x: number; z: number; f: number }> = ({ x, z, f }) => (
  <group>
    <Box p={[x, 0.09, z]} s={[1.15, 0.18, 0.95]} c="#8a6238" />
    {[[-0.5, -0.4], [0.5, -0.4], [-0.5, 0.4], [0.5, 0.4]].map(([dx, dz], i) =>
      <Cyl key={i} p={[x + dx, 0.85, z + dz]} rt={0.045} rb={0.045} h={1.55} c="#6e4c2e" />)}
    <Cyl p={[x, 1.86, z]} rt={0.06} rb={0.92} h={0.55} c="#b84e2e" seg={4} r={[0, Math.PI / 4, 0]} />
    <Box p={[x, 0.42, z - 0.28]} s={[0.95, 0.09, 0.3]} c="#7a5636" />
    <Sph p={[x, 1.48 + Math.sin(f / 22) * 0.015, z]} s={[0.09, 0.11, 0.09]} c="#ffcf7a" />
    <Glow p={[x, 1.48, z + 0.12]} s={0.95} />
  </group>
);

// sumur batu beratap + timba bergoyang
const Sumur: React.FC<{ f: number; timbaDown?: boolean }> = ({ f, timbaDown }) => {
  const sway = Math.sin(f / 18) * 0.05;
  return (
    <group>
      <Disc p={[-0.85, 0.015, 7.0]} r={0.72} c="#8d8172" />
      <Cyl p={[-0.85, 0.3, 7.0]} rt={0.46} rb={0.52} h={0.6} c="#8a7a68" seg={18} />
      <Cyl p={[-0.85, 0.16, 7.0]} rt={0.53} rb={0.55} h={0.1} c="#655a4e" seg={18} />
      <Cyl p={[-0.85, 0.44, 7.0]} rt={0.5} rb={0.52} h={0.09} c="#9a8a72" seg={18} />
      <Cyl p={[-0.85, 0.62, 7.0]} rt={0.52} rb={0.5} h={0.1} c="#978a76" seg={18} />
      {[0,1,2,3,4,5,6,7].map((i) => { const a = (i / 8) * Math.PI * 2;
        return <Box key={'sj'+i} p={[-0.85 + Math.sin(a) * 0.5, 0.3, 7.0 + Math.cos(a) * 0.5]} s={[0.035, 0.56, 0.035]} c="#575046" />; })}
      <Disc p={[-0.85, 0.66, 7.0]} r={0.42} c="#1d3448" />
      <Disc p={[-0.85, 0.675, 7.0]} r={0.36} c="#3a8ec4" />
      <Disc p={[-0.97, 0.685, 7.08]} r={0.13} c="#a8dcf4" o={0.8} />
      {/* tiang + atap + kerekan */}
      <Box p={[-1.42, 0.85, 7.0]} s={[0.09, 1.7, 0.09]} c="#6e4c2e" />
      <Box p={[-0.28, 0.85, 7.0]} s={[0.09, 1.7, 0.09]} c="#6e4c2e" />
      <Cyl p={[-0.85, 1.52, 7.0]} rt={0.055} rb={0.055} h={1.2} c="#8a6238" r={[0, 0, Math.PI / 2]} />
      <Box p={[-1.14, 1.88, 7.0]} s={[0.85, 0.07, 0.95]} c="#b84e2e" r={[0, 0, 0.55]} />
      <Box p={[-0.56, 1.88, 7.0]} s={[0.85, 0.07, 0.95]} c="#a8432a" r={[0, 0, -0.55]} />
      {/* riak air sumur hidup */}
      {[0, 1].map((i) => { const u = ((f * 0.9 + i * 26) % 52) / 52;
        return <Disc key={'rk' + i} p={[-0.85, 0.688, 7.0]} r={0.08 + u * 0.3} c="#cfeaf8" o={0.5 * (1 - u)} />; })}
      {/* tali + timba (s9: ember turun napak tanah di bibir sumur, tali kerekan ke ember) */}
      {!timbaDown && <>
        <Cyl p={[-0.85 + sway / 2, 1.26, 7.0]} rt={0.014} rb={0.014} h={0.52} c="#d8c8a8" r={[0, 0, sway]} />
        <group position={[-0.85 + sway, 0.96, 7.0]}>
          <Cyl p={[0, 0, 0]} rt={0.15} rb={0.115} h={0.23} c="#5a7d8f" seg={16} />
          <Disc p={[0, 0.135, 0]} r={0.15} c="#7fc4e8" />
        </group>
      </>}
      {timbaDown && <Cyl p={[-0.785, 0.96, 7.33]} rt={0.015} rb={0.015} h={1.28} c="#d8c8a8" r={[-0.49, 0, 0.1]} />}
      {/* ember cadangan + gayung di samping sumur */}
      <Cyl p={[-1.52, 0.17, 7.42]} rt={0.2} rb={0.15} h={0.34} c="#2f6f9f" seg={16} />
      <Disc p={[-1.52, 0.35, 7.42]} r={0.18} c="#a8dcf4" />
    </group>
  );
};

// pompa Pak RT + filter + tuas (bergerak saat s6)
const Pompa: React.FC<{ f: number; pumping: boolean; stream: string | null }> = ({ f, pumping, stream }) => {
  const lever = pumping ? Math.sin(f / 3.2) * 0.5 : 0.28;
  return (
    <group>
      <Disc p={[0.88, 0.015, 7.0]} r={0.62} c="#9a8a72" />
      <Box p={[0.88, 0.09, 7.0]} s={[0.78, 0.18, 0.68]} c="#a8a29a" />
      <Box p={[0.88, 0.48, 7.0]} s={[0.44, 0.62, 0.42]} c="#1f7a6e" />
      <Box p={[0.88, 0.82, 7.0]} s={[0.5, 0.1, 0.48]} c="#175e54" />
      <Cyl p={[0.72, 1.06, 7.0]} rt={0.07} rb={0.07} h={0.42} c="#2a8a7c" />
      {/* corong ke kiri */}
      <Cyl p={[0.52, 1.22, 7.0]} rt={0.045} rb={0.045} h={0.42} c="#3a4a52" r={[0, 0, Math.PI / 2]} />
      <Cyl p={[0.33, 1.12, 7.0]} rt={0.04} rb={0.05} h={0.2} c="#3a4a52" />
      {stream && <Cyl p={[0.33, 0.72, 7.0]} rt={0.026} rb={0.034} h={0.62} c={stream} seg={10} />}
      {/* tuas pompa */}
      <group position={[1.02, 1.18, 7.0]} rotation={[0, 0, lever]}>
        <Box p={[0.3, 0, 0]} s={[0.62, 0.055, 0.055]} c="#c8432a" />
        <Sph p={[0.62, 0, 0]} s={[0.06, 0.06, 0.06]} c="#7a2a1a" />
      </group>
      {/* filter tabung putih-biru + pipa */}
      <Cyl p={[1.3, 0.32, 7.18]} rt={0.12} rb={0.12} h={0.64} c="#eef3f6" seg={16} />
      <Cyl p={[1.3, 0.32, 7.18]} rt={0.125} rb={0.125} h={0.18} c="#2f6f9f" seg={16} />
      <Cyl p={[1.3, 0.68, 7.18]} rt={0.13} rb={0.13} h={0.08} c="#33507a" seg={16} />
      {/* meteran tekanan */}
      <Cyl p={[0.88, 0.66, 7.23]} rt={0.09} rb={0.09} h={0.04} c="#f4f6f8" r={[Math.PI / 2, 0, 0]} seg={18} />
      <Box p={[0.88, 0.66, 7.26]} s={[0.02, 0.13, 0.01]} c="#c8432a" r={[0, 0, pumping ? Math.sin(f / 3) * 0.7 : 0.5]} />
    </group>
  );
};

const Ember: React.FC<{ p: V3; body: string; water: string }> = ({ p, body, water }) => (
  <group position={p}>
    <Cyl p={[0, 0.19, 0]} rt={0.23} rb={0.17} h={0.38} c={body} seg={18} />
    <Disc p={[0, 0.39, 0]} r={0.21} c={water} />
    <Disc p={[-0.07, 0.4, 0.05]} r={0.08} c="#ffffff" o={0.45} />
  </group>
);

const Kampung: React.FC<{ f: number; sky: SkyKind; pumping: boolean; stream: string | null; timbaDown?: boolean }> = ({ f, sky, pumping, stream, timbaDown }) => {
  const skyM = useMemo(() => new THREE.MeshBasicMaterial({ map: skyTex(sky) }), [sky]);
  const groundC = sky === 'malam' ? '#24522e' : sky === 'hujan' ? '#35703d' : '#3da33d';
  const grass = useMemo(() => Array.from({ length: 110 }, (_, i) => ({
    x: -2.6 + hash(i + 11) * 5.2, z: 6.25 + hash(i + 41) * 2.1, s: 0.7 + hash(i + 71) * 0.9, c: i % 3 ? '#3f8a3e' : '#5cb85a',
  })), []);
  const flowers = useMemo(() => Array.from({ length: 26 }, (_, i) => ({
    x: -2.4 + hash(i + 101) * 4.8, z: 6.4 + hash(i + 131) * 1.8, c: ['#f28ab8', '#ffd97a', '#ffffff', '#e86a5a'][i % 4],
  })), []);
  return (
    <group>
      <mesh material={skyM} position={[0, 2.3, 4.55]}><planeGeometry args={[10, 6.25]} /></mesh>
      {/* tanah rumput + jalan tanah */}
      <Box p={[0, -0.03, 8.7]} s={[12, 0.06, 9.2]} c={groundC} />
      <Disc p={[0, 0.012, 7.5]} r={1.62} c={sky === 'hujan' ? '#6e5f4a' : '#a8845c'} />
      {/* batu pijakan */}
      {[[-1.3, 8.15], [-0.75, 7.95], [-0.18, 8.2], [0.42, 7.98], [1.0, 8.22], [1.55, 8.0]].map(([x, z], i) =>
        <Cyl key={i} p={[x, 0.035, z]} rt={0.24 - (i % 2) * 0.04} rb={0.27 - (i % 2) * 0.04} h={0.07} c="#b8b2a4" seg={9} />)}
      {/* rumah kiri atap merah + rumah kanan */}
      <House x={-1.72} z={5.72} w={1.9} roof="#c8432a" wall="#f4ead6" glowWin={sky !== 'siang'} />
      <House x={1.86} z={5.82} w={1.7} roof="#a8542e" wall="#eef0e4" glowWin={sky === 'malam' || sky === 'subuh' || sky === 'senja'} />
      <Gazebo x={-2.05} z={6.55} f={f} />
      {/* pagar bambu */}
      {Array.from({ length: 27 }, (_, i) => -2.35 + i * 0.18).map((x, i) =>
        Math.abs(x) < 0.28 ? null :
        <Cyl key={i} p={[x, 0.38 + (i % 3) * 0.02, 6.18]} rt={0.032} rb={0.032} h={0.78} c={i % 2 ? '#c8a868' : '#b89858'} seg={8} />)}
      <Cyl p={[-1.32, 0.58, 6.14]} rt={0.028} rb={0.028} h={2.1} c="#a8884e" r={[0, 0, Math.PI / 2]} seg={8} />
      <Cyl p={[1.32, 0.58, 6.14]} rt={0.028} rb={0.028} h={2.1} c="#a8884e" r={[0, 0, Math.PI / 2]} seg={8} />
      {/* pohon besar kiri + palem kanan */}
      <Cyl p={[2.28, 0.75, 6.5]} rt={0.09} rb={0.14} h={1.5} c="#6e4c2e" r={[0, 0, 0.1]} />
      <Sph p={[2.2, 1.85, 6.5]} s={[0.62, 0.55, 0.55]} c="#2f7d3a" />
      <Sph p={[1.78, 1.55, 6.42]} s={[0.42, 0.38, 0.4]} c="#3f9a4a" />
      <Sph p={[2.62, 1.6, 6.58]} s={[0.4, 0.36, 0.38]} c="#357f3e" />
      <group position={[-2.42, 0, 6.05]}>
        <Cyl p={[0.08, 0.95, 0]} rt={0.055} rb={0.085} h={1.95} c="#8a7a5a" r={[0, 0, -0.09]} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return <Box key={i} p={[0.17 + Math.cos(a) * 0.42, 2.02 - Math.abs(Math.sin(a)) * 0.1, Math.sin(a) * 0.42]}
            s={[0.95, 0.035, 0.16]} c={i % 2 ? '#2f7d3a' : '#3f9a4a'} r={[Math.sin(a) * 0.5, -a, -0.42]} />;
        })}
      </group>
      {/* rumput + bunga */}
      {grass.map((g2, i) => <Cyl key={'g' + i} p={[g2.x, 0.045 * g2.s, g2.z]} rt={0.004} rb={0.034 * g2.s} h={0.1 * g2.s} c={g2.c} seg={6} />)}
      {flowers.map((fl, i) => <Sph key={'fl' + i} p={[fl.x, 0.09, fl.z]} s={[0.04, 0.04, 0.04]} c={fl.c} />)}
      {/* teras rumah kiri: atap + tiang + lantai + lampu menyala (tempat berteduh s4) */}
      <Box p={[-1.15, 0.05, 6.2]} s={[2.7, 0.1, 1.15]} c="#9a7a5c" />
      <Box p={[-1.15, 1.82, 6.12]} s={[2.85, 0.08, 1.3]} c="#a8432a" r={[0.16, 0, 0]} />
      <Box p={[-1.15, 1.72, 6.72]} s={[2.85, 0.09, 0.07]} c="#7a3520" />
      {[-2.42, 0.12].map((x, i) => <Cyl key={'tp' + i} p={[x, 0.9, 6.62]} rt={0.045} rb={0.045} h={1.72} c="#6e4c2e" />)}
      <Sph p={[-1.15, 1.58, 6.45]} s={[0.075, 0.09, 0.075]} c="#ffcf7a" />
      <Glow p={[-1.15, 1.58, 6.56]} s={0.85} />
      <Box p={[-2.15, 0.32, 6.25]} s={[0.62, 0.07, 0.34]} c="#7a5636" />
      <Box p={[-2.38, 0.16, 6.25]} s={[0.07, 0.32, 0.3]} c="#6e4c2e" />
      <Box p={[-1.92, 0.16, 6.25]} s={[0.07, 0.32, 0.3]} c="#6e4c2e" />
      {/* foreground hidup ala referensi: rumput besar, bunga, batu, pot, genangan */}
      {Array.from({ length: 64 }, (_, i) => {
        const x = -2.9 + hash(i + 201) * 5.8, z = 8.55 + hash(i + 231) * 1.4, sc = 0.75 + hash(i + 261) * 0.85;
        return <Cyl key={'fg' + i} p={[x, 0.045 * sc, z]} rt={0.004} rb={0.032 * sc} h={0.1 * sc} c={i % 3 ? '#357f36' : '#4da34e'} seg={6} />;
      })}
      {Array.from({ length: 22 }, (_, i) => (
        <Sph key={'fb' + i} p={[-2.7 + hash(i + 301) * 5.4, 0.1, 8.5 + hash(i + 331) * 1.3]} s={[0.034, 0.034, 0.034]} c={['#f28ab8', '#ffd97a', '#ffffff', '#e86a5a'][i % 4]} />
      ))}
      {[[-2.15, 8.65, 0.22], [2.25, 8.7, 0.25], [-1.15, 9.05, 0.2], [1.2, 9.1, 0.23]].map(([x, z, r], i) =>
        <Cyl key={'fbatu' + i} p={[x, 0.05, z]} rt={r} rb={r * 1.12} h={0.1} c="#a89e8e" seg={9} />)}
      <Disc p={[0.55, 0.018, 8.7]} r={0.34} c={sky === 'malam' ? '#33507a' : '#8ec8e8'} o={0.8} />
      <Disc p={[-1.7, 0.018, 8.5]} r={0.26} c={sky === 'malam' ? '#33507a' : '#8ec8e8'} o={0.7} />
      {[[-2.55, 8.3], [2.6, 8.35]].map(([x, z], i) => (
        <group key={'fpot' + i}>
          <Cyl p={[x, 0.19, z]} rt={0.2} rb={0.15} h={0.38} c="#a8542e" seg={14} />
          <Sph p={[x, 0.55, z]} s={[0.3, 0.27, 0.3]} c="#2f7d3a" />
          <Sph p={[x + 0.16, 0.44, z + 0.08]} s={[0.19, 0.17, 0.19]} c="#3f9a4a" />
        </group>
      ))}
      {/* lampu kampung menyala kanan */}
      <Cyl p={[2.02, 0.95, 7.55]} rt={0.04} rb={0.05} h={1.9} c="#4a3c30" />
      <Sph p={[2.02, 1.98, 7.55]} s={[0.1, 0.12, 0.1]} c="#ffdf9a" />
      <Glow p={[2.02, 1.98, 7.68]} s={1.05} />
      <Sumur f={f} timbaDown={timbaDown} />
      <Pompa f={f} pumping={pumping} stream={stream} />
    </group>
  );
};

// garam jatuh dari tangan Raka ke mulut sumur (deterministik)
const SaltFall: React.FC<{ f: number; from: V3 }> = ({ f, from }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffffff' }), []);
  return <>{Array.from({ length: 38 }, (_, i) => {
    const u = ((f * 1.7 + i * 13.7) % 30) / 30;
    const x = from[0] + (-0.85 - from[0]) * u + (hash(i + 3) - 0.5) * 0.16 * u;
    const y = from[1] + (0.7 - from[1]) * u * u + Math.sin(u * Math.PI) * 0.12;
    const z = from[2] + (7.05 - from[2]) * u + (hash(i + 23) - 0.5) * 0.12;
    const s = 0.024 + hash(i + 7) * 0.02;
    return <mesh key={i} material={m} position={[x, y, z]} rotation={[f / 9 + i, i, 0]}><boxGeometry args={[s, s, s]} /></mesh>;
  })}</>;
};
// hujan deras s4
const Rain: React.FC<{ f: number }> = ({ f }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#cfe4f2', transparent: true, opacity: 0.75 }), []);
  return <group>
    {Array.from({ length: 150 }, (_, i) => {
      const x = -0.95 + hash(i + 51) * 3.8, z = 6.9 + hash(i + 81) * 2.1;
      const y = 3.1 - (((f * 0.16 + hash(i + 91) * 3.1) % 3.1));
      return <mesh key={i} material={m} position={[x + y * 0.08, y, z]} rotation={[0, 0, 0.22]}><boxGeometry args={[0.012, 0.17, 0.012]} /></mesh>;
    })}
    {[[-1.2, 7.7, 0.42], [0.15, 8.05, 0.55], [1.25, 7.75, 0.46], [-0.4, 7.35, 0.34], [0.85, 8.3, 0.4], [0.55, 8.9, 0.52]].map(([x, z, r], i) =>
      <Disc key={'p' + i} p={[x, 0.02, z]} r={r} c="#6e8aa2" o={0.85} />)}
    {/* cipratan di tanah + tetesan dari ujung atap teras */}
    {Array.from({ length: 36 }, (_, i) => {
      const u = ((f * 2.2 + i * 7.3) % 12) / 12;
      return <Disc key={'sp' + i} p={[-0.1 + hash(i + 401) * 2.8, 0.025, 6.9 + hash(i + 431) * 2.1]} r={0.03 + u * 0.09} c="#d8ecf8" o={0.75 * (1 - u)} />;
    })}
    {Array.from({ length: 16 }, (_, i) => {
      const y = 1.68 - (((f * 0.09 + hash(i + 501) * 1.68) % 1.68));
      return <mesh key={'dr' + i} material={m} position={[-2.68 + (i % 2) * 1.28 + hash(i + 531) * 0.14, y, 7.08]}><boxGeometry args={[0.014, 0.09, 0.014]} /></mesh>;
    })}
  </group>;
};

const TEX: Record<string, THREE.CanvasTexture> = {};
function props() {
  if (TEX.botol) return TEX;
  TEX.botol = botolTex(); TEX.mangkuk = mangkukTex(); TEX.garam = garamTex();
  TEX.kerak = kerakTex(); TEX.ketel = ketelTex();
  TEX.demo1 = demoTex('1', 'TABUR GARAM', 'segenggam, secukupnya', '#7fe8a8');
  TEX.demo2 = demoTex('2', 'DIAMKAN SEMALAMAN', 'biar keraknya larut', '#8ec8ee');
  TEX.demo3 = demoTex('3', 'TIMBA DI PAGI HARI', 'buang air pertamanya', '#ffd97a');
  return TEX;
}
export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const T = props();
  const pumping = name === 's6' && lf >= 90 && lf < 215;
  const stream = name === 's5' ? '#d98a1e' : pumping ? '#d98a1e' : name === 's3' ? '#7fc4e8' : null;
  // AUDIT PROP (koreksi Edrian 26 Des): semua prop DIPEGANG tangan atau NAPAK tanah (y = h/2).
  // Menabur garam HANYA s1 (hook) + s9 cara 1. Adegan lain tidak ada SaltFall/aksi tabur.
  const slide = (a: number, b: number, t0: number, t1: number) => a + (b - a) * ease(cl((lf - t0) / (t1 - t0)));
  return (
    <group>
      <Kampung f={f} sky={SKY[name]} pumping={pumping} stream={stream} timbaDown={name === 's9'} />
      {name === 's1' && <>
        <SaltFall f={f} from={[-0.74, 0.68, 7.45]} />
        <PlaneTex t={T.garam} p={[-0.02, 0.175, 7.82]} w={0.46} h={0.35} />
        <Chip text="IBU TETANGGA" bg="#4e7d46" pos={[0.42, 1.66, 7.8]} lf={lf} at={10} w={0.76} />
      </>}
      {name === 's2' && <>
        <Chip text="SUMUR TUA KAKEK" bg="#5a6a72" pos={[-0.85, 2.32, 7.1]} lf={lf} at={15} w={0.72} />
        <Chip text="POMPA TERMAHAL" bg="#1f7a6e" pos={[0.88, 1.72, 7.15]} lf={lf} at={120} w={0.7} />
        <PlaneTex t={T.botol} p={[1.24, 0.26, 7.66]} w={0.3} h={0.52} />
      </>}
      {name === 's3' && <>
        {/* mangkuk dipegang Raka jongkok, lalu ditaruh napak tanah saat berdiri — TANPA menabur */}
        <PlaneTex t={T.garam} p={[slide(-0.34, -0.05, 195, 212), slide(0.36, 0.175, 195, 212), 7.78]} w={0.46} h={0.35} />
        <PlaneTex t={T.botol} p={[1.24, 0.26, 7.66]} w={0.3} h={0.52} />
        <Chip text="PAK RT" bg="#7a4a2a" pos={[0.62, 1.72, 7.78]} lf={lf} at={8} w={0.46} />
      </>}
      {name === 's4' && <>
        <Rain f={f} />
        {/* botol obat DIPEGANG Pak RT di teras (act genggam) */}
        <PlaneTex t={T.botol} p={[-1.6, 0.94, 6.84]} w={0.3} h={0.52} rz={0.06} />
      </>}
      {name === 's5' && <>
        <Ember p={[-0.34, 0, 7.78]} body="#2f6f9f" water="#a8dcf4" />
        <Ember p={[0.42, 0, 7.78]} body="#8a4a2a" water="#d98a1e" />
        <Chip text="JERNIH" bg="#2f6f9f" pos={[-0.34, 0.62, 7.85]} lf={lf} at={60} w={0.44} />
        <Chip text="KUNING KARAT" bg="#b84e12" pos={[0.42, 0.62, 7.85]} lf={lf} at={25} w={0.58} />
        <Burst pos={[0.42, 0.55, 7.85]} lf={lf} at={202} s={0.5} />
      </>}
      {name === 's6' && <>
        {/* botol dituang di tangan Pak RT miring di atas pompa, lalu ditaruh napak tanah */}
        <PlaneTex t={T.botol} p={[slide(1.02, 1.24, 85, 102), slide(0.95, 0.26, 85, 102), slide(7.74, 7.66, 85, 102)]}
          w={0.3} h={0.52} rz={lf < 85 ? 1.9 * ease(cl(lf / 40)) : 1.9 * (1 - ease(cl((lf - 85) / 17)))} />
        <Ember p={[0.3, 0, 7.2]} body="#8a4a2a" water="#d98a1e" />
        {lf >= 260 && <Chip text="POMPA MENYERAH" bg="#7a2a1a" pos={[0.45, 1.82, 7.5]} lf={lf} at={260} w={0.68} />}
      </>}
      {name === 's7' && <>
        <Card t={T.kerak} pos={[0, 1.22, 7.12]} w={1.08} h={1.35} lf={lf} at={18} from={[-0.85, 0.8, 7.1]} />
        <PlaneTex t={T.garam} p={[-0.62, 0.16, 7.82]} w={0.42} h={0.32} />
      </>}
      {name === 's8' && <>
        <Card t={T.ketel} pos={[0, 1.2, 7.12]} w={1.18} h={1.25} lf={lf} at={12} />
        <PlaneTex t={T.botol} p={[1.16, 0.24, 7.66]} w={0.28} h={0.48} />
      </>}
      {name === 's9' && <>
        {lf >= 44 && lf < 169 && <SaltFall f={f} from={[-0.8, 0.68, 7.48]} />}
        <PlaneTex t={T.garam} p={[-0.08, 0.175, 7.82]} w={0.46} h={0.35} />
        {/* ember timba NAPAK tanah di bibir sumur + tali kerekan ke ember (di Sumur timbaDown) */}
        <Ember p={[-0.72, 0, 7.66]} body="#4a6a7a" water="#a8dcf4" />
        <Card t={T.demo1} pos={[0, 2.24, 7.3]} w={1.06} h={0.5} lf={lf} at={44} />
        {lf >= 138 && <Card t={T.demo2} pos={[0, 2.24, 7.3]} w={1.06} h={0.5} lf={lf} at={138} />}
        {lf >= 194 && <Card t={T.demo3} pos={[0, 2.24, 7.3]} w={1.06} h={0.5} lf={lf} at={194} />}
      </>}
      {name === 's10' && <>
        {/* mangkuk kosong DIPEGANG Pak RT dua tangan di depan badan (act pegang) */}
        <PlaneTex t={T.mangkuk} p={[0.58, 0.56, 7.76]} w={0.52} h={0.33} />
        <PlaneTex t={T.garam} p={[-0.42, 0.17, 7.84]} w={0.44} h={0.34} />
        <Chip text="MANGKUK KOSONG" bg="#5a6a72" pos={[0.58, 1.58, 7.55]} lf={lf} at={20} w={0.66} />
        {st.fx.cta >= 1 && <Chip text="CERITAIN DI KOMENTAR!" bg="#c8432a" pos={[0, 2.02, 7.35]} lf={lf} at={288} w={0.92} />}
      </>}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
