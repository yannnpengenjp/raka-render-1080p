// "Satu Pertanyaan" — set (jalan town kit + lampu merah + perpustakaan +
// kelas + jendela, dibangun dari primitif kit). TIDAK ada aset luar.
// Jalan (s1-s7, s10b): Town + lampu merah + mobil biru (dari st.cars) +
// plastik kerupuk + koran + kardus + pensil + daun gugur + hujan.
// Perpustakaan (s8, offset x -14): lantai kayu + dinding + rak buku warna-warni
// (tekstur kanvas) + lampu gantung hijau + kursi baca.
// Kelas (s9-s12, offset x +14): lantai + dinding belakang + papan tulis +
// meja + kursi + dinding kiri BERJENDELA (s10c: mobil biru + Bu Laras beruban
// kelihatan dari jendela). Judul layar (s1, s9) = plane kanvas di dunia;
// fade hitam (s12) = plane hitam di depan kamera.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { drawWood } from '../../engine/look/draw';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import { Town } from '../../engine/kits/downtown/town';
import { Car } from '../../engine/kits/downtown/street';
import { LIGHT_POLE, BAG_GROUND, type Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/04_kerupuk_voice_fast.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- tekstur kanvas ----
function newspaperTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#efe6d0'; g.fillRect(0, 0, 256, 320);
  g.fillStyle = '#241726'; g.textAlign = 'center';
  g.font = '900 30px "Archivo Black", sans-serif';
  g.fillText('KORAN PAGI', 128, 42);
  g.fillRect(16, 54, 224, 5);
  g.fillStyle = '#8a6b46'; g.fillRect(16, 66, 224, 60);
  g.fillStyle = '#241726';
  g.font = '900 20px "Archivo Black", sans-serif'; g.textAlign = 'left';
  g.fillText('HARGA NAIK', 16, 156); g.fillText('LAGI?', 16, 180);
  g.fillStyle = '#9a917c';
  for (let r = 0; r < 7; r++) { g.fillRect(16, 200 + r * 16, 100, 7); g.fillRect(132, 200 + r * 16, 108, 7); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function boardTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2f5a3a'; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 10; g.strokeRect(5, 5, 502, 246);
  g.fillStyle = '#f2e8d5'; g.textAlign = 'center';
  g.font = '900 44px "Archivo Black", sans-serif';
  g.fillText('HARI INI', 256, 92);
  g.fillText('BELAJAR APA?', 256, 152);
  g.font = '900 26px "Archivo Black", sans-serif';
  g.fillText('1 + 1 = 2', 256, 208);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function bookshelfTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#6a4a2a'; g.fillRect(0, 0, 512, 256);
  const cols = ['#c8432a', '#2f6f73', '#f2b234', '#7a4a6a', '#4a6a9a', '#6a9a5a', '#e8c88a'];
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let row = 0; row < 3; row++) {
    const y = 8 + row * 82;
    let x = 8;
    while (x < 500) {
      const w = 14 + rnd() * 18, h = 62;
      g.fillStyle = cols[Math.floor(rnd() * cols.length)];
      g.fillRect(x, y, w, h);
      g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, y, w, 4);
      x += w + 3;
    }
    g.fillStyle = '#4a3220'; g.fillRect(0, y + 66, 512, 8);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function cardboardTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#b08a5a'; g.fillRect(0, 0, 256, 320);
  g.strokeStyle = '#4a3220'; g.lineWidth = 3; g.lineCap = 'round';
  for (let r = 0; r < 9; r++) {
    g.beginPath();
    g.moveTo(24, 40 + r * 28);
    for (let x = 24; x <= 232; x += 16) g.lineTo(x, 40 + r * 28 + Math.sin(x * 0.15 + r) * 4);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function bookTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 176;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2f4f6a'; g.fillRect(0, 0, 128, 176);
  g.fillStyle = '#f2b234'; g.fillRect(0, 28, 128, 34);
  g.fillStyle = '#f2e8d5'; g.textAlign = 'center';
  g.font = '900 20px "Archivo Black", sans-serif';
  g.fillText('BUKU', 64, 52);
  g.fillStyle = '#f2e8d5';
  for (let r = 0; r < 5; r++) g.fillRect(18, 84 + r * 16, 92, 6);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function titleTexture(text: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 160;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 1024, 160);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.strokeStyle = '#000'; g.lineJoin = 'round';
  g.font = '900 84px "Archivo Black", Impact, sans-serif';
  if (g.measureText(text).width <= 950) {
    g.lineWidth = 14;
    g.strokeText(text, 512, 84);
    g.fillStyle = '#fff';
    g.fillText(text, 512, 84);
  } else {
    // Teks panjang (>950 px) TERPOTONG kalau 1 baris (kasus s1: "3 TAHUN.
    // 0 KERUPUK DIBAWA PULANG." ~1650 px di kanvas 1024 px — hanya bagian
    // tengah yang kelihatan). Bagi 2 baris di batas kata terdekat ke tengah.
    const words = text.split(' ');
    let a = '', b = '', acc = 0;
    const half = text.length / 2;
    for (const wd of words) {
      if (a === '' || acc + wd.length <= half) { a += (a ? ' ' : '') + wd; acc += wd.length + 1; }
      else { b += (b ? ' ' : '') + wd; }
    }
    g.font = '900 64px "Archivo Black", Impact, sans-serif';
    g.lineWidth = 12;
    g.strokeText(a, 512, 48);
    g.strokeText(b, 512, 116);
    g.fillStyle = '#fff';
    g.fillText(a, 512, 48);
    g.fillText(b, 512, 116);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function wordTexture(text: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 96;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 96);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 52px "Archivo Black", Impact, sans-serif';
  g.lineWidth = 10; g.strokeStyle = '#000'; g.lineJoin = 'round';
  g.strokeText(text, 128, 50);
  g.fillStyle = '#ffe28a';
  g.fillText(text, 128, 50);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---- plastik kerupuk ----
const CrackerBag: React.FC<{ pos: V3; rot?: [number, number, number]; scale?: number }> =
  ({ pos, rot = [0, 0, 0], scale = 1 }) => {
    const bag = useMemo(() => new THREE.MeshBasicMaterial({ color: '#f4f8ff', transparent: true, opacity: 0.55, depthWrite: false }), []);
    const cracker = useMemo(() => lookToon({ color: '#e8c88a' }), []);
    const cracker2 = useMemo(() => lookToon({ color: '#d8b078' }), []);
    const tie = useMemo(() => lookToon({ color: '#c8432a' }), []);
    return (
      <group position={pos} rotation={rot} scale={scale}>
        <mesh material={bag}>
          <boxGeometry args={[0.2, 0.26, 0.1]} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} material={i % 2 ? cracker2 : cracker} position={[-0.04 + i * 0.04, -0.05, 0]} rotation={[0.4, 0, 0.15 * (i - 1)]}>
            <cylinderGeometry args={[0.055, 0.055, 0.018, 16]} />
          </mesh>
        ))}
        <mesh material={tie} position={[0, 0.15, 0]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.04, 0.04, 0.09]} />
        </mesh>
      </group>
    );
  };

