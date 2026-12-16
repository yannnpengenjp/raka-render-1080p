// "IBU KIRIM UANG" — set v2 (perbaikan visual + sinkronisasi ketat).
// Aksi nyata, bukan sign: Ibu tidur berbaring di kasur berselimut, dua HP fisik
// di tangan Raka, piring kosong besar, gelas teh fisik, pintu dapur bercahaya +
// bayangan Ayah berjalan, Ayah memegang HP. Kartu layar HP portrait BESAR hanya
// muncul SETELAH kata pemicunya (lf = frame lokal adegan, timing kata asli):
//  s1 notifikasi lf49 (mengirim uang), judul lf74 (HP ibuku), Zzz lf131 (tidur)
//  s2 nominal lf9 (tiga ribu), catatan lf91 (jangan begadang), jam lf136 (belum tidur)
//  s3 notifikasi lf35 (uang itu datang), catatan lf77 (makan dulu), piring lf146 (belum makan)
//  s4 chat lf8 (temanku) TANPA IBU, notifikasi lf38 (notifikasi), catatan lf68 (bantu boleh)
//  s5 HP Ibu dimatikan lf44 + diletakkan jauh lf22-56, HP Raka menyala lf89 (masuk), catatan lf111
//  s6 cahaya+langkah lf57 (dengar langkah), jam lf114 (jam tiga lewat tiga)
//  s7 teks AKUN IBU lf48 (akunnya), judul lf161 (ayahku)
//  s8 gelas teh sejak awal, tanpa sign
//  s9 nominal lf0, jam 03.03 lf41 (lahir), judul lf185 (kelahiranku)
//  s10 kirim balik lf26 (kirim), catatan lf62 (sudah makan), CTA lf92/137/157
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import type { Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/47_ibukirim_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

const cl = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------- canvas textures ----------
function tex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
const fit = (g: CanvasRenderingContext2D, text: string, maxW: number, size: number, weight = 900) => {
  let s = size; g.font = `${weight} ${s}px system-ui`;
  while (g.measureText(text).width > maxW && s > 20) { s -= 4; g.font = `${weight} ${s}px system-ui`; }
  return s;
};

// Kartu layar HP portrait 640x800: header aksen + baris besar terbaca di HP kecil.
function phoneCard(header: string, accent: string, lines: { t: string; s: number; c?: string }[], bg = '#0e1830') {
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
const CARDS: Record<string, THREE.CanvasTexture> = {};
function cards() {
  if (CARDS.notif) return CARDS;
  CARDS.dark = phoneCard('03.03', '#26315c', [{ t: '●', s: 60, c: '#5a6cae' }], '#0a1122');
  CARDS.notif = phoneCard('TRANSFER MASUK', '#1f9d55', [
    { t: 'IBU', s: 92 }, { t: 'Rp3.030', s: 118, c: '#7dffb0' }, { t: '03.03', s: 84, c: '#ffd97a' }]);
  CARDS.hp2a = phoneCard('IBU • 03.03', '#1f9d55', [{ t: 'Rp3.030', s: 118, c: '#7dffb0' }]);
  CARDS.hp2b = phoneCard('IBU • 03.03', '#1f9d55', [
    { t: 'Rp3.030', s: 110, c: '#7dffb0' }, { t: '"Jangan', s: 84 }, { t: 'begadang."', s: 84 }]);
  CARDS.hp3a = phoneCard('IBU • 03.03', '#1f9d55', [{ t: 'Rp3.030', s: 118, c: '#7dffb0' }]);
  CARDS.hp3b = phoneCard('IBU • 03.03', '#1f9d55', [
    { t: 'Rp3.030', s: 104, c: '#7dffb0' }, { t: '"Makan dulu,', s: 76 }, { t: 'baru mikir."', s: 76 }]);
  CARDS.chat = tex(640, 800, (g) => {
    g.fillStyle = '#05070d'; rr(g, 0, 0, 640, 800, 56); g.fill();
    g.fillStyle = '#101a30'; rr(g, 18, 18, 604, 764, 44); g.fill();
    g.fillStyle = '#2f5fd0'; rr(g, 18, 18, 604, 118, 44); g.fill(); g.fillRect(18, 92, 604, 44);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    fit(g, 'TEMAN', 560, 54); g.fillText('TEMAN', 320, 80);
    g.fillStyle = '#e8eefc'; rr(g, 52, 210, 470, 210, 42); g.fill();
    g.beginPath(); g.moveTo(90, 420); g.lineTo(70, 478); g.lineTo(150, 420); g.closePath(); g.fill();
    g.fillStyle = '#16233f'; fit(g, '"Bro, pinjam', 430, 72); g.fillText('"Bro, pinjam', 287, 282);
    fit(g, 'dulu ya."', 430, 72); g.fillText('dulu ya."', 287, 362);
  });
  const chatBanner = (note: boolean) => tex(640, 800, (g) => {
    g.fillStyle = '#05070d'; rr(g, 0, 0, 640, 800, 56); g.fill();
    g.fillStyle = '#101a30'; rr(g, 18, 18, 604, 764, 44); g.fill();
    g.fillStyle = '#2f5fd0'; rr(g, 18, 18, 604, 118, 44); g.fill(); g.fillRect(18, 92, 604, 44);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    fit(g, 'TEMAN', 560, 54); g.fillText('TEMAN', 320, 80);
    g.fillStyle = '#c9d4ee'; rr(g, 52, 470, 470, 150, 42); g.fill();
    g.fillStyle = '#16233f'; fit(g, '"Bro, pinjam dulu ya."', 430, 52); g.fillText('"Bro, pinjam', 287, 522);
    fit(g, 'dulu ya."', 430, 52); g.fillText('dulu ya."', 287, 578);
    // banner notifikasi transfer MENIMPA chat dari atas
    g.fillStyle = '#123d24'; rr(g, 40, 158, 560, 262, 40); g.fill();
    g.strokeStyle = '#2ee06f'; g.lineWidth = 8; rr(g, 40, 158, 560, 262, 40); g.stroke();
    g.fillStyle = '#7dffb0'; fit(g, 'TRANSFER MASUK', 520, 52); g.fillText('TRANSFER MASUK', 320, 212);
    g.fillStyle = '#fff'; fit(g, 'IBU', 520, 76); g.fillText('IBU', 320, 288);
    g.fillStyle = '#7dffb0'; fit(g, 'Rp3.030', 520, 92); g.fillText('Rp3.030', 320, 372);
    if (note) {
      g.fillStyle = '#ffd97a'; fit(g, '"Bantu boleh, tapi', 560, 56); g.fillText('"Bantu boleh, tapi', 320, 668);
      fit(g, 'jangan sampai kamu', 560, 56); g.fillText('jangan sampai kamu', 320, 728);
      // baris ketiga kecil di bawah kartu tidak muat: gabung di caption VO
    }
  });
  CARDS.chatBanner = chatBanner(false);
  CARDS.chatFull = chatBanner(true);
  CARDS.hp5b = phoneCard('IBU • 03.03', '#1f9d55', [
    { t: 'Rp3.030', s: 100, c: '#7dffb0' }, { t: '"HP ibu jangan', s: 68 }, { t: 'dimatikan."', s: 68 }]);
  CARDS.akunA = phoneCard('AKUN •••', '#8a6a2a', [
    { t: '◉', s: 110, c: '#ffd97a' }, { t: '•••', s: 90, c: '#c9d4ee' }], '#181226');
  CARDS.akunB = phoneCard('AKUN IBU', '#d89a3a', [
    { t: 'IBU', s: 110, c: '#ffd97a' }, { t: 'Rp3.030', s: 96, c: '#7dffb0' }, { t: '03.03', s: 76 }], '#181226');
  CARDS.hp9a = phoneCard('IBU • TRANSFER', '#1f9d55', [{ t: 'Rp3.030', s: 124, c: '#7dffb0' }]);
  CARDS.hp9b = phoneCard('IBU • TRANSFER', '#1f9d55', [
    { t: 'Rp3.030', s: 112, c: '#7dffb0' }, { t: '=', s: 64, c: '#ffd97a' }, { t: '03.03', s: 124, c: '#ffd97a' }]);
  CARDS.hp10a = phoneCard('KIRIM BALIK', '#1f9d55', [
    { t: 'KE AYAH', s: 76 }, { t: 'Rp3.030', s: 112, c: '#7dffb0' }]);
  CARDS.hp10b = phoneCard('KIRIM BALIK', '#1f9d55', [
    { t: 'Rp3.030', s: 104, c: '#7dffb0' }, { t: '"Sudah makan,', s: 72 }, { t: 'Yah."', s: 72 }]);
  return CARDS;
}
// HP fisik: casing dibedakan warna agar penonton melacak pemiliknya
// (Raka hijau, Ibu ungu-pink, Ayah biru). Status layar: off/idle(jam)/notif(Rp)/chat.
type PhoneVar = 'raka' | 'ibu' | 'ayah';
type PhoneState = 'off' | 'idle' | 'notif' | 'chat';
const CASING: Record<PhoneVar, string> = { raka: '#1f9d55', ibu: '#b04a8a', ayah: '#2f5fd0' };
const smallPhone = (v: PhoneVar, st: PhoneState) => tex(200, 380, (g) => {
  g.fillStyle = CASING[v]; rr(g, 2, 2, 196, 376, 36); g.fill();
  g.fillStyle = '#0a0a10'; rr(g, 16, 16, 168, 348, 30); g.fill();
  g.fillStyle = st === 'off' ? '#141824' : '#d9ecff'; rr(g, 30, 30, 140, 320, 22); g.fill();
  g.textAlign = 'center';
  if (st === 'idle') { g.fillStyle = '#33507a'; g.font = '900 46px system-ui'; g.fillText('03.03', 100, 190); }
  if (st === 'notif') { g.fillStyle = '#1f9d55'; rr(g, 30, 30, 140, 70, 22); g.fill(); g.fillRect(30, 78, 140, 22);
    g.fillStyle = '#123'; g.font = '900 44px system-ui'; g.fillText('Rp', 100, 175);
    g.font = '900 40px system-ui'; g.fillText('3.030', 100, 227); }
  if (st === 'chat') { g.fillStyle = '#2f5fd0'; rr(g, 30, 30, 140, 70, 22); g.fill(); g.fillRect(30, 78, 140, 22);
    g.fillStyle = '#fff'; rr(g, 36, 130, 128, 84, 20); g.fill();
    g.fillStyle = '#33507a'; g.font = '900 34px system-ui'; g.fillText('Bro...', 100, 182); }
});
const clockTex = () => tex(360, 360, (g) => {
  g.fillStyle = '#e9e2cf'; g.beginPath(); g.arc(180, 180, 168, 0, 7); g.fill();
  g.lineWidth = 16; g.strokeStyle = '#3a3350'; g.stroke();
  g.fillStyle = '#3a3350';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath();
    g.arc(180 + 138 * Math.sin(a), 180 - 138 * Math.cos(a), i % 3 === 0 ? 11 : 6, 0, 7); g.fill(); }
  g.strokeStyle = '#1c1830'; g.lineCap = 'round';
  g.lineWidth = 20; g.beginPath(); g.moveTo(180, 180); g.lineTo(180 + 78 * Math.sin(3.05 * Math.PI / 6), 180 - 78 * Math.cos(3.05 * Math.PI / 6)); g.stroke();
  g.lineWidth = 13; g.beginPath(); g.moveTo(180, 180); g.lineTo(180 + 118 * Math.sin(0.6 * Math.PI / 6), 180 - 118 * Math.cos(0.6 * Math.PI / 6)); g.stroke();
  g.fillStyle = '#c8432a'; g.beginPath(); g.arc(180, 180, 15, 0, 7); g.fill();
});
const plateTex = () => tex(640, 400, (g) => {
  g.clearRect(0, 0, 640, 400);
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(320, 228, 292, 138, 0, 0, 7); g.fill();
  g.fillStyle = '#f4efe2'; g.beginPath(); g.ellipse(320, 205, 292, 142, 0, 0, 7); g.fill();
  g.fillStyle = '#ddd5c2'; g.beginPath(); g.ellipse(320, 205, 205, 94, 0, 0, 7); g.fill();
  g.fillStyle = '#efe9da'; g.beginPath(); g.ellipse(320, 200, 178, 80, 0, 0, 7); g.fill();
  g.strokeStyle = '#b9b2a0'; g.lineWidth = 7; g.beginPath(); g.ellipse(320, 200, 178, 80, 0, 0, 7); g.stroke();
  // sendok tergeletak, piring KOSONG
  g.strokeStyle = '#9aa2b2'; g.lineWidth = 13; g.lineCap = 'round';
  g.beginPath(); g.moveTo(520, 320); g.lineTo(448, 238); g.stroke();
  g.fillStyle = '#c3cad8'; g.beginPath(); g.ellipse(438, 226, 30, 20, -0.8, 0, 7); g.fill();
});
const teaTex = () => tex(400, 560, (g) => {
  g.clearRect(0, 0, 400, 560);
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(200, 512, 168, 34, 0, 0, 7); g.fill();
  g.fillStyle = '#e8dcc4'; g.beginPath(); g.ellipse(200, 498, 168, 36, 0, 0, 7); g.fill(); // tatakan
  g.fillStyle = 'rgba(210,230,240,0.85)';
  g.beginPath(); g.moveTo(78, 130); g.lineTo(322, 130); g.lineTo(298, 478); g.lineTo(102, 478); g.closePath(); g.fill();
  g.fillStyle = '#b96a1e';
  g.beginPath(); g.moveTo(90, 196); g.lineTo(310, 196); g.lineTo(292, 462); g.lineTo(108, 462); g.closePath(); g.fill();
  g.fillStyle = '#d98a30'; g.beginPath(); g.ellipse(200, 196, 110, 20, 0, 0, 7); g.fill();
  g.strokeStyle = '#4a3420'; g.lineWidth = 12; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(78, 130); g.lineTo(322, 130); g.lineTo(298, 478); g.lineTo(102, 478); g.closePath(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 16; g.lineCap = 'round';
  g.beginPath(); g.moveTo(122, 170); g.lineTo(138, 430); g.stroke();
});
const steamTex = () => tex(160, 260, (g) => {
  g.clearRect(0, 0, 160, 260); g.strokeStyle = 'rgba(255,250,240,0.85)'; g.lineWidth = 15; g.lineCap = 'round';
  g.beginPath(); g.moveTo(80, 240); g.bezierCurveTo(40, 180, 120, 150, 80, 90); g.bezierCurveTo(55, 55, 95, 35, 85, 12); g.stroke();
});
const titleTexture = (text: string) => tex(1280, 200, (g) => {
  g.clearRect(0, 0, 1280, 200); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  fit(g, text, 1210, 118);
  g.strokeStyle = '#000'; g.lineWidth = 22; g.strokeText(text, 640, 104);
  g.fillStyle = '#ffe45e'; g.fillText(text, 640, 104);
});
const zzzTex = () => tex(240, 240, (g) => {
  g.clearRect(0, 0, 240, 240); g.fillStyle = '#cfe0ff'; g.textAlign = 'center';
  g.font = '900 64px system-ui'; g.fillText('z', 60, 200);
  g.font = '900 92px system-ui'; g.fillText('z', 128, 138);
  g.font = '900 124px system-ui'; g.fillText('Z', 182, 72);
});

// ---------- primitives ----------
type BoxT = [number, number, number, number, number, number, string];
const Boxes: React.FC<{ list: BoxT[] }> = ({ list }) => {
  const mats = useMemo(() => {
    const m: Record<string, THREE.Material> = {};
    for (const b of list) if (!m[b[6]]) m[b[6]] = lookToon({ color: b[6] });
    return m;
  }, [list]);
  return <>{list.map((b, i) => (
    <mesh key={i} material={mats[b[6]]} position={[b[0], b[1], b[2]]}><boxGeometry args={[b[3], b[4], b[5]]} /></mesh>
  ))}</>;
};
const Card: React.FC<{ t: THREE.CanvasTexture; pos: V3; w: number; h: number; lf: number; at: number; from?: V3 }> =
  ({ t, pos, w, h, lf, at, from }) => {
    const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: t, transparent: true }), [t]);
    if (lf < at) return null;
    // kartu = zoom layar HP fisik: membesar DARI posisi HP pada kata pemicu
    const k = ease((lf - at) / 8);
    const px = from ? lerp(from[0], pos[0], k) : pos[0];
    const py = from ? lerp(from[1], pos[1], k) : pos[1] - (1 - k) * 0.12;
    const sc = from ? 0.16 + 0.84 * k : 0.9 + 0.1 * k;
    return <mesh material={mat} position={[px, py, pos[2]]} scale={[sc, sc, 1]}>
      <planeGeometry args={[w, h]} /></mesh>;
  };
