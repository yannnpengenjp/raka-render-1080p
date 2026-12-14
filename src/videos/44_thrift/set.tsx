// "JAKET THRIFT BERNAMA" — set: zona per adegan, kartu prop berteks, motif melayang,
// title card + CTA. Pola 36_brainrot/set.tsx.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import type { Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/44_thrift_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

const SHOT_ZONE: Record<string, number> = {"s1": 0, "s2": 0, "s3": -14, "s4": -14, "s5": -14, "s6": -14, "s7": -14, "s8": 0, "s9": -14, "s10": 0};
const SHOT_STYLE: Record<string, { wall: string; floor: string; furniture: [number, number, number, number, number, number, string][] }> = {"s1": {"wall": "#c8a878", "floor": "#8a7a62", "furniture": [[0, 0.4, 8.55, 3.4, 0.8, 0.6, "#7a5a3a"], [-2.0, 1.5, 5.36, 1.2, 1.6, 0.1, "#2c4a7a"], [2.0, 1.5, 5.36, 1.2, 1.6, 0.1, "#3a5a8a"]]}, "s2": {"wall": "#c8a878", "floor": "#8a7a62", "furniture": [[0, 0.4, 8.55, 3.4, 0.8, 0.6, "#7a5a3a"], [-2.0, 1.5, 5.36, 1.2, 1.6, 0.1, "#2c4a7a"], [2.0, 1.5, 5.36, 1.2, 1.6, 0.1, "#3a5a8a"]]}, "s3": {"wall": "#d8c8a8", "floor": "#8a6a4a", "furniture": [[0, 0.35, 8.55, 2.6, 0.7, 0.6, "#6a5a42"], [1.95, 1.55, 5.36, 1.1, 1.3, 0.1, "#2c4a7a"], [-1.95, 1.1, 5.36, 0.95, 2.2, 0.1, "#6a4a3a"]]}, "s4": {"wall": "#d8c8a8", "floor": "#8a6a4a", "furniture": [[0, 0.35, 8.55, 2.6, 0.7, 0.6, "#6a5a42"], [1.95, 1.55, 5.36, 1.1, 1.3, 0.1, "#2c4a7a"], [-1.95, 1.1, 5.36, 0.95, 2.2, 0.1, "#6a4a3a"]]}, "s5": {"wall": "#d8c8a8", "floor": "#8a6a4a", "furniture": [[0, 0.35, 8.55, 2.6, 0.7, 0.6, "#6a5a42"], [1.95, 1.55, 5.36, 1.1, 1.3, 0.1, "#2c4a7a"], [-1.95, 1.1, 5.36, 0.95, 2.2, 0.1, "#6a4a3a"]]}, "s6": {"wall": "#d8c8a8", "floor": "#8a6a4a", "furniture": [[0, 0.35, 8.55, 2.6, 0.7, 0.6, "#6a5a42"], [1.95, 1.55, 5.36, 1.1, 1.3, 0.1, "#2c4a7a"], [-1.95, 1.1, 5.36, 0.95, 2.2, 0.1, "#6a4a3a"]]}, "s7": {"wall": "#d8c8a8", "floor": "#8a6a4a", "furniture": [[0, 0.35, 8.55, 2.6, 0.7, 0.6, "#6a5a42"], [1.95, 1.55, 5.36, 1.1, 1.3, 0.1, "#2c4a7a"], [-1.95, 1.1, 5.36, 0.95, 2.2, 0.1, "#6a4a3a"]]}, "s8": {"wall": "#c8a878", "floor": "#8a7a62", "furniture": [[0, 0.4, 8.55, 3.4, 0.8, 0.6, "#7a5a3a"], [-2.0, 1.5, 5.36, 1.2, 1.6, 0.1, "#2c4a7a"], [2.0, 1.5, 5.36, 1.2, 1.6, 0.1, "#3a5a8a"]]}, "s9": {"wall": "#d8c8a8", "floor": "#8a6a4a", "furniture": [[0, 0.35, 8.55, 2.6, 0.7, 0.6, "#6a5a42"], [1.95, 1.55, 5.36, 1.1, 1.3, 0.1, "#2c4a7a"], [-1.95, 1.1, 5.36, 0.95, 2.2, 0.1, "#6a4a3a"]]}, "s10": {"wall": "#c8a878", "floor": "#8a7a62", "furniture": [[0, 0.4, 8.55, 3.4, 0.8, 0.6, "#7a5a3a"], [-2.0, 1.5, 5.36, 1.2, 1.6, 0.1, "#2c4a7a"], [2.0, 1.5, 5.36, 1.2, 1.6, 0.1, "#3a5a8a"]]}};
type PropDef = { dx: number; y: number; z: number; w: number; h: number; bg: string; fg: string; accent: string; header: string; lines: string[]; align: string };
const PROPS: Record<string, PropDef> = {"jaket": {"dx": 0.35, "y": 1.35, "z": 6.9, "w": 1.0, "h": 0.85, "bg": "#2c4a7a", "fg": "#ffffff", "accent": "#FFD21F", "header": "JAKET JINS BEKAS", "lines": ["label jahitan: R.A.", "satu kancing kuning", "Rp 50.000"], "align": "center"}, "jaket2": {"dx": 0.35, "y": 1.35, "z": 6.9, "w": 1.0, "h": 0.85, "bg": "#2c4a7a", "fg": "#ffffff", "accent": "#FFD21F", "header": "JAKET JINS BEKAS", "lines": ["label jahitan: R.A.", "satu kancing kuning", "Rp 50.000"], "align": "center"}, "amplop": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 0.95, "h": 0.71, "bg": "#f2d878", "fg": "#5a3a10", "accent": "#c86a10", "header": "AMPLOP KUNING TUA", "lines": ["Untuk Raka."], "align": "center"}, "surat": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 1.0, "h": 0.75, "bg": "#f8ecd0", "fg": "#2a2018", "accent": "#8a6a42", "header": "SURAT 16 TAHUN LALU", "lines": ["Untuk Raka.", "Kalau kamu baca ini,", "kamu sudah besar.", "Maaf, Ayah belum bisa kasih banyak..."], "align": "left"}, "tagihan": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 0.95, "h": 0.71, "bg": "#f4f6f8", "fg": "#2a2018", "accent": "#3a6ad8", "header": "SURAT TAGIHAN", "lines": ["atas nama", "Rahmat Adi"], "align": "center"}, "halaman2": {"dx": 0.1, "y": 1.5, "z": 6.9, "w": 1.05, "h": 0.79, "bg": "#fffdf4", "fg": "#2a2018", "accent": "#FFD21F", "header": "HALAMAN KEDUA", "lines": ["Jaket ini Ayah tebus lagi buat kamu.", "Ayah nggak pandai ngomong.", "Tapi Ayah sayang kamu, dari dulu."], "align": "left"}};
const MOTIF_KIND = 'button';
const MOTIF_COLORS: string[] = ["#FFD21F", "#f2b234", "#ffe98a", "#FFD21F", "#f2b234", "#ffe98a"];
const CTA_LINES: string[] = ["BARANG BEKAS APA YANG", "CERITANYA PALING BERHARGA", "BUAT KAMU? KOMENTAR!"];

