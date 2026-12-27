// 55_bawang set: kampung premium2d adaptasi 54_garam — rumah krem Raka + atap seng basah embun
// + tangga kayu + nampan bawang di atap, rumah biru Pak RT + pot besar + karung pupuk/tanah,
// gazebo berteduh hujan, pagar bambu, pohon (kanopi pecah, bukan blob), langit per adegan.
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
const SKY: Record<string, SkyKind> = { s1:'subuh', s2:'pagi', s3:'siang', s4:'hujan', s5:'pagi', s6:'siang', s7:'siang', s8:'siang', s9:'pagi', s10:'senja' };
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

// ---------- prop canvas bawang ----------
const daunBawang = (g: CanvasRenderingContext2D, x: number, y: number, h: number, col: string, droop = 0) => {
  g.strokeStyle = col; g.lineCap = 'round';
  for (let k = -2; k <= 2; k++) {
    g.lineWidth = 11 - Math.abs(k) * 1.6;
    g.beginPath(); g.moveTo(x + k * 7, y);
    g.quadraticCurveTo(x + k * 16, y - h * 0.62, x + k * 26 + droop * (k >= 0 ? 34 : -10), y - h + Math.abs(k) * h * 0.14 + droop * 46);
    g.stroke();
  }
};
const umbi = (g: CanvasRenderingContext2D, x: number, y: number, r: number, busuk = false) => {
  const grad = g.createLinearGradient(x - r, y - r, x + r, y + r);
  if (busuk) { grad.addColorStop(0, '#4a3a30'); grad.addColorStop(1, '#191210'); }
  else { grad.addColorStop(0, '#e86a8a'); grad.addColorStop(0.55, '#c22e52'); grad.addColorStop(1, '#8a1c38'); }
  g.fillStyle = grad; g.beginPath(); g.ellipse(x, y, r * 0.82, r, 0, 0, 7); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 5; g.stroke();
  g.strokeStyle = busuk ? 'rgba(120,100,80,0.7)' : 'rgba(255,205,220,0.75)'; g.lineWidth = 4;
  [-0.4, 0, 0.4].forEach((u) => { g.beginPath(); g.moveTo(x + u * r, y - r * 0.82);
    g.quadraticCurveTo(x + u * r * 1.25, y, x + u * r * 0.7, y + r * 0.85); g.stroke(); });
  g.fillStyle = busuk ? '#2c211a' : '#7a4a2a';
  g.beginPath(); g.ellipse(x, y + r * 0.98, r * 0.34, r * 0.14, 0, 0, 7); g.fill(); // akar kering
};
type NampanStage = 'bibit' | 'hijau' | 'kuning' | 'kosong';
const nampanTex = (stage: NampanStage) => tex(720, 440, (g) => {
  g.clearRect(0, 0, 720, 440);
  const leafCol = stage === 'kuning' ? '#d8b83a' : stage === 'bibit' ? '#6ec45e' : '#2f9e44';
  const leafH = stage === 'bibit' ? 132 : stage === 'kuning' ? 204 : 234;
  if (stage !== 'kosong') [118, 238, 360, 482, 602].forEach((x, i) =>
    daunBawang(g, x, 252, leafH * (0.88 + (i % 3) * 0.09), i % 2 ? leafCol : (stage === 'kuning' ? '#c9a52e' : '#257a36'), stage === 'kuning' ? 0.7 : 0));
  // badan nampan plastik hijau tua: bibir, dinding miring, lubang drainase depan
  g.fillStyle = '#1e5c3a'; g.beginPath();
  g.moveTo(38, 238); g.lineTo(682, 238); g.lineTo(636, 404); g.lineTo(84, 404); g.closePath(); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 9; g.stroke();
  g.fillStyle = '#4a3220'; g.beginPath(); g.ellipse(360, 240, 322, 34, 0, 0, 7); g.fill(); // tanah gembur
  g.strokeStyle = '#241726'; g.lineWidth = 7; g.stroke();
  g.fillStyle = '#6e4c2e';
  for (let i = 0; i < 42; i++) { g.beginPath(); g.arc(80 + hash(i + 3) * 560, 222 + hash(i + 17) * 34, 5 + hash(i + 29) * 8, 0, 7); g.fill(); }
  g.fillStyle = '#2c7a4c'; rr(g, 24, 224, 672, 34, 14); g.fill(); // bibir nampan
  g.strokeStyle = '#241726'; g.lineWidth = 7; rr(g, 24, 224, 672, 34, 14); g.stroke();
  g.fillStyle = '#0f2c1c'; // lubang drainase terbaca
  [150, 270, 390, 510].forEach((x) => { g.beginPath(); g.ellipse(x, 372, 17, 10, 0, 0, 7); g.fill(); });
  if (stage !== 'kosong') [118, 238, 360, 482, 602].forEach((x) => umbi(g, x, 230, stage === 'bibit' ? 30 : 38));
  g.fillStyle = 'rgba(255,255,255,0.16)'; rr(g, 70, 272, 580, 20, 10); g.fill();
});
type PotState = 'sehat' | 'pucat' | 'genang' | 'busuk';
const potTex = (state: PotState) => tex(640, 560, (g) => {
  g.clearRect(0, 0, 640, 560);
  const conf = { sehat: ['#2f9e44', 238, 0], pucat: ['#c9c46a', 198, 0.45], genang: ['#a8b45e', 182, 0.7], busuk: ['#8a6a34', 138, 1] }[state] as [string, number, number];
  [150, 255, 360, 465].forEach((x, i) => daunBawang(g, x + 12, 268, conf[1] * (0.9 + (i % 2) * 0.14), i % 2 ? conf[0] : '#257a36', conf[2]));
  // pot terakota BESAR tapi proporsional (bukan ember raksasa): bibir, badan, alas
  const grad = g.createLinearGradient(0, 250, 0, 540);
  grad.addColorStop(0, '#c4653a'); grad.addColorStop(1, '#8a4020');
  g.fillStyle = grad; g.beginPath();
  g.moveTo(92, 282); g.lineTo(548, 282); g.lineTo(496, 528); g.lineTo(144, 528); g.closePath(); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 9; g.stroke();
  g.fillStyle = state === 'genang' || state === 'busuk' ? '#3a4a3a' : '#4a3220';
  g.beginPath(); g.ellipse(320, 272, 228, 36, 0, 0, 7); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 7; g.stroke();
  if (state === 'genang' || state === 'busuk') { // air menggenang di permukaan media
    g.fillStyle = 'rgba(110,180,225,0.88)'; g.beginPath(); g.ellipse(320, 266, 206, 27, 0, 0, 7); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 5;
    [210, 320, 430].forEach((x, i) => { g.beginPath(); g.ellipse(x, 266, 34 + i * 9, 8, 0, 0, 7); g.stroke(); });
  }
  g.fillStyle = '#d97a48'; rr(g, 72, 244, 496, 52, 16); g.fill(); // bibir pot
  g.strokeStyle = '#241726'; g.lineWidth = 8; rr(g, 72, 244, 496, 52, 16); g.stroke();
  [162, 267, 372, 477].forEach((x) => umbi(g, x, 254, 34, state === 'busuk'));
  g.strokeStyle = 'rgba(90,40,18,0.55)'; g.lineWidth = 7;
  [356, 428].forEach((y) => { g.beginPath(); g.moveTo(112 + (y - 282) * 0.14, y); g.lineTo(528 - (y - 282) * 0.14, y); g.stroke(); });
  g.fillStyle = '#6e3418'; rr(g, 128, 520, 384, 30, 10); g.fill(); // alas napak
  g.strokeStyle = '#241726'; g.lineWidth = 6; rr(g, 128, 520, 384, 30, 10); g.stroke();
  if (state === 'busuk') { g.fillStyle = '#191210'; g.textAlign = 'center'; g.textBaseline = 'middle';
    fit(g, 'BUSUK', 220, 54); g.fillStyle = '#ffd9d9'; g.fillText('BUSUK', 320, 428); }
});
const karungTex = (label: string, col: string) => tex(440, 560, (g) => {
  g.clearRect(0, 0, 440, 560);
  const grad = g.createLinearGradient(0, 60, 0, 540);
  grad.addColorStop(0, '#f4ecd8'); grad.addColorStop(1, '#d8c8a4');
  g.fillStyle = grad; g.beginPath();
  g.moveTo(96, 92); g.quadraticCurveTo(220, 40, 344, 92); g.lineTo(382, 470);
  g.quadraticCurveTo(386, 536, 318, 540); g.lineTo(122, 540); g.quadraticCurveTo(54, 536, 58, 470);
  g.closePath(); g.fill(); g.strokeStyle = '#241726'; g.lineWidth = 9; g.stroke();
  g.fillStyle = col; rr(g, 84, 78, 272, 58, 18); g.fill(); g.stroke(); // lipatan atas
  g.fillStyle = col; rr(g, 92, 196, 256, 196, 24); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 6; rr(g, 92, 196, 256, 196, 24); g.stroke();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const parts = label.split(' ');
  if (parts.length > 1) { fit(g, parts[0], 230, 58); g.fillText(parts[0], 220, 258); fit(g, parts[1], 230, 58); g.fillText(parts[1], 220, 332); }
  else { fit(g, label, 230, 72); g.fillText(label, 220, 294); }
  g.fillStyle = '#5a4632'; fit(g, '50 kg', 160, 44); g.fillText('50 kg', 220, 462);
});
const gayungTex = () => tex(520, 420, (g) => { // penyiram biru: badan, corong, pegangan, shower head
  g.clearRect(0, 0, 520, 420);
  g.strokeStyle = '#1c4a6e'; g.lineWidth = 30; g.lineCap = 'round';
  g.beginPath(); g.arc(300, 168, 108, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); // pegangan atas
  const grad = g.createLinearGradient(0, 150, 0, 400);
  grad.addColorStop(0, '#4a9ed8'); grad.addColorStop(1, '#2568a8');
  g.fillStyle = grad; g.beginPath();
  g.moveTo(196, 176); g.lineTo(404, 176); g.lineTo(382, 396); g.quadraticCurveTo(300, 414, 218, 396);
  g.closePath(); g.fill(); g.strokeStyle = '#241726'; g.lineWidth = 9; g.stroke();
  g.fillStyle = '#7fc4e8'; g.beginPath(); g.ellipse(300, 176, 104, 20, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#2f7ab8'; g.beginPath(); // corong ke kiri-atas
  g.moveTo(212, 330); g.lineTo(66, 196); g.lineTo(104, 162); g.lineTo(238, 262); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#1c4a6e'; g.beginPath(); g.ellipse(82, 180, 44, 30, -0.72, 0, 7); g.fill(); g.stroke(); // shower head
  g.fillStyle = '#bfe4f8';
  [[62,166],[82,180],[102,194],[72,190],[92,168]].forEach(([x,y]) => { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); });
  g.fillStyle = 'rgba(255,255,255,0.35)'; rr(g, 232, 200, 34, 168, 16); g.fill();
});
const keranjangTex = () => tex(640, 520, (g) => { // keranjang panen bawang merah segar
  g.clearRect(0, 0, 640, 520);
  [150, 260, 370, 480].forEach((x, i) => daunBawang(g, x, 238, 150 * (0.9 + (i % 2) * 0.16), i % 2 ? '#2f9e44' : '#d8b83a', 0.25));
  [128, 232, 336, 440, 528].forEach((x, i) => umbi(g, x, 232 - (i % 2) * 16, 46));
  [180, 290, 400, 492].forEach((x) => umbi(g, x, 196, 40));
  const grad = g.createLinearGradient(0, 250, 0, 500);
  grad.addColorStop(0, '#c89858'); grad.addColorStop(1, '#8a5f30');
  g.fillStyle = grad; g.beginPath();
  g.moveTo(52, 262); g.lineTo(588, 262); g.lineTo(528, 486); g.quadraticCurveTo(320, 516, 112, 486);
  g.closePath(); g.fill(); g.strokeStyle = '#241726'; g.lineWidth = 9; g.stroke();
  g.strokeStyle = 'rgba(90,58,28,0.65)'; g.lineWidth = 8;
  [322, 384, 446].forEach((y) => { g.beginPath(); g.moveTo(66 + (y - 262) * 0.22, y); g.lineTo(574 - (y - 262) * 0.22, y); g.stroke(); });
  for (let i = 0; i < 9; i++) { const x = 108 + i * 54; g.beginPath(); g.moveTo(x, 270); g.lineTo(x - 18 + (i % 2) * 36, 492); g.stroke(); }
  g.fillStyle = '#a87a42'; rr(g, 38, 240, 564, 44, 18); g.fill(); g.stroke();
});
// Kartu reveal s7: tanah padat tergenang (akar kekurangan oksigen) vs tanah gembur drainase lancar
const cardTanahTex = () => tex(760, 760, (g) => {
  g.clearRect(0, 0, 760, 760);
  g.fillStyle = '#10202c'; rr(g, 6, 6, 748, 748, 40); g.fill();
  g.strokeStyle = '#ffd97a'; g.lineWidth = 8; rr(g, 6, 6, 748, 748, 40); g.stroke();
  const panel = (x: number, ok: boolean) => {
    g.fillStyle = ok ? '#173d24' : '#3d1a16'; rr(g, x, 92, 336, 520, 28); g.fill();
    g.strokeStyle = ok ? '#57c46a' : '#e86a5a'; g.lineWidth = 6; rr(g, x, 92, 336, 520, 28); g.stroke();
    daunBawang(g, x + 168, 300, ok ? 168 : 118, ok ? '#2f9e44' : '#a8a45e', ok ? 0 : 0.8);
    umbi(g, x + 168, 302, 40, !ok);
    // tanah penampang
    g.fillStyle = ok ? '#5a4030' : '#33261e'; rr(g, x + 28, 330, 280, 196, 18); g.fill();
    if (ok) { g.fillStyle = '#7a5a3e'; for (let i = 0; i < 46; i++) { g.beginPath();
        g.arc(x + 48 + hash(i + 5) * 240, 352 + hash(i + 19) * 150, 7 + hash(i + 31) * 11, 0, 7); g.fill(); } }
    else { g.fillStyle = 'rgba(110,180,225,0.9)'; rr(g, x + 28, 330, 280, 74, 18); g.fill(); // genangan
      g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 5;
      [0.3, 0.55, 0.8].forEach((u) => { g.beginPath(); g.ellipse(x + 28 + u * 280, 356, 36, 9, 0, 0, 7); g.stroke(); }); }
    // akar
    g.strokeStyle = ok ? '#f4ead6' : '#6e4c2e'; g.lineWidth = 7; g.lineCap = 'round';
    [-70, -35, 0, 35, 70].forEach((dx) => { g.beginPath(); g.moveTo(x + 168, 338);
      g.quadraticCurveTo(x + 168 + dx * 0.6, 420, x + 168 + dx, ok ? 492 : 448); g.stroke(); });
    // lubang bawah + tetes keluar (ok) / mampet (tidak)
    [0.3, 0.5, 0.7].forEach((u) => { const hx = x + 28 + u * 280;
      g.fillStyle = ok ? '#0f2c1c' : '#191210'; g.beginPath(); g.ellipse(hx, 534, 17, 10, 0, 0, 7); g.fill();
      if (ok) { g.fillStyle = '#7fc4e8'; g.beginPath(); g.ellipse(hx, 568, 8, 14, 0, 0, 7); g.fill(); }
      else { g.strokeStyle = '#e86a5a'; g.lineWidth = 7; g.beginPath();
        g.moveTo(hx - 13, 556); g.lineTo(hx + 13, 582); g.moveTo(hx + 13, 556); g.lineTo(hx - 13, 582); g.stroke(); } });
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = ok ? '#8ef0a0' : '#ffb0a0';
    fit(g, ok ? 'TANAH GEMBUR' : 'TANAH PADAT', 310, 44); g.fillText(ok ? 'TANAH GEMBUR' : 'TANAH PADAT', x + 168, 136);
    g.fillStyle = '#fff'; fit(g, ok ? 'air keluar lubang bawah' : 'tergenang, akar sesak', 310, 33, 700);
    g.fillText(ok ? 'air keluar lubang bawah' : 'tergenang, akar sesak', x + 168, 178);
  };
  panel(28, false); panel(396, true);
  g.fillStyle = '#c8432a'; rr(g, 118, 636, 524, 84, 22); g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'AKAR BUTUH OKSIGEN', 490, 50); g.fillText('AKAR BUTUH OKSIGEN', 380, 680);
  g.fillStyle = '#ffd97a'; fit(g, 'KENAPA BAWANG PAK RT BUSUK?', 700, 46); g.fillText('KENAPA BAWANG PAK RT BUSUK?', 380, 52);
});
// Kartu analogi s8: sepatu direndam ember vs ditiriskan kering
const cardSepatuTex = () => tex(760, 760, (g) => {
  g.clearRect(0, 0, 760, 760);
  g.fillStyle = '#10202c'; rr(g, 6, 6, 748, 748, 40); g.fill();
  g.strokeStyle = '#8ec8ee'; g.lineWidth = 8; rr(g, 6, 6, 748, 748, 40); g.stroke();
  const shoe = (x: number, y: number, col: string, s = 1) => {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = col; g.beginPath();
    g.moveTo(-118, 42); g.quadraticCurveTo(-124, -34, -52, -52); g.quadraticCurveTo(6, -66, 34, -22);
    g.quadraticCurveTo(104, 6, 128, 30); g.quadraticCurveTo(134, 52, 104, 54); g.lineTo(-92, 54);
    g.quadraticCurveTo(-116, 54, -118, 42); g.closePath(); g.fill();
    g.strokeStyle = '#241726'; g.lineWidth = 8; g.stroke();
    g.fillStyle = '#f4f6f8'; rr(g, -122, 48, 256, 26, 12); g.fill(); g.stroke();
    g.strokeStyle = '#fff'; g.lineWidth = 9; g.lineCap = 'round';
    [-52, -22, 8].forEach((dx, i) => { g.beginPath(); g.moveTo(dx, -44 + i * 8); g.lineTo(dx + 30, -28 + i * 8); g.stroke(); });
    g.restore();
  };
  // kiri: ember rendaman
  g.fillStyle = '#3d1a16'; rr(g, 28, 92, 336, 520, 28); g.fill();
  g.strokeStyle = '#e86a5a'; g.lineWidth = 6; rr(g, 28, 92, 336, 520, 28); g.stroke();
  g.fillStyle = '#ffb0a0'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'DIRENDAM SEMINGGU', 310, 42); g.fillText('DIRENDAM SEMINGGU', 196, 136);
  g.fillStyle = '#fff'; fit(g, 'lembap, bau, berjamur', 310, 33, 700); g.fillText('lembap, bau, berjamur', 196, 178);
  g.fillStyle = '#4a7d9c'; g.beginPath();
  g.moveTo(76, 330); g.lineTo(316, 330); g.lineTo(292, 566); g.lineTo(100, 566); g.closePath(); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 8; g.stroke();
  g.fillStyle = 'rgba(110,180,225,0.92)'; g.beginPath(); g.ellipse(196, 330, 120, 24, 0, 0, 7); g.fill(); g.stroke();
  shoe(196, 286, '#7a8a4a', 0.98);
  g.fillStyle = '#9ec46a'; for (let i = 0; i < 16; i++) { g.beginPath();
    g.arc(110 + hash(i + 7) * 180, 268 + hash(i + 23) * 90, 5 + hash(i + 37) * 8, 0, 7); g.fill(); } // jamur
  g.strokeStyle = 'rgba(180,220,160,0.85)'; g.lineWidth = 8; g.lineCap = 'round';
  [140, 196, 252].forEach((x) => { g.beginPath(); g.moveTo(x, 252);
    g.bezierCurveTo(x - 22, 224, x + 22, 206, x - 4, 182); g.stroke(); }); // bau
  // kanan: ditiriskan di rak + matahari
  g.fillStyle = '#173d24'; rr(g, 396, 92, 336, 520, 28); g.fill();
  g.strokeStyle = '#57c46a'; g.lineWidth = 6; rr(g, 396, 92, 336, 520, 28); g.stroke();
  g.fillStyle = '#8ef0a0'; fit(g, 'DITIRISKAN', 310, 46); g.fillText('DITIRISKAN', 564, 136);
  g.fillStyle = '#fff'; fit(g, 'kering dan awet', 310, 33, 700); g.fillText('kering dan awet', 564, 178);
  g.fillStyle = '#ffd97a'; g.beginPath(); g.arc(668, 252, 40, 0, 7); g.fill();
  g.strokeStyle = '#f2b234'; g.lineWidth = 9; g.lineCap = 'round';
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2;
    g.beginPath(); g.moveTo(668 + Math.cos(a) * 54, 252 + Math.sin(a) * 54);
    g.lineTo(668 + Math.cos(a) * 76, 252 + Math.sin(a) * 76); g.stroke(); }
  shoe(548, 384, '#c8432a', 1.14);
  g.strokeStyle = '#8a6238'; g.lineWidth = 16;
  g.beginPath(); g.moveTo(428, 492); g.lineTo(700, 492); g.stroke(); // rak tiris
  [452, 564, 676].forEach((x) => { g.beginPath(); g.moveTo(x, 492); g.lineTo(x, 566); g.stroke(); });
  g.fillStyle = '#7fc4e8'; [480, 560, 640].forEach((x) => { g.beginPath(); g.ellipse(x, 528, 8, 14, 0, 0, 7); g.fill(); });
  g.fillStyle = '#c8432a'; rr(g, 88, 636, 584, 84, 22); g.fill();
  g.fillStyle = '#fff'; fit(g, 'AKAR JANGAN TERGENANG TERUS', 550, 46); g.fillText('AKAR JANGAN TERGENANG TERUS', 380, 680);
  g.fillStyle = '#ffd97a'; fit(g, 'SEPATU SAJA BISA BERJAMUR', 700, 46); g.fillText('SEPATU SAJA BISA BERJAMUR', 380, 52);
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

