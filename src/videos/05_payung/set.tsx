// "Payung Kuning" — set (jalan town kit + halte + rumah Raka + gang rumah
// Pak Darmo, dibangun dari primitif kit). TIDAK ada aset luar.
// Jalan (s1-s6, s8b-s10): Town + halte (tiang + atap seng + bangku) +
// rumah Raka (fasad + pagar + gapura) + sepeda tua + payung kuning +
// sapu lidi + rak payung (s9/s10).
// Gang (s7a/s7b/s8a/s8d, offset x -14): lantai kayu + dinding kayu + pintu
// + tali simpul + lampu gantung hangat. Tanpa Town (pola interior kerupuk).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { drawWood } from '../../engine/look/draw';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import { Town } from '../../engine/kits/downtown/town';
import { FENCE_UMB, ROPE_Y, ROPE_X, type Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/05_payung_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- warna payung per tingkat pudar (0 cerah -> 1 pudar) ----
const umbCol = (fade: number) => {
  const a = new THREE.Color('#f6c90e'), b = new THREE.Color('#d8b93a');
  return '#' + a.lerp(b, fade).getHexString();
};

// ---- tekstur kanvas (pola kerupuk) ----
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

// ---- tabung antara dua titik (rangka sepeda, tongkat, tali) ----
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

// ---- hujan (pola kerupuk s7, diperlebar: x -6..3 menutupi halte + jalan) ----
const Rain: React.FC<{ lf: number }> = ({ lf }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#bcd4e8', transparent: true, opacity: 0.55, depthWrite: false }), []);
  return (<>
    {Array.from({ length: 36 }, (_, i) => {
      const x = -6 + (i * 0.37) % 9;
      const z = 5.5 + (i * 0.53) % 4;
      const y = 3.1 - ((lf * 0.14 + i * 0.53) % 3.1);
      return (
        <mesh key={i} material={m} position={[x, y, z]} rotation={[0, 0, 0.16]}>
          <boxGeometry args={[0.012, 0.38, 0.012]} />
        </mesh>
      );
    })}
  </>);
};

// ---- payung terbuka (kanopi kerucut + ujung + gagang + pegangan J) ----
// pos = titik di bawah kanopi (kepala yang dipayungi / titik gantung).
const UmbrellaOpen: React.FC<{ pos: V3; tilt?: [number, number, number]; color: string }> = ({ pos, tilt = [0, 0, 0], color }) => {
  const canopy = useMemo(() => lookToon({ color }), [color]);
  const shaft = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  const tip = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos} rotation={tilt}>
      <mesh material={canopy} position={[0, 0.42, 0]}>
        <coneGeometry args={[0.45, 0.18, 8]} />
      </mesh>
      <mesh material={tip} position={[0, 0.54, 0]}>
        <coneGeometry args={[0.025, 0.07, 8]} />
      </mesh>
      <mesh material={shaft} position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.5, 8]} />
      </mesh>
      <mesh material={shaft} position={[0, -0.09, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.045, 0.011, 8, 12, Math.PI]} />
      </mesh>
    </group>
  );
};

// ---- payung terlipat (pos = titik gantung/pegangan ATAS, badan ke bawah) ----
// Badan sengaja TEBAL + ada 2 tali pengikat: payung terlipat tipis (r 0.03)
// terbaca sebagai tongkat di stills — ini bentuk payung yang dikenali.
const UmbrellaFolded: React.FC<{ pos: V3; tilt?: [number, number, number]; color: string }> = ({ pos, tilt = [0, 0, 0], color }) => {
  const cloth = useMemo(() => lookToon({ color }), [color]);
  const tip = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const tie = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  return (
    <group position={pos} rotation={tilt}>
      <mesh material={tip} position={[0, 0.03, 0]}>
        <coneGeometry args={[0.035, 0.09, 8]} />
      </mesh>
      <mesh material={cloth} position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.04, 0.065, 0.62, 8]} />
      </mesh>
      {/* 2 tali pengikat kain terlipat */}
      <mesh material={tie} position={[0, -0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.068, 0.068, 0.03, 8]} />
      </mesh>
      <mesh material={tie} position={[0, -0.45, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 0.03, 8]} />
      </mesh>
      <mesh material={cloth} position={[0, -0.62, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.04, 0.01, 8, 12, Math.PI]} />
      </mesh>
    </group>
  );
};

