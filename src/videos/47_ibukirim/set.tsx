// "IBU KIRIM UANG" — set: kamar malam biru bersih (s1-s6) -> dapur hangat
// kekuningan lembut (s7-s10). Kartu HP BESAR berteks terbaca di ukuran kecil,
// satu benda penting per adegan, motif bintang/kilau lembut, title + CTA besar.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import type { Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/47_ibukirim_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

type Furn = [number, number, number, number, number, number, string];
const NIGHT_FURN: Furn[] = [
  [0.95, 0.22, 8.35, 2.3, 0.44, 0.95, "#26305a"],          // kasur
  [1.55, 0.5, 8.35, 0.7, 0.14, 0.6, "#c4cbe8"],            // bantal
  [-1.95, 1.95, 5.36, 1.0, 1.35, 0.1, "#0e1734"],          // jendela malam
  [-1.72, 2.32, 5.38, 0.3, 0.3, 0.06, "#f4e8b8"],          // bulan
  [1.98, 2.25, 5.36, 0.58, 0.58, 0.1, "#c9c2ae"],          // jam dinding 03.03
  [1.98, 2.38, 5.42, 0.07, 0.3, 0.05, "#2a2a34"],          // jarum jam
  [2.08, 2.25, 5.42, 0.26, 0.07, 0.05, "#2a2a34"],
  [-0.15, 0.32, 8.5, 1.5, 0.64, 0.75, "#1d2547"],          // meja rendah
];
const KITCHEN_FURN: Furn[] = [
  [0, 0.4, 6.05, 4.6, 0.8, 0.7, "#8a5f3a"],               // counter dapur
  [-1.7, 2.15, 5.36, 1.15, 0.95, 0.1, "#75502f"],          // lemari dinding
  [1.75, 2.15, 5.36, 1.15, 0.95, 0.1, "#75502f"],
  [0, 2.95, 6.6, 0.55, 0.3, 0.55, "#f0c070"],              // lampu gantung hangat
  [0, 0.24, 8.5, 2.7, 0.48, 0.8, "#6e4c2e"],               // meja makan
];
const SHOT_STYLE: Record<string, { wall: string; floor: string; furniture: Furn[] }> = {
  s1: { wall: "#1e2748", floor: "#151b36", furniture: NIGHT_FURN },
  s2: { wall: "#1e2748", floor: "#151b36", furniture: NIGHT_FURN },
  s3: { wall: "#1e2748", floor: "#151b36", furniture: [...NIGHT_FURN,
    [-0.35, 0.68, 8.45, 0.62, 0.07, 0.5, "#d8d2c2"]] },    // piring kosong
  s4: { wall: "#1e2748", floor: "#151b36", furniture: NIGHT_FURN },
  s5: { wall: "#1b2344", floor: "#131933", furniture: [...NIGHT_FURN,
    [0.55, 0.68, 8.45, 0.34, 0.06, 0.2, "#0c0c12"]] },     // HP Ibu mati, jauh
  s6: { wall: "#192040", floor: "#11172e", furniture: [...NIGHT_FURN,
    [1.6, 1.32, 5.36, 0.95, 2.64, 0.1, "#e8b968"]] },      // pintu dapur bercahaya
  s7: { wall: "#d9b078", floor: "#7a5a3a", furniture: KITCHEN_FURN },
  s8: { wall: "#d9b078", floor: "#7a5a3a", furniture: [...KITCHEN_FURN,
    [0.55, 0.55, 8.45, 0.24, 0.14, 0.24, "#f8f2e2"]] },    // gelas teh Ayah
  s9: { wall: "#deb87f", floor: "#7f603c", furniture: KITCHEN_FURN },
  s10: { wall: "#deb87f", floor: "#7f603c", furniture: KITCHEN_FURN },
};

