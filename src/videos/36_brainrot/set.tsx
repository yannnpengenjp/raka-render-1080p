// "Kamus Brainrot Adik" — set: rumah x0, sekolah x-14. Tekstur: buku
// dinosaurus hijau (isi kamus / halaman pertama / halaman baru), kartu
// berita brainrot, huruf stiker warna-warni melompat.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import { BUKU, BERITA, type Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/36_brainrot_voice.mp3', bed: null };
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
    <meshBasicMaterial map={tex} transparent depthWrite={false} fog={false} /></mesh>);
};
function dino(g: CanvasRenderingContext2D, x: number, y: number, s: number) {
  g.fillStyle = '#3f9a4a';
  g.beginPath(); g.ellipse(x, y, 60 * s, 38 * s, 0, 0, 7); g.fill();
  g.beginPath(); g.arc(x + 62 * s, y - 34 * s, 24 * s, 0, 7); g.fill();
  g.beginPath(); g.moveTo(x - 55 * s, y); g.lineTo(x - 110 * s, y - 26 * s); g.lineTo(x - 52 * s, y + 22 * s); g.closePath(); g.fill();
  g.fillRect(x - 34 * s, y + 28 * s, 16 * s, 34 * s);
  g.fillRect(x + 24 * s, y + 28 * s, 16 * s, 34 * s);
  g.fillStyle = '#2c6a34';
  for (let i = 0; i < 4; i++) { g.beginPath();
    g.moveTo(x - 36 * s + i * 26 * s, y - 34 * s); g.lineTo(x - 24 * s + i * 26 * s, y - 58 * s);
    g.lineTo(x - 12 * s + i * 26 * s, y - 34 * s); g.closePath(); g.fill(); }
  g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 70 * s, y - 40 * s, 6 * s, 0, 7); g.fill();
}
function bukuTexture(kind: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 576; c.height = 432;
  const g = c.getContext('2d')!;
  if (kind === 'sampul') {
    g.fillStyle = '#3f9a4a'; g.fillRect(0, 0, 576, 432);
    dino(g, 288, 216, 1.5);
  } else {
    g.fillStyle = kind === 'pertama' ? '#f2e2b8' : '#fffdf4'; g.fillRect(0, 0, 576, 432);
    g.strokeStyle = '#3f9a4a'; g.lineWidth = 10; g.strokeRect(8, 8, 560, 416);
    g.fillStyle = '#2a2018'; g.textAlign = 'left';
    if (kind === 'isi') {
      g.font = '900 38px system-ui';
      g.fillText('Sigma  =  Kak, temenin aku', 36, 110);
      g.fillText('Skibidi  =  Aku takut', 36, 205);
      g.fillText('Rizz  =  Aku sayang Kakak', 36, 300);
      dino(g, 470, 360, 0.55);
    } else if (kind === 'pertama') {
      g.textAlign = 'center'; g.font = '900 40px system-ui';
      g.fillText('KAMUS RAHASIA', 288, 90);
      g.fillText('KAKAK DAN BINTANG', 288, 145);
      g.font = '700 32px system-ui';
      g.fillText('Dibuat oleh Raka, 12 tahun.', 288, 225);
      g.fillText('Kalau Bintang susah ngomong,', 288, 290);
      g.fillText('pakai kata lucu. Kakak pasti ngerti.', 288, 340);
    } else {
      g.textAlign = 'center'; g.font = '900 54px system-ui';
      g.fillText('Kakak = rumah', 288, 200);
      dino(g, 288, 320, 0.8);
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function beritaTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101820'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = '#e04848'; g.fillRect(0, 0, 512, 64);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 38px system-ui';
  g.fillText('BERITA VIRAL', 256, 46);
  g.font = '900 40px system-ui';
  g.fillText('Anak Gen Alpha dan', 256, 150);
  g.fillText('bahasa brainrot,', 256, 205);
  g.fillText('orang tua khawatir', 256, 260);
  g.fillStyle = '#f2b234'; g.font = '700 30px system-ui';
  g.fillText('Sigma? Skibidi? Rizz?', 256, 335);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const HURUF = ['S', 'K', 'R', 'Z', 'G', 'M'];
const WARNA = ['#e04848', '#f2a81a', '#3f9a4a', '#4a7ad8', '#e0487a', '#7a4a9a'];
function hurufTexture(ch: string, col: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = col; g.beginPath(); g.roundRect(6, 6, 116, 116, 24); g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.roundRect(6, 6, 116, 116, 24); g.stroke();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 76px system-ui'; g.fillText(ch, 64, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const floorMat = useMemo(() => lookToon({ color: '#c4a070' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const deskMat = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const bukuKind = name === 's10' ? 'baru' : st.fx.halaman ? 'pertama' : name === 's4' ? 'sampul' : 'isi';
  const bukuMat = useMemo(() => new THREE.MeshBasicMaterial({ map: bukuTexture(bukuKind) }), [bukuKind]);
  const beritaMat = useMemo(() => new THREE.MeshBasicMaterial({ map: beritaTexture() }), []);
  const hurufMats = useMemo(() => HURUF.map((ch, i) =>
    new THREE.MeshBasicMaterial({ map: hurufTexture(ch, WARNA[i]), transparent: true })), []);

  const zone = (name === 's5' || name === 's9') ? -14 : 0;
  return (
    <group>
      <mesh material={floorMat} position={[zone, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 5.5]} /></mesh>
      <mesh material={wallMat} position={[zone, 1.9, 5.25]}><boxGeometry args={[7, 3.8, 0.12]} /></mesh>
      {zone === 0 && (
        <mesh material={deskMat} position={[-0.9, 0.45, 8.3]}><boxGeometry args={[1.6, 0.08, 0.7]} /></mesh>
      )}
      {zone === -14 && (
        <mesh material={deskMat} position={[-14, 0.45, 8.5]}><boxGeometry args={[2.4, 0.08, 0.7]} /></mesh>
      )}
      {st.fx.buku && (
        <mesh material={bukuMat} position={BUKU}><planeGeometry args={[0.95, 0.71]} /></mesh>
      )}
      {st.fx.berita && (
        <mesh material={beritaMat} position={BERITA}><planeGeometry args={[0.85, 0.64]} /></mesh>
      )}
      {st.fx.huruf && hurufMats.map((m, i) => {
        const ph = (lf * 0.02 + i * 0.23) % 1;
        const bx = zone === -14 ? -13.4 : 0.7;
        return (<mesh key={i} material={m}
          position={[bx - 0.55 + i * 0.22, 1.25 + Math.abs(Math.sin(ph * Math.PI)) * 0.55, 7.15]}
          rotation={[0, 0, (ph - 0.5) * 0.7]}>
          <planeGeometry args={[0.17, 0.17]} /></mesh>);
      })}
      {st.fx.title && <TitleCard text={st.fx.title} pos={[zone, 2.3, 7.6]} w={1.7} />}
      {st.fx.cta && (<>
        <mesh position={[0, 2.17, 7.35]} renderOrder={9}><planeGeometry args={[2.05, 0.98]} />
          <meshBasicMaterial color="#17172e" transparent opacity={0.88} depthWrite={false} fog={false} /></mesh>
        <TitleCard text="TIM SIGMA" pos={[0, 2.45, 7.4]} w={1.85} />
        <TitleCard text="ATAU TIM RIZZ?" pos={[0, 2.16, 7.4]} w={1.85} />
        <TitleCard text="TULIS DI KOMENTAR!" pos={[0, 1.89, 7.4]} w={1.25} />
      </>)}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