const Phone: React.FC<{ v: PhoneVar; st: PhoneState; pos: V3; rot?: [number, number, number]; s?: number }> = ({ v, st, pos, rot, s = 1 }) => {
  const mats = useMemo(() => {
    const m: Record<string, THREE.Material> = {};
    for (const vv of ['raka', 'ibu', 'ayah'] as PhoneVar[])
      for (const ss of ['off', 'idle', 'notif', 'chat'] as PhoneState[])
        m[vv + ss] = new THREE.MeshBasicMaterial({ map: smallPhone(vv, ss), transparent: true });
    return m;
  }, []);
  return <mesh material={mats[v + st]} position={pos} rotation={rot ?? [0, 0, -0.08]} scale={[s, s, 1]}>
    <planeGeometry args={[0.21, 0.4]} /></mesh>;
};
// Posisi kanonik prop (CONTINUITY.md): HP Raka tangan kanan, HP Ibu tangan kiri / nakas.
const HP_R: V3 = [0.02, 0.92, 7.48];
const HP_L: V3 = [-0.57, 0.88, 7.48];
const HP_NAKAS: V3 = [0.7, 0.8, 7.5];
const NAKAS_ROT: [number, number, number] = [-0.5, 0, -0.06];
const Clock: React.FC<{ pos: V3; r: number; emphK: number; lf: number }> = ({ pos, r, emphK, lf }) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: clockTex(), transparent: true }), []);
  const emph = emphK > 0.5;
  const s = 1 + 0.28 * emphK + (emph ? 0.03 * Math.sin(lf * 0.35) : 0);
  return <group position={pos}>
    {emph && <mesh position={[0, 0, -0.02]}><ringGeometry args={[r * 1.3, r * 1.42, 40]} />
      <meshBasicMaterial color="#ffd97a" transparent opacity={0.9} /></mesh>}
    <mesh material={mat} scale={[s, s, 1]}><planeGeometry args={[r * 2, r * 2]} /></mesh>
  </group>;
};
const Title: React.FC<{ text: string; pos: V3; w: number }> = ({ text, pos, w }) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: titleTexture(text), transparent: true, depthWrite: false }), [text]);
  return <mesh material={mat} position={pos}><planeGeometry args={[w, w * 200 / 1280]} /></mesh>;
};


