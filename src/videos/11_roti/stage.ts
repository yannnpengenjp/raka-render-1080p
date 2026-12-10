// "Pencuri Roti" — staging (10 adegan / 13 beat, 60 detik).
// Naskah #5 dari 10 (verbatim: pencuri-roti-script.md).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// TOKO (offset x 0, INTERIOR centre [0, 7]): dapur belakang + toko depan. Lantai
// 7x5.5, dinding belakang z=5, pintu belakang [-1.5, 5.36] (selalu dibiarkan
// terbuka sejengkal — celah cahaya kuning di lantai), oven [1.8, 5.35],
// meja nampan [0.6, 8.0], counter depan [-1.6, 7.4], papan nama di atas pintu
// [-1.5, 2.5, 5.34] ("ROTI RAKA" + huruf lama samar "...RUN"; s9 jadi
// "ROTI HARUN & RAKA").
// JALAN (offset x -14, TERBUKA): jalan kampung malam berkabut, lampu jalan
// [-15.6, 7.0], tiang listrik [-12.6, 6.2].
// JEMBATAN (offset x +14, TERBUKA): kolong jembatan, api kaleng [14.8, 7.0],
// tiang beton [12.6 / 15.6, 6.2], kardus [13.4, 9.0], peti kayu + buku [15.4, 7.4].
//
// BATASAN NASKAH (wajib): JANGAN tampakkan wajah Pak Harun sebelum adegan 6 —
// s4/s5 hanya punggung (kamera az 180, pola penjaga pesan s3b); s6a wajah
// terlihat pertama kali (kamera az 90, pola Ayah pesan s8d). Raka TIDAK PERNAH
// menatap kamera. Kilas balik s6b/s8b memakai TOD golden (sepia lewat grade).
// Tole menyerahkan roti ke siluet (s4) — siluet = Harun dari belakang.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const DOOR_BACK: V3 = [-1.5, 1.1, 5.36]; // pintu belakang toko (z > 5.31 = di depan muka dinding)
export const SIGN_ROTI: V3 = [-1.5, 2.5, 5.34]; // papan nama di atas pintu belakang
export const OVEN_POS: V3 = [1.8, 0, 5.35];     // oven dapur
export const TRAY_TABLE: V3 = [0.6, 0, 8.0];    // meja nampan roti
export const COUNTER_SHOP: V3 = [-1.6, 0, 7.4]; // counter toko depan
export const LAMP_STREET: V3 = [-15.6, 0, 7.0]; // lampu jalan kampung
export const POLE_STREET: V3 = [-12.6, 0, 6.2]; // tiang listrik
export const FIRE_CAN: V3 = [15.3, 0, 6.6];     // api kaleng kolong jembatan
export const PILLAR_L: V3 = [12.6, 0, 6.2];     // tiang beton kiri
export const PILLAR_R: V3 = [15.6, 0, 6.2];     // tiang beton kanan
export const CARDBOARD: V3 = [13.4, 0, 9.0];    // kardus anak jalanan
export const CRATE_BOOK: V3 = [15.4, 0, 7.4];   // peti kayu + buku catatan
export const BOOK_CU: V3 = [14, 1.2, 8.0];      // buku catatan CU s8a
export const PLATE_DOOR: V3 = [-1.0, 0.35, 6.6]; // piring roti + kertas "Ambil saja." s10

