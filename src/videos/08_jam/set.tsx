// "Jam Tangan yang Mati" — set (sekolah offset x -14 + panti offset x 0 + gerbang
// offset x +14 + kantor offset x +28 + aula wisuda offset x -28, dibangun dari
// primitif kit). TIDAK ada aset luar.
// Sekolah: lantai putih + dinding putih + papan tulis "07.15", 2 meja SMA.
// Panti: lantai kayu hangat + dinding krem-cokelat + meja panjang + jendela ke
// gerbang + lonceng + jam dinding 07.15 + ranjang susun + meja belajar + lampu.
// Gerbang: pagar + 2 pilar + jalan + sedan merah (parkir s4a, lewat s5a).
// Kantor: meja + map lusuh + catatan + foto keranjang bayi.
// Wisuda: deret kursi tamu + tangga.
// Jam perak = muka bundar perak + kaca retak + jarum 07.15 (BERGERAK di s9b/s10).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { drawWood } from '../../engine/look/draw';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  WATCH_S1, WATCH_TWIN, NOTE_OFFICE, WATCH_PAIR, GATE, SEDAN_PARKED, ENVELOPE,
  EGG_S3, EGG_S9, NASI_S8, NASI_S9, BASKET_GATE, TEA_DESK, DESK1, DESK2,
  TABLE_PANTI, DESK_OFFICE, WINDOW_PANTI, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/08_jam_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- tekstur kanvas (pola kursi) ----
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

// Catatan keranjang (tulisan tangan gemetar, miring): "Maaf. Ibu tidak sanggup
// memberinya makan. Biar waktu kami berhenti di sini, sampai Ibu pantas kembali."
function noteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4e8'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = 'rgba(0,0,0,.15)'; g.lineWidth = 2; g.strokeRect(4, 4, 504, 632);
  g.fillStyle = '#2a2a2a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = 'italic 40px Georgia, serif';
  ['Maaf. Ibu tidak', 'sanggup memberinya', 'makan. Biar waktu', 'kami berhenti', 'di sini, sampai', 'Ibu pantas', 'kembali.'].forEach((ln, i) => g.fillText(ln, 256, 150 + i * 52));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Foto keranjang bayi di depan gerbang panti (sepia): pagar + keranjang + kain.
function photoTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#d8c8a0'; g.fillRect(0, 0, 256, 320);
  g.strokeStyle = '#5a3d24'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 310);
  // pagar (garis vertikal)
  g.strokeStyle = '#5a4a3a'; g.lineWidth = 6;
  for (let x = 40; x <= 216; x += 22) { g.beginPath(); g.moveTo(x, 60); g.lineTo(x, 180); g.stroke(); }
  g.beginPath(); g.moveTo(30, 110); g.lineTo(226, 110); g.stroke();
  // keranjang bayi + kain putih
  g.fillStyle = '#8a6b46'; g.beginPath(); g.ellipse(128, 220, 62, 34, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f8f4e8'; g.beginPath(); g.ellipse(128, 205, 52, 22, 0, Math.PI, 0); g.fill();
  g.fillStyle = '#f0d2b6'; g.beginPath(); g.arc(128, 196, 16, 0, Math.PI * 2); g.fill();
  // jam kecil di samping keranjang
  g.strokeStyle = '#3a3a3a'; g.lineWidth = 3;
  g.beginPath(); g.arc(196, 250, 18, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(196, 250); g.lineTo(196, 238); g.stroke();
  g.beginPath(); g.moveTo(196, 250); g.lineTo(206, 250); g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Muka jam perak: perak + 12 tick + kaca retak (2 garis patah). Jarum digambar
// sebagai mesh terpisah (bisa beranimasi).
function watchFaceTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 256);
  // muka perak
  g.fillStyle = '#c8ccd0'; g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#3a3a3a'; g.lineWidth = 8; g.stroke();
  g.fillStyle = '#e8eaec'; g.beginPath(); g.arc(128, 128, 104, 0, Math.PI * 2); g.fill();
  // tick 12 jam
  g.fillStyle = '#1a1a1a';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const x1 = 128 + Math.sin(a) * 88, y1 = 128 - Math.cos(a) * 88;
    const x2 = 128 + Math.sin(a) * 100, y2 = 128 - Math.cos(a) * 100;
    g.lineWidth = i % 3 === 0 ? 7 : 4;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  }
  // kaca retak: 2 garis patah dari tengah ke tepi
  g.strokeStyle = 'rgba(60,60,70,.85)'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(128, 128); g.lineTo(170, 80); g.lineTo(200, 95); g.stroke();
  g.beginPath(); g.moveTo(128, 128); g.lineTo(90, 170); g.lineTo(70, 150); g.stroke();
  g.beginPath(); g.moveTo(170, 80); g.lineTo(150, 60); g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Jam dinding panti: muka bundar + jarum 07.15 (dilukis statis di tekstur).
function wallClockTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4e8'; g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#3a2a22'; g.lineWidth = 10; g.stroke();
  g.fillStyle = '#1a1a1a';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.beginPath(); g.arc(128 + Math.sin(a) * 96, 128 - Math.cos(a) * 96, i % 3 === 0 ? 7 : 4, 0, Math.PI * 2); g.fill();
  }
  // jarum jam ke 7 (210°), jarum menit ke 3 (90°)
  g.strokeStyle = '#1a1a1a'; g.lineCap = 'round';
  g.lineWidth = 10;
  g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin((210 * Math.PI) / 180) * 55, 128 - Math.cos((210 * Math.PI) / 180) * 55); g.stroke();
  g.lineWidth = 7;
  g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin((90 * Math.PI) / 180) * 85, 128 - Math.cos((90 * Math.PI) / 180) * 85); g.stroke();
  g.fillStyle = '#b2391f'; g.beginPath(); g.arc(128, 128, 9, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Papan tulis kelas: kapur "07.15" besar.
function boardTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2f4a3a'; g.fillRect(0, 0, 512, 256);
  g.fillStyle = 'rgba(255,255,255,.85)'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 110px Georgia, serif';
  g.fillText('07.15', 256, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Toga hitam (wisuda): hitam + kerah putih + tali.
function togaTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 384;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 384);
  g.fillStyle = '#1c1c1e';
  g.beginPath();
  g.moveTo(78, 90); g.lineTo(178, 90); g.lineTo(196, 150); g.lineTo(224, 370);
  g.lineTo(32, 370); g.lineTo(60, 150); g.closePath(); g.fill();
  // kerah putih V (25% atas kanvas dibiarkan transparan agar plane toga
  // tidak pernah menutupi wajah — dulu gaun sampai tepi atas plane)
  g.fillStyle = '#f8f4ea';
  g.beginPath(); g.moveTo(108, 90); g.lineTo(148, 90); g.lineTo(128, 140); g.closePath(); g.fill();
  // lengan lebar
  g.fillStyle = '#1c1c1e';
  g.fillRect(28, 150, 44, 130);
  g.fillRect(184, 150, 44, 130);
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

// ---- judul layar (plane kanvas) ----
const TitleCard: React.FC<{ text: string; pos: V3; w: number; ry?: number }> = ({ text, pos, w, ry = 0 }) => {
  const tex = useMemo(() => titleTexture(text), [text]);
  return (
    <mesh position={pos} rotation={[0, ry, 0]}>
      <planeGeometry args={[w, w * 160 / 1024]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
};

// ---- jam tangan perak (muka + tali + 2 jarum; jarum 07.15, bisa bergerak) ----
// pos = pusat muka jam; ry = menghadap kamera; move = derajat tambahan jarum menit (lf).
const Watch: React.FC<{ pos: V3; ry: number; move?: number; gold?: boolean; size?: number }> = ({ pos, ry, move = 0, gold = false, size = 1 }) => {
  const faceTex = useMemo(() => watchFaceTexture(), []);
  // Jam emas: muka di-tint gold agar terbaca EMAS dari jauh (dulu muka tetap
  // perak — hanya rim/tali yang gold, tidak terbaca di MS s7b).
  const faceMat = useMemo(() => new THREE.MeshBasicMaterial({ map: faceTex, transparent: true, color: gold ? '#e8c860' : '#ffffff' }), [faceTex, gold]);
  const rimMat = useMemo(() => lookToon({ color: gold ? '#c8a03a' : '#8a8e94' }), [gold]);
  const strapMat = useMemo(() => lookToon({ color: gold ? '#8a6b2a' : '#3a2a22' }), [gold]);
  const handMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#1a1a1a' }), []);
  const r = 0.062 * size;
  // jarum jam 7 (210°), jarum menit 3 (90°) + move (jarum berdetak maju)
  const hourRot = -((210 + move * 0.08) * Math.PI) / 180;
  const minRot = -((90 + move) * Math.PI) / 180;
  return (
    <group position={pos} rotation={[0, ry, 0]} scale={[size, size, size]}>
      {/* tali jam (di belakang muka, searah pergelangan) — miring tipis saja,
          ujungnya TIDAK BOLEH menembus muka jam (dulu 0.5 rad → menembus) */}
      <mesh material={strapMat} position={[0, 0, -0.03]} rotation={[0.12, 0, 0]}>
        <boxGeometry args={[0.035, 0.11, 0.012]} />
      </mesh>
      {/* rim + muka */}
      <mesh position={[0, 0, 0]}>
        <circleGeometry args={[r + 0.008, 24]} />
        <meshBasicMaterial color={gold ? '#c8a03a' : '#6a6e74'} />
      </mesh>
      <mesh material={faceMat} position={[0, 0, 0.002]}>
        <circleGeometry args={[r, 24]} />
      </mesh>
      {/* jarum jam (pendek, ke arah 7) */}
      <group rotation={[0, 0, hourRot]}>
        <mesh material={handMat} position={[0, 0.016, 0.004]}>
          <boxGeometry args={[0.006, 0.034, 0.002]} />
        </mesh>
      </group>
      {/* jarum menit (panjang, ke arah 3) */}
      <group rotation={[0, 0, minRot]}>
        <mesh material={handMat} position={[0, 0.026, 0.005]}>
          <boxGeometry args={[0.004, 0.052, 0.002]} />
        </mesh>
      </group>
      <mesh material={handMat} position={[0, 0, 0.006]}>
        <circleGeometry args={[0.006, 10]} />
      </mesh>
    </group>
  );
};

// ---- sedan merah (box mobil; ry memutar) ----
const Sedan: React.FC<{ pos: V3; ry?: number }> = ({ pos, ry = 0 }) => {
  const body = useMemo(() => lookToon({ color: '#b2391f' }), []);
  const cabin = useMemo(() => lookToon({ color: '#8a2a16' }), []);
  const glass = useMemo(() => lookToon({ color: '#22303a' }), []);
  const wheel = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
  const light = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffe28a' }), []);
  return (
    <group position={pos} rotation={[0, ry, 0]}>
      <mesh material={body} position={[0, 0.32, 0]}>
        <boxGeometry args={[1.7, 0.42, 0.8]} />
      </mesh>
      <mesh material={cabin} position={[-0.1, 0.68, 0]}>
        <boxGeometry args={[0.9, 0.32, 0.7]} />
      </mesh>
      <mesh material={glass} position={[-0.1, 0.7, 0]}>
        <boxGeometry args={[0.86, 0.2, 0.72]} />
      </mesh>
      {[[-0.55, -0.41], [0.55, -0.41], [-0.55, 0.41], [0.55, 0.41]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={wheel} position={[dx, 0.16, dz]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.1, 12]} />
        </mesh>
      ))}
      <mesh material={light} position={[0.86, 0.32, 0.25]}>
        <boxGeometry args={[0.02, 0.08, 0.12]} />
      </mesh>
      <mesh material={light} position={[0.86, 0.32, -0.25]}>
        <boxGeometry args={[0.02, 0.08, 0.12]} />
      </mesh>
    </group>
  );
};

// ---- kursi murid (pola kursi) ----
const Chair: React.FC<{ pos: V3; ry?: number }> = ({ pos, ry = 0 }) => {
  const wood = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos} rotation={[0, ry, 0]}>
      <mesh material={wood} position={[0, 0.45, 0]}>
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
    </group>
  );
};