// ---- sepeda tua (rangka dari Tube; roda torus; bel perak di setang) ----
// Grup di (hip.x, 0, hip.z), rotasi ry = arah jalan (lokal +x = arah jalan).
// Sadel di bawah pinggul rider (hipY), setang di tangan rider (handY).
const Bicycle: React.FC<{ hip: V3; hand: V3; ry: number; col: string }> = ({ hip, hand, ry, col }) => {
  const frame = useMemo(() => lookToon({ color: col }), [col]);
  const tire = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
  const metal = useMemo(() => lookToon({ color: '#c8ccd4' }), []);
  const saddleM = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  // tangan relatif ke grup (grup di hip.x/z, rotasi ry): putar balik -ry
  const dx = hand[0] - hip[0], dz = hand[2] - hip[2];
  // dunia -> lokal (rotasi -ry): lx = dx*cos - dz*sin, lz = dx*sin + dz*cos
  const hx = dx * Math.cos(ry) - dz * Math.sin(ry);
  const hz = Math.max(-0.2, Math.min(0.2, dx * Math.sin(ry) + dz * Math.cos(ry)));
  const barX = Math.max(0.3, hx), barY = hand[1];
  const hipY = Math.max(0.3, hip[1]);
  const rear: V3 = [-0.3, 0.22, 0], front: V3 = [0.3, 0.22, 0];
  const saddle: V3 = [-0.1, hipY, 0], bar: V3 = [barX, barY, hz], bb: V3 = [0, 0.28, 0];
  return (
    <group position={[hip[0], 0, hip[2]]} rotation={[0, ry, 0]}>
      {[rear, front].map((p, i) => (
        <group key={i} position={p}>
          <mesh material={tire}>
            <torusGeometry args={[0.22, 0.018, 8, 24]} />
          </mesh>
          <mesh material={metal}>
            <sphereGeometry args={[0.025, 8, 8]} />
          </mesh>
        </group>
      ))}
      <Tube a={rear} b={saddle} r={0.014} mat={frame} />
      <Tube a={saddle} b={bar} r={0.014} mat={frame} />
      <Tube a={bar} b={front} r={0.014} mat={frame} />
      <Tube a={bb} b={rear} r={0.014} mat={frame} />
      <Tube a={bb} b={saddle} r={0.014} mat={frame} />
      <Tube a={bb} b={bar} r={0.012} mat={frame} />
      <mesh material={saddleM} position={[-0.1, hipY + 0.01, 0]}>
        <boxGeometry args={[0.16, 0.03, 0.07]} />
      </mesh>
      <mesh material={metal} position={[barX, barY, hz]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.3, 8]} />
      </mesh>
      {/* bel bulat perak di setang */}
      <mesh material={metal} position={[barX, barY + 0.035, hz + 0.08]}>
        <sphereGeometry args={[0.028, 10, 8]} />
      </mesh>
    </group>
  );
};

