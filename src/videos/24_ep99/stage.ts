// "EPISODE 99" #013 — staging (10 adegan, 60 detik). Naskah: 24_ep99-script.md.
// Audio dari timing ASLI klip (timeline.ts). Raka TIDAK menatap kamera.
// Ruang: A x0 (RUANG TAMU), B x-14 (KOTAK JAHIT ungu), C x+14 (TERAS sore).
// Semua ruang dinding belakang z 5.25 (di belakang aktor dari kamera az -20) —
// tidak ada fasad/dinding sisi +z, jadi frame kosong pola ojol tidak terjadi.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const SCENE_ZONE: Record<string, string> = { s1: 'A', s2: 'A', s3: 'A', s4: 'A', s5: 'A', s6: 'B', s7: 'A', s8: 'A', s9: 'C', s10: 'C' };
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
        { who: 'kidraka12', p: [-0.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [1.2, 1.2, 7.0] } as PersonP,
        { who: 'grandma', p: [1.2, 0, 7.0], ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-0.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'NENEK KECANDUAN DRAMA?' : null, fade: false, board: null, phone: 'ep99', paper: null, jar: false, desk: false, bench: false, sofa: true, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's2') {
    return {
      ...B,
      people: [
        { who: 'kidraka12', p: [-0.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf >= 0 && lf < 31, gaze: [1.2, 1.2, 7.0] } as PersonP,
        { who: 'grandma', p: [1.2, 0, 7.0], ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'neutral']]), talk: lf >= 36 && lf < 76, gaze: [-0.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: 'ep99', paper: 'rapor', jar: false, desk: false, bench: false, sofa: true, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's3') {
    return {
      ...B,
      people: [
        { who: 'grandma', p: [-0.4, 0, 7.6], ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.6, 1.2, 7.2] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'UANG PENSIUN BUAT KOIN?!' : null, fade: false, board: null, phone: 'koin', paper: null, jar: false, desk: true, bench: false, sofa: true, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's4') {
    return {
      ...B,
      people: [
        { who: 'grandma', p: [-0.4, 0, 7.6], ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [0.6, 1.2, 7.2] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: 'ep99', paper: 'buku', jar: false, desk: false, bench: false, sofa: true, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's5') {
    return {
      ...B,
      people: [
        { who: 'kidraka12', p: [-0.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'talk', 'angry']]), talk: lf >= 64 && lf < 128, gaze: [1.2, 1.2, 7.0] } as PersonP,
        { who: 'grandma', p: [1.2, 0, 7.0], ry: 180, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-0.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: 'buku', jar: false, desk: false, bench: false, sofa: true, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's6') {
    return {
      ...B,
      people: [
        { who: 'kidraka12', p: [-14.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-12.8, 1.2, 7.0] } as PersonP,
        { who: 'grandma', p: [-12.8, 0, 7.0], ry: 180, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 0 && lf < 63, gaze: [-14.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'NENEK BELAJAR MEMBACA' : null, fade: false, board: 'buku', phone: null, paper: null, jar: false, desk: false, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's7') {
    return {
      ...B,
      people: [
        { who: 'kidraka12', p: [-0.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 0 && lf < 46, gaze: [1.2, 1.2, 7.0] } as PersonP,
        { who: 'grandma', p: [1.2, 0, 7.0], ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 51 && lf < 115, gaze: [-0.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: 'surat', jar: false, desk: false, bench: false, sofa: true, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's8') {
    return {
      ...B,
      people: [
        { who: 'kidraka12', p: [-0.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [1.2, 1.2, 7.0] } as PersonP,
        { who: 'grandma', p: [1.2, 0, 7.0], ry: 180, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf >= 0 && lf < 131, gaze: [-0.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: 'surat', jar: false, desk: false, bench: false, sofa: true, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's9') {
    return {
      ...B,
      people: [
        { who: 'kidraka12', p: [13.4, 0, 7.8], ry: 0, sit: true, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf >= 0 && lf < 69, gaze: [15.2, 1.2, 7.0] } as PersonP,
        { who: 'grandma', p: [15.2, 0, 7.0], ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [13.4, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: 'buku', jar: false, desk: false, bench: true, sofa: false, door: false, tree: true, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  // s10 — penutup + CTA teks layar.
  {
    return {
      ...B,
      people: [
        { who: 'kidraka12', p: [13.4, 0, 7.8], ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [15.2, 1.2, 7.0] } as PersonP,
        { who: 'grandma', p: [15.2, 0, 7.0], ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [13.4, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: 'ep100', paper: null, jar: false, desk: false, bench: true, sofa: false, door: false, tree: true, lamp: false, shelf: false, apron: null, sticker: null, cta: true },
    };
  }
};
