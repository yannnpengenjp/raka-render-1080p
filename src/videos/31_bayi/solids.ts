// "AKUN BAYI SERIBU PENGIKUT" — SOLIDS: dinding belakang tiap zona saja (prop bukan solid).
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'wall-left-back'],
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-centre-back'],
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'wall-right-back'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