const chipTex = (text: string, bg: string) => tex(360, 120, (g) => {
  g.clearRect(0, 0, 360, 120); g.fillStyle = bg; rr(g, 8, 8, 344, 104, 26); g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 7; rr(g, 8, 8, 344, 104, 26); g.stroke();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  fit(g, text, 300, 62); g.fillText(text, 180, 64);
});
const Chip: React.FC<{ text: string; bg: string; pos: V3; lf: number; at: number }> = ({ text, bg, pos, lf, at }) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: chipTex(text, bg), transparent: true, depthWrite: false }), [text, bg]);
  if (lf < at) return null;
  const k = ease((lf - at) / 7);
  return <mesh material={mat} position={pos} scale={[0.8 + 0.2 * k, 0.8 + 0.2 * k, 1]}>
    <planeGeometry args={[0.44, 0.147]} /></mesh>;
};


const glowTex = () => tex(256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  gr.addColorStop(0, 'rgba(255,196,110,0.55)'); gr.addColorStop(1, 'rgba(255,196,110,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});

// ---------- backgrounds ----------
const NIGHT_WALL = '#1d2748', NIGHT_FLOOR = '#141b36';
const KITCH_WALL = '#c98d4a', KITCH_FLOOR = '#7a5636';
function nightBg(shot: string): BoxT[] {
  const b: BoxT[] = [];
  for (let i = -2; i <= 2; i++) b.push([i * 0.72, 1.9, 5.34, 0.06, 3.8, 0.05, '#242f57']); // panel dinding
  b.push([-1.08, 2.22, 5.38, 0.82, 1.06, 0.08, '#141c3c']);  // jendela malam
  b.push([-1.08, 2.22, 5.44, 0.06, 1.06, 0.05, '#3d4a7d']);
  b.push([-1.08, 2.22, 5.44, 0.82, 0.06, 0.05, '#3d4a7d']);
  b.push([-1.28, 2.48, 5.46, 0.24, 0.24, 0.04, '#f4e8b8']);  // bulan
  b.push([-1.52, 2.22, 5.5, 0.16, 1.2, 0.06, '#4a3a68']);    // gorden
  b.push([-0.64, 2.22, 5.5, 0.16, 1.2, 0.06, '#4a3a68']);
  b.push([1.12, 2.42, 5.38, 0.56, 0.72, 0.06, '#35447c']);   // poster
  b.push([1.12, 2.42, 5.43, 0.42, 0.56, 0.04, '#d8b84a']);
  b.push([0, 0.02, 7.7, 2.6, 0.04, 1.5, '#232c52']);         // karpet
  if (shot === 's3') { // meja rendah kecil di depan Raka (piring di atasnya)
    b.push([-0.32, 0.5, 7.55, 1.15, 0.07, 0.62, '#3a2c4e']);
    b.push([-0.8, 0.24, 7.55, 0.08, 0.48, 0.5, '#2c2140']);
    b.push([0.16, 0.24, 7.55, 0.08, 0.48, 0.5, '#2c2140']);
  }
  return b;
}
function bed(cx: number, topY: number, blanket: string): BoxT[] {
  return [
    [cx, topY - 0.24, 7.35, 1.55, 0.42, 0.85, '#2c3763'],          // rangka kasur
    [cx, topY - 0.03, 7.35, 1.5, 0.12, 0.82, '#46538c'],           // kasur
    [cx - 0.55, topY + 0.12, 7.15, 0.66, 0.22, 0.5, '#c4cbe8'],     // bantal di kepala
    [cx + 0.25, topY + 0.0, 7.52, 1.1, 0.32, 0.5, blanket],        // selimut menutup badan (di bawah dagu)
    [cx + 0.25, topY + 0.17, 7.52, 1.1, 0.05, 0.5, '#8fa0d8'],     // lipatan selimut
    [cx - 0.82, topY + 0.28, 6.92, 0.1, 0.95, 0.55, '#232c52'],      // sandaran kepala kasur
  ];
}
function kitchenBg(shot: string): BoxT[] {
  const b: BoxT[] = [];
  for (let i = 0; i < 4; i++) b.push([0, 1.15 + i * 0.42, 5.34, 3.6, 0.035, 0.04, '#cfa66e']); // garis keramik
  b.push([-1.05, 2.42, 5.42, 1.05, 0.78, 0.34, '#7a4f28']);  // lemari dinding kiri
  b.push([1.08, 2.42, 5.42, 1.0, 0.78, 0.34, '#7a4f28']);    // lemari dinding kanan
  b.push([-1.05, 2.42, 5.62, 0.04, 0.66, 0.04, '#6e4c2e']);
  b.push([1.08, 2.42, 5.62, 0.04, 0.66, 0.04, '#6e4c2e']);
  b.push([0.02, 2.5, 5.4, 0.72, 0.72, 0.08, '#f7dc9e']);     // jendela dapur hangat
  b.push([0.02, 2.5, 5.46, 0.05, 0.72, 0.04, '#8a5f3a']);
  b.push([0, 0.46, 6.12, 3.4, 0.92, 0.62, '#8a5f3a']);       // counter belakang
  b.push([0, 0.95, 6.12, 3.5, 0.07, 0.7, '#c9a06a']);
  b.push([1.32, 1.05, 6.35, 0.62, 2.1, 0.6, '#d8d2c2']);     // kulkas
  b.push([0, 3.02, 6.9, 0.05, 0.5, 0.05, '#5a4028']);        // kabel lampu
  b.push([0, 2.78, 6.9, 0.52, 0.24, 0.52, '#f0c070']);       // lampu gantung hangat
  b.push([0, 0.02, 7.75, 2.7, 0.04, 1.4, '#7a5636']);        // karpet dapur
  if (shot === 's7') { // kusen pintu di belakang Raka (dia baru masuk)
    b.push([-0.98, 1.25, 6.55, 0.12, 2.5, 0.18, '#6e4c2e']);
    b.push([-0.14, 1.25, 6.55, 0.12, 2.5, 0.18, '#6e4c2e']);
    b.push([-0.56, 2.52, 6.55, 0.96, 0.14, 0.18, '#6e4c2e']);
    b.push([-0.56, 1.25, 6.42, 0.72, 2.4, 0.06, '#2c3556']); // ruang gelap di balik pintu
  }
  if (shot === 's8') { // meja dapur rendah di antara Ayah & Raka (tidak menutupi badan)
    b.push([0, 0.5, 7.55, 1.3, 0.07, 0.6, '#8a5f3a']);
    b.push([-0.56, 0.24, 7.55, 0.09, 0.48, 0.5, '#6e4c2e']);
    b.push([0.56, 0.24, 7.55, 0.09, 0.48, 0.5, '#6e4c2e']);
  }
  return b;
}

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const kitchen = name === 's7' || name === 's8' || name === 's9' || name === 's10';
  const C = cards();
  const plateMat = useMemo(() => new THREE.MeshBasicMaterial({ map: plateTex(), transparent: true }), []);
  const teaMat = useMemo(() => new THREE.MeshBasicMaterial({ map: teaTex(), transparent: true }), []);
  const steamMat = useMemo(() => new THREE.MeshBasicMaterial({ map: steamTex(), transparent: true, opacity: 0.85, depthWrite: false }), []);
  const zzzMat = useMemo(() => new THREE.MeshBasicMaterial({ map: zzzTex(), transparent: true, depthWrite: false }), []);
  const glowMat = useMemo(() => new THREE.MeshBasicMaterial({ map: glowTex(), transparent: true, depthWrite: false }), []);
  const floorMat = useMemo(() => lookToon({ color: kitchen ? KITCH_FLOOR : NIGHT_FLOOR }), [kitchen]);
  const wallMat = useMemo(() => lookToon({ color: kitchen ? KITCH_WALL : NIGHT_WALL }), [kitchen]);
  const furn = useMemo(() => {
    let list = kitchen ? kitchenBg(name) : nightBg(name);
    if (name === 's1') list = [...list, ...bed(0.55, 0.38, '#5a6cae')];
    if (name === 's6') list = [...list, ...bed(-0.5, 0.44, '#5a6cae')];
    if (name === 's2' || name === 's3' || name === 's4' || name === 's5') list = [...list, [0.8, 0.32, 7.32, 0.66, 0.64, 0.55, '#2c3763'], [0.8, 0.66, 7.32, 0.72, 0.05, 0.6, '#3a2c4e'], [0.98, 0.84, 7.22, 0.26, 0.3, 0.26, '#f0c070']]; // nakas + lampu hangat (tetap s2-s5)
    return list;
  }, [name, kitchen]);

  // s5 rantai aksi HP Ibu: diambil nakas->tangan kiri lf2-22, dimatikan lf44
  // (kata "kumatikan"), ditaruh kembali ke nakas lf50-80 dan TETAP di sana.
  const pickK = ease((lf - 2) / 20), putK = ease((lf - 50) / 30);
  const ibuS5: V3 = lf < 50
    ? [lerp(HP_NAKAS[0], HP_L[0], pickK), lerp(HP_NAKAS[1], HP_L[1], pickK) + Math.sin(pickK * Math.PI) * 0.16, 7.5]
    : [lerp(HP_L[0], HP_NAKAS[0], putK), lerp(HP_L[1], HP_NAKAS[1], putK) + Math.sin(putK * Math.PI) * 0.16, 7.5];
  const ibuS5Rot: [number, number, number] = lf < 50
    ? [-0.5 * (1 - pickK), 0, lerp(-0.06, 0.1, pickK)]
    : [-0.5 * putK, 0, lerp(0.1, -0.06, putK)];
  const hugK = ease((lf - 75) / 17);
  const ayahS6X = 1.12 - 0.4 * ease((lf - 57) / 63); // sama dengan stage.ts

  return (
    <group>
      <mesh material={floorMat} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[7, 5.5]} /></mesh>
      <mesh material={wallMat} position={[0, 1.9, 5.25]}><boxGeometry args={[7, 3.8, 0.12]} /></mesh>
      <Boxes list={furn} />
      {!kitchen && <mesh material={glowMat} position={[0.1, 1.35, 6.2]}><planeGeometry args={[2.6, 2.6]} /></mesh>}
      {!kitchen && <Clock pos={[-0.3, 2.4, 5.5]} r={0.27} lf={lf}
        emphK={name === 's2' ? ease((lf - 136) / 14) : name === 's6' ? ease((lf - 114) / 14) : 0} />}

      {name === 's1' && <>
        {/* HP Raka hijau tangan kanan idle->notif lf49; HP Ibu ungu tangan kiri idle */}
        <Phone v="raka" st={lf >= 49 ? 'notif' : 'idle'} pos={HP_R} />
        <Phone v="ibu" st="idle" pos={HP_L} rot={[0, 0, 0.1]} />
        <Card t={C.notif} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={49} from={HP_R} />
        <Chip text="IBU" bg="#7a4a6a" pos={[0.58, 1.02, 7.5]} lf={lf} at={41} />
        {lf >= 131 && <mesh material={zzzMat} position={[0.66, 1.2 + 0.04 * Math.sin(lf * 0.12), 7.55]}>
          <planeGeometry args={[0.42, 0.42]} /></mesh>}
      </>}
      {name === 's2' && <>
        {/* malam yang sama: kedua HP tetap di tangan yang sama seperti s1 */}
        <Phone v="raka" st={lf >= 9 ? 'notif' : 'idle'} pos={HP_R} />
        <Phone v="ibu" st="idle" pos={HP_L} rot={[0, 0, 0.1]} />
        {lf >= 9 && lf < 91 && <Card t={C.hp2a} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={9} from={HP_R} />}
        {lf >= 91 && <Card t={C.hp2b} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={91} />}
      </>}
      {name === 's3' && <>
        {/* besoknya: HP Raka tangan kanan; HP Ibu beristirahat idle di nakas */}
        <Phone v="raka" st={lf >= 35 ? 'notif' : 'idle'} pos={HP_R} />
        <Phone v="ibu" st="idle" pos={HP_NAKAS} rot={NAKAS_ROT} />
        <mesh material={plateMat} position={[-0.32, 0.66, 7.62]} rotation={[-0.32, 0, 0]}
          scale={[1 + 0.14 * ease((lf - 146) / 14), 1 + 0.14 * ease((lf - 146) / 14), 1]}><planeGeometry args={[0.82, 0.52]} /></mesh>
        {lf >= 35 && lf < 77 && <Card t={C.hp3a} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={35} from={HP_R} />}
        {lf >= 77 && <Card t={C.hp3b} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={77} />}
      </>}
      {name === 's4' && <>
        <Phone v="raka" st={lf >= 38 ? 'notif' : 'chat'} pos={HP_R} />
        <Phone v="ibu" st="idle" pos={HP_NAKAS} rot={NAKAS_ROT} />
        {lf >= 8 && lf < 38 && <Card t={C.chat} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={8} from={HP_R} />}
        {lf >= 38 && lf < 68 && <Card t={C.chatBanner} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={38} />}
        {lf >= 68 && <Card t={C.chatFull} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={68} />}
      </>}
      {name === 's5' && <>
        {/* HP Ibu diambil dari nakas, dimatikan lf44, ditaruh kembali, tetap di nakas;
            HP Raka tangan kanan menyala lf89 (uang tetap masuk) */}
        <Phone v="ibu" st={lf >= 44 ? 'off' : 'idle'} pos={ibuS5} rot={ibuS5Rot} />
        <Phone v="raka" st={lf >= 89 ? 'notif' : 'idle'} pos={HP_R} />
        {lf >= 89 && lf < 111 && <Card t={C.notif} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={89} from={HP_R} />}
        {lf >= 111 && <Card t={C.hp5b} pos={[0.42, 1.74, 7.0]} w={1.02} h={1.28} lf={lf} at={111} />}
      </>}
      {name === 's6' && <>
        {/* kedua HP beristirahat di atas selimut samping Raka; HP Ibu mati, HP Raka idle */}
        <Phone v="raka" st="idle" pos={[-0.02, 0.66, 7.62]} rot={[-0.55, 0, -0.06]} />
        <Phone v="ibu" st="off" pos={[0.26, 0.66, 7.62]} rot={[-0.55, 0, 0.06]} />
        <Boxes list={[
          [0.62, 1.32, 6.55, 0.74, 2.34, 0.08, lf >= 57 ? '#f2c06a' : '#2a3358'],
          [0.2, 1.32, 6.68, 0.11, 2.5, 0.16, '#3a2c4e'],
          [1.04, 1.32, 6.68, 0.11, 2.5, 0.16, '#3a2c4e'],
          [0.62, 2.55, 6.68, 0.95, 0.13, 0.16, '#3a2c4e'],
        ]} />
        {lf >= 57 && <mesh position={[0.45, 0.03, 7.35]} rotation={[-Math.PI / 2, 0, 0.25]}>
          <planeGeometry args={[0.85, 1.7]} />
          <meshBasicMaterial color="#f2c06a" transparent opacity={0.4} depthWrite={false} /></mesh>}
        {/* HP Ayah biru sudah di tangannya sejak berjalan masuk (lanjut ke s7) */}
        {lf >= 57 && <Phone v="ayah" st="idle" pos={[ayahS6X - 0.45, 0.92, 7.15]} />}
      </>}
      {name === 's7' && <>
        <Chip text="AYAH" bg="#1e3a5f" pos={[0.46, 1.5, 7.5]} lf={lf} at={48} />
        {/* HP Ayah biru di tangannya (lanjutan s6); tangan Raka kosong, HP-nya di kamar */}
        <Phone v="ayah" st={lf >= 48 ? 'notif' : 'idle'} pos={[0.05, 0.92, 7.48]} />
        {lf >= 48 && <Card t={C.akunB} pos={[0, 2.0, 7.0]} w={0.96} h={1.05} lf={lf} at={48} from={[0.05, 0.92, 7.48]} />}
      </>}
      {name === 's8' && <>
        {/* gelas teh besar di meja; HP Ayah diturunkan di sampingnya, tetap terlihat */}
        <mesh material={teaMat} position={[0, 0.84, 7.62]}><planeGeometry args={[0.46, 0.64]} /></mesh>
        {[0, 1].map((i) => (
          <mesh key={i} material={steamMat}
            position={[-0.09 + i * 0.18, 1.38 + 0.05 * Math.sin(lf * 0.09 + i * 2.1), 7.62]}
            rotation={[0, 0, 0.12 * Math.sin(lf * 0.07 + i)]}>
            <planeGeometry args={[0.22, 0.4]} /></mesh>
        ))}
        <Phone v="ayah" st="idle" pos={[0.38, 0.74, 7.5]} rot={[-0.35, 0, 0.12]} />
      </>}
      {name === 's9' && <>
        {/* Ayah mengangkat HP-nya dari posisi turun s8 (aksi lf0-18) */}
        <Phone v="ayah" st="notif" pos={[lerp(0.38, 0.05, ease(lf / 18)), lerp(0.74, 0.92, ease(lf / 18)), 7.48]}
          rot={[-0.35 * (1 - ease(lf / 18)), 0, lerp(0.12, -0.08, ease(lf / 18))]} />
        {lf < 41 && <Card t={C.hp9a} pos={[0, 2.0, 7.0]} w={0.96} h={1.05} lf={lf} at={0} />}
        {lf >= 41 && <Card t={C.hp9b} pos={[0, 2.0, 7.0]} w={0.96} h={1.05} lf={lf} at={41} />}
      </>}
      {name === 's10' && <>
        {/* HP Raka diambil naik ke tangan kanan lf0-20, kirim lf26;
            HP Ayah menyala lf62; peluk lf75-92 kedua HP diturunkan, tetap terlihat */}
        <Phone v="raka" st={lf >= 26 ? 'notif' : 'idle'}
          pos={[lerp(lerp(-0.02, HP_R[0], ease(lf / 20)), 0.1, hugK),
                lerp(lerp(0.42, HP_R[1], ease(lf / 20)), 0.66, hugK), 7.48]} />
        <Phone v="ayah" st={lf >= 62 ? 'notif' : 'idle'}
          pos={[lerp(0.6, 0.52, hugK), lerp(0.74, 0.64, hugK), 7.48]} rot={[0, 0, 0.1]} />
        {lf >= 26 && lf < 62 && <Card t={C.hp10a} pos={[0, 2.0, 7.0]} w={0.96} h={1.05} lf={lf} at={26} from={HP_R} />}
        {lf >= 62 && lf < 92 && <Card t={C.hp10b} pos={[0, 2.0, 7.0]} w={0.96} h={1.05} lf={lf} at={62} />}
        {st.fx.cta >= 1 && <Title text="KALAU AYAHMU GENGSI" pos={[0, 2.62, 7.35]} w={1.22} />}
        {st.fx.cta >= 1 && <Title text="BILANG SAYANG?" pos={[0, 2.36, 7.35]} w={1.22} />}
        {st.fx.cta >= 2 && <Title text="TIM LANGSUNG PELUK" pos={[0, 2.08, 7.35]} w={1.22} />}
        {st.fx.cta >= 3 && <Title text="ATAU TIM PURA-PURA" pos={[0, 1.82, 7.35]} w={1.22} />}
        {st.fx.cta >= 3 && <Title text="TIDAK TAHU?" pos={[0, 1.58, 7.35]} w={1.22} />}
      </>}
      {st.fx.title && <Title text={st.fx.title} pos={[0, 2.62, 7.35]} w={1.22} />}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