// ---- lampu merah ----
const TrafficLight: React.FC<{ red: boolean }> = ({ red }) => {
  const pole = useMemo(() => lookToon({ color: '#2c3a30' }), []);
  const head = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
  const lampRed = useMemo(() => new THREE.MeshBasicMaterial({ color: red ? '#ff2a1a' : '#5a1a14' }), [red]);
  const lampGreen = useMemo(() => new THREE.MeshBasicMaterial({ color: !red ? '#2aff5a' : '#14401e' }), [red]);
  const lampAmber = useMemo(() => new THREE.MeshBasicMaterial({ color: '#4a3a10' }), []);
  return (
    <group position={LIGHT_POLE}>
      <mesh material={pole} position={[0, 1.3, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 2.6, 10]} />
      </mesh>
      <mesh material={pole} position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.12, 0.16, 0.1, 10]} />
      </mesh>
      <mesh material={head} position={[0, 2.85, 0]} castShadow>
        <boxGeometry args={[0.34, 0.95, 0.22]} />
      </mesh>
      <mesh material={lampRed} position={[0, 3.14, 0.115]}>
        <circleGeometry args={[0.09, 16]} />
      </mesh>
      <mesh material={lampAmber} position={[0, 2.85, 0.115]}>
        <circleGeometry args={[0.09, 16]} />
      </mesh>
      <mesh material={lampGreen} position={[0, 2.56, 0.115]}>
        <circleGeometry args={[0.09, 16]} />
      </mesh>
    </group>
  );
};

