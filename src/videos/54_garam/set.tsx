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
import { tex, rr, fit, Card, Burst, glowTex, ease, cl } from './kit';
export const AUDIO: { voice: string | null; bed: string | null } = { voice: null, bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- langit per adegan ----------
type SkyKind = 'subuh' | 'siang' | 'hujan' | 'senja' | 'malam' | 'pagi';
const SKY: Record<string, SkyKind> = { s1:'subuh', s2:'siang', s3:'siang', s4:'hujan', s5:'pagi', s6:'senja', s7:'siang', s8:'siang', s9:'subuh', s10:'siang' };
function skyTex(kind: SkyKind) {
  return tex(1024, 640, (g) => {
    const grad = g.createLinearGradient(0, 0, 0, 640);
    const stops: Record<SkyKind, [string, string, string, string]> = {
      subuh: ['#38306e', '#9a5580', '#f58a52', '#ffdf9a'], siang: ['#7fb2cf', '#b4d4e4', '#e2efec', '#f4f2dc'],
      hujan: ['#333d4a', '#4c5866', '#6e7c88', '#98a4ac'], senja: ['#3a2560', '#9a4a72', '#ee7438', '#ffd98a'],
      malam: ['#0a1229', '#16224a', '#26386e', '#3a4f8a'], pagi: ['#82b4d2', '#b8d8e8', '#e6f0ea', '#f8ecc4'],
    };
    const [a, b, c, d] = stops[kind];
    grad.addColorStop(0, a); grad.addColorStop(0.3, b); grad.addColorStop(0.56, c); grad.addColorStop(0.8, d); grad.addColorStop(1, d);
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
      const rg = g.createRadialGradient(sx, sy, 8, sx, sy, 150);
      rg.addColorStop(0, 'rgba(255,230,160,0.95)'); rg.addColorStop(0.25, 'rgba(255,190,100,0.55)'); rg.addColorStop(1, 'rgba(255,170,80,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 1024, 640);
      g.fillStyle = 'rgba(255,238,190,0.9)'; g.beginPath(); g.arc(sx, sy, kind === 'siang' ? 30 : 40, 0, 7); g.fill();
    }
    // awan berlapis painterly: gumpalan puff bertumpuk 3 lapis (bayangan bawah, badan, highlight atas),
    // dasar rata lembut — bukan oval tunggal.
    const cloudTones = kind === 'hujan' ? ['rgba(46,56,68,0.92)', 'rgba(66,78,92,0.9)', 'rgba(92,106,120,0.85)']
      : kind === 'malam' ? ['rgba(30,42,78,0.85)', 'rgba(44,60,104,0.8)', 'rgba(64,82,128,0.7)']
      : (kind === 'subuh' || kind === 'senja') ? ['rgba(214,128,128,0.5)', 'rgba(255,190,168,0.55)', 'rgba(255,230,205,0.72)']
      : ['rgba(168,196,216,0.32)', 'rgba(240,248,252,0.72)', 'rgba(255,255,255,0.9)'];
    for (let i = 0; i < 6; i++) {
      const cx0 = 70 + hash(i + 31) * 880, cy0 = 74 + hash(i + 57) * (kind === 'hujan' ? 90 : 150);
      const w = 90 + hash(i + 3) * 110, puffs = 9;
      // lapis 0: bayangan dasar (puff lebar rendah), lapis 1: badan, lapis 2: highlight puff kecil di atas
      for (let li = 0; li < 3; li++) {
        g.fillStyle = cloudTones[li];
        for (let k = 0; k < puffs; k++) {
          const u = k / (puffs - 1) - 0.5;
          const px = cx0 + u * w * 0.82 + (hash(i * 13 + k + li * 7) - 0.5) * 12;
          const arch = Math.cos(u * Math.PI * 0.92);
          const pr = (w * 0.19) * (0.62 + arch * 0.68) * (1 - li * 0.16);
          const py = cy0 + (1 - arch) * w * 0.1 - li * pr * 0.42 + (hash(i * 7 + k * 3 + li) - 0.5) * 8;
          g.beginPath(); g.ellipse(px, py, pr, pr * (li === 0 ? 0.52 : 0.72), 0, 0, 7); g.fill();
        }
      }
    }
    // bukit jauh + siluet palem
    g.fillStyle = kind === 'malam' ? '#16223f' : kind === 'hujan' ? '#46525a' : '#4a7a52';
    g.beginPath(); g.moveTo(0, 640);
    for (let x = 0; x <= 1024; x += 64) g.lineTo(x, 520 - Math.sin(x / 170) * 46 - hash(x) * 22);
    g.lineTo(1024, 640); g.closePath(); g.fill();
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
const Box: React.FC<{ p: V3; s: V3; c: string; r?: [number, number, number]; noink?: boolean }> = ({ p, s, c, r, noink }) => {
  const m = useMemo(() => M(c), [c]);
  return <mesh material={m} position={p} rotation={r} layers={noink ? 3 : 0} castShadow receiveShadow><boxGeometry args={s} /></mesh>;
};
const Cyl: React.FC<{ p: V3; rt: number; rb: number; h: number; c: string; r?: [number, number, number]; seg?: number; noink?: boolean }> =
  ({ p, rt, rb, h, c, r, seg = 20, noink }) => {
    const m = useMemo(() => M(c), [c]);
    return <mesh material={m} position={p} rotation={r} layers={noink ? 3 : 0} castShadow receiveShadow><cylinderGeometry args={[rt, rb, h, seg]} /></mesh>;
  };
const leafTexCache: Record<string, THREE.CanvasTexture> = {};
const leafTex = (base: string) => leafTexCache[base] ??= tex(256, 256, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  // dabs daun painterly kontras: gelap dalam, mid, highlight kuning-hijau di pucuk — bukan wash rata
  for (let i = 0; i < 760; i++) {
    const x = hash(i + 17) * 256, y = hash(i + 43) * 256, r = 4 + hash(i + 71) * 10;
    g.fillStyle = ['rgba(6,30,12,0.5)', 'rgba(38,96,40,0.42)', 'rgba(96,164,72,0.34)', 'rgba(16,58,24,0.5)', 'rgba(196,226,138,0.22)', 'rgba(140,198,96,0.3)'][i % 6];
    g.save(); g.translate(x, y); g.rotate(hash(i + 97) * 3.14);
    g.beginPath(); g.ellipse(0, 0, r, r * 0.42, 0, 0, 7); g.fill(); g.restore();
  }
  for (let i = 0; i < 130; i++) { // titik cahaya daun kecil
    g.fillStyle = 'rgba(232,246,180,0.28)';
    g.beginPath(); g.arc(hash(i + 211) * 256, hash(i + 241) * 256, 1.6 + hash(i + 271) * 2.6, 0, 7); g.fill();
  }
});
const Sph: React.FC<{ p: V3; s: V3; c: string; r?: [number, number, number]; noink?: boolean; seg?: number }> = ({ p, s, c, r, noink, seg = 20 }) => {
  const green = ['#1', '#2', '#3'].includes(c.slice(0, 2)) && parseInt(c.slice(3, 5), 16) > parseInt(c.slice(1, 3), 16);
  const m = useMemo(() => green ? lookToon({ map: leafTex(c), color: '#b4c8ac' }) : M(c), [c, green]);
  return <mesh material={m} position={p} scale={s} rotation={r} layers={noink ? 3 : 0} castShadow><sphereGeometry args={[1, seg, Math.max(8, Math.round(seg * 0.7))]} /></mesh>;
};
const Disc: React.FC<{ p: V3; r: number; c: string; o?: number }> = ({ p, r, c, o = 1 }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o }), [c, o]);
  return <mesh material={m} position={p} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[r, 28]} /></mesh>;
};
const Glow: React.FC<{ p: V3; s: number }> = ({ p, s }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ map: glowTex(), transparent: true, alphaTest: 0.02, depthWrite: false }), []);
  return <mesh material={m} position={p}><planeGeometry args={[s, s]} /></mesh>;
};
const PlaneTex: React.FC<{ t: THREE.CanvasTexture; p: V3; w: number; h: number; rz?: number; flip?: boolean; soft?: boolean }> = ({ t, p, w, h, rz = 0, flip, soft }) => {
  // soft (kartu foreground v16): alphaTest rendah agar taper organik benar-benar memudar —
  // alphaTest 0.5 mengubah gradien jadi tepi potong lurus (kotak terlihat di v15)
  const m = useMemo(() => new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: soft ? 0.06 : 0.5, depthWrite: !soft, side: THREE.DoubleSide }), [t, soft]);
  return <mesh material={m} position={p} rotation={[0, flip ? Math.PI : 0, rz]}><planeGeometry args={[w, h]} /></mesh>;
};
// Foreground sudut bawah (v9): rumpun rumput+daun+bunga painterly di kartu alpha, mengisi sudut
// bawah frame yang kosong. Bilah melengkung taper, daun lebar, bunga berlapis — deterministik.
const fgTex = () => tex(640, 560, (g) => {
  g.clearRect(0, 0, 640, 560);
  // gundukan dasar ORGANIK (v16): hump terpisah condong sisi luar, dasar tiap hump beda
  // kedalaman, alpha lebih ringan — bukan pita gelap kontinu kepotong tepi kartu (kotak v15)
  for (let i = 0; i < 22; i++) {
    const hx = 8 + Math.pow(hash(i + 11), 1.7) * 520, hy = 458 + hash(i + 31) * 64;
    g.fillStyle = i % 2 ? 'rgba(30,76,36,0.72)' : 'rgba(44,98,46,0.66)';
    g.beginPath(); g.ellipse(hx, hy, 34 + hash(i + 51) * 54, 20 + hash(i + 71) * 25, 0, 0, 7); g.fill();
  }
  // daun lebar painterly: kerapatan & tinggi menurun ke sisi dalam (taper dari penempatan,
  // bukan cuma dihapus) sehingga siluet pecah alami
  for (let i = 0; i < 72; i++) {
    const x = 14 + Math.pow(hash(i + 101), 1.35) * 604;
    const y = 542 - hash(i + 131) * 112 - (x / 640) * 46;
    const len = (38 + hash(i + 161) * 68) * (1.08 - (x / 640) * 0.45);   // gate9: daun foreground dipendekkan ~45%
    const lean = (hash(i + 191) - 0.5) * 1.5, wdt = 9 + hash(i + 221) * 11;
    g.fillStyle = ['#1a4f24', '#256832', '#327a3c', '#478c44', '#205a2c'][i % 5];
    g.save(); g.translate(x, y); g.rotate(lean);
    g.beginPath(); g.moveTo(0, 0);
    g.quadraticCurveTo(wdt, -len * 0.55, (hash(i + 251) - 0.5) * 26, -len);
    g.quadraticCurveTo(-wdt, -len * 0.55, 0, 0); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(214,240,170,0.35)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, -6); g.quadraticCurveTo(2, -len * 0.55, (hash(i + 251) - 0.5) * 20, -len + 8); g.stroke();
    g.restore();
  }
  // bilah rumput TAPER melengkung (bentuk daun runcing, bukan garis tebal tumpul)
  for (let i = 0; i < 235; i++) {
    const x = 10 + Math.pow(hash(i + 301), 1.35) * 618;
    const y = 550 - hash(i + 331) * 66 - (x / 640) * 54;
    const len = (42 + hash(i + 361) * 104) * (1.1 - (x / 640) * 0.48);   // gate9: bilah rumput dipendekkan ~50% (bukan raksasa)
    const bend = (hash(i + 391) - 0.5) * 110, wdt = 3.5 + hash(i + 421) * 4;
    g.fillStyle = ['#256832', '#327a3c', '#478c44', '#1a4f24', '#57a24c'][i % 5];
    g.beginPath(); g.moveTo(x - wdt, y);
    g.quadraticCurveTo(x + bend * 0.32 - wdt * 0.4, y - len * 0.62, x + bend, y - len);
    g.quadraticCurveTo(x + bend * 0.32 + wdt * 0.4, y - len * 0.62, x + wdt, y);
    g.closePath(); g.fill();
  }
  // bunga foreground: kelopak berlapis + pusat, ukuran besar terbaca di sudut frame
  const flower = (x: number, y: number, r: number, petal: string, petal2: string) => {
    g.strokeStyle = '#2c7434'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, 556);
    g.quadraticCurveTo(x + 14, (y + 556) / 2, x, y + r * 0.5); g.stroke();
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * Math.PI * 2 + x * 0.01;
      g.fillStyle = k % 2 ? petal : petal2;
      g.beginPath(); g.ellipse(x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, r * 0.42, a, 0, 7); g.fill();
    }
    g.fillStyle = '#f2b234'; g.beginPath(); g.arc(x, y, r * 0.42, 0, 7); g.fill();
    g.fillStyle = '#c87a1e'; g.beginPath(); g.arc(x - r * 0.12, y - r * 0.1, r * 0.18, 0, 7); g.fill();
  };
  // bunga besar di sisi luar, makin kecil & jarang ke sisi dalam (ikut taper organik)
  flower(80, 440, 15, '#f9c4d4', '#f4a9c0'); flower(198, 480, 13, '#ffffff', '#f6e8ee');
  flower(316, 462, 13, '#ffd97a', '#f2b234'); flower(424, 492, 10, '#f28a7a', '#e86a5a');
  flower(516, 478, 8, '#f9c4d4', '#ffffff'); flower(142, 512, 11, '#ffd97a', '#fff3c4');
  flower(264, 522, 9, '#ffffff', '#f7a8c4');
  for (let i = 0; i < 30; i++) {   // kuncup/titik bunga kecil (sebelum taper)
    g.fillStyle = ['#f7a8c4', '#ffd97a', '#ffffff'][i % 3];
    g.beginPath(); g.arc(24 + Math.pow(hash(i + 501), 1.5) * 520, 360 + hash(i + 531) * 160, 4 + hash(i + 561) * 5, 0, 7); g.fill();
  }
  // TAPER ORGANIK (v16): blob hapus radial di sepanjang batas tak beraturan — sisi dalam,
  // dasar, dan pucuk — TANPA gradien/persegi lurus sama sekali, jadi tidak ada tepi kotak
  g.globalCompositeOperation = 'destination-out';
  const erase = (x: number, y: number, r: number, a: number) => {
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(0.62, `rgba(0,0,0,${a * 0.55})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  };
  // jumlah/alpha dijaga kecil: destination-out menumpuk multiplikatif (95 blob = kartu hilang)
  for (let i = 0; i < 26; i++) { // sisi dalam: batas bergelombang, makin kanan makin terhapus
    const y = hash(i + 601) * 560;
    const bx = 565 + Math.sin(y * 0.011 + 1.3) * 52 + (hash(i + 631) - 0.5) * 84;
    erase(bx + hash(i + 661) * 170, y, 55 + hash(i + 691) * 62, 0.38 + hash(i + 721) * 0.34);
  }
  for (let i = 0; i < 26; i++) // dasar: celah acak antar hump -> tepi bawah bergelombang
    erase(hash(i + 751) * 640, 566 + hash(i + 781) * 36, 26 + hash(i + 811) * 38, 0.42 + hash(i + 841) * 0.36);
  for (let i = 0; i < 16; i++) // pucuk: tipiskan acak, bukan garis horizontal
    erase(hash(i + 871) * 640, hash(i + 901) * 130, 34 + hash(i + 931) * 60, 0.24 + hash(i + 961) * 0.26);
  g.globalCompositeOperation = 'source-over';
});

// ---------- tekstur bangunan premium2d (genteng, dinding, kayu) deterministik ----------
const tileTex = (base: string, dark: string, light: string) => tex(512, 512, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  const rows = 7, rh = 512 / rows, tw = 64;
  for (let r = 0; r < rows; r++) {
    const y = r * rh, off = r % 2 ? tw / 2 : 0;
    for (let x = -tw; x < 512 + tw; x += tw) {
      const grad = g.createLinearGradient(x + off, y, x + off + tw, y);
      grad.addColorStop(0, dark); grad.addColorStop(0.35, light); grad.addColorStop(0.62, base); grad.addColorStop(1, dark);
      g.fillStyle = grad;
      g.beginPath(); g.moveTo(x + off + 3, y + 4); g.lineTo(x + off + tw - 3, y + 4);
      g.lineTo(x + off + tw - 6, y + rh - 2); g.quadraticCurveTo(x + off + tw / 2, y + rh + 10, x + off + 6, y + rh - 2);
      g.closePath(); g.fill();
      g.strokeStyle = 'rgba(70,24,12,0.55)'; g.lineWidth = 3; g.stroke();
      const tv = hash(r * 37 + x * 0.13);
      g.fillStyle = tv > 0.66 ? 'rgba(255,180,130,0.16)' : tv < 0.33 ? 'rgba(40,14,8,0.18)' : 'rgba(0,0,0,0)';
      g.fillRect(x + off + 4, y + 5, tw - 8, rh - 9);
    }
    g.fillStyle = 'rgba(46,26,18,0.62)'; g.fillRect(0, y + rh - 8, 512, 8);
    g.fillStyle = 'rgba(255,190,140,0.28)'; g.fillRect(0, y + 3, 512, 4);
  }
  g.fillStyle = 'rgba(118,104,92,0.22)'; g.fillRect(0, 0, 512, 512); // wash abu-cokelat: genteng siang tidak jenuh
});
const wallTex = (base: string, shade: string) => tex(512, 512, (g) => {
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, base); grad.addColorStop(0.75, base); grad.addColorStop(1, shade);
  g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { // plester halus
    g.fillStyle = i % 2 ? 'rgba(180,140,100,0.07)' : 'rgba(255,255,255,0.09)';
    g.beginPath(); g.arc(hash(i + 31) * 512, hash(i + 61) * 512, 2 + hash(i + 91) * 7, 0, 7); g.fill();
  }
  g.fillStyle = 'rgba(140,105,75,0.16)'; g.fillRect(0, 486, 512, 26);
});
const woodTex = () => tex(256, 256, (g) => {
  g.fillStyle = '#7a5230'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 46; i++) {
    g.strokeStyle = i % 2 ? 'rgba(60,36,18,0.5)' : 'rgba(180,130,80,0.45)'; g.lineWidth = 2 + hash(i + 7) * 3;
    const y = hash(i + 17) * 256; g.beginPath(); g.moveTo(0, y);
    g.bezierCurveTo(80, y + (hash(i + 27) - 0.5) * 14, 170, y + (hash(i + 37) - 0.5) * 14, 256, y); g.stroke();
  }
});
const TexBox: React.FC<{ p: V3; s: V3; t: THREE.CanvasTexture; r?: [number, number, number] }> = ({ p, s, t, r }) => {
  const m = useMemo(() => lookToon({ map: t }), [t]);
  return <mesh material={m} position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s} /></mesh>;
};
const TexCyl: React.FC<{ p: V3; rt: number; rb: number; h: number; t: THREE.CanvasTexture; seg?: number; noink?: boolean }> =
  ({ p, rt, rb, h, t, seg = 36, noink }) => {
    const m = useMemo(() => lookToon({ map: t }), [t]);
    return <mesh material={m} position={p} layers={noink ? 3 : 0} castShadow receiveShadow><cylinderGeometry args={[rt, rb, h, seg]} /></mesh>;
  };
// Batu sumur per-blok (v9): 4 baris x 8 blok melingkar, offset selang-seling, tiap blok beda shade,
// mortar gelap, highlight tepi atas + bayangan bawah per blok, bintik, retak rambut, lumut di baris bawah.
const stoneTex = () => {
  const t = tex(1024, 512, (g) => {
    g.fillStyle = '#57493c'; g.fillRect(0, 0, 1024, 512);   // mortar
    const rows = 4, cols = 8, bw = 1024 / cols, bh = 512 / rows;
    const shades = ['#9c8f7c', '#8f8271', '#a79a86', '#867763', '#94876f', '#7e7264', '#a09480', '#8a7c68'];
    for (let r = 0; r < rows; r++) {
      const off = r % 2 ? bw / 2 : 0;
      for (let c = -1; c < cols + 1; c++) {
        const x = c * bw + off, y = r * bh, idx = ((r * 13 + c * 7) % 8 + 8) % 8;
        const grad = g.createLinearGradient(x, y, x, y + bh);
        grad.addColorStop(0, shades[(idx + 2) % 8]); grad.addColorStop(0.55, shades[idx]); grad.addColorStop(1, shades[(idx + 5) % 8]);
        g.fillStyle = grad; rr(g, x + 5, y + 5, bw - 10, bh - 10, 16); g.fill();
        g.strokeStyle = 'rgba(46,36,28,0.75)'; g.lineWidth = 4; rr(g, x + 5, y + 5, bw - 10, bh - 10, 16); g.stroke();
        g.strokeStyle = 'rgba(255,246,226,0.5)'; g.lineWidth = 5;   // highlight tepi atas blok
        g.beginPath(); g.moveTo(x + 16, y + 11); g.lineTo(x + bw - 16, y + 11); g.stroke();
        g.fillStyle = 'rgba(40,30,22,0.34)'; g.fillRect(x + 10, y + bh - 17, bw - 20, 9);   // bayangan bawah blok
        for (let i = 0; i < 46; i++) {   // bintik batu
          const px = x + 12 + hash(r * 101 + c * 37 + i * 3.1) * (bw - 24), py = y + 12 + hash(r * 103 + c * 41 + i * 5.3) * (bh - 24);
          g.fillStyle = i % 3 ? 'rgba(70,58,46,0.28)' : 'rgba(240,230,210,0.3)';
          g.beginPath(); g.arc(px, py, 1.6 + hash(i + r * 7 + c) * 3.4, 0, 7); g.fill();
        }
        if ((r + c) % 3 === 0) {   // retak rambut
          g.strokeStyle = 'rgba(52,42,34,0.55)'; g.lineWidth = 2.4; g.beginPath();
          let px = x + bw * (0.3 + hash(r + c * 3) * 0.4), py = y + 14; g.moveTo(px, py);
          for (let k = 0; k < 4; k++) { px += (hash(r * 9 + c + k * 13) - 0.5) * 34; py += bh / 5; g.lineTo(px, py); }
          g.stroke();
        }
        if (r === rows - 1) {   // lumut + noda besi di baris bawah (dekat tanah/air)
          for (let i = 0; i < 22; i++) {
            g.fillStyle = i % 4 ? 'rgba(74,112,58,0.4)' : 'rgba(168,96,44,0.34)';
            g.beginPath(); g.arc(x + 14 + hash(i * 7.1 + c * 31) * (bw - 28), y + bh - 12 - hash(i * 9.3 + c) * 34, 4 + hash(i + c) * 9, 0, 7); g.fill();
          }
        }
      }
    }
    for (let i = 0; i < 26; i++) {   // garis tetesan air vertikal tipis
      const x = hash(i + 701) * 1024;
      g.fillStyle = 'rgba(60,50,42,0.16)'; g.fillRect(x, hash(i + 731) * 200, 3 + hash(i + 761) * 5, 130 + hash(i + 791) * 240);
    }
  });
  t.wrapS = THREE.RepeatWrapping;
  return t;
};
// segitiga gable dinding bawah atap pelana
const Gable: React.FC<{ p: V3; w: number; h: number; c: string }> = ({ p, w, h, c }) => {
  const geo = useMemo(() => {
    const sh = new THREE.Shape();
    sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(0, h); sh.closePath();
    return new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: false });
  }, [w, h]);
  const m = useMemo(() => M(c), [c]);
  return <mesh material={m} geometry={geo} position={p} castShadow receiveShadow />;
};
// atap pelana genteng: 2 bidang miring bertekstur + bubungan + lisplang
const RoofGable: React.FC<{ x: number; y: number; z: number; w: number; d: number; h: number; base: string; dark: string; light: string }> =
  ({ x, y, z, w, d, h, base, dark, light }) => {
    const t = useMemo(() => tileTex(base, dark, light), [base, dark, light]);
    const slope = Math.sqrt((w / 2) ** 2 + h ** 2), ang = Math.atan2(h, w / 2);
    return (
      <group>
        <TexBox p={[x - w / 4, y + h / 2, z]} s={[slope + 0.14, 0.13, d]} t={t} r={[0, 0, ang]} />
        <TexBox p={[x + w / 4, y + h / 2, z]} s={[slope + 0.14, 0.13, d]} t={t} r={[0, 0, -ang]} />
        <Cyl p={[x, y + h + 0.045, z]} rt={0.07} rb={0.07} h={d + 0.04} c={dark} r={[Math.PI / 2, 0, 0]} seg={12} />
        {[-1, 1].map((s) => (
          <group key={s}>
            <Box p={[x + s * (w / 4), y + h / 2 - 0.075, z + d / 2 + 0.01]} s={[slope + 0.1, 0.045, 0.05]} c="#4a3220" r={[0, 0, -s * ang]} noink />
            <Box p={[x + s * (w / 2 + 0.03), y - 0.02, z]} s={[0.07, 0.1, d]} c="#5f3a20" />
          </group>
        ))}
      </group>
    );
  };

// atap teras miring satu bidang, genteng bertekstur
const TerasRoof: React.FC = () => {
  const t = useMemo(() => tileTex('#8a5741', '#5a382a', '#a87a5e'), []);
  return <TexBox p={[-1.15, 1.82, 6.12]} s={[2.85, 0.07, 1.32]} t={t} r={[0.16, 0, 0]} />;
};

// rumah kampung atap genteng, dinding plester, jendela menyala berbingkai
const House: React.FC<{ x: number; z: number; w: number; roof: string; wall: string; glowWin: boolean }> =
  ({ x, z, w, roof, wall, glowWin }) => {
    const wt = useMemo(() => wallTex(wall, '#d9c4a4'), [wall]);
    const wd = useMemo(() => woodTex(), []);
    return (
    <group>
      <TexBox p={[x, 0.85, z]} s={[w, 1.7, 0.7]} t={wt} />
      {/* fondasi batu + lis dinding */}
      <Box p={[x, 0.11, z + 0.36]} s={[w + 0.14, 0.22, 0.08]} c="#8a7a68" />
      {[-0.3, 0, 0.3].map((dx, i) => <Box key={'fb' + i} p={[x + dx * w, 0.11, z + 0.41]} s={[0.035, 0.2, 0.02]} c="#655a4e" />)}
      <Box p={[x, 1.66, z + 0.36]} s={[w + 0.1, 0.09, 0.07]} c="#a8825c" />
      {/* gable + atap pelana genteng terakota */}
      <Gable p={[x, 1.7, z + 0.27]} w={w - 0.06} h={0.62} c={wall} />
      <RoofGable x={x} y={1.68} z={z} w={w + 0.42} d={1.08} h={0.66}
        base={roof} dark="#543a2e" light="#8a6a54" />
      {/* pintu kayu berpanel + kusen */}
      <TexBox p={[x, 0.58, z + 0.36]} s={[0.46, 1.16, 0.06]} t={wd} />
      <Box p={[x, 0.58, z + 0.4]} s={[0.34, 0.44, 0.02]} c="#644226" />
      <Box p={[x, 0.24, z + 0.4]} s={[0.34, 0.3, 0.02]} c="#644226" />
      <Box p={[x - 0.26, 0.58, z + 0.37]} s={[0.07, 1.2, 0.07]} c="#4e3018" />
      <Box p={[x + 0.26, 0.58, z + 0.37]} s={[0.07, 1.2, 0.07]} c="#4e3018" />
      <Box p={[x, 1.2, z + 0.37]} s={[0.59, 0.08, 0.07]} c="#4e3018" />
      <Sph p={[x + 0.15, 0.58, z + 0.42]} s={[0.035, 0.035, 0.035]} c="#d8b040" />
      {/* jendela besar berbingkai kayu, 4 kaca menyala, ambang + daun jendela */}
      {[-0.62, 0.62].map((dx, i) => (
        <group key={i}>
          <Box p={[x + dx * w / 1.6, 1.04, z + 0.36]} s={[0.52, 0.66, 0.06]} c="#4e3018" />
          <Box p={[x + dx * w / 1.6, 1.04, z + 0.395]} s={[0.42, 0.56, 0.03]} c={glowWin ? '#ffcf6e' : '#a8d4ec'} />
          <Box p={[x + dx * w / 1.6 - 0.1, 1.17, z + 0.41]} s={[0.17, 0.22, 0.015]} c={glowWin ? '#ffe6a0' : '#d4ecf8'} />
          <Box p={[x + dx * w / 1.6, 1.04, z + 0.42]} s={[0.045, 0.56, 0.02]} c="#4e3018" />
          <Box p={[x + dx * w / 1.6, 1.04, z + 0.42]} s={[0.42, 0.045, 0.02]} c="#4e3018" />
          <Box p={[x + dx * w / 1.6, 0.68, z + 0.42]} s={[0.6, 0.07, 0.12]} c="#6e4c2e" />
          <TexBox p={[x + dx * w / 1.6 - 0.34, 1.04, z + 0.35]} s={[0.13, 0.62, 0.04]} t={wd} />
          <TexBox p={[x + dx * w / 1.6 + 0.34, 1.04, z + 0.35]} s={[0.13, 0.62, 0.04]} t={wd} />
          {glowWin && <Glow p={[x + dx * w / 1.6, 1.04, z + 0.5]} s={0.95} />}
        </group>
      ))}
      {/* pot tanaman depan rumah */}
      <Cyl p={[x - w / 2 + 0.18, 0.14, z + 0.55]} rt={0.13} rb={0.1} h={0.28} c="#a8542e" />
      <Sph p={[x - w / 2 + 0.18, 0.42, z + 0.55]} s={[0.2, 0.16, 0.19]} c="#2c6e34" noink />
    </group>
    );
  };

// gazebo lampu hangat: tiang kayu tebal, balok keliling, atap genteng pelana
const Gazebo: React.FC<{ x: number; z: number; f: number }> = ({ x, z, f }) => {
  const wd = useMemo(() => woodTex(), []);
  return (
  <group>
    <TexBox p={[x, 0.09, z]} s={[1.55, 0.18, 1.15]} t={wd} />
    {[[-0.68, -0.48], [0.68, -0.48], [-0.68, 0.48], [0.68, 0.48]].map(([dx, dz], i) =>
      <Box key={i} p={[x + dx, 0.92, z + dz]} s={[0.11, 1.5, 0.11]} c="#5f4028" />)}
    <Box p={[x, 1.62, z + 0.48]} s={[1.5, 0.1, 0.09]} c="#5f4028" />
    <Box p={[x, 1.62, z - 0.48]} s={[1.5, 0.1, 0.09]} c="#5f4028" />
    <Box p={[x - 0.68, 1.62, z]} s={[0.09, 0.1, 1.05]} c="#5f4028" />
    <Box p={[x + 0.68, 1.62, z]} s={[0.09, 0.1, 1.05]} c="#5f4028" />
    <RoofGable x={x} y={1.66} z={z} w={1.85} d={1.35} h={0.5} base="#6b4636" dark="#453026" light="#8a6a54" />
    <TexBox p={[x, 0.42, z - 0.34]} s={[1.3, 0.09, 0.34]} t={wd} />
    <Box p={[x, 0.72, z - 0.48]} s={[1.3, 0.07, 0.06]} c="#6e4c2e" />
    <Sph p={[x, 1.42 + Math.sin(f / 22) * 0.015, z]} s={[0.09, 0.11, 0.09]} c="#ffcf7a" />
    <Glow p={[x, 1.42, z + 0.12]} s={0.95} />
  </group>
  );
};

// sumur batu beratap + timba bergoyang
const Sumur: React.FC<{ f: number; timbaDown?: boolean }> = ({ f, timbaDown }) => {
  const sway = Math.sin(f / 18) * 0.05;
  const stone = useMemo(() => stoneTex(), []);
  return (
    <group>
      <Disc p={[-0.85, 0.015, 7.0]} r={0.72} c="#8d8172" />
      {/* badan sumur batu per-blok bertekstur (v9) — bukan silinder polos berpita */}
      <TexCyl p={[-0.85, 0.3, 7.0]} rt={0.46} rb={0.52} h={0.6} t={stone} noink />   // gate9: sama, outline badan sumur bocor ke tokoh di depannya
      <Cyl p={[-0.85, 0.055, 7.0]} rt={0.545} rb={0.57} h={0.11} c="#6b5d4f" seg={36} />
      <TexCyl p={[-0.85, 0.62, 7.0]} rt={0.52} rb={0.5} h={0.1} t={stone} noink />   // gate9: outline bibir sumur bocor jadi garis hitam di baju Raka s10
      <Disc p={[-0.85, 0.66, 7.0]} r={0.42} c="#1d3448" />
      <Disc p={[-0.85, 0.675, 7.0]} r={0.36} c="#5a9ec0" />
      <Disc p={[-0.97, 0.685, 7.08]} r={0.13} c="#a8dcf4" o={0.6} />
      {/* rangka kayu sumur: 4 tiang tebal + balok + penyangga diagonal + atap genteng */}
      {[[-1.5, 6.62], [-0.14, 6.62], [-1.5, 7.38], [-0.14, 7.38]].map(([px, pz], i) =>
        <Box key={'tiang' + i} p={[px, 0.92, pz]} s={[0.1, 1.84, 0.1]} c="#5f4028" noink />)}
      <Box p={[-0.82, 1.78, 7.38]} s={[1.46, 0.11, 0.1]} c="#5f4028" noink />
      <Box p={[-0.82, 1.78, 6.62]} s={[1.46, 0.11, 0.1]} c="#5f4028" noink />
      <Box p={[-1.5, 1.78, 7.0]} s={[0.1, 0.11, 0.86]} c="#5f4028" noink />
      <Box p={[-0.14, 1.78, 7.0]} s={[0.1, 0.11, 0.86]} c="#5f4028" noink />
      <Cyl p={[-0.85, 1.52, 7.0]} rt={0.055} rb={0.055} h={1.2} c="#8a6238" r={[0, 0, Math.PI / 2]} />
      <Cyl p={[-1.38, 1.52, 7.0]} rt={0.09} rb={0.09} h={0.07} c="#4e3018" r={[0, 0, Math.PI / 2]} seg={12} />
      <RoofGable x={-0.82} y={1.82} z={7.0} w={1.62} d={1.12} h={0.42} base="#6b4636" dark="#453026" light="#8a6a54" />
      {/* riak air sumur hidup */}
      {[0, 1].map((i) => { const u = ((f * 0.9 + i * 26) % 52) / 52;
        return <Disc key={'rk' + i} p={[-0.85, 0.688, 7.0]} r={0.08 + u * 0.3} c="#cfeaf8" o={0.5 * (1 - u)} />; })}
      {/* tali + timba (s9: ember turun napak tanah di bibir sumur, tali kerekan ke ember) */}
      {!timbaDown && <>
        <Cyl p={[-0.85 + sway / 2, 1.26, 7.0]} rt={0.014} rb={0.014} h={0.52} c="#d8c8a8" r={[0, 0, sway]} />
        <group position={[-0.85 + sway, 0.96, 7.0]}>
          <Cyl p={[0, 0, 0]} rt={0.15} rb={0.115} h={0.23} c="#4a7d9c" seg={16} />
          <Disc p={[0, 0.135, 0]} r={0.15} c="#7fc4e8" />
        </group>
      </>}
      {timbaDown && <Cyl p={[-0.785, 0.96, 7.33]} rt={0.015} rb={0.015} h={1.28} c="#d8c8a8" r={[-0.49, 0, 0.1]} />}
      {/* ember cadangan + gayung di samping sumur */}
      <Cyl p={[-1.52, 0.17, 7.42]} rt={0.2} rb={0.15} h={0.34} c="#4a7d9c" seg={16} />
      <Disc p={[-1.52, 0.35, 7.42]} r={0.18} c="#a8dcf4" />
    </group>
  );
};

// pompa Pak RT + filter + tuas (bergerak saat s6)
const Pompa: React.FC<{ f: number; pumping: boolean; stream: string | null }> = ({ f, pumping, stream }) => {
  const lever = pumping ? -0.15 + Math.sin(f / 3.2) * 0.42 : -0.78;
  return (
    <group>
      <Disc p={[0.88, 0.015, 7.0]} r={0.62} c="#9a8a72" />
      <Box p={[0.9, 0.09, 6.96]} s={[0.72, 0.18, 0.54]} c="#a8a29a" />
      <Box p={[0.88, 0.48, 7.0]} s={[0.44, 0.62, 0.42]} c="#25736a" />
      <Box p={[0.88, 0.82, 7.0]} s={[0.5, 0.1, 0.48]} c="#175e54" />
      <Cyl p={[0.72, 1.06, 7.0]} rt={0.07} rb={0.07} h={0.42} c="#2a8a7c" />
      {/* corong ke kiri */}
      <Cyl p={[0.52, 1.22, 7.0]} rt={0.045} rb={0.045} h={0.42} c="#3a4a52" r={[0, 0, Math.PI / 2]} />
      <Cyl p={[0.33, 1.12, 7.0]} rt={0.04} rb={0.05} h={0.2} c="#3a4a52" />
      {stream && <Cyl p={[0.33, 0.72, 7.0]} rt={0.026} rb={0.034} h={0.62} c={stream} seg={10} />}
      {/* tuas pompa: tiang pivot naik dari badan pompa + poros + lengan tuas berpegangan (tidak melayang) */}
      <Cyl p={[1.04, 1.0, 7.0]} rt={0.04} rb={0.05} h={0.38} c="#175e54" seg={12} />
      <Box p={[0.96, 0.9, 7.0]} s={[0.2, 0.07, 0.09]} c="#175e54" />
      <Cyl p={[1.04, 1.19, 7.0]} rt={0.055} rb={0.055} h={0.1} c="#3a4a52" r={[Math.PI / 2, 0, 0]} seg={14} />
      <group position={[1.04, 1.19, 7.0]} rotation={[0, 0, lever]}>
        <Box p={[0.14, 0, 0]} s={[0.3, 0.045, 0.045]} c="#8a5a3a" />
        <Cyl p={[0.3, 0, 0]} rt={0.032} rb={0.032} h={0.13} c="#5f3428" r={[Math.PI / 2, 0, 0]} seg={10} />
        <Box p={[-0.09, -0.05, 0]} s={[0.16, 0.04, 0.04]} c="#6e4630" r={[0, 0, 0.5]} />
      </group>
      {/* filter tabung putih-biru + pipa */}
      <Cyl p={[1.3, 0.32, 7.18]} rt={0.12} rb={0.12} h={0.64} c="#eef3f6" seg={16} />
      <Cyl p={[1.3, 0.32, 7.18]} rt={0.125} rb={0.125} h={0.18} c="#4a7d9c" seg={16} />
      <Cyl p={[1.3, 0.68, 7.18]} rt={0.13} rb={0.13} h={0.08} c="#33507a" seg={16} />
      <Box p={[0.88, 0.48, 7.215]} s={[0.34, 0.44, 0.02]} c="#1a6a5e" />
      {[0.62, 0.54, 0.46].map((y, i) => <Box key={'vent'+i} p={[0.8, y, 7.23]} s={[0.16, 0.025, 0.015]} c="#124a42" />)}
      <Cyl p={[0.68, 0.24, 7.18]} rt={0.035} rb={0.035} h={0.3} c="#3a4a52" />
      {/* meteran tekanan */}
      <Cyl p={[0.95, 0.72, 7.22]} rt={0.042} rb={0.055} h={0.035} c="#f4ead6" r={[Math.PI / 2, 0, 0]} seg={18} />
      <Box p={[0.95, 0.72, 7.245]} s={[0.011, 0.06, 0.01]} c="#c8432a" r={[0, 0, pumping ? Math.sin(f / 3) * 0.7 : 0.5]} />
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

function groundTex(sky: SkyKind) {
  return tex(1024, 1024, (g) => {
    const base: Record<SkyKind, [string, string, string]> = {
      subuh: ['#7fae4a', '#4d8a38', '#2e6b2e'], senja: ['#86b04e', '#528c3a', '#326e30'],
      siang: ['#84b45c', '#4a8148', '#3d7340'], pagi: ['#84b45c', '#4a8148', '#3d7340'],
      hujan: ['#5d8a52', '#406e3e', '#2c5530'], malam: ['#3d6b42', '#2a5532', '#1c4024'],
    };
    const [a, b, c] = base[sky];
    const grad = g.createLinearGradient(0, 0, 0, 1024);
    grad.addColorStop(0, a); grad.addColorStop(0.5, b); grad.addColorStop(1, c);
    g.fillStyle = grad; g.fillRect(0, 0, 1024, 1024);
    // bercak cahaya hangat + bayangan lembut
    for (let i = 0; i < 46; i++) {
      const x = hash(i + 601) * 1024, y = hash(i + 631) * 1024, r = 60 + hash(i + 661) * 180;
      const rg = g.createRadialGradient(x, y, 4, x, y, r);
      rg.addColorStop(0, i % 2 ? 'rgba(255,230,150,0.1)' : 'rgba(20,70,30,0.1)');
      g.fillStyle = rg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    // helai rumput ribuan (deterministik, seed hash tetap)
    for (let i = 0; i < 3800; i++) {
      const x = hash(i + 701) * 1024, y = hash(i + 731) * 1024, h = 7 + hash(i + 761) * 15;
      g.strokeStyle = ['rgba(52,116,50,0.3)', 'rgba(102,172,78,0.33)', 'rgba(148,204,102,0.28)', 'rgba(42,96,44,0.32)'][i % 4];
      g.lineWidth = 2.2; g.beginPath(); g.moveTo(x, y);
      g.quadraticCurveTo(x + (hash(i + 791) - 0.5) * 7, y - h * 0.6, x + (hash(i + 821) - 0.5) * 12, y - h); g.stroke();
    }
    // bunga kecil tersebar
    for (let i = 0; i < 130; i++) {
      const x = hash(i + 901) * 1024, y = hash(i + 931) * 1024;
      g.fillStyle = ['#f7a8c4', '#ffd97a', '#ffffff', '#f28a7a'][i % 4];
      for (let pt = 0; pt < 5; pt++) { const an = pt / 5 * Math.PI * 2;
        g.beginPath(); g.arc(x + Math.cos(an) * 3.4, y + Math.sin(an) * 3.4, 2.8, 0, 7); g.fill(); }
      g.fillStyle = '#f2b234'; g.beginPath(); g.arc(x, y, 2.2, 0, 7); g.fill();
    }
  });
}

// Kanopi daun painterly TEPI PECAH (v9): TIDAK ada bola inti besar bersiluet mulus (brokoli).
// Inti gelap kecil mundur di belakang + ~54 blob KECIL: isian dalam, cincin tepi berjari-jari acak
// (jari-jari 0.72-1.12r -> tonjolan & lekukan), dan semprotan daun memanjang tangensial di tepi.
// Ukuran blob bervariasi 3x, squash & rotasi acak deterministik, tone ikut ketinggian.
const GREENS = ['#0f2a14', '#143a1c', '#1a4724', '#205a2c', '#286a34', '#327a3c'];
// round (v16, framing): blob BULAT berlapis (sx~sy, lebih banyak & rapat) — daun framing
// kiri-atas v15 terbaca memanjang seperti jari karena sx 1.5x / sy 0.48x
const Canopy: React.FC<{ x: number; y: number; z: number; r: number; seed: number; round?: boolean }> = ({ x, y, z, r, seed, round }) => {
  const blobs = useMemo(() => {
    const out: { bx: number; by: number; bz: number; sx: number; sy: number; c: string; rot: number }[] = [];
    const tone = (by: number, i: number) => by > r * 0.34 ? 4 + (i % 2) : by > r * 0.1 ? 3 + (i % 3)
      : by < -r * 0.3 ? i % 2 : by < -r * 0.08 ? 1 + (i % 2) : 2 + (i % 3);
    const aspX = (h: number) => round ? 0.95 + h * 0.3 : 1.05 + h * 0.45;
    const aspY = (h: number) => round ? 0.82 + h * 0.3 : 0.5 + h * 0.38;
    // isian dalam: blob kecil rapat, tidak menentukan siluet
    for (let i = 0; i < (round ? 38 : 26); i++) {
      const a = hash(seed + i * 3.1) * Math.PI * 2, d = Math.sqrt(hash(seed + i * 7.7)) * r * 0.66;
      const bx = Math.cos(a) * d, by = Math.sin(a) * d * (round ? 0.72 : 0.6) + (hash(seed + i * 5.3) - 0.5) * r * 0.22;
      const br = r * (0.13 + hash(seed + i * 11.3) * 0.13);
      out.push({ bx, by, bz: (hash(seed + i * 13.9) - 0.5) * r * 0.42, sx: br * aspX(hash(seed + i * 23.7)),
        sy: br * aspY(hash(seed + i * 19.7)), c: GREENS[tone(by, i)], rot: (hash(seed + i * 17.1) - 0.5) * 1.3 });
    }
    // cincin tepi: jari-jari acak per blob -> siluet pecah, ada lekukan kosong antar tonjolan
    const ringN = round ? 26 : 20;
    for (let i = 0; i < ringN; i++) {
      const a = (i / ringN) * Math.PI * 2 + (hash(seed + 300 + i * 3.7) - 0.5) * 0.24;
      const d = r * (0.72 + hash(seed + 300 + i * 7.9) * 0.4);
      const bx = Math.cos(a) * d, by = Math.sin(a) * d * (round ? 0.72 : 0.62);
      const br = r * (0.12 + hash(seed + 300 + i * 11.1) * 0.14);
      out.push({ bx, by, bz: (hash(seed + 300 + i * 13.3) - 0.5) * r * 0.36, sx: br * aspX(hash(seed + 300 + i * 23.1)),
        sy: br * aspY(hash(seed + 300 + i * 19.3)), c: GREENS[tone(by, i + 7)], rot: a + (hash(seed + 300 + i * 17.7) - 0.5) * 0.9 });
    }
    // semprotan tepi: round = gumpalan bulat kecil berlapis; biasa = memanjang tangensial
    for (let i = 0; i < (round ? 12 : 7); i++) {
      const a = hash(seed + 600 + i * 4.3) * Math.PI * 2, d = r * (0.9 + hash(seed + 600 + i * 8.1) * 0.3);
      const bx = Math.cos(a) * d, by = Math.sin(a) * d * (round ? 0.72 : 0.62);
      const br = r * (0.16 + hash(seed + 600 + i * 11.7) * 0.12);
      out.push({ bx, by, bz: (hash(seed + 600 + i * 13.7) - 0.5) * r * 0.3,
        sx: br * (round ? 1.05 : 1.5), sy: br * (round ? 0.9 : 0.48),
        c: GREENS[tone(by, i + 3)], rot: a + 1.2 + (hash(seed + 600 + i * 17.3) - 0.5) * 1.1 });
    }
    return out;
  }, [r, seed, round]);
  return <group>
    <Sph p={[x, y - r * 0.06, z - r * 0.3]} s={[r * 0.74, r * (round ? 0.54 : 0.46), r * 0.42]} c="#0f2a14" noink seg={14} />
    {blobs.map((b, i) =>
      <Sph key={i} p={[x + b.bx, y + b.by, z + b.bz]} s={[b.sx, b.sy, b.sx * 0.62]} c={b.c} r={[0, 0, b.rot]} noink seg={12} />)}
  </group>;
};
const Kampung: React.FC<{ f: number; sky: SkyKind; pumping: boolean; stream: string | null; timbaDown?: boolean }> = ({ f, sky, pumping, stream, timbaDown }) => {
  const skyM = useMemo(() => new THREE.MeshBasicMaterial({ map: skyTex(sky) }), [sky]);
  const groundM = useMemo(() => new THREE.MeshBasicMaterial({ map: groundTex(sky) }), [sky]);
  const fg = useMemo(() => fgTex(), []);
  const grass = useMemo(() => Array.from({ length: 110 }, (_, i) => ({
    x: -2.6 + hash(i + 11) * 5.2, z: 6.25 + hash(i + 41) * 2.1, s: 0.7 + hash(i + 71) * 0.9, c: i % 3 ? '#3f8a3e' : '#5cb85a',
  })), []);
  const flowers = useMemo(() => Array.from({ length: 26 }, (_, i) => ({
    x: -2.4 + hash(i + 101) * 4.8, z: 6.4 + hash(i + 131) * 1.8, c: ['#f28ab8', '#ffd97a', '#ffffff', '#e86a5a'][i % 4],
  })), []);
  return (
    <group>
      <mesh material={skyM} position={[0, 2.75, 4.55]}><planeGeometry args={[11, 7.2]} /></mesh>
      {/* tanah rumput + jalan tanah */}
      <mesh material={groundM} position={[0, 0.001, 9.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[16, 12]} /></mesh>
      <Disc p={[-0.85, 0.012, 7.15]} r={0.78} c={sky === 'hujan' ? '#6e5f4a' : '#b08a5e'} o={0.5} />
      <Disc p={[0.88, 0.012, 7.1]} r={0.62} c={sky === 'hujan' ? '#6e5f4a' : '#b08a5e'} o={0.45} />
      {/* batu pijakan */}
      {[[-1.3, 8.15], [-0.75, 7.95], [-0.18, 8.2], [0.42, 7.98], [1.0, 8.22], [1.55, 8.0]].map(([x, z], i) => (
        <group key={i}>
          <Cyl p={[x, 0.02, z]} rt={0.22 - (i % 2) * 0.04} rb={0.24 - (i % 2) * 0.04} h={0.04} c="#9a8874" seg={12} />
          <Disc p={[x, 0.042, z]} r={0.185 - (i % 2) * 0.035} c="#cdb49a" />
          <Disc p={[x - 0.06, 0.046, z + 0.04]} r={0.05} c="#e2cdb2" o={0.6} />
        </group>))}
      {/* rumah kiri atap merah + rumah kanan */}
      <House x={-1.92} z={5.42} w={1.72} roof="#73503e" wall="#f6ecd8" glowWin={sky !== 'siang' && sky !== 'pagi'} />
      <House x={1.86} z={5.5} w={1.56} roof="#6b4636" wall="#f2ecdc" glowWin={sky !== 'siang' && sky !== 'pagi'} />
      <Gazebo x={-2.05} z={6.55} f={f} />
      {/* pagar bambu */}
      {Array.from({ length: 27 }, (_, i) => -2.35 + i * 0.18).map((x, i) =>
        <Cyl key={i} p={[x, 0.38 + (i % 3) * 0.015, 5.95]} rt={0.03} rb={0.03} h={0.78} c={i % 2 ? '#c8a868' : '#b08a4e'} seg={8} noink />)}   // gate9: outline pagar bocor nembus baju tokoh
      {[-1.32, 0, 1.32].map((x, i) => (
        <group key={'rail' + i}>
          <Box p={[x, 0.6, 5.9]} s={[2.15, 0.07, 0.05]} c="#8a6c3c" noink />
          <Box p={[x, 0.25, 5.9]} s={[2.15, 0.07, 0.05]} c="#8a6c3c" noink />
        </group>
      ))}
      {/* pohon besar kiri + palem kanan */}
      <Cyl p={[2.28, 0.75, 6.5]} rt={0.09} rb={0.14} h={1.5} c="#6e4c2e" r={[0, 0, 0.1]} />
      <Canopy x={2.3} y={1.95} z={6.42} r={0.55} seed={101} />
      <group position={[-2.42, 0, 6.05]}>
        <Cyl p={[0.08, 0.95, 0]} rt={0.055} rb={0.085} h={1.95} c="#8a7a5a" r={[0, 0, -0.09]} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return <Box key={i} p={[0.17 + Math.cos(a) * 0.42, 2.02 - Math.abs(Math.sin(a)) * 0.1, Math.sin(a) * 0.42]}
            s={[0.95, 0.035, 0.16]} c={i % 2 ? '#1a4f24' : '#2f7a3a'} r={[Math.sin(a) * 0.5, -a, -0.42]} />;
        })}
      </group>
      {/* foreground hidup ala referensi: rumput besar, bunga, batu, pot, genangan */}
      {[[-2.55, 8.3], [2.6, 8.35]].map(([x, z], i) => (
        <group key={'fpot' + i}>
          <Cyl p={[x, 0.19, z]} rt={0.2} rb={0.15} h={0.38} c="#a8542e" seg={14} />
          <Canopy x={x} y={0.56} z={z} r={0.34} seed={x > 0 ? 601 : 607} />
        </group>
      ))}
      {/* framing pohon besar kiri-depan ala referensi (kanopi masuk frame atas-kiri) */}
      {sky !== 'hujan' && <>
      <Cyl p={[-2.62, 1.15, 7.9]} rt={0.11} rb={0.19} h={2.5} c="#5f4028" r={[0, 0, 0.13]} />
      <Canopy x={-2.5} y={2.82} z={7.9} r={0.95} seed={211} round />
      <Canopy x={-1.95} y={2.55} z={7.85} r={0.55} seed={223} round />
      <Cyl p={[-2.5, 1.95, 7.88]} rt={0.05} rb={0.08} h={0.9} c="#5f4028" r={[0, 0, 0.55]} />
      <Cyl p={[-2.42, 2.05, 7.9]} rt={0.045} rb={0.07} h={0.85} c="#5f4028" r={[0, 0, -0.5]} />
      </>}
      {/* pohon rimbun tengah-belakang pagar ala referensi + kanopi kanan-atas */}
      <Canopy x={0.95} y={1.78} z={5.42} r={0.52} seed={307} />
      <Canopy x={2.9} y={3.0} z={7.7} r={0.68} seed={401} round />
      {/* semak berlapis sepanjang pagar + sudut rumah */}
      {[[-2.3, 6.35], [-1.55, 6.3], [1.5, 6.32], [2.35, 6.4], [-2.5, 7.3], [2.55, 7.35]].map(([x, z], i) =>
        <Canopy key={'semak' + i} x={x} y={0.3} z={z} r={0.42} seed={500 + i * 37} />)}
      {/* lampu kampung menyala kanan */}
      <Cyl p={[2.24, 0.85, 6.95]} rt={0.035} rb={0.045} h={1.7} c="#4a3c30" />
      <Sph p={[2.24, 1.76, 6.95]} s={[0.085, 0.1, 0.085]} c="#ffdf9a" />
      <Glow p={[2.24, 1.76, 7.06]} s={0.85} />
      {[[-2.3,8.9],[-1.7,9.25],[2.35,8.95],[1.75,9.3],[-2.55,8.45],[2.6,8.5]].map(([x,z],i) => (
        <group key={'fg'+i}>
          <Sph p={[x, 0.11, z]} s={[0.34, 0.14, 0.27]} c={i % 2 ? '#2c6e34' : '#3d8542'} noink />
          <Sph p={[x + 0.2, 0.08, z + 0.1]} s={[0.22, 0.1, 0.18]} c="#579c4c" noink />
          {[0,1,2].map((k) => <Sph key={k} p={[x - 0.14 + k * 0.15, 0.26, z + 0.08]} s={[0.035,0.035,0.035]} c={['#f28ab8','#ffd97a','#ffffff'][k]} />)}
        </group>))}
      {/* foreground rumput/bunga sudut bawah (v9): dua rumpun besar kiri-kanan + lapis kecil lebih jauh,
          tengah frame tetap bersih untuk tokoh/batu pijakan */}
      {/* gate9 fix: kartu foreground dikecilkan drastis (1.95x1.71 -> 1.2x1.05) + digeser ke
          sudut + diturunkan; rumput sudut tetap hidup tapi tidak lagi bilah raksasa menutup tokoh */}
      <PlaneTex t={fg} p={[-1.72, 0.45, 9.55]} w={1.45} h={1.27} soft />
      <PlaneTex t={fg} p={[1.76, 0.43, 9.6]} w={1.45} h={1.27} flip soft />
      <PlaneTex t={fg} p={[-2.12, 0.28, 9.25]} w={0.82} h={0.72} soft />
      <PlaneTex t={fg} p={[2.15, 0.27, 9.3]} w={0.82} h={0.72} flip soft />
      {/* taburan halus tengah-bawah (v16): bunga pipih + rumpun rumput kecil di tanah depan
          (z>=8.6, di depan batu pijakan) mengisi foreground tengah yang kosong di v15,
          ukuran membesar ke kamera, tidak menutup tokoh */}
      {Array.from({ length: 34 }, (_, i) => {
        const z = 8.65 + hash(i + 1201) * 1.7;
        const x = (hash(i + 1231) - 0.5) * 2.7 * (0.55 + (z - 8.65) * 0.35);
        const r = 0.02 + (z - 8.65) * 0.016;
        return <group key={'midf' + i}>
          <Disc p={[x, 0.016, z]} r={r} c={['#f7a8c4', '#ffd97a', '#ffffff', '#f28a7a'][i % 4]} o={0.6} />
          <Disc p={[x, 0.02, z]} r={r * 0.38} c="#f2b234" o={0.75} />
        </group>;
      })}
      {Array.from({ length: 42 }, (_, i) => {
        const z = 8.6 + hash(i + 1301) * 1.85;
        const x = (hash(i + 1331) - 0.5) * 2.9 * (0.55 + (z - 8.6) * 0.35);
        const w = 0.04 + hash(i + 1361) * 0.03 + (z - 8.6) * 0.02;
        return <Disc key={'midg' + i} p={[x, 0.012, z]} r={w * 1.7}
          c={i % 3 ? '#2f7a34' : '#3d9142'} o={0.3} />;
      })}
      <Sumur f={f} timbaDown={timbaDown} />
      <Pompa f={f} pumping={pumping} stream={stream} />
    </group>
  );
};

// garam jatuh dari tangan Raka ke mulut sumur (deterministik)
const saltTex = () => tex(128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.98)'); gr.addColorStop(0.78, 'rgba(190,214,228,0.85)'); gr.addColorStop(1, 'rgba(190,214,228,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});
const SaltFall: React.FC<{ f: number; from: V3 }> = ({ f, from }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffffff' }), []);
  const m2 = useMemo(() => new THREE.MeshBasicMaterial({ color: '#cfe2ee' }), []);
  return <>{Array.from({ length: 42 }, (_, i) => {
    const u = ((f * 1.7 + i * 11.3) % 30) / 30;
    const x = from[0] + (-0.82 - from[0]) * u + (hash(i + 3) - 0.5) * 0.11 * (0.3 + u);
    const y = from[1] + Math.sin(u * Math.PI) * 0.15 - u * u * 0.03; // lengkung taburan dari tangan masuk mulut sumur
    const z = from[2] - u * 0.38 + (hash(i + 23) - 0.5) * 0.05;
    const r = 0.012 + hash(i + 7) * 0.012;
    return <mesh key={i} material={i % 3 ? m : m2} position={[x, y, z]} layers={3}><sphereGeometry args={[r, 8, 6]} /></mesh>;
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
        <SaltFall f={f} from={[-0.63, 0.63, 7.62]} />
        <PlaneTex t={T.garam} p={[-0.02, 0.175, 7.82]} w={0.46} h={0.35} />
      </>}
      {name === 's2' && <>
        <PlaneTex t={T.botol} p={[1.3, 0.21, 7.34]} w={0.24} h={0.42} />
      </>}
      {name === 's3' && <>
        {/* mangkuk dipegang Raka jongkok, lalu ditaruh napak tanah saat berdiri — TANPA menabur */}
        <PlaneTex t={T.garam} p={[slide(-0.3, -0.05, 195, 212), 0.175, 7.82]} w={0.46} h={0.35} />
        <PlaneTex t={T.botol} p={[1.3, 0.21, 7.34]} w={0.24} h={0.42} />
      </>}
      {name === 's4' && <>
        <Rain f={f} />
        {/* botol obat DIPEGANG Pak RT di teras (act genggam) */}
        <PlaneTex t={T.botol} p={[-1.6, 0.94, 6.84]} w={0.3} h={0.52} rz={0.06} />
      </>}
      {name === 's5' && <>
        <Ember p={[-0.34, 0, 7.78]} body="#2f6f9f" water="#a8dcf4" />
        <Ember p={[0.42, 0, 7.78]} body="#8a4a2a" water="#d98a1e" />
        <Burst pos={[0.42, 0.55, 7.85]} lf={lf} at={202} s={0.5} />
      </>}
      {name === 's6' && <>
        {/* botol dituang di tangan Pak RT miring di atas pompa, lalu ditaruh napak tanah */}
        <PlaneTex t={T.botol} p={[slide(1.02, 1.24, 85, 102), slide(0.95, 0.26, 85, 102), slide(7.74, 7.66, 85, 102)]}
          w={0.3} h={0.52} rz={lf < 85 ? 1.9 * ease(cl(lf / 40)) : 1.9 * (1 - ease(cl((lf - 85) / 17)))} />
        <Ember p={[0.3, 0, 7.2]} body="#8a4a2a" water="#d98a1e" />
      </>}
      {name === 's7' && <>
        <Card t={T.kerak} pos={[0, 1.22, 7.12]} w={1.08} h={1.35} lf={lf} at={18} from={[-0.85, 0.8, 7.1]} />
        <PlaneTex t={T.garam} p={[-0.62, 0.16, 7.82]} w={0.42} h={0.32} />
      </>}
      {name === 's8' && <>
        <Card t={T.ketel} pos={[0, 1.2, 7.12]} w={1.18} h={1.25} lf={lf} at={12} />
        <PlaneTex t={T.botol} p={[1.24, 0.2, 7.36]} w={0.23} h={0.4} />
      </>}
      {name === 's9' && <>
        {lf >= 44 && lf < 169 && <SaltFall f={f} from={[-0.63, 0.63, 7.62]} />}
        <PlaneTex t={T.garam} p={[-0.08, 0.175, 7.82]} w={0.46} h={0.35} />
        {/* ember timba NAPAK tanah di bibir sumur + tali kerekan ke ember (di Sumur timbaDown) */}
        <Ember p={[-0.72, 0, 7.66]} body="#4a6a7a" water="#a8dcf4" />
        <Card t={T.demo1} pos={[0, 2.24, 7.3]} w={1.06} h={0.5} lf={lf} at={44} />
        {lf >= 138 && <Card t={T.demo2} pos={[0, 2.24, 7.3]} w={1.06} h={0.5} lf={lf} at={138} />}
        {lf >= 194 && <Card t={T.demo3} pos={[0, 2.24, 7.3]} w={1.06} h={0.5} lf={lf} at={194} />}
      </>}
      {name === 's10' && <>
        {/* mangkuk kosong DIPEGANG Pak RT dua tangan di depan badan (act pegang) */}
        <PlaneTex t={T.mangkuk} p={[0.7, 0.45, 7.74]} w={0.4} h={0.25} />   // gate9: ikut RT geser + turun ke tangan pegang
        <PlaneTex t={T.garam} p={[-0.48, 0.155, 7.84]} w={0.4} h={0.3} />
      </>}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
