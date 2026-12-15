// "Loker HP Nomor Sembilan" — set primitif kit: sekolah x0, kantin x-14,
// pasar x+14. Tekstur kanvas: loker hijau no.9 + amplop, surat misi,
// papan tulis kidal, buku tahunan, lapak kue. Motif wangi = garis hijau.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import { LOKER, SURAT, BUKU, LAPAK, type Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/32_loker_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

function titleTexture(text: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 160;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 1024, 160); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.strokeStyle = '#000'; g.lineJoin = 'round';
  g.font = '900 84px "Archivo Black", Impact, sans-serif';
  if (g.measureText(text).width <= 950) {
    g.lineWidth = 14; g.strokeText(text, 512, 84); g.fillStyle = '#fff'; g.fillText(text, 512, 84);
  } else {
    g.font = '900 64px "Archivo Black", Impact, sans-serif';
    const words = text.split(' '); let l1 = '', l2 = '';
    for (const w of words) { if (g.measureText(l1 + ' ' + w).width < 950) l1 += (l1 ? ' ' : '') + w; else l2 += (l2 ? ' ' : '') + w; }
    g.lineWidth = 12; g.strokeText(l1, 512, 52); g.fillStyle = '#fff'; g.fillText(l1, 512, 52);
    g.strokeText(l2, 512, 116); g.fillText(l2, 512, 116);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const TitleCard: React.FC<{ text: string; pos: V3; w: number }> = ({ text, pos, w }) => {
  const tex = useMemo(() => titleTexture(text), [text]);
  return (<mesh position={pos}><planeGeometry args={[w, w * 160 / 1024]} />
    <meshBasicMaterial map={tex} transparent depthWrite={false} /></mesh>);
};

function lockerTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2f6f53'; g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 3; r++) for (let col = 0; col < 4; col++) {
    const n = r * 4 + col + 1, x = 16 + col * 124, y = 16 + r * 164;
    g.fillStyle = n === 9 ? '#3f9a6a' : '#35755a'; g.fillRect(x, y, 108, 148);
    g.strokeStyle = '#1e4a36'; g.lineWidth = 4; g.strokeRect(x, y, 108, 148);
    g.fillStyle = '#f8f4ea'; g.font = '900 44px system-ui'; g.textAlign = 'center';
    g.fillText(String(n), x + 54, y + 58);
    g.fillStyle = '#1e4a36'; g.fillRect(x + 40, y + 96, 28, 8);
    if (n === 9) { // amplop putih terselip
      g.fillStyle = '#ffffff'; g.fillRect(x + 14, y + 104, 80, 40);
      g.strokeStyle = '#c8b8a0'; g.lineWidth = 2; g.strokeRect(x + 14, y + 104, 80, 40);
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function letterTexture(lines: string[], tilt = true): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fffdf4'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = '#d8c8a8'; g.lineWidth = 6; g.strokeRect(6, 6, 500, 372);
  g.save(); g.translate(256, 192); if (tilt) g.rotate(-0.06); // tulisan kidal miring kiri
  g.fillStyle = '#2a2a3a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 34px system-ui, sans-serif';
  lines.forEach((l, i) => g.fillText(l, 0, (i - (lines.length - 1) / 2) * 52));
  g.restore();
  g.fillStyle = 'rgba(240,240,230,0.85)'; g.beginPath(); g.arc(452, 330, 20, 0, 7); g.fill(); // sidik jari kapur
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function yearbookTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = '#8a6b46'; g.fillRect(156, 30, 200, 240);
  g.fillStyle = '#f8e6d6'; g.beginPath(); g.arc(256, 130, 52, 0, 7); g.fill();
  g.fillStyle = '#5a6b52'; g.beginPath(); g.arc(256, 118, 58, Math.PI, 0); g.fill(); // kerudung siswi
  g.fillStyle = '#2a2018'; g.beginPath(); g.arc(238, 132, 5, 0, 7); g.fill();
  g.beginPath(); g.arc(274, 132, 5, 0, 7); g.fill();
  g.strokeStyle = '#2a2018'; g.lineWidth = 4; g.beginPath(); g.arc(256, 148, 18, 0.2, Math.PI - 0.2); g.stroke();
  g.fillStyle = '#2a2018'; g.textAlign = 'center'; g.font = '900 36px system-ui';
  g.fillText('Loker nomor 9', 256, 322);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function stallTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 640; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e07830'; g.fillRect(0, 0, 640, 90);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 48px system-ui';
  g.fillText('KUE IBU', 320, 62);
  g.fillStyle = '#9a6a3a'; g.fillRect(0, 250, 640, 134);
  const cols = ['#f2b234', '#e88aa0', '#7ab648', '#f8f4ea', '#c8432a', '#8a6b46'];
  for (let i = 0; i < 6; i++) {
    g.fillStyle = '#f2e8c8'; g.beginPath(); g.arc(70 + i * 100, 190, 42, 0, 7); g.fill();
    g.fillStyle = cols[i]; g.beginPath(); g.arc(70 + i * 100, 182, 30, 0, 7); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const MISI = [
  ['Hari ini, lihat siapa yang', 'makan sendirian di kantin.'],
  ['Hari ini, tanya penjaga', 'kebun nama kucingnya.'],
  ['Hari ini, lihat langit', 'jam sepuluh. Ada pelangi.'],
];

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const floorMat = useMemo(() => lookToon({ color: '#b8a888' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const boardMat = useMemo(() => lookToon({ color: '#2f4a3a' }), []);
  const deskMat = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const greenMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#a8e063', transparent: true, opacity: 0.75 }), []);
  const lockerMat = useMemo(() => new THREE.MeshBasicMaterial({ map: lockerTexture() }), []);
  const misiIdx = name === 's3' ? Math.min(2, Math.floor(lf / 37)) : 0;
  const suratTex = useMemo(() => letterTexture(
    name === 's3' ? MISI[misiIdx]
    : name === 's8' || name === 's9' ? ['Hari ini, Ibu istirahat.', 'Raka yang jaga lapak.']
    : ['Untuk Raka.', 'Jangan dibuka', 'di depan teman.']), [name, misiIdx]);
  const suratMat = useMemo(() => new THREE.MeshBasicMaterial({ map: suratTex }), [suratTex]);
  const bukuMat = useMemo(() => new THREE.MeshBasicMaterial({ map: yearbookTexture() }), []);
  const lapakMat = useMemo(() => new THREE.MeshBasicMaterial({ map: stallTexture() }), []);

  const zone = name === 's3' ? -14 : (name === 's8' || name === 's9' || name === 's10') ? 14 : 0;
  const suratPos: V3 = name === 's3' ? [-14, 1.35, 6.9] : name === 's8' || name === 's9' ? [14, 1.45, 6.9] : SURAT;

  return (
    <group>
      <mesh material={floorMat} position={[zone, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 5.5]} /></mesh>
      <mesh material={wallMat} position={[zone, 1.9, 5.25]}>
        <boxGeometry args={[7, 3.8, 0.12]} /></mesh>
      {zone === 0 && (<>
        <mesh material={boardMat} position={[-0.6, 1.9, 5.32]}><planeGeometry args={[3.2, 1.3]} /></mesh>
        <mesh material={deskMat} position={[0, 0.45, 8.3]}><boxGeometry args={[2.2, 0.08, 0.7]} /></mesh>
      </>)}
      {zone === -14 && (
        <mesh material={deskMat} position={[-13.4, 0.45, 8.6]}><boxGeometry args={[1.6, 0.08, 0.8]} /></mesh>
      )}
      {st.fx.loker && (
        <mesh material={lockerMat} position={LOKER}><planeGeometry args={[1.15, 1.15]} /></mesh>
      )}
      {st.fx.surat && (
        <mesh material={suratMat} position={suratPos}><planeGeometry args={[0.72, 0.54]} /></mesh>
      )}
      {st.fx.buku && (
        <mesh material={bukuMat} position={BUKU}><planeGeometry args={[0.8, 0.6]} /></mesh>
      )}
      {st.fx.lapak && (
        <mesh material={lapakMat} position={LAPAK}><planeGeometry args={[1.7, 1.02]} /></mesh>
      )}
      {st.fx.wangi && [0, 1, 2].map((i) => (
        <mesh key={i} material={greenMat} position={[suratPos[0] + 0.45 + i * 0.16, 1.55 + i * 0.18, 7.1]}
          rotation={[0, 0, 0.5 + i * 0.25]}>
          <planeGeometry args={[0.34, 0.045]} /></mesh>
      ))}
      {st.fx.pelangi && ['#e04848', '#f2a81a', '#f6c90e', '#7ab648', '#4a7ad8'].map((col, i) => (
        <mesh key={col} position={[-14, 1.55, 5.45]}>
          <torusGeometry args={[1.5 - i * 0.14, 0.06, 8, 32, Math.PI]} />
          <meshBasicMaterial color={col} /></mesh>
      ))}
      {st.fx.title && <TitleCard text={st.fx.title} pos={[zone, 2.15, 7.6]} w={1.7} />}
      {st.fx.cta && (<>
        <TitleCard text="TIM HP DISITA" pos={[14, 2.32, 7.4]} w={1.85} />
        <TitleCard text="ATAU TIM BEBAS?" pos={[14, 2.03, 7.4]} w={1.85} />
        <TitleCard text="TULIS DI KOMENTAR!" pos={[14, 1.76, 7.4]} w={1.25} />
      </>)}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
