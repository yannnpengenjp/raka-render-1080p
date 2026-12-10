// "Jawaban Yang Sama" — set (kelas x 0 + lorong/gerbang x -14 + warung/ruang
// guru x +14, dibangun dari primitif kit). TIDAK ada aset luar.
// KELAS: lantai + dinding + papan tulis + bangku kelas + jam dinding.
// LORONG/GERBANG: mading (kertas beasiswa pink) + mobil hitam mengilap.
// WARUNG/RUANG GURU: meja warung + meja guru + kertas jawaban.
// Lembar jawaban: tekstur kanvas (1. A  2. C  3. B  4. D ... + "R" terbalik
// di pojok + "92"). Mobil hitam: bodi + kaca + 4 roda.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { charPts } from '../../engine/camera/camera';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import {
  PAPER_DUO, MADING, CAR_BLACK, PAPER_HOLD, FORMULIR, type Stage,
} from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/19_jawaban_voice.mp3', bed: null };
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

// Lembar jawaban: A-C-B-D + "R" terbalik di pojok + nilai 92.
function paperTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 360; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 360, 480);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 3; g.strokeRect(4, 4, 352, 472);
  g.fillStyle = '#2a2018'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 34px system-ui, sans-serif';
  const rows = ['1.  A', '2.  C', '3.  B', '4.  D', '5.  A', '6.  C', '7.  B'];
  rows.forEach((r, i) => g.fillText(r, 40, 70 + i * 52));
  g.fillStyle = '#c8432a'; g.font = '900 52px system-ui, sans-serif';
  g.fillText('92', 270, 420);
  // "R" terbalik di pojok kanan atas (tanda tangan Raka)
  g.save();
  g.translate(300, 50); g.rotate(Math.PI);
  g.fillStyle = '#2a2018'; g.font = '900 44px system-ui, sans-serif';
  g.fillText('R', -22, 16);
  g.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Kertas beasiswa pink di mading.
function scholarshipTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f4a8c0'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = '#c8432a'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 368);
  g.fillStyle = '#2a2018'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 52px system-ui, sans-serif';
  g.fillText('BEASISWA', 256, 110);
  g.fillText('PERINGKAT 1', 256, 180);
  g.font = '700 34px system-ui, sans-serif';
  g.fillText('BEBAS BIAYA', 256, 260);
  g.fillText('SAMPAI SMA', 256, 310);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Papan tulis s10: "R" terbalik dan "B" kecil di pojok.
function boardTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2f6f73'; g.fillRect(0, 0, 1024, 384);
  g.fillStyle = '#f8f4ea'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '700 60px system-ui, sans-serif';
  g.fillText('Ujian Matematika', 40, 80);
  g.font = '900 90px system-ui, sans-serif';
  g.fillText('R', 880, 300);
  g.fillText('B', 950, 300);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Formulir s9: "PERINGKAT 1" dicoret, "2 PENERIMA" ditulis.
function formulirTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = '#8a6b46'; g.lineWidth = 3; g.strokeRect(4, 4, 504, 376);
  g.fillStyle = '#2a2018'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 40px system-ui, sans-serif';
  g.fillText('FORMULIR BEASISWA', 256, 80);
  g.font = '900 56px system-ui, sans-serif';
  g.fillText('PERINGKAT 1', 256, 170);
  g.strokeStyle = '#c8432a'; g.lineWidth = 6;
  g.beginPath(); g.moveTo(80, 170); g.lineTo(432, 170); g.stroke();
  g.fillStyle = '#2f6f73'; g.font = '900 60px system-ui, sans-serif';
  g.fillText('2 PENERIMA', 256, 270);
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

// ---- mobil hitam mengilap: bodi + kaca + 4 roda ----
const Car: React.FC<{ pos: V3 }> = ({ pos }) => {
  const bodyMat = useMemo(() => lookToon({ color: '#141416' }), []);
  const glassMat = useMemo(() => lookToon({ color: '#4a6a8a' }), []);
  const wheelMat = useMemo(() => lookToon({ color: '#1c1c1e' }), []);
  return (
    <group position={pos}>
      <mesh material={bodyMat} position={[0, 0.45, 0]}>
        <boxGeometry args={[2.2, 0.55, 0.9]} />
      </mesh>
      <mesh material={glassMat} position={[-0.2, 0.85, 0]}>
        <boxGeometry args={[1.2, 0.35, 0.8]} />
      </mesh>
      {[[-0.75, 0.42], [0.75, 0.42], [-0.75, -0.42], [0.75, -0.42]].map(([dx, dz]) => (
        <mesh key={dx + '_' + dz} material={wheelMat} position={[dx, 0.2, dz]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.08, 12]} />
        </mesh>
      ))}
    </group>
  );
};

