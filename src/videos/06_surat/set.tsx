// "Surat di Rak Tujuh" — set (perpustakaan offset x -14 + rumah offset x +14,
// dibangun dari primitif kit, pola kerupuk s8/s9). TIDAK ada aset luar.
// Perpustakaan: rak buku warna-warni di dinding + lampu gantung hijau
// (pusat + rak 7, yang berkedip/padam) + meja stempel + kursi baca.
// Rumah: dinding biru-kelabu + pintu + meja kecil + 2 kursi + kasur tipis + lemari.
// Surat-surat = plane tekstur kanvas (tulisan anak vs tulisan rapi miring);
// kartu nama Darso + daftar belanja juga tekstur kanvas.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { drawWood } from '../../engine/look/draw';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import { NOTE3, NOTE4, NOTE6, NOTE10, LIST8, CARD7, UNIFORM, CLOCK, LAMP7, STAMP_TABLE, TABLE, type Stage, type NoteKind } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/06_surat_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- tekstur kanvas (pola kerupuk/payung) ----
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

// ---- surat: kertas putih + tulisan tangan (kanvas) ----
// 'child' = tulisan anak (cursive, tinta biru, agak miring);
// 'neat' = tulisan rapi miring (italic serif, tinta hitam) — tulisan Ayah/Raka dewasa.
function letterTexture(kind: NoteKind): THREE.CanvasTexture {
  const landscape = kind === 'where';
  const c = document.createElement('canvas');
  c.width = landscape ? 640 : 512; c.height = landscape ? 420 : 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4e8'; g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = 'rgba(0,0,0,.15)'; g.lineWidth = 2; g.strokeRect(4, 4, c.width - 8, c.height - 8);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const child = (lines: string[], y0: number, step: number) => {
    g.fillStyle = '#2a4a8a';
    g.font = '34px "Comic Sans MS", "Segoe Script", cursive';
    lines.forEach((ln, i) => g.fillText(ln, c.width / 2, y0 + i * step));
  };
  const neat = (lines: string[], y0: number, step: number, size = 34) => {
    g.fillStyle = '#1a1a1a';
    g.font = `italic ${size}px Georgia, "Times New Roman", serif`;
    lines.forEach((ln, i) => g.fillText(ln, c.width / 2, y0 + i * step));
  };
  if (kind === 'child') child(['Ada yang mau', 'jadi teman aku?', '', '– Raka'], 200, 62);
  else if (kind === 'reply' || kind === 'reply10') neat(['Mau. Kamu suka', 'cerita apa?', '', '– Teman dari', 'Rak Tujuh'], 180, 58);
  else if (kind === 'sun') {
    child(['Kenapa langit biru?'], 130, 60);
    // matahari kecil (gambar balasan)
    g.fillStyle = '#f2b234';
    g.beginPath(); g.arc(c.width / 2, 300, 42, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#f2b234'; g.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      g.beginPath();
      g.moveTo(c.width / 2 + Math.cos(a) * 52, 300 + Math.sin(a) * 52);
      g.lineTo(c.width / 2 + Math.cos(a) * 72, 300 + Math.sin(a) * 72);
      g.stroke();
    }
    neat(['Karena matahari', 'menyayanginya.'], 460, 52, 30);
  }
  else if (kind === 'reply2') neat(['Besok pasti', 'lebih baik.', '', 'Aku bangga', 'sama kamu.'], 180, 58);
  else if (kind === 'reply3') neat(['Kamu anak paling', 'berani yang', 'aku kenal.'], 220, 58);
  else if (kind === 'where') neat(['Kamu ke mana?'], 210, 60, 58);
  else if (kind === 'list') {
    neat(['DAFTAR BELANJA'], 90, 50, 30);
    g.fillStyle = '#1a1a1a';
    g.font = 'italic 32px Georgia, serif';
    g.textAlign = 'left';
    ['beras, gula, teh', 'sabun lantai', 'kertas dan pena'].forEach((ln, i) => g.fillText('• ' + ln, 60, 180 + i * 56));
    g.textAlign = 'center';
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function cardTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f4f0e4'; g.fillRect(0, 0, 512, 320);
  g.strokeStyle = '#1e3a5f'; g.lineWidth = 6; g.strokeRect(8, 8, 496, 304);
  g.fillStyle = '#1e3a5f'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 44px Georgia, serif';
  g.fillText('DARSO', 256, 80);
  g.font = 'italic 32px Georgia, serif';
  g.fillText('PETUGAS MALAM', 256, 150);
  g.font = '28px Georgia, serif';
  g.fillText('PERPUSTAKAAN KOTA', 256, 210);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function bigSevenTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 256, 256);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 200px "Archivo Black", Impact, sans-serif';
  g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText('7', 128, 134);
  g.fillStyle = '#f2b234'; g.fillText('7', 128, 134);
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

