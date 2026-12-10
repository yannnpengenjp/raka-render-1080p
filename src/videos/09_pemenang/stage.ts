// "Pemenang yang Kalah" — staging (10 adegan / 14 beat, 60 detik).
// Naskah #3 dari 10 (PDF 10 naskah, 8 Des 11:39 WIB; verbatim: pemenang-yang-kalah-script.md).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// RUMAH (offset x -14, pola rumah kursi): lantai 7x5.5, dinding belakang z=5,
// dinding kiri x -17.5, bangku kayu [-15.5, 8.7], foto sobek di dinding [-13, 1.7].
// STADION (offset x 0): TERBUKA tanpa dinding; lintasan merah bata z 7..10,
// garis finis x 2.8, tribun (3 anak tangga) z 5.5..6.8, garis start x -2.5.
// RUANG JURI (offset x +14): lantai 7x5.5, dinding belakang z=5, meja juri [14, 8.0],
// rak piala berdebu di dinding, laci.
// BANGKU LUAR (offset x -28): TERBUKA senja; bangku kayu [-28, 9.2].
//
// BATASAN NASKAH (wajib): jangan perlihatkan wajah Hendra muda sebelum adegan 8 —
// di s8b ia MEMBELAKANGI kamera (ry 0, punggung ke kamera). Di adegan 2 hanya
// sepatu merah yang tersisa di foto sobek. Jatuhnya Arya dan Ayah muda tanpa
// darah: cukup debu, ekspresi meringis, plester. Raka TIDAK PERNAH menatap kamera.
// Nomor 07 di dada Raka: kain pudar benang merah — dilepas di s6, jadi TIDAK ADA
// lagi di s7+. Sepatu merah Arya = model yang sama dengan sepatu di foto (warisan ayahnya).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const FINISH_LINE: V3 = [2.8, 0.02, 8.5]; // garis finis lintasan
export const PHOTO_TORN: V3 = [-13.0, 1.7, 5.33]; // foto sobek di dinding rumah (dinding muka z 5.31 — foto HARUS di depannya, dulu 5.06 tersembunyi di balik dinding)
export const PHOTO_HALF: V3 = [14.35, 0.78, 8.0]; // potongan foto dari laci Hendra
export const STOPWATCH_SIDE: V3 = [3.2, 1.0, 7.6]; // stopwatch Hendra di pinggir lintasan (s4)
export const MEDAL_BENCH: V3 = [-27.65, 0.95, 9.06]; // medali emas 1996 disandarkan di sandaran bangku (s10, pola jam: prop diangkat ke y ~1.0 agar terbaca di MCU)
export const NUMBER07_BENCH: V3 = [-28.35, 0.95, 9.06]; // nomor 07 pudar disandarkan di sandaran bangku (s10)
export const ENVELOPE_JURY: V3 = [14.5, 0.78, 8.15]; // amplop BEASISWA di meja juri (sisi kanan meja, tidak tertutup Raka)
export const BENCH_HOME: V3 = [-15.5, 0, 8.7];    // bangku kayu rumah
export const BENCH_OUT: V3 = [-28.0, 0, 9.2];     // bangku kayu luar stadion
export const DESK_JURY: V3 = [14, 0, 8.0];        // meja juri
export const TRIBUNE: V3 = [0, 0, 6.2];           // tribun (anak tangga)

