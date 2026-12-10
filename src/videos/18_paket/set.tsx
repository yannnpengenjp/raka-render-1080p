// "Paket Tanpa Pengirim" — set (rumah x 0 + kelas x -14 + laundry x +14,
// dibangun dari primitif kit). TIDAK ada aset luar.
// RUMAH: lantai kayu + dinding papan + pintu depan + tumpukan paket berlakban
// biru + stiker bintang kuning + ranjang Raka + laci lemari kamar Ibu.
// KELAS: lantai + papan tulis + bangku kelas.
// LAUNDRY: mesin cuci + counter + motor bebek tua (s8b flashback).
// Paket: kotak cokelat + lakban biru (pita) + stiker bintang kuning.
// Layar HP: tekstur kanvas (keranjang: sepatu futsal, headset, komik, jaket;
// s9: keranjang kosong + "sarung tangan motor, ukuran S, wanita" + Checkout).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  DOOR_HOME, PACK_STACK, PHONE_CU, BOOK_LACI, COUNTER_LAUNDRY,
  MOTOR_POS, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/18_paket_voice.mp3', bed: null };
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

// Layar HP keranjang belanja (s2): sepatu futsal, headset, komik, jaket.
function cartTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 360, 64);
  g.fillStyle = '#2a2018'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '900 30px system-ui, sans-serif';
  g.fillText('KERANJANG', 20, 34);
  g.fillStyle = '#f8f4ea'; g.font = '700 28px system-ui, sans-serif';
  const rows = ['Sepatu futsal', 'Headset', 'Buku komik', 'Jaket'];
  rows.forEach((r, i) => {
    const y = 120 + i * 80;
    g.fillStyle = '#2f6f73'; g.fillRect(20, y - 28, 56, 56);
    g.fillStyle = '#f8f4ea'; g.fillText(r, 92, y);
  });
  g.fillStyle = '#f2b234'; g.fillRect(20, 480, 320, 64);
  g.fillStyle = '#2a2018'; g.textAlign = 'center'; g.font = '900 30px system-ui, sans-serif';
  g.fillText('CHECKOUT', 180, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Layar HP s9: keranjang kosong + sarung tangan motor + Checkout ditekan.
function cartCheckoutTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 360, 64);
  g.fillStyle = '#2a2018'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '900 30px system-ui, sans-serif';
  g.fillText('KERANJANG', 20, 34);
  g.fillStyle = '#f8f4ea'; g.font = '700 26px system-ui, sans-serif';
  g.fillText('Sarung tangan motor', 20, 130);
  g.fillText('ukuran S, wanita', 20, 168);
  g.fillStyle = '#2f6f73'; g.fillRect(20, 220, 320, 64);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 28px system-ui, sans-serif';
  g.fillText('CHECKOUT ✓', 180, 252);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Buku catatan kamar Ibu (s7 CU): daftar keranjang dicoret, semua "lunas".
function bookTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = '#6b4a2a'; g.fillRect(0, 0, 720, 480);
  g.fillStyle = '#f2e8c8'; g.fillRect(24, 24, 672, 432);
  g.fillStyle = '#2a2018'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 32px system-ui, sans-serif';
  g.fillText('Keranjang Raka:', 48, 70);
  g.font = '600 30px system-ui, sans-serif';
  const rows = ['Headset', 'Sepatu futsal', 'Kaos kaki dino??', 'Buku komik'];
  rows.forEach((r, i) => {
    const y = 120 + i * 52;
    g.fillText(r, 48, y);
    // coretan + "lunas"
    g.strokeStyle = '#c8432a'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(48, y + 4); g.lineTo(48 + g.measureText(r).width, y - 4); g.stroke();
    g.fillStyle = '#2f6f73'; g.fillText('lunas', 420, y);
    g.fillStyle = '#2a2018';
  });
  g.fillStyle = '#c8432a'; g.font = '900 56px system-ui, sans-serif';
  g.fillText('SEMUA LUNAS.', 48, 400);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Surat di pintu (s5): "Kamu siapa? Nadia ya?"
function letterTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 240;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 360, 240);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 4; g.strokeRect(4, 4, 352, 232);
  g.fillStyle = '#2a2018'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 40px system-ui, sans-serif';
  g.fillText('Kamu siapa?', 180, 90);
  g.fillText('Nadia ya?', 180, 150);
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

// ---- paket berlakban biru + stiker bintang kuning ----
const Paket: React.FC<{ pos: V3; s?: number; ry?: number }> = ({ pos, s = 1, ry = 0 }) => {
  const boxMat = useMemo(() => lookToon({ color: '#b89a6a' }), []);
  const tapeMat = useMemo(() => lookToon({ color: '#2f6fbf' }), []);
  const starMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd21f' }), []);
  return (
    <group position={pos} rotation={[0, ry, 0]} scale={[s, s, s]}>
      <mesh material={boxMat} position={[0, 0, 0]}>
        <boxGeometry args={[0.42, 0.3, 0.32]} />
      </mesh>
      <mesh material={tapeMat} position={[0, 0.02, 0]}>
        <boxGeometry args={[0.44, 0.1, 0.34]} />
      </mesh>
      <mesh material={starMat} position={[0.14, 0.16, 0.17]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.07, 0.07, 0.01]} />
      </mesh>
    </group>
  );
};