// ---- surat (plane kanvas) ----
const LetterPlane: React.FC<{ kind: NoteKind; pos: V3; w: number; h: number; ry?: number }> = ({ kind, pos, w, h, ry = 0 }) => {
  const tex = useMemo(() => letterTexture(kind), [kind]);
  return (
    <mesh position={pos} rotation={[0, ry, 0]}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} />
    </mesh>
  );
};

// ---- kursi (pola kerupuk) ----
const Chair: React.FC<{ pos: V3; ry?: number }> = ({ pos, ry = 0 }) => {
  const wood = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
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
    </group>
  );
};

// ---- jam dinding (jarum berputar cepat, s6b) ----
const WallClock: React.FC<{ lf: number }> = ({ lf }) => {
  const face = useMemo(() => lookToon({ color: '#f8f4ea' }), []);
  const rim = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const hand = useMemo(() => lookToon({ color: '#1a1a1a' }), []);
  return (
    <group position={CLOCK}>
      <mesh material={rim} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.04, 24]} />
      </mesh>
      <mesh material={face} position={[0, 0, 0.025]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.19, 0.19, 0.01, 24]} />
      </mesh>
      {/* jarum menit berputar cepat (waktu berlalu); jarum jam pelan */}
      <mesh material={hand} position={[0, 0.06, 0.035]} rotation={[0, 0, -lf * 0.12]}>
        <boxGeometry args={[0.015, 0.15, 0.005]} />
      </mesh>
      <mesh material={hand} position={[0, 0.03, 0.035]} rotation={[0, 0, -lf * 0.02 + 1.2]}>
        <boxGeometry args={[0.02, 0.09, 0.005]} />
      </mesh>
    </group>
  );
};

// ---- lampu gantung hijau (kedip/padam diatur fx.lamp) ----
const GreenLamp: React.FC<{ pos: V3; state: 'on' | 'blink' | 'off'; lf: number }> = ({ pos, state, lf }) => {
  const shade = useMemo(() => lookToon({ color: '#2f6f53' }), []);
  const op = state === 'off' ? 0.08 : state === 'blink' ? (lf >= 10 && lf < 40 ? 0.22 : 0.9) : 0.85;
  return (<>
    <mesh material={shade} position={[pos[0], pos[1] + 0.45, pos[2]]}>
      <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
    </mesh>
    <mesh material={shade} position={pos}>
      <coneGeometry args={[0.32, 0.25, 16, 1, true]} />
    </mesh>
    <mesh position={[pos[0], pos[1] - 0.17, pos[2]]}>
      <sphereGeometry args={[0.09, 12, 8]} />
      <meshBasicMaterial color="#ffe28a" transparent opacity={op} />
    </mesh>
  </>);
};

// ---- buku dongeng (di tangan / di rak) ----
const Book: React.FC<{ pos: V3; ry?: number }> = ({ pos, ry = 0 }) => {
  const cover = useMemo(() => lookToon({ color: '#7a4a6a' }), []);
  const pages = useMemo(() => lookToon({ color: '#f8f4ea' }), []);
  return (
    <group position={pos} rotation={[0.35, ry, 0]}>
      <mesh material={cover}>
        <boxGeometry args={[0.17, 0.025, 0.23]} />
      </mesh>
      <mesh material={pages} position={[0.01, 0.005, 0]}>
        <boxGeometry args={[0.15, 0.027, 0.21]} />
      </mesh>
    </group>
  );
};

// ---- sapu (s8b, bersandar di rak) ----
const Broom: React.FC<{ pos: V3 }> = ({ pos }) => {
  const stick = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  const straw = useMemo(() => lookToon({ color: '#c8a86a' }), []);
  return (
    <group position={pos} rotation={[0, 0, 0.18]}>
      <mesh material={stick} position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 1.3, 8]} />
      </mesh>
      <mesh material={straw} position={[0, 0.08, 0]}>
        <coneGeometry args={[0.09, 0.3, 8]} />
      </mesh>
    </group>
  );
};

