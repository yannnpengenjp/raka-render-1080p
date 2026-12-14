// "HARI KE-1.095" #011 — staging (10 adegan, 60 detik). Naskah: 22_koin-script.md.
// Audio dari timing ASLI klip (timeline.ts). Raka TIDAK menatap kamera.
// Ruang: A x0 (RUMAH malam), B x-14 (KELAS), C x+14 (KAMAR pagi).
// Semua ruang dinding belakang z 5.25 (di belakang aktor dari kamera az -20) —
// tidak ada fasad/dinding sisi +z, jadi frame kosong pola ojol tidak terjadi.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const SCENE_ZONE: Record<string, string> = { s1: 'A', s2: 'A', s3: 'B', s4: 'A', s5: 'A', s6: 'A', s7: 'A', s8: 'A', s9: 'C', s10: 'C' };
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
        { who: 'teenraka', p: [-0.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [1.2, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [1.2, 0, 7.0], ry: 180, view: 'back', ...seq(lf, [[0, 'idle', 'tired']]), gaze: [-0.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'AYAHKU MAIN JUDI ONLINE?' : null, fade: false, board: null, phone: null, paper: null, jar: false, desk: false, bench: false, sofa: false, door: true, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's2') {
    return {
      ...B,
      people: [
        { who: 'ibupaket', p: [-1.6, 0, 8.0], ry: 0, ...seq(lf, [[0, 'talk', 'worried']]), talk: lf >= 0 && lf < 37, gaze: [0.0, 1.2, 7.3] } as PersonP,
        { who: 'teenraka', p: [0.0, 0, 7.3], ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-1.6, 1.2, 8.0] } as PersonP,
        { who: 'darso', p: [1.6, 0, 8.0], ry: 180, ...seq(lf, [[0, 'talk', 'neutral']]), talk: lf >= 41 && lf < 77, gaze: [-1.6, 1.2, 8.0] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: 'wheel', paper: null, jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's3') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-14.4, 0, 7.6], ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-13.4, 1.2, 7.2] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'SEMUA BUKTI MENGARAH KE AYAH' : null, fade: false, board: null, phone: 'news', paper: null, jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's4') {
    return {
      ...B,
      people: [
        { who: 'darso', p: [-1.6, 0, 8.0], ry: 0, view: 'back', ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.0, 1.2, 7.3] } as PersonP,
        { who: 'teenraka', p: [0.0, 0, 7.3], ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-1.6, 1.2, 8.0] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: 'spin', paper: null, jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's5') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-0.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [1.2, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [1.2, 0, 7.0], ry: 180, view: 'back', sit: true, ...seq(lf, [[0, 'slump', 'tired']]), gaze: [-0.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'KETAHUAN.' : null, fade: false, board: null, phone: 'wheel', paper: null, jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's6') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-0.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [1.2, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [1.2, 0, 7.0], ry: 180, sit: true, ...seq(lf, [[0, 'slump', 'tired']]), gaze: [-0.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: 'note', jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's7') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-0.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 0 && lf < 41, gaze: [1.2, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [1.2, 0, 7.0], ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 45 && lf < 144, gaze: [-0.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: null, jar: true, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: true, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's8') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-0.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [1.2, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [1.2, 0, 7.0], ry: 180, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf >= 0 && lf < 169, gaze: [-0.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'HARI KE-1.095' : null, fade: false, board: null, phone: null, paper: 'jarlabel', jar: true, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: true, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's9') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [13.4, 0, 7.8], ry: 0, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf >= 0 && lf < 32, gaze: [15.2, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [15.2, 0, 7.0], ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [13.4, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: 'delapp', paper: null, jar: true, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  // s10 — penutup + CTA teks layar.
  {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [13.4, 0, 7.8], ry: 0, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [15.2, 1.2, 7.0] } as PersonP,
        { who: 'darso', p: [15.2, 0, 7.0], ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [13.4, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: null, jar: true, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: true },
    };
  }
};
