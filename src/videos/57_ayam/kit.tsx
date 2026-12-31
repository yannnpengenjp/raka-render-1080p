// EP51 Part 4 kit: adaptasi kit EP49 (kartu zoom HP hijau tangan kanan, chip, judul,
// bayi bedong biru sama Part 2) + prop baru gembok besar, amplop kasbon, kartu
// kontrakan Rp1.500.000, kartu UTANG WARUNG (tanpa nominal), notif bertumpuk layar
// penuh, latar kantor bos. Semua plane transparan alphaTest 0,5 (anti kotak frame).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { lookToon } from '../../engine/look/look';
import type { V3 } from '../../engine/core/clock';

export const cl = (x: number) => Math.min(1, Math.max(0, x));
export const ease = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function tex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
export const fit = (g: CanvasRenderingContext2D, text: string, maxW: number, size: number, weight = 900) => {
  let s = size; g.font = `${weight} ${s}px system-ui`;
  while (g.measureText(text).width > maxW && s > 20) { s -= 4; g.font = `${weight} ${s}px system-ui`; }
  return s;
};

// Kartu layar HP portrait 640x800 (pola 47).
export function phoneCard(header: string, accent: string, lines: { t: string; s: number; c?: string }[], bg = '#0e1830') {
  return tex(640, 800, (g) => {
    g.fillStyle = '#05070d'; rr(g, 0, 0, 640, 800, 56); g.fill();
    g.fillStyle = bg; rr(g, 18, 18, 604, 764, 44); g.fill();
    g.fillStyle = accent; rr(g, 18, 18, 604, 118, 44); g.fill(); g.fillRect(18, 92, 604, 44);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    fit(g, header, 560, 54); g.fillText(header, 320, 80);
    let y = 250;
    for (const l of lines) { g.fillStyle = l.c ?? '#ffffff'; fit(g, l.t, 560, l.s); g.fillText(l.t, 320, y); y += l.s * 1.28; }
    g.fillStyle = 'rgba(255,255,255,0.35)'; rr(g, 260, 742, 120, 10, 5); g.fill();
  });
}
// Kartu rekaman suara: waveform + tombol putar.
export const recCard = (label: string) => tex(640, 800, (g) => {
  g.fillStyle = '#05070d'; rr(g, 0, 0, 640, 800, 56); g.fill();
  g.fillStyle = '#160f22'; rr(g, 18, 18, 604, 764, 44); g.fill();
  g.fillStyle = '#8a2a3a'; rr(g, 18, 18, 604, 118, 44); g.fill(); g.fillRect(18, 92, 604, 44);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, '● REKAMAN SUARA', 560, 54); g.fillText('● REKAMAN SUARA', 320, 80);
  fit(g, label, 560, 62); g.fillText(label, 320, 220);
  const hs = [60, 120, 80, 170, 110, 200, 90, 150, 70, 180, 100, 140, 65, 160, 85, 125];
  hs.forEach((h, i) => { g.fillStyle = i % 3 ? '#ffd97a' : '#ff8a7a'; rr(g, 62 + i * 33, 430 - h / 2, 20, h, 10); g.fill(); });
  g.fillStyle = '#e8433a'; g.beginPath(); g.arc(320, 640, 62, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.moveTo(298, 606); g.lineTo(298, 674); g.lineTo(356, 640); g.closePath(); g.fill();
});
// KTP raksasa: kartu biru muda, foto Raka (rambut hitam + kaos kuning), nama.
export const ktpTex = () => tex(800, 500, (g) => {
  g.fillStyle = '#7fb2d9'; rr(g, 4, 4, 792, 492, 36); g.fill();
  g.strokeStyle = '#1c3a5c'; g.lineWidth = 10; rr(g, 4, 4, 792, 492, 36); g.stroke();
  g.fillStyle = '#1c3a5c'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'KARTU TANDA PENDUDUK', 720, 52); g.fillText('KARTU TANDA PENDUDUK', 400, 62);
  // foto
  g.fillStyle = '#dfeaf4'; rr(g, 48, 120, 240, 320, 18); g.fill();
  g.strokeStyle = '#1c3a5c'; g.lineWidth = 6; rr(g, 48, 120, 240, 320, 18); g.stroke();
  g.fillStyle = '#f6c90e'; rr(g, 88, 330, 160, 110, 30); g.fill();           // kaos kuning
  g.fillStyle = '#fdf9f6'; g.beginPath(); g.arc(168, 252, 78, 0, 7); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 7; g.stroke();
  g.fillStyle = '#17120f'; g.beginPath(); g.arc(168, 212, 80, Math.PI, 0); g.fill(); // rambut hitam
  g.beginPath(); g.moveTo(88, 212); g.lineTo(120, 150); g.lineTo(168, 196); g.lineTo(216, 146); g.lineTo(248, 212); g.closePath(); g.fill();
  g.fillStyle = '#241726';
  g.beginPath(); g.arc(140, 258, 9, 0, 7); g.fill(); g.beginPath(); g.arc(196, 258, 9, 0, 7); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 6; g.beginPath(); g.arc(168, 292, 22, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.fillStyle = '#c89a72'; [[122, 282], [138, 290], [198, 290], [214, 282]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }); // freckles
  g.fillStyle = '#12283f'; g.textAlign = 'left';
  fit(g, 'Nama : RAKA', 440, 58); g.fillText('Nama : RAKA', 330, 180);
  g.font = '700 40px system-ui'; g.fillText('NIK : 35•• •••• ••••', 330, 262);
  g.fillText('Alamat : Rumah Ibu', 330, 330);
  g.fillStyle = '#c8432a'; fit(g, 'KTP RAKA', 440, 64); g.fillText('KTP RAKA', 330, 420);
});
// Kertas tagihan raksasa.
export const billTex = (amount: string, label = 'TAGIHAN JATUH TEMPO') => tex(560, 720, (g) => {
  g.fillStyle = '#f4efe2'; rr(g, 6, 6, 548, 708, 20); g.fill();
  g.strokeStyle = '#8a7a5a'; g.lineWidth = 8; rr(g, 6, 6, 548, 708, 20); g.stroke();
  g.fillStyle = '#c8432a'; rr(g, 6, 6, 548, 120, 20); g.fill(); g.fillRect(6, 90, 548, 36);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, label, 500, 46); g.fillText(label, 280, 68);
  g.fillStyle = '#3a3428'; fit(g, 'Atas nama:', 480, 44, 700); g.fillText('Atas nama:', 280, 200);
  fit(g, 'RAKA', 480, 92); g.fillText('RAKA', 280, 282);
  g.fillStyle = '#c8432a'; fit(g, amount, 500, 84); g.fillText(amount, 280, 420);
  g.strokeStyle = '#b9b2a0'; g.lineWidth = 6;
  [510, 565, 620].forEach((y) => { g.beginPath(); g.moveTo(70, y); g.lineTo(490, y); g.stroke(); });
});
// Bayi dibedong (prop gendongan).
export const babyTex = () => tex(480, 560, (g) => {
  g.clearRect(0, 0, 480, 560);
  g.fillStyle = '#a8c8e0'; g.beginPath(); g.ellipse(240, 360, 185, 180, 0, 0, 7); g.fill(); // bedong biru
  g.strokeStyle = '#241726'; g.lineWidth = 9; g.stroke();
  g.strokeStyle = '#7fa8c8'; g.lineWidth = 10;
  g.beginPath(); g.moveTo(90, 330); g.quadraticCurveTo(240, 430, 390, 320); g.stroke();
  g.beginPath(); g.moveTo(110, 430); g.quadraticCurveTo(240, 510, 370, 420); g.stroke();
  g.fillStyle = '#f8e0cc'; g.beginPath(); g.arc(240, 190, 105, 0, 7); g.fill();   // kepala bayi
  g.strokeStyle = '#241726'; g.lineWidth = 9; g.stroke();
  g.fillStyle = '#17120f'; g.beginPath(); g.arc(240, 128, 62, Math.PI, 0); g.fill(); // rambut tipis
  g.strokeStyle = '#241726'; g.lineWidth = 8; g.lineCap = 'round';
  g.beginPath(); g.arc(198, 196, 20, Math.PI * 1.1, Math.PI * 1.9); g.stroke();  // mata merem menangis
  g.beginPath(); g.arc(282, 196, 20, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  g.fillStyle = '#8a3a2a'; g.beginPath(); g.ellipse(240, 262, 26, 34, 0, 0, 7); g.fill(); // mulut menangis
  g.fillStyle = '#7fc4e8';
  [[150, 240], [330, 240], [138, 300], [342, 300]].forEach(([x, y]) => {
    g.beginPath(); g.moveTo(x, y - 26); g.quadraticCurveTo(x + 18, y + 8, x, y + 22);
    g.quadraticCurveTo(x - 18, y + 8, x, y - 26); g.fill(); });
  g.fillStyle = '#f2b8c6'; g.beginPath(); g.arc(168, 240, 24, 0, 7); g.fill();
  g.beginPath(); g.arc(312, 240, 24, 0, 7); g.fill();
});
// Celengan / toples tabungan.
export const jarTex = () => tex(480, 560, (g) => {
  g.clearRect(0, 0, 480, 560);
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(240, 522, 180, 30, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(210,230,240,0.75)'; rr(g, 90, 120, 300, 390, 46); g.fill();
  g.fillStyle = '#e8b84a'; rr(g, 104, 330, 272, 166, 34); g.fill();              // koin menumpuk
  g.fillStyle = '#f6d878';
  [[160, 380], [240, 356], [320, 384], [200, 436], [290, 440], [240, 300]].forEach(([x, y]) => {
    g.beginPath(); g.arc(x, y, 34, 0, 7); g.fill(); g.strokeStyle = '#b98a2a'; g.lineWidth = 5; g.stroke(); });
  g.fillStyle = '#c8432a'; rr(g, 80, 78, 320, 64, 24); g.fill();                 // tutup merah
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'TABUNGAN', 300, 48); g.fillText('TABUNGAN', 240, 112);
  g.strokeStyle = '#4a3420'; g.lineWidth = 10; rr(g, 90, 120, 300, 390, 46); g.stroke();
});

// Gembok besar ibu kos (s1 di depan pintu -> s8 masuk saku, posisi awal sama persis).
export const gembokTex = () => tex(420, 520, (g) => {
  g.clearRect(0, 0, 420, 520);
  g.strokeStyle = '#8a8f9a'; g.lineWidth = 44; g.lineCap = 'round';
  g.beginPath(); g.arc(210, 190, 118, Math.PI, 0); g.stroke();          // lengkung besi
  g.strokeStyle = '#5a5f6a'; g.lineWidth = 10;
  g.beginPath(); g.arc(210, 190, 140, Math.PI, 0); g.stroke();
  g.beginPath(); g.arc(210, 190, 96, Math.PI, 0); g.stroke();
  const grad = g.createLinearGradient(0, 190, 0, 500);
  grad.addColorStop(0, '#e8b84a'); grad.addColorStop(1, '#b9822a');
  g.fillStyle = grad; rr(g, 52, 196, 316, 300, 42); g.fill();           // badan kuningan
  g.strokeStyle = '#241726'; g.lineWidth = 11; rr(g, 52, 196, 316, 300, 42); g.stroke();
  g.fillStyle = '#8a5f1a'; [[92, 240], [328, 240], [92, 452], [328, 452]].forEach(([x, y]) => {
    g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill(); });                  // baut sudut
  g.fillStyle = '#241726'; g.beginPath(); g.arc(210, 322, 40, 0, 7); g.fill();  // lubang kunci
  g.beginPath(); g.moveTo(188, 340); g.lineTo(232, 340); g.lineTo(244, 428); g.lineTo(176, 428); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.35)'; rr(g, 78, 222, 60, 240, 28); g.fill(); // kilau kiri
});
// Amplop kasbon cokelat (bos -> Raka s7 kata "bayi" -> ibu kos s8).
export const amplopTex = () => tex(560, 380, (g) => {
  g.clearRect(0, 0, 560, 380);
  g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, 26, 34, 512, 320, 22); g.fill();
  g.fillStyle = '#c89858'; rr(g, 14, 18, 512, 320, 22); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 10; rr(g, 14, 18, 512, 320, 22); g.stroke();
  g.fillStyle = '#b9823e'; g.beginPath();                                // tutup amplop segitiga
  g.moveTo(14, 26); g.lineTo(526, 26); g.lineTo(270, 216); g.closePath(); g.fill();
  g.strokeStyle = '#8a5f2a'; g.lineWidth = 7; g.stroke();
  g.fillStyle = '#8a5f2a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'KASBON', 360, 62); g.fillText('KASBON', 270, 286);
});
// Kartu kertas sewa kontrakan (tangan istri s3 kata angka -> bos s7 -> lunas s8).
export const kontrakanTex = () => tex(560, 720, (g) => {
  g.fillStyle = '#f4efe2'; rr(g, 6, 6, 548, 708, 20); g.fill();
  g.strokeStyle = '#8a7a5a'; g.lineWidth = 8; rr(g, 6, 6, 548, 708, 20); g.stroke();
  g.fillStyle = '#c8432a'; rr(g, 6, 6, 548, 126, 20); g.fill(); g.fillRect(6, 96, 548, 36);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'SEWA KONTRAKAN', 500, 56); g.fillText('SEWA KONTRAKAN', 280, 72);
  g.fillStyle = '#3a3428'; fit(g, 'Nunggak:', 480, 46, 700); g.fillText('Nunggak:', 280, 206);
  g.fillStyle = '#c8432a'; fit(g, 'Rp1.500.000', 500, 88); g.fillText('Rp1.500.000', 280, 306);
  g.fillStyle = '#3a3428'; fit(g, 'BESOK DIUSIR', 500, 72); g.fillText('BESOK DIUSIR', 280, 446);
  g.strokeStyle = '#b9b2a0'; g.lineWidth = 6;
  [540, 600, 660].forEach((y) => { g.beginPath(); g.moveTo(70, y); g.lineTo(490, y); g.stroke(); });
});
// Kartu kecil UTANG WARUNG — TANPA nominal (revisi AI YouTube 20 Des, naskah s5).
export const warungTex = () => tex(560, 420, (g) => {
  g.fillStyle = '#f4efe2'; rr(g, 6, 6, 548, 408, 20); g.fill();
  g.strokeStyle = '#8a7a5a'; g.lineWidth = 8; rr(g, 6, 6, 548, 408, 20); g.stroke();
  g.fillStyle = '#7a4a2a'; rr(g, 6, 6, 548, 104, 20); g.fill(); g.fillRect(6, 80, 548, 30);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'WARUNG BU RT', 500, 52); g.fillText('WARUNG BU RT', 280, 60);
  g.fillStyle = '#c8432a'; fit(g, 'UTANG WARUNG', 500, 78); g.fillText('UTANG WARUNG', 280, 216);
  g.fillStyle = '#3a3428'; fit(g, 'atas nama Kak Dimas', 500, 46, 700); g.fillText('atas nama Kak Dimas', 280, 322);
});
// Layar HP penuh notifikasi tagihan bertumpuk (s4: kontras saldo kecil vs notif penuh).
export const notifStackCard = () => tex(640, 800, (g) => {
  g.fillStyle = '#05070d'; rr(g, 0, 0, 640, 800, 56); g.fill();
  g.fillStyle = '#220f16'; rr(g, 18, 18, 604, 764, 44); g.fill();
  g.fillStyle = '#c8432a'; rr(g, 18, 18, 604, 118, 44); g.fill(); g.fillRect(18, 92, 604, 44);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'TAGIHAN Rp11.400.000', 560, 52); g.fillText('TAGIHAN Rp11.400.000', 320, 80);
  const rows: [string, string][] = [['Aplikasi 1', 'JATUH TEMPO'], ['Aplikasi 2', 'JATUH TEMPO'],
    ['Aplikasi 3', 'JATUH TEMPO'], ['Denda naik', 'BAYAR SEKARANG']];
  rows.forEach(([a, b], i) => {
    const y = 168 + i * 138;
    g.fillStyle = '#ffffff'; rr(g, 48, y, 544, 116, 26); g.fill();
    g.fillStyle = '#c8432a'; g.beginPath(); g.arc(112, y + 58, 34, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.font = '900 48px system-ui'; g.fillText('!', 112, y + 61);
    g.textAlign = 'left'; g.fillStyle = '#241726'; fit(g, a, 400, 48); g.fillText(a, 168, y + 38);
    g.fillStyle = '#c8432a'; fit(g, b, 400, 42); g.fillText(b, 168, y + 84);
    g.textAlign = 'center';
  });
  g.fillStyle = 'rgba(255,255,255,0.35)'; rr(g, 260, 742, 120, 10, 5); g.fill();
});
// Tas kain istri kakak (s2 di bahu).
export const tasTex = () => tex(360, 440, (g) => {
  g.clearRect(0, 0, 360, 440);
  g.strokeStyle = '#7a5a3a'; g.lineWidth = 20; g.lineCap = 'round';
  g.beginPath(); g.arc(180, 150, 104, Math.PI, 0); g.stroke();          // tali bahu
  g.fillStyle = '#a87a4a'; rr(g, 44, 150, 272, 262, 30); g.fill();
  g.strokeStyle = '#241726'; g.lineWidth = 9; rr(g, 44, 150, 272, 262, 30); g.stroke();
  g.fillStyle = '#8a6238'; rr(g, 44, 150, 272, 64, 30); g.fill(); g.fillRect(44, 196, 272, 18);
  g.fillStyle = '#d8b84a'; [[120, 290], [200, 330], [150, 368], [240, 272]].forEach(([x, y]) => {
    g.beginPath(); g.arc(x, y, 17, 0, 7); g.fill(); });                  // motif kain
});
// Kertas tagihan Ibu Rp5.000.000 (s1 tangan Ibu -> s3 meja -> s8 dibekukan -> s10).
export const ibuBillTex = () => tex(560, 720, (g) => {
  g.fillStyle = '#f4efe2'; rr(g, 6, 6, 548, 708, 20); g.fill();
  g.strokeStyle = '#8a7a5a'; g.lineWidth = 8; rr(g, 6, 6, 548, 708, 20); g.stroke();
  g.fillStyle = '#c8432a'; rr(g, 6, 6, 548, 120, 20); g.fill(); g.fillRect(6, 90, 548, 36);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'TAGIHAN PINJOL', 500, 54); g.fillText('TAGIHAN PINJOL', 280, 68);
  g.fillStyle = '#3a3428'; fit(g, 'Atas nama:', 480, 46, 700); g.fillText('Atas nama:', 280, 198);
  fit(g, 'IBU', 480, 110); g.fillText('IBU', 280, 292);
  g.fillStyle = '#c8432a'; fit(g, 'Rp5.000.000', 500, 86); g.fillText('Rp5.000.000', 280, 432);
  g.fillStyle = '#3a3428'; fit(g, 'JATUH TEMPO', 500, 58); g.fillText('JATUH TEMPO', 280, 548);
  g.strokeStyle = '#b9b2a0'; g.lineWidth = 6;
  [610, 660].forEach((y) => { g.beginPath(); g.moveTo(70, y); g.lineTo(490, y); g.stroke(); });
});
// Kartu syarat perusahaan impian (s9): SKCK + riwayat kredit bersih.
export const skckTex = () => tex(560, 560, (g) => {
  g.fillStyle = '#eef4fb'; rr(g, 6, 6, 548, 548, 22); g.fill();
  g.strokeStyle = '#2f5fd0'; g.lineWidth = 9; rr(g, 6, 6, 548, 548, 22); g.stroke();
  g.fillStyle = '#2f5fd0'; rr(g, 6, 6, 548, 112, 22); g.fill(); g.fillRect(6, 86, 548, 32);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, 'SYARAT BESOK', 500, 56); g.fillText('SYARAT BESOK', 280, 64);
  g.fillStyle = '#1c3a5c'; fit(g, 'SKCK', 500, 96); g.fillText('SKCK', 280, 218);
  fit(g, '+ RIWAYAT KREDIT', 500, 60); g.fillText('+ RIWAYAT KREDIT', 280, 330);
  g.fillStyle = '#c8432a'; fit(g, 'BERSIH', 500, 96); g.fillText('BERSIH', 280, 452);
});
const titleTexture = (text: string) => tex(1280, 200, (g) => {
  g.clearRect(0, 0, 1280, 200); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  fit(g, text, 1210, 118);
  g.strokeStyle = '#000'; g.lineWidth = 22; g.strokeText(text, 640, 104);
  g.fillStyle = '#ffe45e'; g.fillText(text, 640, 104);
});
const chipTex = (text: string, bg: string) => tex(420, 120, (g) => {
  g.clearRect(0, 0, 420, 120); g.fillStyle = bg; rr(g, 8, 8, 404, 104, 26); g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 7; rr(g, 8, 8, 404, 104, 26); g.stroke();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, text, 360, 58); g.fillText(text, 210, 64);
});
export const glowTex = () => tex(256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  gr.addColorStop(0, 'rgba(255,196,110,0.55)'); gr.addColorStop(1, 'rgba(255,196,110,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
export const tearTex = () => tex(160, 240, (g) => {
  g.clearRect(0, 0, 160, 240); g.fillStyle = '#7fc4e8';
  [[45, 60], [115, 110], [60, 175]].forEach(([x, y]) => {
    g.beginPath(); g.moveTo(x, y - 34); g.quadraticCurveTo(x + 24, y + 12, x, y + 30);
    g.quadraticCurveTo(x - 24, y + 12, x, y - 34); g.fill(); });
});

// ---------- primitives ----------
export type BoxT = [number, number, number, number, number, number, string];
export const Boxes: React.FC<{ list: BoxT[] }> = ({ list }) => {
  const mats = useMemo(() => {
    const m: Record<string, THREE.Material> = {};
    for (const b of list) if (!m[b[6]]) m[b[6]] = lookToon({ color: b[6] });
    return m;
  }, [list]);
  return <>{list.map((b, i) => (
    <mesh key={i} material={mats[b[6]]} position={[b[0], b[1], b[2]]}><boxGeometry args={[b[3], b[4], b[5]]} /></mesh>
  ))}</>;
};
export const Card: React.FC<{ t: THREE.CanvasTexture; pos: V3; w: number; h: number; lf: number; at: number; from?: V3; rotZ?: number }> =
  ({ t, pos, w, h, lf, at, from, rotZ }) => {
    const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.5 }), [t]);
    if (lf < at) return null;
    const k = ease((lf - at) / 8);
    const px = from ? lerp(from[0], pos[0], k) : pos[0];
    const py = from ? lerp(from[1], pos[1], k) : pos[1] - (1 - k) * 0.12;
    const sc = from ? 0.16 + 0.84 * k : 0.9 + 0.1 * k;
    return <mesh material={mat} position={[px, py, pos[2]]} rotation={[0, 0, rotZ ?? 0]} scale={[sc, sc, 1]}>
      <planeGeometry args={[w, h]} /></mesh>;
  };