// ---- posisi + ukuran surat per adegan ----
// s5a/s5c: surat DI DEPAN dada Raka (di NOTE3 ia di belakang kepala — hanya
// puncaknya mengintip, gambar matahari jadi bola cokelat di atas kepala).
// s8b: surat DI SAMPING Darso (di NOTE3 ia di belakang kepalanya, terpotong).
const notePos = (name: string): V3 => {
  if (name === 's4b') return NOTE4;
  if (name === 's6b') return NOTE6;
  if (name === 's10') return NOTE10;
  // s5a/s5c/s6b: surat di depan rak 7, di samping Raka (di depan dada ia
  // menutupi wajah; di belakang badan ia tersembunyi).
  if (name === 's5a' || name === 's5c' || name === 's6b') return [-11.2, 0.95, 5.85];
  if (name === 's8b') return [-11.55, 1.0, 6.35];
  if (name === 's9b') return [-11.9, 1.0, 6.3];
  return NOTE3;
};
const noteSize = (name: string, kind: NoteKind): [number, number] => {
  if (kind === 'where') return [0.7, 0.5];
  if (name === 's5a' || name === 's5c') return [0.4, 0.5];
  return [0.5, 0.65];
};
const titlePos = (name: string): V3 => {
  if (name === 's3b' || name === 's10') return [-12.2, 1.6, 6.0];
  if (name === 's4b') return [-12.0, 1.7, 6.3];
  if (name === 's9a') return [-13.2, 1.75, 7.2];
  return [-14.3, 1.5, 6.6];
};