const raka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'rakabaker', p, ...o } as PersonP);
const kidraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'kidraka', p, ...o } as PersonP);
const teenraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const tole = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'tole', p, ...o } as PersonP);
const harun = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'harun', p, ...o } as PersonP);
const sinta = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'sinta', p, ...o } as PersonP);
// Tiga anak jalanan (tanpa dialog): model anak generik kit, warna berbeda.
const kidA = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'murid', p, ...o } as PersonP);
const kidB = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'wulan', p, ...o } as PersonP);
const kidC = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'bagas', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    doorAjar: boolean; breadTray: boolean; breadHand: boolean; signOld: boolean;
    signNew: boolean; flourSleeve: boolean; fire: boolean; bookOpen: boolean;
    bookHand: boolean; basket: boolean; plateNote: boolean; apronName: boolean;
    monthTitle: boolean; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  doorAjar: false, breadTray: false, breadHand: false, signOld: false,
  signNew: false, flourSleeve: false, fire: false, bookOpen: false,
  bookHand: false, basket: false, plateNote: false, apronName: false,
  monthTitle: false, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 21, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: dapur belakang malam, hanya lampu oven oranye. CU tangan Raka
    // memegang gembok pintu belakang, berhenti, lalu menurunkan gembok tanpa
    // menguncinya. Pintu terbuka sejengkal, celah cahaya kuning di lantai.
    // VO1 (0-4.79). Raka tenang, sedikit sedih.
    return {
      ...B,
      people: [raka([-1.0, 0, 6.4], {
        ry: 0, view: 'back', ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-1.5, 1.0, 5.36],
      })],
      fx: { ...NOFX, title: lf >= 40 ? 'DICURI TIAP MALAM. PINTU SENGAJA DIBUKA.' : null, doorAjar: true, breadTray: true },
    };
  }
  if (name === 's2') {
    // KETAHUAN: Tole menyelinap masuk berjinjit, mengambil satu roti sobek
    // cokelat dari nampan. Tangan Raka menangkap pergelangannya. "Ting!"
    // Raka: "Kamu lagi." (lf 0-36) Tole: "Ampun, Om..." (lf 41-72).
    // Raka menatap tangan gemetar itu, lalu melepaskannya; Tole lari keluar.
    // VO2 mengalir (lf 76-149).
    const tx: [number, number] = pathAt([[0, -1.5, 5.8], [55, -0.9, 7.0], [95, -0.3, 7.4], [125, -0.3, 7.4], [140, -0.3, 6.4], [154, -1.5, 5.8]], lf);
    return {
      ...B,
      people: [
        raka([1.6, 0, 8.2], {
          ry: 180, ...seq(lf, [[0, 'present', 'neutral'], [36, 'idle', 'sad'], [76, 'idle', 'sad']]),
          talk: lf >= 0 && lf < 37, gaze: [tx[0], 1.0, tx[1]],
        }),
        tole([tx[0], 0, tx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'worried'], [95, 'idle', 'worried'], [125, 'walk', 'worried']]),
          pace: 0.5, talk: lf >= 41 && lf < 73, gaze: [1.6, 1.2, 8.2],
        }),
      ],
      fx: { ...NOFX, doorAjar: true, breadTray: true, breadHand: lf >= 55 && lf < 125 },
    };
  }
  if (name === 's3a') {
    // TOKO DEPAN, PAGI: Sinta berkacak pinggang di depan kasir.
    // Sinta: "Mas, lapor polisi aja!" (lf 0-48). Raka: "Belum." (lf 52-66).
    return {
      ...B,
      people: [
        sinta([-0.5, 0, 7.8], {
          ry: 0, ...seq(lf, [[0, 'present', 'angry'], [20, 'talk', 'angry']]), talk: lf >= 0 && lf < 49, gaze: [1.6, 1.2, 8.4],
        }),
        raka([1.6, 0, 8.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'neutral']]), talk: lf >= 52 && lf < 67, gaze: [-0.5, 1.2, 7.8],
        }),
      ],
      fx: { ...NOFX, breadTray: true },
    };
  }
  if (name === 's3b') {
    // MONTASE (pola sama, 3 potongan tersirat dalam 1 beat): pintu terbuka
    // sejengkal, nampan roti, "ting", roti hilang satu. Di potongan ketiga
    // Raka justru menggeser nampan lebih dekat ke pintu. VO3 mengalir.
    // Papan nama "ROTI RAKA" + huruf lama samar "...RUN" di dinding belakang.
    return {
      ...B,
      people: [raka([0.5, 0, 7.4], {
        ry: 180, view: 'back', ...seq(lf, [[0, 'push', 'neutral'], [60, 'idle', 'sad']]), gaze: [-1.5, 1.2, 5.36],
      })],
      fx: { ...NOFX, title: lf >= 40 ? 'TIGA MINGGU. SELALU SATU.' : null, doorAjar: true, breadTray: true, signOld: true },
    };
  }
  if (name === 's4') {
    // MISDIRECT: jalan kampung malam berkabut, lampu jalan berkedip. Raka
    // membuntuti Tole dari balik tiang listrik. Di tikungan, siluet tinggi
    // berjas panjang dan bertopi menunggu dalam gelap (punggung saja, az 180).
    // Tole menyerahkan roti ke tangan siluet. Siluet menepuk kepala Tole,
    // lalu pergi bersiul tiga ketukan. VO4 mengalir. Raka: rahang mengeras.
    const tx: [number, number] = pathAt([[0, -12.5, 10.0], [110, -12.5, 6.6], [154, -12.5, 6.6]], lf);
    return {
      ...B,
      people: [
        raka([-15.0, 0, 6.4], {
          ry: 0, view: 'back', ...seq(lf, [[0, 'idle', 'angry']]), gaze: [tx[0], 1.0, tx[1]],
        }),
        tole([tx[0], 0, tx[1]], {
          ry: 180, ...seq(lf, [[0, 'walk', 'worried'], [110, 'present', 'neutral']]), pace: 0.5, gaze: [-13.6, 1.2, 5.9],
        }),
        harun([-13.6, 0, 5.9], {
          ry: 0, view: 'back', ...seq(lf, [[0, 'idle', 'neutral'], [110, 'present', 'neutral']]), gaze: [tx[0], 1.0, tx[1]],
        }),
      ],
      fx: { ...NOFX, title: lf >= 60 ? 'SIAPA YANG MENYURUHNYA?' : null, breadHand: lf >= 100 && lf < 130, flourSleeve: true },
    };
  }
  if (name === 's5') {
    // KONFRONTASI: kolong jembatan, api kecil dari kaleng. Raka melangkah
    // cepat masuk, napas jadi uap. "Bapak yang menyuruh anak kecil mencuri?!"
    // (lf 0-69). Siluet berjas berhenti, punggung membeku. VO5 mengalir.
    // Musik berhenti total (audio saja).
    const rx: [number, number] = pathAt([[0, 13.0, 10.5], [55, 13.6, 8.2], [153, 13.6, 8.2]], lf);
    return {
      ...B,
      people: [
        raka([rx[0], 0, rx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'angry'], [55, 'idle', 'angry']]), pace: 1.4,
          talk: lf >= 0 && lf < 70, gaze: [14.5, 1.2, 7.0],
        }),
        harun([14.5, 0, 7.0], {
          ry: 0, view: 'back', ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [15.3, 1.0, 6.6],
        }),
      ],
      fx: { ...NOFX, fire: true },
    };
  }
  if (name === 's6a') {
    // TWIST PERTAMA: siluet berbalik perlahan ke arah api. Cahaya oranye
    // menyingkap wajah: kumis putih tebal, mata tua yang malu. Jas tersingkap,
    // celemek pudar bersulam "HARUN" (prop dada SetAfter). Harun menunduk:
    // "Maaf, Raka... nanti saya bayar." (lf 0-65). Raka: kepalan terlepas.
    return {
      ...B,
      people: [
        harun([14.5, 0, 7.0], {
          ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [30, 'talk', 'sad']]), talk: lf >= 0 && lf < 66, gaze: [13.6, 1.2, 8.2],
        }),
        raka([13.6, 0, 8.2], {
          ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [14.5, 1.2, 7.0],
        }),
      ],
      fx: { ...NOFX, title: lf >= 30 ? 'PEMILIK LAMA TOKONYA SENDIRI.' : null, fire: true, apronName: true },
    };
  }
  if (name === 's6b') {
    // KILAS BALIK SEPIA (TOD golden): Raka remaja menguleni adonan di samping
    // Pak Harun yang bersiul tiga ketukan sambil tertawa. VO6 mengalir.
    return {
      ...B,
      people: [
        teenraka([-0.6, 0, 7.5], {
          ry: 0, ...seq(lf, [[0, 'push', 'happy']]), gaze: [0.6, 1.2, 7.5],
        }),
        harun([0.6, 0, 7.5], {
          ry: 0, ...seq(lf, [[0, 'push', 'happy'], [40, 'talk', 'happy']]), gaze: [-0.6, 1.2, 7.5],
        }),
      ],
      fx: { ...NOFX, breadTray: true, apronName: true },
    };
  }
  if (name === 's7') {
    // YANG TIDAK DIA MAKAN: kamera ke belakang Pak Harun. Tiga anak jalanan
    // duduk di atas kardus. Pak Harun menyobek roti jadi empat: tiga untuk
    // anak-anak, satu untuk Tole. Harun sendiri hanya menelan ludah, tersenyum.
    // VO7 mengalir. Buku catatan tua di atas peti kayu dekat api.
    return {
      ...B,
      people: [
        harun([14.2, 0, 7.8], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [13.8, 0.8, 9.0],
        }),
        kidA([13.0, 0, 9.0], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [14.2, 1.2, 7.8] }),
        kidB([13.8, 0, 9.2], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [14.2, 1.2, 7.8] }),
        kidC([14.6, 0, 9.0], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [14.2, 1.2, 7.8] }),
        tole([15.0, 0, 8.6], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [14.2, 1.2, 7.8] }),
      ],
      fx: { ...NOFX, fire: true, breadHand: true, apronName: true },
    };
  }
  if (name === 's8a') {
    // TWIST KEDUA (1): CU buku catatan — shot prop murni (pola pesan s2b).
    // Halaman terbaru: "Utang ke Toko Raka: roti ke-1... roti ke-21", koin
    // kecil ditempel selotip. VO8 mengalir. Raka mencoret utang, menulis LUNAS.
    return {
      ...B,
      people: [],
      fx: { ...NOFX, title: lf >= 100 ? 'LUNAS.' : null, bookOpen: true },
    };
  }
  if (name === 's8b') {
    // TWIST KEDUA (2): KILAS BALIK SEPIA (TOD golden). Raka kecil berkaos
    // kuning sobek menyelinap lewat pintu belakang yang terbuka sejengkal —
    // celah cahaya kuning yang sama persis dengan adegan 1. Di balik tirai,
    // Pak Harun muda mengintip dan tersenyum, lalu menulis di buku cokelat.
    // VO8b (tulisan buku) mengalir.
    const kx: [number, number] = pathAt([[0, -1.5, 5.8], [80, -0.8, 6.8], [140, -0.5, 7.4], [200, -0.5, 7.4]], lf);
    return {
      ...B,
      people: [
        kidraka([kx[0], 0, kx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'worried'], [140, 'idle', 'surprised']]), pace: 0.5, gaze: [0.6, 1.0, 8.0],
        }),
        harun([1.8, 0, 6.2], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [60, 'present', 'happy']]), gaze: [kx[0], 1.0, kx[1]],
        }),
      ],
      fx: { ...NOFX, doorAjar: true, breadTray: true, bookHand: true, apronName: true },
    };
  }
  if (name === 's9') {
    // RESOLUSI: toko pagi cerah. Papan nama baru "ROTI HARUN & RAKA".
    // Pak Harun kembali bercelemek, menguleni adonan sambil bersiul.
    // Tole memakai celemek mini, membawa keranjang roti ke arah jembatan.
    // Tole: "Kek, roti hari ini aku yang antar ya!" (lf 0-68).
    // Harun: "Adonanmu masih terlalu keras." (lf 110-174). Raka tertawa lepas.
    // VO9 mengalir ke s10.
    const tx: [number, number] = pathAt([[0, 0.8, 8.8], [80, -0.4, 8.9], [140, -1.8, 7.0], [206, -1.8, 6.4]], lf);
    return {
      ...B,
      people: [
        harun([-0.2, 0, 7.5], {
          ry: 0, ...seq(lf, [[0, 'push', 'happy'], [110, 'talk', 'happy']]), talk: lf >= 110 && lf < 175, gaze: [tx[0], 1.0, tx[1]],
        }),
        tole([tx[0], 0, tx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'happy'], [140, 'idle', 'happy']]), pace: 0.7,
          talk: lf >= 0 && lf < 69, gaze: [0.6, 1.2, 7.6],
        }),
        raka([1.5, 0, 8.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [tx[0], 1.0, tx[1]],
        }),
      ],
      fx: { ...NOFX, title: lf < 60 ? 'SEBULAN KEMUDIAN' : null, monthTitle: true, signNew: true, breadTray: true, basket: true, apronName: true },
    };
  }
  // s10 — penutup + CTA: CU pintu belakang terbuka sejengkal, celah cahaya
  // kuning di lantai. Di dekat pintu ada piring berisi satu roti sobek cokelat
  // dan kertas kecil: "Ambil saja." SFX "ting" terakhir, lalu hening.
  // VO9 mengalir sampai 58.50; CTA teks layar.
  return {
    ...B,
    people: [],
    fx: { ...NOFX, doorAjar: true, plateNote: true, cta: true },
  };
};