// atap seng miring di depan rumah krem Raka + embun subuh + tangga kayu bersandar napak tanah
const AtapSeng: React.FC<{ dew: boolean }> = ({ dew }) => (
  <group>
    <Box p={[-1.0, 1.92, 5.78]} s={[2.2, 0.05, 1.3]} c="#a8bcc4" r={[0.16, 0, 0]} noink />
    {Array.from({ length: 13 }, (_, i) => -1.93 + i * 0.155).map((x, i) =>
      <Box key={i} p={[x, 1.945, 5.78]} s={[0.045, 0.035, 1.3]} c={i % 2 ? '#8aa4ae' : '#c2d4dc'} r={[0.16, 0, 0]} noink />)}
    <Box p={[-1.0, 1.82, 6.42]} s={[2.2, 0.07, 0.06]} c="#6e8894" noink />
    {[-1.95, -0.05].map((x, i) => <Box key={'tiang' + i} p={[x, 0.9, 6.34]} s={[0.09, 1.8, 0.09]} c="#5f4028" noink />)}
    {dew && Array.from({ length: 26 }, (_, i) => (
      <Sph key={'embun' + i} p={[-1.85 + hash(i + 41) * 1.7, 1.99 - hash(i + 53) * 0.1, 5.38 + hash(i + 67) * 0.85]}
        s={[0.02, 0.014, 0.02]} c="#dff2fc" noink seg={8} />))}
  </group>
);
const Tangga: React.FC = () => (
  <group>
    {[-0.97, -0.13].map((x, i) =>
      <Box key={i} p={[x, 0.98, 6.58]} s={[0.07, 2.25, 0.07]} c="#8a6238" r={[0.4, 0, 0]} noink />)}
    {[0.3, 0.6, 0.9, 1.2, 1.5, 1.78].map((y, i) =>
      <Cyl key={'anak' + i} p={[-0.55, y, 6.97 - y * 0.42]} rt={0.032} rb={0.032} h={0.88} c="#a87a42" r={[0, 0, Math.PI / 2]} seg={10} noink />)}
  </group>
);
// tetes air lengkung deterministik dari A ke B (siram gayung / drainase jatuh)
const Drops: React.FC<{ f: number; from: V3; to: V3; col?: string; n?: number; arc?: number }> =
  ({ f, from, to, col = '#7fc4e8', n = 26, arc = 0.16 }) => {
    const m = useMemo(() => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9 }), [col]);
    return <>{Array.from({ length: n }, (_, i) => {
      const u = ((f * 1.9 + i * 9.7) % 26) / 26;
      const x = from[0] + (to[0] - from[0]) * u + (hash(i + 3) - 0.5) * 0.07;
      const y = from[1] + (to[1] - from[1]) * u + Math.sin(u * Math.PI) * arc;
      const z = from[2] + (to[2] - from[2]) * u + (hash(i + 23) - 0.5) * 0.05;
      return <mesh key={i} material={m} position={[x, y, z]} layers={3}><sphereGeometry args={[0.016 + hash(i + 7) * 0.012, 8, 6]} /></mesh>;
    })}</>;
  };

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
const Kampung: React.FC<{ f: number; sky: SkyKind; name: string }> = ({ f, sky, name }) => {
  const T = props();
  const nampanStage: Record<string, NampanStage | null> = { s1: null, s2: 'bibit', s3: 'hijau', s4: 'hijau', s5: 'kuning', s6: 'hijau', s7: 'hijau', s8: 'hijau', s9: 'hijau', s10: 'hijau' };
  const potState: Record<string, PotState | null> = { s1: null, s2: 'sehat', s3: 'pucat', s4: 'genang', s5: 'busuk', s6: 'genang', s7: 'pucat', s8: 'pucat', s9: 'sehat', s10: 'sehat' };
  const ns = nampanStage[name], ps = potState[name];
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
      <Disc p={[-1.15, 0.012, 7.15]} r={0.72} c={sky === 'hujan' ? '#6e5f4a' : '#b08a5e'} o={0.5} />
      <Disc p={[0.95, 0.012, 7.1]} r={0.72} c={sky === 'hujan' ? '#6e5f4a' : '#b08a5e'} o={0.45} />
      {/* batu pijakan */}
      {[[-1.3, 8.15], [-0.75, 7.95], [-0.18, 8.2], [0.42, 7.98], [1.0, 8.22], [1.55, 8.0]].map(([x, z], i) => (
        <group key={i}>
          <Cyl p={[x, 0.02, z]} rt={0.22 - (i % 2) * 0.04} rb={0.24 - (i % 2) * 0.04} h={0.04} c="#9a8874" seg={12} />
          <Disc p={[x, 0.042, z]} r={0.185 - (i % 2) * 0.035} c="#cdb49a" />
          <Disc p={[x - 0.06, 0.046, z + 0.04]} r={0.05} c="#e2cdb2" o={0.6} />
        </group>))}
      {/* rumah kiri atap merah + rumah kanan */}
      <House x={-1.92} z={5.42} w={1.72} roof="#73503e" wall="#f6ecd8" glowWin={sky !== 'siang' && sky !== 'pagi'} />
      <House x={1.86} z={5.5} w={1.56} roof="#5a4a5e" wall="#8fb6d4" glowWin={sky !== 'siang' && sky !== 'pagi'} />
      <Gazebo x={-2.3} z={6.4} f={f} />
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
      <AtapSeng dew={name === 's1'} />
      <Tangga />
      {ns && <PlaneTex t={T['nampan_' + ns]} p={[-1.0, 2.35, 6.35]} w={1.25} h={0.76} />}
      {name === 's4' && ns && <> {/* pelindung transparan di atas nampan: hujan tidak langsung kena */}
        <mesh position={[-1.0, 2.74, 6.35]} rotation={[0.22, 0, 0]}>
          <boxGeometry args={[1.3, 0.03, 0.85]} />
          <meshBasicMaterial color="#cfeaf8" transparent opacity={0.34} depthWrite={false} />
        </mesh>
        {[-1.57, -0.43].map((x, i) => <Box key={'pel' + i} p={[x, 2.4, 6.48]} s={[0.045, 0.62, 0.045]} c="#8a6238" noink />)}
      </>}
      {name === 's9' && ns && <> {/* naungan anyaman di atas nampan atap seng agar tidak kepanasan */}
        <Box p={[-1.0, 2.9, 6.35]} s={[1.44, 0.045, 0.95]} c="#c8a868" r={[0.14, 0, 0]} noink />
        {Array.from({ length: 7 }, (_, i) => -1.6 + i * 0.2).map((x, i) =>
          <Box key={'naung' + i} p={[x, 2.92, 6.35]} s={[0.07, 0.05, 0.9]} c={i % 2 ? '#a87a42' : '#dcbc7e'} r={[0.14, 0, 0]} noink />)}
        {[-1.6, -0.4].map((x, i) => <Box key={'ntiang' + i} p={[x, 2.48, 6.48]} s={[0.05, 0.78, 0.05]} c="#8a6238" noink />)}
      </>}
      {ps && <PlaneTex t={T['pot_' + ps]} p={[0.56, 0.46, 7.05]} w={1.0} h={0.92} />}
      {(name === 's3' || name === 's4' || name === 's6') && <Disc p={[0.56, 0.02, 7.35]} r={0.62} c="#5a7a96" o={0.75} />}
      {['s2','s3','s6'].includes(name) && <PlaneTex t={T.karung_pupuk} p={[1.05, 0.33, 7.2]} w={0.5} h={0.7} />}
      {name === 's6' && <PlaneTex t={T.karung_tanah} p={[1.08, 0.33, 7.42]} w={0.5} h={0.7} rz={-0.05} />}
    </group>
  );
};