export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const isLibrary = ['s1', 's3a', 's3b', 's4a', 's4b', 's5a', 's5b', 's5c', 's6a', 's6b', 's8b', 's9a', 's9b', 's10'].includes(name);
  const isHouse = ['s2a', 's2b', 's7a', 's7b', 's8a', 's8c'].includes(name);
  const libFloorTex = useMemo(() => { const t = drawWood('#8a6b46', { planks: 5, seed: 3 }); t.repeat.set(3, 3); return t; }, []);
  const houseFloorTex = useMemo(() => { const t = drawWood('#7a8290', { planks: 5, seed: 9 }); t.repeat.set(3, 3); return t; }, []);
  const shelfTex = useMemo(() => bookshelfTexture(), []);
  const sevenTex = useMemo(() => bigSevenTexture(), []);
  const cardTex = useMemo(() => cardTexture(), []);
  const m = useMemo(() => ({
    libFloor: lookToon({ color: '#ffffff', map: libFloorTex }),
    houseFloor: lookToon({ color: '#ffffff', map: houseFloorTex }),
    libWall: lookToon({ color: '#d8c8a8' }),
    houseWall: lookToon({ color: '#aab4c0' }),
    shelf: lookToon({ color: '#6a4a2a' }),
    tableTop: lookToon({ color: '#9a6a3a' }),
    tableLeg: lookToon({ color: '#5a3d24' }),
    door: lookToon({ color: '#6a4a2a' }),
    bedFrame: lookToon({ color: '#5a3d24' }),
    bedSheet: lookToon({ color: '#e8e4d8' }),
    bedBlanket: lookToon({ color: '#4a6a9a' }),
    wardrobe: lookToon({ color: '#6a4a2a' }),
    uniform: lookToon({ color: '#1e3a5f' }),
    stampBase: lookToon({ color: '#3a3a3a' }),
    stampWood: lookToon({ color: '#8a6b46' }),
  }), [libFloorTex, houseFloorTex]);

  return (<>
    {isLibrary && (<>
      {/* lantai + dinding LEBAR (10 m): framing grup orang+surat (s5a/s5c/s6b/s8b/s9b)
          lebih mundur — di 7 m tepi lantai/dinding masuk frame (void biru) */}
      <mesh material={m.libFloor} rotation={[-Math.PI / 2, 0, 0]} position={[-14, 0, 7.5]} receiveShadow>
        <planeGeometry args={[10, 7]} />
      </mesh>
      <mesh material={m.libWall} position={[-14, 1.6, 5]} receiveShadow>
        <boxGeometry args={[10, 3.2, 0.1]} />
      </mesh>
      {/* rak buku warna-warni di dinding (rak 7 = paling kanan, x -11.8) */}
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
      {/* label angka "7" besar di ujung rak 7 */}
      <mesh position={[-10.65, 1.9, 5.15]}>
        <planeGeometry args={[0.5, 0.5]} />
        <meshBasicMaterial map={sevenTex} transparent depthWrite={false} />
      </mesh>
      {/* lampu gantung hijau: pusat (selalu nyala) + rak 7 (kedip/padam) */}
      <GreenLamp pos={[-14, 2.15, 7]} state="on" lf={lf} />
      <GreenLamp pos={LAMP7} state={st.fx.lamp} lf={lf} />
      {/* meja stempel + stempel */}
      <mesh material={m.tableTop} position={[STAMP_TABLE[0], 0.72, STAMP_TABLE[2]]}>
        <boxGeometry args={[1.1, 0.06, 0.6]} />
      </mesh>
      {[[-0.5, -0.25], [0.5, -0.25], [-0.5, 0.25], [0.5, 0.25]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={m.tableLeg} position={[STAMP_TABLE[0] + dx, 0.36, STAMP_TABLE[2] + dz]}>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
        </mesh>
      ))}
      <mesh material={m.stampBase} position={[STAMP_TABLE[0] - 0.2, 0.78, STAMP_TABLE[2]]}>
        <cylinderGeometry args={[0.06, 0.07, 0.04, 12]} />
      </mesh>
      <mesh material={m.stampWood} position={[STAMP_TABLE[0] - 0.2, 0.84, STAMP_TABLE[2]]}>
        <cylinderGeometry args={[0.02, 0.03, 0.09, 8]} />
      </mesh>
      {/* kursi baca DI BARAT (di [-13, 8] sandarannya tepat di depan kamera MS rak 7 — slab oranye menutupi frame s3a/s6a/s6b/s9b) */}
      <Chair pos={[-15.6, 0, 8.4]} ry={Math.PI} />
      {/* buku di rak (s4a, sebelum diambil) */}
      {st.fx.book === 'shelf' && <Book pos={[-11.8, 1.0, 5.85]} ry={0.2} />}
      {/* surat terlipat jatuh ke lantai (s1, lf >= 45) */}
      {st.fx.letterFall && (
        <mesh position={[-14.0, 0.03, 7.35]} rotation={[-Math.PI / 2, 0, 0.4]}>
          <planeGeometry args={[0.28, 0.36]} />
          <meshBasicMaterial color="#f8f4e8" />
        </mesh>
      )}
      {/* surat di rak/meja (posisi per adegan) */}
      {st.fx.note && name !== 's8a' && (
        <LetterPlane kind={st.fx.note} pos={notePos(name)} w={noteSize(name, st.fx.note)[0]} h={noteSize(name, st.fx.note)[1]} />
      )}
      {/* jam dinding berputar cepat (s6b) */}
      {st.fx.clock && <WallClock lf={lf} />}
      {/* sapu bersandar di rak (s8b) */}
      {st.fx.broom && <Broom pos={[-11.2, 0, 6.9]} />}
      {st.fx.title && <TitleCard text={st.fx.title} pos={titlePos(name)} w={name === 's4b' ? 1.4 : name === 's9a' ? 1.5 : 1.0} />}
    </>)}
    {isHouse && (<>
      <mesh material={m.houseFloor} rotation={[-Math.PI / 2, 0, 0]} position={[14, 0, 7.5]} receiveShadow>
        <planeGeometry args={[7, 5.5]} />
      </mesh>
      <mesh material={m.houseWall} position={[14, 1.6, 5]} receiveShadow>
        <boxGeometry args={[7, 3.2, 0.1]} />
      </mesh>
      {/* pintu (Ayah pamit di sini) */}
      <mesh material={m.door} position={[15.5, 1.05, 5.06]}>
        <boxGeometry args={[0.7, 2.1, 0.06]} />
      </mesh>
      {/* meja kecil + 2 kursi (s2) */}
      <mesh material={m.tableTop} position={[TABLE[0], 0.72, TABLE[2]]}>
        <boxGeometry args={[1.1, 0.06, 0.6]} />
      </mesh>
      {[[-0.5, -0.25], [0.5, -0.25], [-0.5, 0.25], [0.5, 0.25]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={m.tableLeg} position={[TABLE[0] + dx, 0.36, TABLE[2] + dz]}>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
        </mesh>
      ))}
      {['s2a', 's2b'].includes(name) && (<>
        <Chair pos={[13.3, 0, 8.2]} ry={0} />
        <Chair pos={[13.3, 0, 7.0]} ry={Math.PI} />
      </>)}
      {/* meja kedua (s8a: daftar belanja) */}
      <mesh material={m.tableTop} position={[13.8, 0.72, 7.5]}>
        <boxGeometry args={[1.0, 0.06, 0.55]} />
      </mesh>
      {[[-0.45, -0.22], [0.45, -0.22], [-0.45, 0.22], [0.45, 0.22]].map(([dx, dz]) => (
        <mesh key={'t2' + dx + '_' + dz} material={m.tableLeg} position={[13.8 + dx, 0.36, 7.5 + dz]}>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
        </mesh>
      ))}
      {/* kasur tipis (s7/s8c) */}
      <mesh material={m.bedFrame} position={[16.95, 0.18, 7.6]}>
        <boxGeometry args={[0.9, 0.36, 1.9]} />
      </mesh>
      <mesh material={m.bedSheet} position={[16.95, 0.38, 7.6]}>
        <boxGeometry args={[0.86, 0.06, 1.86]} />
      </mesh>
      <mesh material={m.bedBlanket} position={[16.95, 0.4, 8.0]}>
        <boxGeometry args={[0.86, 0.08, 1.0]} />
      </mesh>
      {/* lemari (s7) */}
      <mesh material={m.wardrobe} position={[16.95, 1.0, 5.9]}>
        <boxGeometry args={[0.9, 2.0, 0.5]} />
      </mesh>
      <mesh material={m.tableLeg} position={[16.95, 1.0, 6.16]}>
        <boxGeometry args={[0.04, 1.8, 0.02]} />
      </mesh>
      {/* seragam biru terlipat + kartu nama (s7b) */}
      {st.fx.uniform && (
        <mesh material={m.uniform} position={UNIFORM}>
          <boxGeometry args={[0.4, 0.12, 0.3]} />
        </mesh>
      )}
      {st.fx.card && (
        <mesh position={[CARD7[0], 0.16, CARD7[2]]} rotation={[-Math.PI / 2 + 0.35, 0, 0.25]}>
          <planeGeometry args={[0.5, 0.32]} />
          <meshBasicMaterial map={cardTex} />
        </mesh>
      )}
      {/* daftar belanja + surat balasan, disandingkan (s8a) */}
      {st.fx.note === 'list' && (<>
        <LetterPlane kind="list" pos={[13.5, 1.05, 7.5]} w={0.5} h={0.62} ry={0.08} />
        <LetterPlane kind="reply" pos={[14.35, 1.05, 7.5]} w={0.5} h={0.62} ry={-0.08} />
      </>)}
    </>)}
  </>);
};