// ---- meja (murid / belajar / kantor) ----
const Desk: React.FC<{ pos: V3; w?: number; d?: number }> = ({ pos, w = 1.1, d = 0.6 }) => {
  const top = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos}>
      <mesh material={top} position={[0, 0.72, 0]}>
        <boxGeometry args={[w, 0.06, d]} />
      </mesh>
      {[[-w / 2 + 0.05, -d / 2 + 0.05], [w / 2 - 0.05, -d / 2 + 0.05], [-w / 2 + 0.05, d / 2 - 0.05], [w / 2 - 0.05, d / 2 - 0.05]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={leg} position={[dx, 0.36, dz]}>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
        </mesh>
      ))}
    </group>
  );
};

// ---- uap tipis (teh hangat s5c) ----
const Steam: React.FC<{ pos: V3; lf: number }> = ({ pos, lf }) => {
  const o1 = 0.25 + 0.15 * Math.sin(lf * 0.2);
  const o2 = 0.25 + 0.15 * Math.sin(lf * 0.2 + 2);
  return (<>
    <mesh position={[pos[0] - 0.02, pos[1] + 0.12 + 0.01 * Math.sin(lf * 0.15), pos[2]]} rotation={[0, 0, 0.12]}>
      <planeGeometry args={[0.03, 0.14]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={o1} depthWrite={false} />
    </mesh>
    <mesh position={[pos[0] + 0.02, pos[1] + 0.13 + 0.01 * Math.sin(lf * 0.15 + 1), pos[2]]} rotation={[0, 0, -0.1]}>
      <planeGeometry args={[0.03, 0.12]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={o2} depthWrite={false} />
    </mesh>
  </>);
};

const titlePos = (name: string): V3 => {
  if (name === 's1') return [-14.62, 0.95, 8.3]; // CU hook — judul di kiri (w 0.6 agar ujung kanan tidak tertutup rambut Raka)
  if (name === 's4a') return [14, 1.7, 7.8];     // halaman panti, di atas Widya
  if (name === 's7a') return [-26.7, 1.8, 7.0];    // MS wisuda — judul di tengah grup
  return [-14, 1.6, 7.0];
};

export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const isSchool = ['s1', 's2a', 's2b'].includes(name);
  const isPanti = ['s3', 's5b', 's5c'].includes(name);
  const isGate = ['s4a', 's5a', 's8c'].includes(name);
  const isOffice = ['s6a', 's6b'].includes(name);
  const isHall = ['s7a', 's7b', 's8a', 's8a2', 's8b', 's9a', 's9b', 's10'].includes(name);
  const schoolFloorTex = useMemo(() => { const t = drawWood('#dfe4e8', { planks: 5, seed: 5 }); t.repeat.set(3, 3); return t; }, []);
  const pantiFloorTex = useMemo(() => { const t = drawWood('#a8906a', { planks: 5, seed: 3 }); t.repeat.set(3, 3); return t; }, []);
  const boardTex = useMemo(() => boardTexture(), []);
  const noteTex = useMemo(() => noteTexture(), []);
  const photoTex = useMemo(() => photoTexture(), []);
  const clockTex = useMemo(() => wallClockTexture(), []);
  const m = useMemo(() => ({
    schoolFloor: lookToon({ color: '#ffffff', map: schoolFloorTex }),
    pantiFloor: lookToon({ color: '#ffffff', map: pantiFloorTex }),
    schoolWall: lookToon({ color: '#f2f4f6' }),
    pantiWall: lookToon({ color: '#d8c8a8' }),
    officeWall: lookToon({ color: '#8a7a68' }),
    hallWall: lookToon({ color: '#e8dcc0' }),
    gateFloor: lookToon({ color: '#b8b09a' }),
    road: lookToon({ color: '#6a6a72' }),
    tableTop: lookToon({ color: '#9a6a3a' }),
    tableLeg: lookToon({ color: '#5a3d24' }),
    benchWood: lookToon({ color: '#8a6b46' }),
    pillar: lookToon({ color: '#a89880' }),
    fence: lookToon({ color: '#7a6a58' }),
    bedFrame: lookToon({ color: '#6a4a2a' }),
    mattress: lookToon({ color: '#e8e0d0' }),
    pillow: lookToon({ color: '#f8f4ea' }),
    glass: new THREE.MeshBasicMaterial({ color: '#bcd4e8', transparent: true, opacity: 0.45 }),
    bellGold: lookToon({ color: '#c8a03a' }),
    teaGlass: new THREE.MeshBasicMaterial({ color: '#c8933a', transparent: true, opacity: 0.75 }),
    eggWhite: lookToon({ color: '#f8f4ea' }),
    nasiWhite: lookToon({ color: '#f8f4ea' }),
    nasiLid: lookToon({ color: '#3d8a6a' }),
    basketBrown: lookToon({ color: '#8a6b46' }),
    clothWhite: lookToon({ color: '#f8f4e8' }),
    lampShade: lookToon({ color: '#c8a03a' }),
    lampGlow: new THREE.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: 0.5 }),
    stepStone: lookToon({ color: '#b8a888' }),
    warmBackdrop: lookToon({ color: '#e8c878' }),
    sleeveCream: lookToon({ color: '#e8dcc0' }),
  }), [schoolFloorTex, pantiFloorTex]);

  // Sedan s5a bergerak x 18 -> 11 selama beat (44f), di jalan z 4.5.
  const sedanX = name === 's5a' ? 18 - (lf / 44) * 7 : SEDAN_PARKED[0];

  return (<>
    {isSchool && (<>
      <mesh material={m.schoolFloor} rotation={[-Math.PI / 2, 0, 0]} position={[-14, 0, 10]} receiveShadow>
        <planeGeometry args={[10, 12]} />
      </mesh>
      <mesh material={m.schoolWall} position={[-14, 1.6, 5]} receiveShadow>
        <boxGeometry args={[10, 3.2, 0.1]} />
      </mesh>
      <mesh position={[-14, 1.5, 5.09]}>
        <planeGeometry args={[2.6, 1.4]} />
        <meshBasicMaterial map={boardTex} />
      </mesh>
      <mesh material={m.schoolWall} position={[-19, 1.6, 7.5]}>
        <boxGeometry args={[0.1, 3.2, 5]} />
      </mesh>
      <Desk pos={DESK1} />
      <Desk pos={DESK2} />
      <Chair pos={[-16.2, 0, 9.0]} ry={Math.PI} />
      <Chair pos={[-13.2, 0, 9.0]} ry={Math.PI} />
      {st.fx.title && <TitleCard text={st.fx.title} pos={titlePos(name)} w={name === 's1' ? 0.6 : 0.8} />}
    </>)}
    {isPanti && (<>
      <mesh material={m.pantiFloor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 10]} receiveShadow>
        <planeGeometry args={[7, 11]} />
      </mesh>
      <mesh material={m.pantiWall} position={[0, 1.6, 5]} receiveShadow>
        <boxGeometry args={[7, 3.2, 0.1]} />
      </mesh>
      {/* jendela ke gerbang (Bu Ningsih menatap ke sini, s3) */}
      <mesh material={m.glass} position={[WINDOW_PANTI[0], WINDOW_PANTI[1], 5.06]} rotation={[0, 0, 0]}>
        <planeGeometry args={[1.0, 1.1]} />
      </mesh>
      <mesh material={m.tableLeg} position={[WINDOW_PANTI[0], WINDOW_PANTI[1], 5.06]}>
        <boxGeometry args={[0.04, 1.14, 0.04]} />
      </mesh>
      {/* lonceng panti + jam dinding 07.15 (s3/s5a) */}
      {st.fx.bell && (<>
        <mesh material={m.bellGold} position={[-1.5, 2.3, 5.1]}>
          <coneGeometry args={[0.09, 0.12, 12]} />
        </mesh>
        <mesh material={m.bellGold} position={[-1.5, 2.22, 5.1]}>
          <sphereGeometry args={[0.025, 8, 6]} />
        </mesh>
      </>)}
      <mesh position={[-0.8, 1.9, 5.07]}>
        <circleGeometry args={[0.18, 24]} />
        <meshBasicMaterial map={clockTex} transparent />
      </mesh>
      {/* meja panjang + bangku (s3) */}
      <mesh material={m.tableTop} position={[TABLE_PANTI[0], 0.72, TABLE_PANTI[2]]}>
        <boxGeometry args={[2.4, 0.06, 0.7]} />
      </mesh>
      {[[-1.1, -0.3], [1.1, -0.3], [-1.1, 0.3], [1.1, 0.3]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={m.tableLeg} position={[TABLE_PANTI[0] + dx, 0.36, TABLE_PANTI[2] + dz]}>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
        </mesh>
      ))}
      <mesh material={m.benchWood} position={[0, 0.42, 7.7]}>
        <boxGeometry args={[2.2, 0.05, 0.3]} />
      </mesh>
      {/* telur ekstra di piring Raka (s3) — diperbesar agar terbaca */}
      {st.fx.egg && name === 's3' && (<>
        <mesh material={m.eggWhite} position={[EGG_S3[0], 0.75, EGG_S3[2]]}>
          <cylinderGeometry args={[0.14, 0.12, 0.02, 16]} />
        </mesh>
        <mesh material={m.eggWhite} position={[EGG_S3[0], EGG_S3[1], EGG_S3[2]]} scale={[1, 0.7, 1]}>
          <sphereGeometry args={[0.05, 10, 8]} />
        </mesh>
      </>)}
      {/* ranjang susun (s5b) — BUKAN solid, tempat tidur */}
      <mesh material={m.bedFrame} position={[-2.85, 0.55, 8.75]}>
        <boxGeometry args={[0.06, 1.1, 0.06]} />
      </mesh>
      <mesh material={m.bedFrame} position={[-2.15, 0.55, 8.75]}>
        <boxGeometry args={[0.06, 1.1, 0.06]} />
      </mesh>
      <mesh material={m.bedFrame} position={[-2.85, 0.55, 9.25]}>
        <boxGeometry args={[0.06, 1.1, 0.06]} />
      </mesh>
      <mesh material={m.bedFrame} position={[-2.15, 0.55, 9.25]}>
        <boxGeometry args={[0.06, 1.1, 0.06]} />
      </mesh>
      <mesh material={m.mattress} position={[-2.5, 0.45, 9.0]}>
        <boxGeometry args={[0.8, 0.1, 0.55]} />
      </mesh>
      <mesh material={m.mattress} position={[-2.5, 1.0, 9.0]}>
        <boxGeometry args={[0.8, 0.1, 0.55]} />
      </mesh>
      <mesh material={m.pillow} position={[-2.75, 0.53, 9.0]}>
        <boxGeometry args={[0.2, 0.06, 0.4]} />
      </mesh>
      {/* meja belajar + lampu + teh (s5c, pindah ke x +1.5 jauh dari ranjang) */}
      <Desk pos={[1.5, 0, 7.4]} w={0.9} d={0.55} />
      {st.fx.lamp && (<>
        <mesh material={m.tableLeg} position={[1.2, 0.85, 7.4]}>
          <cylinderGeometry args={[0.02, 0.02, 0.28, 8]} />
        </mesh>
        <mesh material={m.lampShade} position={[1.2, 1.0, 7.4]}>
          <coneGeometry args={[0.09, 0.1, 12]} />
        </mesh>
        <mesh material={m.lampGlow} position={[1.2, 0.95, 7.4]}>
          <sphereGeometry args={[0.07, 10, 8]} />
        </mesh>
      </>)}
      {st.fx.tea && (<>
        <mesh material={m.teaGlass} position={[TEA_DESK[0], TEA_DESK[1], TEA_DESK[2]]}>
          <cylinderGeometry args={[0.045, 0.04, 0.09, 12]} />
        </mesh>
        <Steam pos={[TEA_DESK[0], TEA_DESK[1] + 0.04, TEA_DESK[2]]} lf={lf} />
      </>)}
    </>)}
    {isGate && (<>
      <mesh material={m.gateFloor} rotation={[-Math.PI / 2, 0, 0]} position={[14, 0, 10]} receiveShadow>
        <planeGeometry args={[10, 12]} />
      </mesh>
      {/* jalan di luar pagar */}
      <mesh material={m.road} rotation={[-Math.PI / 2, 0, 0]} position={[14, 0.01, 4.5]}>
        <planeGeometry args={[10, 1.2]} />
      </mesh>
      {/* pagar + 2 pilar (bukaan gerbang x 12.7..15.3) */}
      <mesh material={m.fence} position={[10.65, 0.8, 5.5]}>
        <boxGeometry args={[3.3, 1.6, 0.08]} />
      </mesh>
      <mesh material={m.fence} position={[17.35, 0.8, 5.5]}>
        <boxGeometry args={[3.3, 1.6, 0.08]} />
      </mesh>
      <mesh material={m.pillar} position={[12.5, 1.1, 5.5]}>
        <boxGeometry args={[0.4, 2.2, 0.4]} />
      </mesh>
      <mesh material={m.pillar} position={[15.5, 1.1, 5.5]}>
        <boxGeometry args={[0.4, 2.2, 0.4]} />
      </mesh>
      <mesh material={m.pillar} position={[12.5, 2.25, 5.5]}>
        <boxGeometry args={[0.5, 0.1, 0.5]} />
      </mesh>
      <mesh material={m.pillar} position={[15.5, 2.25, 5.5]}>
        <boxGeometry args={[0.5, 0.1, 0.5]} />
      </mesh>
      {/* sedan merah: parkir (s4a) / lewat (s5a) */}
      {(st.fx.sedanParked || st.fx.sedanMove) && (
        <Sedan pos={st.fx.sedanMove ? [sedanX, 0, 4.5] : SEDAN_PARKED} ry={st.fx.sedanMove ? 0 : -0.4} />
      )}
      {/* amplop Widya -> Harun (s4a) */}
      {st.fx.envelope && (
        <mesh position={ENVELOPE} rotation={[0.2, 0.3, 0.1]}>
          <planeGeometry args={[0.22, 0.15]} />
          <meshBasicMaterial color="#f8f4ea" side={THREE.DoubleSide} />
        </mesh>
      )}
      {/* keranjang bayi di gerbang (s8c flashback) */}
      {st.fx.basket && (<>
        <mesh material={m.basketBrown} position={[BASKET_GATE[0], BASKET_GATE[1], BASKET_GATE[2]]}>
          <boxGeometry args={[0.35, 0.2, 0.25]} />
        </mesh>
        <mesh material={m.clothWhite} position={[BASKET_GATE[0], BASKET_GATE[1] + 0.11, BASKET_GATE[2]]}>
          <boxGeometry args={[0.3, 0.03, 0.2]} />
        </mesh>
      </>)}
      {st.fx.title && <TitleCard text={st.fx.title} pos={titlePos(name)} w={1.2} />}
    </>)}
    {isOffice && (<>
      <mesh material={m.pantiFloor} rotation={[-Math.PI / 2, 0, 0]} position={[28, 0, 10]} receiveShadow>
        <planeGeometry args={[7, 11]} />
      </mesh>
      <mesh material={m.officeWall} position={[28, 1.6, 5]} receiveShadow>
        <boxGeometry args={[7, 3.2, 0.1]} />
      </mesh>
      <Desk pos={DESK_OFFICE} w={1.2} d={0.6} />
      <Chair pos={[28, 0, 6.9]} ry={0} />
      {/* kursi Raka TEPAT di bawahnya (dulu di [28, 9.2] ry PI — sandarannya
          menutupi Raka dari kamera; kini sandaran di belakang Raka, ke arah meja) */}
      <Chair pos={[28, 0, 8.9]} ry={0} />
      {/* map lusuh terbuka di atas meja (s6a) */}
      {st.fx.noteOffice && (<>
        <mesh material={m.clothWhite} position={[28, 0.76, 8.0]} rotation={[-Math.PI / 2, 0, 0.1]}>
          <planeGeometry args={[0.5, 0.65]} />
        </mesh>
      </>)}
      {/* catatan keranjang (s6a di meja, s6b CU) */}
      {st.fx.noteOffice && (
        <mesh position={[NOTE_OFFICE[0], NOTE_OFFICE[1], NOTE_OFFICE[2]]} rotation={[-Math.PI / 2, 0, 0.1]}>
          <planeGeometry args={[0.3, 0.38]} />
          <meshBasicMaterial map={noteTex} />
        </mesh>
      )}
      {/* foto keranjang bayi (s6a) */}
      {st.fx.photoBasket && (
        <mesh position={[28.35, 0.78, 8.15]} rotation={[-Math.PI / 2, 0, -0.15]}>
          <planeGeometry args={[0.22, 0.28]} />
          <meshBasicMaterial map={photoTex} />
        </mesh>
      )}
    </>)}
    {isHall && (<>
      <mesh material={m.pantiFloor} rotation={[-Math.PI / 2, 0, 0]} position={[-28, 0, 10]} receiveShadow>
        <planeGeometry args={[10, 12]} />
      </mesh>
      <mesh material={m.hallWall} position={[-28, 1.6, 5]} receiveShadow>
        <boxGeometry args={[10, 3.2, 0.1]} />
      </mesh>
      {/* deret kursi tamu (s7) */}
      <Chair pos={[-26.8, 0, 8.2]} ry={Math.PI} />
      <Chair pos={[-26.0, 0, 8.2]} ry={Math.PI} />
      <Chair pos={[-25.2, 0, 8.2]} ry={Math.PI} />
      <Chair pos={[-24.4, 0, 8.2]} ry={Math.PI} />
      {/* tangga (s9: Raka + Bu Ningsih duduk di depan tangga) */}
      <mesh material={m.stepStone} position={[-28, 0.075, 9.8]}>
        <boxGeometry args={[3.0, 0.15, 0.6]} />
      </mesh>
      <mesh material={m.stepStone} position={[-28, 0.225, 10.1]}>
        <boxGeometry args={[3.0, 0.15, 0.6]} />
      </mesh>
      {/* kotak nasi Bu Ningsih (s8a di tangan, s9a di antara mereka) */}
      {st.fx.nasiBox && name === 's8a' && (<>
        <mesh material={m.nasiWhite} position={NASI_S8}>
          <boxGeometry args={[0.3, 0.12, 0.22]} />
        </mesh>
        <mesh material={m.nasiLid} position={[NASI_S8[0], NASI_S8[1] + 0.07, NASI_S8[2]]}>
          <boxGeometry args={[0.3, 0.025, 0.22]} />
        </mesh>
      </>)}
      {st.fx.nasiBox && (name === 's9a' || name === 's9b') && (<>
        <mesh material={m.nasiWhite} position={NASI_S9}>
          <boxGeometry args={[0.3, 0.12, 0.22]} />
        </mesh>
        <mesh material={m.nasiLid} position={[NASI_S9[0], NASI_S9[1] + 0.07, NASI_S9[2]]}>
          <boxGeometry args={[0.3, 0.025, 0.22]} />
        </mesh>
      </>)}
      {/* telur ekstra di sisi Raka (s9a) — diperbesar agar terbaca */}
      {st.fx.egg && (name === 's9a' || name === 's9b') && (
        <mesh material={m.eggWhite} position={[EGG_S9[0], EGG_S9[1], EGG_S9[2]]} scale={[1, 0.7, 1]}>
          <sphereGeometry args={[0.05, 10, 8]} />
        </mesh>
      )}
      {/* CU jam kembaran (s8a2): lengan berkerudung krem + jam, prop murni.
          Lengan di z 9.22 (DI BELAKANG muka jam 9.4) agar tidak menembus muka. */}
      {st.fx.watchTwin && name === 's8a2' && (<>
        <mesh material={m.sleeveCream} position={[-27.55, 1.0, 9.22]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.06, 0.5, 10]} />
        </mesh>
        <Watch pos={WATCH_TWIN} ry={0} size={1.6} />
      </>)}
      {/* CU dua jam (s10): dua lengan + dua jam di atas bidang hangat.
          Lengan di z 8.68 (di belakang muka jam 8.8). */}
      {st.fx.watchPair && (<>
        <mesh material={m.warmBackdrop} position={[-28, 1.0, 8.35]}>
          <planeGeometry args={[1.8, 1.2]} />
        </mesh>
        <mesh material={m.sleeveCream} position={[-28.55, 1.0, 8.68]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.06, 0.5, 10]} />
        </mesh>
        <mesh material={m.sleeveCream} position={[-27.45, 1.0, 8.68]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.06, 0.5, 10]} />
        </mesh>
        <Watch pos={[-28.3, 1.0, 8.8]} ry={0} move={lf * 1.0} size={1.3} />
        <Watch pos={[-27.7, 1.0, 8.8]} ry={0} move={lf * 1.0} size={1.3} />
      </>)}
      {st.fx.title && <TitleCard text={st.fx.title} pos={titlePos(name)} w={name === 's7a' ? 1.4 : 0.8} />}
      {/* CTA s10: pertanyaan + ajakan (2 kartu) — di atas kedua jam */}
      {st.fx.cta && (<>
        <TitleCard text="SIAPA YANG DIAM-DIAM SELALU ADA?" pos={[-28, 1.55, 8.7]} w={1.05} />
        <TitleCard text="Tulis di komentar." pos={[-28, 1.38, 8.7]} w={0.68} />
      </>)}
    </>)}
  </>);
};

