// "Penonton Jam Dua Pagi" — set (kamar Raka x 0 + dapur/ruang tengah x -14 +
// kelas x +14, dibangun dari primitif kit). TIDAK ada aset luar.
// KAMAR: lantai + dinding + ranjang + meja kamar + ponsel (SetAfter).
// DAPUR: lantai + dinding + meja + buku kecil + wastafel + kursi rotan +
// lampu cincin + tripod.
// KELAS: lantai + dinding + papan tulis + bangku.
// Ponsel layar retak bintang: tekstur retak bentuk bintang (SetAfter di tangan,
// CU besar di s8b).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  BED_POS, DESK_KAMAR, RING_POS, RING_POS2, MEJA_DAPUR, SINK_POS,
  CHAIR_ROTAN, BOARD_KELAS, PHONE_STAR, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/13_bintang_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- tekstur kanvas (pola mabar/roti) ----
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

// Notifikasi like (s1): "@bintang_kecil menyukai videomu."
function notifTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 240;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1c2430'; g.fillRect(0, 0, 720, 240);
  g.strokeStyle = '#c86dd7'; g.lineWidth = 6; g.strokeRect(6, 6, 708, 228);
  g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillStyle = '#e8b4f0'; g.font = '900 44px system-ui, sans-serif';
  g.fillText('@bintang_kecil', 32, 60);
  g.fillStyle = '#f8f4ea'; g.font = '600 40px system-ui, sans-serif';
  g.fillText('menyukai videomu.', 32, 130);
  g.fillStyle = '#ffd25e'; g.font = '900 44px system-ui, sans-serif';
  g.fillText('02.00', 32, 195);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Buku kecil Nek Ijah (s4): "Cara bikin akun. Cara pencet hati."
function bookTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = '#6b4a2a'; g.fillRect(0, 0, 720, 480);
  g.fillStyle = '#f2e8c8'; g.fillRect(24, 24, 672, 432);
  g.fillStyle = '#2a2018'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 40px system-ui, sans-serif';
  g.fillText('Cara bikin akun.', 48, 90);
  g.fillText('Cara pencet hati.', 48, 160);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 3;
  for (let y = 230; y < 430; y += 44) {
    g.beginPath(); g.moveTo(48, y); g.lineTo(672, y); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Buku latihan joget (s7): "Lagu yang lagi FYP" dll.
function book2Texture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = '#6b4a2a'; g.fillRect(0, 0, 720, 480);
  g.fillStyle = '#f2e8c8'; g.fillRect(24, 24, 672, 432);
  g.fillStyle = '#2a2018'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 36px system-ui, sans-serif';
  g.fillText('Lagu yang lagi FYP', 48, 90);
  g.fillText('Gerakan tangan kanan dulu', 48, 150);
  g.fillText('Latihan tiap malam,', 48, 210);
  g.fillText('jangan berisik.', 48, 270);
  g.fillStyle = '#c8432a'; g.font = '900 44px system-ui, sans-serif';
  g.fillText('1, 2, 3!', 48, 360);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Layar ponsel retak berbentuk bintang (s8b CU + tangan Nek Ijah).
function phoneStarTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 560;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0f141c'; g.fillRect(0, 0, 360, 560);
  // video lama Raka (kotak biru + sosok kuning)
  g.fillStyle = '#2f6f9f'; g.fillRect(24, 60, 312, 220);
  g.fillStyle = '#f2b234';
  g.beginPath(); g.arc(180, 170, 42, 0, Math.PI * 2); g.fill();
  g.fillRect(150, 210, 60, 60);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 30px system-ui, sans-serif';
  g.fillText('@bintang_kecil', 24, 320);
  g.font = '600 28px system-ui, sans-serif';
  g.fillText('Ditonton 150 kali.', 24, 360);
  // retak berbentuk bintang (garis putih dari tengah)
  g.strokeStyle = 'rgba(248,244,234,0.9)'; g.lineWidth = 4;
  const cx = 180, cy = 170;
  for (let k = 0; k < 5; k++) {
    const a = -Math.PI / 2 + k * (Math.PI * 2 / 5);
    const a2 = a + Math.PI / 5;
    g.beginPath(); g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 110, cy + Math.sin(a) * 110); g.stroke();
    g.beginPath(); g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a2) * 55, cy + Math.sin(a2) * 55); g.stroke();
  }
  g.strokeStyle = 'rgba(248,244,234,0.5)'; g.lineWidth = 2;
  g.beginPath(); g.arc(cx, cy, 110, 0, Math.PI * 2); g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Layar ponsel biasa (notifikasi + jam).
function phoneTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 560;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0f141c'; g.fillRect(0, 0, 360, 560);
  g.fillStyle = '#2f6f9f'; g.fillRect(24, 60, 312, 220);
  g.fillStyle = '#f2b234';
  g.beginPath(); g.arc(180, 170, 42, 0, Math.PI * 2); g.fill();
  g.fillRect(150, 210, 60, 60);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 30px system-ui, sans-serif';
  g.fillText('@bintang_kecil', 24, 320);
  g.font = '600 28px system-ui, sans-serif';
  g.fillText('menyukai videomu.', 24, 360);
  g.fillStyle = '#8a94a6'; g.font = '500 24px system-ui, sans-serif';
  g.fillText('02.00', 24, 410);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Papan tulis kelas.
function boardTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 360;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2f6f5f'; g.fillRect(0, 0, 720, 360);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 10; g.strokeRect(5, 5, 710, 350);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 52px system-ui, sans-serif';
  g.fillText('FYP = For You Page', 360, 120);
  g.font = '600 40px system-ui, sans-serif';
  g.fillText('Tugas: bikin video 60 detik', 360, 210);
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

// ---- meja: papan + 4 kaki (pola roti Desk) ----
const Desk: React.FC<{ pos: V3; w?: number; d?: number }> = ({ pos, w = 1.2, d = 0.6 }) => {
  const wood = useMemo(() => lookToon({ color: '#8a6a4a' }), []);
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

// ---- lampu cincin + tripod mini ----
const RingLight: React.FC<{ pos: V3 }> = ({ pos }) => {
  const ringMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#fff2c8' }), []);
  const poleMat = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
  return (
    <group position={pos}>
      <mesh material={poleMat} position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 1.2, 8]} />
      </mesh>
      <mesh material={ringMat} position={[0, 1.5, 0]}>
        <torusGeometry args={[0.28, 0.035, 8, 24]} />
      </mesh>
      <mesh material={poleMat} position={[0, 0.05, 0]}>
        <boxGeometry args={[0.3, 0.1, 0.3]} />
      </mesh>
    </group>
  );
};