export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];
  const camDir = (p: THREE.Vector3) => {
    const d = new THREE.Vector3(cam.x - p.x, 0, cam.z - p.z).normalize();
    return d;
  };

  // Buku dongeng di tangan pemegangnya (s1/s4a/s4b/s6a).
  if (st.fx.book === 'hand' && st.fx.bookWho) {
    const w = find(st.fx.bookWho);
    if (w) {
      const h = w.pts.handR;
      out.push(<Book key="bookH" pos={[h.x, h.y - 0.06, h.z]} ry={0.3} />);
    }
  }
  // Petunjuk s2a: noda sabun lantai di jaket Ayah + kunci bergantungan.
  if (st.fx.darsoClue) {
    const d = find('darso');
    if (d) {
      const top = d.pts.top, hips = d.pts.hips;
      const dir = camDir(new THREE.Vector3(top.x, top.y, top.z));
      out.push(
        <mesh key="stain" position={[top.x + dir.x * 0.08, top.y - 0.52, top.z + dir.z * 0.08]}>
          <planeGeometry args={[0.09, 0.06]} />
          <meshBasicMaterial color="#e8e4d8" transparent opacity={0.7} />
        </mesh>,
      );
      const dir2 = camDir(new THREE.Vector3(hips.x, hips.y, hips.z));
      out.push(
        <mesh key="keys" position={[hips.x + dir2.x * 0.07, hips.y - 0.08, hips.z + dir2.z * 0.07]}>
          <torusGeometry args={[0.025, 0.006, 8, 16]} />
          <meshBasicMaterial color="#9aa0a8" />
        </mesh>,
      );
    }
  }
  // Senter di tangan Ayah (s8b): badan senter + sorot cahaya ke surat.
  if (st.fx.flashlight) {
    const d = find('darso');
    if (d) {
      const h = d.pts.handR;
      const target = new THREE.Vector3(-11.55, 1.0, 6.35);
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
          <coneGeometry args={[0.14, len, 12, 1, true]} />
          <meshBasicMaterial color="#ffe9a8" transparent opacity={0.1} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>,
        <mesh key="flashGlow" position={[target.x, target.y, target.z]}>
          <sphereGeometry args={[0.08, 10, 8]} />
          <meshBasicMaterial color="#ffe28a" transparent opacity={0.7} />
        </mesh>,
      );
    }
  }
  return <>{out}</>;
};
