// "Surat di Rak Tujuh" — staging (10 adegan / 20 beat, 60 detik).
// Naskah 8 Des 02:39 WIB. Audio sudah direkam (mix 60.00 dtk);
// adegan diatur dari durasi audio ASLI (timeline.ts).
//
// SPLIT s2 (pola payung s2 / kerupuk s2): dialog di rumah memakai
// shot/reverse-shot — tiap beat SATU kunci, hard cut antar beat.
// VO1 (0-4.45) dan VO2 (7.38-11.14) mengalir melewati cut (pola payung VO1).
//
// PERPUSTAKAAN (offset x -14, pola kerupuk s8): lantai [-14, 0, 7.5],
// dinding z=5, rak buku warna-warni di dinding, lampu gantung hijau di
// [-14, 2.45, 7] + lampu rak 7 di [-12, 2.45, 6.6] (yang berkedip/padam).
// Rak 7 = rak paling kanan (x -11.8), label angka "7" besar di ujung rak.
// Meja stempel di [-13.0, 0, 7.6]; Bu Sari di belakangnya [-13.0, 0, 7.0].
// RUMAH (offset x +14, pola kelas kerupuk): lantai [14, 0, 7.5], dinding
// z=5, pintu [15.5, 5.06], meja kecil [13.3, 0, 7.6] + 2 kursi,
// kasur tipis [16.9, 0, 7.6], lemari [16.9, 0, 5.9].
//
// BATASAN NASKAH: tangan/wajah penulis surat TIDAK PERNAH terlihat sebelum
// s8 — hanya tulisan rapi miring. Petunjuk s2: jaket Ayah ada noda sabun
// lantai + kunci bergantungan (fx.darsoClue, set.tsx).
// GAZE: Raka TIDAK PERNAH menatap kamera (naskah tidak meminta pengecualian).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const LIB_RAKA: V3 = [-14.3, 0, 6.9];   // Raka s1 (buka buku)
export const SHELF7: V3 = [-11.8, 0, 6.6];     // Raka di rak 7
export const WRITE_POS: V3 = [-12.2, 0, 6.6];  // Raka menulis di rak 7
export const BUSARI: V3 = [-15.8, 0, 7.0];     // Bu Sari di meja stempel (barat)
export const STAMP_TABLE: V3 = [-15.8, 0, 7.6]; // meja stempel DI BARAT: meja di tengah (x -13) menutupi wajah Raka dari kamera (OCCL) + kena LOGIC
export const LAMP7: V3 = [-12, 2.05, 6.6];     // lampu gantung hijau rak 7 (digantung RENDAH supaya masuk frame MS — di 2.45 ia di luar frame)
export const NOTE3: V3 = [-12.2, 1.0, 6.25];   // surat anak (s3b)
export const NOTE4: V3 = [-12.0, 1.0, 6.3];    // surat balasan (s4b)
export const NOTE5B: V3 = [-12.2, 1.0, 6.25];  // balasan "Besok pasti lebih baik" (s5b)
export const NOTE6: V3 = [-11.2, 1.0, 5.85];   // "Kamu ke mana?" (s6b) — di depan rak 7, di samping Raka (di [-12.0, 6.25] ia tersembunyi di belakang badan Raka)
export const NOTE10: V3 = [-12.2, 1.0, 6.25];  // balasan Raka dewasa (s10)
export const LIST8: V3 = [13.8, 1.05, 7.5];    // daftar belanja + surat (s8a)
export const DOOR: V3 = [15.5, 0, 5.9];        // Ayah di pintu rumah
export const TABLE: V3 = [13.3, 0, 7.6];       // meja kecil rumah
export const RAKA_TABLE: V3 = [13.3, 0, 8.2];  // Raka duduk makan
export const EMPTY_CHAIR: V3 = [13.3, 0, 7.0]; // kursi kosong di depan Raka
export const BED: V3 = [16.3, 0, 7.6];         // Ayah di kasur (duduk, sakit)
export const WARDROBE: V3 = [16.2, 0, 6.6];    // Raka di lemari ayah
export const CARD7: V3 = [16.3, 0.12, 6.9];    // kartu nama jatuh (s7b)
export const UNIFORM: V3 = [16.0, 0.08, 6.7];  // seragam biru terlipat (s7b)
export const CLOCK: V3 = [-11.9, 1.9, 5.7];    // jam dinding (digantung di MUKA rak — di z 5.12 ia tertanam di dalam kotak rak dan tak terlihat)

