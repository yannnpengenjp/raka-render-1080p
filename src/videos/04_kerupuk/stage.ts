// "Satu Pertanyaan" — staging (12 adegan, 60 detik, 20 beat).
// Naskah final Edrian 7 Des 02:14 WIB.
//
// SPLIT s2/s6 (round 3 gates): dialog anak <-> Bu Laras memakai
// shot/reverse-shot — tiap beat SATU kunci, hard cut antar beat. Bu Laras
// hanya ada di stage saat beat MCU-nya (s2b/s6b/s6c). Di beat anak (s2a/s2c/
// s6a) dia TIDAK dirender (jendela "naik") — kalau dia ada, dia duduk 0.4 m
// di depan bidang kamera anak dan menutupi subjek 100% (FGBLOCK), dan
// move antar kunci menyapu badan mobil (CAMIN).
//
// Jalan (town kit): trotoar dekat z 4.25-8.3, parkir z 8.3-10.6 (mobil z 9.45),
// lajur z 11.7/14.4. Kamera di z ~11-14 melihat ke -z.
//   anak (kidraka) di trotoar [0.4, 0, 7.0]; lampu merah di sudut [-1.6, 0, 8.0];
//   mobil biru tua Bu Laras PARKIR [2.8, 0, 9.45] ry=PI (hidung -x, ke lampu);
//   Bu Laras SELALU di dalam mobil (inCar, kursi pengemudi) — tidak pernah
//   berdiri di trotoar. Kursi pengemudi dihitung dari (p, ry) mobil.
// Perpustakaan (offset x -14): dinding z=5, x -17.5..-10.5; rak buku di dinding;
//   remaja masuk dari pintu (-14, 0, 9.5) -> rak (-14.5, 0, 6.5) -> kursi (-13, 0, 8).
// Kelas (offset x +14): dinding belakang z=5, x 10.5..17.5; papan tulis di
//   [14.0, 1.5, 5.08]; guru [14.2, 0, 6.3]; Nara jalan [13.2, 0, 8.8] -> [14.6, 0, 7.0];
//   meja di [11.8 / 16.8, 0, 8.3]. TIDAK ADA murid duduk latar (pelajaran dari
//   draf 6 adegan: murid duduk di dekat kamera kiri kelas memicu OCCL/FGBLOCK
//   proyeksi degenerat). Dinding kiri kelas (x 10.5) punya JENDELA (z 8.8..10,
//   y 1.0..2.2) — dari jendela itu kelihatan mobil biru + Bu Laras beruban (s10c).
//
// GAZE (keputusan Edrian 7 Des 02:16 WIB): s1 HOOK Raka MENATAP KAMERA
// (gaze 'cam') — pengecualian eksplisit untuk hook ini. Adegan lain gaze 3/4.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt, carOn } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const LIGHT: V3 = [-1.6, 1.6, 8.0];      // lampu merah (pusat kepala lampu)
export const LIGHT_POLE: V3 = [-1.6, 0, 8.0];   // tiang lampu merah
export const CAR_POS: V3 = [2.8, 0, 9.45];      // mobil biru tua (parkir, hidung -x)
export const BLUE = '#1f3a5f';                   // biru tua — penanda visual Bu Laras
export const KID: V3 = [0.4, 0, 7.0];           // anak di trotoar
export const BAG_GROUND: V3 = [0.75, 0.06, 7.55]; // plastik kerupuk di tanah
export const BOARD: V3 = [14.0, 1.5, 5.08];     // papan tulis kelas
export const TEACHER: V3 = [14.2, 0, 6.3];      // guru dewasa (Raka)
export const NARA_END: V3 = [14.6, 0, 7.0];     // Nara di depan kelas
export const DESK_L: V3 = [11.8, 0, 8.3];       // meja kiri
export const DESK_R: V3 = [16.8, 0, 8.3];       // meja kanan
export const CHAIR_S11: V3 = [14.3, 0, 6.6];    // kursi Raka saat "berlutut" (s11)
export const LIB_DOOR: V3 = [-14, 0, 9.5];      // pintu perpustakaan
export const LIB_SHELF: V3 = [-14.5, 0, 6.5];   // rak buku
export const LIB_CHAIR: V3 = [-13, 0, 8];       // kursi baca perpustakaan
export const WIN_CAR_POS: V3 = [6, 0, 9.45];    // mobil biru di luar jendela kelas (s10c)
export const WIN_LARAS: V3 = [7.3, 0, 9.45];    // Bu Laras beruban melambai (s10c)

