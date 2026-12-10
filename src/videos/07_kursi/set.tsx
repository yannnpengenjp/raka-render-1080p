// "Kursi Nomor 13" — set (kelas offset x -14 + rumah offset x +14 + kantin offset x 0
// + tepi sungai offset x -28, dibangun dari primitif kit). TIDAK ada aset luar.
// Kelas: dinding belakang + papan tulis, dinding kiri BERJENDELA (bukaan z 8.8..10),
// 2 meja murid, kursi 13 (angka "13" cat terkelupas + bekal hijau di atasnya).
// Rumah: dinding biru-kelabu + pintu + meja kecil + 2 kursi.
// Kantin: kompor + panci, rak tumpukan bekal hijau + foto Bagas (tertutup lap s.d. s7b),
// bangku panjang. Sungai: rumput pastel + semak (TANPA air — kecelakaan hanya disiratkan).
// Kotak bekal hijau = box 3D (tutup bisa terbuka, telur dadar bintang di dalamnya);
// lengan hijau s5b = silinder hijau + tangan + manset resleting kuning, animasi lf.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { drawWood } from '../../engine/look/draw';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import { CHAIR13, LUNCH_CHAIR, DESK1, DESK2, WIN, TABLE, STOVE, SHELF, PHOTO, BENCH, LUNCH_BENCH, PAPER, type Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/07_kursi_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- tekstur kanvas (pola kerupuk/payung/surat) ----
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

// Angka "13" di sandaran kursi — cat kuning terkelupas (goresan pudar).
function thirteenTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 256);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 170px "Archivo Black", Impact, sans-serif';
  g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('13', 128, 134);
  g.fillStyle = '#f2b234'; g.fillText('13', 128, 134);
  // goresan cat terkelupas
  g.strokeStyle = 'rgba(154,106,58,.9)'; g.lineWidth = 7;
  g.beginPath(); g.moveTo(60, 90); g.lineTo(150, 70); g.stroke();
  g.beginPath(); g.moveTo(90, 180); g.lineTo(200, 160); g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Telur dadar bentuk bintang (kuning, di dalam bekal terbuka).
function starTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = '#f2c230';
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? 110 : 46;
    const x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r;
    if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.closePath(); g.fill();
  g.strokeStyle = '#c8931a'; g.lineWidth = 6; g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Kertas Raka: "Terima kasih, Bagas. Kamu takut gelap nggak di sana?" (tulisan anak).
function noteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4e8'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = 'rgba(0,0,0,.15)'; g.lineWidth = 2; g.strokeRect(4, 4, 504, 632);
  g.fillStyle = '#2a4a8a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '34px "Comic Sans MS", "Segoe Script", cursive';
  ['Terima kasih,', 'Bagas. Kamu', 'takut gelap', "nggak di sana?", '', '– Raka'].forEach((ln, i) => g.fillText(ln, 256, 190 + i * 58));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Kliping koran menguning: "SISWA KELAS 5 SELAMATKAN BOCAH DARI ARUS SUNGAI"
