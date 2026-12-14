// "WAR TIKET JAM SEPULUH" — staging (10 adegan, 60 detik, naskah #018).
// Audio direkam dari timing ASLI (timeline.ts). Zona: x -14 / 0 / +14,
// dinding belakang z 5.25, kartu layar di dinding (z 5.34), aktor z ~7.4.
// Raka TIDAK menatap kamera. Karakter existing charparts (tanpa karakter baru).
import { shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
export const CARD_POS: Record<string, [number, number, number]> = {
  s1: [0, 2.0, 5.34],
  s2: [0, 2.0, 5.34],
  s3: [0, 2.0, 5.34],
  s4: [-14, 2.0, 5.34],
  s5: [0, 2.0, 5.34],
  s6: [-14, 2.0, 5.34],
  s7: [14, 2.0, 5.34],
  s8: [14, 2.0, 5.34],
  s9: [-14, 2.0, 5.34],
  s10: [-14, 2.0, 5.34],
};
const PEOPLE: Record<string, {who: string; x: number; z: number; ry: number; act: any; expr: any}[]> = {"s1": [{"who": "raka", "x": -0.5, "z": 7.4, "ry": 0, "act": "idle", "expr": "worried"}], "s2": [{"who": "raka", "x": -0.7, "z": 7.4, "ry": 0, "act": "slump", "expr": "sad"}], "s3": [{"who": "raka", "x": -0.5, "z": 7.4, "ry": 0, "act": "idle", "expr": "surprised"}], "s4": [{"who": "ayahtruk", "x": -13.3, "z": 7.4, "ry": 180, "act": "idle", "expr": "happy"}, {"who": "raka", "x": -15.0, "z": 7.4, "ry": 0, "act": "idle", "expr": "neutral"}], "s5": [{"who": "raka", "x": -0.5, "z": 7.4, "ry": 0, "act": "cheer", "expr": "grin"}], "s6": [{"who": "ayahtruk", "x": -13.15, "z": 7.4, "ry": 180, "act": "talk", "expr": "smirk"}, {"who": "raka", "x": -14.85, "z": 7.4, "ry": 0, "act": "idle", "expr": "surprised"}], "s7": [{"who": "magee", "x": 14.9, "z": 6.9, "ry": 180, "act": "present", "expr": "proud"}, {"who": "raka", "x": 13.1, "z": 7.8, "ry": 0, "act": "idle", "expr": "surprised"}], "s8": [{"who": "magee", "x": 14.9, "z": 6.9, "ry": 180, "act": "talk", "expr": "proud"}, {"who": "raka", "x": 13.1, "z": 7.8, "ry": 0, "act": "idle", "expr": "sad"}], "s9": [{"who": "raka", "x": -14.8, "z": 7.4, "ry": 0, "act": "present", "expr": "happy"}, {"who": "ayahtruk", "x": -13.2, "z": 7.4, "ry": 180, "act": "idle", "expr": "happy"}], "s10": [{"who": "ayahtruk", "x": -13.3, "z": 7.4, "ry": 180, "act": "cheer", "expr": "happy"}, {"who": "raka", "x": -14.7, "z": 7.4, "ry": 0, "act": "cheer", "expr": "happy"}]};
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