export const Title: React.FC<{ text: string; pos: V3; w: number }> = ({ text, pos, w }) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: titleTexture(text), transparent: true, alphaTest: 0.5, depthWrite: false }), [text]);
  return <mesh material={mat} position={pos}><planeGeometry args={[w, w * 200 / 1280]} /></mesh>;
};
export const Chip: React.FC<{ text: string; bg: string; pos: V3; lf: number; at: number; w?: number }> = ({ text, bg, pos, lf, at, w = 0.5 }) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: chipTex(text, bg), transparent: true, alphaTest: 0.5, depthWrite: false }), [text, bg]);
  if (lf < at) return null;
  const k = ease((lf - at) / 7);
  return <mesh material={mat} position={pos} scale={[0.8 + 0.2 * k, 0.8 + 0.2 * k, 1]}>
    <planeGeometry args={[w, w * 120 / 420]} /></mesh>;
};
// HP fisik: Raka casing hijau SELALU tangan kanan; Kak Dimas casing merah gelap.
export type PhoneVar = 'raka' | 'dimas';
export type PhoneState = 'off' | 'idle' | 'notif' | 'rec' | 'call';
const CASING: Record<PhoneVar, string> = { raka: '#1f9d55', dimas: '#8a2a2a' };
const smallPhone = (v: PhoneVar, st: PhoneState) => tex(360, 720, (g) => {
  g.clearRect(0, 0, 360, 720);
  // bayangan lembut + sisi ketebalan (satu lapis casing, offset gelap di kanan-bawah)
  g.fillStyle = 'rgba(0,0,0,0.28)'; rr(g, 26, 22, 316, 684, 52); g.fill();
  g.fillStyle = '#0d3d22'; rr(g, 22, 14, 316, 684, 52); g.fill();
  // badan casing membulat
  const grad = g.createLinearGradient(0, 0, 360, 720);
  grad.addColorStop(0, CASING[v]); grad.addColorStop(1, '#14532d');
  g.fillStyle = v === 'raka' ? grad : CASING[v]; rr(g, 14, 8, 316, 684, 52); g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = 5; rr(g, 14, 8, 316, 684, 52); g.stroke();
  // tombol samping
  g.fillStyle = '#0d3d22'; rr(g, 330, 170, 10, 74, 5); g.fill(); rr(g, 330, 258, 10, 48, 5); g.fill();
  // layar inset
  g.fillStyle = '#05070d'; rr(g, 30, 24, 284, 652, 40); g.fill();
  g.fillStyle = st === 'off' ? '#141824' : st === 'rec' ? '#2a0f16' : '#eaf3ff';
  rr(g, 40, 34, 264, 632, 32); g.fill();
  // status bar + punch-hole kamera
  g.fillStyle = st === 'rec' || st === 'off' ? 'rgba(255,255,255,0.75)' : '#33507a';
  g.font = '700 25px system-ui'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText('19.00', 58, 62);
  g.textAlign = 'right'; g.fillText('▂▄▆', 288, 62);
  g.fillStyle = '#05070d'; g.beginPath(); g.arc(172, 62, 11, 0, 7); g.fill();
  g.fillStyle = '#2c4a72'; g.beginPath(); g.arc(172, 62, 5, 0, 7); g.fill();
  g.textAlign = 'center';
  const card = (y: number, h: number, bg: string) => { g.fillStyle = bg; rr(g, 58, y, 228, h, 24); g.fill(); };
  if (st === 'idle') {
    g.fillStyle = '#33507a'; fit(g, 'SALDO', 220, 44); g.fillText('SALDO', 172, 210);
    g.fillStyle = '#1f9d55'; fit(g, 'Rp47.000', 228, 52); g.fillText('Rp47.000', 172, 285);
    card(360, 120, '#ffffff'); g.fillStyle = '#5a6a84'; fit(g, 'tabungan', 200, 36, 700); g.fillText('tabungan', 172, 420);
  }
  if (st === 'notif') {
    card(120, 300, '#ffffff');
    g.fillStyle = '#c8432a'; rr(g, 58, 120, 228, 84, 24); g.fill(); g.fillRect(58, 180, 228, 24);
    g.fillStyle = '#fff'; fit(g, 'TAGIHAN', 210, 46); g.fillText('TAGIHAN', 172, 164);
    g.fillStyle = '#c8432a'; fit(g, 'JATUH TEMPO', 210, 38); g.fillText('JATUH TEMPO', 172, 262);
    g.beginPath(); g.arc(172, 345, 34, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.font = '900 52px system-ui'; g.fillText('!', 172, 348);
    g.fillStyle = '#5a6a84'; fit(g, 'pinjol', 200, 36, 700); g.fillText('pinjol', 172, 500);
  }
  if (st === 'rec') {
    g.fillStyle = '#ff8a7a'; fit(g, '● REC', 210, 52); g.fillText('● REC', 172, 170);
    const hs = [50, 95, 65, 130, 85, 150, 70, 115, 55, 135, 80, 105];
    hs.forEach((h, i) => { g.fillStyle = i % 3 ? '#ffd97a' : '#ff8a7a'; rr(g, 66 + i * 19, 350 - h / 2, 12, h, 6); g.fill(); });
    g.fillStyle = '#fff'; fit(g, 'pengakuan', 220, 40, 700); g.fillText('pengakuan', 172, 500);
    fit(g, 'Kak Dimas', 220, 44); g.fillText('Kak Dimas', 172, 552);
  }
  if (st === 'call') {
    g.fillStyle = '#33507a'; fit(g, 'KAK DIMAS', 228, 48); g.fillText('KAK DIMAS', 172, 220);
    g.fillStyle = '#7a8aa5'; fit(g, 'memanggil…', 210, 38, 700); g.fillText('memanggil…', 172, 290);
    g.fillStyle = '#1f9d55'; g.beginPath(); g.arc(112, 500, 42, 0, 7); g.fill();
    g.fillStyle = '#c8432a'; g.beginPath(); g.arc(232, 500, 42, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.font = '900 44px system-ui'; g.fillText('✆', 112, 504); g.fillText('✕', 232, 504);
  }
  // home indicator
  g.fillStyle = st === 'rec' || st === 'off' ? 'rgba(255,255,255,0.4)' : 'rgba(51,80,122,0.4)';
  rr(g, 122, 640, 100, 9, 5); g.fill();
});
export const Phone: React.FC<{ v: PhoneVar; st: PhoneState; pos: V3; rot?: [number, number, number]; s?: number }> = ({ v, st, pos, rot, s = 1 }) => {
  const mats = useMemo(() => {
    const m: Record<string, THREE.Material> = {};
    for (const vv of ['raka', 'dimas'] as PhoneVar[])
      for (const ss of ['off', 'idle', 'notif', 'rec', 'call'] as PhoneState[])
        m[vv + ss] = new THREE.MeshBasicMaterial({ map: smallPhone(vv, ss), transparent: true, alphaTest: 0.5 });
    return m;
  }, []);
  return <mesh material={mats[v + st]} position={pos} rotation={rot ?? [0, 0, -0.08]} scale={[s, s, 1]}>
    <planeGeometry args={[0.22, 0.44]} /></mesh>;
};
// Posisi kanonik: Raka di x=-0.48 -> HP tangan kanan di x=+0.02 (pola 47).
export const HP_R: V3 = [-0.04, 0.80, 7.48];
export const HP_R_LOW: V3 = [-0.04, 0.52, 7.48];

// ---------- latar ----------
export type BgKind = 'night' | 'kitchen' | 'doorDay' | 'doorNight' | 'kos' | 'terrace' | 'office';
export const BG_COL: Record<BgKind, [string, string]> = {
  night: ['#1d2748', '#141b36'], kitchen: ['#c98d4a', '#7a5636'],
  doorDay: ['#e8c890', '#9a7a4e'], doorNight: ['#26304f', '#1a2138'],
  kos: ['#2c3556', '#1c2340'], terrace: ['#e0a860', '#8a6238'], office: ['#d8c8a8', '#8a7a5a'],
};
export function bgBoxes(kind: BgKind): BoxT[] {
  const b: BoxT[] = [];
  if (kind === 'night' || kind === 'kos') {
    for (let i = -2; i <= 2; i++) b.push([i * 0.72, 1.9, 5.34, 0.06, 3.8, 0.05, '#242f57']);
    b.push([-1.08, 2.22, 5.38, 0.82, 1.06, 0.08, '#141c3c']);
    b.push([-1.08, 2.22, 5.44, 0.06, 1.06, 0.05, '#3d4a7d']);
    b.push([-1.28, 2.48, 5.46, 0.24, 0.24, 0.04, '#f4e8b8']);
    b.push([1.12, 2.42, 5.38, 0.56, 0.72, 0.06, '#35447c']);
    b.push([1.12, 2.42, 5.43, 0.42, 0.56, 0.04, '#d8b84a']);
    b.push([-0.55, 2.45, 5.42, 0.42, 0.42, 0.05, '#e9e2cf']);   // jam dinding
    b.push([-0.55, 2.45, 5.47, 0.05, 0.3, 0.03, '#3a3350']);
    b.push([-0.48, 2.52, 5.47, 0.2, 0.05, 0.03, '#3a3350']);
    b.push([1.32, 0.32, 6.55, 0.55, 0.64, 0.45, '#2c3763']);    // nakas belakang samping, anti-tenggelam
    b.push([1.32, 0.82, 6.55, 0.24, 0.34, 0.24, '#f0c070']);
    b.push([0, 0.02, 7.7, 2.6, 0.04, 1.5, '#232c52']);
    if (kind === 'kos') { // kasur kosong + lemari terbuka kosong
      b.push([0.62, 0.22, 7.0, 1.3, 0.4, 0.8, '#2c3763']);
      b.push([0.62, 0.46, 7.0, 1.24, 0.1, 0.76, '#5a6cae']);
      b.push([0.2, 0.55, 7.0, 0.5, 0.12, 0.5, '#c4cbe8']);
      b.push([1.25, 1.15, 6.2, 0.7, 2.1, 0.5, '#3a2c4e']);
      b.push([1.25, 1.15, 6.48, 0.56, 1.9, 0.06, '#141b36']);
      b.push([0.86, 1.15, 6.55, 0.06, 1.9, 0.4, '#4a3a68']);
    }
  } else if (kind === 'kitchen') {
    for (let i = 0; i < 4; i++) b.push([0, 1.15 + i * 0.42, 5.34, 3.6, 0.035, 0.04, '#cfa66e']);
    b.push([-1.05, 2.42, 5.42, 1.05, 0.78, 0.34, '#6e4520']);
    b.push([-1.05, 2.42, 5.62, 0.04, 0.66, 0.04, '#54340f']);
    b.push([-0.82, 2.42, 5.62, 0.3, 0.5, 0.03, '#7a4f28']);
    b.push([1.08, 2.42, 5.42, 1.0, 0.78, 0.34, '#6e4520']);
    b.push([1.08, 2.42, 5.62, 0.04, 0.66, 0.04, '#54340f']);
    b.push([1.3, 2.42, 5.62, 0.3, 0.5, 0.03, '#7a4f28']);
    b.push([0.02, 2.5, 5.4, 0.62, 0.62, 0.08, '#e8b84a']);
    b.push([0.02, 2.5, 5.46, 0.05, 0.72, 0.04, '#8a5f3a']);
    b.push([0, 0.46, 6.12, 3.4, 0.92, 0.62, '#8a5f3a']);
    b.push([0, 0.95, 6.12, 3.5, 0.07, 0.7, '#c9a06a']);
    b.push([0, 2.95, 6.9, 0.4, 0.18, 0.4, '#f0c070']);
    b.push([0, 0.02, 7.75, 2.7, 0.04, 1.4, '#7a5636']);
    b.push([-1.35, 1.1, 6.3, 0.5, 1.1, 0.45, '#5a7a5e']); // kompor hijau
    b.push([-1.35, 1.68, 6.3, 0.42, 0.08, 0.38, '#3a4a3e']);
  } else if (kind === 'office') { // kantor bos: meja besar, papan, jendela siang
    b.push([-1.1, 2.35, 5.42, 0.85, 1.05, 0.08, '#bfe0f0']);   // jendela
    b.push([-1.1, 2.35, 5.48, 0.05, 1.05, 0.04, '#8a7a5a']);
    b.push([-1.1, 2.35, 5.48, 0.85, 0.05, 0.04, '#8a7a5a']);
    b.push([1.05, 2.4, 5.42, 0.95, 0.75, 0.07, '#2e4a3a']);    // papan tulis hijau
    b.push([1.05, 2.4, 5.47, 0.8, 0.06, 0.03, '#e8e2cf']);
    b.push([1.05, 2.18, 5.47, 0.62, 0.06, 0.03, '#e8e2cf']);
    b.push([1.34, 0.34, 7.05, 0.85, 0.68, 0.5, '#6e4c2e']);    // meja samping, HR berdiri utuh anti-tenggelam
    b.push([1.34, 0.72, 7.05, 0.95, 0.08, 0.6, '#8a6238']);
    b.push([1.17, 0.81, 7.05, 0.34, 0.1, 0.26, '#f4efe2']);     // berkas di meja
    b.push([1.5, 0.86, 7.05, 0.16, 0.2, 0.16, '#c8432a']);    // mug merah
    b.push([-1.3, 0.55, 6.5, 0.55, 1.1, 0.5, '#5a7a3a']);      // pot tanaman
    b.push([-1.3, 1.35, 6.5, 0.68, 0.55, 0.52, '#6a9a4a']);
    b.push([0, 0.02, 7.75, 2.9, 0.04, 1.5, '#a8906a']);
  } else { // pintu / teras
    const dark = kind === 'doorNight';
    b.push([0.55, 1.3, 6.5, 0.95, 2.6, 0.1, dark ? '#141c3c' : '#8a5f3a']);   // lubang pintu
    b.push([0.02, 1.3, 6.62, 0.12, 2.6, 0.16, dark ? '#3a2c4e' : '#6e4c2e']);
    b.push([1.08, 1.3, 6.62, 0.12, 2.6, 0.16, dark ? '#3a2c4e' : '#6e4c2e']);
    b.push([0.55, 2.66, 6.62, 1.18, 0.14, 0.16, dark ? '#3a2c4e' : '#6e4c2e']);
    b.push([-1.15, 2.3, 5.42, 0.7, 0.9, 0.08, dark ? '#f2c06a' : '#f7dc9e']);  // jendela bercahaya
    b.push([-1.15, 2.3, 5.48, 0.05, 0.9, 0.04, '#8a5f3a']);
    b.push([0, 0.02, 7.75, 2.9, 0.04, 1.5, dark ? '#232c52' : '#b98a5a']);
    if (kind === 'terrace') {
      b.push([-1.3, 0.5, 6.6, 0.55, 1.0, 0.5, '#5a7a3a']);  // pot tanaman
      b.push([-1.3, 1.2, 6.6, 0.7, 0.5, 0.55, '#6a9a4a']);
      b.push([1.45, 1.9, 6.0, 0.08, 2.2, 0.08, '#6e4c2e']); // tiang teras
    }
  }
  return b;
}
export const Bg: React.FC<{ kind: BgKind }> = ({ kind }) => {
  const floorMat = useMemo(() => lookToon({ color: BG_COL[kind][1] }), [kind]);
  const wallMat = useMemo(() => lookToon({ color: BG_COL[kind][0] }), [kind]);
  const furn = useMemo(() => bgBoxes(kind), [kind]);
  const glowMat = useMemo(() => new THREE.MeshBasicMaterial({ map: glowTex(), transparent: true, alphaTest: 0.5, depthWrite: false }), []);
  return (<group>
    <mesh material={floorMat} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[7, 5.5]} /></mesh>
    <mesh material={wallMat} position={[0, 1.9, 5.25]}><boxGeometry args={[7, 3.8, 0.12]} /></mesh>
    <Boxes list={furn} />
    <mesh material={glowMat} position={[0.1, 1.5, 6.2]}><planeGeometry args={[2.8, 2.8]} /></mesh>
  </group>);
};
export const Tears: React.FC<{ pos: V3; lf: number; at?: number; beats?: number[] }> = ({ pos, lf, at, beats }) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: tearTex(), transparent: true, alphaTest: 0.5, depthWrite: false }), []);
  const bs = beats ?? (at !== undefined ? [at] : []);
  const b = bs.filter((x) => lf >= x && lf < x + 24).pop();
  if (b === undefined) return null;
  const k = (lf - b) / 24, side = bs.indexOf(b) % 2 === 0 ? -1 : 1;
  return <mesh material={mat} position={[pos[0] + side * 0.17, pos[1] - k * 0.22, pos[2]]} scale={[0.55, 0.55, 1]}>
    <planeGeometry args={[0.34, 0.5]} /></mesh>;
};

