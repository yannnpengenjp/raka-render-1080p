// "Payung Kuning" — staging (10 adegan / 21 beat, 60 detik).
// Naskah Edrian 7 Des 04:03 WIB. Audio sudah direkam (mix 60.00 dtk);
// adegan diatur dari durasi audio ASLI (timeline.ts).
//
// SPLIT s2/s6 (pola kerupuk s2/s6): dialog di dekat halte memakai
// shot/reverse-shot — tiap beat SATU kunci, hard cut antar beat.
// S8 dipecah 4 beat (s8a bicara / s8b flash jalan / s8c flash gantung /
// s8d Raka menangis) karena dialog Bima 16.08 dtk asli tidak muat di 9 dtk.
//
// Jalan (town kit): trotoar z 4.25-8.3, parkir z 8.3-10.6, lajur z 11.7/14.4.
//   halte di [-4.5, 0, 7.3] (bangku z 7.55, atap y 2.1-2.35); Pak Darmo duduk
//   [-4.5, 0, 7.5] menghadap +z (jalan/kamera).
//   rumah Raka: fasad x 5.5-8.5 z 4.2; pagar z 5.2 (gapura x 7); payung di
//   pagar [6.4, 0.95, 5.2]; Ibu di gapura [7, 0, 5.6]; Raka [7, 0, 6.6].
//   rumah Pak Darmo (offset x -14): dinding z=5, x -17.5..-10.5; pintu
//   (-14, 5.1); tali simpul y 1.15, x -15.3..-12.7, z 5.08.
//   sepeda: s1 jalur [0.5, 9.5] -> [0.5, 7.2] (ke arah kamera, -z, ry PI/2);
//   s2a/s5/s6a jalur [-1.5, 7.0] -> [-3.4, 7.2] (ke halte, -x, ry PI).
//   rak payung s9 di halte [-3.2, 0, 7.5].
//
// SEPEDA: act 'push' = tangan ke depan (setang) + kaki mengayuh (walk) —
// pose naik sepeda yang tersedia di kit. Sepeda mengikuti rider HANYA saat
// act 'push'; saat idle/berdiri, sepeda PARKIR di fx.bikePos (tidak di
// bawah rider — pelajaran: sepeda di bawah orang berdiri terbaca salah).
// GAZE: Raka TIDAK PERNAH menatap kamera (naskah tidak meminta
// pengecualian — beda dengan hook kerupuk).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const HALTE: V3 = [-4.5, 0, 7.3];       // halte bus (tengah)
export const BENCH: V3 = [-4.5, 0, 7.55];     // bangku halte
export const DARMO_SIT: V3 = [-4.5, 0, 7.5];  // Pak Darmo duduk di bangku
export const ROOF_Y = 2.1;                    // atap seng halte (y bawah)
export const GATE: V3 = [7, 0, 5.6];          // gapura rumah Raka
export const FENCE_UMB: V3 = [6.4, 0.95, 5.2]; // payung terlipat di pagar
export const IBRAKA: V3 = [7, 0, 5.6];        // Ibu di gapura
export const KID_HOME: V3 = [7, 0, 6.6];      // Raka di depan rumah
export const ALLEY_DOOR: V3 = [-14, 0, 5.1];  // pintu rumah Pak Darmo
export const ROPE_Y = 1.15;                   // tali simpul di dinding
export const ROPE_X: [number, number] = [-15.3, -12.7];
export const BIMA_DOOR: V3 = [-14, 0, 5.6];   // Bima di pintu
export const RAKA_ALLEY: V3 = [-14, 0, 6.6];  // Raka di gang
export const RACK_POS: V3 = [-3.2, 0, 7.5];   // rak payung (s9, di halte)
export const BIKE_PARK: V3 = [-2.9, 0, 7.5];  // sepeda parkir di halte

