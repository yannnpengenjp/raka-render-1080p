// "Ibu dan Layar yang Tak Pernah Mati" — staging (10 adegan / 11 beat, 60 detik).
// Naskah #5 Gen Z (verbatim: 16_layar-script.md, dari naskah-genz-001-010.pdf).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// RUMAH (offset x 0, INTERIOR centre [0, 7]): lorong + ruang makan + dapur.
//   Lantai 7x5.5, dinding belakang z=5, pintu kamar Ibu [0, 5.36],
//   meja makan [0, 8.0], meja dapur [0, 8.0] (s5), mesin jahit (s4).
// KAMAR RAKA (offset x -14, TERBUKA + grade ungu): s3, lampu RGB ungu,
//   kasur [-14.5, 8.6], layar gim (insert HP).
// KAMAR IBU (offset x +14, TERBUKA + grade): s6/s7/s8a/s8b, laci + tumpukan
//   buku tulis [13.2, 7.6], layar HP (insert).
//
// BATASAN NASKAH (wajib): JANGAN perlihatkan isi layar HP Ibu sebelum adegan 6 —
// s1/s2 hanya cahaya biru + tawa; s3 hanya layar HP Raka (chat Bintang);
// s6 insert layar HP Ibu pertama kali (profil Bintang_77). Raka TIDAK PERNAH
// menatap kamera. Kilas balik s8b: TOD golden (pastel lewat grade).
// Dimas hanya suara chat di s4 (tidak ada model fisik — ia hanya teks di layar).
// Bintang_77 = Ibu: chat Bintang dibacakan suara Aria (sama dengan suara Ibu).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const DOOR_IBU: V3 = [0, 1.1, 5.36];    // pintu kamar Ibu (lorong s1)
export const TABLE_DINE: V3 = [0, 0, 8.0];     // meja makan rumah
export const PHONE_GAME: V3 = [-14, 1.2, 7.6]; // layar gim HP Raka s3
export const PHONE_CHAT: V3 = [1.2, 1.3, 7.2]; // chat Dimas (insert) s4
export const PHONE_BINTANG: V3 = [14, 1.2, 7.4]; // layar HP Ibu: profil Bintang_77 s6
export const PHONE_APP: V3 = [14, 1.2, 7.4];   // layar HP Ibu: daftar aplikasi s7
export const BOOKS_STACK: V3 = [13.2, 0.8, 7.6]; // tumpukan buku tulis s8a
export const PHONE_IBU10: V3 = [0.9, 1.2, 7.4]; // HP Raka dewasa: chat Ibu s10
export const CTA_LAYAR: V3 = [-0.6, 1.1, 7.4]; // blok CTA s10 (kiri, agar tidak menutupi HP + kepala Raka)

const teenraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const raka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka', p, ...o } as PersonP);
const ibubiru = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'ibubiru', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    doorGlow: boolean; phoneHand: boolean; starAvatar: boolean;
    sewing: boolean; bookBintang: boolean; phoneDown: boolean;
    phoneBintang: boolean; phoneApp: boolean; booksStack: boolean;
    bookOpen: boolean; chatFlash: boolean; phoneIbu: boolean; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  doorGlow: false, phoneHand: false, starAvatar: false,
  sewing: false, bookBintang: false, phoneDown: false,
  phoneBintang: false, phoneApp: false, booksStack: false,
  bookOpen: false, chatFlash: false, phoneIbu: false, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 23, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: lorong tengah malam. Cahaya biru layar HP bocor dari bawah pintu
    // kamar Ibu; tawa Ibu yang ditahan. Raka berdiri di lorong, memegang HP,
    // menatap pintu dengan kesal. VO1 (0-6.48).
    return {
      ...B,
      people: [
        teenraka([0.9, 0, 8.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'angry']]), gaze: [0, 1.0, 5.36],
        }),
      ],
      fx: { ...NOFX, title: lf >= 60 ? 'IBU CHAT SAMA SIAPA TIAP MALAM?' : null, doorGlow: true, phoneHand: true },
    };
  }
  if (name === 's2') {
    // LATAR: ruang makan malam, lampu kuning redup. Raka bercerita, tangan
    // bergerak semangat. Raka: "Bu, tadi aku menang lomba..." (lf 0-68).
    // Ibu menunduk ke HP sangat dekat ke wajah, bibir komat-kamit.
    // Ibu: "Hmm. Bentar ya, Ka." (lf 72-127). Raka meletakkan sendok, memasang
    // headset, masuk kamar. VO2 mengalir (lf 132-267).
    const rx: [number, number] = pathAt([[0, 0.8, 8.4], [200, 0.8, 8.4], [267, 1.6, 9.2], [267, 1.6, 9.2]], lf);
    return {
      ...B,
      people: [
        teenraka([rx[0], 0, rx[1]], {
          ry: 0, ...seq(lf, [[0, 'talk', 'happy'], [130, 'idle', 'sad'], [200, 'walk', 'sad']]), pace: 0.6,
          talk: lf >= 0 && lf < 69, gaze: [-0.8, 1.2, 7.8],
        }),
        ibubiru([-0.8, 0, 7.8], {
          ry: 0, ...seq(lf, [[0, 'idle', 'neutral']]), talk: lf >= 72 && lf < 128, gaze: [-0.8, 1.0, 9.0],
        }),
      ],
      fx: { ...NOFX, phoneHand: true },
    };
  }
  if (name === 's3') {
    // MISDIRECT 1: kamar Raka, lampu RGB ungu. Layar gim di HP Raka: avatar
    // bintang kuning "Bintang_77" menghidupkan Raka yang tumbang. Chat:
    // "kamu hebat td. makan dulu ya." (Aria, lf 0-68). Raka tersenyum kecil.
    // VO3 mengalir (lf 72-207).
    return {
      ...B,
      people: [
        teenraka([-14.5, 0, 8.4], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'worried'], [70, 'idle', 'happy']]), gaze: [-14, 1.2, 7.6],
        }),
      ],
      fx: { ...NOFX, title: lf >= 100 ? 'TEMAN ONLINE LEBIH PEDULI?' : null, phoneHand: true, starAvatar: true },
    };
  }
  if (name === 's4') {
    // MISDIRECT 2 + PETUNJUK: ruang tamu siang. Split screen: chat Dimas
    // ("Ibu lu chat sama cowok kali. Cek aja screen time-nya.", lf 0-98) di
    // layar HP; Ibu menjahit sambil melirik HP, tersenyum. Buku tulis
    // "B-I-N-T-A-N-G" di meja jahit (2 detik). VO4 mengalir (lf 132-238).
    const rx: [number, number] = pathAt([[0, 1.2, 9.0], [120, 0.8, 8.6], [238, 0.8, 8.6]], lf);
    return {
      ...B,
      people: [
        ibubiru([-1.2, 0, 8.0], {
          ry: 0, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [0.6, 1.0, 8.6],
        }),
        teenraka([rx[0], 0, rx[1]], {
          ry: 180, ...seq(lf, [[0, 'walk', 'neutral']]), pace: 0.5, gaze: [-1.2, 1.2, 8.0],
        }),
      ],
      fx: { ...NOFX, sewing: true, bookBintang: true },
    };
  }
  if (name === 's5') {
    // KONFLIK: dapur malam. Raka merebut HP Ibu dari meja dapur.
    // Raka: "Ibu chat sama siapa sih tiap malam?!" (lf 0-62).
    // Ibu: "Ka, jangan..." (lf 66-102). Raka membuka pengaturan screen time.
    // Teks layar: "9 JAM 12 MENIT". Musik hening (audio saja).
    return {
      ...B,
      people: [
        teenraka([0.9, 0, 8.0], {
          ry: 180, ...seq(lf, [[0, 'present', 'angry'], [60, 'idle', 'worried']]), talk: lf >= 0 && lf < 63, gaze: [-0.9, 1.2, 7.8],
        }),
        ibubiru([-0.9, 0, 7.8], {
          ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [60, 'idle', 'worried']]), talk: lf >= 66 && lf < 103, gaze: [0.9, 1.2, 8.0],
        }),
      ],
      fx: { ...NOFX, title: lf >= 40 ? '9 JAM 12 MENIT' : null, phoneHand: true },
    };
  }
  if (name === 's6') {
    // TWIST PERTAMA: insert layar HP Ibu — aplikasi gim, profil avatar bintang
    // kuning "Bintang_77". Raka menoleh pelan ke Ibu; Ibu memungut kacamata,
    // menunduk malu. Ibu: "Kamu cuma mau cerita kalau lagi mabar. Jadi...
    // Ibu ikut main." (lf 0-108). VO5 mengalir (lf 113-201).
    return {
      ...B,
      people: [
        teenraka([13.2, 0, 8.4], {
          ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [110, 'idle', 'sad']]), gaze: [14.6, 1.2, 8.2],
        }),
        ibubiru([14.6, 0, 8.2], {
          ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [30, 'talk', 'sad']]), talk: lf >= 0 && lf < 109, gaze: [13.2, 1.2, 8.4],
        }),
      ],
      fx: { ...NOFX, phoneBintang: true },
    };
  }
  if (name === 's7') {
    // TRANSISI: Raka menggulir daftar aplikasi lebih ke bawah. Kamera berhenti
    // di aplikasi kedua: "Belajar Membaca Dewasa" | 5 jam 40 menit. Raka:
    // kening berkerut, bingung. (VO5 mengalir dari s6.)
    return {
      ...B,
      people: [
        teenraka([13.2, 0, 8.4], {
          ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [14, 1.2, 7.4],
        }),
        ibubiru([14.6, 0, 8.2], {
          ry: 180, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [13.2, 1.2, 8.4],
        }),
      ],
      fx: { ...NOFX, phoneApp: true },
    };
  }
  if (name === 's8a') {
    // TWIST KEDUA (1): kamar Ibu malam. Ibu membuka laci: puluhan buku tulis
    // bergaris, huruf makin rapi dari buku ke buku. Ibu: "Ibu nggak pernah
    // sekolah, Ka. Dari dulu Ibu nggak bisa baca." (lf 0-91).
    return {
      ...B,
      people: [
        ibubiru([14.2, 0, 7.8], {
          ry: 180, ...seq(lf, [[0, 'present', 'sad'], [40, 'talk', 'sad']]), talk: lf >= 0 && lf < 92, gaze: [13.0, 1.2, 8.6],
        }),
        teenraka([13.0, 0, 8.6], {
          ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [14.2, 1.2, 7.8],
        }),
      ],
      fx: { ...NOFX, booksStack: true },
    };
  }
  if (name === 's8b') {
    // TWIST KEDUA (2): KILAS BALIK pastel (TOD golden). Ibu mengeja pelan di
    // layar "K-A-M-U H-E-B-A-T", mengetik satu huruf per detik, menghapus,
    // mengulang sampai larut. Ibu: "Biar bisa balas chat kamu... Ibu harus
    // belajar baca dulu." (lf 0-91). Chat pertama Bintang: emoji bintang;
    // chat terbaru: "kamu hebat td. makan dulu ya." Raka memeluk Ibu erat.
    const rx: [number, number] = pathAt([[0, 13.0, 8.6], [60, 13.2, 8.4], [95, 13.2, 8.4]], lf);
    return {
      ...B,
      people: [
        ibubiru([14.2, 0, 7.8], {
          ry: 180, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 0 && lf < 92, gaze: [13.0, 1.2, 8.6],
        }),
        teenraka([rx[0], 0, rx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'sad'], [60, 'idle', 'happy']]), pace: 0.5, gaze: [14.2, 1.2, 7.8],
        }),
      ],
      fx: { ...NOFX, chatFlash: true },
    };
  }
  if (name === 's9') {
    // RESOLUSI: ruang makan malam berikutnya. Dua HP tertelungkup di meja.
    // Raka dan Ibu duduk berdampingan, buku tulis terbuka. Raka menunjuk
    // huruf, Ibu mengeja sambil tertawa. VO6 mengalir (lf 0-285).
    return {
      ...B,
      people: [
        teenraka([-0.9, 0, 8.6], {
          ry: 0, sit: true, ...seq(lf, [[0, 'point', 'happy'], [120, 'idle', 'happy']]), gaze: [0.9, 1.2, 8.6],
        }),
        ibubiru([0.9, 0, 8.6], {
          ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy'], [60, 'talk', 'happy']]), gaze: [-0.9, 1.2, 8.6],
        }),
      ],
      fx: { ...NOFX, phoneDown: true, bookOpen: true },
    };
  }
  // s10 — penutup + CTA: Raka dewasa membuka HP. Chat masuk dari "Ibu":
  // kalimat panjang tanpa salah ketik, diakhiri emoji bintang. SFX "ting-ting"
  // terakhir, lalu hening. CTA teks layar.
  return {
    ...B,
    people: [
      raka([0.9, 0, 8.6], {
        ry: 0, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [0.9, 1.2, 7.4],
      }),
    ],
    fx: { ...NOFX, phoneIbu: true, phoneHand: true, cta: true },
  };
};
