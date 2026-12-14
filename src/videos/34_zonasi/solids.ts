// "Kurang Tiga Ratus Meter" — SOLIDS dinding belakang 3 zona.
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-room-back'],
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'wall-gate-back'],
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'wall-petak-back'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
