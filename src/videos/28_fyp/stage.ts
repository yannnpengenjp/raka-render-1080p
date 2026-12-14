// "LIMA TANDA DI FYP" — staging (10 adegan, 60 detik, naskah #017).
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
  s5: [14, 2.0, 5.34],
  s6: [-14, 2.0, 5.34],
  s7: [-14, 2.0, 5.34],
  s8: [-14, 2.0, 5.34],
  s9: [14, 2.0, 5.34],
  s10: [0, 2.0, 5.34],
};
const PEOPLE: Record<string, {who: string; x: number; z: number; ry: number; act: any; expr: any}[]> = {"s1": [{"who": "teenraka", "x": -0.5, "z": 7.4, "ry": 0, "act": "slump", "expr": "tired"}], "s2": [{"who": "teenraka", "x": -0.5, "z": 7.4, "ry": 0, "act": "idle", "expr": "worried"}], "s3": [{"who": "teenraka", "x": -0.5, "z": 7.4, "ry": 0, "act": "idle", "expr": "worried"}], "s4": [{"who": "tio", "x": -13.15, "z": 7.4, "ry": 180, "act": "cheer", "expr": "grin"}, {"who": "teenraka", "x": -14.85, "z": 7.4, "ry": 0, "act": "idle", "expr": "neutral"}], "s5": [{"who": "wanita", "x": 14.85, "z": 7.4, "ry": 180, "act": "talk", "expr": "happy"}, {"who": "teenraka", "x": 13.15, "z": 7.4, "ry": 0, "act": "idle", "expr": "surprised"}], "s6": [{"who": "teenraka", "x": -14.85, "z": 7.4, "ry": 0, "act": "point", "expr": "surprised"}, {"who": "tio", "x": -13.15, "z": 7.4, "ry": 180, "act": "idle", "expr": "smirk"}], "s7": [{"who": "teenraka", "x": -14.7, "z": 8.0, "ry": 0, "act": "idle", "expr": "neutral"}, {"who": "tio", "x": -13.3, "z": 8.0, "ry": 180, "act": "talk", "expr": "sad"}], "s8": [{"who": "tio", "x": -13.15, "z": 7.4, "ry": 180, "act": "talk", "expr": "sad"}, {"who": "teenraka", "x": -14.85, "z": 7.4, "ry": 0, "act": "idle", "expr": "sad"}], "s9": [{"who": "teenraka", "x": 13.3, "z": 7.4, "ry": 0, "act": "present", "expr": "happy"}, {"who": "tio", "x": 14.7, "z": 7.4, "ry": 180, "act": "idle", "expr": "happy"}], "s10": [{"who": "teenraka", "x": -0.5, "z": 7.4, "ry": 0, "act": "idle", "expr": "happy"}]};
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
