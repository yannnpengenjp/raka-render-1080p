// 56_telur set: kampung premium2d adaptasi 55_bawang — wadah pasir telur napak tanah kiri,
// kulkas dua pintu Pak RT kanan (terbuka/kedip/padam/baru), teras berteduh hujan s4,
// dapur s9, pagar bambu, pohon (kanopi pecah, bukan blob), langit per adegan.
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
const SKY: Record<string, SkyKind> = { s1:'pagi', s2:'pagi', s3:'siang', s4:'hujan', s5:'siang', s6:'siang', s7:'siang', s8:'pagi', s9:'pagi', s10:'pagi' };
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

// ---------- prop canvas telur ----------
const telur = (g: CanvasRenderingContext2D, x: number, y: number, r: number, col = '#e8b98a', retak = false) => {
  const grad = g.createLinearGradient(x - r, y - r, x + r, y + r);
  grad.addColorStop(0, '#f7e3c2'); grad.addColorStop(0.55, col); grad.addColorStop(1, '#b97e4e');
  g.fillStyle = grad; g.beginPath(); g.ellipse(x, y, r * 0.8, r, 0, 0, 7); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = Math.max(3, r * 0.1); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(x - r * 0.32, y - r * 0.42, r * 0.2, r * 0.34, -0.4, 0, 7); g.fill();
  g.fillStyle = 'rgba(150,100,60,0.5)';
  for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(x + (hash(x + i * 3.1) - 0.5) * r * 1.1, y + (hash(y + i * 5.3) - 0.5) * r * 1.5, r * 0.06, 0, 7); g.fill(); }
  if (retak) { g.strokeStyle = '#5a3a22'; g.lineWidth = 4; g.beginPath();
    g.moveTo(x - r * 0.4, y - r * 0.5); g.lineTo(x - r * 0.05, y - r * 0.15); g.lineTo(x - r * 0.35, y + r * 0.2); g.lineTo(x + r * 0.1, y + r * 0.55); g.stroke(); }
};
// wadah kayu pasir: telur setengah terkubur di pasir, label PASIR di depan. Napak tanah.
const wadahTex = () => tex(720, 440, (g) => {
  g.clearRect(0, 0, 720, 440);
  // telur baris belakang + depan, setengah tenggelam di pasir
  [150, 280, 410, 540].forEach((x, i) => telur(g, x, 196 - (i % 2) * 14, 52));
  [215, 360, 505].forEach((x) => telur(g, x, 238, 58, '#dfa878'));
  // gundukan pasir menutup separuh telur
  g.fillStyle = '#e3c184'; g.beginPath(); g.ellipse(360, 292, 330, 78, 0, Math.PI, 0); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 7; g.stroke();
  g.fillStyle = '#c9a35e';
  for (let i = 0; i < 90; i++) { g.beginPath(); g.arc(60 + hash(i + 3) * 600, 238 + hash(i + 17) * 62, 3 + hash(i + 29) * 6, 0, 7); g.fill(); }
  g.fillStyle = '#f4dcA8';
  for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(70 + hash(i + 51) * 580, 232 + hash(i + 67) * 52, 2.5 + hash(i + 71) * 4, 0, 7); g.fill(); }
  // badan wadah kayu papan
  const grad = g.createLinearGradient(0, 280, 0, 430);
  grad.addColorStop(0, '#a87a42'); grad.addColorStop(1, '#7a5230');
  g.fillStyle = grad; g.beginPath();
  g.moveTo(40, 282); g.lineTo(680, 282); g.lineTo(644, 424); g.lineTo(76, 424); g.closePath(); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 9; g.stroke();
  g.strokeStyle = 'rgba(70,44,22,0.6)'; g.lineWidth = 7;
  [330, 378].forEach((y) => { g.beginPath(); g.moveTo(52 + (y - 282) * 0.22, y); g.lineTo(668 - (y - 282) * 0.22, y); g.stroke(); });
  [180, 360, 540].forEach((x) => { g.beginPath(); g.moveTo(x, 286); g.lineTo(x - (x - 360) * 0.06, 420); g.stroke(); });
  g.fillStyle = '#c89858'; rr(g, 26, 262, 668, 36, 14); g.fill(); // bibir wadah
  g.strokeStyle = '#241726'; g.lineWidth = 7; rr(g, 26, 262, 668, 36, 14); g.stroke();
  g.fillStyle = '#3a2a1a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'PASIR', 200, 46); g.fillText('PASIR', 360, 356);
});
type KulkasState = 'terbuka' | 'kedipOn' | 'kedipOff' | 'padam' | 'baru';
// kulkas dua pintu: terbuka=rak telur + lampu dalam; kedip=lampu indikator berkedip;
// padam=gelap pintu renggang; baru=lebih besar mengkilap stiker BARU. Napak tanah.
const kulkasTex = (state: KulkasState) => tex(560, 1100, (g) => {
  g.clearRect(0, 0, 560, 1100);
  const dark = state === 'padam';
  const body = dark ? ['#6e7a82', '#46525a'] : state === 'baru' ? ['#eaf4fa', '#a8c8dc'] : ['#dfe9ee', '#9fb4c0'];
  const grad = g.createLinearGradient(0, 0, 560, 0);
  grad.addColorStop(0, body[0]); grad.addColorStop(0.5, body[1]); grad.addColorStop(1, body[0]);
  g.fillStyle = grad; rr(g, 70, 30, 420, 1020, 36); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 10; rr(g, 70, 30, 420, 1020, 36); g.stroke();
  g.fillStyle = '#2c3438'; rr(g, 110, 1050, 90, 34, 10); g.fill(); rr(g, 360, 1050, 90, 34, 10); g.fill(); // kaki napak
  if (state === 'terbuka') {
    // interior terang: rak-rak telur
    g.fillStyle = '#fff6dc'; rr(g, 96, 56, 368, 968, 28); g.fill();
    g.strokeStyle = '#8aa4ae'; g.lineWidth = 6; rr(g, 96, 56, 368, 968, 28); g.stroke();
    const glow = g.createRadialGradient(280, 200, 20, 280, 200, 420);
    glow.addColorStop(0, 'rgba(255,230,150,0.75)'); glow.addColorStop(1, 'rgba(255,230,150,0)');
    g.fillStyle = glow; g.fillRect(96, 56, 368, 968);
    [300, 540, 780].forEach((y, ri) => {
      g.fillStyle = '#b8ccd4'; rr(g, 112, y, 336, 22, 10); g.fill();
      g.strokeStyle = '#241726'; g.lineWidth = 5; rr(g, 112, y, 336, 22, 10); g.stroke();
      // tray telur di rak
      g.fillStyle = '#c9a35e'; rr(g, 130, y - 34, 300, 36, 10); g.fill(); g.stroke();
      [175, 245, 315, 385].forEach((x) => telur(g, x, y - 62, 40, ri === 1 ? '#f2e2cc' : '#e8b98a'));
    });
    g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(280, 130, 30, 0, 7); g.fill();
    g.strokeStyle = '#241726'; g.lineWidth = 5; g.stroke();
    // pintu kiri terbuka menyamping (panel miring di sisi kiri)
    g.fillStyle = '#cfe0e8'; g.beginPath();
    g.moveTo(70, 60); g.lineTo(-30, 130); g.lineTo(-30, 990); g.lineTo(70, 1020); g.closePath(); g.fill();
    g.strokeStyle = '#241726'; g.lineWidth = 9; g.stroke();
    g.fillStyle = '#eef6fa'; rr(g, 8, 300, 44, 180, 14); g.fill(); g.stroke(); // rak pintu
    telur(g, 30, 360, 26); telur(g, 30, 440, 26);
  } else {
    // dua pintu tertutup: freezer atas + chiller bawah, gagang, display suhu
    g.strokeStyle = '#241726'; g.lineWidth = 7;
    g.beginPath(); g.moveTo(74, 392); g.lineTo(486, 392); g.stroke();
    g.fillStyle = dark ? '#39444a' : '#7a8f9a';
    rr(g, 448, 150, 22, 190, 11); g.fill(); rr(g, 448, 440, 22, 260, 11); g.fill(); // gagang kanan
    g.strokeStyle = '#241726'; g.lineWidth = 5; rr(g, 448, 150, 22, 190, 11); g.stroke(); rr(g, 448, 440, 22, 260, 11); g.stroke();
    // display suhu
    g.fillStyle = dark ? '#141a1e' : '#10202c'; rr(g, 150, 120, 180, 104, 18); g.fill();
    g.strokeStyle = '#241726'; g.lineWidth = 6; rr(g, 150, 120, 180, 104, 18); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (state === 'kedipOn' || state === 'kedipOff') {
      const on = state === 'kedipOn';
      g.fillStyle = on ? '#ffb03a' : '#5a4632'; fit(g, '18°', 140, 72); g.fillText('18°', 240, 174);
      g.fillStyle = on ? '#ff5030' : '#6e3a30'; g.beginPath(); g.arc(392, 140, 26, 0, 7); g.fill();
      g.strokeStyle = '#241726'; g.lineWidth = 5; g.stroke();
      if (on) { g.strokeStyle = 'rgba(255,120,60,0.85)'; g.lineWidth = 8; g.lineCap = 'round';
        for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2;
          g.beginPath(); g.moveTo(392 + Math.cos(a) * 40, 140 + Math.sin(a) * 40);
          g.lineTo(392 + Math.cos(a) * 62, 140 + Math.sin(a) * 62); g.stroke(); } }
      g.fillStyle = '#c8432a'; fit(g, 'LISTRIK?', 300, 52); g.fillText('LISTRIK?', 280, 300);
    } else if (state === 'baru') {
      g.fillStyle = '#7fe8f4'; fit(g, '4°', 140, 72); g.fillText('4°', 240, 174);
      g.fillStyle = '#c8432a'; g.beginPath(); g.arc(396, 196, 74, 0, 7); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 7; g.stroke();
      g.fillStyle = '#fff'; fit(g, 'BARU', 110, 52); g.fillText('BARU', 396, 198);
      // pita peresmian menyilang pintu bawah
      g.strokeStyle = '#e86a8a'; g.lineWidth = 26; g.beginPath();
      g.moveTo(84, 560); g.lineTo(476, 760); g.stroke();
      g.fillStyle = '#f28ab8'; g.beginPath(); g.ellipse(248, 642, 44, 30, -0.6, 0, 7); g.fill();
      g.beginPath(); g.ellipse(318, 678, 44, 30, 0.6, 0, 7); g.fill();
      g.strokeStyle = '#241726'; g.lineWidth = 5; g.beginPath(); g.arc(282, 660, 20, 0, 7); g.stroke();
    } else { // padam
      g.fillStyle = '#3a4a52'; fit(g, '--°', 140, 66); g.fillText('--°', 240, 174);
      g.fillStyle = 'rgba(20,26,30,0.55)'; rr(g, 70, 30, 420, 1020, 36); g.fill(); // gelap padam
      g.strokeStyle = '#0e1418'; g.lineWidth = 9; // celah pintu renggang gelap
      g.beginPath(); g.moveTo(486, 60); g.lineTo(512, 1020); g.stroke();
    }
    if (!dark) { g.fillStyle = 'rgba(255,255,255,0.4)'; rr(g, 104, 70, 52, 920, 24); g.fill(); } // kilap bodi
  }
});
const bukuTex = () => tex(480, 560, (g) => { // buku catatan terbuka: garis + sketsa telur + angka suhu
  g.clearRect(0, 0, 480, 560);
  g.fillStyle = '#2c6e8a'; rr(g, 26, 26, 428, 508, 26); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 9; rr(g, 26, 26, 428, 508, 26); g.stroke();
  g.fillStyle = '#fff8e8'; rr(g, 52, 52, 376, 456, 18); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 5; rr(g, 52, 52, 376, 456, 18); g.stroke();
  g.strokeStyle = 'rgba(90,140,180,0.55)'; g.lineWidth = 4;
  for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(84, 300 + i * 30); g.lineTo(396, 300 + i * 30); g.stroke(); }
  telur(g, 150, 168, 74);
  g.fillStyle = '#c8432a'; g.textAlign = 'left'; g.textBaseline = 'middle';
  fit(g, 'TELUR', 170, 54); g.fillText('TELUR', 248, 128);
  g.fillStyle = '#2c6e8a'; fit(g, 'PASIR 27°', 190, 42); g.fillText('PASIR 27°', 248, 192);
  fit(g, 'KULKAS 18°', 190, 42); g.fillText('KULKAS 18°', 248, 246);
  g.strokeStyle = '#e8a33a'; g.lineWidth = 17; g.lineCap = 'round'; // pensil menyilang bawah
  g.beginPath(); g.moveTo(96, 486); g.lineTo(360, 430); g.stroke();
  g.fillStyle = '#3a2a1a'; g.beginPath(); g.moveTo(360, 430); g.lineTo(392, 424); g.lineTo(368, 448); g.closePath(); g.fill();
});
const sekopTex = () => tex(440, 520, (g) => { // sekop kecil + pasir di bilahnya
  g.clearRect(0, 0, 440, 520);
  g.strokeStyle = '#8a6238'; g.lineWidth = 34; g.lineCap = 'round';
  g.beginPath(); g.moveTo(330, 60); g.lineTo(210, 270); g.stroke();
  g.strokeStyle = '#241726'; g.lineWidth = 6;
  g.beginPath(); g.moveTo(352, 84); g.lineTo(232, 294); g.stroke();
  g.fillStyle = '#c8432a'; g.beginPath(); g.arc(344, 52, 42, 0, 7); g.fill(); // gagang D
  g.strokeStyle = '#241726'; g.lineWidth = 8; g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(344, 52, 18, 0, 7); g.fill(); g.stroke();
  const grad = g.createLinearGradient(60, 260, 300, 500);
  grad.addColorStop(0, '#b8ccd4'); grad.addColorStop(1, '#6e8894');
  g.fillStyle = grad; g.beginPath(); // bilah sekop RUNCING (spade) menancap pasir wadah
  g.moveTo(210, 248); g.quadraticCurveTo(316, 320, 286, 430);
  g.quadraticCurveTo(262, 500, 168, 512); g.quadraticCurveTo(84, 486, 70, 392);
  g.quadraticCurveTo(66, 300, 210, 248); g.closePath(); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 9; g.stroke();
  g.strokeStyle = 'rgba(36,23,38,0.45)'; g.lineWidth = 7; // rusuk tengah bilah
  g.beginPath(); g.moveTo(196, 272); g.quadraticCurveTo(196, 390, 172, 492); g.stroke();
  g.fillStyle = '#e3c184'; g.beginPath(); g.ellipse(172, 446, 82, 44, -0.15, 0, 7); g.fill(); // pasir di ujung bilah
  g.strokeStyle = '#a87f42'; g.lineWidth = 5; g.stroke();
  g.fillStyle = '#c9a35e';
  for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(110 + hash(i + 7) * 130, 416 + hash(i + 19) * 52, 4 + hash(i + 31) * 6, 0, 7); g.fill(); }
});
const termoTex = () => tex(240, 640, (g) => { // termometer ditancap di pasir wadah
  g.clearRect(0, 0, 240, 640);
  g.fillStyle = '#fff8e8'; rr(g, 62, 24, 116, 520, 54); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 9; rr(g, 62, 24, 116, 520, 54); g.stroke();
  g.fillStyle = '#e8eef2'; rr(g, 102, 70, 36, 420, 18); g.fill();
  g.fillStyle = '#e84a30'; rr(g, 108, 210, 24, 300, 12); g.fill(); // kolom merah naik
  g.beginPath(); g.arc(120, 540, 58, 0, 7); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 8; g.stroke();
  g.strokeStyle = '#3a4a52'; g.lineWidth = 6;
  [110, 180, 250, 320, 390].forEach((y, i) => { g.beginPath(); g.moveTo(142, y); g.lineTo(i % 2 ? 162 : 172, y); g.stroke(); });
  g.fillStyle = '#c8432a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, '27°', 100, 52); g.fillText('27°', 120, 452);
});
const keranjangTelurTex = () => tex(640, 520, (g) => { // keranjang anyaman penuh telur + pegangan lengkung
  g.clearRect(0, 0, 640, 520);
  g.strokeStyle = '#8a5f30'; g.lineWidth = 26; g.lineCap = 'round';
  g.beginPath(); g.arc(320, 262, 218, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); // pegangan
  g.strokeStyle = '#241726'; g.lineWidth = 5;
  g.beginPath(); g.arc(320, 262, 232, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  [150, 260, 370, 480].forEach((x, i) => telur(g, x, 238 - (i % 2) * 18, 62));
  [205, 320, 435].forEach((x) => telur(g, x, 196, 58, '#f2e2cc'));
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
const kacamataTex = () => tex(720, 360, (g) => { // kacamata berembun: lensa buram + tetes embun
  g.clearRect(0, 0, 720, 360);
  const lens = (cx: number) => {
    const grad = g.createRadialGradient(cx - 40, 130, 20, cx, 180, 170);
    grad.addColorStop(0, 'rgba(214,240,252,0.94)'); grad.addColorStop(0.7, 'rgba(158,206,238,0.92)'); grad.addColorStop(1, 'rgba(112,176,222,0.95)');
    g.fillStyle = grad; rr(g, cx - 138, 78, 276, 204, 84); g.fill();
    g.strokeStyle = '#241726'; g.lineWidth = 17; rr(g, cx - 138, 78, 276, 204, 84); g.stroke();
    // tetes embun + jalur tetesan
    for (let i = 0; i < 42; i++) {
      const x = cx - 116 + hash(i + cx) * 232, y = 98 + hash(i * 3 + cx) * 164;
      g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(x, y, 4 + hash(i * 7) * 9, 0, 7); g.fill();
      g.fillStyle = 'rgba(120,170,205,0.5)'; g.beginPath(); g.arc(x + 3, y + 4, 3 + hash(i * 7) * 6, 0, 7); g.fill();
    }
    g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 9; g.lineCap = 'round';
    [-64, 8, 76].forEach((dx) => { g.beginPath(); g.moveTo(cx + dx, 112);
      g.quadraticCurveTo(cx + dx + 12, 180, cx + dx - 5, 252); g.stroke(); });
  };
  lens(186); lens(534);
  g.strokeStyle = '#241726'; g.lineWidth = 15; g.lineCap = 'round';
  g.beginPath(); g.moveTo(324, 138); g.quadraticCurveTo(360, 112, 396, 138); g.stroke(); // jembatan
  g.lineWidth = 13;
  g.beginPath(); g.moveTo(50, 126); g.quadraticCurveTo(18, 108, 4, 78); g.stroke(); // tangkai
  g.beginPath(); g.moveTo(670, 126); g.quadraticCurveTo(702, 108, 716, 78); g.stroke();
});
// Kartu edukasi s7: telur BESAR pori-pori + embun, banner TERASA SEJUK BELUM TENTU AMAN
const cardTelurTex = () => tex(760, 760, (g) => {
  g.clearRect(0, 0, 760, 760);
  g.fillStyle = '#10202c'; rr(g, 6, 6, 748, 748, 40); g.fill();
  g.strokeStyle = '#8ec8ee'; g.lineWidth = 8; rr(g, 6, 6, 748, 748, 40); g.stroke();
  g.fillStyle = '#ffd97a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'KULIT TELUR BERPORI-PORI', 700, 46); g.fillText('KULIT TELUR BERPORI-PORI', 380, 56);
  // telur raksasa tengah
  const grad = g.createLinearGradient(200, 120, 560, 620);
  grad.addColorStop(0, '#f7e3c2'); grad.addColorStop(0.55, '#e8b98a'); grad.addColorStop(1, '#b97e4e');
  g.fillStyle = grad; g.beginPath(); g.ellipse(380, 372, 196, 248, 0, 0, 7); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 10; g.stroke();
  // pori-pori: titik-titik kecil rapat di seluruh kulit
  for (let i = 0; i < 220; i++) {
    const a = hash(i + 11) * Math.PI * 2, d = Math.sqrt(hash(i + 31));
    const x = 380 + Math.cos(a) * d * 172, y = 372 + Math.sin(a) * d * 222;
    g.fillStyle = i % 3 ? 'rgba(150,102,62,0.42)' : 'rgba(120,80,48,0.55)';
    g.beginPath(); g.arc(x, y, 3 + hash(i + 51) * 4.5, 0, 7); g.fill();
  }
  // embun: tetes besar mengkilap + jalur tetesan
  for (let i = 0; i < 30; i++) {
    const a = hash(i + 101) * Math.PI * 2, d = Math.sqrt(hash(i + 131)) * 0.88;
    const x = 380 + Math.cos(a) * d * 172, y = 372 + Math.sin(a) * d * 222, r = 8 + hash(i + 151) * 13;
    g.fillStyle = 'rgba(190,226,248,0.92)'; g.beginPath(); g.ellipse(x, y, r * 0.8, r, 0, 0, 7); g.fill();
    g.strokeStyle = 'rgba(90,140,180,0.7)'; g.lineWidth = 3; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.95)'; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.35, r * 0.28, 0, 7); g.fill();
  }
  g.strokeStyle = 'rgba(200,232,252,0.8)'; g.lineWidth = 10; g.lineCap = 'round';
  [-96, -18, 72].forEach((dx) => { g.beginPath(); g.moveTo(380 + dx, 210);
    g.quadraticCurveTo(380 + dx + 18, 380, 380 + dx - 8, 540); g.stroke(); });
  // kaca pembesar menunjuk pori (kiri atas telur)
  g.fillStyle = 'rgba(200,232,252,0.35)'; g.beginPath(); g.arc(196, 212, 84, 0, 7); g.fill();
  g.strokeStyle = '#ffd97a'; g.lineWidth = 14; g.stroke();
  g.strokeStyle = '#8a5f30'; g.lineWidth = 26;
  g.beginPath(); g.moveTo(252, 276); g.lineTo(330, 360); g.stroke();
  g.fillStyle = '#5a3a22';
  for (let i = 0; i < 26; i++) { g.beginPath();
    g.arc(196 + (hash(i + 201) - 0.5) * 128, 212 + (hash(i + 231) - 0.5) * 128, 5 + hash(i + 251) * 6, 0, 7); g.fill(); }
  g.fillStyle = '#c8432a'; rr(g, 58, 636, 644, 84, 22); g.fill();
  g.fillStyle = '#fff'; fit(g, 'TERASA SEJUK BELUM TENTU AMAN', 600, 46);
  g.fillText('TERASA SEJUK BELUM TENTU AMAN', 380, 680);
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
  // wadah pasir tampil s1-s6+s10; kulkas: s2 terbuka, s3 lampu berkedip (blink per 15 frame),
  // s4-s5 padam, s6 baru lebih besar, s9 di dapur. s1/s7/s8/s10 tanpa kulkas.
  const ks = null;
  const wadahTampil = false;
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
      {/* batu pijakan (BUKAN di dapur s9) */}
      {true && [[-1.3, 8.15], [-0.75, 7.95], [-0.18, 8.2], [0.42, 7.98], [1.0, 8.22], [1.55, 8.0]].map(([x, z], i) => (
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
      {true && [[-2.55, 8.3], [2.6, 8.35]].map(([x, z], i) => (
        <group key={'fpot' + i}>
          <Cyl p={[x, 0.19, z]} rt={0.2} rb={0.15} h={0.38} c="#a8542e" seg={14} />
          <Canopy x={x} y={0.56} z={z} r={0.34} seed={x > 0 ? 601 : 607} />
        </group>
      ))}
      {/* framing pohon besar kiri-depan ala referensi (kanopi masuk frame atas-kiri) */}
      {true && <>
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
      {true && [[-2.3,8.9],[-1.7,9.25],[2.35,8.95],[1.75,9.3],[-2.55,8.45],[2.6,8.5]].map(([x,z],i) => (
        <group key={'fg'+i}>
          <Sph p={[x, 0.11, z]} s={[0.34, 0.14, 0.27]} c={i % 2 ? '#2c6e34' : '#3d8542'} noink />
          <Sph p={[x + 0.2, 0.08, z + 0.1]} s={[0.22, 0.1, 0.18]} c="#579c4c" noink />
          {[0,1,2].map((k) => <Sph key={k} p={[x - 0.14 + k * 0.15, 0.26, z + 0.08]} s={[0.035,0.035,0.035]} c={['#f28ab8','#ffd97a','#ffffff'][k]} />)}
        </group>))}
      {/* foreground rumput/bunga sudut bawah (v9): dua rumpun besar kiri-kanan + lapis kecil lebih jauh,
          tengah frame tetap bersih untuk tokoh/batu pijakan */}
      {/* gate9 fix: kartu foreground dikecilkan drastis (1.95x1.71 -> 1.2x1.05) + digeser ke
          sudut + diturunkan; rumput sudut tetap hidup tapi tidak lagi bilah raksasa menutup tokoh */}
      {true && <PlaneTex t={fg} p={[-1.72, 0.45, 9.55]} w={1.45} h={1.27} soft />}
      {true && <PlaneTex t={fg} p={[1.76, 0.43, 9.6]} w={1.45} h={1.27} flip soft />}
      {true && <PlaneTex t={fg} p={[-2.12, 0.28, 9.25]} w={0.82} h={0.72} soft />}
      {true && <PlaneTex t={fg} p={[2.15, 0.27, 9.3]} w={0.82} h={0.72} flip soft />}
      {/* taburan halus tengah-bawah (v16): bunga pipih + rumpun rumput kecil di tanah depan
          (z>=8.6, di depan batu pijakan) mengisi foreground tengah yang kosong di v15,
          ukuran membesar ke kamera, tidak menutup tokoh */}
      {true && Array.from({ length: 34 }, (_, i) => {
        const z = 8.65 + hash(i + 1201) * 1.7;
        const x = (hash(i + 1231) - 0.5) * 2.7 * (0.55 + (z - 8.65) * 0.35);
        const r = 0.02 + (z - 8.65) * 0.016;
        return <group key={'midf' + i}>
          <Disc p={[x, 0.016, z]} r={r} c={['#f7a8c4', '#ffd97a', '#ffffff', '#f28a7a'][i % 4]} o={0.6} />
          <Disc p={[x, 0.02, z]} r={r * 0.38} c="#f2b234" o={0.75} />
        </group>;
      })}
      {true && Array.from({ length: 42 }, (_, i) => {
        const z = 8.6 + hash(i + 1301) * 1.85;
        const x = (hash(i + 1331) - 0.5) * 2.9 * (0.55 + (z - 8.6) * 0.35);
        const w = 0.04 + hash(i + 1361) * 0.03 + (z - 8.6) * 0.02;
        return <Disc key={'midg' + i} p={[x, 0.012, z]} r={w * 1.7}
          c={i % 3 ? '#2f7a34' : '#3d9142'} o={0.3} />;
      })}
      {wadahTampil && <PlaneTex t={T.wadah} p={[-0.88, 0.32, 7.18]} w={1.0} h={0.64} />}
      {false && <PlaneTex t={T.termo} p={[-1.18, 0.7, 7.34]} w={0.2} h={0.54} rz={0.08} />}
      {ks && (name === 's6'
        ? <PlaneTex t={T.kulkas_baru} p={[0.72, 1.04, 6.92]} w={0.92} h={2.08} />
        : <PlaneTex t={T['kulkas_' + ks]} p={[0.78, 0.95, 6.95]} w={0.84} h={1.9} />)}
      {name === 's2' && <Glow p={[0.78, 1.35, 7.25]} s={1.1} />}
      {name === 's3' && ks === 'kedipOn' && <Glow p={[0.98, 1.62, 7.2]} s={0.55} />}
      {false && <> {/* teras berteduh: atap miring + tiang di atas tokoh, hujan hanya di depan teras */}
        <Box p={[0, 2.06, 7.3]} s={[3.5, 0.07, 1.85]} c="#7a4a3a" r={[0.13, 0, 0]} noink />
        {Array.from({ length: 15 }, (_, i) => -1.68 + i * 0.24).map((x, i) =>
          <Box key={'seng' + i} p={[x, 2.1, 7.3]} s={[0.07, 0.04, 1.85]} c={i % 2 ? '#8a5a48' : '#6b4034'} r={[0.13, 0, 0]} noink />)}
        <Box p={[0, 1.92, 8.16]} s={[3.5, 0.09, 0.07]} c="#5f4028" noink />
        {[-1.62, 1.62].map((x, i) => <Box key={'tiang' + i} p={[x, 0.96, 8.08]} s={[0.1, 1.92, 0.1]} c="#5f4028" noink />)}
        <Sph p={[-1.25, 1.78, 7.6]} s={[0.07, 0.09, 0.07]} c="#ffcf7a" noink />
        <Glow p={[-1.25, 1.78, 7.72]} s={0.8} />
      </>}
      {false && <> {/* dapur: dinding krem + keramik, jendela, rak telur, meja, kulkas baru, lantai ubin */}
        <Box p={[0, 1.55, 6.18]} s={[5.2, 3.1, 0.1]} c="#f2e2c4" noink />
        <Box p={[0, 0.55, 6.24]} s={[5.2, 1.1, 0.06]} c="#a8c8b8" noink />
        {Array.from({ length: 13 }, (_, i) => -2.4 + i * 0.4).map((x, i) =>
          <Box key={'ubin' + i} p={[x, 0.55, 6.28]} s={[0.03, 1.1, 0.02]} c="#7fa894" noink />)}
        <Box p={[0, 0.02, 8.9]} s={[6.4, 0.04, 5.6]} c="#e8d8bc" noink />
        {[6.9, 7.7, 8.5, 9.3, 10.1].map((z, i) => <Box key={'lantai' + i} p={[0, 0.045, z]} s={[6.4, 0.012, 0.035]} c="#cbb894" noink />)}
        <Box p={[-1.12, 1.85, 6.26]} s={[0.85, 1.0, 0.07]} c="#4e3018" noink />
        <Box p={[-1.12, 1.85, 6.3]} s={[0.7, 0.85, 0.04]} c="#bfe0f2" noink />
        <Box p={[-1.12, 1.85, 6.33]} s={[0.05, 0.85, 0.02]} c="#4e3018" noink />
        <Box p={[-1.12, 1.85, 6.33]} s={[0.7, 0.05, 0.02]} c="#4e3018" noink />
        <Glow p={[-1.12, 1.85, 6.45]} s={1.0} />
        <Box p={[1.02, 1.72, 6.3]} s={[1.15, 0.06, 0.3]} c="#8a6238" noink />
        <PlaneTex t={T.keranjang} p={[0.84, 1.98, 6.34]} w={0.52} h={0.42} />
        <Cyl p={[1.28, 1.9, 6.34]} rt={0.09} rb={0.09} h={0.3} c="#c8432a" noink />
        <Box p={[-1.02, 0.42, 6.62]} s={[1.7, 0.84, 0.55]} c="#7a9a8a" noink />
        <Box p={[-1.02, 0.88, 6.62]} s={[1.82, 0.08, 0.66]} c="#a87a42" noink />
        <PlaneTex t={T.wadah} p={[-1.02, 1.14, 6.68]} w={0.72} h={0.46} />
        <PlaneTex t={T.kulkas_baru} p={[1.24, 0.98, 6.55]} w={0.8} h={1.96} />
      </>}
    </group>
  );
};

// hujan deras s4
const Rain: React.FC<{ f: number }> = ({ f }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#cfe4f2', transparent: true, opacity: 0.75 }), []);
  return <group>
    {Array.from({ length: 150 }, (_, i) => {
      const sxr = hash(i + 51); const x = (sxr < 0.5 ? -2.3 + sxr * 2.2 : 1.2 + (sxr - 0.5) * 2.2), z = 8.3 + hash(i + 81) * 1.3;
      const y = 3.1 - (((f * 0.16 + hash(i + 91) * 3.1) % 3.1));
      return <mesh key={i} material={m} position={[x + y * 0.08, y, z]} rotation={[0, 0, 0.22]}><boxGeometry args={[0.012, 0.17, 0.012]} /></mesh>;
    })}
    {Array.from({ length: 110 }, (_, i) => { // hujan deras di latar belakang teras
      const x = -2.4 + hash(i + 151) * 4.8, z = 6.3 + hash(i + 181) * 0.35;
      const y = 3.2 - (((f * 0.17 + hash(i + 191) * 3.2) % 3.2));
      return <mesh key={'bg' + i} material={m} position={[x + y * 0.08, y, z]} rotation={[0, 0, 0.22]}><boxGeometry args={[0.014, 0.2, 0.014]} /></mesh>;
    })}
    {[[-1.2, 7.7, 0.42], [0.15, 8.05, 0.55], [1.25, 7.75, 0.46], [-0.4, 7.35, 0.34], [0.85, 8.3, 0.4], [0.55, 8.9, 0.52]].map(([x, z, r], i) =>
      <Disc key={'p' + i} p={[x, 0.02, z]} r={r} c="#6e8aa2" o={0.85} />)}
    {/* cipratan di tanah + tetesan dari ujung atap teras */}
    {Array.from({ length: 36 }, (_, i) => {
      const u = ((f * 2.2 + i * 7.3) % 12) / 12;
      return <Disc key={'sp' + i} p={[-1.9 + hash(i + 401) * 3.8, 0.025, 8.4 + hash(i + 431) * 1.2]} r={0.03 + u * 0.09} c="#d8ecf8" o={0.75 * (1 - u)} />;
    })}
    {Array.from({ length: 22 }, (_, i) => { // tetesan dari ujung atap teras z=8.16
      const y = 1.9 - (((f * 0.09 + hash(i + 501) * 1.9) % 1.9));
      return <mesh key={'dr' + i} material={m} position={[(hash(i + 531) < 0.5 ? -1.75 + hash(i + 531) * 1.1 : 1.2 + hash(i + 531) * 1.1), y, 8.18]}><boxGeometry args={[0.014, 0.09, 0.014]} /></mesh>;
    })}
  </group>;
};


const ayamTex = (state: string) => tex(720, 560, (g) => {
  g.clearRect(0,0,720,560);
  // kaki panggangan + badan + bara
  g.strokeStyle='#241726'; g.lineWidth=14;
  [[150,560,190,400],[570,560,530,400]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();});
  g.fillStyle='#3a3a42'; rr(g,80,330,560,120,26); g.fill(); g.stroke();
  for(let i=0;i<26;i++){const x=120+hash(i*3.1)*480,y=355+hash(i*7.7)*70;
    g.fillStyle=i%3?'#e85a24':'#ffb03a';g.beginPath();g.ellipse(x,y,26,15,0,0,7);g.fill();}
  g.strokeStyle='#8a8a94';g.lineWidth=7;
  for(let i=0;i<9;i++){g.beginPath();g.moveTo(95,318+i*4);g.lineTo(625,318+i*4);g.stroke();}
  // ayam utuh di atas panggangan
  const cols:Record<string,[string,string,string]>={gosong:['#4a3428','#241612','#120a08'],gelap:['#8a4a24','#5a2c14','#331708'],
    mengilap:['#e89a4a','#b85f22','#7a3a12'],pucat:['#e8c8a0','#d8a878','#b07a4a'],keemasan:['#f2b45a','#d97e2e','#9a4e16']};
  const [hi,mid,lo]=cols[state]||cols.keemasan;
  const grad=g.createRadialGradient(300,190,30,360,250,240);
  grad.addColorStop(0,hi);grad.addColorStop(0.55,mid);grad.addColorStop(1,lo);
  g.fillStyle=grad;g.strokeStyle='#241726';g.lineWidth=12;
  g.beginPath();g.ellipse(360,245,215,125,-0.08,0,7);g.fill();g.stroke();
  // paha + sayap
  g.beginPath();g.ellipse(205,300,95,62,0.7,0,7);g.fill();g.stroke();
  g.beginPath();g.ellipse(500,205,105,55,-0.5,0,7);g.fill();g.stroke();
  g.strokeStyle='#f4ead6';g.lineWidth=20;g.beginPath();g.moveTo(140,345);g.lineTo(95,395);g.stroke();
  g.fillStyle='#f4ead6';g.beginPath();g.arc(88,402,24,0,7);g.fill();g.strokeStyle='#241726';g.lineWidth=7;g.stroke();
  // kilau saus / gosong
  if(state==='mengilap'||state==='keemasan'){g.fillStyle='rgba(255,255,255,0.5)';
    g.beginPath();g.ellipse(300,195,105,34,-0.25,0,7);g.fill();}
  if(state==='gosong'||state==='gelap'){g.fillStyle='rgba(10,6,4,0.75)';
    for(let i=0;i<16;i++){g.beginPath();g.ellipse(210+hash(i*5.3)*300,180+hash(i*9.1)*130,34+hash(i)*30,18,hash(i)*3,0,7);g.fill();}}
  // asap tipis
  g.strokeStyle='rgba(230,235,245,0.55)';g.lineWidth=13;g.lineCap='round';
  [260,360,460].forEach((x,i)=>{g.beginPath();g.moveTo(x,115);g.bezierCurveTo(x-28,70,x+30,45,x-8,8);g.stroke();});
});
const plateTex = (label: string, state: string) => tex(560, 420, (g) => {
  g.clearRect(0,0,560,420);
  g.fillStyle='#f7f2e6';g.strokeStyle='#241726';g.lineWidth=10;
  g.beginPath();g.ellipse(280,265,245,105,0,0,7);g.fill();g.stroke();
  g.fillStyle='#e2d8c4';g.beginPath();g.ellipse(280,258,195,78,0,0,7);g.fill();
  const cols:Record<string,string>={gelap:'#5a2c14',keemasan:'#d97e2e',gosong:'#241612'};
  g.fillStyle=cols[state]||'#d97e2e';
  g.beginPath();g.ellipse(280,225,150,82,-0.06,0,7);g.fill();g.stroke();
  g.fillStyle='rgba(255,255,255,0.45)';g.beginPath();g.ellipse(235,195,62,20,-0.3,0,7);g.fill();
  if(label){g.fillStyle='#241726';rr(g,238,320,84,72,14);g.fill();
    g.fillStyle='#ffd94a';g.font='bold 54px sans-serif';g.textAlign='center';g.fillText(label,280,375);}
});
const basinTex = () => tex(720, 480, (g) => {
  g.clearRect(0,0,720,480);
  g.fillStyle='#4a7a9a';g.strokeStyle='#241726';g.lineWidth=12;
  g.beginPath();g.moveTo(70,190);g.lineTo(650,190);g.lineTo(590,450);g.lineTo(130,450);g.closePath();g.fill();g.stroke();
  g.fillStyle='#bfe4f2';g.beginPath();g.ellipse(360,192,292,48,0,0,7);g.fill();g.stroke();
  for(let i=0;i<14;i++){g.fillStyle='rgba(255,255,255,0.85)';g.beginPath();
    g.arc(130+hash(i*3.7)*460,165+hash(i*8.3)*45,16+hash(i)*20,0,7);g.fill();}
  // tumpukan piring kotor di samping
  for(let i=0;i<5;i++){g.fillStyle=i%2?'#f7f2e6':'#e8dcc4';
    g.beginPath();g.ellipse(610,150-i*26,95,30,0,0,7);g.fill();g.stroke();}
});


// ---- prop cabai: wadah bekas Raka (kaki+lubang drainase) vs pot besar Pak RT ----
function plantTex(kind:string){return tex(640,800,(g)=>{
 g.clearRect(0,0,640,800);
 const big=kind.startsWith('pot'), stage=kind.split('_')[1];
 const cx=320, topY=big?470:500, botY=big?740:720, topW=big?230:190, botW=big?170:150;
 // tanaman bertahap
 const hgt:Record<string,number>={kosong:0,bibit:230,segar:340,kuning:300,stres:280,kecil:300,panen:395};
 const h=hgt[stage]||0;
 if(h>0){ const sick=['kuning','stres','kecil'].includes(stage);
  const leafCols=sick?['#b8a83e','#c8b84a','#8a9440','#d8c85e']:['#1f6b2e','#2f8a3a','#43a84c','#5cb85a','#74c96a'];
  const rnd=(s:number)=>{const v=Math.sin(s*127.1+kind.length*311.7)*43758.5453;return v-Math.floor(v);};
  // batang bercabang menyebar (bukan satu tiang daun berderet)
  const branches=stage==='bibit'?3:5;
  const tips:[number,number][]=[];
  g.lineCap='round';
  for(let b=0;b<branches;b++){const spread=(b/(branches-1)-0.5)*2, bh=h*(0.62+0.38*(1-Math.abs(spread)))*(0.9+rnd(b+3)*0.18);
   const tx=cx+spread*(stage==='panen'?105:78)*(0.8+rnd(b+7)*0.4), ty=topY-bh;
   g.strokeStyle=sick?'#6b6b2e':'#2e6b2e';g.lineWidth=stage==='bibit'?8:11-Math.abs(spread)*3;
   g.beginPath();g.moveTo(cx+(rnd(b+11)-0.5)*16,topY+4);
   g.quadraticCurveTo(cx+spread*36,topY-bh*0.55,tx,ty);g.stroke();tips.push([tx,ty]);}
  // daun runcing bervariasi: posisi acak deterministik di sepanjang cabang, sudut & ukuran beda-beda
  const n=stage==='panen'?54:stage==='bibit'?14:38;
  const leaf=(x:number,y:number,len:number,ang:number,col:string)=>{
   g.save();g.translate(x,y);g.rotate(ang);g.fillStyle=col;
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*0.45,-len*0.44,len,0);
   g.quadraticCurveTo(len*0.45,len*0.40,0,0);g.fill();
   g.strokeStyle='rgba(18,52,22,0.6)';g.lineWidth=3;g.stroke();
   g.strokeStyle='rgba(230,255,220,0.35)';g.lineWidth=2.5;
   g.beginPath();g.moveTo(4,0);g.quadraticCurveTo(len*0.5,-len*0.05,len-5,0);g.stroke();g.restore();};
  for(let i=0;i<n;i++){const b=i%branches,[tx,ty]=tips[b],u=0.25+rnd(i+21)*0.75;
   const x=cx+(tx-cx)*u+(rnd(i+31)-0.5)*30, y=topY+(ty-topY)*u+(rnd(i+41)-0.5)*34;
   const droop=sick?0.55:0, side=x<cx?-1:1;
   const ang=(side<0?Math.PI:0)+side*(-0.55+rnd(i+51)*0.85)+droop*side;
   const len=(stage==='panen'?118:stage==='bibit'?70:94)*(0.65+rnd(i+61)*0.7)*(1.15-u*0.35);
   leaf(x,y,len,ang,leafCols[Math.floor(rnd(i+71)*leafCols.length)]);}
  if(stage==='panen'){for(let i=0;i<9;i++){const x=cx+[-110,-60,0,60,110,-85,85,-30,35][i],y=topY-120-(i%4)*62;
   g.fillStyle='#d92b1e';g.beginPath();g.ellipse(x,y,17,44,(i%3-1)*0.35,0,7);g.fill();
   g.strokeStyle='#7a140c';g.lineWidth=4;g.stroke();
   g.fillStyle='#2e7a34';g.beginPath();g.ellipse(x,y-46,15,9,0,0,7);g.fill();}}
 }
 // wadah/pot
 const grad=g.createLinearGradient(cx-topW,topY,cx+topW,botY);
 if(big){grad.addColorStop(0,'#c86a3e');grad.addColorStop(1,'#8a3e22');}
 else{grad.addColorStop(0,'rgba(190,225,240,0.92)');grad.addColorStop(1,'rgba(120,175,205,0.92)');}
 g.fillStyle=grad;g.beginPath();g.moveTo(cx-topW,topY);g.lineTo(cx+topW,topY);g.lineTo(cx+botW,botY);g.lineTo(cx-botW,botY);g.closePath();g.fill();
 g.strokeStyle='#241726';g.lineWidth=10;g.stroke();
 // media tanam
 g.fillStyle=big?'#4a3420':'#5f4630';g.beginPath();g.ellipse(cx,topY+8,topW-8,30,0,0,7);g.fill();g.stroke();
 if(big){ // tanah padat menggumpal + genangan
  g.fillStyle='#3a2818';for(let i=0;i<9;i++){g.beginPath();g.ellipse(cx-150+i*38,topY-2+(i%3)*9,30,17,0,0,7);g.fill();}
  if(['bibit','kuning','stres','kecil'].includes(stage)){g.fillStyle='rgba(110,180,225,0.8)';
   g.beginPath();g.ellipse(cx,topY-8,topW-46,17,0,0,7);g.fill();}
 }else{ // sekam gembur
  g.strokeStyle='#d8b878';g.lineWidth=5;for(let i=0;i<26;i++){const x=cx-150+(i*47)%300,y=topY-8+(i*29)%26;
   g.beginPath();g.moveTo(x,y);g.lineTo(x+18,y-5);g.stroke();}
 }
 // bibir wadah
 g.fillStyle=big?'#a8542e':'rgba(230,245,252,0.95)';rr(g,cx-topW-14,topY-24,(topW+14)*2,36,14);g.fill();g.stroke();
 if(!big){ // lubang drainase + kaki penyangga + tetes
  g.fillStyle='#1c3a4a';[-90,-30,30,90].forEach(dx=>{g.beginPath();g.ellipse(cx+dx,botY-26,15,9,0,0,7);g.fill();});
  g.fillStyle='#5f4028';[-120,120].forEach(dx=>{rr(g,cx+dx-20,botY,40,42,8);g.fill();g.stroke();});
  if(stage==='segar'){g.fillStyle='rgba(110,190,240,0.9)';[-30,30].forEach(dx=>{
   g.beginPath();g.ellipse(cx+dx,botY+18,7,13,0,0,7);g.fill();});}
 }else{ g.fillStyle='#5a2e18';rr(g,cx-topW+30,botY-8,(topW-30)*2,20,8);g.fill(); }
});}
function basketTex(){return tex(560,440,(g)=>{g.clearRect(0,0,560,440);
 g.fillStyle='#b9823e';g.beginPath();g.moveTo(70,170);g.lineTo(490,170);g.lineTo(430,400);g.lineTo(130,400);g.closePath();g.fill();
 g.strokeStyle='#241726';g.lineWidth=9;g.stroke();
 g.strokeStyle='#8a5f2a';g.lineWidth=8;for(let i=0;i<5;i++){g.beginPath();g.moveTo(85+i*8,215+i*42);g.lineTo(475-i*8,215+i*42);g.stroke();}
 for(let i=0;i<8;i++){const x=130+i*44;g.fillStyle='#d92b1e';g.beginPath();g.ellipse(x,150-(i%3)*22,17,46,(i%3-1)*0.4,0,7);g.fill();
  g.strokeStyle='#7a140c';g.lineWidth=4;g.stroke();g.fillStyle='#2e7a34';g.beginPath();g.ellipse(x,104-(i%3)*22,15,9,0,0,7);g.fill();}
});}
function spareTex(){return tex(640,560,(g)=>{g.clearRect(0,0,640,560);
 [[170,300],[370,270],[290,400]].forEach(([cx,cy],k)=>{
  g.fillStyle='rgba(190,225,240,0.92)';g.beginPath();g.moveTo(cx-105,cy-90);g.lineTo(cx+105,cy-90);g.lineTo(cx+82,cy+110);g.lineTo(cx-82,cy+110);g.closePath();g.fill();
  g.strokeStyle='#241726';g.lineWidth=9;g.stroke();
  g.fillStyle='rgba(230,245,252,0.95)';rr(g,cx-116,cy-112,232,32,12);g.fill();g.stroke();
  g.fillStyle='#1c3a4a';[-45,0,45].forEach(dx=>{g.beginPath();g.ellipse(cx+dx,cy+84,13,8,0,0,7);g.fill();});
  g.fillStyle='#5f4028';[-62,62].forEach(dx=>{rr(g,cx+dx-17,cy+110,34,34,7);g.fill();g.stroke();});
 });});}

const TEX: Record<string, THREE.CanvasTexture> = {};
function props() {
  if (TEX.wadah) return TEX;
  TEX.wadah = wadahTex();
  (['terbuka', 'kedipOn', 'kedipOff', 'padam', 'baru'] as KulkasState[]).forEach((k) => { TEX['kulkas_' + k] = kulkasTex(k); });
  TEX.buku = bukuTex(); TEX.sekop = sekopTex(); TEX.termo = termoTex();
  TEX.keranjang = keranjangTelurTex(); TEX.kacamata = kacamataTex();
  TEX.cardTelur = cardTelurTex();
  TEX.demo1 = demoTex('1', 'SUHU TERJAGA', 'dingin stabil, jangan buka-tutup', '#7fe8a8');
  TEX.demo2 = demoTex('2', 'BERSIH KERING', 'lap embun, simpan kering', '#8ec8ee');
  TEX.demo3 = demoTex('3', 'HINDARI RETAK', 'telur retak cepat rusak', '#ffd97a');
  ['gosong','gelap','mengilap','pucat','keemasan'].forEach((k)=>{TEX['ayam_'+k]=ayamTex(k);});
  TEX.plateA=plateTex('A','keemasan'); TEX.plateB=plateTex('B','gelap');
  TEX.plateGold=plateTex('','keemasan'); TEX.plateDark=plateTex('','gelap');
  TEX.basin=basinTex();
  ['wadah_kosong','wadah_bibit','wadah_segar','wadah_panen','pot_kosong','pot_bibit','pot_kuning','pot_stres','pot_kecil'].forEach(k=>{TEX[k]=plantTex(k);});
  TEX.keranjangCabai=basketTex(); TEX.spare=spareTex();
  return TEX;
}
export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const T = props();
  const wadah: Record<string,string> = {s1:'wadah_kosong',s2:'wadah_bibit',s3:'wadah_bibit',s4:'wadah_segar',s5:'wadah_segar',s6:'wadah_segar',s7:'wadah_segar',s8:'wadah_panen',s9:'wadah_panen',s10:'wadah_panen'};
  const pot: Record<string,string> = {s1:'pot_kosong',s2:'pot_kosong',s3:'pot_bibit',s4:'pot_kuning',s5:'pot_kuning',s6:'pot_stres',s7:'pot_stres',s8:'pot_kecil',s9:'pot_kecil'};
  return (
    <group>
      <Kampung f={f} sky={SKY[name]} name={name} />
      {pot[name] && <PlaneTex t={T[pot[name]]} p={[-0.78,0.62,7.9]} w={1.02} h={1.28} />}
      {name==='s10' ? <PlaneTex t={T[wadah[name]]} p={[0.88,0.5,7.9]} w={0.78} h={0.98} /> : (name==='s8'||name==='s9') ? <PlaneTex t={T[wadah[name]]} p={[0.70,0.58,7.9]} w={0.94} h={1.18} /> : <PlaneTex t={T[wadah[name]]} p={[0.78,0.62,7.9]} w={1.02} h={1.28} />}
      {(name==='s8'||name==='s9') && <PlaneTex t={T.keranjangCabai} p={[0.35,0.3,8.15]} w={0.62} h={0.49} />}
      {name==='s10' && <PlaneTex t={T.spare} p={[-0.55,0.42,8.05]} w={0.95} h={0.83} />}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
