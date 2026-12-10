// "Lumi yang Mengetik Pelan" — set (rumah x 0 + kelas x -14 + kabin truk x +14,
// dibangun dari primitif kit). TIDAK ada aset luar.
// RUMAH: lantai + dinding + kasur + meja makan + pintu (celah + cahaya biru) +
// meja kecil samping kasur.
// KELAS: lantai + dinding + papan tulis + bangku.
// KABIN TRUK: jok + kemudi + dasbor (sepia, TOD golden).
// Lumi = layar HP/chat (tekstur kanvas): 3 pesan verbatim naskah.
// Buku tulis cokelat: "a, i, u... R-A-K-A... SU-DAH MA-KAN?"
// Kartu: "KELAS BACA MALAM UNTUK DEWASA. Peserta: Ayah Raka. Pertemuan ke-48."
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  PHONE_LUMI, PHONE_AYAH, BOOK_BACA, CARD_KELAS, PLATE_TELUR, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/21_lumi_voice.mp3', bed: null };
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

// Layar chat Lumi: avatar bulat biru muda + gelembung pesan (verbatim naskah).
const LUMI_MSGS = [
  'Lututmu udah diplester?\nJangan dikorek ya.',
  'Besok sarapan telur ceplok\nsetengah matang, kesukaanmu.',
  'Jam segini harusnya kamu\nudah tidur, Nak... eh, Raka.',
];
function chatTexture(msgIdx: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0f1c2e'; g.fillRect(0, 0, 360, 640);
  // header: avatar bulat biru muda
  g.fillStyle = '#7ab8e8'; g.beginPath(); g.arc(60, 60, 28, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#0f1c2e'; g.beginPath(); g.arc(50, 55, 4, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(70, 55, 4, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#0f1c2e'; g.lineWidth = 3; g.beginPath(); g.arc(60, 68, 12, 0.2, Math.PI - 0.2); g.stroke();
  g.fillStyle = '#f8f4ea'; g.font = '900 28px system-ui, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText('Lumi', 100, 60);
  // pesan-pesan yang sudah muncul (sampai msgIdx)
  g.font = '700 22px system-ui, sans-serif';
  let y = 140;
  for (let i = 0; i <= msgIdx; i++) {
    const lines = LUMI_MSGS[i].split('\n');
    const h = lines.length * 30 + 24;
    g.fillStyle = '#2a4a6a';
    g.beginPath();
    g.roundRect(20, y, 300, h, 14);
    g.fill();
    g.fillStyle = '#f8f4ea';
    lines.forEach((l, j) => g.fillText(l, 36, y + 22 + j * 30));
    y += h + 16;
  }
  // indikator tiga titik (pesan berikutnya sedang diketik)
  if (msgIdx < 2) {
    g.fillStyle = '#7ab8e8';
    [0, 1, 2].forEach((i) => { g.beginPath(); g.arc(44 + i * 20, y + 16, 7, 0, Math.PI * 2); g.fill(); });
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Layar akhir s10: chat "Ayah" — tiga titik lama... lalu "Sayang."
function finalChatTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0f1c2e'; g.fillRect(0, 0, 360, 640);
  g.fillStyle = '#f8f4ea'; g.font = '900 28px system-ui, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText('Ayah', 30, 60);
  g.fillStyle = '#2a4a6a';
  g.beginPath(); g.roundRect(20, 140, 160, 60, 14); g.fill();
  g.fillStyle = '#f8f4ea'; g.font = '700 30px system-ui, sans-serif';
  g.fillText('Sayang.', 40, 170);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Buku tulis cokelat (s8a/s9): "a, i, u... R-A-K-A... SU-DAH MA-KAN?"
function bookTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#8a6a42'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = '#f2e8c8'; g.fillRect(24, 24, 464, 336);
  g.fillStyle = '#2a2018'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 40px system-ui, sans-serif';
  g.fillText('a, i, u...', 56, 100);
  g.fillText('R-A-K-A...', 56, 180);
  g.fillText('SU-DAH MA-KAN?', 56, 260);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Kartu peserta kelas baca malam (s8a).
function cardTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 3; g.strokeRect(4, 4, 504, 248);
  g.fillStyle = '#2a2018'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 30px system-ui, sans-serif';
  g.fillText('KELAS BACA MALAM', 256, 60);
  g.fillText('UNTUK DEWASA', 256, 100);
  g.font = '700 26px system-ui, sans-serif';
  g.fillText('Peserta: Ayah Raka', 256, 160);
  g.fillText('Pertemuan ke-48', 256, 200);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Telur ceplok setengah matang di piring (s3).
function plateTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f2e8c8'; g.beginPath(); g.arc(128, 128, 70, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f2a81a'; g.beginPath(); g.arc(128, 128, 34, 0, Math.PI * 2); g.fill();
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

// ---- HP chat Lumi (tekstur berganti per pesan di s3) ----
const ChatPhone: React.FC<{ pos: V3; msgIdx: number; final?: boolean }> = ({ pos, msgIdx, final = false }) => {
  const tex = useMemo(() => (final ? finalChatTexture() : chatTexture(msgIdx)), [msgIdx, final]);
  return (
    <mesh material={useMemo(() => new THREE.MeshBasicMaterial({ map: tex }), [tex])} position={pos}>
      <planeGeometry args={[0.36, 0.64]} />
    </mesh>
  );
};

// ---- SetBefore (ruang + set dressing per adegan) ----
export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const floorMat = useMemo(() => lookToon({ color: '#c4a070' }), []);
  const wallMat = useMemo(() => lookToon({ color: '#e8ddc2' }), []);
  const wallDark = useMemo(() => lookToon({ color: '#3a4148' }), []);
  const boardMat = useMemo(() => lookToon({ color: '#2f6f73' }), []);
  const deskMat = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const bedMat = useMemo(() => lookToon({ color: '#5a7aa8' }), []);
  const doorMat = useMemo(() => lookToon({ color: '#7a5a3a' }), []);
  const seatMat = useMemo(() => lookToon({ color: '#4a4a48' }), []);
  const wheelMat = useMemo(() => lookToon({ color: '#2a2a28' }), []);
  const blueMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#3a7ad8' }), []);
  const bookTex = useMemo(() => bookTexture(), []);
  const cardTex = useMemo(() => cardTexture(), []);
  const plateTex = useMemo(() => plateTexture(), []);
  const bookMat = useMemo(() => new THREE.MeshBasicMaterial({ map: bookTex }), [bookTex]);
  const cardMat = useMemo(() => new THREE.MeshBasicMaterial({ map: cardTex }), [cardTex]);
  const plateMat = useMemo(() => new THREE.MeshBasicMaterial({ map: plateTex }), [plateTex]);

  const isRumah = name !== 's4' && name !== 's8b';
  const msgIdx = name === 's3' ? (lf < 67 ? 0 : lf < 147 ? 1 : 2) : 0;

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
          {/* kasur Raka (s1/s3/s5) */}
          {(name === 's1' || name === 's3' || name === 's5') && (
            <mesh material={bedMat} position={[-1.4, 0.25, 8.4]}>
              <boxGeometry args={[1.8, 0.5, 1.0]} />
            </mesh>
          )}
          {/* meja makan (s2/s9) */}
          {(name === 's2' || name === 's9') && (
            <mesh material={deskMat} position={[0, 0.45, 8.2]}>
              <boxGeometry args={[1.6, 0.08, 0.8]} />
            </mesh>
          )}
          {/* kasur Ayah (s6/s7/s8a) */}
          {(name === 's6' || name === 's7' || name === 's8a') && (
            <mesh material={bedMat} position={[1.4, 0.25, 8.2]}>
              <boxGeometry args={[1.8, 0.5, 1.0]} />
            </mesh>
          )}
          {/* pintu celah + cahaya biru (s6) */}
          {name === 's6' && (
            <group>
              <mesh material={doorMat} position={[-1.6, 1.2, 7.0]}>
                <boxGeometry args={[0.9, 2.4, 0.08]} />
              </mesh>
              {st.fx.blueGlow && (
                <mesh material={blueMat} position={[-1.1, 1.2, 7.0]}>
                  <planeGeometry args={[0.12, 2.2]} />
                </mesh>
              )}
            </group>
          )}
          {/* meja kecil samping kasur Ayah (s8a) */}
          {name === 's8a' && (
            <mesh material={deskMat} position={[-0.9, 0.35, 6.8]}>
              <boxGeometry args={[0.7, 0.7, 0.4]} />
            </mesh>
          )}
          {/* HP chat Lumi (s1/s3/s5) */}
          {st.fx.phoneLumi && name !== 's10' && (
            <ChatPhone pos={[PHONE_LUMI[0], PHONE_LUMI[1], PHONE_LUMI[2]]} msgIdx={msgIdx} />
          )}
          {/* HP Ayah di kasur (s6/s7) — s7: HP tergeletak di kasur di depan
              Ayah (y 0.62, di atas kasur y 0.5), BUKAN di depan wajahnya:
              PHONE_AYAH [1.2, 1.0, 7.0] = posisi Ayah persis, menutupi wajah
              di f1230. s6 tetap pakai PHONE_AYAH (Ayah membelakangi kamera). */}
          {st.fx.phoneAyah && (name === 's6' || name === 's7') && (
            <ChatPhone pos={name === 's7' ? [1.2, 0.62, 7.9] : [PHONE_AYAH[0], PHONE_AYAH[1], PHONE_AYAH[2]]} msgIdx={2} />
          )}
          {/* telur ceplok di meja (s3, lf>=240) */}
          {st.fx.plateTelur && (
            <mesh material={plateMat} position={[PLATE_TELUR[0], PLATE_TELUR[1], PLATE_TELUR[2]]}>
              <circleGeometry args={[0.25, 24]} />
            </mesh>
          )}
          {/* buku + kartu kelas baca (s8a/s9) */}
          {st.fx.bookBaca && (
            <mesh material={bookMat} position={[BOOK_BACA[0], BOOK_BACA[1], BOOK_BACA[2]]}>
              <planeGeometry args={[0.5, 0.38]} />
            </mesh>
          )}
          {st.fx.cardKelas && (
            <mesh material={cardMat} position={[CARD_KELAS[0], CARD_KELAS[1], CARD_KELAS[2]]}>
              <planeGeometry args={[0.5, 0.25]} />
            </mesh>
          )}
        </group>
      )}

      {/* ============ KELAS (x -14) ============ */}
      {name === 's4' && (
        <group>
          <mesh material={floorMat} position={[-14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[-14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          <mesh material={boardMat} position={[-14, 1.8, 5.32]}>
            <planeGeometry args={[3.0, 1.2]} />
          </mesh>
          <mesh material={deskMat} position={[-14.4, 0.45, 8.0]}>
            <boxGeometry args={[1.2, 0.08, 0.6]} />
          </mesh>
        </group>
      )}

      {/* ============ KABIN TRUK (x +14, sepia) ============ */}
      {name === 's8b' && (
        <group>
          <mesh material={floorMat} position={[14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallDark} position={[14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* jok pengemudi + kemudi + dasbor */}
          <mesh material={seatMat} position={[14.2, 0.35, 7.6]}>
            <boxGeometry args={[0.8, 0.7, 0.6]} />
          </mesh>
          <mesh material={wheelMat} position={[14.2, 1.1, 6.9]} rotation={[0.4, 0, 0]}>
            <torusGeometry args={[0.28, 0.05, 8, 20]} />
          </mesh>
          <mesh material={deskMat} position={[14.2, 0.9, 6.6]}>
            <boxGeometry args={[1.6, 0.15, 0.4]} />
          </mesh>
        </group>
      )}

      {/* HP close-up s10 (tanpa aktor, tanpa ruang — pola pesan s10) */}
      {name === 's10' && (
        <group>
          <mesh material={wallDark} position={[0.6, 1.5, 6.8]}>
            <planeGeometry args={[4, 3]} />
          </mesh>
          <ChatPhone pos={[PHONE_LUMI[0], PHONE_LUMI[1], PHONE_LUMI[2]]} msgIdx={0} final />
        </group>
      )}

      {/* judul layar — pola pemenang: kartu kecil di dekat kepala subjek */}
      {st.fx.title === 'AI KOK MIKIR LAMA?' && (
        <TitleCard text="AI KOK MIKIR LAMA?" pos={[0.1, 2.05, 7.6]} w={1.5} />
      )}
      {st.fx.title === 'AI-NYA ADALAH AYAHNYA SENDIRI.' && (
        <TitleCard text="AI-NYA ADALAH AYAHNYA SENDIRI." pos={[0.3, 2.05, 7.6]} w={1.7} />
      )}
      {st.fx.title === 'MALAM BERIKUTNYA' && (
        <TitleCard text="MALAM BERIKUTNYA" pos={[0, 2.05, 7.6]} w={1.4} />
      )}
      {/* CTA s10: 4 kartu pendek (pola pesan s10) — w 0.9 (dulu 1.1):
          "KALAU ORANG TUA" terpotong di tepi kanan frame pada f1750
          (lebar teks ~1,02 unit > lebar pandang CU ~1,0 unit); w 0.9 ->
          lebar ~0,84, muat dengan margin. Tinggi kartu 0,141 < spasi 0,15. */}
      {st.fx.cta && (<>
        <TitleCard text="KALAU ORANG TUA" pos={[0.6, 1.35, 7.4]} w={0.9} />
        <TitleCard text="KAMU SUSAH BILANG" pos={[0.6, 1.2, 7.4]} w={0.9} />
        <TitleCard text="'SAYANG', COBA TULIS" pos={[0.6, 1.05, 7.4]} w={0.9} />
        <TitleCard text="DI KOMENTAR." pos={[0.6, 0.9, 7.4]} w={0.9} />
      </>)}
    </group>
  );
};

// ---- SetAfter (prop melekat pada aktor: HP di tangan Ayah s8b) ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat).
  const phoneTex = useMemo(() => chatTexture(2), []);
  const phoneMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneTex }), [phoneTex]);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];

  // HP di tangan Ayah (s8b kabin truk — prop x0 tidak berlaku di x+14).
  if (name === 's8b' && st.fx.phoneAyah) {
    const w = find('ayahtruk');
    if (w) {
      const h = w.pts.handR;
      out.push(
        <mesh key="phoneAyahHand" material={phoneMat} position={[h.x, h.y, h.z]}>
          <planeGeometry args={[0.36, 0.64]} />
        </mesh>,
      );
    }
  }
  return <>{out}</>;
};
