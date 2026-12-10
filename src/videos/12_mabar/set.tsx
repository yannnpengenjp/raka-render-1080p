// "Teman Mabar Rank Satu" — set (game center x 0 + rumah kontrakan x -14 +
// ruang belakang x +14, dibangun dari primitif kit). TIDAK ada aset luar.
// GAME: lantai gelap + dinding + 2 meja bilik + monitor biru menyala + papan
// "BILIK 9" + counter kasir (hanya s4b) + kursi.
// RUMAH: lantai kayu + dinding + foto keluarga (Ayah seragam kru kapal) +
// meja + ponsel (chat terakhir Ayah).
// BELAKANG: lantai beton + dinding + meja komputer tua + layar oranye ksatria
// jingga + pel bersandar + 2 kursi.
// Chat SENJA_09 tampil sebagai kartu teks (SENJA tidak pernah voice chat).
// Perisai perahu: plane oranye bergambar perahu kecil di tangan senja (SetAfter).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  SCREEN1, SCREEN2, DESK1, DESK2, COUNTER_KASIR, SIGN_BILIK9,
  FOTO_KELUARGA, MEJA_RUMAH, DESK_TUA, SCREEN_TUA, PEL_POS, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/12_mabar_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

// ---- tekstur kanvas (pola roti) ----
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