export type LightState = 'red' | 'green';
export type BagState = 'hand' | 'laras' | 'ground' | 'hidden';
export type BookState = 'hand' | 'read' | 'hidden';

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    light: LightState; bag: BagState; paper: boolean; book: BookState;
    money: boolean; leaves: boolean; rain: boolean; floatWords: boolean;
    title: string | null; fade: boolean; cardboard: boolean;
  };
};

const kid = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'kidraka', p, ...o } as PersonP);
const teen = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const adult = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka', p, ...o } as PersonP);
const laras = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'bularas', p, ...o } as PersonP);
const larasGrey = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'bularasgrey', p, ...o } as PersonP);
const nara = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'nara', p, ...o } as PersonP);

/** kursi pengemudi mobil kit: lokal (-0.25, 0, -0.3) diputar ry mobil.
 *  y = +0.25 (BUKAN 0): orang duduk di kursi mobil kepalanya rendah (mata
 *  y ~1.10) sehingga wajahnya jatuh DI BAWAH ambang jendela mobil (y 1.14)
 *  — yang kelihatan dari luar cuma jidat/rambut di atas pintu (masih
 *  s02b-laras-f189 membuktikannya). y +0.25 menaikkan mata ke ~1.35,
 *  wajah penuh (dagu ~1.25 s/d ubun ~1.6) masuk bukaan jendela
 *  (y 1.14..1.68). Kaki "melayang" 0.25 m di dalam mobil tidak kelihatan
 *  (badan mobil menutupi), dan inCar membebaskan cek FLOOR. */
const driverSeat = (car: CarP): V3 => {
  const ry = car.ry ?? 0, lx = -0.25, lz = -0.3;
  return [
    car.p[0] + lx * Math.cos(ry) + lz * Math.sin(ry),
    0.25,
    car.p[2] - lx * Math.sin(ry) + lz * Math.cos(ry),
  ];
};
const CAR_BLUE: CarP = { p: CAR_POS, ry: Math.PI, col: BLUE };
const WIN_CAR: CarP = { p: WIN_CAR_POS, ry: Math.PI / 2, col: BLUE };