// + foto kecil balita berpipi bulat, perban di pergelangan kiri.
function paperTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e8ddb8'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; g.strokeRect(4, 4, 504, 632);
  g.fillStyle = '#1a1a1a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 34px Georgia, serif';
  g.fillText('SISWA KELAS 5', 256, 60);
  g.fillText('SELAMATKAN BOCAH', 256, 104);
  g.fillText('DARI ARUS SUNGAI', 256, 148);
  // foto kecil balita (pipi bulat, poni, alis tebal) + perban di pergelangan kiri
  g.fillStyle = '#c8c4b8'; g.fillRect(156, 180, 200, 170);
  g.fillStyle = '#e8c8a0'; g.beginPath(); g.arc(256, 250, 42, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(256, 218, 42, Math.PI, 0); g.fill();
  g.fillStyle = '#1a1a1a'; g.fillRect(228, 246, 18, 5); g.fillRect(266, 246, 18, 5);
  g.fillStyle = '#f2b234'; g.fillRect(216, 300, 80, 50);
  g.fillStyle = '#f8f4e8'; g.fillRect(216, 318, 14, 10); // perban di pergelangan kiri
  // kolom teks (garis-garis)
  g.fillStyle = 'rgba(0,0,0,.55)';
  for (let col = 0; col < 3; col++) {
    for (let r = 0; r < 9; r++) {
      g.fillRect(40 + col * 150, 380 + r * 26, 130 - (r % 3) * 18, 5);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Foto Bagas berbingkai: anak berjaket hijau, resleting kuning, senyum ompong.
function photoTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, 256, 320);
  g.strokeStyle = '#5a3d24'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 310);
  // kepala + rambut + senyum ompong
  g.fillStyle = '#e8c8a0'; g.beginPath(); g.arc(128, 110, 52, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(128, 82, 52, Math.PI, 0); g.fill();
  g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(108, 108, 6, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(148, 108, 6, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#1a1a1a'; g.lineWidth = 4;
  g.beginPath(); g.arc(128, 128, 22, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.fillStyle = '#fff'; g.fillRect(122, 140, 12, 8); // gigi ompong satu
  // jaket hijau + resleting kuning
  g.fillStyle = '#2f6f53'; g.fillRect(58, 175, 140, 110);
  g.fillStyle = '#f2b234'; g.fillRect(122, 175, 12, 110);
  g.fillStyle = '#f2b234'; g.fillRect(112, 175, 32, 10);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Papan kecil di sandaran kursi: "Untuk Bagas. Untuk siapa saja yang lapar."
function plaqueTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 160;
  const g = c.getContext('2d')!;
  g.fillStyle = '#8a6b46'; g.fillRect(0, 0, 512, 160);
  g.strokeStyle = '#5a3d24'; g.lineWidth = 6; g.strokeRect(6, 6, 500, 148);
  g.fillStyle = '#f8f0dc'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = 'italic 34px Georgia, serif';
  g.fillText('Untuk Bagas.', 256, 52);
  g.fillText('Untuk siapa saja yang lapar.', 256, 108);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Papan tulis: kapur pudar "Selamat Pagi" + coretan.
function boardTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2f4a3a'; g.fillRect(0, 0, 512, 256);
  g.fillStyle = 'rgba(255,255,255,.75)'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = 'italic 44px "Segoe Script", cursive';
  g.fillText('Selamat Pagi', 256, 70);
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(80, 150); g.lineTo(200, 150); g.lineTo(200, 210); g.stroke();
  g.font = '30px Georgia, serif';
  g.fillText('2 + 2 = 4', 300, 185);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Celemek hijau Raka dewasa (s9): hijau + saku + tali leher.
function apronTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 320;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 320);
  g.fillStyle = '#2f6f53';
  g.beginPath();
  g.moveTo(88, 40); g.lineTo(168, 40); g.lineTo(188, 110); g.lineTo(216, 300);
  g.lineTo(40, 300); g.lineTo(68, 110); g.closePath(); g.fill();
  g.strokeStyle = '#2f6f53'; g.lineWidth = 10;
  g.beginPath(); g.moveTo(88, 40); g.quadraticCurveTo(128, -6, 168, 40); g.stroke();
  g.fillStyle = '#3d8a6a'; g.fillRect(98, 190, 60, 55);
  g.strokeStyle = '#245c44'; g.lineWidth = 3; g.strokeRect(98, 190, 60, 55);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---- tabung antara dua titik ----
const Tube: React.FC<{ a: V3; b: V3; r: number; mat: THREE.Material }> = ({ a, b, r, mat }) => {
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2] as V3;
  const dir = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const len = dir.length();
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return (
    <mesh material={mat} position={mid} quaternion={quat}>
      <cylinderGeometry args={[r, r, len, 8]} />
    </mesh>
  );
};

// ---- judul layar (plane kanvas; ry untuk kamera sisi, s1) ----
const TitleCard: React.FC<{ text: string; pos: V3; w: number; ry?: number }> = ({ text, pos, w, ry = 0 }) => {
  const tex = useMemo(() => titleTexture(text), [text]);
  return (
    <mesh position={pos} rotation={[0, ry, 0]}>
      <planeGeometry args={[w, w * 160 / 1024]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
};

// ---- hujan (pola kerupuk): garis-garis miring jatuh ----
const Rain: React.FC<{ lf: number; cx: number; cz: number }> = ({ lf, cx, cz }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#bcd4e8', transparent: true, opacity: 0.55, depthWrite: false }), []);
  return (<>
    {Array.from({ length: 24 }, (_, i) => {
      const x = cx - 2 + (i * 0.37) % 5;
      const z = cz - 1.4 + (i * 0.53) % 2.8;
      const y = 3.1 - ((lf * 0.14 + i * 0.53) % 3.1);
      return (
        <mesh key={i} material={m} position={[x, y, z]} rotation={[0, 0, 0.16]}>
          <boxGeometry args={[0.012, 0.38, 0.012]} />
        </mesh>
      );
    })}
  </>);
};

// ---- uap tipis di atas bekal (2 helai, opacity berdenyut lf) ----
const Steam: React.FC<{ pos: V3; lf: number }> = ({ pos, lf }) => {
  const o1 = 0.25 + 0.15 * Math.sin(lf * 0.2);
  const o2 = 0.25 + 0.15 * Math.sin(lf * 0.2 + 2);
  return (<>
    <mesh position={[pos[0] - 0.05, pos[1] + 0.16 + 0.01 * Math.sin(lf * 0.15), pos[2]]} rotation={[0, 0, 0.12]}>
      <planeGeometry args={[0.05, 0.22]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={o1} depthWrite={false} />
    </mesh>
    <mesh position={[pos[0] + 0.06, pos[1] + 0.17 + 0.01 * Math.sin(lf * 0.15 + 1), pos[2]]} rotation={[0, 0, -0.1]}>
      <planeGeometry args={[0.05, 0.2]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={o2} depthWrite={false} />
    </mesh>
  </>);
};

// ---- kotak bekal hijau (tutup bisa terbuka; telur dadar bintang di dalam) ----
const Lunchbox: React.FC<{ pos: V3; open?: boolean }> = ({ pos, open = false }) => {
  const green = useMemo(() => lookToon({ color: '#2f6f53' }), []);
  const lidGreen = useMemo(() => lookToon({ color: '#3d8a6a' }), []);
  const clasp = useMemo(() => lookToon({ color: '#f2b234' }), []);
  const rice = useMemo(() => lookToon({ color: '#f8f4ea' }), []);
  const starTex = useMemo(() => starTexture(), []);
  return (
    <group position={pos}>
      {/* badan kotak */}
      <mesh material={green} position={[0, 0, 0]}>
        <boxGeometry args={[0.3, 0.12, 0.22]} />
      </mesh>
      {/* nasi di dalam (hanya saat terbuka) */}
      {open && (<>
        <mesh material={rice} position={[0, 0.05, 0]}>
          <boxGeometry args={[0.26, 0.04, 0.18]} />
        </mesh>
        <mesh position={[0, 0.075, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.14, 0.14]} />
          <meshBasicMaterial map={starTex} transparent depthWrite={false} />
        </mesh>
      </>)}
      {/* tutup: tertutup di atas kotak; terbuka bersandar miring di belakang */}
      {open ? (
        <mesh material={lidGreen} position={[0, 0.09, -0.14]} rotation={[-1.15, 0, 0]}>
          <boxGeometry args={[0.3, 0.025, 0.22]} />
        </mesh>
      ) : (
        <mesh material={lidGreen} position={[0, 0.072, 0]}>
          <boxGeometry args={[0.3, 0.025, 0.22]} />
        </mesh>
      )}
      {/* gesper kuning di depan */}
      <mesh material={clasp} position={[0, 0.02, 0.115]}>
        <boxGeometry args={[0.06, 0.04, 0.015]} />
      </mesh>
    </group>
  );
};

// ---- kursi murid (pola kerupuk) + angka 13 di sandaran (kursi 13 saja) ----
const Chair: React.FC<{ pos: V3; ry?: number; num13?: boolean }> = ({ pos, ry = 0, num13 = false }) => {
  const wood = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const tex13 = useMemo(() => thirteenTexture(), []);
  return (
    <group position={pos} rotation={[0, ry, 0]}>
      <mesh material={wood} position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.45, 0.05, 0.45]} />
      </mesh>
      <mesh material={wood} position={[0, 0.68, -0.2]}>
        <boxGeometry args={[0.4, 0.45, 0.05]} />
      </mesh>
      {[[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={leg} position={[dx, 0.22, dz]}>
          <boxGeometry args={[0.05, 0.45, 0.05]} />
        </mesh>
      ))}
      {num13 && (
        <mesh position={[0, 0.72, -0.16]}>
          <planeGeometry args={[0.3, 0.3]} />
          <meshBasicMaterial map={tex13} transparent depthWrite={false} />
        </mesh>
      )}
    </group>
  );
};

// ---- meja murid ----
const Desk: React.FC<{ pos: V3 }> = ({ pos }) => {
  const top = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos}>
      <mesh material={top} position={[0, 0.72, 0]}>
        <boxGeometry args={[1.1, 0.06, 0.6]} />
      </mesh>
      {[[-0.5, -0.25], [0.5, -0.25], [-0.5, 0.25], [0.5, 0.25]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={leg} position={[dx, 0.36, dz]}>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
        </mesh>
      ))}
    </group>
  );
};

// ---- lengan hijau di jendela (s5b): dua segmen (bahu-siku-tangan) supaya terbaca
// sebagai LENGAN, bukan pipa lurus; manset kuning di pergelangan. ----
// ext 0..1: lengan menjulur dari jendela ke kursi 13, lalu menarik kembali.
// Bekal menumpang di ujung tangan sampai lf 35, lalu tinggal di kursi.
const GreenArm: React.FC<{ lf: number }> = ({ lf }) => {
  const sleeve = useMemo(() => lookToon({ color: '#2f6f53' }), []);
  const skin = useMemo(() => lookToon({ color: '#e8c8a0' }), []);
  const cuff = useMemo(() => lookToon({ color: '#f2b234' }), []);
  const ext = lf < 5 ? 0 : lf < 25 ? (lf - 5) / 20 : lf < 40 ? 1 : Math.max(0, 1 - (lf - 40) / 10);
  if (ext <= 0.01) return null;
  const win = new THREE.Vector3(WIN[0], WIN[1], WIN[2]);
  const chair = new THREE.Vector3(LUNCH_CHAIR[0], LUNCH_CHAIR[1] + 0.15, LUNCH_CHAIR[2]);
  const hand = win.clone().lerp(chair, ext);
  // siku: titik tengah + naik 0.25 m (lengan menekuk, bukan lurus seperti pipa)
  const elbow = win.clone().lerp(chair, 0.5).add(new THREE.Vector3(0, 0.25, 0.15));
  const wrist = hand.clone().lerp(elbow, 0.12);
  return (<>
    <Tube a={[win.x, win.y, win.z]} b={[elbow.x, elbow.y, elbow.z]} r={0.08} mat={sleeve} />
    <Tube a={[elbow.x, elbow.y, elbow.z]} b={[hand.x, hand.y, hand.z]} r={0.075} mat={sleeve} />
    {/* manset resleting kuning di pergelangan */}
    <Tube a={[wrist.x, wrist.y, wrist.z]} b={[hand.x, hand.y, hand.z]} r={0.085} mat={cuff} />
    <mesh material={skin} position={[hand.x, hand.y, hand.z]}>
      <sphereGeometry args={[0.05, 10, 8]} />
    </mesh>
    {/* bekal menumpang di tangan sampai lf 35 */}
    {lf < 35 && <Lunchbox pos={[hand.x, hand.y - 0.12, hand.z]} />}
  </>);
};

const titlePos = (name: string): V3 => {
  if (name === 's1') return [-17.55, 1.15, 8.3]; // di tengah frame CU (anchor -17.53), bukan geser kanan
  if (name === 's3b') return [-14.1, 1.45, 7.2]; // di tengah grup, lebih rendah (tidak terpotong atas)
  if (name === 's9a') return [-14.5, 2.0, 7.0];  // WS jauh — judul lebih besar + lebih tinggi
  return [-14, 1.6, 7.0];
};

export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const isClass = ['s1', 's3a', 's3b', 's5a', 's5b', 's5c', 's6a', 's9a', 's9b', 's10'].includes(name);
  const isHouse = ['s2a', 's2b'].includes(name);
  const isCanteen = ['s4a', 's7a', 's7b', 's8a', 's8b', 's8d'].includes(name);
  const isRiver = name === 's8c';
  const classFloorTex = useMemo(() => { const t = drawWood('#a8906a', { planks: 5, seed: 3 }); t.repeat.set(3, 3); return t; }, []);
  const houseFloorTex = useMemo(() => { const t = drawWood('#7a8290', { planks: 5, seed: 9 }); t.repeat.set(3, 3); return t; }, []);
  const boardTex = useMemo(() => boardTexture(), []);
  const noteTex = useMemo(() => noteTexture(), []);
  const paperTex = useMemo(() => paperTexture(), []);
  const photoTex = useMemo(() => photoTexture(), []);
  const plaqueTex = useMemo(() => plaqueTexture(), []);
  const m = useMemo(() => ({
    classFloor: lookToon({ color: '#ffffff', map: classFloorTex }),
    houseFloor: lookToon({ color: '#ffffff', map: houseFloorTex }),
    classWall: lookToon({ color: '#d8d4c8' }),
    houseWall: lookToon({ color: '#aab4c0' }),
    canteenWall: lookToon({ color: '#e8d8b8' }),
    door: lookToon({ color: '#6a4a2a' }),
    tableTop: lookToon({ color: '#9a6a3a' }),
    tableLeg: lookToon({ color: '#5a3d24' }),
    stove: lookToon({ color: '#4a4a4a' }),
    pot: lookToon({ color: '#3a3a3a' }),
    shelfWood: lookToon({ color: '#6a4a2a' }),
    benchWood: lookToon({ color: '#8a6b46' }),
    cloth: lookToon({ color: '#c8b898' }),
    grass: lookToon({ color: '#7a9a5a' }),
    bush: lookToon({ color: '#5a7a42' }),
    glass: new THREE.MeshBasicMaterial({ color: '#bcd4e8', transparent: true, opacity: 0.45 }),
  }), [classFloorTex, houseFloorTex]);

  // Posisi bekal hijau per adegan.
  // s5c: di atas meja murid 1 (Raka memeluknya). s7a/s7b: di bangku samping Lastri.
  // s9a: animasi dari tangan Raka dewasa ke kursi (lf 20-35). s5b: menumpang lengan.
  const lunchPos = (): V3 | null => {
    if (st.fx.lunch === 'hidden') return null;
    if (name === 's5c') return [-16.2, 0.81, 8.3];
    if (name === 's7a' || name === 's7b') return LUNCH_BENCH;
    if (name === 's9a' && st.fx.lunchPlace) {
      const u = Math.min(1, Math.max(0, (lf - 20) / 15));
      const hand: V3 = [-17.3, 0.95, 8.0];
      return [hand[0] + (LUNCH_CHAIR[0] - hand[0]) * u, hand[1] + (LUNCH_CHAIR[1] - hand[1]) * u, hand[2] + (LUNCH_CHAIR[2] - hand[2]) * u];
    }
    if (name === 's5b') return lf >= 35 ? LUNCH_CHAIR : null; // sebelum lf 35 bekal di tangan lengan
    return LUNCH_CHAIR;
  };
  const lp = lunchPos();

  return (<>
    {isClass && (<>
      <mesh material={m.classFloor} rotation={[-Math.PI / 2, 0, 0]} position={[-14, 0, 7.5]} receiveShadow>
        <planeGeometry args={[10, 7]} />
      </mesh>
      {/* dinding belakang + papan tulis */}
      <mesh material={m.classWall} position={[-14, 1.6, 5]} receiveShadow>
        <boxGeometry args={[10, 3.2, 0.1]} />
      </mesh>
      <mesh position={[-14, 1.5, 5.09]}>
        <planeGeometry args={[2.6, 1.4]} />
        <meshBasicMaterial map={boardTex} />
      </mesh>
      {/* dinding kiri (x -19): 4 segmen + jendela (bukaan z 8.8..10, y 1.0..2.2) */}
      <mesh material={m.classWall} position={[-19, 1.6, 6.9]}>
        <boxGeometry args={[0.1, 3.2, 3.8]} />
      </mesh>
      <mesh material={m.classWall} position={[-19, 1.6, 10.25]}>
        <boxGeometry args={[0.1, 3.2, 0.5]} />
      </mesh>
      <mesh material={m.classWall} position={[-19, 0.5, 9.4]}>
        <boxGeometry args={[0.1, 1.0, 1.2]} />
      </mesh>
      <mesh material={m.classWall} position={[-19, 2.7, 9.4]}>
        <boxGeometry args={[0.1, 1.0, 1.2]} />
      </mesh>
      {/* kaca jendela + kusen */}
      <mesh material={m.glass} position={[-19, 1.6, 9.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.2, 1.2]} />
      </mesh>
      <mesh material={m.tableLeg} position={[-19, 1.6, 9.4]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[0.04, 1.24, 0.04]} />
      </mesh>
      {/* 2 meja murid + kursi 12 + kursi 13 (angka "13") */}
      <Desk pos={DESK1} />
      <Desk pos={DESK2} />
      <Chair pos={[-16.2, 0, 9.2]} ry={Math.PI} />
      <Chair pos={[-11.2, 0, 9.2]} ry={Math.PI} />
      <Chair pos={CHAIR13} ry={0} num13 />
      {/* bekal hijau (posisi per adegan) + uap */}
      {lp && <Lunchbox pos={lp} open={st.fx.lunch === 'open'} />}
      {st.fx.steam && lp && <Steam pos={lp} lf={lf} />}
      {/* kertas di bawah bekal (s5a) — menjulur + miring ke atas supaya kelihatan
          dari kamera MS (sebelumnya datar di kursi, hampir tak terlihat) */}
      {st.fx.note === 'under' && (
        <mesh position={[-17.8, 0.5, 8.9]} rotation={[-1.0, 0, 0.1]}>
          <planeGeometry args={[0.25, 0.32]} />
          <meshBasicMaterial map={noteTex} />
        </mesh>
      )}
      {/* lengan hijau + hujan (s5b) */}
      {st.fx.arm && <GreenArm lf={lf} />}
      {st.fx.rain && <Rain lf={lf} cx={-17} cz={8.5} />}
      {/* tambalan cahaya jendela bergerak (s6a: hari berganti) */}
      {st.fx.lightShift && (
        <mesh position={[-18 + lf * 0.04, 0.02, 8.0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.2, 0.8]} />
          <meshBasicMaterial color="#ffe9a8" transparent opacity={0.22} depthWrite={false} />
        </mesh>
      )}
      {/* papan kecil di sandaran kursi 13 (s10: bersandar di kursi, masuk frame CU) */}
      {st.fx.plaque && (
        <mesh position={[-17.45, 0.62, 8.45]} rotation={[-0.25, 0, 0]}>
          <planeGeometry args={[0.5, 0.16]} />
          <meshBasicMaterial map={plaqueTex} />
        </mesh>
      )}
      {st.fx.title && <TitleCard text={st.fx.title} pos={titlePos(name)} w={name === 's9a' ? 2.0 : name === 's1' ? 1.0 : 0.8} />}
      {/* CTA s10: pertanyaan + ajakan (2 kartu) — di ATAS sandaran kursi (y 0.98-1.22)
          dan DI DEPAN sandaran (z 8.7), supaya tidak tertutup sandaran "13" (z 8.4)
          dan tidak terpotong frame (sebelumnya z 8.2 di belakang sandaran). */}
      {st.fx.cta && (<>
        <TitleCard text="SANGGUPKAH KAMU MEMAAFKAN?" pos={[-17.8, 1.15, 8.7]} w={0.85} />
        <TitleCard text="Tulis di komentar." pos={[-17.8, 0.98, 8.7]} w={0.55} />
      </>)}
    </>)}
    {isHouse && (<>
      <mesh material={m.houseFloor} rotation={[-Math.PI / 2, 0, 0]} position={[14, 0, 7.5]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
      </mesh>
      <mesh material={m.houseWall} position={[14, 1.6, 5]} receiveShadow>
        <boxGeometry args={[7, 3.2, 0.1]} />
      </mesh>
      <mesh material={m.door} position={[15.5, 1.05, 5.06]}>
        <boxGeometry args={[0.7, 2.1, 0.06]} />
      </mesh>
      <mesh material={m.tableTop} position={[TABLE[0], 0.72, TABLE[2]]}>
        <boxGeometry args={[1.1, 0.06, 0.6]} />
      </mesh>
      {[[-0.5, -0.25], [0.5, -0.25], [-0.5, 0.25], [0.5, 0.25]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={m.tableLeg} position={[TABLE[0] + dx, 0.36, TABLE[2] + dz]}>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
        </mesh>
      ))}
      <Chair pos={[13.3, 0, 8.2]} ry={0} />
      <Chair pos={[13.3, 0, 7.0]} ry={Math.PI} />
    </>)}
    {isCanteen && (<>
      <mesh material={m.houseFloor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 7.5]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
      </mesh>
      <mesh material={m.canteenWall} position={[0, 1.6, 5]} receiveShadow>
        <boxGeometry args={[7, 3.2, 0.1]} />
      </mesh>
      {/* kompor + panci + uap */}
      <mesh material={m.stove} position={[STOVE[0], 0.45, STOVE[2]]}>
        <boxGeometry args={[1.0, 0.9, 0.8]} />
      </mesh>
      <mesh material={m.pot} position={[STOVE[0], 1.0, STOVE[2]]}>
        <cylinderGeometry args={[0.25, 0.22, 0.2, 16]} />
      </mesh>
      <Steam pos={[STOVE[0], 1.1, STOVE[2]]} lf={lf} />
      {/* rak tumpukan kotak bekal hijau */}
      <mesh material={m.shelfWood} position={[SHELF[0], 0.6, 5.2]}>
        <boxGeometry args={[1.2, 0.05, 0.3]} />
      </mesh>
      <Lunchbox pos={[1.5, 0.68, 5.2]} />
      <Lunchbox pos={[1.9, 0.68, 5.2]} />
      <Lunchbox pos={[1.7, 0.82, 5.2]} />
      {/* foto Bagas berbingkai + kain lap (tersingkap di s7b) */}
      <mesh position={[PHOTO[0], PHOTO[1], PHOTO[2]]}>
        <planeGeometry args={[0.3, 0.4]} />
        <meshBasicMaterial map={photoTex} />
      </mesh>
      {(st.fx.photoCovered || (name === 's7b' && lf < 12)) && (
        <mesh
          material={m.cloth}
          position={[PHOTO[0], st.fx.photoCovered ? PHOTO[1] : PHOTO[1] - (lf / 12) * 0.5, PHOTO[2] + 0.02]}
          rotation={[0, 0, st.fx.photoCovered ? 0 : lf * 0.02]}
        >
          <planeGeometry args={[0.34, 0.44]} />
        </mesh>
      )}
      {/* bangku panjang */}
      <mesh material={m.benchWood} position={[BENCH[0], 0.42, BENCH[2]]}>
        <boxGeometry args={[0.8, 0.05, 0.6]} />
      </mesh>
      {[[-0.35, -0.25], [0.35, -0.25], [-0.35, 0.25], [0.35, 0.25]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={m.tableLeg} position={[BENCH[0] + dx, 0.21, BENCH[2] + dz]}>
          <boxGeometry args={[0.06, 0.42, 0.06]} />
        </mesh>
      ))}
      {/* bekal terisi di samping Lastri (s7) */}
      {lp && name !== 's5b' && <Lunchbox pos={lp} open={false} />}
      {/* kliping koran (s8a) — tergeletak datar di bangku, pola kartu surat s7b */}
      {st.fx.paper && (
        <mesh position={[PAPER[0], PAPER[1], PAPER[2]]} rotation={[-Math.PI / 2, 0, 0.1]}>
          <planeGeometry args={[0.6, 0.74]} />
          <meshBasicMaterial map={paperTex} />
        </mesh>
      )}
    </>)}
    {isRiver && (<>
      {/* tepi sungai: rumput pastel + semak. TANPA air (naskah: tanpa air bergolak). */}
      <mesh material={m.grass} rotation={[-Math.PI / 2, 0, 0]} position={[-28, 0, 7.5]} receiveShadow>
        <planeGeometry args={[10, 7]} />
      </mesh>
      {[[-29.5, 0.3, 6.5], [-26.5, 0.25, 9.0], [-28.8, 0.2, 9.5]].map(([x, y, z], i) => (
        <mesh key={i} material={m.bush} position={[x, y, z]}>
          <sphereGeometry args={[0.35, 10, 8]} />
        </mesh>
      ))}
    </>)}
  </>);
};