// Kartu chat (latar gelap, teks putih, nama pengirim jingga/hijau).
function chatTexture(who: string, lines: string[]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 300;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1c2430'; g.fillRect(0, 0, 720, 300);
  g.strokeStyle = '#3a7bd5'; g.lineWidth = 6; g.strokeRect(6, 6, 708, 288);
  g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillStyle = '#ff9a3c'; g.font = '900 44px system-ui, sans-serif';
  g.fillText(who, 32, 52);
  g.fillStyle = '#f8f4ea'; g.font = '600 40px system-ui, sans-serif';
  lines.forEach((ln, i) => g.fillText(ln, 32, 120 + i * 62));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Kotak undangan mabar (s1): "SENJA_09 (Peringkat 1) mengajakmu mabar."
function inviteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720; c.height = 360;
  const g = c.getContext('2d')!;
  g.fillStyle = '#14202e'; g.fillRect(0, 0, 720, 360);
  g.strokeStyle = '#ffd25e'; g.lineWidth = 8; g.strokeRect(8, 8, 704, 344);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#ff9a3c'; g.font = '900 64px system-ui, sans-serif';
  g.fillText('SENJA_09', 360, 80);
  g.fillStyle = '#ffd25e'; g.font = '700 40px system-ui, sans-serif';
  g.fillText('(Peringkat 1)', 360, 150);
  g.fillStyle = '#f8f4ea'; g.font = '600 44px system-ui, sans-serif';
  g.fillText('mengajakmu mabar.', 360, 230);
  g.fillStyle = '#7ee787'; g.font = '900 48px system-ui, sans-serif';
  g.fillText('TERIMA   TOLAK', 360, 310);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Foto keluarga di dinding (s2a): Ayah berseragam kru kapal + laut.
function fotoTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 480; c.height = 600;
  const g = c.getContext('2d')!;
  g.fillStyle = '#5a3d24'; g.fillRect(0, 0, 480, 600);
  g.fillStyle = '#7ec8e3'; g.fillRect(24, 24, 432, 552);
  // laut + langit
  g.fillStyle = '#2f6f9f'; g.fillRect(24, 340, 432, 236);
  g.fillStyle = '#f8f4ea';
  g.beginPath(); g.arc(400, 100, 40, 0, Math.PI * 2); g.fill(); // matahari
  // kapal kecil
  g.fillStyle = '#6b4a2a';
  g.beginPath(); g.moveTo(120, 400); g.lineTo(360, 400); g.lineTo(330, 440); g.lineTo(150, 440); g.closePath(); g.fill();
  g.fillStyle = '#f8f4ea';
  g.beginPath(); g.moveTo(240, 400); g.lineTo(240, 300); g.lineTo(320, 380); g.closePath(); g.fill();
  // Ayah berseragam putih + topi kapten
  g.fillStyle = '#f8f4ea';
  g.beginPath(); g.arc(240, 250, 55, 0, Math.PI * 2); g.fill(); // kepala
  g.fillStyle = '#e8cfae';
  g.beginPath(); g.arc(240, 250, 48, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f8f4ea'; g.fillRect(170, 300, 140, 40); // bahu seragam
  g.fillStyle = '#1c2430'; g.fillRect(185, 190, 110, 26); // topi kapten
  g.fillStyle = '#ffd25e'; g.fillRect(185, 214, 110, 8);
  // logo perahu kecil di seragam
  g.fillStyle = '#2f6f9f';
  g.beginPath(); g.moveTo(225, 320); g.lineTo(255, 320); g.lineTo(247, 335); g.lineTo(233, 335); g.closePath(); g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Papan "BILIK 9".
function bilikTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 192;
  const g = c.getContext('2d')!;
  g.fillStyle = '#14202e'; g.fillRect(0, 0, 512, 192);
  g.strokeStyle = '#3a7bd5'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 176);
  g.fillStyle = '#ffd25e'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 96px "Archivo Black", Impact, sans-serif';
  g.fillText('BILIK 9', 256, 100);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Perisai jingga bergambar perahu kecil (logo seragam Ayah).
function shieldTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e07830';
  g.beginPath(); g.moveTo(128, 8); g.lineTo(248, 48); g.lineTo(248, 170);
  g.quadraticCurveTo(248, 270, 128, 312); g.quadraticCurveTo(8, 270, 8, 170);
  g.lineTo(8, 48); g.closePath(); g.fill();
  g.strokeStyle = '#ffd25e'; g.lineWidth = 8; g.stroke();
  // perahu kecil putih
  g.fillStyle = '#f8f4ea';
  g.beginPath(); g.moveTo(78, 200); g.lineTo(178, 200); g.lineTo(160, 230); g.lineTo(96, 230); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(128, 200); g.lineTo(128, 130); g.lineTo(168, 185); g.closePath(); g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Layar ponsel (s2): chat terakhir Ayah.
function phoneScreenTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 560;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0f141c'; g.fillRect(0, 0, 360, 560);
  g.fillStyle = '#1c2430'; g.fillRect(16, 60, 328, 120);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '600 30px system-ui, sans-serif';
  g.fillText('Ayah berlayar dulu ya.', 32, 100);
  g.fillText('Sinyal susah.', 32, 145);
  g.fillStyle = '#8a94a6'; g.font = '500 24px system-ui, sans-serif';
  g.fillText('3 bulan lalu', 32, 210);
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

// ---- kartu chat generik ----
const ChatCard: React.FC<{ who: string; lines: string[]; pos: V3; w: number; ry?: number }> = ({ who, lines, pos, w, ry = 0 }) => {
  const tex = useMemo(() => chatTexture(who, lines), [who, lines]);
  return (
    <mesh position={pos} rotation={[0, ry, 0]}>
      <planeGeometry args={[w, w * 300 / 720]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
};

// ---- meja: papan + 4 kaki (pola roti Desk) ----
const Desk: React.FC<{ pos: V3; w?: number; d?: number }> = ({ pos, w = 1.2, d = 0.6 }) => {
  const wood = useMemo(() => lookToon({ color: '#3a4148' }), []);
  const leg = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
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

// ---- kursi gaming: dudukan + sandaran + kaki ----
const Stool: React.FC<{ pos: V3; ry?: number }> = ({ pos, ry = 0 }) => {
  const seat = useMemo(() => lookToon({ color: '#1c2430' }), []);
  const back = useMemo(() => lookToon({ color: '#e07830' }), []);
  return (
    <group position={pos} rotation={[0, ry, 0]}>
      <mesh material={seat} position={[0, 0.45, 0]}>
        <boxGeometry args={[0.45, 0.08, 0.45]} />
      </mesh>
      <mesh material={back} position={[0, 0.85, -0.22]}>
        <boxGeometry args={[0.45, 0.7, 0.08]} />
      </mesh>
      <mesh material={seat} position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.45, 8]} />
      </mesh>
    </group>
  );
};

// ---- monitor: kotak gelap + layar menyala ----
const Monitor: React.FC<{ pos: V3; glow: string; w?: number; h?: number }> = ({ pos, glow, w = 0.9, h = 0.55 }) => {
  const body = useMemo(() => lookToon({ color: '#111418' }), []);
  const glowMat = useMemo(() => new THREE.MeshBasicMaterial({ color: glow }), [glow]);
  return (
    <group position={pos}>
      <mesh material={body} position={[0, 0, -0.02]}>
        <boxGeometry args={[w + 0.06, h + 0.06, 0.05]} />
      </mesh>
      <mesh material={glowMat} position={[0, 0, 0.01]}>
        <planeGeometry args={[w, h]} />
      </mesh>
      <mesh material={body} position={[0, -h / 2 - 0.12, 0]}>
        <boxGeometry args={[0.08, 0.22, 0.04]} />
      </mesh>
    </group>
  );
};

// ---- SetBefore (ruang + set dressing per adegan) ----
export const SetBefore: React.FC<P> = ({ f, st, tod }) => {
  const { name, lf } = shotAt(f);
  const floorGame = useMemo(() => lookToon({ color: '#232a38' }), []);
  const wallGame = useMemo(() => lookToon({ color: '#161c28' }), []);
  const floorHome = useMemo(() => lookToon({ color: '#8a6a4a' }), []);
  const wallHome = useMemo(() => lookToon({ color: '#b8a888' }), []);
  const floorBack = useMemo(() => lookToon({ color: '#3a3a38' }), []);
  const wallBack = useMemo(() => lookToon({ color: '#4a4238' }), []);
  const counterMat = useMemo(() => lookToon({ color: '#2f6f73' }), []);
  const tableMat = useMemo(() => lookToon({ color: '#6b4a2a' }), []);
  const mopStick = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  const mopHead = useMemo(() => lookToon({ color: '#5a7a8a' }), []);
  const phoneBody = useMemo(() => lookToon({ color: '#111418' }), []);
  const inviteTex = useMemo(() => inviteTexture(), []);
  const fotoTex = useMemo(() => fotoTexture(), []);
  const bilikTex = useMemo(() => bilikTexture(), []);
  const phoneTex = useMemo(() => phoneScreenTexture(), []);
  const inviteMat = useMemo(() => new THREE.MeshBasicMaterial({ map: inviteTex }), [inviteTex]);
  const fotoMat = useMemo(() => new THREE.MeshBasicMaterial({ map: fotoTex }), [fotoTex]);
  const bilikMat = useMemo(() => new THREE.MeshBasicMaterial({ map: bilikTex }), [bilikTex]);
  const phoneMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneTex }), [phoneTex]);

  const isGame = name === 's1' || name === 's3' || name === 's4a' || name === 's4b' ||
    name === 's5a' || name === 's5b' || name === 's6' || name === 's7';
  const isHome = name === 's2a' || name === 's2b';
  const isBack = name === 's8a' || name === 's8b' || name === 's9a' || name === 's9b' || name === 's10';

  return (
    <group>
      {/* ============ GAME CENTER (x 0) ============ */}
      {isGame && (
        <group>
          <mesh material={floorGame} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallGame} position={[0, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* papan BILIK 9 di atas meja bilik 9 */}
          <mesh material={bilikMat} position={[SIGN_BILIK9[0], SIGN_BILIK9[1], SIGN_BILIK9[2]]}>
            <planeGeometry args={[1.0, 0.38]} />
          </mesh>
          {/* meja + monitor bilik 9 dan bilik Bayu */}
          <Desk pos={DESK1} w={1.2} d={0.6} />
          <Monitor pos={[SCREEN1[0], SCREEN1[1], 7.2]} glow="#3a7bd5" />
          <Desk pos={DESK2} w={1.2} d={0.6} />
          <Monitor pos={[SCREEN2[0], SCREEN2[1], 7.2]} glow="#2f6f9f" />
          <Stool pos={[-0.5, 0, 8.2]} />
          <Stool pos={[-2.4, 0, 8.2]} />
          {/* counter kasir (hanya s4b) */}
          {name === 's4b' && (
            <mesh material={counterMat} position={[COUNTER_KASIR[0], 0.45, COUNTER_KASIR[2]]}>
              <boxGeometry args={[1.2, 0.9, 0.6]} />
            </mesh>
          )}
          {/* kotak undangan SENJA_09 di monitor bilik 9 (s1) */}
          {st.fx.invite && (
            <mesh material={inviteMat} position={[-0.5, 1.15, 7.28]}>
              <planeGeometry args={[0.85, 0.42]} />
            </mesh>
          )}
          {/* kartu TOLAK (s6, lf < 40) */}
          {st.fx.tolak && (
            <mesh material={inviteMat} position={[-0.5, 1.15, 7.28]}>
              <planeGeometry args={[0.85, 0.42]} />
            </mesh>
          )}
        </group>
      )}

      {/* ============ RUMAH KONTRAKAN (x -14) ============ */}
      {isHome && (
        <group>
          <mesh material={floorHome} position={[-14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallHome} position={[-14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* foto keluarga: Ayah berseragam kru kapal */}
          <mesh material={fotoMat} position={[FOTO_KELUARGA[0], FOTO_KELUARGA[1], FOTO_KELUARGA[2]]}>
            <planeGeometry args={[0.48, 0.6]} />
          </mesh>
          {/* meja + ponsel (chat terakhir Ayah) */}
          <Desk pos={MEJA_RUMAH} w={1.2} d={0.6} />
          <mesh material={phoneBody} position={[-12.8, 0.78, 8.2]} rotation={[-Math.PI / 2, 0, 0.3]}>
            <boxGeometry args={[0.16, 0.02, 0.28]} />
          </mesh>
          <mesh material={phoneMat} position={[-12.8, 0.79, 8.2]} rotation={[-Math.PI / 2, 0, 0.3]}>
            <planeGeometry args={[0.14, 0.22]} />
          </mesh>
        </group>
      )}

      {/* ============ RUANG BELAKANG (x +14) ============ */}
      {isBack && (
        <group>
          <mesh material={floorBack} position={[14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallBack} position={[14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* meja komputer tua + layar oranye ksatria jingga */}
          <Desk pos={DESK_TUA} w={1.2} d={0.6} />
          <Monitor pos={[SCREEN_TUA[0], SCREEN_TUA[1], 7.2]} glow="#e07830" />
          <Stool pos={[14.5, 0, 8.0]} />
          <Stool pos={[15.3, 0, 8.2]} />
          {/* pel bersandar di meja */}
          <mesh material={mopStick} position={[PEL_POS[0], 0.9, PEL_POS[2]]} rotation={[0, 0, 0.35]}>
            <cylinderGeometry args={[0.025, 0.025, 1.6, 8]} />
          </mesh>
          <mesh material={mopHead} position={[PEL_POS[0] - 0.28, 0.12, PEL_POS[2]]} rotation={[0, 0, 0.35]}>
            <boxGeometry args={[0.3, 0.1, 0.08]} />
          </mesh>
        </group>
      )}

      {/* judul layar */}
      {st.fx.title === 'RANK 1 NGAJAK BEBAN MABAR?!' && (
        <TitleCard text="RANK 1 NGAJAK BEBAN MABAR?!" pos={[-0.5, 2.05, 6.8]} w={1.6} />
      )}
      {st.fx.title === 'DIREKRUT TIM PRO?' && (
        <TitleCard text="DIREKRUT TIM PRO?" pos={[0, 2.0, 7.0]} w={1.4} />
      )}
      {st.fx.title === 'PENIPU? STALKER?' && (
        <TitleCard text="PENIPU? STALKER?" pos={[-0.5, 2.0, 7.0]} w={1.4} />
      )}
      {st.fx.title === '13 TAHUN KEMUDIAN' && (
        <TitleCard text="13 TAHUN KEMUDIAN" pos={[14.8, 2.0, 7.8]} w={1.6} />
      )}
      {/* kartu MENANG (s3) */}
      {st.fx.win && (
        <TitleCard text="MENANG" pos={[0, 1.9, 6.9]} w={1.0} />
      )}
      {/* chat SENJA_09 s3: "pelan2 aja. kamu tdk beban." */}
      {st.fx.chatA && name === 's3' && (
        <ChatCard who="SENJA_09" lines={['pelan2 aja.', 'kamu tdk beban.']} pos={[0.6, 1.55, 6.8]} w={1.2} />
      )}
      {/* chat SENJA_09 s5a: "sdh makan? jgn pulang kemaleman." */}
      {st.fx.chatA && name === 's5a' && (
        <ChatCard who="SENJA_09" lines={['sdh makan?', 'jgn pulang kemaleman.']} pos={[-0.5, 1.6, 6.9]} w={1.3} />
      )}
      {/* chat Raka s5b: "Kamu siapa sih? Mau minta akun gue ya?" */}
      {st.fx.chatB && (
        <ChatCard who="RAKA" lines={['Kamu siapa sih?', 'Mau minta akun gue ya?']} pos={[-0.5, 1.6, 6.9]} w={1.3} />
      )}
      {/* tiga titik mengetik (s5b) */}
      {st.fx.dots && (
        <TitleCard text="..." pos={[-0.5, 1.35, 6.9]} w={0.5} />
      )}
      {/* ping merah 280 ms (s4a lorong, s8b ruang belakang — ry π/2 karena kamera az 90) */}
      {st.fx.ping && name === 's4a' && (
        <TitleCard text="PING 280 ms" pos={[-0.5, 2.15, 6.9]} w={1.0} />
      )}
      {st.fx.ping && name === 's8b' && (
        <TitleCard text="PING 280 ms" pos={[14.5, 2.0, 7.8]} w={1.0} ry={Math.PI / 2} />
      )}
      {/* "maaf. ayah cuma kangen." (s6) */}
      {st.fx.maaf && (
        <ChatCard who="SENJA_09" lines={['maaf.', 'ayah cuma kangen.']} pos={[1.2, 1.6, 7.6]} w={1.2} />
      )}
      {/* balasan s7: "kalau di kapal, kita bisa ketemu di sini." */}
      {st.fx.reply && (
        <ChatCard who="SENJA_09" lines={['kalau di kapal,', 'kita bisa ketemu di sini.']} pos={[0.6, 1.6, 7.0]} w={1.3} />
      )}
      {/* CTA s10: 4 kartu pendek (pola roti s10) */}
      {st.fx.cta && (<>
        <TitleCard text="KALAU KAMU JADI RAKA:" pos={[14.8, 1.5, 7.8]} w={1.2} />
        <TitleCard text="MARAH KARENA DIBOHONGI," pos={[14.8, 1.35, 7.8]} w={1.2} />
        <TitleCard text="ATAU LANGSUNG PELUK AYAHMU?" pos={[14.8, 1.2, 7.8]} w={1.2} />
        <TitleCard text="TULIS DI KOMENTAR." pos={[14.8, 1.05, 7.8]} w={1.1} />
      </>)}
    </group>
  );
};

// ---- SetAfter (prop melekat pada aktor: pel, perisai, ponsel) ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat).
  const shieldTex = useMemo(() => shieldTexture(), []);
  const shieldMat = useMemo(() => new THREE.MeshBasicMaterial({ map: shieldTex, transparent: true }), [shieldTex]);
  const mopStickMat = useMemo(() => lookToon({ color: '#8a6b46' }), []);
  const mopHeadMat = useMemo(() => lookToon({ color: '#5a7a8a' }), []);
  const phoneBodyMat = useMemo(() => lookToon({ color: '#111418' }), []);
  const phoneMat2 = useMemo(() => phoneScreenTexture(), []);
  const phoneScreenMat = useMemo(() => new THREE.MeshBasicMaterial({ map: phoneMat2 }), [phoneMat2]);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];
  const camDir = (p: THREE.Vector3) => new THREE.Vector3(cam.x - p.x, 0, cam.z - p.z).normalize();
  const ryOf = (p: THREE.Vector3) => Math.atan2(cam.x - p.x, cam.z - p.z);

  // Pel di tangan ayahgame (s4a, saat mengepel di lorong).
  if (st.fx.mop) {
    const w = find('ayahgame');
    if (w) {
      const h = w.pts.handR;
      out.push(
        <group key="mop" position={[h.x, h.y, h.z]} rotation={[0, 0, 0.3]}>
          <mesh material={mopStickMat} position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 1.4, 8]} />
          </mesh>
          <mesh material={mopHeadMat} position={[0, -0.25, 0]}>
            <boxGeometry args={[0.3, 0.1, 0.08]} />
          </mesh>
        </group>,
      );
    }
  }
  // Perisai bergambar perahu di tangan senja (s3/s6/s7).
  if (st.fx.shield) {
    const w = find('senja');
    if (w) {
      const h = w.pts.handL;
      out.push(
        <mesh key="shield" material={shieldMat} position={[h.x, h.y + 0.1, h.z]} rotation={[0, ryOf(new THREE.Vector3(h.x, h.y, h.z)), 0]}>
          <planeGeometry args={[0.32, 0.4]} />
        </mesh>,
      );
    }
  }
  // Ponsel di tangan Raka dewasa (s10, membuka akun game lama).
  if (st.fx.phone && name === 's10') {
    const w = find('raka');
    if (w) {
      const h = w.pts.handR;
      out.push(
        <group key="phone" position={[h.x, h.y, h.z]}>
          <mesh material={phoneBodyMat} position={[0, 0, 0]}>
            <boxGeometry args={[0.1, 0.18, 0.02]} />
          </mesh>
          <mesh material={phoneScreenMat} position={[0, 0, 0.012]}>
            <planeGeometry args={[0.08, 0.14]} />
          </mesh>
        </group>,
      );
    }
  }
  return <>{out}</>;
};