const raka13 = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'kidraka12', p, ...o } as PersonP);
const tris = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'paktris', p, ...o } as PersonP);
const hendra = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'pakhendra', p, ...o } as PersonP);
const arya = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'arya', p, ...o } as PersonP);
const murid = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'murid', p, ...o } as PersonP);
const teman1 = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teman1', p, ...o } as PersonP);
const teman2 = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teman2', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    number07: boolean; number01: boolean; stopwatch: boolean; stopwatchOpen: boolean;
    photoTorn: boolean; photoHalf: boolean; photoMerge: boolean; medal: boolean;
    envelope: boolean; trophy: boolean; finishLine: boolean; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  number07: false, number01: false, stopwatch: false, stopwatchOpen: false,
  photoTorn: false, photoHalf: false, photoMerge: false, medal: false,
  envelope: false, trophy: false, finishLine: false, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: slow motion dari depan — Raka berlari kencang ke arah finis, lalu
    // mengerem mendadak (lf 55), debu terangkat, menoleh ke belakang, berhenti total.
    // VO1 (0-3.36) mengalir ke s2a.
    const pos: [number, number] = pathAt([[0, 0.5, 8.5], [55, 1.6, 8.5], [100, 1.6, 8.5]], lf);
    return {
      ...B,
      people: [raka13([pos[0], 0, pos[1]], {
        ry: 90, ...seq(lf, [[0, 'walk', 'worried'], [55, 'idle', 'surprised']]),
        pace: 1.4, gaze: [-0.5, 1.0, 8.5],
      })],
      fx: { ...NOFX, number07: true, finishLine: true },
    };
  }
  if (name === 's2a') {
    // PAGI ITU: rumah papan. Ayah duduk di bangku kayu, menjahit kain "07" ke kaos
    // kuning Raka dengan benang merah. Kaki kanan diluruskan kaku (duduk).
    // Dialog Ayah lf 0-101 (3.51-6.89), Raka "Iya, Yah" lf 159-198 (7.04-7.99).
    // Foto sobek sekilas di dinding (kanan foto hanya sepatu merah).
    return {
      ...B,
      people: [
        tris([-15.5, 0, 8.7], { ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'neutral']]), talk: lf >= 0 && lf < 102, gaze: [-14.3, 1.0, 8.8] }),
        raka13([-14.3, 0, 8.8], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [60, 'present', 'neutral']]), talk: lf >= 159 && lf < 199, gaze: [-15.5, 1.0, 8.7] }),
      ],
      fx: { ...NOFX, number07: lf >= 60, photoTorn: true },
    };
  }
  if (name === 's2b') {
    // CU foto sobek di dinding — shot prop murni (pola jam s6b). VO2 mengalir.
    // Kiri: ayah muda berlari nomor 07. Kanan sobek: hanya sebelah sepatu merah
    // bergaris putih milik pelari lain.
    return {
      ...B,
      people: [],
      fx: { ...NOFX, photoTorn: true },
    };
  }
  if (name === 's3') {
    // SALAH SANGKA: area pemeriksaan peserta. Hendra berjalan memeriksa nomor dada,
    // berhenti di samping Raka, menatap nomor 07 lama, meremas stopwatch.
    // Arya mengejek (dialog lf 0-66), teman-teman tertawa. VO3 mengalir ke s4.
    // Tata letak: Arya + teman di kiri (x negatif), Hendra mendekat dari kanan —
    // tidak ada yang berdiri tepat di depan wajah orang lain (gates OCCL).
    const hx: [number, number] = pathAt([[0, 1.9, 7.6], [90, 0.9, 7.6], [188, 0.9, 7.6]], lf);
    return {
      ...B,
      people: [
        hendra([hx[0], 0, hx[1]], { ...seq(lf, [[0, 'walk', 'neutral'], [90, 'idle', 'angry']]), pace: 0.5, gaze: [0, 1.0, 8.5] }),
        raka13([0, 0, 8.5], { ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [hx[0], 1.0, 7.6] }),
        arya([-1.2, 0, 8.5], { ry: 180, ...seq(lf, [[0, 'talk', 'smug']]), talk: lf >= 0 && lf < 67, gaze: [0, 1.0, 8.5] }),
        teman1([-1.55, 0, 8.7], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-1.2, 1.0, 8.5] }),
        teman2([-0.5, 0, 8.8], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-1.2, 1.0, 8.5] }),
      ],
      fx: { ...NOFX, title: lf >= 60 ? 'KENAPA JURI ITU MARAH?' : null, number07: true, number01: true, stopwatch: true },
    };
  }
  if (name === 's4') {
    // PERLOMBAAN: Raka + Arya memimpin bahu sejajar DI JALUR BERBEDA (Raka z 8.5,
    // Arya z 9.2 — dari kamera samping az 80, pemisahan z adalah yang menentukan
    // jarak layar; dx dan dz saling meniadakan, jadi dz harus besar).
    // 20 m sebelum finis Arya tersandung dan jatuh (lf 95, tanpa darah — hanya debu).
    // Raka melambat, berhenti, berbalik, mengangkat Arya, berjalan pelan bersamanya
    // ke finis. Pelari lain melesat melewati mereka DI JALUR JAUH (z 7.9/7.4,
    // di belakang Raka dari kamera samping — tidak menutupi subjek, gates FGBLOCK).
    const rx: [number, number] = pathAt([[0, -2.4, 8.5], [90, 0.4, 8.5], [110, 0.9, 8.5], [180, 2.6, 8.5]], lf);
    const ax: [number, number] = pathAt([[0, -1.6, 9.2], [95, 0.9, 9.2], [115, 0.9, 9.2], [180, 2.3, 9.2]], lf);
    const px: [number, number] = pathAt([[0, -2.5, 7.9], [180, 3.5, 7.9]], lf);
    const qx: [number, number] = pathAt([[0, -2.5, 7.4], [180, 3.5, 7.4]], lf);
    return {
      ...B,
      people: [
        raka13([rx[0], 0, rx[1]], {
          ry: 90, ...seq(lf, [[0, 'walk', 'neutral'], [90, 'idle', 'worried'], [110, 'walk', 'neutral']]),
          pace: lf < 90 ? 1.6 : 0.5, gaze: [ax[0], 1.0, 8.9],
        }),
        arya([ax[0], 0, ax[1]], {
          ry: 90, ...seq(lf, [[0, 'walk', 'smug'], [95, 'slump', 'worried'], [115, 'walk', 'tired']]),
          pace: lf < 95 ? 1.6 : 0.5, gaze: [rx[0], 1.0, 8.5],
        }),
        murid([px[0], 0, px[1]], { ry: 90, ...seq(lf, [[0, 'walk', 'neutral']]), pace: 1.8, gaze: [3.5, 1.0, 7.9] }),
        murid([qx[0], 0, qx[1]], { ry: 90, ...seq(lf, [[0, 'walk', 'neutral']]), pace: 1.8, gaze: [3.5, 1.0, 7.4] }),
      ],
      fx: { ...NOFX, number07: true, number01: true, finishLine: true },
    };
  }
  if (name === 's5') {
    // DITERTAWAKAN: tribun WS dari bawah. Penonton berdiri di tepi lintasan, di
    // depan anak tangga tribun (semua y=0 — gates FLOOR melarang orang melayang
    // di atas anak tangga), tertawa + menunjuk. Raka mencari Ayah; Ayah berdiri
    // dan pergi terpincang-pincang, punggung membelakangi Raka. VO5 mengalir ke s6.
    const tx: [number, number] = pathAt([[0, 2.2, 7.4], [76, 3.6, 7.4]], lf);
    return {
      ...B,
      people: [
        raka13([0, 0, 8.5], { ry: 180, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [tx[0], 1.2, 7.4] }),
        tris([tx[0], 0, tx[1]], { ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [20, 'tiredWalk', 'sad']]), pace: 0.5, gaze: [3.6, 1.0, 7.4] }),
        murid([-0.4, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'point', 'happy']]), gaze: [0, 1.0, 8.5] }),
        teman1([0.2, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'point', 'happy']]), gaze: [0, 1.0, 8.5] }),
        teman2([1.0, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [0, 1.0, 8.5] }),
        murid([1.8, 0, 7.2], { ry: 180, ...seq(lf, [[0, 'point', 'happy']]), gaze: [0, 1.0, 8.5] }),
      ],
      fx: { ...NOFX, number07: true },
    };
  }
  if (name === 's6') {
    // KONFLIK: pinggir lapangan, bayangan sore memanjang. Hendra mendekat, wajah
    // tertutup bayangan topi. "Kamu. Nomor tujuh. Ikut saya." (dialog lf 0-56).
    // Raka melepas nomor 07 perlahan (lf 100+, nomor hilang dari dada lf 120).
    // VO6 mengalir ke s7.
    const hx: [number, number] = pathAt([[0, 3.5, 8.0], [80, 1.2, 8.3], [139, 1.2, 8.3]], lf);
    return {
      ...B,
      people: [
        hendra([hx[0], 0, hx[1]], { ...seq(lf, [[0, 'walk', 'angry'], [80, 'idle', 'angry']]), pace: 0.6, talk: lf >= 0 && lf < 57, gaze: [0, 1.0, 8.5] }),
        raka13([0, 0, 8.5], { ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [100, 'present', 'worried']]), gaze: [hx[0], 1.0, 8.3] }),
      ],
      fx: { ...NOFX, title: lf >= 60 ? 'DIDISKUALIFIKASI?' : null, number07: lf < 120, stopwatch: true },
    };
  }
  if (name === 's7') {
    // TWIST PERTAMA: ruang juri kecil, rak piala berdebu. Hendra meletakkan amplop
    // "BEASISWA OLAHRAGA" di meja. Arya masuk dengan plester di lutut.
    // "Ayah... ini anaknya." (dialog Arya lf 0-44). Hendra: beasiswa (lf 48-213).
    // Raka kaget. Nomor 07 SUDAH dilepas di s6 — tidak ada di dada Raka.
    const ax: [number, number] = pathAt([[0, 16.0, 8.6], [40, 15.2, 8.6], [243, 15.2, 8.6]], lf);
    return {
      ...B,
      people: [
        hendra([14, 0, 7.3], { ry: 180, ...seq(lf, [[0, 'present', 'neutral'], [60, 'talk', 'neutral']]), talk: lf >= 48 && lf < 214, gaze: [14, 1.0, 8.9] }),
        arya([ax[0], 0, ax[1]], { ry: 180, ...seq(lf, [[0, 'walk', 'neutral'], [40, 'idle', 'neutral']]), pace: 0.5, talk: lf >= 0 && lf < 45, gaze: [14, 1.0, 7.3] }),
        raka13([14, 0, 8.9], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [14, 1.0, 7.3] }),
      ],
      fx: { ...NOFX, title: lf >= 60 ? 'BEASISWA?!' : null, number01: true, envelope: true, trophy: true },
    };
  }
  if (name === 's8a') {
    // TWIST KEDUA (1): Hendra membuka genggaman — stopwatch perak berukir "1996".
    // Ia menarik foto sobek dari laci. Raka berbisik "Itu... ayah saya." (lf 0-50).
    // Hendra mulai bercerita (lf 54+).
    return {
      ...B,
      people: [
        hendra([14, 0, 7.3], { ry: 180, ...seq(lf, [[0, 'present', 'sad'], [54, 'talk', 'sad']]), talk: lf >= 54, gaze: [14, 1.0, 8.9] }),
        raka13([14, 0, 8.9], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [50, 'idle', 'sad']]), talk: lf >= 0 && lf < 51, gaze: [14, 1.0, 7.3] }),
      ],
      fx: { ...NOFX, stopwatchOpen: true, photoHalf: true, trophy: true },
    };
  }
  if (name === 's8b') {
    // TWIST KEDUA (2): FLASHBACK sepia 1996, stadion. Hendra muda MEMBELAKANGI
    // kamera (kamera az -90 = di belakang pelari, mereka lari MENJAUH — wajah
    // Hendra tidak terlihat, sesuai naskah), berlari paling depan DI JALUR z 9.3,
    // sementara pelari 07 yang tersungkur di z 8.5 — pisah jalur agar Hendra tidak
    // tertutup pelari jatuh dari kamera belakang (gates OCCL).
    // Pelari 07 'tired' = membungkuk kelelahan, pose jatuh terdekat yang dimiliki rig.
    const hx: [number, number] = pathAt([[0, 0.5, 9.3], [149, 2.5, 9.3]], lf);
    return {
      ...B,
      people: [
        hendra([hx[0], 0, hx[1]], { ry: 0, ...seq(lf, [[0, 'walk', 'neutral']]), pace: 1.4, gaze: [2.5, 1.0, 9.3] }),
        raka13([-0.3, 0, 8.5], { ry: 90, ...seq(lf, [[0, 'tired', 'tired']]), gaze: [hx[0], 1.0, 9.3] }),
      ],
      fx: { ...NOFX, number07: true, finishLine: true },
    };
  }
  if (name === 's8c') {
    // VO7: CU Raka — mulut terbuka, air mata menetes. "Pagi itu dia tidak marah
    // pada nomor saya. Dia mengenalinya."
    return {
      ...B,
      people: [raka13([14, 0, 8.9], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [40, 'idle', 'sad']]), gaze: [14, 1.0, 7.3] })],
      fx: { ...NOFX, trophy: true },
    };
  }
  if (name === 's9a') {
    // RESOLUSI (1): bangku kayu di luar stadion, senja oranye. Ayah duduk sendirian.
    // Hendra datang, membungkuk menyodorkan medali emas tua 1996 (rig tidak punya
    // pose berlutut — 'present' membungkuk, dicatat di SPEC).
    return {
      ...B,
      people: [
        tris([-28.4, 0, 9.3], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-27.6, 1.0, 9.3] }),
        hendra([-27.6, 0, 9.3], { ry: 180, ...seq(lf, [[0, 'present', 'sad']]), gaze: [-28.4, 1.0, 9.3] }),
        raka13([-27.0, 0, 8.5], { ry: 180, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-28.4, 1.0, 9.3] }),
      ],
      fx: { ...NOFX, medal: true },
    };
  }
  if (name === 's9b') {
    // RESOLUSI (2): Ayah menggeleng, mendorong medali kembali, menepuk bahu Hendra.
    // "Anak saya sudah menjawabnya untuk kita berdua." (dialog lf 0-69). Ayah
    // menoleh ke Raka, mengacungkan jempol. VO8 mengalir ke s10.
    return {
      ...B,
      people: [
        tris([-28.4, 0, 9.3], { ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'neutral'], [70, 'proud', 'happy']]), talk: lf >= 0 && lf < 70, gaze: [-26.8, 1.0, 9.3] }),
        hendra([-27.6, 0, 9.3], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [70, 'idle', 'neutral']]), gaze: [-28.4, 1.0, 9.3] }),
        raka13([-26.8, 0, 9.3], { ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [70, 'idle', 'happy']]), gaze: [-28.4, 1.0, 9.3] }),
      ],
      fx: { ...NOFX, medal: true },
    };
  }
  // s10 — penutup + CTA: CU nomor dada 07 yang pudar tergeletak di samping medali
  // emas 1996 di atas bangku. Cahaya senja jatuh lebih terang ke nomor 07.
  // Shot prop murni (pola jam s10). VO9 berakhir 58.49; 1.51 dtk hening untuk
  // SFX "klik" terakhir. CTA teks layar (TitleCard).
  return {
    ...B,
    people: [],
    fx: { ...NOFX, number07: true, medal: true, cta: true },
  };
};
