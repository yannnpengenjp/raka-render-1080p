// "Ojol Malaikat" — staging (10 adegan / 12 beat, 60 detik).
// Naskah #4 Gen Z (verbatim: 15_ojol-script.md, dari naskah-genz-001-010.pdf).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// GERBANG (offset x 0, TERBUKA): gerbang sekolah + jalan + atap peneduh.
//   Tiang gerbang [-2.2 / 1.8, 6.5], motor tua Ayah [-1.0, 6.8].
// RUMAH (offset x -14, INTERIOR centre [-14, 7]): ruang tamu + pos ronda.
//   Lantai 7x5.5, dinding belakang z=5, meja makan [-13.5, 8.0],
//   tong sampah + jaket oranye [-15.6, 6.2], bangku pos ronda [-13.6, 7.8].
// AULA (offset x +14, TERBUKA + grade): aula sekolah, layar besar [14, 2.2, 5.34],
//   panggung [14, 7.6].
//
// BATASAN NASKAH (wajib): JANGAN tampakkan wajah sang ojol sebelum adegan 7 —
// s1/s2/s6 hanya punggung + helm (view 'back', kamera az 180 di s1/s6, pola
// penjaga pesan s3b); s7a ojol berbalik dari belakang; s7b wajah Ayah terlihat
// pertama kali (model 'darso' tanpa helm, pola Ayah pesan s8d). Raka TIDAK
// PERNAH menatap kamera. Kilas balik s8b: TOD golden (pastel lewat grade).
// Ayah s3/s4/s8b memakai 'darso' (tanpa jaket oranye — ia sedang "kantoran");
// ayahojol hanya untuk adegan ojol (jaket oranye + helm cap).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const MOTOR_POS: V3 = [-1.0, 0, 6.8];  // motor tua Ayah di gerbang
export const GATE_L: V3 = [-2.2, 0, 6.5];     // tiang gerbang kiri
export const GATE_R: V3 = [1.8, 0, 6.5];      // tiang gerbang kanan
export const SHELTER: V3 = [0.6, 0, 8.6];     // atap peneduh gerbang
export const TABLE_HOME: V3 = [-13.5, 0, 8.0];// meja makan rumah
export const TRASH_POS: V3 = [-15.6, 0, 6.2]; // tong sampah + jaket oranye
export const BENCH_RT: V3 = [-15.0, 0, 9.2]; // bangku pos ronda
export const SCREEN_AULA: V3 = [14, 2.2, 5.34]; // layar besar aula
export const STAGE_AULA: V3 = [14, 0, 7.6];  // panggung aula
export const WARUNG_TABLE: V3 = [-13.5, 0, 8.0]; // meja warung flashback s8b

const teenraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const ayahojol = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'ayahojol', p, ...o } as PersonP);
const darso = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'darso', p, ...o } as PersonP);
const dion = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'dion', p, ...o } as PersonP);
const pakrt = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'pakrt', p, ...o } as PersonP);
const siswa1 = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teman1', p, ...o } as PersonP);
const siswa2 = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teman2', p, ...o } as PersonP);
const siswi = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'murid', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    motor: boolean; motorLate: boolean; rain: boolean; helmetStar: boolean;
    trashJacket: boolean; plateUntouched: boolean; workBag: boolean;
    screenViral: boolean; screenHelmet: boolean; bench: boolean;
    warungGlass: boolean; phoneViral: boolean; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  motor: false, motorLate: false, rain: false, helmetStar: false,
  trashJacket: false, plateUntouched: false, workBag: false,
  screenViral: false, screenHelmet: false, bench: false,
  warungGlass: false, phoneViral: false, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 17, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: gerbang sekolah sore hujan deras. Ojol berjaket oranye + helm visor
    // gelap berhenti di depan gerbang (PUNGGUNG saja). Siswi basah naik ke
    // boncengan. Raka menempelkan dahi ke kaca, mata menyipit (di sini: berdiri
    // di tepi gerbang menatap). VO1 (0-6.97).
    return {
      ...B,
      people: [
        ayahojol([-1.0, 0, 6.8], {
          ry: 0, view: 'back', ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-1.0, 1.0, 5.0],
        }),
        siswi([-0.5, 0, 7.2], {
          ry: 180, ...seq(lf, [[0, 'walk', 'worried'], [90, 'idle', 'neutral']]), pace: 0.5, gaze: [-1.0, 1.2, 6.8],
        }),
        teenraka([0.9, 0, 8.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-1.0, 1.2, 6.8],
        }),
      ],
      fx: { ...NOFX, title: lf >= 60 ? 'OJOL GRATIS. SIAPA DIA?' : null, motor: true, rain: true, helmetStar: true },
    };
  }
  if (name === 's2') {
    // LATAR: ujung gang pagi. Ayah menghentikan motor; Raka buru-buru turun,
    // melepas helm, menyodorkan tanpa menoleh. Raka: "Besok turunin di sini
    // aja, Yah. Jangan di gerbang." (lf 0-72). Ayah mengangguk, tersenyum.
    // VO2 mengalir (lf 79-190). Raka menarik tali ransel, berjalan cepat.
    const rx: [number, number] = pathAt([[0, -0.3, 7.4], [75, 0.4, 8.2], [130, 1.2, 8.8], [192, 1.2, 8.8]], lf);
    return {
      ...B,
      people: [
        ayahojol([-1.0, 0, 6.8], {
          ry: 0, view: 'back', ...seq(lf, [[0, 'idle', 'happy']]), gaze: [rx[0], 1.0, rx[1]],
        }),
        teenraka([rx[0], 0, rx[1]], {
          ry: 180, ...seq(lf, [[0, 'walk', 'worried'], [75, 'walk', 'sad']]), pace: 0.7,
          talk: lf >= 0 && lf < 73, gaze: [-1.0, 1.2, 6.8],
        }),
      ],
      fx: { ...NOFX, motor: true, helmetStar: true },
    };
  }
  if (name === 's3') {
    // MISDIRECT 1: ruang tamu malam. Ayah pulang berkemeja (model darso, tanpa
    // jaket oranye). Ayah: "Mulai sekarang Ayah kerja di kantor, Ka." (lf 0-64).
    // Raka melonjak, memeluk Ayah. Jaket oranye terlipat di tong sampah.
    return {
      ...B,
      people: [
        darso([-13.2, 0, 7.0], {
          ry: 180, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf >= 0 && lf < 65, gaze: [-14.2, 1.2, 8.2],
        }),
        teenraka([-14.6, 0, 8.4], {
          ry: 0, ...seq(lf, [[0, 'bounce', 'happy'], [40, 'idle', 'happy']]), gaze: [-13.2, 1.2, 7.0],
        }),
      ],
      fx: { ...NOFX, title: lf >= 30 ? 'AYAH BERHENTI NGOJOL?' : null, trashJacket: true },
    };
  }
  if (name === 's4') {
    // PETUNJUK: montase malam hujan. Ayah pulang kemeja kering, celana/sepatu
    // basah (visual: Ayah duduk letih di meja). Piring nasi tak tersentuh.
    // Tas kerja terbuka: jaket abu-abu + botol bensin kecil. Raka sibuk ponsel,
    // tidak memperhatikan. VO3 mengalir.
    return {
      ...B,
      people: [
        darso([-12.4, 0, 8.0], {
          ry: 180, ...seq(lf, [[0, 'slump', 'tired']]), gaze: [-13.5, 0.8, 8.0],
        }),
        teenraka([-15.2, 0, 8.6], {
          ry: 0, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-15.2, 1.0, 9.5],
        }),
      ],
      fx: { ...NOFX, plateUntouched: true, workBag: true, rain: true },
    };
  }
  if (name === 's5') {
    // MISDIRECT 2: aula siang. Dion memutar video viral di layar besar.
    // Dion: "Gue yakin dia sultan yang nyamar buat konten..." (lf 0-171).
    // Raka ikut bertepuk tangan, kagum. VO4 mengalir (lf 177-312).
    return {
      ...B,
      people: [
        dion([13.2, 0, 7.6], {
          ry: 180, ...seq(lf, [[0, 'present', 'smug'], [60, 'talk', 'smug']]), talk: lf >= 0 && lf < 172, gaze: [14.6, 1.2, 8.4],
        }),
        teenraka([14.6, 0, 8.4], {
          ry: 180, ...seq(lf, [[0, 'cheer', 'happy'], [180, 'idle', 'happy']]), gaze: [13.2, 1.2, 7.6],
        }),
        siswa1([12.4, 0, 8.6], { ry: 180, ...seq(lf, [[0, 'cheer', 'happy']]), gaze: [14, 1.5, 5.34] }),
        siswa2([15.8, 0, 8.6], { ry: 180, ...seq(lf, [[0, 'cheer', 'happy']]), gaze: [14, 1.5, 5.34] }),
      ],
      fx: { ...NOFX, title: lf >= 200 ? 'SULTAN NYAMAR?' : null, screenViral: true },
    };
  }
  if (name === 's6') {
    // KONFLIK: gerbang sore hujan. Raka menunggu di bawah atap, ponsel siap
    // merekam. Hari ketiga, motor muncul — Raka berlari menghadang (pelan,
    // motor sudah berhenti). VO5 mengalir (lf 0-126).
    const rx: [number, number] = pathAt([[0, 0.6, 8.4], [90, 0.2, 7.9], [131, -0.3, 7.4], [131, -0.3, 7.4]], lf);
    return {
      ...B,
      people: [
        teenraka([rx[0], 0, rx[1]], {
          ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [90, 'walk', 'angry']]), pace: 1.2, gaze: [-1.0, 1.2, 6.8],
        }),
        ayahojol([-1.0, 0, 6.8], {
          ry: 0, view: 'back', ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [rx[0], 1.0, rx[1]],
        }),
      ],
      fx: { ...NOFX, motor: lf >= 90, motorLate: lf >= 90, rain: true, helmetStar: true },
    };
  }
  if (name === 's7a') {
    // TWIST 1a: ojol membunyikan klakson "tin-tin". Raka membeku. Kamera ke
    // sisi helm: stiker bintang kuning pudar. Ayah (masih berhelm, dari
    // belakang/samping): "Hujannya deres, Ka. Ayo naik." (lf 0-58).
    return {
      ...B,
      people: [
        ayahojol([-1.0, 0, 6.8], {
          ry: 180, view: 'back', ...seq(lf, [[0, 'idle', 'neutral']]), talk: lf >= 0 && lf < 59, gaze: [-0.3, 1.2, 7.4],
        }),
        teenraka([-0.3, 0, 7.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-1.0, 1.2, 6.8],
        }),
      ],
      fx: { ...NOFX, motor: true, helmetStar: true, rain: true },
    };
  }
  if (name === 's7b') {
    // TWIST 1b: visor terangkat — wajah Ayah (model darso, tanpa helm), basah,
    // tersenyum canggung. Motor tetap di sampingnya. VO6 mengalir.
    // Raka: mulut terbuka, ponsel turun perlahan.
    return {
      ...B,
      people: [
        darso([-1.0, 0, 6.8], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-0.3, 1.2, 7.4],
        }),
        teenraka([-0.3, 0, 7.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-1.0, 1.2, 6.8],
        }),
      ],
      fx: { ...NOFX, title: lf >= 25 ? 'AYAHKU SENDIRI.' : null, motor: true, helmetStar: true, rain: true },
    };
  }
  if (name === 's8a') {
    // TWIST 2a: pos ronda malam, hujan reda. Pak RT duduk di samping Raka,
    // mengusap peci. Pak RT: "Kemeja itu punya saya, Nak..." (lf 0-140).
    return {
      ...B,
      people: [
        pakrt([-14.6, 0, 9.2], {
          ry: 0, sit: true, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 0 && lf < 141, gaze: [-15.6, 1.2, 9.2],
        }),
        teenraka([-15.6, 0, 9.2], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-14.6, 1.2, 9.2],
        }),
      ],
      fx: { ...NOFX, bench: true },
    };
  }
  if (name === 's8b') {
    // TWIST 2b: FLASHBACK pastel (TOD golden). Ayah makan siang hanya air
    // putih, menukar uang makannya dengan bensin di warung. Pak RT (VO):
    // "Dia bilang, kalau satu sekolah sayang sama ojol, anaknya nggak perlu
    // malu lagi." Raka melihat ponsel: komentar teratas "Pahlawan!"
    return {
      ...B,
      people: [
        darso([-12.4, 0, 8.0], {
          ry: 180, sit: true, ...seq(lf, [[0, 'slump', 'tired'], [60, 'idle', 'sad']]), gaze: [-13.5, 0.8, 8.0],
        }),
      ],
      fx: { ...NOFX, warungGlass: true, phoneViral: true },
    };
  }
  if (name === 's9') {
    // RESOLUSI: aula, presentasi "Sosok Inspiratif". Raka di panggung, layar
    // di belakangnya foto helm berstiker bintang. Raka: "Ojol Malaikat itu
    // ayah saya. Dan saya pernah malu sama dia." (lf 0-108). Aula hening, lalu
    // Dion berdiri bertepuk tangan, disusul semua siswa. VO7 mengalir.
    return {
      ...B,
      people: [
        teenraka([14.0, 0, 7.6], {
          ry: 180, ...seq(lf, [[0, 'talk', 'sad'], [110, 'idle', 'happy']]), talk: lf >= 0 && lf < 109, gaze: [14, 1.5, 5.34],
        }),
        dion([12.4, 0, 8.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [110, 'cheer', 'happy']]), gaze: [14.0, 1.2, 7.6],
        }),
        siswa1([15.6, 0, 8.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [130, 'cheer', 'happy']]), gaze: [14.0, 1.2, 7.6],
        }),
        siswa2([16.4, 0, 8.8], {
          ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [150, 'cheer', 'happy']]), gaze: [14.0, 1.2, 7.6],
        }),
      ],
      fx: { ...NOFX, screenHelmet: true },
    };
  }
  // s10 — penutup + CTA: gerbang sore cerah. Ayah berjaket oranye berhenti
  // tepat di depan gerbang. Raka berlari, memeluknya dari belakang di depan
  // semua orang. Raka: "Jemput di sini aja, Yah. Di gerbang." (lf 0-64).
  // CTA teks layar.
  const rx10: [number, number] = pathAt([[0, 1.2, 8.8], [45, 0.0, 7.6], [80, -0.4, 7.2], [120, -0.4, 7.2]], lf);
  return {
    ...B,
    people: [
      ayahojol([-1.0, 0, 6.8], {
        ry: 0, view: 'back', ...seq(lf, [[0, 'idle', 'happy']]), gaze: [rx10[0], 1.0, rx10[1]],
      }),
      teenraka([rx10[0], 0, rx10[1]], {
        ry: 180, ...seq(lf, [[0, 'walk', 'happy'], [80, 'idle', 'happy']]), pace: 1.0,
        talk: lf >= 0 && lf < 65, gaze: [-1.0, 1.2, 6.8],
      }),
    ],
    fx: { ...NOFX, motor: true, helmetStar: true, cta: true },
  };
};