// ---- halte bus (2 tiang depan + atap seng kantilever + bangku) ----
// Tiang belakang dihapus (lihat solids.ts): atap ditopang tiang depan +
// penopang diagonal ke tepi belakang atap (y 2.1-2.35, di atas semua
// sinar wajah — tidak pernah menghalangi).
const Halte: React.FC<{ nice: boolean }> = ({ nice }) => {
  const post = useMemo(() => lookToon({ color: nice ? '#4a6a5a' : '#3a4a42' }), [nice]);
  const roof = useMemo(() => lookToon({ color: nice ? '#7a8a92' : '#5a6a72' }), [nice]);
  const wood = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (<>
    {[[-5.6, 6.9], [-3.4, 6.9]].map(([x, z]) => (
      <mesh key={x + '_' + z} material={post} position={[x, 1.05, z]}>
        <cylinderGeometry args={[0.05, 0.06, 2.1, 8]} />
      </mesh>
    ))}
    {/* penopang diagonal tiang depan -> tepi belakang atap */}
    {[[-5.6], [-3.4]].map(([x]) => (
      <Tube key={'br' + x} a={[x, 2.05, 6.9]} b={[x, 2.3, 7.75]} r={0.03} mat={post} />
    ))}
    <mesh material={roof} position={[-4.5, 2.22, 7.3]} rotation={[0.12, 0, 0]}>
      <boxGeometry args={[2.8, 0.06, 1.3]} />
    </mesh>
    {/* bangku (TANPA sandaran — sandaran setinggi 1.0 menutupi Darmo yang
        duduk + Raka di belakangnya dari kamera selatan; bangku halte
        tanpa sandaran tetap terbaca; dihapus setelah cek stills 7 Des) */}
    <mesh material={wood} position={[-4.5, 0.45, 7.55]}>
      <boxGeometry args={[1.8, 0.06, 0.22]} />
    </mesh>
    {[[-5.25, 7.5], [-3.75, 7.5]].map(([x, z]) => (
      <mesh key={'l' + x} material={leg} position={[x, 0.21, z]}>
        <boxGeometry args={[0.06, 0.42, 0.06]} />
      </mesh>
    ))}
  </>);
};

// ---- rumah Raka (fasad + atap + pintu + jendela + pagar + gapura) ----
const House: React.FC = () => {
  const wall = useMemo(() => lookToon({ color: '#e8dcc0' }), []);
  const roof = useMemo(() => lookToon({ color: '#b85a3a' }), []);
  const doorM = useMemo(() => lookToon({ color: '#6a4a2a' }), []);
  const fenceM = useMemo(() => lookToon({ color: '#9a7a52' }), []);
  const glass = useMemo(() => new THREE.MeshBasicMaterial({ color: '#9ab8cc' }), []);
  return (<>
    <mesh material={wall} position={[7, 1.3, 4.22]}>
      <boxGeometry args={[3.0, 2.6, 0.15]} />
    </mesh>
    <mesh material={roof} position={[7, 2.85, 4.35]} rotation={[-0.45, 0, 0]}>
      <boxGeometry args={[3.4, 0.08, 1.2]} />
    </mesh>
    <mesh material={doorM} position={[7, 1.0, 4.32]}>
      <boxGeometry args={[0.62, 2.0, 0.06]} />
    </mesh>
    <mesh material={glass} position={[6.1, 1.55, 4.32]}>
      <boxGeometry args={[0.6, 0.7, 0.05]} />
    </mesh>
    <mesh material={fenceM} position={[6.1, 1.55, 4.3]}>
      <boxGeometry args={[0.72, 0.82, 0.04]} />
    </mesh>
    {/* pagar: rel + bilah, celah gapura x 6.55-7.45 */}
    {[0.5, 0.95].map((y) => (
      <mesh key={'r' + y} material={fenceM} position={[7, y, 5.2]}>
        <boxGeometry args={[3.0, 0.05, 0.04]} />
      </mesh>
    ))}
    {Array.from({ length: 11 }, (_, i) => {
      const x = 5.6 + i * 0.28;
      if (x > 6.5 && x < 7.5) return null;
      return (
        <mesh key={'s' + i} material={fenceM} position={[x, 0.5, 5.2]}>
          <boxGeometry args={[0.05, 1.0, 0.03]} />
        </mesh>
      );
    })}
    {[6.6, 7.4].map((x) => (
      <mesh key={'p' + x} material={fenceM} position={[x, 0.57, 5.2]}>
        <boxGeometry args={[0.1, 1.15, 0.1]} />
      </mesh>
    ))}
  </>);
};