export type BookState = 'hand' | 'shelf' | 'hidden';
export type NoteKind = 'child' | 'reply' | 'sun' | 'reply2' | 'reply3' | 'where' | 'list' | 'reply10' | null;
export type LampState = 'on' | 'blink' | 'off';

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    book: BookState; bookWho: string | null;
    note: NoteKind; lamp: LampState; lampBlink: boolean;
    letterFall: boolean; darsoClue: boolean;
    uniform: boolean; card: boolean; clock: boolean;
    broom: boolean; flashlight: boolean;
  };
};

const kid = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'kidraka', p, ...o } as PersonP);
const teen = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const adult = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka', p, ...o } as PersonP);
const darso = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'darso', p, ...o } as PersonP);
const busari = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'busari', p, ...o } as PersonP);
const murid = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'murid', p, ...o } as PersonP);

const NOFX = {
  title: null as string | null, fade: false,
  book: 'hidden' as BookState, bookWho: null as string | null,
  note: null as NoteKind, lamp: 'on' as LampState, lampBlink: false,
  letterFall: false, darsoClue: false,
  uniform: false, card: false, clock: false,
  broom: false, flashlight: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: CU tangan kecil Raka membuka buku; surat terlipat jatuh (lf 45+).
    // VO1 (0-4.45) mengalir melewati cut ke s2 (pola payung VO1).
    // Judul "DARI SIAPA?" muncul lf >= 45.
    return {
      ...B,
      people: [kid(LIB_RAKA, {
        ...seq(lf, [[0, 'idle', 'neutral'], [45, 'think', 'surprised']]),
        gaze: [-14.3, 0.9, 6.3],
      })],
      fx: { ...NOFX, book: 'hand', bookWho: 'kidraka', letterFall: lf >= 45, title: lf >= 45 ? 'DARI SIAPA?' : null },
    };
  }
  if (name === 's2a') {
    // RUMAH malam: Ayah di pintu, pamit kerja (dialog lf 48-122 = 4.6-7.06 dtk).
    // Raka duduk makan di meja (latar). Jaket Ayah: noda sabun + kunci.
    return {
      ...B,
      people: [
        darso(DOOR, {
          ...seq(lf, [[0, 'idle', 'neutral']]),
          talk: lf >= 48 && lf < 122,
          gaze: [13.3, 0.9, 8.2],
        }),
        kid(RAKA_TABLE, {
          sit: true,
          ...seq(lf, [[0, 'idle', 'neutral']]),
          gaze: [15.5, 1.0, 5.9],
        }),
      ],
      fx: { ...NOFX, darsoClue: true },
    };
  }
  if (name === 's2b') {
    // Raka menatap kursi kosong di depannya. VO2 mulai lf 5 (7.38 dtk).
    return {
      ...B,
      people: [kid(RAKA_TABLE, {
        sit: true,
        ...seq(lf, [[0, 'idle', 'neutral'], [30, 'slump', 'sad']]),
        gaze: [13.3, 0.9, 7.0],
      })],
      fx: { ...NOFX },
    };
  }
  if (name === 's3a') {
    // PERPUSTAKAAN rak 7: Raka menulis di sobekan kertas, menyelipkan ke buku.
    // Bu Sari di meja stempel (latar). VO2 masih mengalir (berakhir 11.14).
    return {
      ...B,
      people: [
        kid(WRITE_POS, {
          ...seq(lf, [[0, 'think', 'neutral']]),
          gaze: [-12.2, 1.0, 5.1],
        }),
        busari(BUSARI, {
          ...seq(lf, [[0, 'idle', 'neutral']]),
          gaze: [-12.2, 0.8, 6.6],
        }),
      ],
      fx: { ...NOFX, note: 'child' },
    };
  }
  if (name === 's3b') {
    // CU surat tulisan anak + stempel "TAK!" (judul lf >= 40).
    return {
      ...B,
      people: [kid(WRITE_POS, {
        ...seq(lf, [[0, 'think', 'neutral'], [40, 'idle', 'happy']]),
        gaze: [-12.2, 1.0, 6.25],
      })],
      fx: { ...NOFX, note: 'child', title: lf >= 40 ? 'TAK!' : null },
    };
  }
  if (name === 's4a') {
    // Keesokan harinya: Raka berjalan ke rak 7, mengambil buku yang sama.
    // Buku muncul di tangannya lf >= 45.
    const pos: [number, number] = pathAt([[0, -13.5, 6.9], [45, -11.8, 6.6]], lf);
    return {
      ...B,
      people: [kid([pos[0], 0, pos[1]], {
        ...seq(lf, [[0, 'walk', 'neutral'], [45, 'idle', 'neutral']]),
        pace: 1.0,
        gaze: [-11.8, 1.2, 5.1],
      })],
      fx: { ...NOFX, book: lf >= 45 ? 'hand' : 'shelf', bookWho: 'kidraka' },
    };
  }
  if (name === 's4b') {
    // CU reaksi + surat balasan tulisan rapi miring; lampu hijau berkedip.
    // Judul "TEMAN DARI RAK TUJUH?" muncul lf >= 30.
    return {
      ...B,
      people: [kid(SHELF7, {
        ...seq(lf, [[0, 'idle', 'surprised'], [30, 'idle', 'happy']]),
        gaze: [-12.0, 1.0, 6.3],
      })],
      fx: { ...NOFX, note: 'reply', lamp: 'blink', lampBlink: true, book: 'hand', bookWho: 'kidraka', title: lf >= 30 ? 'TEMAN DARI RAK TUJUH?' : null },
    };
  }
  if (name === 's5a') {
    // MONTASE 1: Raka bertanya "Kenapa langit biru?" — balasan bergambar matahari.
    return {
      ...B,
      people: [kid(WRITE_POS, {
        ...seq(lf, [[0, 'think', 'neutral']]),
        gaze: [-12.2, 1.0, 5.1],
      })],
      fx: { ...NOFX, note: 'sun' },
    };
  }
  if (name === 's5b') {
    // MONTASE 2: Raka menulis sambil menangis — balasan: "Besok pasti lebih baik."
    // Raka DI LUAR frame CU surat (pola payung s7b): kalau berdiri di belakang
    // surat, badannya menutupi surat dari kamera (FGBLOCK).
    return {
      ...B,
      people: [kid([-13.4, 0, 7.2], {
        ...seq(lf, [[0, 'think', 'sad']]),
        gaze: [-12.2, 1.0, 6.25],
      })],
      fx: { ...NOFX, note: 'reply2' },
    };
  }
  if (name === 's5c') {
    // MONTASE 3: Raka remaja — "Aku takut ujian." Balasan: "Kamu anak paling berani."
    return {
      ...B,
      people: [teen(WRITE_POS, {
        ...seq(lf, [[0, 'think', 'neutral']]),
        gaze: [-12.2, 1.0, 5.1],
      })],
      fx: { ...NOFX, note: 'reply3' },
    };
  }
  if (name === 's6a') {
    // KONFLIK: Raka remaja membuka buku. Kosong. Membuka buku lain. Kosong.
    return {
      ...B,
      people: [teen(WRITE_POS, {
        ...seq(lf, [[0, 'idle', 'worried'], [30, 'lookSide', 'sad']]),
        gaze: [-12.2, 1.0, 5.1],
      })],
      fx: { ...NOFX, book: 'hand', bookWho: 'teenraka' },
    };
  }
  if (name === 's6b') {
    // Raka menulis besar-besar "Kamu ke mana?"; jam dinding berputar cepat;
    // lampu hijau padam. Musik berhenti (tidak ada audio).
    return {
      ...B,
      people: [teen(WRITE_POS, {
        ...seq(lf, [[0, 'think', 'sad'], [45, 'slump', 'sad']]),
        gaze: [-11.2, 1.0, 5.85],
      })],
      fx: { ...NOFX, note: 'where', lamp: 'off', clock: true },
    };
  }
  if (name === 's7a') {
    // RUMAH siang: Ayah terbaring sakit di kasur (duduk bersandar, lelah);
    // Raka membereskan lemari.
    return {
      ...B,
      people: [
        darso(BED, {
          sit: true,
          ...seq(lf, [[0, 'idle', 'sad']]),
          gaze: [14, 0.8, 7.6],
        }),
        teen(WARDROBE, {
          ...seq(lf, [[0, 'present', 'neutral']]),
          gaze: [16.9, 1.0, 5.9],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's7b') {
    // CU: dari lipatan baju jatuh seragam biru tua + kartu nama
    // "DARSO – PETUGAS MALAM – PERPUSTAKAAN KOTA".
    // Raka DI LUAR frame CU kartu (pola payung s7b): wajahnya di tepi frame (EDGE).
    return {
      ...B,
      people: [teen([15.2, 0, 7.6], {
        ...seq(lf, [[0, 'present', 'surprised']]),
        gaze: [16.3, 0.3, 6.9],
      })],
      fx: { ...NOFX, uniform: true, card: true },
    };
  }
  if (name === 's8a') {
    // TWIST: CU daftar belanja di meja ayah, disandingkan dengan surat-surat
    // "Teman dari Rak Tujuh" — tulisan rapi miring yang sama persis.
    // VO4 (41.6-43.8): "Ayah tidak pernah kerja di pabrik."
    return {
      ...B,
      people: [teen([13.8, 0, 8.3], {
        ...seq(lf, [[0, 'present', 'surprised']]),
        gaze: [13.8, 1.0, 7.5],
      })],
      fx: { ...NOFX, note: 'list' },
    };
  }
  if (name === 's8b') {
    // FLASHBACK tengah malam: Ayah dengan sapu dan senter duduk di lantai
    // depan rak 7, membaca surat Raka sambil tersenyum, menulis balasan.
    // Bisik lf 8-105 (44.28-47.77 dtk, mengalir sedikit ke s8c).
    // INI kemunculan pertama Ayah sebagai penulis — diizinkan naskah.
    return {
      ...B,
      people: [darso(SHELF7, {
        sit: true,
        ...seq(lf, [[0, 'idle', 'happy']]),
        talk: lf >= 8 && lf < 105,
        gaze: [-11.55, 1.0, 6.35],
      })],
      fx: { ...NOFX, lamp: 'off', broom: true, flashlight: true, note: 'child' },
    };
  }
  if (name === 's8c') {
    // Kembali: Raka memeluk ayahnya yang terbaring. Ayah membuka mata, tersenyum.
    return {
      ...B,
      people: [
        teen([15.7, 0, 7.8], {
          ...seq(lf, [[0, 'present', 'happy']]),
          gaze: [16.2, 0.9, 7.4],
        }),
        darso([16.2, 0, 7.4], {
          sit: true,
          ...seq(lf, [[0, 'idle', 'happy']]),
          gaze: [15.7, 0.9, 7.8],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's9a') {
    // "20 TAHUN KEMUDIAN" — pagi cerah: Raka dewasa, kini pustakawan, melihat
    // Dimas duduk sendirian di pojok, menyelipkan kertas ke buku dengan malu-malu.
    // WS supaya judul punya ruang kepala (pola payung s9a).
    return {
      ...B,
      people: [
        adult([-13.8, 0, 7.6], {
          ...seq(lf, [[0, 'idle', 'happy']]),
          gaze: [-13.0, 0.8, 7.0],
        }),
        murid([-13.0, 0, 7.0], {
          ...seq(lf, [[0, 'think', 'neutral']]),
          gaze: [-12.8, 1.0, 5.1],
        }),
      ],
      fx: { ...NOFX, title: lf < 75 ? '20 TAHUN KEMUDIAN' : null },
    };
  }
  if (name === 's9b') {
    // Setelah Dimas pergi, Raka membuka kertas itu, tersenyum, menulis balasan.
    // Lampu hijau berkedip lagi.
    return {
      ...B,
      people: [adult([-12.6, 0, 6.8], {
        ...seq(lf, [[0, 'idle', 'happy'], [30, 'think', 'happy']]),
        gaze: [-12.2, 1.0, 6.25],
      })],
      fx: { ...NOFX, note: 'reply', lamp: 'blink', lampBlink: true },
    };
  }
  // s10 — Penutup: CU surat balasan Raka, tulisan rapi miring persis seperti
  // tulisan ayahnya. SFX "TAK!" terakhir (judul lf >= 30). CTA via caption.
  return {
    ...B,
    people: [],
    fx: { ...NOFX, note: 'reply10', title: lf >= 30 ? 'TAK!' : null },
  };
};