// ---- bangku kelas: papan + kaki ----
const Desk: React.FC<{ pos: V3; w?: number }> = ({ pos, w = 1.2 }) => {
  const wood = useMemo(() => lookToon({ color: '#9a6a3a' }), []);
  const leg = useMemo(() => lookToon({ color: '#5a3d24' }), []);
  return (
    <group position={pos}>
      <mesh material={wood} position={[0, 0.72, 0]}>
        <boxGeometry args={[w, 0.06, 0.6]} />
      </mesh>
      {[[-w / 2 + 0.05, -0.25], [w / 2 - 0.05, -0.25], [-w / 2 + 0.05, 0.25], [w / 2 - 0.05, 0.25]].map(([dx, dz]) => (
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
  const boardMat = useMemo(() => lookToon({ color: '#2f6f73' }), []);
  const counterMat = useMemo(() => lookToon({ color: '#7a5a3a' }), []);
  const paperTex = useMemo(() => paperTexture(), []);
  const scholTex = useMemo(() => scholarshipTexture(), []);
  const boardTex = useMemo(() => boardTexture(), []);
  const formTex = useMemo(() => formulirTexture(), []);
  const paperMat = useMemo(() => new THREE.MeshBasicMaterial({ map: paperTex }), [paperTex]);
  const scholMat = useMemo(() => new THREE.MeshBasicMaterial({ map: scholTex }), [scholTex]);
  const boardTexMat = useMemo(() => new THREE.MeshBasicMaterial({ map: boardTex }), [boardTex]);
  const formMat = useMemo(() => new THREE.MeshBasicMaterial({ map: formTex }), [formTex]);

  const isKelas = name === 's1' || name === 's3' || name === 's5' || name === 's10';
  const isLorong = name === 's2' || name === 's8';
  const isGuru = name === 's4' || name === 's6' || name === 's7' || name === 's9';

  return (
    <group>
      {/* ============ KELAS (x 0) ============ */}
      {isKelas && (
        <group>
          <mesh material={floorMat} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[0, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* papan tulis (s10: R terbalik + B) */}
          <mesh material={name === 's10' ? boardTexMat : boardMat} position={[0, 1.8, 5.32]}>
            <planeGeometry args={[3.0, 1.2]} />
          </mesh>
          {/* bangku kelas */}
          <Desk pos={[-0.9, 0, 8.0]} />
          <Desk pos={[0.3, 0, 8.0]} />
          <Desk pos={[1.5, 0, 8.4]} />
          {/* dua lembar jawaban berdampingan (s1/s5) */}
          {st.fx.paperDuo && (
            <group>
              <mesh material={paperMat} position={[-0.9, 0.78, 7.9]} rotation={[-Math.PI / 2, 0, 0.1]}>
                <planeGeometry args={[0.3, 0.4]} />
              </mesh>
              <mesh material={paperMat} position={[0.3, 0.78, 7.9]} rotation={[-Math.PI / 2, 0, -0.1]}>
                <planeGeometry args={[0.3, 0.4]} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* ============ LORONG + GERBANG (x -14) ============ */}
      {isLorong && (
        <group>
          <mesh material={asphaltMat} position={[-14, 0, 9]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 8]} />
          </mesh>
          <mesh material={wallDark} position={[-14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* mading + kertas beasiswa pink (s2) */}
          {name === 's2' && (
            <group>
              <mesh material={counterMat} position={[-14.5, 1.6, 5.32]}>
                <boxGeometry args={[2.4, 1.6, 0.1]} />
              </mesh>
              <mesh material={scholMat} position={[MADING[0], MADING[1], MADING[2]]}>
                <planeGeometry args={[0.9, 0.68]} />
              </mesh>
            </group>
          )}
          {/* mobil hitam mengilap (s2 latar, s8 reveal) */}
          {st.fx.car && <Car pos={CAR_BLACK} />}
        </group>
      )}

      {/* ============ WARUNG + RUANG GURU (x +14) ============ */}
      {isGuru && (
        <group>
          <mesh material={floorMat} position={[14, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 5.5]} />
          </mesh>
          <mesh material={wallMat} position={[14, 1.9, 5.25]}>
            <boxGeometry args={[7, 3.8, 0.12]} />
          </mesh>
          {/* meja warung (s4) */}
          {name === 's4' && (
            <mesh material={counterMat} position={[15.2, 0.45, 6.4]}>
              <boxGeometry args={[1.6, 0.9, 0.6]} />
            </mesh>
          )}
          {/* meja guru (s6/s7/s9) */}
          {(name === 's6' || name === 's7' || name === 's9') && (
            <group>
              <Desk pos={[14.0, 0, 8.2]} w={2.0} />
              {/* dua lembar jawaban di meja (s6) */}
              {st.fx.paperDuo && (
                <group>
                  <mesh material={paperMat} position={[13.6, 0.78, 8.1]} rotation={[-Math.PI / 2, 0, 0.1]}>
                    <planeGeometry args={[0.3, 0.4]} />
                  </mesh>
                  <mesh material={paperMat} position={[14.4, 0.78, 8.1]} rotation={[-Math.PI / 2, 0, -0.1]}>
                    <planeGeometry args={[0.3, 0.4]} />
                  </mesh>
                </group>
              )}
              {/* kertas diterawang ke jendela (s7) */}
              {st.fx.paperHold && (
                <mesh material={paperMat} position={[PAPER_HOLD[0], PAPER_HOLD[1], PAPER_HOLD[2]]}>
                  <planeGeometry args={[0.36, 0.48]} />
                </mesh>
              )}
              {/* formulir "2 PENERIMA" (s9) */}
              {st.fx.formulir && (
                <mesh material={formMat} position={[FORMULIR[0], FORMULIR[1], FORMULIR[2]]}>
                  <planeGeometry args={[0.5, 0.38]} />
                </mesh>
              )}
            </group>
          )}
        </group>
      )}

      {/* judul layar — pola pemenang: kartu kecil di dekat kepala subjek */}
      {st.fx.title === 'NYONTEK TERUS. NILAI KEMBAR.' && (
        <TitleCard text="NYONTEK TERUS. NILAI KEMBAR." pos={[-0.6, 2.05, 7.6]} w={1.7} />
      )}
      {st.fx.title === 'DIA NUMPANG PINTER?' && (
        <TitleCard text="DIA NUMPANG PINTER?" pos={[-0.6, 2.05, 7.6]} w={1.4} />
      )}
      {st.fx.title === 'KETAHUAN!' && (
        <TitleCard text="KETAHUAN!" pos={[-0.6, 2.05, 7.6]} w={1.0} />
      )}
      {st.fx.title === '2 PENERIMA.' && (
        <TitleCard text="2 PENERIMA." pos={[14.0, 2.05, 7.6]} w={1.1} />
      )}
      {/* CTA s10: 4 kartu pendek (pola pesan s10) */}
      {st.fx.cta && (<>
        <TitleCard text="KALAU KAMU JADI BIMA," pos={[-1.2, 1.4, 12.0]} w={1.3} />
        <TitleCard text="RELA NGALAH" pos={[-1.2, 1.16, 12.0]} w={1.3} />
        <TitleCard text="DEMI SAHABAT?" pos={[-1.2, 0.92, 12.0]} w={1.3} />
        <TitleCard text="TULIS DI KOMENTAR." pos={[-1.2, 0.68, 12.0]} w={1.3} />
      </>)}
    </group>
  );
};

// ---- SetAfter (prop melekat pada aktor: penghapus putih besar Bima) ----
export const SetAfter: React.FC<P> = ({ f, st, cam, vel }) => {
  const { name } = shotAt(f);
  // Hooks HARUS di atas (tanpa syarat).
  const eraserMat = useMemo(() => lookToon({ color: '#f4f4f0' }), []);
  const find = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i < 0 ? null : { p: st.people[i], pts: charPts(st.people[i], f, cam, vel[i]) };
  };
  const out: React.ReactNode[] = [];

  // Penghapus putih besar di tangan Bima (s1/s5 — cepat habis karena ia
  // menghapus jawaban benarnya sendiri; s10 di tangan Raka dewasa).
  if (st.fx.eraser) {
    const who = name === 's10' ? 'raka' : 'bima15';
    const w = find(who);
    if (w) {
      const h = w.pts.handR;
      out.push(
        <mesh key="eraser" material={eraserMat} position={[h.x, h.y, h.z]}>
          <boxGeometry args={[0.12, 0.05, 0.07]} />
        </mesh>,
      );
    }
  }
  return <>{out}</>;
};
