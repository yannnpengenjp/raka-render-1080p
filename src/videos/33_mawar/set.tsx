// "Gift Mawar di Live Kakek" — set: kos x0, rumah Kakek x+14.
// Tekstur: layar live (Kakek + komentar + mawar), notif uang kuliah,
// buku catatan, kertas kuning surat, foto Nenek kebaya merah muda.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import { LAYAR, BUKU, KERTAS, type Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/33_mawar_voice.mp3', bed: null };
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
  return (<mesh position={pos} renderOrder={10}><planeGeometry args={[w, w * 160 / 1024]} />
    <meshBasicMaterial map={tex} transparent depthWrite={false} fog={false} /></mesh>);
};
function rose(g: CanvasRenderingContext2D, x: number, y: number, r: number) {
  g.fillStyle = '#e0487a';
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2;
    g.beginPath(); g.arc(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.55, 0, 7); g.fill(); }
  g.fillStyle = '#f28ab0'; g.beginPath(); g.arc(x, y, r * 0.45, 0, 7); g.fill();
}
function liveTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 384; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2a2018'; g.fillRect(0, 0, 384, 640);
  g.fillStyle = '#c8432a'; g.beginPath(); g.roundRect(20, 20, 90, 36, 8); g.fill();
  g.fillStyle = '#fff'; g.font = '900 24px system-ui'; g.textAlign = 'center';
  g.fillText('LIVE', 65, 46);
  // Kakek di layar: peci + wajah + sarung cokelat
  g.fillStyle = '#6b4a2a'; g.fillRect(92, 330, 200, 200);
  g.fillStyle = '#f4dcc6'; g.beginPath(); g.arc(192, 250, 78, 0, 7); g.fill();
  g.fillStyle = '#1c1c1e'; g.fillRect(122, 158, 140, 44);
  g.strokeStyle = '#2a2018'; g.lineWidth = 5;
  g.beginPath(); g.arc(162, 252, 26, 0, 7); g.stroke();
  g.beginPath(); g.arc(222, 252, 26, 0, 7); g.stroke();
  g.beginPath(); g.arc(192, 292, 22, 0.2, Math.PI - 0.2); g.stroke();
  g.fillStyle = '#f2e8c8'; g.fillRect(132, 380, 120, 90); // kertas kuning
  for (let i = 0; i < 9; i++) rose(g, 40 + (i * 67) % 320, 120 + (i * 53) % 380, 16);
  g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(0, 540, 384, 100);
  g.fillStyle = '#fff'; g.font = '700 21px system-ui'; g.textAlign = 'left';
  g.fillText('Eksploitasi! Siapa yang nyuruh?', 18, 572);
  g.fillText('Kakek, sehat selalu ya', 18, 606);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function cardTexture(bg: string, lines: string[], col = '#2a2018'): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 6; g.strokeRect(6, 6, 500, 372);
  g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 34px system-ui, sans-serif';
  lines.forEach((l, i) => g.fillText(l, 256, 192 + (i - (lines.length - 1) / 2) * 54));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function nenekTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 384; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = '#8a6b46'; g.fillRect(0, 0, 384, 480);
  g.fillStyle = '#f2e8d8'; g.fillRect(24, 24, 336, 432);
  g.fillStyle = '#e88aa0'; g.fillRect(92, 300, 200, 156); // kebaya merah muda
  g.fillStyle = '#f8e9dc'; g.beginPath(); g.arc(192, 210, 72, 0, 7); g.fill();
  g.fillStyle = '#dedbe4'; g.beginPath(); g.arc(192, 168, 76, Math.PI, 0); g.fill();
  g.fillStyle = '#2a2018'; g.beginPath(); g.arc(166, 214, 6, 0, 7); g.fill();
  g.beginPath(); g.arc(218, 214, 6, 0, 7); g.fill();
  g.strokeStyle = '#2a2018'; g.lineWidth = 5; g.beginPath(); g.arc(192, 238, 24, 0.2, Math.PI - 0.2); g.stroke();
  rose(g, 192, 360, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const floorMat = useMemo(() => lookToon({ color: '#8a7a68' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#4a4a58' }), []);
  const wallWarm = useMemo(() => lookToon({ color: '#d8c8a8' }), []);
  const bedMat = useMemo(() => lookToon({ color: '#3a4a6a' }), []);
  const roseMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#e0487a' }), []);
  const liveMat = useMemo(() => new THREE.MeshBasicMaterial({ map: liveTexture() }), []);
  const notifMat = useMemo(() => new THREE.MeshBasicMaterial({
    map: cardTexture('#e8f4e8', ['Uang kuliah semester ini', 'sudah dibayar.']) }), []);
  const tiketMat = useMemo(() => new THREE.MeshBasicMaterial({
    map: cardTexture('#f8f4ea', ['TIKET BUS', 'Pagi ini — kampung']) }), []);
  const bukuMat = useMemo(() => new THREE.MeshBasicMaterial({
    map: cardTexture('#f2e8c8', ['Pemasukan gift mawar', 'Pengeluaran:', 'Uang kuliah Raka, semester 5']) }), []);
  const kertasMat = useMemo(() => new THREE.MeshBasicMaterial({
    map: cardTexture('#f2e2a0', ['Untuk Nenek.', 'Hari ke-312 tanpa kamu.']) }), []);
  const fotoMat = useMemo(() => new THREE.MeshBasicMaterial({ map: nenekTexture() }), []);

  const zone = (name === 's1' || name === 's2' || name === 's3' || name === 's4') ? 0 : 14;
  return (
    <group>
      <mesh material={floorMat} position={[zone, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 5.5]} /></mesh>
      <mesh material={zone === 0 ? wallMat : wallWarm} position={[zone, 1.9, 5.25]}>
        <boxGeometry args={[7, 3.8, 0.12]} /></mesh>
      {zone === 0 && (
        <mesh material={bedMat} position={[-1.3, 0.25, 8.4]}><boxGeometry args={[1.9, 0.5, 1.0]} /></mesh>
      )}
      {zone === 14 && (<>
        <mesh material={bedMat} position={[14.6, 0.25, 8.5]}><boxGeometry args={[1.9, 0.5, 1.0]} /></mesh>
        {st.fx.foto && (
          <mesh material={fotoMat} position={[14, 1.95, 5.42]}><planeGeometry args={[0.72, 0.9]} /></mesh>
        )}
      </>)}
      {st.fx.layar && (
        <mesh material={liveMat} position={LAYAR}><planeGeometry args={[0.55, 0.92]} /></mesh>
      )}
      {st.fx.notif && (
        <mesh material={notifMat} position={[-0.1, 1.85, 6.9]}><planeGeometry args={[0.85, 0.64]} /></mesh>
      )}
      {st.fx.tiket && (
        <mesh material={tiketMat} position={[0.1, 1.0, 7.0]}><planeGeometry args={[0.7, 0.52]} /></mesh>
      )}
      {st.fx.buku && (
        <mesh material={bukuMat} position={BUKU}><planeGeometry args={[0.85, 0.64]} /></mesh>
      )}
      {st.fx.kertas && (
        <mesh material={kertasMat} position={KERTAS}><planeGeometry args={[0.72, 0.54]} /></mesh>
      )}
      {st.fx.mawar && [0, 1, 2, 3, 4, 5].map((i) => {
        const ph = (lf * 0.012 + i * 0.37) % 1;
        return (<mesh key={i} material={roseMat}
          position={[zone - 1.1 + i * 0.44, 0.7 + ph * 1.9, 7.15]}>
          <circleGeometry args={[name === 's10' && i === 2 ? 0.17 : 0.075, 16]} /></mesh>);
      })}
      {st.fx.title && <TitleCard text={st.fx.title} pos={[zone, 2.2, 7.6]} w={1.7} />}
      {st.fx.cta && (<>
        <TitleCard text="TIM LANGSUNG CURIGA" pos={[14, 2.5, 7.85]} w={1.85} />
        <TitleCard text="ATAU TIM NONTON DULU?" pos={[14, 2.21, 7.85]} w={1.85} />
        <TitleCard text="TULIS DI KOMENTAR!" pos={[14, 1.94, 7.85]} w={1.25} />
      </>)}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
