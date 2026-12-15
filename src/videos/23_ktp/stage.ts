// "SELFIE PEGANG KTP" #012 — staging (10 adegan, 60 detik). Naskah: 23_ktp-script.md.
// Audio dari timing ASLI klip (timeline.ts). Raka TIDAK menatap kamera.
// Ruang: A x0 (RUMAH), B x-14 (KAFE cokelat kopi), C x+14 (KAMAR SINTA).
// Semua ruang dinding belakang z 5.25 (di belakang aktor dari kamera az -20) —
// tidak ada fasad/dinding sisi +z, jadi frame kosong pola ojol tidak terjadi.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

export const SCENE_ZONE: Record<string, string> = { s1: 'A', s2: 'A', s3: 'A', s4: 'B', s5: 'C', s6: 'C', s7: 'C', s8: 'B', s9: 'B', s10: 'B' };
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
        { who: 'teenraka', p: [-0.4, 0, 7.6], ry: 180, sweat: true, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.6, 1.2, 7.2] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'AKU NGGAK PERNAH PINJAM UANG!' : null, fade: false, board: null, phone: 'notif', paper: null, jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's2') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-0.4, 0, 7.6], ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [0.6, 1.2, 7.2] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: 'ktp', paper: 'ktp', jar: false, desk: false, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's3') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-0.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'talk', 'angry']]), talk: lf >= 0 && lf < 86, gaze: [1.2, 1.2, 7.0] } as PersonP,
        { who: 'nadiadew', p: [1.2, 0, 7.0], ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-0.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'KAKAKKU PAKAI DATAKU?' : null, fade: false, board: null, phone: 'cafe', paper: null, jar: false, desk: false, bench: false, sofa: true, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's4') {
    return {
      ...B,
      people: [
        { who: 'nadiadew', p: [-14.4, 0, 7.6], ry: 180, pace: 0.5, ...seq(lf, [[0, 'tiredWalk', 'tired']]), gaze: [-13.4, 1.2, 7.2] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: 'cafe', phone: 'latte', paper: null, jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's5') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [13.6, 0, 7.6], ry: 180, ...seq(lf, [[0, 'talk', 'angry']]), talk: lf >= 0 && lf < 15, gaze: [14.6, 1.2, 7.2] } as PersonP,
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'BUKTI ADA DI LACI' : null, fade: false, board: null, phone: null, paper: 'transfer', jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's6') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [13.6, 0, 7.6], ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [14.6, 1.2, 7.2] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: 'bukti', jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: null, sticker: null, cta: false },
    };
  }
  if (name === 's7') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [13.4, 0, 7.8], ry: 0, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 137 && lf < 175, gaze: [15.2, 1.2, 7.0] } as PersonP,
        { who: 'nadiadew', p: [15.2, 0, 7.0], ry: 180, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 0 && lf < 133, gaze: [13.4, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: null, paper: null, jar: false, desk: false, bench: false, sofa: false, door: true, tree: false, lamp: false, shelf: false, apron: 'nadiadew', sticker: null, cta: false },
    };
  }
  if (name === 's8') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-14.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-12.8, 1.2, 7.0] } as PersonP,
        { who: 'nadiadew', p: [-12.8, 0, 7.0], ry: 180, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 0 && lf < 162, gaze: [-14.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: 'latte', phone: null, paper: null, jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: 'nadiadew', sticker: null, cta: false },
    };
  }
  if (name === 's9') {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-14.6, 0, 7.8], ry: 0, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf >= 0 && lf < 101, gaze: [-12.8, 1.2, 7.0] } as PersonP,
        { who: 'nadiadew', p: [-12.8, 0, 7.0], ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-14.6, 1.2, 7.8] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: 'latte', paper: null, jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: 'teenraka', sticker: null, cta: false },
    };
  }
  // s10 — penutup + CTA teks layar.
  {
    return {
      ...B,
      people: [
        { who: 'teenraka', p: [-14.4, 0, 7.6], ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-13.4, 1.2, 7.2] } as PersonP,
      ],
      fx: { ...NOFX, title: null, fade: false, board: null, phone: 'latte', paper: null, jar: false, desk: true, bench: false, sofa: false, door: false, tree: false, lamp: false, shelf: false, apron: 'teenraka', sticker: null, cta: true },
    };
  }
};