export type UmbrellaState = 'darmo' | 'fence' | 'hand' | 'hidden';
export type BikeState = 'rider' | 'parked' | 'hidden';

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    rain: boolean; title: string | null; fade: boolean;
    umbrella: UmbrellaState; umbrellaWho: string | null; umbrellaFade: number;
    bike: BikeState; bikeRy: number; bikePos: V3; bikeCol: string;
    brooms: boolean; wetBrooms: boolean; cane: 'hand' | 'lean' | 'hidden';
    rope: boolean; rack: boolean; rackTaken: boolean;
  };
};

const kid12 = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'kidraka12', p, ...o } as PersonP);
const teen = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const sma = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka-sma', p, ...o } as PersonP);
const adult = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka', p, ...o } as PersonP);
const darmo = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'pakdarmo', p, ...o } as PersonP);
const ibu = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'ibraka', p, ...o } as PersonP);
const bima = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'bima', p, ...o } as PersonP);
const murid = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'murid', p, ...o } as PersonP);

const NOFX = {
  rain: false, title: null as string | null, fade: false,
  umbrella: 'hidden' as UmbrellaState, umbrellaWho: null as string | null, umbrellaFade: 0,
  bike: 'hidden' as BikeState, bikeRy: Math.PI, bikePos: BIKE_PARK as V3, bikeCol: '#f6c90e',
  brooms: false, wetBrooms: false, cane: 'hidden' as 'hand' | 'lean' | 'hidden',
  rope: false, rack: false, rackTaken: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: Raka mengayuh ke arah kamera di hujan deras (CU -> MS).
    // VO1 (0-3.80) mengalir melewati cut ke s2 (pola kerupuk VO1).
    // Judul layar "PUNYA PAYUNG. TAPI SELALU BASAH." via HUD plane (fx.title).
    const pos: [number, number] = pathAt([[0, 0.5, 9.5], [90, 0.5, 7.2]], lf);
    return {
      ...B,
      people: [kid12([pos[0], 0, pos[1]], {
        ...seq(lf, [[0, 'push', 'neutral']]),
        pace: 1.4,
        gaze: [0.5, 0.8, 5.0],
      })],
      fx: { ...NOFX, rain: true, bike: 'rider', bikeRy: Math.PI / 2, bikeCol: '#f6c90e', title: lf >= 45 ? 'PUNYA PAYUNG. TAPI SELALU BASAH.' : null },
    };
  }
  if (name === 's2a') {
    // Raka mengerem di halte (FS): masuk dari ujung jalan (lanjutan s1 —
    // s1 berakhir di [0.5, 7.2]), "kring-kring" ~lf 15, berhenti lf 45.
    // Pak Darmo BELUM menoleh (masih memeluk sapu).
    const pos: [number, number] = pathAt([[0, 0.5, 7.2], [45, -3.4, 7.2]], lf);
    return {
      ...B,
      people: [
        kid12([pos[0], 0, pos[1]], {
          ...seq(lf, [[0, 'push', 'neutral'], [45, 'idle', 'neutral']]),
          pace: 1.4,
          gaze: [-4.5, 1.0, 7.5],
        }),
        darmo(DARMO_SIT, {
          sit: true,
          ...seq(lf, [[0, 'idle', 'neutral']]),
          gaze: [-3.4, 0.9, 7.2],
        }),
      ],
      fx: { ...NOFX, rain: true, bike: lf < 45 ? 'rider' : 'parked', bikeRy: Math.PI, bikePos: BIKE_PARK, bikeCol: '#f6c90e', brooms: true },
    };
  }
  if (name === 's2b') {
    // Jendela halte: MCU Pak Darmo menoleh ke arah bel, tersenyum, bicara
    // (kata "Raka..." di 4.10 dtk = lf 0). Raka mendengarkan di latar.
    // Sepeda parkir di samping Raka (tidak di bawahnya).
    return {
      ...B,
      people: [
        kid12([-3.4, 0, 7.2], {
          ...seq(lf, [[0, 'idle', 'neutral']]),
          gaze: [-4.5, 1.0, 7.5],
        }),
        darmo(DARMO_SIT, {
          sit: true,
          // act 'idle' + talk FLAG (bukan act 'talk'): dia tetap duduk memeluk
          // sapu, hanya mulut yang bergerak (computePose: talk flag = viseme).
          ...seq(lf, [[0, 'idle', 'happy']]),
          talk: lf >= 0 && lf < 75,
          gaze: [-3.4, 0.9, 7.2],
        }),
      ],
      fx: { ...NOFX, rain: true, bike: 'parked', bikeRy: Math.PI, bikePos: BIKE_PARK, bikeCol: '#f6c90e', brooms: true },
    };
  }
  if (name === 's2c') {
    // Raka menyandarkan payung kuning di atas kepala Pak Darmo (lf 0-30),
    // lalu berjalan ke sepeda (lf 30-45) dan mengayuh pergi (lf 45-66).
    // Payung terbuka muncul di atas kepala Darmo sejak lf 0 (sudah dibuka
    // di luar frame — cut dari s2b menutupi aksinya).
    const placing = lf < 30;
    const pos: [number, number] = placing ? [-3.8, 7.3] : lf < 45 ? pathAt([[30, -3.8, 7.3], [45, -2.9, 7.4]], lf) : pathAt([[45, -2.9, 7.4], [66, -1.0, 7.0]], lf);
    return {
      ...B,
      people: [
        kid12([pos[0], 0, pos[1]], {
          ...seq(lf, [[0, 'present', 'happy'], [30, 'walk', 'happy'], [45, 'push', 'happy']]),
          pace: 1.3,
          gaze: placing ? [-4.5, 1.2, 7.5] : [-1.0, 0.9, 7.0],
        }),
        darmo(DARMO_SIT, {
          sit: true,
          ...seq(lf, [[0, 'idle', 'happy']]),
          gaze: [-3.8, 0.9, 7.0],
        }),
      ],
      fx: { ...NOFX, rain: true, umbrella: 'darmo', umbrellaFade: 0, bike: lf < 45 ? 'parked' : 'rider', bikeRy: Math.PI, bikePos: BIKE_PARK, bikeCol: '#f6c90e', brooms: true },
    };
  }
  if (name === 's3') {
    // MALAM di gapura rumah: Ibu bertanya (lf 6-64), lalu melembut dan
    // mengusap kepala Raka (lf 64+). VO2 mengalir ke s4 (berakhir 14.27).
    return {
      ...B,
      people: [
        kid12(KID_HOME, {
          ...seq(lf, [[0, 'idle', 'neutral'], [64, 'think', 'happy']]),
          gaze: [7, 1.1, 5.6],
        }),
        ibu(IBRAKA, {
          ...seq(lf, [[0, 'cross', 'neutral'], [6, 'talk', 'neutral'], [64, 'idle', 'happy']]),
          talk: lf >= 6 && lf < 64,
          gaze: [7, 0.8, 6.6],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's4a') {
    // PAGI: Raka keluar gapura, berhenti, bingung (menoleh kiri-kanan).
    // Judul "SIAPA YANG MENGEMBALIKANNYA?" muncul lf >= 45.
    const pos: [number, number] = pathAt([[0, 7, 5.6], [45, 7, 6.8]], lf);
    return {
      ...B,
      people: [kid12([pos[0], 0, pos[1]], {
        ...seq(lf, [[0, 'walk', 'neutral'], [45, 'lookSide', 'worried']]),
        pace: 1.0,
        gaze: [6.4, 0.95, 5.2],
      })],
      fx: { ...NOFX, umbrella: 'fence', umbrellaFade: 0, title: lf >= 45 ? 'SIAPA YANG MENGEMBALIKANNYA?' : null },
    };
  }
  if (name === 's4b') {
    // CU payung terlipat rapi di pagar (kering). "kring" lembut ~lf 0.
    // Raka TIDAK di frame (kamera di pagar saja).
    return {
      ...B,
      people: [kid12([7, 0, 6.8], {
        ...seq(lf, [[0, 'idle', 'worried']]),
        gaze: [6.4, 0.95, 5.2],
      })],
      fx: { ...NOFX, umbrella: 'fence', umbrellaFade: 0 },
    };
  }
  if (name === 's5a') {
    // MONTASE 1: hujan, Raka meninggalkan payung di halte (payung sudah di
    // atas kepala Darmo), lalu mengayuh pergi. Darmo tersenyum.
    const pos: [number, number] = lf < 25 ? pathAt([[0, -1.5, 7.0], [25, -3.4, 7.2]], lf) : pathAt([[25, -3.4, 7.2], [60, -1.2, 7.0]], lf);
    return {
      ...B,
      people: [
        kid12([pos[0], 0, pos[1]], {
          ...seq(lf, [[0, 'push', 'neutral']]),
          pace: 1.4,
          gaze: [-4.5, 1.0, 7.5],
        }),
        darmo(DARMO_SIT, {
          sit: true,
          ...seq(lf, [[0, 'idle', 'happy']]),
          gaze: [-3.4, 0.9, 7.2],
        }),
      ],
      fx: { ...NOFX, rain: true, umbrella: 'darmo', umbrellaFade: 0, bike: 'rider', bikeRy: Math.PI, bikeCol: '#f6c90e', brooms: true },
    };
  }
  if (name === 's5b') {
    // MONTASE 2: Raka sedikit lebih tinggi (teenraka), sepeda DICAT ULANG
    // (biru), pola sama. Payung mulai pudar.
    const pos: [number, number] = lf < 25 ? pathAt([[0, -1.5, 7.0], [25, -3.4, 7.2]], lf) : pathAt([[25, -3.4, 7.2], [60, -1.2, 7.0]], lf);
    return {
      ...B,
      people: [
        teen([pos[0], 0, pos[1]], {
          ...seq(lf, [[0, 'push', 'neutral']]),
          pace: 1.4,
          gaze: [-4.5, 1.0, 7.5],
        }),
        darmo(DARMO_SIT, {
          sit: true,
          ...seq(lf, [[0, 'idle', 'happy']]),
          gaze: [-3.4, 0.9, 7.2],
        }),
      ],
      fx: { ...NOFX, rain: true, umbrella: 'darmo', umbrellaFade: 0.5, bike: 'rider', bikeRy: Math.PI, bikeCol: '#2f6f9a', brooms: true },
    };
  }
  if (name === 's5c') {
    // MONTASE 3: Raka berseragam SMA (raka-sma), pola sama. Payung makin pudar.
    const pos: [number, number] = lf < 25 ? pathAt([[0, -1.5, 7.0], [25, -3.4, 7.2]], lf) : pathAt([[25, -3.4, 7.2], [60, -1.2, 7.0]], lf);
    return {
      ...B,
      people: [
        sma([pos[0], 0, pos[1]], {
          ...seq(lf, [[0, 'push', 'neutral']]),
          pace: 1.4,
          gaze: [-4.5, 1.0, 7.5],
        }),
        darmo(DARMO_SIT, {
          sit: true,
          ...seq(lf, [[0, 'idle', 'happy']]),
          gaze: [-3.4, 0.9, 7.2],
        }),
      ],
      fx: { ...NOFX, rain: true, umbrella: 'darmo', umbrellaFade: 1, bike: 'rider', bikeRy: Math.PI, bikeCol: '#2f6f9a', brooms: true },
    };
  }
  if (name === 's6a') {
    // KONFLIK: Raka mengerem di halte (FS), "kring-kring" ~lf 15.
    // Mulai di [-1.2, 7.0] = ujung s5c (kontinuitas potong).
    const pos: [number, number] = pathAt([[0, -1.2, 7.0], [30, -3.4, 7.2]], lf);
    return {
      ...B,
      people: [kid12([pos[0], 0, pos[1]], {
        ...seq(lf, [[0, 'push', 'neutral'], [30, 'idle', 'worried']]),
        pace: 1.4,
        gaze: [-4.5, 1.0, 7.5],
      })],
      fx: { ...NOFX, rain: true, bike: lf < 30 ? 'rider' : 'parked', bikeRy: Math.PI, bikePos: BIKE_PARK, bikeCol: '#f6c90e' },
    };
  }
  if (name === 's6b') {
    // Bangku KOSONG: hanya sapu lidi basah tergeletak. Raka berdiri lama di
    // hujan memegang payung yang tak jadi ia berikan (senyum memudar).
    return {
      ...B,
      people: [kid12([-3.5, 0, 7.3], {
        ...seq(lf, [[0, 'idle', 'worried'], [45, 'slump', 'sad']]),
        gaze: [-4.5, 0.9, 7.5],
      })],
      fx: { ...NOFX, rain: true, umbrella: 'hand', umbrellaWho: 'kidraka12', bike: 'parked', bikeRy: Math.PI, bikePos: BIKE_PARK, bikeCol: '#f6c90e', wetBrooms: true },
    };
  }
  if (name === 's7a') {
    // GANG rumah Pak Darmo: Raka mengetuk pintu (lf 10, point), Bima membuka
    // (muncul lf 18) dan bertanya (lf 18-118, mata sembab = sad).
    const people: PersonP[] = [kid12(RAKA_ALLEY, {
      ...seq(lf, [[0, 'idle', 'neutral'], [10, 'point', 'neutral'], [30, 'idle', 'neutral']]),
      gaze: [-14, 1.2, 5.1],
    })];
    if (lf >= 18) {
      people.push(bima(BIMA_DOOR, {
        ...seq(lf, [[18, 'talk', 'sad']]),
        talk: lf >= 18 && lf < 118,
        gaze: [-14, 0.8, 6.6],
      }));
    }
    return {
      ...B, people,
      fx: { ...NOFX, rope: true },
    };
  }
  if (name === 's7b') {
    // Kamera ke tali panjang dengan simpul-simpul di dinding. Bima
    // mempersilakan masuk (present ke arah tali).
    // POSISI: Bima di [-13.0, 6.0] + Raka di [-15.0, 6.6] — keduanya di
    // LUAR frame CU tali (pusat x -13.5): kalau berdiri di depan tali,
    // wajah mereka jadi raksasa blur di depan kamera (cek stills 7 Des).
    // Hanya tangan Bima yang masuk frame, menunjuk ke simpul.
    return {
      ...B,
      people: [
        bima([-13.0, 0, 6.0], {
          ...seq(lf, [[0, 'present', 'sad']]),
          gaze: [-14, 1.15, 5.1],
        }),
        kid12([-15.0, 0, 6.6], {
          ...seq(lf, [[0, 'idle', 'surprised']]),
          gaze: [-14, 1.15, 5.1],
        }),
      ],
      fx: { ...NOFX, rope: true },
    };
  }
  if (name === 's8a') {
    // TWIST: CU tangan Bima menyentuh simpul-simpul di tali (point).
    // Bima bicara (lf 12-190, kata "Kakek..." di 38.40 dtk = lf 12).
    return {
      ...B,
      people: [
        bima([-13.0, 0, 6.0], {
          // act 'present' (bukan 'point'): 'point' menunjuk ke arah
          // kamera (rig 2D menghadap kamera), tangannya jatuh di luar
          // frame CU; 'present' mengulurkan kedua tangan ke depan dan
          // tangan kiri masuk frame di dekat simpul (cek stills 7 Des).
          // talk FLAG untuk mulut.
          ...seq(lf, [[0, 'present', 'sad']]),
          talk: lf >= 12 && lf < 190,
          gaze: [-14, 1.15, 5.1],
        }),
        kid12([-15.0, 0, 6.6], {
          ...seq(lf, [[0, 'idle', 'surprised']]),
          gaze: [-13.6, 1.0, 6.0],
        }),
      ],
      fx: { ...NOFX, rope: true },
    };
  }
  if (name === 's8b') {
    // FLASH (fajar, TOD golden): Pak Darmo berjalan pelan di trotoar dengan
    // tongkat (pace 0.6), berbisik menghitung langkah (talk), payung terlipat
    // di tangan kiri. PERTAMA KALI dia terlihat berjalan (naskah).
    const pos: [number, number] = pathAt([[0, -4.5, 7.2], [120, -2.0, 7.2]], lf);
    return {
      ...B,
      people: [darmo([pos[0], 0, pos[1]], {
        ...seq(lf, [[0, 'walk', 'neutral']]),
        pace: 0.6,
        talk: true,
        gaze: [-1.0, 0.8, 7.2],
      })],
      fx: { ...NOFX, umbrella: 'hand', umbrellaWho: 'pakdarmo', cane: 'hand' },
    };
  }
  if (name === 's8c') {
    // FLASH lanjutan: Darmo menggantung payung di pagar rumah Raka dengan
    // hati-hati (payung muncul di pagar lf >= 30). Tongkat bersandar di pagar.
    return {
      ...B,
      people: [darmo([7, 0, 5.8], {
        ...seq(lf, [[0, 'present', 'happy']]),
        gaze: [6.4, 1.0, 5.2],
      })],
      fx: { ...NOFX, umbrella: lf >= 30 ? 'fence' : 'hidden', umbrellaFade: 0, cane: 'lean' },
    };
  }
  if (name === 's8d') {
    // Raka terpaku, air mata mengalir, tangan menggenggam payung erat (CU).
    // Lokasi kembali ke gang (hard cut dari flash).
    return {
      ...B,
      people: [kid12(RAKA_ALLEY, {
        ...seq(lf, [[0, 'idle', 'sad'], [15, 'slump', 'sad']]),
        gaze: [-14, 0.3, 6.0],
      })],
      fx: { ...NOFX, umbrella: 'hand', umbrellaWho: 'kidraka12', rope: true },
    };
  }
  if (name === 's9a') {
    // RESOLUSI: 15 TAHUN KEMUDIAN — halte lebih bagus, hujan. Raka dewasa
    // memasang rak payung kuning (present). Judul lf < 75 (pola kerupuk s9).
    return {
      ...B,
      people: [adult([-3.8, 0, 7.3], {
        ...seq(lf, [[0, 'present', 'happy']]),
        gaze: [-3.2, 1.4, 7.5],
      })],
      fx: { ...NOFX, rain: true, rack: true, title: lf < 75 ? '15 TAHUN KEMUDIAN' : null },
    };
  }
  if (name === 's9b') {
    // Anak SD berlari masuk dari timur menyusuri TROTOAR (z 8.0, bukan
    // lajur parkir — far car di z 16-17.9 menutupi dari kamera seberang),
    // mengambil satu payung dari rak (lf 45+: payung rak #3 hilang,
    // payung terlipat muncul di tangannya), menoleh ke Raka dan tersenyum.
    const pos: [number, number] = pathAt([[0, 1.5, 8.0], [45, -3.0, 7.6]], lf);
    return {
      ...B,
      people: [
        adult([-3.8, 0, 7.3], {
          ...seq(lf, [[0, 'idle', 'happy']]),
          gaze: [-3.0, 0.8, 7.6],
        }),
        murid([pos[0], 0, pos[1]], {
          ...seq(lf, [[0, 'walk', 'happy'], [45, 'pull', 'happy'], [60, 'idle', 'happy']]),
          pace: 1.6,
          gaze: [-3.8, 1.1, 7.3],
        }),
      ],
      fx: { ...NOFX, rain: true, rack: true, rackTaken: lf >= 45, umbrella: lf >= 45 ? 'hand' : 'hidden', umbrellaWho: 'murid' },
    };
  }
  // s10 — Penutup: CU payung kuning tua di rak paling atas (pudar tapi rapi).
  // Tanpa orang di frame; CTA via caption. "kring" terakhir ~lf 15.
  return {
    ...B,
    people: [],
    fx: { ...NOFX, rain: true, rack: true },
  };
};