const NOFX = {
  light: 'red' as LightState, bag: 'hidden' as BagState, paper: false,
  book: 'hidden' as BookState, money: false, leaves: false, rain: false,
  floatWords: false, title: null as string | null, fade: false, cardboard: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: anak mempresentasikan tas kerupuk, MENATAP KAMERA (keputusan
    // Edrian 02:16 WIB — pengecualian aturan kunci, khusus hook ini).
    // Judul layar "3 TAHUN. 0 KERUPUK DIBAWA PULANG." via HUD plane (fx.title).
    return {
      ...B,
      people: [kid(KID, {
        ...seq(lf, [[0, 'present', 'neutral']]),
        gaze: 'cam',
      })],
      fx: { ...NOFX, bag: 'hand', title: lf >= 45 ? '3 TAHUN. 0 KERUPUK DIBAWA PULANG.' : null },
    };
  }
  if (name === 's2a') {
    // Anak berlari mendekat ke mobil biru (lf 30-75) sampai (0.2, 7.8).
    // Ujung (1.0, 8.0) dilarang: masuk zona x mobil sehingga kamera MS
    // mendarat di dalam kotak mobil (CAMIN) + ray wajah menabrak sudut
    // mobil (OCCL). (0.2, 7.8) tetap lebih dekat ke jendela (3.45 m)
    // daripada posisi awal (3.8 m). Bu Laras TIDAK dirender di beat ini
    // (jendela masih "naik") — lihat catatan split di atas.
    const kpos: [number, number] = lf <= 30 ? [0.4, 7.0] : pathAt([[30, 0.4, 7.0], [75, 0.2, 7.8]], lf);
    return {
      ...B, cars: [CAR_BLUE],
      people: [kid([kpos[0], 0, kpos[1]], {
        pace: 1.2,
        ...seq(lf, [[0, 'idle', 'neutral'], [30, 'walk', 'neutral']]),
        gaze: [3.05, 1.4, 9.75],
      })],
      fx: { ...NOFX, bag: 'hand' },
    };
  }
  if (name === 's2b') {
    // Jendela "turun": Bu Laras bertanya (kata "Hari..." di 6.27 dtk = lf 23).
    // Anak sudah di ujung lari (0.2, 7.8), mendengarkan.
    return {
      ...B, cars: [CAR_BLUE],
      people: [
        kid([0.2, 0, 7.8], {
          ...seq(lf, [[0, 'idle', 'neutral']]),
          gaze: [3.05, 1.4, 9.75],
        }),
        laras(driverSeat(CAR_BLUE), {
          inCar: true,
          ...seq(lf, [[0, 'idle', 'neutral'], [23, 'talk', 'neutral']]),
          gaze: [0.2, 0.9, 7.8],
        }),
      ],
      fx: { ...NOFX, bag: 'hand' },
    };
  }
  if (name === 's2c') {
    // Reaksi: Raka kaget, mata membesar, mulut sedikit terbuka. Bu Laras
    // TIDAK dirender (jendela "naik" — cut ke wajah anak).
    return {
      ...B, cars: [CAR_BLUE],
      people: [kid([0.2, 0, 7.8], {
        ...seq(lf, [[0, 'idle', 'surprised']]),
        gaze: [3.05, 1.4, 9.75],
      })],
      fx: { ...NOFX, bag: 'hand' },
    };
  }
  if (name === 's3') {
    // Lampu berubah hijau (lf 30). Raka menunduk diam (slump), memeluk kerupuk.
    // Mobil pergi: mundur keluar lalu jalan ke -x (base PI = hidung -x, konsisten
    // dengan pose parkir — tanpa snap ry). Bu Laras ikut di mobil sampai lf 90.
    const car = carOn([[0, 2.8, 9.45], [75, -12, 11.7]], lf, BLUE, Math.PI);
    const people: PersonP[] = [kid(KID, {
      ...seq(lf, [[0, 'slump', 'sad']]),
      gaze: [0.4, 0.5, 7.6],
    })];
    if (lf < 90) {
      people.push(laras(driverSeat(car), {
        inCar: true,
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [0.4, 0.9, 7.0],
      }));
    }
    return {
      ...B, cars: lf < 90 ? [car] : [], people,
      fx: { ...NOFX, light: lf >= 30 ? 'green' : 'red', bag: 'hand' },
    };
  }
  if (name === 's4') {
    // Duduk di trotoar membaca koran bekas (think). Kata melayang dari koran
    // (IKLAN/BERITA/RESEP) muncul lf 60/120/150. Tas di tanah.
    return {
      ...B,
      people: [kid([0.4, 0, 7.0], {
        sit: true,
        ...seq(lf, [[0, 'think', 'neutral'], [120, 'think', 'proud']]),
        gaze: [0.4, 0.55, 7.6],
      })],
      fx: { ...NOFX, bag: 'ground', paper: true, floatWords: true },
    };
  }
  if (name === 's5a') {
    // MONTASE 1: malam, membaca di bawah lampu jalan (tiang di x -6.75, z 7.9).
    // Duduk tepat di bawah lampu; kamera az +20 supaya ray tidak menabrak tiang.
    return {
      ...B,
      people: [kid([-6.75, 0, 7.0], {
        sit: true,
        ...seq(lf, [[0, 'think', 'neutral']]),
        gaze: [-6.75, 0.55, 7.6],
      })],
      fx: { ...NOFX, bag: 'ground', paper: true },
    };
  }
  if (name === 's5b') {
    // MONTASE 2: menghafal sambil menunggu lampu merah, mulut komat-kamit (talk).
    return {
      ...B,
      people: [kid(KID, {
        ...seq(lf, [[0, 'talk', 'neutral']]),
        gaze: [-1.6, 1.6, 8.0],
      })],
      fx: { ...NOFX, bag: 'hand' },
    };
  }
  if (name === 's5c') {
    // MONTASE 3: menulis di kardus bekas dengan pensil pendek (think + pensil
    // di tangan kanan, tatapan ke kardus di tanah).
    return {
      ...B,
      people: [kid([0.4, 0, 7.0], {
        sit: true,
        ...seq(lf, [[0, 'think', 'neutral']]),
        gaze: [0.4, 0.1, 6.5],
      })],
      fx: { ...NOFX, bag: 'ground', cardboard: true },
    };
  }
  if (name === 's6a') {
    // Mobil biru berhenti lagi. Bu Laras bertanya (kata "Hari..." di 24.5 dtk)
    // tapi TIDAK dirender di beat ini (jendela "naik" — kamera di anak yang
    // mendengarkan). Pengamen di ujung trotoar masih netral (tanpa tas).
    const buskers: PersonP[] = [
      ({ who: 'kid', p: [-3.0, 0, 8.6], act: 'idle', expr: 'neutral', k: 0, lf, dir: 1, gaze: [3.05, 1.4, 9.75] } as PersonP),
      ({ who: 'paperboy', p: [-3.8, 0, 8.8], act: 'idle', expr: 'neutral', k: 0, lf, dir: 1, gaze: [3.05, 1.4, 9.75] } as PersonP),
    ];
    return {
      ...B,
      cars: [CAR_BLUE],
      people: [
        kid(KID, {
          ...seq(lf, [[0, 'idle', 'neutral']]),
          gaze: [3.05, 1.4, 9.75],
        }),
        ...buskers,
      ],
      fx: { ...NOFX, bag: 'hand' },
    };
  }
  if (name === 's6b') {
    // Raka menjawab percaya diri (kata "Bulan..." di 26.33 dtk = lf 10).
    // Bu Laras mendengarkan lalu tertawa (present, lf 15+). Tas masih di
    // tangan anak; uang belum diserahkan (baru di s6c, setelah jawaban selesai).
    const buskers: PersonP[] = [
      ({ who: 'kid', p: [-3.0, 0, 8.6], act: 'idle', expr: 'neutral', k: 0, lf, dir: 1, gaze: [3.05, 1.4, 9.75] } as PersonP),
      ({ who: 'paperboy', p: [-3.8, 0, 8.8], act: 'idle', expr: 'neutral', k: 0, lf, dir: 1, gaze: [3.05, 1.4, 9.75] } as PersonP),
    ];
    return {
      ...B,
      cars: [CAR_BLUE],
      people: [
        kid(KID, {
          ...seq(lf, [[0, 'talk', 'proud']]),
          gaze: [3.05, 1.4, 9.75],
        }),
        laras(driverSeat(CAR_BLUE), {
          inCar: true,
          ...seq(lf, [[0, 'idle', 'happy'], [15, 'present', 'happy']]),
          gaze: [0.4, 0.9, 7.0],
        }),
        ...buskers,
      ],
      fx: { ...NOFX, bag: 'hand' },
    };
  }
  if (name === 's6c') {
    // Bu Laras menyerahkan uang + mengambil semua kerupuk (tas di tangannya),
    // lalu membagikannya ke pengamen cilik (senang, tas di tangan mereka).
    // Raka bangga, dada tegak.
    const buskers: PersonP[] = [
      ({ who: 'kid', p: [-3.0, 0, 8.6], act: 'idle', expr: 'happy', k: 0, lf, dir: 1, gaze: [3.05, 1.4, 9.75] } as PersonP),
      ({ who: 'paperboy', p: [-3.8, 0, 8.8], act: 'idle', expr: 'happy', k: 0, lf, dir: 1, gaze: [3.05, 1.4, 9.75] } as PersonP),
    ];
    return {
      ...B,
      cars: [CAR_BLUE],
      people: [
        kid(KID, {
          ...seq(lf, [[0, 'idle', 'proud']]),
          gaze: [3.05, 1.4, 9.75],
        }),
        laras(driverSeat(CAR_BLUE), {
          inCar: true,
          ...seq(lf, [[0, 'present', 'happy']]),
          gaze: [0.4, 0.9, 7.0],
        }),
        ...buskers,
      ],
      fx: { ...NOFX, bag: 'laras', money: true },
    };
  }
  if (name === 's7') {
    // KONFLIK: menunggu di tempat yang sama. Menoleh kiri-kanan (lookSide,
    // berharap) -> khawatir -> sedih bahu turun (slump). Daun gugur (lf 60-150),
    // hujan (lf 150-210). Palet abu-abu biru via MOOD 0.45 (look.ts).
    return {
      ...B,
      people: [kid(KID, {
        ...seq(lf, [[0, 'lookSide', 'neutral'], [60, 'idle', 'worried'], [150, 'slump', 'sad']]),
        gaze: [3.5, 1.0, 9.5],
      })],
      fx: { ...NOFX, bag: 'ground', leaves: lf >= 60 && lf < 150, rain: lf >= 150 },
    };
  }
  if (name === 's8') {
    // PERPUSTAKAAN: remaja masuk dari pintu -> rak (ambil buku, lf 60-75) ->
    // kursi (duduk baca lf 105+). Tiap balikan halaman dia bertambah besar:
    // di lf 135 sosok berganti remaja -> dewasa (cut di batas key k2).
    const pos: [number, number] = pathAt([[0, -14, 9.5], [60, -14.5, 6.5], [75, -14.5, 6.5], [105, -13, 8.0]], lf);
    const sitting = lf >= 105;
    const adultNow = lf >= 135;
    const reader = adultNow
      ? adult([-13, 0, 8], { sit: true, ...seq(lf, [[135, 'think', 'neutral']]), gaze: [-13, 0.55, 8.6] })
      : teen([pos[0], 0, pos[1]], {
          sit: sitting,
          pace: 1.0,
          ...seq(lf, [[0, 'walk', 'neutral'], [60, 'pull', 'neutral'], [75, 'walk', 'neutral'], [105, 'think', 'neutral']]),
          gaze: sitting ? [-13, 0.55, 8.6] : [-14.5, 1.2, 5.3],
        });
    return {
      ...B,
      people: [reader],
      fx: { ...NOFX, book: lf < 60 ? 'hidden' : lf < 105 ? 'hand' : 'read' },
    };
  }
  if (name === 's9') {
    // KELAS, pagi. Guru di depan kelas, tersenyum. Nara berjalan pelan ke
    // depan (lf 75-135) lalu BERHENTI dan menghadap kamera/kelas (idle,
    // dir +z) — supaya CU kacamata (k2, 46.5 dtk) melihat WAJAHNYA, bukan
    // punggungnya (sebelumnya jalan sampai lf 180, punggung ke kamera).
    // Dia berkata "Pak... nenek saya titip pesan." (lf 120-180, talk).
    // Judul "20 TAHUN KEMUDIAN" lf 0-75.
    const npos: [number, number] = lf <= 75 ? [13.2, 8.8] : lf >= 135 ? [14.6, 7.0] : pathAt([[75, 13.2, 8.8], [135, 14.6, 7.0]], lf);
    return {
      ...B,
      people: [
        adult(TEACHER, {
          ...seq(lf, [[0, 'idle', 'happy']]),
          gaze: [npos[0], 0.9, npos[1]],
        }),
        nara([npos[0], 0, npos[1]], {
          pace: 0.7,
          ...seq(lf, [[0, 'idle', 'neutral'], [75, 'walk', 'neutral'], [135, 'idle', 'neutral']]),
          talk: lf >= 120 && lf < 180,
          gaze: [14.2, 1.1, 6.3],
        }),
      ],
      fx: { ...NOFX, title: lf < 75 ? '20 TAHUN KEMUDIAN' : null },
    };
  }
  if (name === 's10') {
    // TWIST: CU Nara bertanya (lf 0-45), lalu CU Raka terpaku (lf 45-90).
    return {
      ...B,
      people: [
        adult(TEACHER, {
          ...seq(lf, [[0, 'idle', 'neutral'], [45, 'idle', 'surprised'], [75, 'idle', 'sad']]),
          gaze: [14.6, 0.9, 7.0],
        }),
        nara(NARA_END, {
          ...seq(lf, [[0, 'talk', 'neutral'], [45, 'idle', 'neutral']]),
          gaze: [14.2, 1.1, 6.3],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's10b') {
    // FLASH 1 detik: Bu Laras tersenyum dari jendela mobil biru (jalanan).
    return {
      ...B,
      cars: [CAR_BLUE],
      people: [laras(driverSeat(CAR_BLUE), {
        inCar: true,
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [0.4, 0.9, 7.0],
      })],
      fx: { ...NOFX },
    };
  }
  if (name === 's10c') {
    // Raka menoleh ke jendela kelas (lf 0-30), lalu Bu Laras beruban melambai
    // pelan di luar jendela, mobil biru terparkir di luar gerbang (lf 30+).
    // Nara TIDAK ada di beat ini: di MS Raka (az 25) dia berdiri tepat di
    // sightline ke guru (FGBLOCK 22%).
    return {
      ...B,
      cars: [WIN_CAR],
      people: [
        adult(TEACHER, {
          ...seq(lf, [[0, 'lookSide', 'surprised'], [30, 'idle', 'happy']]),
          gaze: [10.5, 1.5, 9.4],
        }),
        larasGrey(WIN_LARAS, {
          ...seq(lf, [[0, 'wave', 'happy']]),
          gaze: [14.2, 1.2, 6.3],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's11') {
    // Raka duduk di kursi rendah sejajar Nara (kit tidak punya act berlutut;
    // duduk di kursi = setinggi mata Nara, beat yang sama), tersenyum sambil
    // mengusap air mata (think + happy = tangan di pipi). Nara berdiri di depannya.
    return {
      ...B,
      people: [
        adult([14.3, 0, 6.6], {
          sit: true,
          ...seq(lf, [[0, 'think', 'happy']]),
          gaze: [14.9, 0.9, 7.3],
        }),
        nara([14.9, 0, 7.3], {
          ...seq(lf, [[0, 'idle', 'happy']]),
          gaze: [14.3, 1.0, 6.6],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  // s12 — Penutup: guru + Nara diam, fade ke hitam (fx.fade). Teks CTA via caption.
  return {
    ...B,
    people: [
      adult([14.3, 0, 6.6], { sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [14.9, 0.9, 7.3] }),
      nara([14.9, 0, 7.3], { ...seq(lf, [[0, 'idle', 'happy']]), gaze: [14.3, 1.0, 6.6] }),
    ],
    fx: { ...NOFX, fade: true },
  };
};
