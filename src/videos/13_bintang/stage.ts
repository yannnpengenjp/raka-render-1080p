// "Penonton Jam Dua Pagi" — staging (10 adegan / 15 beat, 60 detik).
// Naskah Gen Z #002 (verbatim: 13_bintang-script.md).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// KAMAR (offset x 0, INTERIOR centre [0, 7]): kamar Raka malam, ranjang
// [0.3, 8.4] (BUKAN solid — tempat duduk), meja + ponsel, lampu cincin +
// tripod (dapur s2 / ruang tengah s9 dipindah ke sini secara visual? TIDAK —
// lampu cincin ada di KAMAR s5/s7 dan DAPUR s2a/s9a sebagai prop terpisah).
// DAPUR (offset x -14, TERBUKA): dapur + ruang tengah, meja [-13.2, 8.2],
// wastafel [-15.0, 7.8], kursi rotan [-14.8, 8.8] (BUKAN solid).
// KELAS (offset x +14, TERBUKA): kelas siang, papan tulis, bangku depan.
// s10 "profil lama" memakai KAMAR dengan grade cerah.
//
// BATASAN NASKAH (wajib): JANGAN tampilkan Nek Ijah memegang ponsel dalam
// keadaan bangun sebelum adegan 8 — s4 Nek Ijah TERTIDUR (ponsel di pangkuan,
// baterai habis); s8a pertama kali Nek Ijah bangun memegang ponsel.
// Raka TIDAK PERNAH menatap kamera. Rig tidak punya pose berbaring — Raka
// di ranjang selalu DUDUK (pola jam s5b).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const BED_POS: V3 = [0.3, 0, 8.4];     // ranjang kamar Raka
export const DESK_KAMAR: V3 = [1.6, 0, 7.2];  // meja kamar (buku kecil s7)
export const RING_POS: V3 = [-14.5, 0, 7.4];  // lampu cincin + tripod (dapur s2a)
export const RING_POS2: V3 = [-13.9, 0, 7.6]; // lampu cincin (ruang tengah s9a)
export const MEJA_DAPUR: V3 = [-13.2, 0, 8.2];// meja dapur/ruang tengah
export const SINK_POS: V3 = [-15.0, 0, 7.8];  // wastafel dapur
export const CHAIR_ROTAN: V3 = [-14.8, 0, 8.8];// kursi rotan Nek Ijah (s4)
export const BOARD_KELAS: V3 = [14.0, 2.2, 5.34]; // papan tulis kelas
export const PHONE_STAR: V3 = [1.2, 1.0, 8.4]; // ponsel layar retak bintang (CU s8b)

const teenraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const raka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka', p, ...o } as PersonP);
const nekijah = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'nekijah', p, ...o } as PersonP);
const dimas = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'dimas', p, ...o } as PersonP);
const wulan = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'wulan', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    notif: boolean; clock2: boolean; ring: boolean; book: boolean; book2: boolean;
    views: boolean; phone: boolean; phoneStar: boolean; monthTitle: boolean; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  notif: false, clock2: false, ring: false, book: false, book2: false,
  views: false, phone: false, phoneStar: false, monthTitle: false, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 2, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: kamar gelap, hanya cahaya layar ponsel. Jam 02.00. Notifikasi:
    // "@bintang_kecil menyukai videomu." VO1 (lf 0-164).
    return {
      ...B,
      people: [teenraka([0.3, 0, 8.4], {
        ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.3, 1.0, 8.0],
      })],
      fx: { ...NOFX, title: lf >= 40 ? 'SIAPA YANG BEGADANG NONTON AKU?' : null, notif: true, clock2: true, phone: true },
    };
  }
  if (name === 's2a') {
    // LATAR (1): dapur sore. Raka merekam dirinya joget tren di depan lampu
    // cincin. Nek Ijah lewat membawa piring, bersenandung tiga nada, masuk ke
    // bingkai kamera. Raka (lf 0-46): "Nek! Ngerusak take!"
    const nx: [number, number] = pathAt([[0, -12.6, 9.6], [50, -13.0, 9.2]], lf);
    return {
      ...B,
      people: [
        teenraka([-14.5, 0, 8.0], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy']]), talk: lf >= 0 && lf < 47, gaze: [-14.5, 1.4, 7.4],
        }),
        nekijah([nx[0], 0, nx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'happy']]), pace: 0.5, gaze: [-14.5, 1.2, 8.0],
        }),
      ],
      fx: { ...NOFX, ring: true },
    };
  }
  if (name === 's2b') {
    // LATAR (2): Nek Ijah tersenyum malu, mundur pelan sambil memegangi
    // lututnya. VO2 mengalir (lf 0-161).
    return {
      ...B,
      people: [
        teenraka([-14.5, 0, 8.0], {
          ry: 0, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-13.6, 1.2, 8.6],
        }),
        nekijah([-13.6, 0, 8.8], {
          ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-14.5, 1.2, 8.0],
        }),
      ],
      fx: { ...NOFX, title: lf >= 40 ? '200 VIEWS. LAGI.' : null, ring: true },
    };
  }
  if (name === 's3a') {
    // MISDIRECT 1 (1): kelas siang. Dimas menyodorkan ponselnya, angka views
    // berkilau. Dimas (lf 0-125): "Akun bintang kecil itu? Bot, Ka. Atau fans
    // gelap yang naksir lo."
    return {
      ...B,
      people: [
        dimas([14.8, 0, 8.0], {
          ry: 0, ...seq(lf, [[0, 'present', 'smug'], [40, 'talk', 'smug']]),
          talk: lf >= 0 && lf < 126, gaze: [13.6, 1.2, 8.6],
        }),
        teenraka([13.6, 0, 8.6], {
          ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [14.8, 1.2, 8.0],
        }),
      ],
      fx: { ...NOFX, phone: true },
    };
  }
  if (name === 's3b') {
    // MISDIRECT 1 (2): Raka melirik Wulan di bangku depan yang sedang menguap,
    // kantung mata hitam. VO3 mengalir (lf 0-95). Raka pipi memerah, senyum geer.
    return {
      ...B,
      people: [
        teenraka([13.6, 0, 8.6], {
          ry: 0, ...seq(lf, [[0, 'idle', 'smirk']]), gaze: [13.0, 1.0, 7.4],
        }),
        wulan([13.0, 0, 7.4], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'tired']]), gaze: [13.6, 1.2, 8.6],
        }),
      ],
      fx: { ...NOFX, title: lf >= 30 ? 'FANS RAHASIA?' : null },
    };
  }
  if (name === 's4') {
    // PETUNJUK: ruang tengah pagi. Nek Ijah TERTIDUR di kursi rotan, earphone
    // kabel menempel, ponsel layar retak bintang di pangkuan, baterai habis.
    // Buku kecil di meja: "Cara bikin akun. Cara pencet hati." Raka lewat
    // terburu-buru tanpa melihat. VO4 mengalir (lf 0-118).
    const rx: [number, number] = pathAt([[0, -13.0, 10.2], [60, -13.4, 9.6], [118, -13.4, 9.2]], lf);
    return {
      ...B,
      people: [
        nekijah([-14.8, 0, 8.8], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'closed']]), gaze: [-14.8, 0.8, 8.8],
        }),
        teenraka([rx[0], 0, rx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'neutral']]), pace: 1.2, gaze: [-13.2, 1.0, 8.2],
        }),
      ],
      fx: { ...NOFX, book: true, phoneStar: true },
    };
  }
  if (name === 's5') {
    // VIRAL + MISDIRECT 2: kamar malam. Montase angka views: 200, 2.000,
    // 200.000, 3 JUTA. Video joget Raka yang "rusak", Nek Ijah di belakang
    // menirukan gerakan joget dengan kaku dan lucu. VO5 mengalir (lf 0-164).
    // Raka scroll komentar, senyum perlahan kecut.
    return {
      ...B,
      people: [
        teenraka([0.3, 0, 8.4], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy'], [80, 'idle', 'sad']]), gaze: [0.3, 1.0, 8.0],
        }),
        nekijah([-1.2, 0, 7.6], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [0.3, 1.2, 8.4],
        }),
      ],
      fx: { ...NOFX, title: lf >= 120 ? 'VIRAL... TAPI BUKAN KARENA AKU?' : null, views: lf >= 60, phone: true },
    };
  }
  if (name === 's6a') {
    // KONFLIK (1): dapur malam. Raka berdiri di ambang pintu, ponsel teracung.
    // Raka (lf 0-97): "Nek ngapain sih ikut-ikutan? Malu-maluin tahu!"
    return {
      ...B,
      people: [
        teenraka([-13.0, 0, 9.4], {
          ry: 0, ...seq(lf, [[0, 'talk', 'angry']]), talk: lf >= 0 && lf < 98, gaze: [-15.0, 1.2, 7.8],
        }),
        nekijah([-15.0, 0, 7.8], {
          ry: 0, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-13.0, 1.2, 9.4],
        }),
      ],
      fx: { ...NOFX, phone: true },
    };
  }
  if (name === 's6b') {
    // KONFLIK (2): Nek Ijah berhenti mencuci piring. Senandungnya putus di nada
    // kedua. Ia menunduk, mengusap lutut. Nek Ijah (lf 0-84): "Maaf, Nak.
    // Nenek cuma pengin kamu ditonton."
    return {
      ...B,
      people: [
        nekijah([-15.0, 0, 7.8], {
          ry: 0, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 0 && lf < 85, gaze: [-13.6, 1.2, 8.8],
        }),
        teenraka([-13.6, 0, 8.8], {
          ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-15.0, 1.2, 7.8],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's7') {
    // TWIST PERTAMA: kamar tengah malam. Raka memutar ulang video viral,
    // memperlambat 0,25x: Nek Ijah melirik kamera, aba-aba hitungan satu dua
    // tiga. Buku kecil Nek Ijah di meja: "Lagu yang lagi FYP", "Gerakan tangan
    // kanan dulu", "Latihan tiap malam, jangan berisik." VO6 mengalir (lf 0-177).
    return {
      ...B,
      people: [teenraka([0.3, 0, 8.4], {
        ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'surprised'], [90, 'idle', 'sad']]), gaze: [0.3, 1.0, 8.0],
      })],
      fx: { ...NOFX, book2: true, phone: true },
    };
  }
  if (name === 's8a') {
    // TWIST KEDUA (1): kamar Raka jam 02.00. "Ting!" menembus dinding. Raka
    // membuka pintu kamar Nek Ijah pelan. Nek Ijah duduk di kasur, kacamata
    // melorot, menatap ponsel layar retak bintang: akun @bintang_kecil memutar
    // video lama Raka berulang-ulang. Catatan: "Ditonton 150 kali."
    // Nek Ijah (lf 0-78): "Biar angkanya naik, Nak. Biar kamu nggak berhenti."
    const rx: [number, number] = pathAt([[0, -0.8, 10.2], [40, -0.8, 9.4], [83, -0.8, 9.4]], lf);
    return {
      ...B,
      people: [
        nekijah([1.2, 0, 8.6], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'surprised'], [30, 'talk', 'happy']]),
          talk: lf >= 0 && lf < 79, gaze: [1.2, 1.0, 8.4],
        }),
        teenraka([rx[0], 0, rx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'surprised'], [40, 'idle', 'surprised']]), pace: 0.8, gaze: [1.2, 1.2, 8.6],
        }),
      ],
      fx: { ...NOFX, clock2: true, phoneStar: true },
    };
  }
  if (name === 's8b') {
    // TWIST KEDUA (2): kamera zoom ke layar retak: bentuk bintangnya persis
    // seperti nama akun itu. VO7 mengalir (lf 0-186). Raka berlutut, memeluk
    // Nek Ijah (batasan rig — berlutut = duduk berdampingan, pelukan present).
    // TAKE s8b adalah CU pada prop ponsel — kedua orang digeser ke tepi frame
    // agar layar retak + "Ditonton 150 kali" terbaca (pola komentar s7).
    return {
      ...B,
      people: [
        teenraka([-0.6, 0, 8.8], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [1.2, 1.2, 8.6],
        }),
        nekijah([2.2, 0, 8.8], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [0.3, 1.2, 8.6],
        }),
      ],
      fx: { ...NOFX, phoneStar: true },
    };
  }
  if (name === 's9a') {
    // RESOLUSI (1): ruang tengah siang cerah. Raka memasang lampu cincin
    // menghadap Nek Ijah, bukan dirinya. Raka (lf 0-69): "Nek, sekarang kita
    // satu frame."
    return {
      ...B,
      people: [
        teenraka([-14.5, 0, 8.0], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy']]), talk: lf >= 0 && lf < 70, gaze: [-13.4, 1.2, 9.0],
        }),
        nekijah([-13.4, 0, 9.0], {
          ry: 0, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-14.5, 1.2, 8.0],
        }),
      ],
      fx: { ...NOFX, ring: true },
    };
  }
  if (name === 's9b') {
    // RESOLUSI (2): mereka joget bareng, kaku dan tertawa. VO8 mengalir ke
    // s10 (lf 0-85).
    return {
      ...B,
      people: [
        teenraka([-14.5, 0, 8.0], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-13.4, 1.2, 9.0],
        }),
        nekijah([-13.4, 0, 9.0], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-14.5, 1.2, 8.0],
        }),
      ],
      fx: { ...NOFX, ring: true },
    };
  }
  // s10 — penutup + CTA: "10 TAHUN KEMUDIAN". Raka dewasa membuka profil
  // lamanya. Video yang dipin: "Penonton Pertamaku", thumbnail Nek Ijah
  // tertawa. Like pertama: "@bintang_kecil". VO8 mengalir sampai 58.34.
  return {
    ...B,
    people: [
      raka([0.3, 0, 8.4], {
        ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [0.3, 1.0, 8.0],
      }),
    ],
    fx: { ...NOFX, title: lf < 60 ? '10 TAHUN KEMUDIAN' : null, monthTitle: true, cta: lf >= 60, phone: true },
  };
};