// ---- koran di tangan ----
const Newspaper: React.FC<{ pos: V3 }> = ({ pos }) => {
  const tex = useMemo(() => newspaperTexture(), []);
  const edge = useMemo(() => lookToon({ color: '#d8cdb4' }), []);
  return (
    <group position={pos} rotation={[-0.35, 0, 0.06]}>
      <mesh material={edge}>
        <boxGeometry args={[0.52, 0.66, 0.015]} />
      </mesh>
      <mesh position={[0, 0, 0.009]}>
        <planeGeometry args={[0.5, 0.64]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

// ---- buku di tangan ----
const Book: React.FC<{ pos: V3; rot?: [number, number, number] }> = ({ pos, rot = [0, 0, 0] }) => {
  const tex = useMemo(() => bookTexture(), []);
  const edge = useMemo(() => lookToon({ color: '#2f4f6a' }), []);
  return (
    <group position={pos} rotation={rot}>
      <mesh material={edge}>
        <boxGeometry args={[0.17, 0.23, 0.035]} />
      </mesh>
      <mesh position={[0, 0, 0.019]}>
        <planeGeometry args={[0.15, 0.21]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

// ---- uang (selembar) ----
const Money: React.FC<{ pos: V3 }> = ({ pos }) => {
  const m = useMemo(() => lookToon({ color: '#4a9a5a' }), []);
  const m2 = useMemo(() => lookToon({ color: '#f2e8d5' }), []);
  return (
    <group position={pos} rotation={[0.3, 0, 0.2]}>
      <mesh material={m}>
        <boxGeometry args={[0.13, 0.07, 0.004]} />
      </mesh>
      <mesh material={m2} position={[0, 0, 0.003]}>
        <circleGeometry args={[0.018, 12]} />
      </mesh>
    </group>
  );
};

// ---- pensil pendek ----
const Pencil: React.FC<{ pos: V3 }> = ({ pos }) => {
  const y = useMemo(() => lookToon({ color: '#f2b234' }), []);
  const tip = useMemo(() => lookToon({ color: '#2a1d1a' }), []);
  return (
    <group position={pos} rotation={[0.9, 0, 0.4]}>
      <mesh material={y}>
        <cylinderGeometry args={[0.008, 0.008, 0.12, 8]} />
      </mesh>
      <mesh material={tip} position={[0, -0.07, 0]}>
        <coneGeometry args={[0.008, 0.025, 8]} />
      </mesh>
    </group>
  );
};

// ---- judul layar (plane kanvas, menghadap +z) ----
const TitleCard: React.FC<{ text: string; pos: V3; w: number }> = ({ text, pos, w }) => {
  const tex = useMemo(() => titleTexture(text), [text]);
  return (
    <mesh position={pos}>
      <planeGeometry args={[w, w * 160 / 1024]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
};

// ---- kata melayang dari koran (s4) ----
const FloatWords: React.FC<{ lf: number }> = ({ lf }) => {
  const words = [
    { t: 'IKLAN', x: -0.32, at: 60 },
    { t: 'BERITA', x: 0.02, at: 120 },
    { t: 'RESEP', x: 0.34, at: 150 },
  ];
  const texs = useMemo(() => words.map((w) => wordTexture(w.t)), []);
  return (<>
    {words.map((w, i) => lf >= w.at && (
      <mesh key={w.t} position={[0.4 + w.x, 1.05 + (lf - w.at) * 0.0012, 7.35]}>
        <planeGeometry args={[0.34, 0.34 * 96 / 256]} />
        <meshBasicMaterial map={texs[i]} transparent depthWrite={false} />
      </mesh>
    ))}
  </>);
};

// ---- daun gugur + hujan (s7), posisi fungsi lf ----
const Leaves: React.FC<{ lf: number }> = ({ lf }) => {
  const cols = ['#c8432a', '#f2b234', '#8a6b46'];
  const m = useMemo(() => cols.map((c) => lookToon({ color: c })), []);
  return (<>
    {Array.from({ length: 10 }, (_, i) => {
      const y = 2.6 - ((lf * 0.028 + i * 0.37) % 2.6);
      const x = -1.2 + i * 0.48 + Math.sin(lf * 0.06 + i * 1.7) * 0.3;
      const z = 6.4 + (i % 3) * 0.55;
      return (
        <mesh key={i} material={m[i % 3]} position={[x, y, z]} rotation={[0.4, lf * 0.02 + i, 0.5]}>
          <planeGeometry args={[0.09, 0.13]} />
        </mesh>
      );
    })}
  </>);
};

const Rain: React.FC<{ lf: number }> = ({ lf }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#bcd4e8', transparent: true, opacity: 0.55, depthWrite: false }), []);
  return (<>
    {Array.from({ length: 24 }, (_, i) => {
      const x = -2 + (i * 0.37) % 5;
      const z = 6 + (i * 0.53) % 2.8;
      const y = 3.1 - ((lf * 0.14 + i * 0.53) % 3.1);
      return (
        <mesh key={i} material={m} position={[x, y, z]} rotation={[0, 0, 0.16]}>
          <boxGeometry args={[0.012, 0.38, 0.012]} />
        </mesh>
      );
    })}
  </>);
};

// ---- kursi sederhana ----
const Chair: React.FC<{ pos: V3; ry?: number }> = ({ pos, ry = 0 }) => {
  const wood = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos} rotation={[0, ry, 0]}>
      <mesh material={wood} position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.45, 0.05, 0.45]} />
      </mesh>
      <mesh material={wood} position={[0, 0.75, -0.2]}>
        <boxGeometry args={[0.45, 0.6, 0.05]} />
      </mesh>
      {[[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={leg} position={[dx, 0.22, dz]}>
          <boxGeometry args={[0.05, 0.45, 0.05]} />
        </mesh>
      ))}
    </group>
  );
};

export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const isStreet = ['s1', 's2a', 's2b', 's2c', 's3', 's4', 's5a', 's5b', 's5c', 's6a', 's6b', 's6c', 's7', 's10b'].includes(name);
  const isLibrary = name === 's8';
  const isClass = ['s9', 's10', 's10c', 's11', 's12'].includes(name);
  const floorTex = useMemo(() => { const t = drawWood('#8a6b46', { planks: 5, seed: 3 }); t.repeat.set(3, 3); return t; }, []);
  const boardTex = useMemo(() => boardTexture(), []);
  const shelfTex = useMemo(() => bookshelfTexture(), []);
  const cardTex = useMemo(() => cardboardTexture(), []);
  const m = useMemo(() => ({
    floor: lookToon({ color: '#ffffff', map: floorTex }),
    wall: lookToon({ color: '#e8dcc0' }),
    libWall: lookToon({ color: '#d8c8a8' }),
    board: lookToon({ color: '#2f5a3a' }),
    boardFrame: lookToon({ color: '#8a6b46' }),
    deskTop: lookToon({ color: '#9a6a3a' }),
    deskLeg: lookToon({ color: '#5a3d24' }),
    shelf: lookToon({ color: '#6a4a2a' }),
    lampShade: lookToon({ color: '#2f6f53' }),
    lampGlow: new THREE.MeshBasicMaterial({ color: '#ffe28a', transparent: true, opacity: 0.85 }),
    card: lookToon({ color: '#b08a5a' }),
  }), [floorTex]);

  return (<>
    {isStreet && (<>
      <Town tod={tod} />
      <TrafficLight red={st.fx.light === 'red'} />
      {st.cars.map((c, i) => <Car key={i} c={c} />)}
      {st.fx.bag === 'ground' && <CrackerBag pos={BAG_GROUND} />}
      {st.fx.cardboard && (
        <mesh position={[0.4, 0.02, 6.45]} rotation={[-Math.PI / 2, 0, 0.1]}>
          <planeGeometry args={[0.55, 0.7]} />
          <meshBasicMaterial map={cardTex} />
        </mesh>
      )}
      {st.fx.floatWords && <FloatWords lf={lf} />}
      {st.fx.leaves && <Leaves lf={lf} />}
      {st.fx.rain && <Rain lf={lf} />}
      {st.fx.title && <TitleCard text={st.fx.title} pos={[0.0, 1.5, 6.85]} w={1.4} />}
    </>)}
    {isLibrary && (<>
      <mesh material={m.floor} rotation={[-Math.PI / 2, 0, 0]} position={[-14, 0, 7.5]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
      </mesh>
      <mesh material={m.libWall} position={[-14, 1.6, 5]} receiveShadow>
        <boxGeometry args={[7, 3.2, 0.1]} />
      </mesh>
      {/* rak buku warna-warni di dinding */}
      {[-16.2, -14, -11.8].map((x) => (
        <group key={x} position={[x, 0, 5.08]}>
          <mesh material={m.shelf} position={[0, 1.2, 0]}>
            <boxGeometry args={[2.0, 2.4, 0.12]} />
          </mesh>
          <mesh position={[0, 1.2, 0.07]}>
            <planeGeometry args={[1.9, 2.3]} />
            <meshBasicMaterial map={shelfTex} />
          </mesh>
        </group>
      ))}
      {/* lampu gantung hijau */}
      <mesh material={m.lampShade} position={[-14, 2.45, 7]}>
        <coneGeometry args={[0.32, 0.25, 16, 1, true]} />
      </mesh>
      <mesh material={m.lampShade} position={[-14, 2.9, 7]}>
        <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
      </mesh>
      <mesh material={m.lampGlow} position={[-14, 2.28, 7]}>
        <sphereGeometry args={[0.09, 12, 8]} />
      </mesh>
      <Chair pos={[-13, 0, 8]} ry={Math.PI} />
    </>)}
    {isClass && (<>
      <mesh material={m.floor} rotation={[-Math.PI / 2, 0, 0]} position={[14, 0, 7.5]} receiveShadow>
        <planeGeometry args={[8, 7]} />
      </mesh>
      <mesh material={m.wall} position={[14, 1.6, 5]} receiveShadow>
        <boxGeometry args={[7, 3.2, 0.1]} />
      </mesh>
      {/* dinding kiri (x 10.5) BERJENDELA: bukaan z 8.8..10, y 1.0..2.2 */}
      <mesh material={m.wall} position={[10.5, 1.6, 6.9]} receiveShadow>
        <boxGeometry args={[0.1, 3.2, 3.8]} />
      </mesh>
      <mesh material={m.wall} position={[10.5, 1.6, 10.25]} receiveShadow>
        <boxGeometry args={[0.1, 3.2, 0.5]} />
      </mesh>
      <mesh material={m.wall} position={[10.5, 0.5, 9.4]} receiveShadow>
        <boxGeometry args={[0.1, 1.0, 1.2]} />
      </mesh>
      <mesh material={m.wall} position={[10.5, 2.7, 9.4]} receiveShadow>
        <boxGeometry args={[0.1, 1.0, 1.2]} />
      </mesh>
      <mesh material={m.boardFrame} position={[14, 1.5, 5.06]}>
        <boxGeometry args={[2.6, 1.4, 0.05]} />
      </mesh>
      <mesh position={[14, 1.5, 5.09]}>
        <planeGeometry args={[2.4, 1.2]} />
        <meshBasicMaterial map={boardTex} />
      </mesh>
      {[11.8, 16.8].map((x) => (
        <group key={x} position={[x, 0, 8.3]}>
          <mesh material={m.deskTop} position={[0, 0.72, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.1, 0.06, 0.6]} />
          </mesh>
          {[[-0.5, -0.25], [0.5, -0.25], [-0.5, 0.25], [0.5, 0.25]].map(([dx, dz]) => (
            <mesh key={dx + '_' + dz} material={m.deskLeg} position={[dx, 0.36, dz]}>
              <boxGeometry args={[0.06, 0.72, 0.06]} />
            </mesh>
          ))}
        </group>
      ))}
      <Chair pos={[11.8, 0, 9.2]} ry={Math.PI} />
      <Chair pos={[16.8, 0, 9.2]} ry={Math.PI} />
      {['s11', 's12'].includes(name) && <Chair pos={[14.3, 0, 6.6]} ry={Math.PI / 2} />}
      {st.fx.title && <TitleCard text={st.fx.title} pos={[14.2, 1.9, 7.0]} w={1.0} />}
      {st.fx.fade && (
        <mesh position={[14.5, 1.2, 8.6]}>
          <planeGeometry args={[3.2, 2.6]} />
          <meshBasicMaterial color="#000" transparent opacity={Math.min(1, lf / 45)} depthWrite={false} />
        </mesh>
      )}
    </>)}
  </>);
};

export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const kid = find('kidraka');
  const laras = find('bularas');
  const out: React.ReactNode[] = [];

  // Tas kerupuk: di tangan anak (tengah tangan saat 'present' — DIGESER
  // TURUN 0.13 m: tali merah tas (tie) di posisi lama menutupi mulut anak
  // di MCU s1; di tangan kanan saat idle/talk), di tangan Bu Laras (s6c),
  // di tangan pengamen (s6c).
  if (st.fx.bag === 'hand' && kid) {
    if (name === 's1') {
      const mx = (kid.pts.handL.x + kid.pts.handR.x) / 2, my = (kid.pts.handL.y + kid.pts.handR.y) / 2, mz = (kid.pts.handL.z + kid.pts.handR.z) / 2;
      out.push(<CrackerBag key="bag" pos={[mx, my - 0.08, mz + 0.05]} scale={1.15} />);
    } else {
      out.push(<CrackerBag key="bag" pos={[kid.pts.handR.x, kid.pts.handR.y - 0.1, kid.pts.handR.z]} />);
    }
  }
  if (st.fx.bag === 'laras' && laras) {
    out.push(<CrackerBag key="bagL" pos={[laras.pts.handR.x, laras.pts.handR.y - 0.08, laras.pts.handR.z]} />);
  }
  if (name === 's6c') {
    for (const who of ['kid', 'paperboy']) {
      const b = find(who);
      if (b) out.push(<CrackerBag key={'bag-' + who} pos={[b.pts.handR.x, b.pts.handR.y - 0.1, b.pts.handR.z]} scale={0.9} />);
    }
  }
  // Koran di tangan anak (s4, s5a): tengah tangan, agak ke bawah supaya wajah kelihatan.
  if (st.fx.paper && kid) {
    const mx = (kid.pts.handL.x + kid.pts.handR.x) / 2, my = (kid.pts.handL.y + kid.pts.handR.y) / 2, mz = (kid.pts.handL.z + kid.pts.handR.z) / 2;
    out.push(<Newspaper key="paper" pos={[mx, my - 0.14, mz + 0.1]} />);
  }
  // Pensil di tangan anak (s5c).
  if (st.fx.cardboard && kid) {
    out.push(<Pencil key="pencil" pos={[kid.pts.handR.x, kid.pts.handR.y - 0.05, kid.pts.handR.z]} />);
  }
  // Buku (s8): di tangan saat mengambil, di tengah tangan saat duduk membaca.
  if (st.fx.book !== 'hidden') {
    const reader = find('teenraka') ?? find('raka');
    if (reader) {
      if (st.fx.book === 'hand') {
        out.push(<Book key="book" pos={[reader.pts.handR.x, reader.pts.handR.y, reader.pts.handR.z]} rot={[0.2, 0, 0.2]} />);
      } else {
        const mx = (reader.pts.handL.x + reader.pts.handR.x) / 2, my = (reader.pts.handL.y + reader.pts.handR.y) / 2, mz = (reader.pts.handL.z + reader.pts.handR.z) / 2;
        out.push(<Book key="book" pos={[mx, my - 0.02, mz + 0.06]} rot={[-0.3, 0, 0]} />);
      }
    }
  }
  // Uang di tangan Bu Laras (s6c, saat menyerahkan).
  if (st.fx.money && laras) {
    out.push(<Money key="money" pos={[laras.pts.handL.x, laras.pts.handL.y, laras.pts.handL.z]} />);
  }
  return <>{out}</>;
};