// ---- gang rumah Pak Darmo (offset x -14): lantai kayu + dinding kayu +
// pintu + jendela hangat + tali simpul + lampu gantung ----
const Alley: React.FC = () => {
  const floorTex = useMemo(() => { const t = drawWood('#8a6b46', { planks: 5, seed: 5 }); t.repeat.set(3, 3); return t; }, []);
  const wall = useMemo(() => lookToon({ color: '#9a7a52' }), []);
  const seam = useMemo(() => lookToon({ color: '#6a4a2a' }), []);
  const doorM = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const lampShade = useMemo(() => lookToon({ color: '#2f6f53' }), []);
  const lampGlow = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffe28a', transparent: true, opacity: 0.9 }), []);
  const winGlow = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd890' }), []);
  const ropeM = useMemo(() => lookToon({ color: '#c8b088' }), []);
  const knotM = useMemo(() => lookToon({ color: '#a8885a' }), []);
  const knots = useMemo(() => {
    let seed = 11;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    return Array.from({ length: 22 }, (_, i) => {
      const x = ROPE_X[0] + (ROPE_X[1] - ROPE_X[0]) * (i / 21) + (rnd() - 0.5) * 0.03;
      return { x, y: ROPE_Y + (rnd() - 0.5) * 0.03, r: 0.018 + rnd() * 0.008 };
    });
  }, []);
  return (<>
    <mesh material={lookToon({ color: '#ffffff', map: floorTex })} rotation={[-Math.PI / 2, 0, 0]} position={[-14, 0, 7.5]} receiveShadow>
      <planeGeometry args={[7, 5.5]} />
    </mesh>
    <mesh material={wall} position={[-14, 1.6, 5]}>
      <boxGeometry args={[7, 3.2, 0.1]} />
    </mesh>
    {[0.8, 1.6, 2.4].map((y) => (
      <mesh key={'seam' + y} material={seam} position={[-14, y, 5.06]}>
        <boxGeometry args={[7, 0.03, 0.01]} />
      </mesh>
    ))}
    <mesh material={doorM} position={[-14, 1.05, 5.06]}>
      <boxGeometry args={[0.7, 2.1, 0.06]} />
    </mesh>
    <mesh material={winGlow} position={[-12.5, 1.6, 5.06]}>
      <boxGeometry args={[0.6, 0.6, 0.04]} />
    </mesh>
    {/* lampu gantung hangat */}
    <mesh material={lampShade} position={[-14, 2.45, 7]}>
      <coneGeometry args={[0.32, 0.25, 16, 1, true]} />
    </mesh>
    <mesh material={lampGlow} position={[-14, 2.28, 7]}>
      <sphereGeometry args={[0.09, 12, 8]} />
    </mesh>
    {/* tali simpul: garis + 22 simpul */}
    <Tube a={[ROPE_X[0], ROPE_Y, 5.12]} b={[ROPE_X[1], ROPE_Y, 5.12]} r={0.008} mat={ropeM} />
    {knots.map((k, i) => (
      <mesh key={i} material={knotM} position={[k.x, k.y, 5.12]}>
        <sphereGeometry args={[k.r, 8, 8]} />
      </mesh>
    ))}
  </>);
};

// ---- ikatan sapu lidi (beberapa silinder tipis + ikat pinggang) ----
const BroomBundle: React.FC<{ pos: V3; ry?: number; tilt?: number; lying?: boolean }> = ({ pos, ry = 0, tilt = 0, lying = false }) => {
  const straw = useMemo(() => lookToon({ color: '#c8a86a' }), []);
  const straw2 = useMemo(() => lookToon({ color: '#b89a5a' }), []);
  const tie = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  return (
    <group position={pos} rotation={[lying ? Math.PI / 2 - 0.06 : tilt, ry, lying ? 0 : 0]}>
      {[-0.03, 0, 0.03].map((dx, i) => (
        <mesh key={i} material={i % 2 ? straw2 : straw} position={[dx, 0.35, 0]} rotation={[0, 0, dx * 2]}>
          <cylinderGeometry args={[0.02, 0.035, 0.75, 6]} />
        </mesh>
      ))}
      <mesh material={tie} position={[0, 0.55, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 0.05, 8]} />
      </mesh>
      <mesh material={tie} position={[0, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.05, 8]} />
      </mesh>
    </group>
  );
};