function titleTexture(text: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 160;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 1024, 160); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.strokeStyle = '#000'; g.lineJoin = 'round';
  g.font = '900 84px "Archivo Black", Impact, sans-serif';
  if (g.measureText(text).width <= 950) {
    g.lineWidth = 14; g.strokeText(text, 512, 84); g.fillStyle = '#fff'; g.fillText(text, 512, 84);
  } else {
    g.font = '900 64px "Archivo Black", Impact, sans-serif';
    const words = text.split(' '); let l1 = '', l2 = '';
    for (const w of words) { if (g.measureText(l1 + ' ' + w).width < 950) l1 += (l1 ? ' ' : '') + w; else l2 += (l2 ? ' ' : '') + w; }
    g.lineWidth = 12; g.strokeText(l1, 512, 52); g.fillStyle = '#fff'; g.fillText(l1, 512, 52);
    g.strokeText(l2, 512, 116); g.fillText(l2, 512, 116);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const TitleCard: React.FC<{ text: string; pos: V3; w: number }> = ({ text, pos, w }) => {
  const tex = useMemo(() => titleTexture(text), [text]);
  return (<mesh position={pos}><planeGeometry args={[w, w * 160 / 1024]} />
    <meshBasicMaterial map={tex} transparent depthWrite={false} /></mesh>);
};
function propTexture(d: PropDef): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 640; c.height = 480;
  const g = c.getContext('2d')!;
  g.fillStyle = d.bg; g.fillRect(0, 0, 640, 480);
  g.strokeStyle = d.accent; g.lineWidth = 12; g.strokeRect(8, 8, 624, 464);
  let y = 70;
  if (d.header) {
    g.fillStyle = d.accent; g.fillRect(0, 0, 640, 84);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 42px system-ui'; g.fillText(d.header, 320, 46);
    y = 150;
  }
  g.fillStyle = d.fg; g.textBaseline = 'middle';
  const longest = Math.max(...d.lines.map((l) => l.length), 1);
  const size = Math.min(52, Math.floor(560 / (longest * 0.58)));
  g.font = `900 ${size}px system-ui`;
  const lh = Math.min(78, (440 - y) / Math.max(d.lines.length, 1));
  for (const line of d.lines) {
    if (d.align === 'left') { g.textAlign = 'left'; g.fillText(line, 40, y); }
    else { g.textAlign = 'center'; g.fillText(line, 320, y); }
    y += lh;
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function motifTexture(col: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = col; g.strokeStyle = col;
  if (MOTIF_KIND === 'star') {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 54 : 24, a = -Math.PI / 2 + i * Math.PI / 5;
      const x = 64 + r * Math.cos(a), y = 64 + r * Math.sin(a);
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.closePath(); g.fill();
  } else if (MOTIF_KIND === 'drop') {
    g.beginPath(); g.moveTo(64, 10);
    g.bezierCurveTo(100, 60, 104, 84, 88, 104);
    g.bezierCurveTo(74, 120, 54, 120, 40, 104);
    g.bezierCurveTo(24, 84, 28, 60, 64, 10); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.65)';
    g.beginPath(); g.ellipse(50, 82, 9, 15, 0.4, 0, 7); g.fill();
  } else if (MOTIF_KIND === 'layer') {
    for (let i = 0; i < 5; i++) {
      g.globalAlpha = 1 - i * 0.14;
      g.fillRect(18, 22 + i * 18, 92, 13);
    }
    g.globalAlpha = 1;
  } else if (MOTIF_KIND === 'button') {
    g.beginPath(); g.arc(64, 64, 46, 0, 7); g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = 6;
    g.beginPath(); g.arc(64, 64, 34, 0, 7); g.stroke();
    g.fillStyle = 'rgba(0,0,0,0.55)';
    for (const [x, y] of [[50, 50], [78, 50], [50, 78], [78, 78]]) {
      g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
    }
  } else {
    g.lineWidth = 7; g.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      g.beginPath();
      g.moveTo(64 + 16 * Math.cos(a), 64 + 16 * Math.sin(a));
      g.lineTo(64 + 52 * Math.cos(a), 64 + 52 * Math.sin(a));
      g.stroke();
    }
    g.beginPath(); g.arc(64, 64, 10, 0, 7); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export const SetBefore: React.FC<P> = ({ f, st }) => {
  const { name, lf } = shotAt(f);
  const zone = SHOT_ZONE[name] ?? 0;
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
      <mesh material={floorMat} position={[zone, 0, 8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 5.5]} /></mesh>
      <mesh material={wallMat} position={[zone, 1.9, 5.25]}><boxGeometry args={[7, 3.8, 0.12]} /></mesh>
      {style.furniture.map((b, i) => (
        <mesh key={i} material={furnMats[b[6]]} position={[zone + b[0], b[1], b[2]]}>
          <boxGeometry args={[b[3], b[4], b[5]]} /></mesh>
      ))}
      {st.fx.props.map((key) => {
        const d = PROPS[key];
        if (!d) return null;
        return (<mesh key={key} material={propMats[key]}
          position={[zone + d.dx, d.y, d.z]}><planeGeometry args={[d.w, d.h]} /></mesh>);
      })}
      {st.fx.motif && motifMats.map((m, i) => {
        const ph = (lf * 0.012 + i * 0.19) % 1;
        return (<mesh key={i} material={m}
          position={[zone - 1.25 + i * 0.42, 1.95 + Math.abs(Math.sin(ph * Math.PI)) * 0.5, 7.1]}
          rotation={[0, 0, (ph - 0.5) * 0.8]}>
          <planeGeometry args={[0.2, 0.2]} /></mesh>);
      })}
      {st.fx.title && <TitleCard text={st.fx.title} pos={[zone, 2.42, 7.6]} w={1.7} />}
      {st.fx.cta && CTA_LINES.map((line, i) => (
        <TitleCard key={i} text={line} pos={[zone, 2.5 - i * 0.24, 7.4]} w={1.45} />
      ))}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