// ---- SetBefore (ruang + set dressing per adegan) ----
export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const floorKamar = useMemo(() => lookToon({ color: '#3a3f4a' }), []);
  const wallKamar = useMemo(() => lookToon({ color: '#2e3440' }), []);
  const floorDapur = useMemo(() => lookToon({ color: '#c8a86a' }), []);
  const wallDapur = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const floorKelas = useMemo(() => lookToon({ color: '#9a8a6a' }), []);
  const wallKelas = useMemo(() => lookToon({ color: '#d8d2c2' }), []);
  const wallDark = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
  const bedMat = useMemo(() => lookToon({ color: '#5a6a9a' }), []);
  const blanketMat = useMemo(() => lookToon({ color: '#f2b234' }), []);
  const pillowMat = useMemo(() => lookToon({ color: '#f8f4ea' }), []);
  const rattanMat = useMemo(() => lookToon({ color: '#b89a6a' }), []);
  const sinkMat = useMemo(() => lookToon({ color: '#8a94a6' }), []);
  const benchMat = useMemo(() => lookToon({ color: '#6b4a2a' }), []);
  const notifTex = useMemo(() => notifTexture(), []);
  const bookTex = useMemo(() => bookTexture(), []);
  const book2Tex = useMemo(() => book2Texture(), []);
  const phoneStarTex = useMemo(() => phoneStarTexture(), []);
  const boardTex = useMemo(() => boardTexture(), []);
  const notifMat = useMemo(() => new THREE.MeshBasicMaterial({ map: notifTex }), [notifTex]);
  const bookMat = useMemo(() => new THREE.MeshBasicMaterial({ map: bookTex }), [bookTex]);
  const book2Mat = useMemo(() => new THREE.MeshBasicMaterial({ map: book2Tex }), [book2Tex]);
  const phoneStarMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneStarTex }), [phoneStarTex]);
  const boardMat = useMemo(() => new THREE.MeshBasicMaterial({ map: boardTex }), [boardTex]);

  const isKamar = name === 's1' || name === 's5' || name === 's7' || name === 's8a' || name === 's8b' || name === 's10';
  const isDapur = name === 's2a' || name === 's2b' || name === 's4' || name === 's6a' || name === 's6b' || name === 's9a' || name === 's9b';
  const isKelas = name === 's3a' || name === 's3b';

  return (
    <group>
      {/* ============ KAMAR RAKA (x 0) ============ */}
      {isKamar && (
        <group>
          <mesh material={floorKamar} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallKamar} position={[0, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* ranjang (BUKAN solid — tempat duduk) */}
          <mesh material={bedMat} position={[BED_POS[0], 0.25, BED_POS[2]]}>
            <boxGeometry args={[1.6, 0.5, 1.0]} />
          </mesh>
          <mesh material={pillowMat} position={[BED_POS[0] - 0.5, 0.55, BED_POS[2]]}>
            <boxGeometry args={[0.4, 0.12, 0.7]} />
          </mesh>
          <mesh material={blanketMat} position={[BED_POS[0] + 0.4, 0.52, BED_POS[2]]}>
            <boxGeometry args={[0.7, 0.06, 0.9]} />
          </mesh>
          {/* meja kamar + buku latihan joget (s7) */}
          <Desk pos={DESK_KAMAR} w={1.2} d={0.6} />
          {st.fx.book2 && (
            <mesh material={book2Mat} position={[DESK_KAMAR[0], 0.78, DESK_KAMAR[2]]} rotation={[-Math.PI / 2, 0, 0.2]}>
              <planeGeometry args={[0.5, 0.34]} />
            </mesh>
          )}
          {/* CU ponsel layar retak bintang (s8b): dinding gelap di belakang agar
              DOF tidak mengaburkan kartu — pola roti s8a / pesan s10 */}
          {name === 's8b' && (
            <group>
              <mesh material={wallDark} position={[1.2, 1.5, 7.6]}>
                <planeGeometry args={[4, 3.2]} />
              </mesh>
              <mesh material={phoneStarMat} position={PHONE_STAR}>
                <planeGeometry args={[0.6, 0.93]} />
              </mesh>
            </group>
          )}
          {/* kartu notifikasi @bintang_kecil (s1) */}
          {st.fx.notif && (
            <mesh material={notifMat} position={[0.3, 0.85, 8.6]}>
              <planeGeometry args={[0.9, 0.3]} />
            </mesh>
          )}
          {/* kartu "3 JUTA" views (s5, lf >= 60) */}
          {st.fx.views && (
            <TitleCard text="3 JUTA VIEWS" pos={[0.3, 2.0, 7.9]} w={1.1} />
          )}
        </group>
      )}

      {/* ============ DAPUR / RUANG TENGAH (x -14) ============ */}
      {isDapur && (
        <group>
          <mesh material={floorDapur} position={[-14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallDapur} position={[-14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* meja dapur + buku kecil (s4) */}
          <Desk pos={MEJA_DAPUR} w={1.2} d={0.6} />
          {st.fx.book && (
            <mesh material={bookMat} position={[MEJA_DAPUR[0], 0.78, MEJA_DAPUR[2]]} rotation={[-Math.PI / 2, 0, -0.2]}>
              <planeGeometry args={[0.5, 0.34]} />
            </mesh>
          )}
          {/* wastafel (s6a/s6b) */}
          {(name === 's6a' || name === 's6b') && (
            <mesh material={sinkMat} position={[SINK_POS[0], 0.45, SINK_POS[2]]}>
              <boxGeometry args={[1.0, 0.9, 0.6]} />
            </mesh>
          )}
          {/* kursi rotan (s4 — Nek Ijah tertidur) */}
          {name === 's4' && (
            <group>
              <mesh material={rattanMat} position={[CHAIR_ROTAN[0], 0.25, CHAIR_ROTAN[2]]}>
                <boxGeometry args={[0.6, 0.5, 0.6]} />
              </mesh>
              <mesh material={rattanMat} position={[CHAIR_ROTAN[0], 0.75, CHAIR_ROTAN[2] + 0.28]}>
                <boxGeometry args={[0.6, 0.6, 0.08]} />
              </mesh>
            </group>
          )}
          {/* lampu cincin + tripod (s2a/s2b di dapur, s9a/s9b di ruang tengah) */}
          {st.fx.ring && name !== 's9a' && name !== 's9b' && <RingLight pos={RING_POS} />}
          {st.fx.ring && (name === 's9a' || name === 's9b') && <RingLight pos={RING_POS2} />}
          {/* ponsel layar retak di pangkuan Nek Ijah (s4) */}
          {name === 's4' && (
            <mesh material={phoneStarMat} position={[-14.8, 0.55, 8.6]} rotation={[-Math.PI / 2, 0, 0.2]}>
              <planeGeometry args={[0.16, 0.25]} />
            </mesh>
          )}
        </group>
      )}

      {/* ============ KELAS (x +14) ============ */}
      {isKelas && (
        <group>
          <mesh material={floorKelas} position={[14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallKelas} position={[14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* papan tulis */}
          <mesh material={boardMat} position={[BOARD_KELAS[0], BOARD_KELAS[1], BOARD_KELAS[2]]}>
            <planeGeometry args={[1.8, 0.9]} />
          </mesh>
          {/* bangku depan (Wulan duduk — BUKAN solid) */}
          <mesh material={benchMat} position={[13.0, 0.25, 7.4]}>
            <boxGeometry args={[0.6, 0.5, 0.6]} />
          </mesh>
        </group>
      )}

      {/* judul layar */}
      {st.fx.title === 'SIAPA YANG BEGADANG NONTON AKU?' && (
        <TitleCard text="SIAPA YANG BEGADANG NONTON AKU?" pos={[0.3, 2.05, 7.9]} w={1.6} />
      )}
      {st.fx.title === '200 VIEWS. LAGI.' && (
        <TitleCard text="200 VIEWS. LAGI." pos={[-14, 2.0, 7.9]} w={1.3} />
      )}
      {st.fx.title === 'FANS RAHASIA?' && (
        <TitleCard text="FANS RAHASIA?" pos={[13.8, 2.0, 7.9]} w={1.2} />
      )}
      {st.fx.title === 'VIRAL... TAPI BUKAN KARENA AKU?' && (
        <TitleCard text="VIRAL... TAPI BUKAN KARENA AKU?" pos={[0.3, 2.05, 7.9]} w={1.6} />
      )}
      {st.fx.title === '10 TAHUN KEMUDIAN' && (
        <TitleCard text="10 TAHUN KEMUDIAN" pos={[0.3, 2.0, 7.9]} w={1.5} />
      )}
      {/* CTA s10: 4 kartu pendek (pola roti s10) */}
      {st.fx.cta && (<>
        <TitleCard text="SIAPA PENONTON" pos={[1.2, 1.5, 7.9]} w={1.1} />
        <TitleCard text="PERTAMA DALAM" pos={[1.2, 1.35, 7.9]} w={1.1} />
        <TitleCard text="HIDUPMU?" pos={[1.2, 1.2, 7.9]} w={1.1} />
        <TitleCard text="TULIS DI KOMENTAR." pos={[1.2, 1.05, 7.9]} w={1.1} />
      </>)}
    </group>
  );
};

// ---- SetAfter (prop melekat pada aktor: ponsel) ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat).
  const phoneBodyMat = useMemo(() => lookToon({ color: '#111418' }), []);
  const phoneTex = useMemo(() => phoneTexture(), []);
  const phoneStarTex = useMemo(() => phoneStarTexture(), []);
  const phoneMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneTex }), [phoneTex]);
  const phoneStarMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneStarTex }), [phoneStarTex]);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];

  // Ponsel di tangan Raka (s1/s3a/s5/s6a/s7/s10) atau Dimas (s3a).
  if (st.fx.phone) {
    const who = name === 's3a' ? 'dimas' : (name === 's10' ? 'raka' : 'teenraka');
    const w = find(who);
    if (w) {
      const h = w.pts.handR;
      out.push(
        <group key="phone" position={[h.x, h.y, h.z]}>
          <mesh material={phoneBodyMat} position={[0, 0, 0]}>
            <boxGeometry args={[0.1, 0.18, 0.02]} />
          </mesh>
          <mesh material={phoneMat} position={[0, 0, 0.012]}>
            <planeGeometry args={[0.08, 0.14]} />
          </mesh>
        </group>,
      );
    }
  }
  // Ponsel retak bintang di tangan Nek Ijah (s8a — pertama kali bangun memegang ponsel).
  if (st.fx.phoneStar && name === 's8a') {
    const w = find('nekijah');
    if (w) {
      const h = w.pts.handR;
      out.push(
        <group key="phoneStar" position={[h.x, h.y, h.z]}>
          <mesh material={phoneBodyMat} position={[0, 0, 0]}>
            <boxGeometry args={[0.1, 0.18, 0.02]} />
          </mesh>
          <mesh material={phoneStarMat} position={[0, 0, 0.012]}>
            <planeGeometry args={[0.08, 0.14]} />
          </mesh>
        </group>,
      );
    }
  }
  return <>{out}</>;
};
