// "Kurang Tiga Ratus Meter" — set: kamar x0, gerbang SMA x-14, rumah
// petak x+14. Tekstur: pengumuman zonasi + peta garis merah, thread viral,
// nasi uduk karet merah, kartu petunjuk (sol tambal + jam mati angka 7).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import { LAYAR, NASI, PINTU, type Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/34_zonasi_voice.mp3', bed: null };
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
function screenTexture(kind: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 448; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101820'; g.fillRect(0, 0, 448, 640);
  g.textAlign = 'center';
  if (kind === 's1') {
    g.fillStyle = '#f8f4ea'; g.font = '900 40px system-ui';
    g.fillText('PENGUMUMAN ZONASI', 224, 80);
    g.fillStyle = '#e04848'; g.font = '900 54px system-ui';
    g.fillText('RAKA:', 224, 190); g.fillText('TIDAK DITERIMA', 224, 260);
    g.fillStyle = '#f8f4ea'; g.font = '700 36px system-ui';
    g.fillText('Jarak: 1,3 km', 224, 350); g.fillText('Batas: 1 km', 224, 410);
    // peta: garis merah jarak
    g.strokeStyle = '#e04848'; g.lineWidth = 8; g.setLineDash([16, 10]);
    g.beginPath(); g.moveTo(60, 560); g.lineTo(388, 490); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#f6c90e'; g.beginPath(); g.arc(60, 560, 14, 0, 7); g.fill();
    g.fillStyle = '#7ab648'; g.fillRect(364, 448, 48, 48);
  } else {
    g.fillStyle = '#f8f4ea'; g.font = '900 36px system-ui'; g.textAlign = 'left';
    g.fillText('Thread Raka', 30, 70);
    g.font = '700 30px system-ui';
    g.fillText('Bocoran: anak kaya', 30, 140);
    g.fillText('numpang KK demi zonasi.', 30, 185);
    g.fillText('Kalian tahu siapa.', 30, 230);
    g.fillStyle = '#e04848'; g.font = '900 44px system-ui';
    g.fillText('100.000 views', 30, 340);
    g.fillStyle = '#a8c8e0'; g.font = '700 30px system-ui';
    g.fillText('Usut!  Spill alamatnya!', 30, 430);
    g.fillText('Pahlawan zonasi!', 30, 490);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function nasiTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 384; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#3f7a3a'; // daun pisang
  g.beginPath(); g.moveTo(192, 30); g.lineTo(340, 200); g.lineTo(192, 354); g.lineTo(44, 200);
  g.closePath(); g.fill();
  g.strokeStyle = '#2c5a28'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(192, 30); g.lineTo(192, 354); g.stroke();
  g.strokeStyle = '#e04848'; g.lineWidth = 16; // karet merah
  g.beginPath(); g.ellipse(192, 200, 105, 42, 0, 0, 7); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function clueTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = '#2a2018'; g.textAlign = 'center'; g.font = '900 32px system-ui';
  g.fillText('Sol sepatu ditambal lem', 256, 70);
  g.fillStyle = '#fff'; g.strokeStyle = '#2a2018'; g.lineWidth = 5;
  g.beginPath(); g.ellipse(256, 150, 150, 48, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#c8a86a'; g.fillRect(200, 132, 90, 36);
  g.fillStyle = '#2a2018'; g.fillText('Jam tangan mati di angka 7', 256, 262);
  g.strokeStyle = '#2a2018'; g.lineWidth = 7;
  g.beginPath(); g.arc(256, 322, 40, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(256, 322); g.lineTo(236, 348); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name } = shotAt(f);
  const floorMat = useMemo(() => lookToon({ color: '#a89880' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#5a5a68' }), []);
  const wallDay = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const wallPetak = useMemo(() => lookToon({ color: '#b8a888' }), []);
  const doorMat = useMemo(() => lookToon({ color: '#7a5a3a' }), []);
  const deskMat = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const layarMat = useMemo(() => new THREE.MeshBasicMaterial({ map: screenTexture(name === 's3' ? 's3' : 's1') }), [name]);
  const nasiMat = useMemo(() => new THREE.MeshBasicMaterial({ map: nasiTexture(), transparent: true }), []);
  const clueMat = useMemo(() => new THREE.MeshBasicMaterial({ map: clueTexture() }), []);

  const zone = (name === 's4' || name === 's10') ? -14
    : (name === 's1' || name === 's2' || name === 's3') ? 0 : 14;
  const nasiPos: V3 = name === 's8' ? [14, 1.3, 6.9] : NASI;

  return (
    <group>
      <mesh material={floorMat} position={[zone, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 5.5]} /></mesh>
      <mesh material={zone === 0 ? wallMat : zone === -14 ? wallDay : wallPetak}
        position={[zone, 1.9, 5.25]}><boxGeometry args={[7, 3.8, 0.12]} /></mesh>
      {zone === -14 && (<>
        <mesh material={deskMat} position={[-14.6, 0.35, 6.85]}><boxGeometry args={[1.8, 0.7, 0.6]} /></mesh>
        <mesh material={doorMat} position={[-12.6, 1.4, 5.45]}><boxGeometry args={[0.18, 2.8, 0.18]} /></mesh>
        <mesh material={doorMat} position={[-15.4, 1.4, 5.45]}><boxGeometry args={[0.18, 2.8, 0.18]} /></mesh>
      </>)}
      {st.fx.pintu && (<>
        <mesh material={doorMat} position={PINTU}><boxGeometry args={[0.95, 2.3, 0.1]} /></mesh>
        <mesh material={deskMat} position={[13.1, 0.3, 6.8]}><boxGeometry args={[1.2, 0.6, 0.5]} /></mesh>
      </>)}
      {st.fx.layar && (
        <mesh material={layarMat} position={LAYAR}><planeGeometry args={[0.62, 0.89]} /></mesh>
      )}
      {st.fx.nasi && (
        <mesh material={nasiMat} position={nasiPos}><planeGeometry args={[0.62, 0.62]} /></mesh>
      )}
      {st.fx.petunjuk && (
        <mesh material={clueMat} position={[-14, 2.0, 6.7]}><planeGeometry args={[0.95, 0.71]} /></mesh>
      )}
      {st.fx.title && <TitleCard text={st.fx.title} pos={[zone, 2.25, 7.6]} w={1.7} />}
      {st.fx.cta && (<>
        <TitleCard text="KAMU TIM CEK FAKTA DULU," pos={[-14, 2.5, 7.4]} w={1.75} cta />
        <TitleCard text="ATAU TIM LANGSUNG SHARE?" pos={[-14, 2.22, 7.4]} w={1.75} cta />
        <TitleCard text="TULIS DI KOMENTAR!" pos={[-14, 1.92, 7.4]} w={1.3} cta />
      </>)}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