type PropDef = { dx: number; y: number; z: number; w: number; h: number; bg: string; fg: string; accent: string; header: string; lines: string[] };
const PHONE = { dx: 0.68, y: 1.55, z: 6.9, w: 1.38, h: 1.08, bg: "#101a30", fg: "#ffffff", accent: "#2e9a5a" };
const PROPS: Record<string, PropDef> = {
  hp1: { ...PHONE, header: "TRANSFER MASUK", lines: ["IBU", "Rp3.030", "03.03"] },
  hp2: { ...PHONE, header: "IBU • 03.03", lines: ["Rp3.030", "\"Jangan", "begadang.\""] },
  hp3: { ...PHONE, header: "IBU • 03.03", lines: ["Rp3.030", "\"Makan dulu,", "baru mikir.\""] },
  chat: { ...PHONE, accent: "#3a6ad8", header: "TEMAN", lines: ["\"Bro, pinjam", "dulu ya.\"", "IBU: Rp3.030"] },
  hp5: { ...PHONE, header: "IBU • 03.03", lines: ["Rp3.030", "\"HP ibu jangan", "dimatikan.\""] },
  pintu: { dx: 0.3, y: 1.95, z: 6.9, w: 1.38, h: 1.0, bg: "#2a1e10", fg: "#ffe8c0", accent: "#d89a3a", header: "DAPUR • 03.03", lines: ["cahaya kuning", "langkah pelan"] },
  hp7: { dx: 0.05, y: 2.02, z: 6.9, w: 1.4, h: 0.92, bg: "#101a30", fg: "#ffffff", accent: "#d89a3a", header: "AKUN IBU", lines: ["terbuka di HP AYAH"] },
  teh: { dx: 0.0, y: 2.02, z: 6.9, w: 1.4, h: 0.92, bg: "#f8f0dc", fg: "#4a3420", accent: "#a87a3a", header: "MEJA DAPUR", lines: ["gelas teh Ayah", "diam lama"] },
  hp9: { dx: 0.05, y: 2.02, z: 6.9, w: 1.4, h: 0.92, bg: "#101a30", fg: "#ffffff", accent: "#2e9a5a", header: "Rp3.030", lines: ["03.03 = jam lahirku"] },
  hp10: { dx: 1.15, y: 1.6, z: 6.9, w: 1.18, h: 0.95, bg: "#101a30", fg: "#ffffff", accent: "#2e9a5a", header: "KIRIM BALIK", lines: ["Rp3.030", "\"Sudah makan,", "Yah.\""] },
};
const MOTIF_COLORS: string[] = ["#ffe9a8", "#ffd97a", "#fff3c8", "#f7c95e", "#ffe9a8", "#ffd97a"];
const CTA_LINES: string[] = ["TIM LANGSUNG PELUK", "ATAU TIM PURA-PURA", "TIDAK TAHU?"];

