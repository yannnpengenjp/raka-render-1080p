// "AKUN BAYI SERIBU PENGIKUT" — staging (10 adegan, 60 detik, naskah #020).
// Audio direkam dari timing ASLI (timeline.ts). Zona: x -14 / 0 / +14,
// dinding belakang z 5.25, kartu layar di dinding (z 5.34), aktor z ~7.4.
// Raka TIDAK menatap kamera. Karakter existing charparts (tanpa karakter baru).
import { shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
export const CARD_POS: Record<string, [number, number, number]> = {
  s1: [-14, 2.0, 5.34],
  s2: [0, 2.0, 5.34],
  s3: [-14, 2.0, 5.34],
  s4: [0, 2.0, 5.34],
  s5: [0, 2.0, 5.34],
  s6: [0, 2.0, 5.34],
  s7: [14, 2.0, 5.34],
  s8: [0, 2.0, 5.34],
  s9: [0, 2.0, 5.34],
  s10: [0, 2.0, 5.34],
};
const PEOPLE: Record<string, {who: string; x: number; z: number; ry: number; act: any; expr: any}[]> = {"s1": [{"who": "teenraka", "x": -14.7, "z": 7.4, "ry": 0, "act": "slump", "expr": "sad"}, {"who": "teman1", "x": -13.2, "z": 8.0, "ry": 180, "act": "cheer", "expr": "grin"}, {"who": "teman2", "x": -12.3, "z": 8.0, "ry": 180, "act": "cheer", "expr": "grin"}], "s2": [{"who": "teenraka", "x": -0.5, "z": 7.4, "ry": 0, "act": "idle", "expr": "angry"}], "s3": [{"who": "teenraka", "x": -14.85, "z": 7.4, "ry": 0, "act": "point", "expr": "angry"}, {"who": "nurse", "x": -13.15, "z": 7.4, "ry": 180, "act": "idle", "expr": "sad"}], "s4": [{"who": "teenraka", "x": -0.5, "z": 7.4, "ry": 0, "act": "idle", "expr": "worried"}], "s5": [{"who": "teenraka", "x": -0.5, "z": 7.4, "ry": 0, "act": "idle", "expr": "surprised"}], "s6": [{"who": "nurse", "x": 0.85, "z": 7.4, "ry": 180, "act": "talk", "expr": "sad"}, {"who": "teenraka", "x": -0.85, "z": 7.4, "ry": 0, "act": "idle", "expr": "surprised"}], "s7": [{"who": "nurse", "x": 14.6, "z": 7.4, "ry": 180, "act": "idle", "expr": "tired"}, {"who": "teenraka", "x": 13.1, "z": 7.4, "ry": 0, "act": "slump", "expr": "sad"}], "s8": [{"who": "nurse", "x": 0.85, "z": 7.4, "ry": 180, "act": "present", "expr": "happy"}, {"who": "teenraka", "x": -0.85, "z": 7.4, "ry": 0, "act": "idle", "expr": "sad"}], "s9": [{"who": "teenraka", "x": -0.6, "z": 7.4, "ry": 0, "act": "point", "expr": "happy"}, {"who": "nurse", "x": 0.7, "z": 7.4, "ry": 180, "act": "idle", "expr": "happy"}], "s10": [{"who": "teenraka", "x": -0.6, "z": 7.4, "ry": 0, "act": "cheer", "expr": "happy"}, {"who": "nurse", "x": 0.6, "z": 7.4, "ry": 180, "act": "cheer", "expr": "happy"}]};
export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: { title: string | null; fade: boolean; cta: boolean };
};
export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const people = (PEOPLE[name] || []).map((p) => ({
    who: p.who, p: [p.x, 0, p.z], ry: p.ry,
    ...seq(lf, [[0, p.act, p.expr]]),
    talk: p.act === 'talk' || p.act === 'present' || p.act === 'point',
    gaze: [p.x + (p.ry === 0 ? 1.2 : -1.2), 1.1, p.z],
  } as unknown as PersonP));
  return {
    people, carts: [], extra: [], cars: [], meters: [], things: {},
    clock: 12, nStoryCars: 0,
    fx: { title: null, fade: false, cta: name === 's10' },
  };
};
