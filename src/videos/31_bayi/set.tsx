// "AKUN BAYI SERIBU PENGIKUT" — set (zona x -14/0/+14, primitif kit + kartu kanvas).
// Kartu layar di dinding belakang (z 5.34 > 5.31) memuat teks layar naskah;
// prop motif: cekrek. Tidak ada aset luar, tidak ada fasad +z.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { Stage } from './stage';
export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/31_bayi_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
const SCENES: Record<string, {zone: number; wall: string; floor: string; prop: string; card: string[]}> = {"s1": {"zone": -14, "wall": "#e8eef4", "floor": "#9ab0c0", "prop": "screen", "card": ["IBUKU JUAL MASA KECILKU?", "foto bayi + bebek kuning", "satu kelas tertawa"]}, "s2": {"zone": 0, "wall": "#e8ddc2", "floor": "#b98a5a", "prop": "phone", "card": ["Catatan Bayi Raka", "1.024 pengikut", "ratusan foto publik"]}, "s3": {"zone": -14, "wall": "#f0dfba", "floor": "#b98a5a", "prop": "table", "card": ["DAPUR, IBU PULANG SHIFT", "ORANG TUA YANG JADIIN", "ANAK KONTEN?"]}, "s4": {"zone": 0, "wall": "#d8d0c0", "floor": "#a89880", "prop": "book", "card": ["Untuk Raka, kalau nanti", "kamu sudah besar...", "kata sandi: Salah, Salah"]}, "s5": {"zone": 0, "wall": "#c8c0b0", "floor": "#988870", "prop": "duck", "card": ["bebek karet kuning", "tangan pria berkemeja", "kotak hijau"]}, "s6": {"zone": 0, "wall": "#e0d8c8", "floor": "#a89880", "prop": "phone", "card": ["AKUN INI MILIK AYAH", "Dibuat oleh: Ayah Raka"]}, "s7": {"zone": 14, "wall": "#e8dcc0", "floor": "#b09870", "prop": "book", "card": ["SEPULUH TAHUN", "surat, telepon, ditolak", "tetap jaga malam"]}, "s8": {"zone": 0, "wall": "#f7e3ae", "floor": "#c99a5a", "prop": "duck", "card": ["DRAF AYAH", "Hidupmu, ceritamu.", "Ayah bangga."]}, "s9": {"zone": 0, "wall": "#f7e3ae", "floor": "#c99a5a", "prop": "phone", "card": ["AKUN PRIVAT", "yang ini buat aku aja"]}, "s10": {"zone": 0, "wall": "#f7e3ae", "floor": "#c99a5a", "prop": "duck", "card": ["cekrek terakhir, lembut", "Foto anak di medsos", "harus nunggu izin si anak?"]}};
function cardTexture(lines: string[], accent: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 560;
  const g = c.getContext('2d')!;
  g.fillStyle = '#141824'; g.beginPath(); g.roundRect(6, 6, 1012, 548, 36); g.fill();
  g.strokeStyle = accent; g.lineWidth = 10; g.stroke();
  g.fillStyle = accent; g.beginPath(); g.arc(70, 66, 26, 0, Math.PI * 2); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const n = lines.length;
  lines.forEach((line, i) => {
    let size = i === 0 ? 84 : 62;
    g.font = `900 ${size}px system-ui, sans-serif`;
    while (g.measureText(line).width > 930 && size > 30) { size -= 4; g.font = `900 ${size}px system-ui, sans-serif`; }
    g.fillStyle = i === 0 ? '#ffd21f' : '#f8f4ea';
    g.fillText(line, 512, 150 + i * (380 / Math.max(n, 1)) + (n === 1 ? 90 : 0));
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const CTA_LINES: string[] = ["FOTO ANAK DI MEDSOS", "HARUS NUNGGU IZIN?", "KOMENTAR YA!"];
const ACCENT = '#f6c90e';
export const SetBefore: React.FC<P> = ({ f }) => {
  const { name } = shotAt(f);
  const sc = SCENES[name] || SCENES.s1;
  const z = sc.zone;
  const floorMat = useMemo(() => lookToon({ color: sc.floor }), [sc.floor]);
  const wallMat = useMemo(() => lookToon({ color: sc.wall }), [sc.wall]);
  const darkMat = useMemo(() => lookToon({ color: '#2a2a30' }), []);
  const woodMat = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const greenMat = useMemo(() => lookToon({ color: '#3f7a4a' }), []);
  const yellowMat = useMemo(() => lookToon({ color: '#f6c90e' }), []);
  const redMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#e03a2a' }), []);
  const cardMat = useMemo(() => new THREE.MeshBasicMaterial({ map: cardTexture(sc.card, ACCENT) }), [name]);
  const ctaMat = useMemo(() => new THREE.MeshBasicMaterial({ map: cardTexture(CTA_LINES, ACCENT), transparent: true }), []);
  const prop = sc.prop;
  return (
    <group>
      <mesh material={floorMat} position={[z, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.5, 6]} />
      </mesh>
      <mesh material={wallMat} position={[z, 1.9, 5.25]}>
        <boxGeometry args={[7.5, 3.8, 0.12]} />
      </mesh>
      {/* kartu layar utama di dinding */}
      <mesh material={cardMat} position={[z + 0.35, 2.12, 5.34]}>
        <planeGeometry args={[2.3, 1.26]} />
      </mesh>
      {/* alas panggung tipis di bawah aktor */}
      <mesh material={woodMat} position={[z, 0.03, 7.5]}>
        <boxGeometry args={[3.8, 0.06, 1.6]} />
      </mesh>
      {prop === 'table' && (
        <group>
          <mesh material={woodMat} position={[z, 0.42, 6.7]}><boxGeometry args={[1.9, 0.08, 0.7]} /></mesh>
          <mesh material={darkMat} position={[z - 0.8, 0.2, 6.7]}><boxGeometry args={[0.08, 0.4, 0.6]} /></mesh>
          <mesh material={darkMat} position={[z + 0.8, 0.2, 6.7]}><boxGeometry args={[0.08, 0.4, 0.6]} /></mesh>
          <mesh material={yellowMat} position={[z, 0.55, 6.7]}><cylinderGeometry args={[0.22, 0.26, 0.16, 20]} /></mesh>
        </group>)}
      {prop === 'tripod' && (
        <group>
          <mesh material={darkMat} position={[z + 1.5, 0.75, 6.9]} rotation={[0, 0, 0.35]}><boxGeometry args={[0.05, 1.5, 0.05]} /></mesh>
          <mesh material={darkMat} position={[z + 1.85, 0.75, 6.9]} rotation={[0, 0, -0.35]}><boxGeometry args={[0.05, 1.5, 0.05]} /></mesh>
          <mesh material={darkMat} position={[z + 1.68, 1.55, 6.9]}><boxGeometry args={[0.34, 0.22, 0.12]} /></mesh>
          <mesh material={redMat} position={[z + 1.68, 1.72, 6.9]}><sphereGeometry args={[0.06, 12, 12]} /></mesh>
          <mesh material={yellowMat} position={[z + 1.68, 1.55, 7.0]}><torusGeometry args={[0.3, 0.035, 8, 28]} /></mesh>
        </group>)}
      {prop === 'phone' && (
        <group>
          <mesh material={darkMat} position={[z + 1.65, 0.95, 6.8]}><boxGeometry args={[0.42, 0.85, 0.05]} /></mesh>
          <mesh material={yellowMat} position={[z + 1.65, 1.28, 6.84]}><sphereGeometry args={[0.07, 12, 12]} /></mesh>
        </group>)}
      {prop === 'mirror' && (
        <group>
          <mesh material={woodMat} position={[z - 1.9, 1.0, 6.2]}><boxGeometry args={[0.9, 2.0, 0.1]} /></mesh>
          <mesh material={new THREE.MeshBasicMaterial({ color: '#cfe4f0' })} position={[z - 1.9, 1.05, 6.27]}><planeGeometry args={[0.72, 1.8]} /></mesh>
        </group>)}
      {prop === 'cake' && (
        <group>
          <mesh material={woodMat} position={[z, 0.42, 6.7]}><boxGeometry args={[1.6, 0.08, 0.7]} /></mesh>
          <mesh material={new THREE.MeshBasicMaterial({ color: '#f8f4ea' })} position={[z, 0.58, 6.7]}><cylinderGeometry args={[0.34, 0.38, 0.24, 24]} /></mesh>
          <mesh material={yellowMat} position={[z, 0.78, 6.7]}><sphereGeometry args={[0.09, 12, 12]} /></mesh>
          <mesh material={redMat} position={[z, 0.92, 6.7]}><sphereGeometry args={[0.045, 10, 10]} /></mesh>
        </group>)}
      {prop === 'board' && (
        <mesh material={greenMat} position={[z - 2.0, 1.7, 5.34]}><planeGeometry args={[1.2, 0.9]} /></mesh>)}
      {prop === 'plants' && (
        <group>
          {[-2.1, 2.1].map((dx) => (
            <group key={dx}>
              <mesh material={woodMat} position={[z + dx, 0.25, 6.6]}><cylinderGeometry args={[0.24, 0.3, 0.5, 14]} /></mesh>
              <mesh material={greenMat} position={[z + dx, 0.95, 6.6]}><sphereGeometry args={[0.45, 14, 12]} /></mesh>
            </group>))}
        </group>)}
      {prop === 'stairs' && (
        <group>
          {[0, 1, 2].map((i) => (
            <mesh key={i} material={woodMat} position={[z - 1.9 + i * 0.55, 0.12 + i * 0.16, 6.4]}>
              <boxGeometry args={[0.6, 0.24 + i * 0.32, 0.9]} />
            </mesh>))}
        </group>)}
      {prop === 'guitar' && (
        <group>
          <mesh material={woodMat} position={[z + 1.7, 0.62, 6.7]} rotation={[0, 0, -0.5]}><sphereGeometry args={[0.42, 18, 14]} /></mesh>
          <mesh material={darkMat} position={[z + 2.15, 1.25, 6.7]} rotation={[0, 0, -0.5]}><boxGeometry args={[0.09, 1.05, 0.06]} /></mesh>
          <mesh material={darkMat} position={[z + 1.7, 0.62, 7.05]}><circleGeometry args={[0.15, 20]} /></mesh>
        </group>)}
      {prop === 'stage' && (
        <group>
          <mesh material={darkMat} position={[z, 0.14, 6.6]}><boxGeometry args={[4.4, 0.28, 1.1]} /></mesh>
          {[-1.8, -0.9, 0, 0.9, 1.8].map((dx) => (
            <mesh key={dx} material={yellowMat} position={[z + dx, 2.95, 5.4]}><sphereGeometry args={[0.09, 10, 10]} /></mesh>))}
        </group>)}
      {prop === 'book' && (
        <group>
          <mesh material={woodMat} position={[z - 1.9, 0.9, 6.3]}><boxGeometry args={[0.8, 1.8, 0.35]} /></mesh>
          {[0.45, 0.9, 1.35].map((y) => (
            <mesh key={y} material={greenMat} position={[z - 1.9, y, 6.5]}><boxGeometry args={[0.62, 0.3, 0.06]} /></mesh>))}
        </group>)}
      {prop === 'duck' && (
        <group>
          <mesh material={yellowMat} position={[z + 1.6, 0.42, 6.8]}><sphereGeometry args={[0.34, 18, 14]} /></mesh>
          <mesh material={yellowMat} position={[z + 1.85, 0.78, 6.8]}><sphereGeometry args={[0.2, 16, 12]} /></mesh>
          <mesh material={redMat} position={[z + 2.05, 0.74, 6.95]}><sphereGeometry args={[0.07, 10, 10]} /></mesh>
        </group>)}
      {prop === 'screen' && (
        <group>
          {[-1.6, 1.6].map((dx) => (
            <mesh key={dx} material={darkMat} position={[z + dx, 0.3, 6.9]}><boxGeometry args={[0.7, 0.08, 0.45]} /></mesh>))}
        </group>)}
      {name === 's10' && (
        <mesh material={ctaMat} position={[z, 2.0, 7.4]}>
          <planeGeometry args={[2.4, 1.31]} />
        </mesh>)}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => null;