// hujan deras s4
const Rain: React.FC<{ f: number }> = ({ f }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#cfe4f2', transparent: true, opacity: 0.75 }), []);
  return <group>
    {Array.from({ length: 150 }, (_, i) => {
      const x = -1.4 + hash(i + 51) * 3.6, z = 6.5 + hash(i + 81) * 1.6;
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
  if (TEX.pot_sehat) return TEX;
  (['bibit', 'hijau', 'kuning', 'kosong'] as NampanStage[]).forEach((k) => { TEX['nampan_' + k] = nampanTex(k); });
  (['sehat', 'pucat', 'genang', 'busuk'] as PotState[]).forEach((k) => { TEX['pot_' + k] = potTex(k); });
  TEX.karung_pupuk = karungTex('PUPUK', '#2c7a4c');
  TEX.karung_tanah = karungTex('TANAH MAHAL', '#7a4a8a');
  TEX.gayung = gayungTex(); TEX.keranjang = keranjangTex();
  TEX.cardTanah = cardTanahTex(); TEX.cardSepatu = cardSepatuTex();
  TEX.demo1 = demoTex('1', 'TANAH GEMBUR', 'media ringan, akar napas', '#7fe8a8');
  TEX.demo2 = demoTex('2', 'DRAINASE LANCAR', 'lubang bawah jangan mampet', '#8ec8ee');
  TEX.demo3 = demoTex('3', 'SIRAM PAGI SECUKUPNYA', 'cek kelembapan + matahari', '#ffd97a');
  return TEX;
}
export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const T = props();
  // AUDIT PROP: semua prop DIPEGANG tangan / NAPAK tanah / NAPAK atap seng. Siram hanya s3+s9.
  return (
    <group>
      <Kampung f={f} sky={SKY[name]} name={name} />
      {name === 's1' && <> {/* nampan bibit DIPEGANG Raka di tangga menuju atap */}
        <PlaneTex t={T.nampan_bibit} p={[-0.64, 1.2, 6.95]} w={0.74} h={0.45} />
      </>}
      {name === 's3' && <> {/* RT siram berkali-kali (gayung miring di tangan) vs Raka siram secukupnya + drainase menetes */}
        {lf < 300 && <>
          <PlaneTex t={T.gayung} p={[0.58, 0.88, 7.62]} w={0.5} h={0.4} rz={-0.7} />
          <Drops f={f} from={[0.34, 1.02, 7.45]} to={[0.42, 0.9, 7.12]} n={10} arc={0.03} />
        </>}
        {lf >= 176 && lf < 300 && <>
          <PlaneTex t={T.gayung} p={[-1.02, 2.26, 6.9]} w={0.44} h={0.36} rz={0.5} />
          <Drops f={f} from={[-1.24, 2.5, 6.8]} to={[-1.1, 2.48, 6.45]} n={10} arc={0.02} />
          <Drops f={f} from={[-1.0, 2.02, 6.62]} to={[-1.0, 1.9, 6.68]} n={8} arc={0} />
        </>}
      </>}
      {name === 's4' && <Rain f={f} />}
      {name === 's5' && <> {/* keranjang panen NAPAK tanah di depan Raka */}
        <PlaneTex t={T.keranjang} p={[-0.62, 0.34, 7.98]} w={0.78} h={0.64} />
        <Burst pos={[0.66, 0.75, 7.2]} lf={lf} at={8} s={0.45} />
      </>}
      {name === 's6' && <> {/* pupuk ditabur RT ke pot yang tetap menggenang */}
        {lf < 150 && <Drops f={f} from={[0.5, 1.02, 7.55]} to={[0.68, 0.92, 7.12]} col="#e8dcc0" n={24} arc={0.02} />}
      </>}
      {name === 's7' && <Card t={T.cardTanah} pos={[0, 1.24, 7.12]} w={1.02} h={1.02} lf={lf} at={16} from={[-1.0, 2.35, 6.4]} />}
      {name === 's8' && <Card t={T.cardSepatu} pos={[0, 1.24, 7.12]} w={1.02} h={1.02} lf={lf} at={12} />}
      {name === 's9' && <> {/* siram pagi secukupnya + 3 kunci berurutan */}
        {lf >= 184 && lf < 268 && <>
          <PlaneTex t={T.gayung} p={[-1.02, 2.26, 6.9]} w={0.44} h={0.36} rz={0.5} />
          <Drops f={f} from={[-1.24, 2.5, 6.8]} to={[-1.1, 2.48, 6.45]} n={10} arc={0.02} />
          <Drops f={f} from={[-1.0, 2.02, 6.62]} to={[-1.0, 1.9, 6.68]} n={8} arc={0} />
        </>}
        <Card t={T.demo1} pos={[0.2, 2.42, 7.3]} w={0.92} h={0.44} lf={lf} at={24} />
        {lf >= 110 && <Card t={T.demo2} pos={[0.2, 2.42, 7.3]} w={0.92} h={0.44} lf={lf} at={110} />}
        {lf >= 196 && <Card t={T.demo3} pos={[0.2, 2.42, 7.3]} w={0.92} h={0.44} lf={lf} at={196} />}
      </>}
      {name === 's10' && <> {/* nampan kosong DIPEGANG Pak RT dua tangan; lampu teras gazebo menyala senja */}
        <PlaneTex t={T.nampan_kosong} p={[0.55, 0.52, 7.82]} w={0.6} h={0.38} />
        <Glow p={[-2.3, 1.42, 6.57]} s={1.15} />
        <Glow p={[-1.0, 1.68, 6.78]} s={1.0} />
        <Glow p={[2.24, 1.76, 7.06]} s={1.0} />
      </>}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