// ---- motor bebek tua: bodi + 2 roda ----
const Motor: React.FC<{ pos: V3 }> = ({ pos }) => {
  const bodyMat = useMemo(() => lookToon({ color: '#5a3a2a' }), []);
  const wheelMat = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
  const packMat = useMemo(() => lookToon({ color: '#b89a6a' }), []);
  return (
    <group position={pos}>
      <mesh material={bodyMat} position={[0, 0.45, 0]}>
        <boxGeometry args={[0.9, 0.3, 0.3]} />
      </mesh>
      <mesh material={wheelMat} position={[-0.35, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.08, 12]} />
      </mesh>
      <mesh material={wheelMat} position={[0.35, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.08, 12]} />
      </mesh>
      <mesh material={packMat} position={[0.05, 0.75, 0]}>
        <boxGeometry args={[0.5, 0.3, 0.34]} />
      </mesh>
    </group>
  );
};

// ---- SetBefore (ruang + set dressing per adegan) ----
export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const floorMat = useMemo(() => lookToon({ color: '#c4a070' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const wallDark = useMemo(() => lookToon({ color: '#3a4148' }), []);
  const doorMat = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  const bedMat = useMemo(() => lookToon({ color: '#8f6aa8' }), []);
  const drawerMat = useMemo(() => lookToon({ color: '#7a5a3a' }), []);
  const deskMat = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const boardMat = useMemo(() => lookToon({ color: '#2f6f73' }), []);
  const washerMat = useMemo(() => lookToon({ color: '#c8ccd0' }), []);
  const counterMat = useMemo(() => lookToon({ color: '#7a5a3a' }), []);
  const neonMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd25e' }), []);
  const cartTex = useMemo(() => cartTexture(), []);
  const cartCkTex = useMemo(() => cartCheckoutTexture(), []);
  const bookTex = useMemo(() => bookTexture(), []);
  const letterTex = useMemo(() => letterTexture(), []);
  const cartMat = useMemo(() => new THREE.MeshBasicMaterial({ map: cartTex }), [cartTex]);
  const cartCkMat = useMemo(() => new THREE.MeshBasicMaterial({ map: cartCkTex }), [cartCkTex]);
  const bookMat2 = useMemo(() => new THREE.MeshBasicMaterial({ map: bookTex }), [bookTex]);
  const letterMat = useMemo(() => new THREE.MeshBasicMaterial({ map: letterTex }), [letterTex]);

  const isRumah = name === 's1' || name === 's2' || name === 's4' || name === 's5' ||
    name === 's7' || name === 's8a' || name === 's9' || name === 's10';
  const isKelas = name === 's3';
  const isLaundry = name === 's6' || name === 's8b';

  return (
    <group>
      {/* ============ RUMAH (x 0) ============ */}
      {isRumah && (
        <group>
          <mesh material={floorMat} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[0, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* pintu depan */}
          <mesh material={doorMat} position={[DOOR_HOME[0], DOOR_HOME[1], DOOR_HOME[2]]}>
            <boxGeometry args={[1.0, 2.2, 0.08]} />
          </mesh>
          {/* lampu neon teras (s1/s4/s8a/s10) */}
          {(name === 's1' || name === 's4' || name === 's8a') && (
            <mesh material={neonMat} position={[0, 2.6, 6.0]}>
              <boxGeometry args={[0.5, 0.08, 0.08]} />
            </mesh>
          )}
          {/* tumpukan paket berlakban biru di depan pintu */}
          {st.fx.packStack && (
            <group>
              <Paket pos={[PACK_STACK[0], 0.16, PACK_STACK[2]]} />
              <Paket pos={[PACK_STACK[0] + 0.1, 0.46, PACK_STACK[2] - 0.05]} s={0.9} ry={0.3} />
              <Paket pos={[PACK_STACK[0] - 0.55, 0.16, PACK_STACK[2] + 0.15]} s={0.85} ry={-0.2} />
            </group>
          )}
          {/* surat di pintu (s5) */}
          {st.fx.letterDoor && (
            <mesh material={letterMat} position={[-1.5, 1.5, 5.32]}>
              <planeGeometry args={[0.36, 0.24]} />
            </mesh>
          )}
          {/* ranjang Raka (s2/s9) */}
          {(name === 's2' || name === 's9') && (
            <mesh material={bedMat} position={[1.6, 0.25, 8.6]}>
              <boxGeometry args={[1.6, 0.5, 1.0]} />
            </mesh>
          )}
          {/* laci lemari kamar Ibu (s7) */}
          {name === 's7' && (
            <mesh material={drawerMat} position={[1.8, 0.5, 7.8]}>
              <boxGeometry args={[1.2, 1.0, 0.5]} />
            </mesh>
          )}
          {/* layar HP keranjang (s2) / checkout (s9) */}
          {st.fx.phoneScreen && (
            <mesh material={name === 's9' ? cartCkMat : cartMat} position={[PHONE_CU[0], PHONE_CU[1], PHONE_CU[2]]}>
              <planeGeometry args={[0.36, 0.64]} />
            </mesh>
          )}
          {/* buku catatan terbuka (s7 CU) */}
          {st.fx.bookOpen && (
            <group>
              <mesh material={wallDark} position={[1.2, 1.5, 7.2]}>
                <planeGeometry args={[4, 3]} />
              </mesh>
              <mesh material={bookMat2} position={BOOK_LACI}>
                <planeGeometry args={[0.72, 0.48]} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* ============ KELAS (x -14) ============ */}
      {isKelas && (
        <group>
          <mesh material={floorMat} position={[-14, 0, 9]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 8]} />
          </mesh>
          <mesh material={wallDark} position={[-14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* papan tulis */}
          <mesh material={boardMat} position={[-14, 1.8, 5.32]}>
            <planeGeometry args={[3.0, 1.2]} />
          </mesh>
          {/* bangku kelas */}
          <mesh material={deskMat} position={[-14.6, 0.45, 8.4]}>
            <boxGeometry args={[1.6, 0.08, 0.6]} />
          </mesh>
          <mesh material={deskMat} position={[-13.4, 0.45, 8.4]}>
            <boxGeometry args={[1.6, 0.08, 0.6]} />
          </mesh>
        </group>
      )}

      {/* ============ LAUNDRY (x +14) ============ */}
      {isLaundry && (
        <group>
          <mesh material={floorMat} position={[14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          {/* mesin cuci di dinding belakang (s6) */}
          {name === 's6' && (
            <group>
              {[12.8, 14.0, 15.2].map((x) => (
                <mesh key={x} material={washerMat} position={[x, 0.6, 5.35]}>
                  <boxGeometry args={[1.0, 1.2, 0.6]} />
                </mesh>
              ))}
              {/* counter laundry */}
              <mesh material={counterMat} position={[COUNTER_LAUNDRY[0], 0.45, COUNTER_LAUNDRY[2]]}>
                <boxGeometry args={[1.6, 0.9, 0.6]} />
              </mesh>
            </group>
          )}
          {/* flashback lampu merah (s8b): motor penuh paket + tumpukan paket */}
          {name === 's8b' && (
            <group>
              <Motor pos={MOTOR_POS} />
              <Paket pos={[14.0, 0.16, 8.6]} />
              <Paket pos={[14.0, 0.46, 8.6]} s={0.9} ry={0.3} />
            </group>
          )}
        </group>
      )}

      {/* judul layar — pola pemenang: kartu kecil di dekat kepala subjek */}
      {st.fx.title === 'AKU NGGAK PERNAH CHECKOUT.' && (
        <TitleCard text="AKU NGGAK PERNAH CHECKOUT." pos={[-0.8, 2.05, 6.8]} w={1.7} />
      )}
      {st.fx.title === 'SECRET ADMIRER?' && (
        <TitleCard text="SECRET ADMIRER?" pos={[-14.4, 2.05, 7.6]} w={1.2} />
      )}
      {st.fx.title === 'AKUN KU DIRETAS?' && (
        <TitleCard text="AKUN KU DIRETAS?" pos={[-0.8, 2.05, 6.8]} w={1.4} />
      )}
      {/* CTA s10: 4 kartu pendek (pola pesan s10) */}
      {st.fx.cta && (<>
        <TitleCard text="BARANG APA YANG MASIH" pos={[-0.8, 1.35, 6.8]} w={1.1} />
        <TitleCard text="NYANGKUT DI KERANJANGMU?" pos={[-0.8, 1.2, 6.8]} w={1.1} />
        <TitleCard text="NGGAK TEGA MINTA KE" pos={[-0.8, 1.05, 6.8]} w={1.1} />
        <TitleCard text="ORANG TUA? TULIS DI KOMENTAR." pos={[-0.8, 0.9, 6.8]} w={1.1} />
      </>)}
    </group>
  );
};

// ---- SetAfter (prop melekat pada aktor: paket, plester bintang) ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat).
  const starMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd21f' }), []);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];

  // Paket di tangan kurir (s4, saat menyodorkan).
  if (st.fx.packHand) {
    const w = find('kurir');
    if (w) {
      const h = w.pts.handR;
      out.push(<Paket key="packHand" pos={[h.x, h.y, h.z]} s={0.8} />);
    }
  }
  // Plester bintang kuning di telunjuk kanan kurir (s4/s8a, petunjuk twist):
  // kotak kuning kecil di tangan kanan kurir.
  if (name === 's4' || name === 's8a') {
    const w = find('kurir');
    if (w) {
      const h = w.pts.handR;
      out.push(
        <mesh key="starPlaster" material={starMat} position={[h.x, h.y + 0.06, h.z]}>
          <boxGeometry args={[0.06, 0.04, 0.02]} />
        </mesh>,
      );
    }
  }
  return <>{out}</>;
};
