// "Ojol Malaikat" — set (gerbang sekolah x 0 + rumah x -14 + aula x +14,
// dibangun dari primitif kit). TIDAK ada aset luar.
// GERBANG: aspal + fasad jauh + tiang gerbang + atap peneduh + motor tua Ayah
// (bodi + 2 roda + lampu). Hujan = grade malam + SFX (tanpa partikel).
// RUMAH: lantai kayu + dinding + meja makan + tong sampah (jaket oranye
// terlipat) + bangku pos ronda + piring nasi + tas kerja + gelas air + botol bensin.
// AULA: lantai + panggung + layar besar ("OJOL MALAIKAT" viral s5,
// foto helm berstiker bintang s9).
// Stiker bintang kuning di sisi helm: plane kecil di kepala ayahojol
// (SetAfter, pola nameTag pesan / celemek roti).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  MOTOR_POS, GATE_L, GATE_R, SHELTER, TABLE_HOME, TRASH_POS,
  BENCH_RT, SCREEN_AULA, STAGE_AULA, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/15_ojol_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- tekstur kanvas (pola jam/pesan/roti) ----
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
    g.font = '900 64px "Archivo Black", Impact, sans-serif';
    const words = text.split(' ');
    let line1 = '', line2 = '';
    for (const w of words) {
      if (g.measureText(line1 + ' ' + w).width < 950) line1 += (line1 ? ' ' : '') + w;
      else line2 += (line2 ? ' ' : '') + w;
    }
    g.lineWidth = 12;
    g.strokeText(line1, 512, 52); g.fillStyle = '#fff'; g.fillText(line1, 512, 52);
    g.strokeText(line2, 512, 116); g.fillText(line2, 512, 116);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Layar besar aula s5: video viral "OJOL MALAIKAT" di tengah hujan.
function screenViralTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 576;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1e3a5f'; g.fillRect(0, 0, 1024, 576);
  g.fillStyle = '#2e5a8a'; g.fillRect(0, 380, 1024, 196);
  g.fillStyle = '#e07830'; g.fillRect(420, 240, 184, 150); // jaket oranye
  g.fillStyle = '#1c1c1e'; g.beginPath(); g.arc(512, 200, 62, 0, Math.PI * 2); g.fill(); // helm
  g.fillStyle = '#ffd25e'; // bintang kuning di helm
  g.beginPath(); g.arc(560, 180, 18, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 84px "Archivo Black", Impact, sans-serif';
  g.fillText('OJOL MALAIKAT', 512, 470);
  g.font = '700 44px system-ui, sans-serif';
  g.fillStyle = '#ffd25e';
  g.fillText('2,4 jt ditonton', 512, 530);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Layar besar aula s9: foto helm berstiker bintang (presentasi Raka).
function screenHelmetTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 576;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 1024, 576);
  g.fillStyle = '#1c1c1e'; g.beginPath(); g.arc(512, 260, 150, 0, Math.PI * 2); g.fill(); // helm besar
  g.fillStyle = '#ffd25e'; // bintang kuning pudar
  g.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
    const x = 600 + 55 * Math.cos(a), y = 220 + 55 * Math.sin(a);
    if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.closePath(); g.fill();
  g.fillStyle = '#2a2018'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 76px "Archivo Black", Impact, sans-serif';
  g.fillText('SOSOK INSPIRATIF', 512, 480);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Ponsel di meja warung s8b: video viral + komentar teratas "Pahlawan!"
function phoneTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#1e3a5f'; g.fillRect(0, 0, 360, 300);
  g.fillStyle = '#e07830'; g.fillRect(130, 120, 100, 90);
  g.fillStyle = '#1c1c1e'; g.beginPath(); g.arc(180, 90, 34, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 34px system-ui, sans-serif';
  g.fillText('Komentar teratas:', 24, 350);
  g.fillStyle = '#ffd25e'; g.font = '900 44px system-ui, sans-serif';
  g.fillText('Pahlawan!', 24, 410);
  g.fillStyle = '#f8f4ea'; g.font = '600 30px system-ui, sans-serif';
  g.fillText('12 rb suka', 24, 470);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Bintang kuning kecil (stiker helm) — digambar sebagai bintang 5 sudut.
function starTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 128, 128);
  g.fillStyle = '#ffd25e';
  g.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
    const x = 64 + 52 * Math.cos(a), y = 64 + 52 * Math.sin(a);
    if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.closePath(); g.fill();
  g.strokeStyle = '#8a6b2a'; g.lineWidth = 4; g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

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

