// "SILENT WALK JAM LIMA" — SOLIDS. Box = [x0, x1, y0, y1, z0, z1, name].
// Tiga ruang (A x0, B x-14, C x+14), dinding belakang z 5 saja.
// Meja/bangku/sofa BUKAN solid (pola 21_lumi) — aktor tidak berdiri di dalam kotaknya.
export const SOLIDS: [number, number, number, number, number, number, string][] = [
  [-3.5, 3.5, 0, 3.2, 4.95, 5.05, 'wall-a-back'],
  [-17.5, -10.5, 0, 3.2, 4.95, 5.05, 'wall-b-back'],
  [10.5, 17.5, 0, 3.2, 4.95, 5.05, 'wall-c-back'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