export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat) — dipakai di dalam kondisi di bawah.
  const bandMat = useMemo(() => lookToon({ color: '#f8f4ea' }), []);
  const apronTex = useMemo(() => apronTexture(), []);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];
  const camDir = (p: THREE.Vector3) => {
    const d = new THREE.Vector3(cam.x - p.x, 0, cam.z - p.z).normalize();
    return d;
  };

  // Bekas luka garis di pergelangan KIRI Raka (s1/s2/s8a): garis tipis gelap di handL.
  if (st.fx.scar) {
    const w = find('kidraka');
    if (w) {
      const h = w.pts.handL;
      out.push(
        <mesh key="scar" position={[h.x, h.y, h.z]}>
          <boxGeometry args={[0.05, 0.008, 0.008]} />
          <meshBasicMaterial color="#5a3d24" />
        </mesh>,
      );
    }
  }
  // Perban di lengan Bu Lastri (s7/s8): segmen putih di lengan bawah.
  if (st.fx.bandage) {
    const w = find('lastri');
    if (w) {
      const sh = w.pts.shoulders, hr = w.pts.handR;
      const a = new THREE.Vector3(sh.x + (hr.x - sh.x) * 0.45, sh.y + (hr.y - sh.y) * 0.45, sh.z + (hr.z - sh.z) * 0.45);
      const b = new THREE.Vector3(sh.x + (hr.x - sh.x) * 0.75, sh.y + (hr.y - sh.y) * 0.75, sh.z + (hr.z - sh.z) * 0.75);
      out.push(<Tube key="bandage" a={[a.x, a.y, a.z]} b={[b.x, b.y, b.z]} r={0.04} mat={bandMat} />);
    }
  }
  // Celemek hijau Raka dewasa (s9): plane di depan torso.
  if (st.fx.apron) {
    const w = find('raka');
    if (w) {
      const top = w.pts.top;
      const dir = camDir(new THREE.Vector3(top.x, top.y, top.z));
      out.push(
        <mesh key="apron" position={[top.x + dir.x * 0.09, top.y - 0.5, top.z + dir.z * 0.09]}>
          <planeGeometry args={[0.36, 0.45]} />
          <meshBasicMaterial map={apronTex} transparent depthWrite={false} />
        </mesh>,
      );
    }
  }
  // Senter mainan Dodi (s3a): badan senter + sorot ke dagunya sendiri.
  if (st.fx.flashlight) {
    const d = find('dodi');
    if (d) {
      const h = d.pts.handR;
      const target = d.pts.chin;
      const from = new THREE.Vector3(h.x, h.y, h.z);
      const dir = target.clone().sub(from);
      const len = dir.length();
      const mid = from.clone().add(target).multiplyScalar(0.5);
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize().negate());
      out.push(
        <mesh key="flashBody" position={[h.x, h.y, h.z]}>
          <cylinderGeometry args={[0.03, 0.035, 0.14, 8]} />
          <meshBasicMaterial color="#3a3a3a" />
        </mesh>,
        <mesh key="flashBeam" position={mid} quaternion={quat}>
          <coneGeometry args={[0.12, len, 12, 1, true]} />
          <meshBasicMaterial color="#ffe9a8" transparent opacity={0.12} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>,
        <mesh key="flashGlow" position={[target.x, target.y, target.z]}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshBasicMaterial color="#ffe28a" transparent opacity={0.6} />
        </mesh>,
      );
    }
  }
  return <>{out}</>;
};
