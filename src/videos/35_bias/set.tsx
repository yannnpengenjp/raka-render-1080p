// "Bias yang Membalas" — set kamar Raka x0. Tekstur: poster Nova rambut
// biru mata bintang, chat Nova (semnagat), akun Nova.Official_ tanpa
// centang, galeri semnagat dilingkari merah, foto Raka+Dita.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import { LAYAR, POSTER, GALERI, type Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/35_bias_voice.mp3', bed: null };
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

function ctaTexture(text: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 160;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 1024, 160); g.textAlign = 'center'; g.textBaseline = 'middle';
  let size = 96;
  g.font = `900 ${size}px "Archivo Black", Impact, sans-serif`;
  while (g.measureText(text).width > 940 && size > 40) { size -= 4; g.font = `900 ${size}px "Archivo Black", Impact, sans-serif`; }
  g.strokeStyle = '#000'; g.lineJoin = 'round'; g.lineWidth = Math.max(14, size * 0.36);
  g.strokeText(text, 512, 84); g.fillStyle = '#ffd21f'; g.fillText(text, 512, 84);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const TitleCard: React.FC<{ text: string; pos: V3; w: number; cta?: boolean }> = ({ text, pos, w, cta }) => {
  const tex = useMemo(() => cta ? ctaTexture(text) : titleTexture(text), [text, cta]);
  return (<mesh position={pos}><planeGeometry args={[w, w * 160 / 1024]} />
    <meshBasicMaterial map={tex} transparent depthWrite={false} /></mesh>);
};
function star(g: CanvasRenderingContext2D, x: number, y: number, r: number, col = '#f6c90e') {
  g.fillStyle = col; g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    i ? g.lineTo(px, py) : g.moveTo(px, py); }
  g.closePath(); g.fill();
}
function posterTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 384; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1a2a4a'; g.fillRect(0, 0, 384, 512);
  for (let i = 0; i < 14; i++) star(g, 30 + (i * 83) % 330, 30 + (i * 61) % 380, 10, '#a8d8f0');
  g.fillStyle = '#7ab8e8'; g.beginPath(); g.ellipse(192, 230, 105, 150, 0, 0, 7); g.fill(); // rambut biru
  g.fillStyle = '#fbeadb'; g.beginPath(); g.arc(192, 215, 72, 0, 7); g.fill();
  star(g, 165, 212, 15); star(g, 219, 212, 15); // mata bintang
  g.strokeStyle = '#c8436a'; g.lineWidth = 6; g.beginPath(); g.arc(192, 242, 22, 0.2, Math.PI - 0.2); g.stroke();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 64px system-ui';
  g.fillText('NOVA', 192, 462);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function chatTexture(kind: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 384; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#141c2e'; g.fillRect(0, 0, 384, 640);
  g.textAlign = 'left';
  if (kind === 's4') {
    g.fillStyle = '#f8f4ea'; g.font = '900 34px system-ui';
    g.fillText('Nova.Official_', 30, 80);
    g.fillStyle = '#e04848'; g.font = '700 28px system-ui';
    g.fillText('(tidak ada centang)', 30, 130);
    g.fillStyle = '#f2b234'; g.font = '700 27px system-ui';
    g.fillText('Hati-hati akun Nova palsu', 30, 230);
    g.fillText('yang minta data!', 30, 272);
    g.fillStyle = '#a8c8e0';
    g.fillText('Semua balasan: "semnagat"', 30, 380);
    g.fillText('Selalu jam 21.00 pas', 30, 430);
  } else if (kind === 's5') {
    g.fillStyle = '#2a4a6a'; g.beginPath(); g.roundRect(90, 90, 270, 110, 16); g.fill();
    g.fillStyle = '#fff'; g.font = '700 28px system-ui';
    g.fillText('Kamu siapa?', 115, 140); g.fillText('Kamu bukan Nova.', 115, 180);
    g.fillStyle = '#7ab8e8';
    [0, 1, 2].forEach((i) => { g.beginPath(); g.arc(60 + i * 34, 280, 11, 0, 7); g.fill(); });
    g.fillStyle = '#3a3a58'; g.beginPath(); g.roundRect(24, 350, 320, 170, 16); g.fill();
    g.fillStyle = '#fff'; g.font = '700 27px system-ui';
    g.fillText('Maaf. Aku nggak minta', 44, 405);
    g.fillText('apa-apa kok. Aku cuma', 44, 445);
    g.fillText('pengin kamu nggak kesepian.', 44, 485);
  } else {
    g.fillStyle = '#7ab8e8'; g.beginPath(); g.arc(55, 60, 30, 0, 7); g.fill();
    star(g, 55, 60, 16, '#fff');
    g.fillStyle = '#fff'; g.font = '900 32px system-ui'; g.fillText('Nova', 100, 72);
    g.fillStyle = '#3a3a58'; g.beginPath(); g.roundRect(24, 130, 330, 190, 16); g.fill();
    g.fillStyle = '#fff'; g.font = '700 29px system-ui';
    if (kind === 's9') {
      g.fillText('Besok jam sembilan,', 44, 195);
      g.fillText('ngobrol sebagai', 44, 240);
      g.fillText('Kak Dita aja ya.', 44, 285);
    } else {
      g.fillText('Raka, minum obatnya ya.', 44, 195);
      g.fillText('Kamu kuat.', 44, 240);
      g.fillStyle = '#f6c90e'; g.font = '900 36px system-ui';
      g.fillText('Semnagat!', 44, 292);
    }
    g.fillStyle = '#a8c8e0'; g.font = '700 26px system-ui';
    g.fillText(kind === 's1' ? 'Nova membalas komentarmu' : '21.00', 30, 400);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function galeriTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 420;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 512, 420);
  g.fillStyle = '#2a2018'; g.textAlign = 'left'; g.font = '700 30px system-ui';
  for (let i = 0; i < 4; i++) {
    g.fillText(`Hari ${i + 1}: ... Semnagat!`, 36, 70 + i * 62);
    g.strokeStyle = '#e04848'; g.lineWidth = 5;
    g.beginPath(); g.ellipse(330, 60 + i * 62, 92, 30, 0, 0, 7); g.stroke();
  }
  g.fillStyle = '#c8432a'; g.font = '900 32px system-ui';
  g.fillText('Hari 1. Ini Kak Dita. Typo-nya sama.', 36, 368);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function fotoTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 384; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f2e8d8'; g.fillRect(0, 0, 384, 320);
  g.fillStyle = '#f6c90e'; g.fillRect(70, 190, 90, 110);
  g.fillStyle = '#7a4a9a'; g.fillRect(224, 180, 90, 120);
  g.fillStyle = '#f8e6d6';
  g.beginPath(); g.arc(115, 140, 48, 0, 7); g.fill();
  g.beginPath(); g.arc(269, 130, 48, 0, 7); g.fill();
  g.fillStyle = '#17120f'; g.beginPath(); g.arc(115, 118, 50, Math.PI, 0); g.fill();
  g.fillStyle = '#3a2a1e'; g.beginPath(); g.arc(269, 108, 52, Math.PI, 0); g.fill();
  star(g, 192, 60, 30);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const floorMat = useMemo(() => lookToon({ color: '#8a7a68' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#c8c8d0' }), []);
  const bedMat = useMemo(() => lookToon({ color: '#5a7aa8' }), []);
  const gipsMat = useMemo(() => lookToon({ color: '#ffffff' }), []);
  const starMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#f6c90e' }), []);
  const posterMat = useMemo(() => new THREE.MeshBasicMaterial({ map: posterTexture() }), []);
  const layarMat = useMemo(() => new THREE.MeshBasicMaterial({ map: chatTexture(name) }), [name]);
  const galeriMat = useMemo(() => new THREE.MeshBasicMaterial({ map: galeriTexture() }), []);
  const fotoMat = useMemo(() => new THREE.MeshBasicMaterial({ map: fotoTexture() }), []);

  return (
    <group>
      <mesh material={floorMat} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 5.5]} /></mesh>
      <mesh material={wallMat} position={[0, 1.9, 5.25]}><boxGeometry args={[7, 3.8, 0.12]} /></mesh>
      <mesh material={bedMat} position={[-1.3, 0.25, 8.4]}><boxGeometry args={[1.9, 0.5, 1.0]} /></mesh>
      {st.fx.poster && (
        <mesh material={posterMat} position={POSTER}><planeGeometry args={[0.78, 1.04]} /></mesh>
      )}
      {st.fx.foto && (
        <mesh material={fotoMat} position={[-0.35, 1.95, 5.42]}><planeGeometry args={[0.72, 0.6]} /></mesh>
      )}
      {st.fx.layar && (
        <mesh material={layarMat} position={LAYAR}><planeGeometry args={[0.55, 0.92]} /></mesh>
      )}
      {st.fx.galeri && (
        <mesh material={galeriMat} position={GALERI}><planeGeometry args={[0.95, 0.78]} /></mesh>
      )}
      {st.fx.gips && (
        <mesh material={gipsMat} position={[-1.28, 0.82, 7.55]} rotation={[0, 0, 0.35]}>
          <boxGeometry args={[0.34, 0.16, 0.16]} /></mesh>
      )}
      {st.fx.bintang && [0, 1, 2, 3].map((i) => {
        const ph = (lf * 0.014 + i * 0.29) % 1;
        return (<mesh key={i} material={starMat}
          position={[0.35 + i * 0.3, 1.1 + ph * 1.5, 7.1]} rotation={[0, 0, ph * 2]}>
          <circleGeometry args={[0.07, 5]} /></mesh>);
      })}
      {st.fx.title && <TitleCard text={st.fx.title} pos={[0, 2.35, 7.6]} w={1.7} />}
      {st.fx.cta && (<>
        <TitleCard text="KAMU TIM KETAHUAN," pos={[-0.55, 2.58, 7.5]} w={1.55} cta />
        <TitleCard text="ATAU TIM PURA-PURA" pos={[-0.55, 2.34, 7.5]} w={1.55} cta />
        <TitleCard text="NGGAK TAHU?" pos={[-0.55, 2.1, 7.5]} w={1.55} cta />
        <TitleCard text="TULIS DI KOMENTAR!" pos={[-0.55, 1.84, 7.5]} w={1.15} cta />
      </>)}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