// ---- rak payung (rangka + 5 payung terlipat + payung tua terbuka di atas + papan) ----
const Rack: React.FC<{ taken: boolean }> = ({ taken }) => {
  const frame = useMemo(() => lookToon({ color: '#6a4a2a' }), []);
  const signTex = useMemo(() => titleTexture('PAKAI SAJA. KEMBALIKAN KALAU SEMPAT.'), []);
  const slots = [-3.7, -3.45, -3.2, -2.95, -2.7];
  return (<>
    {[[-3.85, 7.5], [-2.55, 7.5]].map(([x, z]) => (
      <mesh key={x} material={frame} position={[x, 1.15, z]}>
        <boxGeometry args={[0.06, 2.3, 0.06]} />
      </mesh>
    ))}
    {[0.9, 1.5].map((y) => (
      <mesh key={'bar' + y} material={frame} position={[-3.2, y, 7.5]}>
        <boxGeometry args={[1.36, 0.05, 0.05]} />
      </mesh>
    ))}
    {slots.map((x, i) => (taken && i === 2 ? null : (
      <UmbrellaFolded key={x} pos={[x, 1.5, 7.5]} color="#f6c90e" />
    )))}
    {/* payung kuning TUA Raka di rak paling atas (terbuka, pudar, miring) */}
    <UmbrellaOpen pos={[-2.75, 1.5, 7.5]} tilt={[0.1, 0, 0.22]} color="#cbb54a" />
    {/* papan: "Pakai saja. Kembalikan kalau sempat." (w 0.9 — w 1.3
        terpotong tepi frame WS s9a; teks tetap terbaca di CU s10) */}
    <mesh position={[-3.7, 1.85, 7.5]}>
      <planeGeometry args={[0.9, 0.9 * 160 / 1024]} />
      <meshBasicMaterial map={signTex} transparent depthWrite={false} />
    </mesh>
  </>);
};

export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const isAlley = ['s7a', 's7b', 's8a', 's8d'].includes(name);
  const caneMat = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  return (<>
    {!isAlley && (<>
      <Town tod={tod} />
      <Halte nice={st.fx.rack} />
      <House />
      {st.fx.rain && <Rain lf={lf} />}
      {st.fx.brooms && (<>
        <BroomBundle pos={[-5.3, 0, 7.62]} ry={0.3} tilt={0.25} />
        <BroomBundle pos={[-4.0, 0.05, 7.9]} ry={0.5} lying />
      </>)}
      {st.fx.wetBrooms && (<>
        <BroomBundle pos={[-4.2, 0.05, 7.85]} ry={0.5} lying />
        <BroomBundle pos={[-5.0, 0.05, 7.95]} ry={-0.4} lying />
      </>)}
      {st.fx.umbrella === 'fence' && (
        <UmbrellaFolded pos={FENCE_UMB} tilt={[0, 0, 0.08]} color={umbCol(st.fx.umbrellaFade)} />
      )}
      {st.fx.cane === 'lean' && (
        <Tube a={[7.35, 0.95, 5.3]} b={[7.15, 0, 5.45]} r={0.015} mat={caneMat} />
      )}
      {st.fx.rack && <Rack taken={st.fx.rackTaken} />}
      {st.fx.title && name === 's1' && <TitleCard text={st.fx.title} pos={[0.5, 1.5, 6.9]} w={1.4} />}
      {st.fx.title && name === 's4a' && <TitleCard text={st.fx.title} pos={[7, 1.5, 6.5]} w={1.2} />}
      {st.fx.title && name === 's9a' && <TitleCard text={st.fx.title} pos={[-3.8, 1.9, 7.0]} w={1.0} />}
    </>)}
    {isAlley && <Alley />}
  </>);
};