// ---- motor tua: bodi + jok + 2 roda + lampu depan ----
const Motor: React.FC<{ pos: V3; ry?: number }> = ({ pos, ry = 0 }) => {
  const body = useMemo(() => lookToon({ color: '#3a3a40' }), []);
  const seat = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
  const tire = useMemo(() => lookToon({ color: '#141416' }), []);
  const lamp = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd25e' }), []);
  return (
    <group position={pos} rotation={[0, ry, 0]}>
      <mesh material={body} position={[0, 0.45, 0]}>
        <boxGeometry args={[0.32, 0.28, 1.15]} />
      </mesh>
      <mesh material={seat} position={[0, 0.62, 0.25]}>
        <boxGeometry args={[0.28, 0.08, 0.5]} />
      </mesh>
      <mesh material={tire} position={[0, 0.22, -0.55]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.22, 0.22, 0.09, 16]} />
      </mesh>
      <mesh material={tire} position={[0, 0.22, 0.55]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.22, 0.22, 0.09, 16]} />
      </mesh>
      <mesh material={lamp} position={[0, 0.5, -0.62]}>
        <boxGeometry args={[0.16, 0.12, 0.04]} />
      </mesh>
      {/* setang */}
      <mesh material={body} position={[0, 0.72, -0.5]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 0.5, 8]} />
      </mesh>
    </group>
  );
};

// ---- meja: papan + 4 kaki (pola pemenang Desk) ----
const Desk: React.FC<{ pos: V3; w?: number; d?: number }> = ({ pos, w = 1.2, d = 0.6 }) => {
  const wood = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos}>
      <mesh material={wood} position={[0, 0.72, 0]}>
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

// ---- bangku pos ronda: papan + kaki ----
const Bench: React.FC<{ pos: V3 }> = ({ pos }) => {
  const wood = useMemo(() => lookToon({ color: '#7a5a3a' }), []);
  return (
    <group position={pos}>
      <mesh material={wood} position={[0, 0.42, 0]}>
        <boxGeometry args={[1.6, 0.08, 0.45]} />
      </mesh>
      {[[-0.7, 0], [0.7, 0]].map(([dx]) => (
        <mesh key={dx} material={wood} position={[dx, 0.21, 0]}>
          <boxGeometry args={[0.08, 0.42, 0.4]} />
        </mesh>
      ))}
    </group>
  );
};