function titleTexture(text: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 160;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 1024, 160); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.strokeStyle = '#000'; g.lineJoin = 'round';
  g.font = '900 84px "Archivo Black", Impact, sans-serif';
  if (g.measureText(text).width <= 950) {
    g.lineWidth = 18; g.strokeText(text, 512, 84); g.fillStyle = '#ffe45e'; g.fillText(text, 512, 84);
  } else {
    g.font = '900 64px "Archivo Black", Impact, sans-serif';
    const words = text.split(' '); let l1 = '', l2 = '';
    for (const w of words) { if (g.measureText(l1 + ' ' + w).width < 950) l1 += (l1 ? ' ' : '') + w; else l2 += (l2 ? ' ' : '') + w; }
    g.lineWidth = 16; g.strokeText(l1, 512, 52); g.fillStyle = '#ffe45e'; g.fillText(l1, 512, 52);
    g.strokeText(l2, 512, 116); g.fillStyle = '#ffe45e'; g.fillText(l2, 512, 116);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const TitleCard: React.FC<{ text: string; pos: V3; w: number }> = ({ text, pos, w }) => {
  const tex = useMemo(() => titleTexture(text), [text]);
  return (<mesh position={pos}><planeGeometry args={[w, w * 160 / 1024]} />
    <meshBasicMaterial map={tex} transparent depthWrite={false} /></mesh>);
};

function propTexture(d: PropDef): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 720; c.height = 560;
  const g = c.getContext('2d')!;
  g.fillStyle = d.bg; g.fillRect(0, 0, 720, 560);
  g.strokeStyle = d.accent; g.lineWidth = 14; g.strokeRect(9, 9, 702, 542);
  g.fillStyle = d.accent; g.fillRect(0, 0, 720, 96);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 48px system-ui'; g.fillText(d.header, 360, 52);
  g.fillStyle = d.fg;
  const longest = Math.max(...d.lines.map((l) => l.length), 1);
  const size = Math.min(76, Math.floor(640 / (longest * 0.58)));
  g.font = `900 ${size}px system-ui`;
  const lh = Math.min(112, 400 / Math.max(d.lines.length, 1));
  let y = 96 + (464 - lh * (d.lines.length - 1)) / 2;
  for (const line of d.lines) { g.fillText(line, 360, y); y += lh; }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function motifTexture(col: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = col;
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 54 : 24, a = -Math.PI / 2 + i * Math.PI / 5;
    const x = 64 + r * Math.cos(a), y = 64 + r * Math.sin(a);
    if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.closePath(); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const style = SHOT_STYLE[name];
  const floorMat = useMemo(() => lookToon({ color: style.floor }), [style.floor]);
  const wallMat = useMemo(() => lookToon({ color: style.wall }), [style.wall]);
  const furnMats = useMemo(() => {
    const m: Record<string, THREE.Material> = {};
    for (const b of style.furniture) if (!m[b[6]]) m[b[6]] = lookToon({ color: b[6] });
    return m;
  }, [style]);
  const propMats = useMemo(() => {
    const m: Record<string, THREE.Material> = {};
    for (const [k, d] of Object.entries(PROPS))
      m[k] = new THREE.MeshBasicMaterial({ map: propTexture(d) });
    return m;
  }, []);
  const motifMats = useMemo(() => MOTIF_COLORS.map((col) =>
    new THREE.MeshBasicMaterial({ map: motifTexture(col), transparent: true, depthWrite: false })), []);

  return (
    <group>
      <mesh material={floorMat} position={[0, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 5.5]} /></mesh>
      <mesh material={wallMat} position={[0, 1.9, 5.25]}><boxGeometry args={[7, 3.8, 0.12]} /></mesh>
      {style.furniture.map((b, i) => (
        <mesh key={i} material={furnMats[b[6]]} position={[b[0], b[1], b[2]]}>
          <boxGeometry args={[b[3], b[4], b[5]]} /></mesh>
      ))}
      {st.fx.props.map((key) => {
        const d = PROPS[key];
        if (!d) return null;
        return (<mesh key={key} material={propMats[key]}
          position={[d.dx, d.y, d.z]}><planeGeometry args={[d.w, d.h]} /></mesh>);
      })}
      {st.fx.motif && motifMats.map((m, i) => {
        const ph = (lf * 0.01 + i * 0.19) % 1;
        return (<mesh key={i} material={m}
          position={[-1.5 + i * 0.55, 2.75 + Math.abs(Math.sin(ph * Math.PI)) * 0.35, 7.1]}
          rotation={[0, 0, (ph - 0.5) * 0.7]}>
          <planeGeometry args={[0.15, 0.15]} /></mesh>);
      })}
      {st.fx.title && <TitleCard text={st.fx.title} pos={[0, 2.52, 7.6]} w={1.9} />}
      {st.fx.cta && CTA_LINES.map((line, i) => (
        <TitleCard key={i} text={line} pos={[0.05, 2.82 - i * 0.34, 7.4]} w={1.7} />
      ))}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