// STICK UPGRADE hemat (nispa MIT ide): impact burst radial <=10 frame di beat dampak saja.
export const burstTex = () => tex(420, 420, (g) => {
  g.clearRect(0, 0, 420, 420); g.translate(210, 210);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, r0 = 26, r1 = i % 2 ? 168 : 206;
    g.save(); g.rotate(a); g.beginPath();
    g.moveTo(r0, -24); g.lineTo(r1, 0); g.lineTo(r0, 24); g.closePath();
    g.fillStyle = i % 2 ? '#ffd97a' : '#fff3c4'; g.fill();
    g.lineWidth = 6; g.strokeStyle = '#241726'; g.stroke(); g.restore();
  }
});
export const Burst: React.FC<{ pos: V3; lf: number; at: number; s?: number }> = ({ pos, lf, at, s = 0.62 }) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: burstTex(), transparent: true, alphaTest: 0.5, depthWrite: false }), []);
  const u = lf - at; if (u < 0 || u > 9) return null;
  const k = 0.55 + 0.65 * ease(u / 5), fade = u > 6 ? 1 - (u - 6) / 4 : 1;
  return <mesh material={mat} position={pos} rotation={[0, 0, u * 0.05]} scale={[s * k * fade, s * k * fade, 1]}>
    <planeGeometry args={[1, 1]} /></mesh>;
};
// Smear trail: ghost transparan prop yang bergerak cepat (amplop/gembok), 3 salinan memudar.
export const Smear: React.FC<{ mat: THREE.Material; from: V3; to: V3; k: number; w: number; h: number }> =
  ({ mat, from, to, k, w, h }) => {
    if (k <= 0.02 || k >= 0.98) return null;
    return <>{[0.16, 0.1, 0.05].map((back, i) => {
      const q = Math.max(0, k - back);
      return <mesh key={i} material={mat} position={[lerp(from[0], to[0], q), lerp(from[1], to[1], q) + Math.sin(q * Math.PI) * 0.07, to[2] - 0.01]}
        scale={[1 - i * 0.12, 0.82, 1]}><planeGeometry args={[w, h]} /></mesh>;
    })}</>;
  };
