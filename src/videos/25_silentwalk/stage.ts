// "SILENT WALK JAM LIMA" #014 — staging (10 adegan, 60 detik). Naskah: 25_silentwalk-script.md.
// Audio dari timing ASLI klip (timeline.ts). Raka TIDAK menatap kamera.
// Ruang: A x0 (MEJA MAKAN rumah), B x-14 (JALAN berkabut), C x+14 (TAMAN pagi cerah).
// Semua ruang dinding belakang z 5.25 (di belakang aktor dari kamera az -20) —
// tidak ada fasad/dinding sisi +z, jadi frame kosong pola ojol tidak terjadi.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const SCENE_ZONE: Record<string, string> = { s1: 'B', s2: 'A', s3: 'B', s4: 'A', s5: 'B', s6: 'B', s7: 'C', s8: 'C', s9: 'C', s10: 'C' };
export const ZONE_X: Record<string, number> = { A: 0, B: -14, C: 14 };

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    board: string | null; phone: string | null; paper: string | null; jar: boolean;
    desk: boolean; bench: boolean; sofa: boolean; door: boolean; tree: boolean;
    lamp: boolean; shelf: boolean; apron: string | null; sticker: string | null; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  board: null as string | null, phone: null as string | null, paper: null as string | null,
  jar: false, desk: false, bench: false, sofa: false, door: false, tree: false,
  lamp: false, shelf: false, apron: null as string | null, sticker: null as string | null, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 12, nStoryCars: 0 };
  if (name === 's1') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-14.6, 0, 7.8], ry: 0, pace: 0.7, ...seq(lf, [[0, 'walk', 'worried']]), gaze: [-12.4, 1.2, 8.0] } as PersonP,
        { who: 'kurir', p: [-12.4, 0, 8.0], ry: 180, view: 'back', pace: 0.7, ...seq(lf, [[0, 'walk', 'neutral']]), gaze: [-14.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'SIAPA YANG NGIKUTIN AKU?' : null, fade: false, board: null, phone: null, paper: null, jar: false, desk: false, bench: false, sofa: false, door: false, tree: true, lamp: true, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's2') {
    return {
      ...B,
      people: [
        { who: 'ibraka', p: [-1.6, 0, 8.0], ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [0.0, 1.2, 7.3] } as PersonP,
        { who: 'teenraka', p: [0.0, 0, 7.3], ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-1.6, 1.2, 8.0] } as PersonP,
        { who: 'darso', p: [1.6, 0, 8.0], ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'tired']]), talk: lf >= 179 && lf < 234, gaze: [-1.6, 1.2, 8.0] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: null, jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's3') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-14.6, 0, 7.8], ry: 0, pace: 0.7, ...seq(lf, [[0, 'walk', 'worried']]), gaze: [-12.4, 1.2, 8.0] } as PersonP,
        { who: 'kurir', p: [-12.4, 0, 8.0], ry: 180, view: 'back', pace: 0.7, ...seq(lf, [[0, 'walk', 'neutral']]), gaze: [-14.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'ORANG MENCURIGAKAN DI KOMPLEKS' : null, fade: false, board: null, phone: 'grup', paper: null, jar: false, desk: false, bench: false, sofa: false, door: false, tree: true, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's4') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-0.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [1.2, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [1.2, 0, 7.0], ry: 180, view: 'back', ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-0.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: 'rak', jar: false, desk: false, bench: false, sofa: false, door: true, tree: false, lamp: false, shelf: true, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's5') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-14.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'talk', 'angry']]), talk: lf >= 0 && lf < 48, gaze: [-12.4, 1.2, 8.0] } as PersonP,
        { who: 'kurir', p: [-12.4, 0, 8.0], ry: 180, view: 'back', pace: 0.6, ...seq(lf, [[0, 'walk', 'neutral']]), gaze: [-14.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: null, jar: false, desk: false, bench: false, sofa: false, door: false, tree: true, lamp: true, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's6') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-14.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-12.8, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [-12.8, 0, 7.0], ry: 180, ...seq(lf, [[0, 'talk', 'surprised']]), talk: lf >= 0 && lf < 14, gaze: [-14.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'AYAH?' : null, fade: false, board: null, phone: null, paper: null, jar: false, desk: false, bench: false, sofa: false, door: false, tree: false, lamp: true, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's7') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [13.4, 0, 7.8], ry: 0, sit: true, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 0 && lf < 49, gaze: [15.2, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [15.2, 0, 7.0], ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 53 && lf < 211, gaze: [13.4, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: 'tas', jar: false, desk: false, bench: true, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's8') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [13.4, 0, 7.8], ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [15.2, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [15.2, 0, 7.0], ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 0 && lf < 182, gaze: [13.4, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: 'catatan', paper: null, jar: false, desk: false, bench: true, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's9') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [13.4, 0, 7.8], ry: 0, sit: true, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf >= 0 && lf < 96, gaze: [15.2, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [15.2, 0, 7.0], ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [13.4, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: null, jar: false, desk: false, bench: true, sofa: false, door: false, tree: true, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  // s10 — penutup + CTA teks layar.
  {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [13.4, 0, 7.8], ry: 0, pace: 0.7, ...seq(lf, [[0, 'walk', 'happy']]), gaze: [15.2, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [15.2, 0, 7.0], ry: 180, pace: 0.7, ...seq(lf, [[0, 'walk', 'happy']]), gaze: [13.4, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: null, jar: false, desk: false, bench: false, sofa: false, door: false, tree: true, lamp: true, shelf: false, apron: null, sticker: null, cta: true },
    };
  }
};