// ---- SetBefore (ruang + set dressing per adegan) ----
export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const floorWood = useMemo(() => lookToon({ color: '#c4a070' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const wallDark = useMemo(() => lookToon({ color: '#3a4148' }), []);
  const asphaltMat = useMemo(() => lookToon({ color: '#2e3440' }), []);
  const aulaFloor = useMemo(() => lookToon({ color: '#8a6a4a' }), []);
  const postMat = useMemo(() => lookToon({ color: '#4a4a48' }), []);
  const roofMat = useMemo(() => lookToon({ color: '#2f6f73' }), []);
  const stageMat = useMemo(() => lookToon({ color: '#6b4a2a' }), []);
  const trashMat = useMemo(() => lookToon({ color: '#5a5a5a' }), []);
  const jacketMat = useMemo(() => lookToon({ color: '#e07830' }), []);
  const plateMat = useMemo(() => lookToon({ color: '#f8f4ea' }), []);
  const riceMat = useMemo(() => lookToon({ color: '#fff8e8' }), []);
  const bagMat = useMemo(() => lookToon({ color: '#3a3a40' }), []);
  const greyJacketMat = useMemo(() => lookToon({ color: '#6e7280' }), []);
  const bottleMat = useMemo(() => lookToon({ color: '#2f6f3a' }), []);
  const glassMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#cfe8f2', transparent: true, opacity: 0.7 }), []);
  const screenViralTex = useMemo(() => screenViralTexture(), []);
  const screenHelmetTex = useMemo(() => screenHelmetTexture(), []);
  const phoneTex = useMemo(() => phoneTexture(), []);
  const screenViralMat = useMemo(() => new THREE.MeshBasicMaterial({ map: screenViralTex }), [screenViralTex]);
  const screenHelmetMat = useMemo(() => new THREE.MeshBasicMaterial({ map: screenHelmetTex }), [screenHelmetTex]);
  const phoneMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneTex }), [phoneTex]);

  const isGate = name === 's1' || name === 's2' || name === 's6' || name === 's7a' || name === 's7b' || name === 's10';
  const isHome = name === 's3' || name === 's4' || name === 's8a' || name === 's8b';
  const isAula = name === 's5' || name === 's9';

  return (
    <group>
      {/* ============ GERBANG SEKOLAH (x 0, TERBUKA) ============ */}
      {isGate && (
        <group>
          <mesh material={asphaltMat} position={[0, 0, 9]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 8]} />
          </mesh>
          {/* fasad jauh (mesh saja, tanpa solid — kamera s1 az 180 ada di sisi -z) */}
          <mesh material={wallDark} position={[0, 1.9, 12.5]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* tiang gerbang */}
          <mesh material={postMat} position={[GATE_L[0], 1.1, GATE_L[2]]}>
            <boxGeometry args={[0.25, 2.2, 0.25]} />
          </mesh>
          <mesh material={postMat} position={[GATE_R[0], 1.1, GATE_R[2]]}>
            <boxGeometry args={[0.25, 2.2, 0.25]} />
          </mesh>
          {/* atap peneduh (s6/s10) */}
          {(name === 's6' || name === 's10') && (
            <mesh material={roofMat} position={[SHELTER[0], 2.4, SHELTER[2]]} rotation={[0.12, 0, 0]}>
              <boxGeometry args={[2.2, 0.08, 1.4]} />
            </mesh>
          )}
          {/* motor tua Ayah (s6: baru muncul lf>=90 saat motor tiba) */}
          {st.fx.motor && <Motor pos={MOTOR_POS} ry={Math.PI / 2} />}
        </group>
      )}

      {/* ============ RUMAH (x -14, INTERIOR) ============ */}
      {isHome && (
        <group>
          <mesh material={floorWood} position={[-14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[-14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* meja makan */}
          <Desk pos={TABLE_HOME} w={1.2} d={0.6} />
          {/* tong sampah + jaket oranye terlipat (s3) */}
          {st.fx.trashJacket && (
            <group>
              <mesh material={trashMat} position={[TRASH_POS[0], 0.3, TRASH_POS[2]]}>
                <cylinderGeometry args={[0.28, 0.24, 0.6, 14]} />
              </mesh>
              <mesh material={jacketMat} position={[TRASH_POS[0], 0.66, TRASH_POS[2]]} rotation={[0, 0.4, 0]}>
                <boxGeometry args={[0.4, 0.12, 0.3]} />
              </mesh>
            </group>
          )}
          {/* piring nasi tak tersentuh + tas kerja terbuka (s4) */}
          {st.fx.plateUntouched && (
            <group>
              <mesh material={plateMat} position={[-13.8, 0.77, 8.0]}>
                <cylinderGeometry args={[0.14, 0.14, 0.03, 18]} />
              </mesh>
              <mesh material={riceMat} position={[-13.8, 0.8, 8.0]}>
                <boxGeometry args={[0.16, 0.05, 0.12]} />
              </mesh>
            </group>
          )}
          {st.fx.workBag && (
            <group>
              <mesh material={bagMat} position={[-13.1, 0.82, 8.1]} rotation={[0, 0.3, 0]}>
                <boxGeometry args={[0.4, 0.14, 0.28]} />
              </mesh>
              <mesh material={greyJacketMat} position={[-13.1, 0.92, 8.1]} rotation={[0, 0.3, 0]}>
                <boxGeometry args={[0.3, 0.06, 0.22]} />
              </mesh>
              <mesh material={bottleMat} position={[-12.9, 0.85, 7.8]}>
                <boxGeometry args={[0.08, 0.16, 0.08]} />
              </mesh>
            </group>
          )}
          {/* bangku pos ronda (s8a) */}
          {st.fx.bench && <Bench pos={BENCH_RT} />}
          {/* warung flashback: gelas air putih + botol bensin + ponsel (s8b) */}
          {st.fx.warungGlass && (
            <group>
              <mesh material={glassMat} position={[-13.8, 0.82, 8.0]}>
                <cylinderGeometry args={[0.06, 0.05, 0.12, 12]} />
              </mesh>
              <mesh material={bottleMat} position={[-13.1, 0.85, 8.1]}>
                <boxGeometry args={[0.08, 0.16, 0.08]} />
              </mesh>
              <mesh material={phoneMat} position={[-13.5, 0.78, 7.6]} rotation={[-Math.PI / 2, 0, 0.2]}>
                <planeGeometry args={[0.22, 0.4]} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* ============ AULA (x +14) ============ */}
      {isAula && (
        <group>
          <mesh material={aulaFloor} position={[14, 0, 9]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 8]} />
          </mesh>
          <mesh material={wallMat} position={[14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* panggung */}
          <mesh material={stageMat} position={[STAGE_AULA[0], 0.1, STAGE_AULA[2]]}>
            <boxGeometry args={[3.2, 0.2, 1.6]} />
          </mesh>
          {/* layar besar */}
          {st.fx.screenViral && (
            <mesh material={screenViralMat} position={[SCREEN_AULA[0], SCREEN_AULA[1], SCREEN_AULA[2]]}>
              <planeGeometry args={[2.4, 1.35]} />
            </mesh>
          )}
          {st.fx.screenHelmet && (
            <mesh material={screenHelmetMat} position={[SCREEN_AULA[0], SCREEN_AULA[1], SCREEN_AULA[2]]}>
              <planeGeometry args={[2.4, 1.35]} />
            </mesh>
          )}
        </group>
      )}

      {/* judul layar — kartu single-sided: ry=π untuk kamera az 180 (s1) */}
      {st.fx.title === 'OJOL GRATIS. SIAPA DIA?' && (
        <TitleCard text="OJOL GRATIS. SIAPA DIA?" pos={[0, 2.05, 7.2]} w={1.6} ry={Math.PI} />
      )}
      {st.fx.title === 'AYAH BERHENTI NGOJOL?' && (
        <TitleCard text="AYAH BERHENTI NGOJOL?" pos={[-14, 2.05, 7.4]} w={1.6} />
      )}
      {st.fx.title === 'SULTAN NYAMAR?' && (
        <TitleCard text="SULTAN NYAMAR?" pos={[14, 2.05, 7.0]} w={1.4} />
      )}
      {st.fx.title === 'AYAHKU SENDIRI.' && (
        <TitleCard text="AYAHKU SENDIRI." pos={[-0.6, 1.8, 7.2]} w={1.4} ry={Math.PI / 2} />
      )}
      {/* CTA s10: 4 kartu pendek (pola pesan s10) — ry=π karena kamera s10 az 180 */}
      {st.fx.cta && (<>
        <TitleCard text="PERNAH MALU SAMA" pos={[-0.5, 1.35, 7.4]} w={1.0} ry={Math.PI} />
        <TitleCard text="ORANG TUAMU?" pos={[-0.5, 1.2, 7.4]} w={1.0} ry={Math.PI} />
        <TitleCard text="MAU BILANG APA KE" pos={[-0.5, 1.05, 7.4]} w={1.0} ry={Math.PI} />
        <TitleCard text="MEREKA SEKARANG?" pos={[-0.5, 0.9, 7.4]} w={1.0} ry={Math.PI} />
      </>)}
    </group>
  );
};

// ---- SetAfter (prop melekat pada aktor: stiker bintang helm) ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat).
  const starTex = useMemo(() => starTexture(), []);
  const starMat = useMemo(() => new THREE.MeshBasicMaterial({ map: starTex, transparent: true }), [starTex]);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];
  const camDir = (p: THREE.Vector3) => new THREE.Vector3(cam.x - p.x, 0, cam.z - p.z).normalize();
  const ryOf = (p: THREE.Vector3) => Math.atan2(cam.x - p.x, cam.z - p.z);

  // Stiker bintang kuning pudar di sisi kiri helm ayahojol (s1/s2/s6/s7a/s7b/s10).
  if (st.fx.helmetStar) {
    const w = find('ayahojol');
    if (w) {
      const h = w.pts.head;
      const dir = camDir(h);
      out.push(
        <mesh key="helmetStar" material={starMat} position={[h.x + dir.x * 0.16, h.y + 0.05, h.z + dir.z * 0.16]} rotation={[0, ryOf(h), 0]}>
          <planeGeometry args={[0.12, 0.12]} />
        </mesh>,
      );
    }
  }
  return <>{out}</>;
};