export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name, lf } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat) — dipakai di dalam kondisi di bawah.
  const togaTex = useMemo(() => togaTexture(), []);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];
  const camDir = (p: THREE.Vector3) => {
    const d = new THREE.Vector3(cam.x - p.x, 0, cam.z - p.z).normalize();
    return d;
  };
  const watchRy = (h: THREE.Vector3) => Math.atan2(cam.x - h.x, cam.z - h.z);

  // Jam perak di pergelangan KIRI Raka (kidraka/teenraka/raka): muka jam menghadap
  // kamera, di posisi handL. Jarum 07.15; bergerak bila fx.watchHandsMove.
  if (st.fx.watch) {
    const w = find('kidraka') || find('teenraka') || find('raka');
    if (w) {
      const h = w.pts.handL;
      const hp = new THREE.Vector3(h.x, h.y, h.z);
      const dir = camDir(hp);
      const pos: V3 = [h.x + dir.x * 0.03, h.y + 0.01, h.z + dir.z * 0.03];
      out.push(
        <Watch key="watch" pos={pos} ry={watchRy(hp)} move={st.fx.watchHandsMove ? lf * 1.0 : 0} />,
      );
    }
  }
  // Jam perak kembaran di pergelangan KIRI Bu Ningsih (s9b — jarum bergerak).
  if (st.fx.watchTwin && name !== 's8a2') {
    const w = find('buningsih');
    if (w) {
      const h = w.pts.handL;
      const hp = new THREE.Vector3(h.x, h.y, h.z);
      const dir = camDir(hp);
      const pos: V3 = [h.x + dir.x * 0.03, h.y + 0.01, h.z + dir.z * 0.03];
      out.push(
        <Watch key="watchTwin" pos={pos} ry={watchRy(hp)} move={st.fx.watchHandsMove ? lf * 1.0 : 0} />,
      );
    }
  }
  // Jam Nyonya Widya: PERAK dari jauh (s4a), EMAS bermerek (s7b).
  // Jam emas diperbesar 1.7x agar kilau emasnya terbaca dari MS (twist s7b).
  if (st.fx.watchWidya) {
    const w = find('widya');
    if (w) {
      const h = w.pts.handL;
      const hp = new THREE.Vector3(h.x, h.y, h.z);
      const dir = camDir(hp);
      const pos: V3 = [h.x + dir.x * 0.03, h.y + 0.01, h.z + dir.z * 0.03];
      out.push(
        <Watch key="watchWidya" pos={pos} ry={watchRy(hp)} gold={st.fx.watchWidya === 'gold'} size={st.fx.watchWidya === 'gold' ? 1.7 : 1} />,
      );
    }
  }
  // Toga hitam Raka dewasa (s7/s9): plane di depan torso (pola celemek kursi s9).
  // pts.top = puncak kepala — plane digantung 0.65 di bawahnya + tekstur gaun
  // dimulai 25% dari atas plane, agar TIDAK PERNAH menutupi wajah (dulu
  // top.y-0.55 + gaun sampai tepi atas → wajah Raka duduk tertutup toga).
  if (st.fx.toga) {
    const w = find('raka');
    if (w) {
      const top = w.pts.top;
      const dir = camDir(new THREE.Vector3(top.x, top.y, top.z));
      out.push(
        <mesh key="toga" position={[top.x + dir.x * 0.1, top.y - 0.65, top.z + dir.z * 0.1]}>
          <planeGeometry args={[0.46, 0.72]} />
          <meshBasicMaterial map={togaTex} transparent depthWrite={false} />
        </mesh>,
      );
    }
  }
  // Topi toga di kepala Bu Ningsih (s9a/s9b): papan hitam + dasar.
  if (st.fx.togacap) {
    const w = find('buningsih');
    if (w) {
      const hd = w.pts.head;
      out.push(
        <group key="togacap" position={[hd.x, hd.y + 0.27, hd.z]}>
          <mesh>
            <boxGeometry args={[0.24, 0.02, 0.24]} />
            <meshBasicMaterial color="#1c1c1e" />
          </mesh>
          <mesh position={[0, -0.03, 0]}>
            <cylinderGeometry args={[0.07, 0.08, 0.05, 10]} />
            <meshBasicMaterial color="#1c1c1e" />
          </mesh>
          <mesh position={[0.12, -0.06, 0]}>
            <boxGeometry args={[0.008, 0.12, 0.008]} />
            <meshBasicMaterial color="#f2b234" />
          </mesh>
        </group>,
      );
    }
  }
  return <>{out}</>;
};
