// "Pencuri Roti" — set (toko roti x 0 + jalan kampung x -14 + kolong jembatan
// x +14, dibangun dari primitif kit). TIDAK ada aset luar.
// TOKO: lantai kayu + dinding papan + pintu belakang (selalu dibiarkan terbuka
// sejengkal — celah cahaya kuning di lantai) + oven + meja nampan roti sobek
// cokelat + counter depan + papan nama "ROTI RAKA" (huruf lama "...RUN" samar;
// s9 jadi "ROTI HARUN & RAKA").
// JALAN: aspal gelap + lampu jalan + tiang listrik (kabut = grade malam).
// JEMBATAN: lantai beton gelap + tiang beton + api kaleng + kardus + peti kayu
// + buku catatan + air sungai di belakang.
// Roti sobek cokelat: geometri (kotak cokelat + atas lebih terang). Buku
// catatan: tekstur kanvas ("Utang ke Toko Raka: roti ke-1... roti ke-21" +
// koin). Celemek "HARUN": plane kecil di dada Harun (pola nameTag pesan).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  DOOR_BACK, SIGN_ROTI, OVEN_POS, TRAY_TABLE, COUNTER_SHOP,
  LAMP_STREET, POLE_STREET, FIRE_CAN, PILLAR_L, PILLAR_R,
  CARDBOARD, CRATE_BOOK, BOOK_CU, PLATE_DOOR, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/11_roti_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- tekstur kanvas (pola jam/pesan) ----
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

// Papan nama toko: "ROTI RAKA" + huruf lama samar "...RUN" di bawah cat baru.
function signTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#5a3d24'; g.fillRect(0, 0, 1024, 384);
  g.strokeStyle = '#f2b234'; g.lineWidth = 10; g.strokeRect(12, 12, 1000, 360);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 130px "Archivo Black", Impact, sans-serif';
  g.fillText('ROTI RAKA', 512, 150);
  g.fillStyle = 'rgba(248,244,234,0.28)';
  g.font = '900 90px "Archivo Black", Impact, sans-serif';
  g.fillText('...RUN', 512, 300);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Papan nama baru s9: "ROTI HARUN & RAKA".
function signNewTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#5a3d24'; g.fillRect(0, 0, 1024, 384);
  g.strokeStyle = '#f2b234'; g.lineWidth = 10; g.strokeRect(12, 12, 1000, 360);
  g.fillStyle = '#ffd25e'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 100px "Archivo Black", Impact, sans-serif';
  g.fillText('ROTI HARUN', 512, 130);
  g.fillStyle = '#f8f4ea';
  g.font = '900 100px "Archivo Black", Impact, sans-serif';
  g.fillText('& RAKA', 512, 260);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Buku catatan terbuka (s8a CU): halaman utang roti + koin ditempel.
function bookTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = '#6b4a2a'; g.fillRect(0, 0, 720, 480);
  g.fillStyle = '#f2e8c8'; g.fillRect(24, 24, 672, 432);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(360, 24); g.lineTo(360, 456); g.stroke();
  g.fillStyle = '#2a2018'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 34px system-ui, sans-serif';
  g.fillText('Utang ke Toko Raka:', 48, 70);
  g.font = '600 30px system-ui, sans-serif';
  const rows = ['roti ke-1', 'roti ke-2', 'roti ke-7', 'roti ke-19', 'roti ke-21'];
  rows.forEach((r, i) => {
    g.fillText(r, 48, 120 + i * 52);
    // koin kecil ditempel selotip di samping baris
    g.fillStyle = '#d8b040';
    g.beginPath(); g.arc(300, 120 + i * 52, 14, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#8a6b2a'; g.lineWidth = 2;
    g.beginPath(); g.arc(300, 120 + i * 52, 14, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#2a2018';
  });
  g.fillStyle = '#c8432a'; g.font = '900 64px system-ui, sans-serif';
  g.fillText('LUNAS.', 400, 380);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Kertas kecil s10: "Ambil saja."
function noteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 200;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 360, 200);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 4; g.strokeRect(4, 4, 352, 192);
  g.fillStyle = '#2a2018'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 52px system-ui, sans-serif';
  g.fillText('Ambil saja.', 180, 100);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Sulaman celemek Harun: "HARUN".
function apronNameTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 96;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e8ddc2'; g.fillRect(0, 0, 256, 96);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 4; g.strokeRect(2, 2, 252, 92);
  g.fillStyle = '#6b4a2a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 44px system-ui, sans-serif';
  g.fillText('HARUN', 128, 50);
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

// ---- roti sobek cokelat: kotak cokelat + atas lebih terang ----
const Bread: React.FC<{ pos: V3; s?: number; ry?: number }> = ({ pos, s = 1, ry = 0 }) => {
  const crust = useMemo(() => lookToon({ color: '#8a5a2a' }), []);
  const top = useMemo(() => lookToon({ color: '#c89a5a' }), []);
  return (
    <group position={pos} rotation={[0, ry, 0]} scale={[s, s, s]}>
      <mesh material={crust} position={[0, 0, 0]}>
        <boxGeometry args={[0.28, 0.1, 0.18]} />
      </mesh>
      <mesh material={top} position={[0, 0.06, 0]}>
        <boxGeometry args={[0.24, 0.04, 0.14]} />
      </mesh>
    </group>
  );
};

// ---- nampan: papan datar + roti-roti di atasnya ----
const Tray: React.FC<{ pos: V3; n?: number }> = ({ pos, n = 3 }) => {
  const trayMat = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const spots: [number, number][] = [[-0.3, 0], [0, 0.05], [0.3, -0.02]];
  return (
    <group position={pos}>
      <mesh material={trayMat} position={[0, 0, 0]}>
        <boxGeometry args={[0.9, 0.04, 0.5]} />
      </mesh>
      {spots.slice(0, n).map(([dx, dz], i) => (
        <Bread key={i} pos={[dx, 0.07, dz]} ry={i * 0.4} />
      ))}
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

// ---- SetBefore (ruang + set dressing per adegan) ----
export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const floorMat = useMemo(() => lookToon({ color: '#c4a070' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const wallDark = useMemo(() => lookToon({ color: '#3a4148' }), []);
  const asphaltMat = useMemo(() => lookToon({ color: '#2e3440' }), []);
  const concreteMat = useMemo(() => lookToon({ color: '#4a4a48' }), []);
  const doorMat = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const ovenMat = useMemo(() => lookToon({ color: '#3a3230' }), []);
  const ovenGlowMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ff7a1a' }), []);
  const gapMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd25e', transparent: true, opacity: 0.55 }), []);
  const counterMat = useMemo(() => lookToon({ color: '#7a5a3a' }), []);
  const postMat = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
  const lampMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd25e' }), []);
  const canMat = useMemo(() => lookToon({ color: '#5a5a5a' }), []);
  const flameMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ff8c1a' }), []);
  const cardMat = useMemo(() => lookToon({ color: '#b89a6a' }), []);
  const crateMat = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  const bookMat = useMemo(() => lookToon({ color: '#6b4a2a' }), []);
  const plateMat = useMemo(() => lookToon({ color: '#f8f4ea' }), []);
  const stoolMat = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const waterMat = useMemo(() => lookToon({ color: '#1e3a5f' }), []);
  const signTex = useMemo(() => signTexture(), []);
  const signNewTex = useMemo(() => signNewTexture(), []);
  const bookTex = useMemo(() => bookTexture(), []);
  const noteTex = useMemo(() => noteTexture(), []);
  const signMat = useMemo(() => new THREE.MeshBasicMaterial({ map: signTex }), [signTex]);
  const signNewMat = useMemo(() => new THREE.MeshBasicMaterial({ map: signNewTex }), [signNewTex]);
  const bookMat2 = useMemo(() => new THREE.MeshBasicMaterial({ map: bookTex }), [bookTex]);
  const noteMat = useMemo(() => new THREE.MeshBasicMaterial({ map: noteTex }), [noteTex]);

  const isToko = name === 's1' || name === 's2' || name === 's3a' || name === 's3b' ||
    name === 's6b' || name === 's8b' || name === 's9' || name === 's10';
  const isStreet = name === 's4';
  const isBridge = name === 's5' || name === 's6a' || name === 's7' || name === 's8a';

  // s3b: roti berkurang seiring montase (potongan ketiga: 2 roti)
  const trayN = name === 's3b' ? (lf < 55 ? 3 : 2) : 3;

  return (
    <group>
      {/* ============ TOKO (x 0) ============ */}
      {isToko && (
        <group>
          <mesh material={floorMat} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[0, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* papan nama di atas pintu belakang (z 5.34 = di depan muka dinding) */}
          <mesh material={st.fx.signNew ? signNewMat : signMat} position={[SIGN_ROTI[0], SIGN_ROTI[1], SIGN_ROTI[2]]}>
            <planeGeometry args={[1.6, 0.6]} />
          </mesh>
          {/* pintu belakang: tertutup / terbuka sejengkal */}
          {st.fx.doorAjar ? (
            <group>
              <mesh material={doorMat} position={[-2.0, 1.1, 5.55]} rotation={[0, 0.6, 0]}>
                <boxGeometry args={[1.0, 2.2, 0.08]} />
              </mesh>
              {/* celah cahaya kuning jatuh ke lantai */}
              <mesh material={gapMat} position={[-1.5, 0.01, 6.1]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.5, 1.2]} />
              </mesh>
            </group>
          ) : (
            <mesh material={doorMat} position={[DOOR_BACK[0], DOOR_BACK[1], DOOR_BACK[2]]}>
              <boxGeometry args={[1.0, 2.2, 0.08]} />
            </mesh>
          )}
          {/* oven dapur + jendela api oranye */}
          <mesh material={ovenMat} position={[OVEN_POS[0], 0.6, OVEN_POS[2]]}>
            <boxGeometry args={[1.2, 1.2, 0.6]} />
          </mesh>
          <mesh material={ovenGlowMat} position={[OVEN_POS[0], 0.6, 5.66]}>
            <planeGeometry args={[0.7, 0.4]} />
          </mesh>
          {/* meja nampan roti */}
          <Desk pos={TRAY_TABLE} w={1.2} d={0.6} />
          <Tray pos={[TRAY_TABLE[0], 0.77, TRAY_TABLE[2]]} n={trayN} />
          {/* counter toko depan (hanya s3a — di beat lain counter menutupi
              Tole/Raka/piring dari kamera) */}
          {name === 's3a' && (
            <mesh material={counterMat} position={[COUNTER_SHOP[0], 0.45, COUNTER_SHOP[2]]}>
              <boxGeometry args={[1.6, 0.9, 0.6]} />
            </mesh>
          )}
          {/* piring roti + kertas "Ambil saja." (s10) */}
          {st.fx.plateNote && (
            <group>
              <mesh material={stoolMat} position={[-1.0, 0.15, 6.6]}>
                <boxGeometry args={[0.5, 0.3, 0.5]} />
              </mesh>
              <mesh material={plateMat} position={[PLATE_DOOR[0], PLATE_DOOR[1], PLATE_DOOR[2]]}>
                <cylinderGeometry args={[0.16, 0.16, 0.03, 20]} />
              </mesh>
              <Bread pos={[-1.0, 0.4, 6.6]} />
              <mesh material={noteMat} position={[-1.0, 0.62, 6.6]}>
                <planeGeometry args={[0.36, 0.2]} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* ============ JALAN KAMPUNG (x -14, malam berkabut) ============ */}
      {/* TANPA dinding belakang z 5: kamera s4/s5 az 180 ada di sisi -z, dinding
          di sana akan menutupi semua subjek. Latar belakang = fasad jauh z 12.5. */}
      {isStreet && (
        <group>
          <mesh material={asphaltMat} position={[-14, 0, 9]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 8]} />
          </mesh>
          <mesh material={wallDark} position={[-14, 1.9, 12.5]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* lampu jalan */}
          <mesh material={postMat} position={[LAMP_STREET[0], 1.1, LAMP_STREET[2]]}>
            <cylinderGeometry args={[0.04, 0.04, 2.2, 8]} />
          </mesh>
          <mesh material={lampMat} position={[LAMP_STREET[0], 2.25, LAMP_STREET[2]]}>
            <boxGeometry args={[0.22, 0.18, 0.22]} />
          </mesh>
          {/* tiang listrik */}
          <mesh material={postMat} position={[POLE_STREET[0], 1.4, POLE_STREET[2]]}>
            <cylinderGeometry args={[0.05, 0.05, 2.8, 8]} />
          </mesh>
          <mesh material={postMat} position={[POLE_STREET[0], 2.6, POLE_STREET[2]]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.03, 0.03, 0.9, 8]} />
          </mesh>
        </group>
      )}

      {/* ============ KOLONG JEMBATAN (x +14) ============ */}
      {isBridge && (
        <group>
          <mesh material={concreteMat} position={[14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          {/* tiang beton */}
          <mesh material={concreteMat} position={[PILLAR_L[0], 1.5, PILLAR_L[2]]}>
            <boxGeometry args={[0.8, 3.0, 0.8]} />
          </mesh>
          <mesh material={concreteMat} position={[PILLAR_R[0], 1.5, PILLAR_R[2]]}>
            <boxGeometry args={[0.8, 3.0, 0.8]} />
          </mesh>
          {/* air sungai di belakang */}
          <mesh material={waterMat} position={[14, 0.005, 12.3]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[8, 4.5]} />
          </mesh>
          {/* api kaleng */}
          {st.fx.fire && (
            <group>
              <mesh material={canMat} position={[FIRE_CAN[0], 0.15, FIRE_CAN[2]]}>
                <cylinderGeometry args={[0.14, 0.12, 0.3, 12]} />
              </mesh>
              <mesh material={flameMat} position={[FIRE_CAN[0], 0.38, FIRE_CAN[2]]}>
                <coneGeometry args={[0.06, 0.18, 8]} />
              </mesh>
            </group>
          )}
          {/* kardus anak jalanan (s7) */}
          {name === 's7' && (
            <group>
              <mesh material={cardMat} position={[CARDBOARD[0], 0.05, CARDBOARD[2]]}>
                <boxGeometry args={[1.8, 0.1, 1.0]} />
              </mesh>
              <mesh material={cardMat} position={[CARDBOARD[0] + 0.9, 0.12, CARDBOARD[2] + 0.3]}>
                <boxGeometry args={[0.7, 0.14, 0.6]} />
              </mesh>
            </group>
          )}
          {/* peti kayu + buku catatan (s7) */}
          {name === 's7' && (
            <group>
              <mesh material={crateMat} position={[CRATE_BOOK[0], 0.2, CRATE_BOOK[2]]}>
                <boxGeometry args={[0.6, 0.4, 0.5]} />
              </mesh>
              <mesh material={bookMat} position={[CRATE_BOOK[0], 0.44, CRATE_BOOK[2]]} rotation={[0, 0.3, 0]}>
                <boxGeometry args={[0.3, 0.05, 0.22]} />
              </mesh>
            </group>
          )}
          {/* CU buku catatan (s8a): dinding gelap di belakang buku agar DOF
              tidak mengaburkan kartu — pola pesan s10 (dinding di belakang HP) */}
          {st.fx.bookOpen && (
            <group>
              <mesh material={wallDark} position={[14, 1.5, 7.5]}>
                <planeGeometry args={[5, 3.5]} />
              </mesh>
              <mesh material={bookMat2} position={BOOK_CU}>
                <planeGeometry args={[0.72, 0.48]} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* judul layar — pola pemenang: kartu kecil di dekat kepala subjek */}
      {st.fx.title === 'DICURI TIAP MALAM. PINTU SENGAJA DIBUKA.' && (
        <TitleCard text="DICURI TIAP MALAM. PINTU SENGAJA DIBUKA." pos={[-1.5, 2.05, 6.8]} w={1.6} />
      )}
      {/* s3b: judul dihapus — terpotong di tepi frame; VO sudah menyampaikan */}
      {st.fx.title === 'SIAPA YANG MENYURUHNYA?' && (
        <TitleCard text="SIAPA YANG MENYURUHNYA?" pos={[-13.0, 2.0, 6.6]} w={1.6} ry={Math.PI} />
      )}
      {st.fx.title === 'PEMILIK LAMA TOKONYA SENDIRI.' && (
        <TitleCard text="PEMILIK LAMA TOKONYA SENDIRI." pos={[14.2, 2.0, 7.4]} w={1.6} ry={Math.PI / 2} />
      )}
      {st.fx.title === 'LUNAS.' && (
        <TitleCard text="LUNAS." pos={[14, 1.95, 8.0]} w={0.9} />
      )}
      {st.fx.title === 'SEBULAN KEMUDIAN' && (
        <TitleCard text="SEBULAN KEMUDIAN" pos={[0, 2.0, 7.8]} w={1.4} />
      )}
      {/* CTA s10: 4 kartu pendek di atas piring (pola pesan s10) */}
      {st.fx.cta && (<>
        <TitleCard text="KALAU KAMU JADI RAKA:" pos={[-1.0, 1.3, 6.6]} w={1.0} />
        <TitleCard text="LAPOR POLISI ATAU" pos={[-1.0, 1.15, 6.6]} w={1.0} />
        <TitleCard text="BIARKAN TERBUKA?" pos={[-1.0, 1.0, 6.6]} w={1.0} />
        <TitleCard text="TULIS DI KOMENTAR." pos={[-1.0, 0.85, 6.6]} w={0.95} />
      </>)}
    </group>
  );
};

// ---- SetAfter (prop melekat pada aktor: roti, keranjang, buku, celemek HARUN, tepung) ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat).
  const apronTex = useMemo(() => apronNameTexture(), []);
  const apronMat = useMemo(() => new THREE.MeshBasicMaterial({ map: apronTex, transparent: true }), [apronTex]);
  const flourMat = useMemo(() => lookToon({ color: '#f8f4ea' }), []);
  const basketMat = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  const bookMat = useMemo(() => lookToon({ color: '#6b4a2a' }), []);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];
  const camDir = (p: THREE.Vector3) => new THREE.Vector3(cam.x - p.x, 0, cam.z - p.z).normalize();
  const ryOf = (p: THREE.Vector3) => Math.atan2(cam.x - p.x, cam.z - p.z);

  // Roti sobek cokelat di tangan Tole (s2/s4) atau Harun (s7, saat membagi roti).
  if (st.fx.breadHand) {
    const who = name === 's7' ? 'harun' : 'tole';
    const w = find(who);
    if (w) {
      const h = w.pts.handR;
      out.push(<Bread key="breadHand" pos={[h.x, h.y, h.z]} />);
    }
  }
  // Keranjang roti di tangan Tole (s9).
  if (st.fx.basket) {
    const w = find('tole');
    if (w) {
      const h = w.pts.handR;
      out.push(
        <group key="basket" position={[h.x, h.y, h.z]}>
          <mesh material={basketMat} position={[0, -0.05, 0]}>
            <boxGeometry args={[0.3, 0.12, 0.22]} />
          </mesh>
          <Bread pos={[0, 0.04, 0]} s={0.8} />
        </group>,
      );
    }
  }
  // Buku catatan cokelat di tangan Harun (s8b kilas balik).
  if (st.fx.bookHand) {
    const w = find('harun');
    if (w) {
      const h = w.pts.handR;
      out.push(
        <mesh key="bookHand" material={bookMat} position={[h.x, h.y, h.z]}>
          <boxGeometry args={[0.3, 0.05, 0.22]} />
        </mesh>,
      );
    }
  }
  // Celemek "HARUN" di dada Harun (s6a/s6b/s7/s8b/s9).
  if (st.fx.apronName) {
    const w = find('harun');
    if (w) {
      const sh = w.pts.shoulders, hp = w.pts.hips;
      const c = new THREE.Vector3((sh.x + hp.x) / 2, (sh.y + hp.y) / 2, (sh.z + hp.z) / 2);
      const dir = camDir(c);
      out.push(
        <mesh key="apronName" material={apronMat} position={[c.x + dir.x * 0.1, c.y, c.z + dir.z * 0.1]} rotation={[0, ryOf(c), 0]}>
          <planeGeometry args={[0.16, 0.06]} />
        </mesh>,
      );
    }
  }
  // Bekas tepung putih di ujung lengan jas Harun (s4, petunjuk twist).
  if (st.fx.flourSleeve) {
    const w = find('harun');
    if (w) {
      const h = w.pts.handL;
      out.push(
        <mesh key="flour" material={flourMat} position={[h.x, h.y + 0.08, h.z]}>
          <boxGeometry args={[0.07, 0.05, 0.03]} />
        </mesh>,
      );
    }
  }
  return <>{out}</>;
};