export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const caneMat = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];
  const camDir = (p: THREE.Vector3) => {
    const d = new THREE.Vector3(cam.x - p.x, 0, cam.z - p.z).normalize();
    return d;
  };

  // Payung terbuka di atas kepala Pak Darmo (s2c/s5a/s5b/s5c).
  if (st.fx.umbrella === 'darmo') {
    const d = find('pakdarmo');
    if (d) {
      const top = d.pts.top;
      out.push(<UmbrellaOpen key="umbD" pos={[top.x, top.y + 0.1, top.z]} tilt={[0.1, 0, 0.14]} color={umbCol(st.fx.umbrellaFade)} />);
    }
  }
  // Payung terlipat di tangan (s6b/s8d Raka, s8b Darmo, s9b murid).
  if (st.fx.umbrella === 'hand' && st.fx.umbrellaWho) {
    const w = find(st.fx.umbrellaWho);
    if (w) {
      const h = w.pts.handR;
      out.push(<UmbrellaFolded key="umbH" pos={[h.x, h.y + 0.05, h.z]} tilt={[0, 0, 0.1]} color={umbCol(st.fx.umbrellaFade)} />);
    }
  }
  // Sapu lidi di pelukan Pak Darmo (duduk, idle): pusat ikatan di tengah
  // kedua tangan (geometri ikatan 0..0,75 -> grup di my-0,35), didorong
  // sedikit ke arah kamera supaya tidak tenggelam di badan.
  if (st.fx.brooms) {
    const d = find('pakdarmo');
    if (d && d.p.act !== 'walk') {
      const mx = (d.pts.handL.x + d.pts.handR.x) / 2, my = (d.pts.handL.y + d.pts.handR.y) / 2, mz = (d.pts.handL.z + d.pts.handR.z) / 2;
      const dir = camDir(new THREE.Vector3(mx, my, mz));
      out.push(<BroomBundle key="broomH" pos={[mx + dir.x * 0.1, my - 0.35, mz + dir.z * 0.1]} ry={0.15} tilt={0.12} />);
    }
  }
  // Tongkat di tangan Pak Darmo (s8b jalan): dari tangan kanan ke tanah.
  if (st.fx.cane === 'hand') {
    const d = find('pakdarmo');
    if (d) {
      const h = d.pts.handR;
      out.push(<Tube key="cane" a={[h.x, h.y, h.z]} b={[h.x + 0.05, 0, h.z + 0.02]} r={0.015} mat={caneMat} />);
    }
  }
  // Sepeda: mengikuti rider (act push) atau parkir di fx.bikePos.
  if (st.fx.bike === 'rider') {
    const rider = find('kidraka12') ?? find('teenraka') ?? find('raka-sma');
    if (rider) {
      const handMid: V3 = [
        (rider.pts.handL.x + rider.pts.handR.x) / 2,
        (rider.pts.handL.y + rider.pts.handR.y) / 2,
        (rider.pts.handL.z + rider.pts.handR.z) / 2,
      ];
      out.push(<Bicycle key="bike" hip={[rider.pts.hips.x, rider.pts.hips.y, rider.pts.hips.z]} hand={handMid} ry={st.fx.bikeRy} col={st.fx.bikeCol} />);
    }
  }
  if (st.fx.bike === 'parked') {
    // Tanpa rider: proporsi tetap anak (sadel 0.32, setang 0.55).
    out.push(<Bicycle key="bikeP" hip={[st.fx.bikePos[0], 0.32, st.fx.bikePos[2]]} hand={[st.fx.bikePos[0] + 0.34, 0.55, st.fx.bikePos[2]]} ry={st.fx.bikeRy} col={st.fx.bikeCol} />);
  }
  return <>{out}</>;
};
