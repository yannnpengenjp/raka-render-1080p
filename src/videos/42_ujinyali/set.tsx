// "UJI NYALI RUMAH KOSONG" — set: zona per adegan, kartu prop berteks, motif melayang,
// title card + CTA. Pola 36_brainrot/set.tsx.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { lookToon } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import type { V3 } from '../../engine/core/clock';
import type { Stage } from './stage';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: 'audio/42_ujinyali_voice.mp3', bed: null };
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

const SHOT_ZONE: Record<string, number> = {"s1": 0, "s2": 0, "s3": 0, "s4": 0, "s5": 0, "s6": 0, "s7": 0, "s8": 0, "s9": 0, "s10": 0};
const SHOT_STYLE: Record<string, { wall: string; floor: string; furniture: [number, number, number, number, number, number, string][] }> = {"s1": {"wall": "#14141c", "floor": "#242028", "furniture": [[-1.3, 0.35, 8.5, 1.5, 0.7, 0.8, "#3a332c"], [1.3, 0.3, 8.5, 1.4, 0.6, 0.8, "#2e2a26"], [2.05, 1.15, 5.36, 1.0, 2.3, 0.12, "#241f1c"], [-2.05, 1.6, 5.36, 1.1, 1.2, 0.1, "#181c24"]]}, "s2": {"wall": "#8a94a4", "floor": "#6a7a62", "furniture": [[-1.5, 0.3, 8.5, 1.6, 0.6, 0.7, "#6a7a5a"], [1.5, 0.3, 8.5, 1.6, 0.6, 0.7, "#7a8a6a"], [-2.3, 1.3, 5.36, 0.5, 2.6, 0.3, "#4a5a3a"], [2.3, 1.3, 5.36, 0.5, 2.6, 0.3, "#4a5a3a"], [0, 2.45, 5.36, 3.4, 0.6, 0.1, "#a8c4d8"]]}, "s3": {"wall": "#14141c", "floor": "#242028", "furniture": [[-1.3, 0.35, 8.5, 1.5, 0.7, 0.8, "#3a332c"], [1.3, 0.3, 8.5, 1.4, 0.6, 0.8, "#2e2a26"], [2.05, 1.15, 5.36, 1.0, 2.3, 0.12, "#241f1c"], [-2.05, 1.6, 5.36, 1.1, 1.2, 0.1, "#181c24"]]}, "s4": {"wall": "#1c1c24", "floor": "#2c2824", "furniture": [[-1.3, 0.35, 8.5, 1.5, 0.7, 0.8, "#3a332c"], [1.3, 0.3, 8.5, 1.4, 0.6, 0.8, "#2e2a26"], [2.05, 1.15, 5.36, 1.0, 2.3, 0.12, "#241f1c"], [-2.05, 1.6, 5.36, 1.1, 1.2, 0.1, "#181c24"]]}, "s5": {"wall": "#14141c", "floor": "#242028", "furniture": [[-1.3, 0.35, 8.5, 1.5, 0.7, 0.8, "#3a332c"], [1.3, 0.3, 8.5, 1.4, 0.6, 0.8, "#2e2a26"], [2.05, 1.15, 5.36, 1.0, 2.3, 0.12, "#241f1c"], [-2.05, 1.6, 5.36, 1.1, 1.2, 0.1, "#181c24"]]}, "s6": {"wall": "#2a2a34", "floor": "#3a342e", "furniture": [[-1.3, 0.35, 8.5, 1.5, 0.7, 0.8, "#3a332c"], [1.3, 0.3, 8.5, 1.4, 0.6, 0.8, "#2e2a26"], [2.05, 1.15, 5.36, 1.0, 2.3, 0.12, "#241f1c"], [-2.05, 1.6, 5.36, 1.1, 1.2, 0.1, "#181c24"]]}, "s7": {"wall": "#2a2a34", "floor": "#3a342e", "furniture": [[-1.3, 0.35, 8.5, 1.5, 0.7, 0.8, "#3a332c"], [1.3, 0.3, 8.5, 1.4, 0.6, 0.8, "#2e2a26"], [2.05, 1.15, 5.36, 1.0, 2.3, 0.12, "#241f1c"], [-2.05, 1.6, 5.36, 1.1, 1.2, 0.1, "#181c24"]]}, "s8": {"wall": "#3a3428", "floor": "#4a3e30", "furniture": [[-1.3, 0.35, 8.5, 1.5, 0.7, 0.8, "#3a332c"], [1.3, 0.3, 8.5, 1.4, 0.6, 0.8, "#2e2a26"], [2.05, 1.15, 5.36, 1.0, 2.3, 0.12, "#241f1c"], [-2.05, 1.6, 5.36, 1.1, 1.2, 0.1, "#181c24"]]}, "s9": {"wall": "#b8d0a8", "floor": "#7a9a62", "furniture": [[-1.5, 0.3, 8.5, 1.6, 0.6, 0.7, "#6a7a5a"], [1.5, 0.3, 8.5, 1.6, 0.6, 0.7, "#7a8a6a"], [-2.3, 1.3, 5.36, 0.5, 2.6, 0.3, "#4a5a3a"], [2.3, 1.3, 5.36, 0.5, 2.6, 0.3, "#4a5a3a"], [0, 2.45, 5.36, 3.4, 0.6, 0.1, "#a8c4d8"]]}, "s10": {"wall": "#d8c8a8", "floor": "#8a7a62", "furniture": [[0, 0.15, 8.5, 3.4, 0.3, 0.9, "#8a7a68"], [1.9, 1.25, 5.36, 1.2, 2.5, 0.12, "#6a4a34"], [-2.0, 1.5, 5.36, 1.2, 1.4, 0.1, "#c4b49a"], [-1.5, 0.4, 8.45, 1.0, 0.8, 0.6, "#7a6a52"]]}};
type PropDef = { dx: number; y: number; z: number; w: number; h: number; bg: string; fg: string; accent: string; header: string; lines: string[]; align: string };
const PROPS: Record<string, PropDef> = {"live": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 1.0, "h": 0.75, "bg": "#0c0c14", "fg": "#ffffff", "accent": "#c8432a", "header": "LIVE UJI NYALI", "lines": ["ADA YANG BERDIRI", "DI BELAKANGMU", "1000 penonton"], "align": "center"}, "fyp": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 1.0, "h": 0.75, "bg": "#14141e", "fg": "#ffffff", "accent": "#6a6a9a", "header": "FYP UJI NYALI", "lines": ["rumah kosong", "kosong 12 tahun", "makin angker", "makin rame"], "align": "center"}, "lorong": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 1.0, "h": 0.75, "bg": "#0c0c14", "fg": "#ffffff", "accent": "#8a9a5a", "header": "UJUNG LORONG", "lines": ["rambut putih panjang", "kebaya", "srek-srek...", "Gilbert lari!"], "align": "center"}, "teko": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 1.0, "h": 0.75, "bg": "#1c1a14", "fg": "#f4ead6", "accent": "#c8a86a", "header": "RUANG TENGAH", "lines": ["lantai bersih", "tanpa debu", "teko teh hangat", "uap tipis"], "align": "center"}, "sapu": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 1.0, "h": 0.75, "bg": "#0c0c14", "fg": "#ffffff", "accent": "#c8432a", "header": "SOSOK ITU", "lines": ["sapu lidi terangkat", "DIA NYATA!", "live penuh emoji takut"], "align": "center"}, "matilive": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 1.0, "h": 0.75, "bg": "#14141e", "fg": "#ffffff", "accent": "#3f9a6a", "header": "LIVE DIHENTIKAN", "lines": ["Raka mematikan live", "nenek renta", "gemetar ketakutan"], "align": "center"}, "kusen": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 1.0, "h": 0.75, "bg": "#f4ead6", "fg": "#2a2018", "accent": "#8a6a3a", "header": "KUSEN PINTU", "lines": ["garis pensil", "tinggi badan", "R, 2 tahun"], "align": "center"}, "foto": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 1.0, "h": 0.75, "bg": "#fff4dc", "fg": "#2a2018", "accent": "#c8a040", "header": "FOTO LUSUH", "lines": ["bayi kepala bulat", "poni hitam", "baju kuning kecil", "Raka dan Mbok"], "align": "center"}, "halaman": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 1.0, "h": 0.75, "bg": "#e8f0dc", "fg": "#2a2018", "accent": "#3f9a4a", "header": "PAGI HARI", "lines": ["bersihkan halaman", "Ibu peluk Mbok", "menangis"], "align": "center"}, "garis17": {"dx": 0.55, "y": 1.5, "z": 6.9, "w": 1.0, "h": 0.75, "bg": "#f4ead6", "fg": "#2a2018", "accent": "#3f9a4a", "header": "KUSEN PINTU", "lines": ["garis baru:", "R, 17 tahun", "jauh di atas", "garis lama"], "align": "center"}};
const MOTIF_KIND = 'broom';
const MOTIF_COLORS: string[] = ["#c8a86a", "#8a9a5a", "#e8dcc0", "#c8a86a", "#a8b47a", "#e8dcc0"];
const CTA_LINES: string[] = ["UJI NYALI: SERU", "ATAU KELEWAT BATAS?"];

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
  } else if (MOTIF_KIND === 'flame') {
    g.beginPath(); g.moveTo(64, 6);
    g.bezierCurveTo(96, 44, 104, 72, 92, 96);
    g.bezierCurveTo(82, 116, 46, 116, 36, 96);
    g.bezierCurveTo(26, 76, 40, 52, 54, 34);
    g.bezierCurveTo(56, 50, 64, 56, 70, 52);
    g.bezierCurveTo(68, 34, 64, 20, 64, 6); g.fill();
    g.fillStyle = 'rgba(255,240,180,0.9)';
    g.beginPath(); g.ellipse(64, 92, 14, 20, 0, 0, 7); g.fill();
  } else if (MOTIF_KIND === 'heart') {
    g.beginPath(); g.moveTo(64, 112);
    g.bezierCurveTo(14, 72, 18, 26, 46, 22);
    g.bezierCurveTo(58, 20, 64, 30, 64, 38);
    g.bezierCurveTo(64, 30, 70, 20, 82, 22);
    g.bezierCurveTo(110, 26, 114, 72, 64, 112); g.fill();
  } else if (MOTIF_KIND === 'coin') {
    g.beginPath(); g.arc(64, 64, 50, 0, 7); g.fill();
    g.strokeStyle = 'rgba(120,70,0,0.65)'; g.lineWidth = 7;
    g.beginPath(); g.arc(64, 64, 38, 0, 7); g.stroke();
    g.fillStyle = 'rgba(120,70,0,0.8)'; g.font = '900 44px system-ui';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Rp', 64, 66);
  } else if (MOTIF_KIND === 'broom') {
    g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(84, 8); g.lineTo(58, 62); g.stroke();
    g.lineWidth = 6;
    for (const dx of [-30, -18, -6, 6, 18, 30]) {
      g.beginPath(); g.moveTo(58, 62); g.lineTo(58 + dx, 118); g.stroke();
    }
  } else { // fire: lingkaran kembang api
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
        <TitleCard key={i} text={line} pos={[zone, 2.62 - i * 0.34, 7.4]} w={2.0} />
      ))}
    </group>
  );
};
export const SetAfter: React.FC<P> = () => <></>;
