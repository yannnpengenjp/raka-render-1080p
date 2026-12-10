// "Teman Mabar Rank Satu" — staging (10 adegan / 15 beat, 60 detik).
// Naskah Gen Z #001 (verbatim: 12_mabar-script.md).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// GAME (offset x 0, INTERIOR centre [0, 7]): game center malam, deretan monitor
// biru, bilik 9 (meja + monitor [-0.5, 7.2], kursi), bilik Bayu ([-2.4, 7.2]),
// kasir counter [1.9, 7.6], lorong z 8.8-9.6 (ayahgame mengepel).
// RUMAH (offset x -14, TERBUKA): kamar sempit sore, foto keluarga di dinding
// [-14.8, 2.2, 5.34], meja + ponsel [-12.8, 8.2].
// BELAKANG (offset x +14, TERBUKA): ruang belakang game center, komputer tua
// [14.5, 7.2] (layar oranye ksatria jingga), pel bersandar, 2 kursi.
// s10 "ruang tamu sebelah" memakai ruang BELAKANG dengan grade cerah.
//
// BATASAN NASKAH (wajib): JANGAN tampakkan wajah petugas kebersihan sebelum
// adegan 8 — s4a hanya punggung (ayahgame, view back) + topi; s8a darso tetap
// punggung di depan komputer tua; s8b darso menghadap Raka (topi/masker sudah
// dilepas — disampaikan VO + putaran badan). Raka TIDAK PERNAH menatap kamera.
// SENJA_09 tidak pernah voice chat — semua chat-nya teks layar.
// s6 (30.77-32.77) TANPA audio: hening total (jeda ekstra 2.00 dtk sebelum VO5).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const SCREEN1: V3 = [-1.3, 1.1, 7.35]; // monitor bilik 9 (undangan SENJA_09)
export const SCREEN2: V3 = [-2.4, 1.1, 7.35]; // monitor bilik Bayu
export const DESK1: V3 = [-0.5, 0, 7.2];      // meja bilik 9
export const DESK2: V3 = [-2.4, 0, 7.2];      // meja bilik Bayu
export const COUNTER_KASIR: V3 = [1.9, 0, 7.6]; // counter kasir
export const SIGN_BILIK9: V3 = [-0.5, 2.5, 5.34]; // papan "BILIK 9"
export const FOTO_KELUARGA: V3 = [-14.8, 2.2, 5.34]; // foto Ayah seragam kru kapal
export const MEJA_RUMAH: V3 = [-12.8, 0, 8.2]; // meja + ponsel Raka
export const DESK_TUA: V3 = [14.5, 0, 7.2];   // meja komputer tua ruang belakang
export const SCREEN_TUA: V3 = [14.5, 1.1, 7.35]; // layar komputer tua (ksatria jingga)
export const PEL_POS: V3 = [13.6, 0, 7.0];    // pel bersandar di meja komputer tua

const teenraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const raka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka', p, ...o } as PersonP);
const senja = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'senja', p, ...o } as PersonP);
const ayahgame = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'ayahgame', p, ...o } as PersonP);
const darso = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'darso', p, ...o } as PersonP);
const bayu = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'bayu', p, ...o } as PersonP);
const mbakkasir = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'mbakkasir', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    invite: boolean; win: boolean; chatA: boolean; chatB: boolean; dots: boolean;
    ping: boolean; tolak: boolean; maaf: boolean; reply: boolean;
    monthTitle: boolean; cta: boolean; mop: boolean; shield: boolean; phone: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  invite: false, win: false, chatA: false, chatB: false, dots: false,
  ping: false, tolak: false, maaf: false, reply: false,
  monthTitle: false, cta: false, mop: false, shield: false, phone: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 21, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: game center malam, bilik 9. Kotak undangan SENJA_09 (Peringkat 1)
    // muncul di monitor. Wajah Raka diterangi cahaya layar, mulut ternganga.
    // VO1 (lf 0-145). "tring-tring" + samar "srek srek" (audio saja).
    return {
      ...B,
      people: [teenraka([-0.5, 0, 8.2], {
        ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-1.3, 1.1, 7.35],
      })],
      fx: { ...NOFX, title: lf >= 40 ? 'RANK 1 NGAJAK BEBAN MABAR?!' : null, invite: true },
    };
  }
  if (name === 's2a') {
    // LATAR (1): rumah kontrakan sore. Raka menatap foto keluarga di dinding:
    // Ayah berseragam kru kapal. Di meja, ponsel menampilkan chat terakhir Ayah.
    // VO2 mengalir (lf 0-72). Raka punggung ke kamera (menatap foto).
    return {
      ...B,
      people: [teenraka([-14.6, 0, 7.6], {
        ry: 180, view: 'back', ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-14.8, 2.2, 5.34],
      })],
      fx: { ...NOFX, phone: true },
    };
  }
  if (name === 's2b') {
    // LATAR (2): Raka membalik foto menghadap tembok, menyambar headset,
    // keluar rumah. VO2 berlanjut (lf 0-71). Raka berjalan ke arah pintu/kanan.
    const rx: [number, number] = pathAt([[0, -14.6, 7.6], [40, -13.6, 8.8], [76, -12.6, 9.6]], lf);
    return {
      ...B,
      people: [teenraka([rx[0], 0, rx[1]], {
        ry: 0, ...seq(lf, [[0, 'walk', 'sad']]), pace: 1.0, gaze: [-12.6, 1.2, 9.6],
      })],
      fx: { ...NOFX, phone: true },
    };
  }
  if (name === 's3') {
    // MISDIRECT 1: montase layar game. SENJA_09 melompat masuk, perisai perahu,
    // layar "MENANG". Chat: "pelan2 aja. kamu tdk beban." Bayu mengintip dari
    // bilik sebelah. Bayu (lf 0-111): "Gila! Itu pasti pemain pro, Ka..."
    return {
      ...B,
      people: [
        teenraka([-0.5, 0, 8.2], {
          ry: 180, view: 'back', ...seq(lf, [[0, 'idle', 'happy'], [60, 'idle', 'happy']]), gaze: [-1.3, 1.1, 7.35],
        }),
        senja([0.6, 0, 7.0], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-0.5, 1.2, 8.2],
        }),
        bayu([-1.6, 0, 8.6], {
          ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [40, 'talk', 'surprised']]),
          talk: lf >= 0 && lf < 112, gaze: [-0.5, 1.2, 8.2],
        }),
      ],
      fx: { ...NOFX, title: lf >= 60 ? 'DIREKRUT TIM PRO?' : null, win: lf >= 30, chatA: lf >= 20, shield: true },
    };
  }
  if (name === 's4a') {
    // PETUNJUK (1): lorong antarbilik. Petugas kebersihan bertopi + bermasker
    // mengepel pelan di belakang kursi Raka (punggung saja — wajah JANGAN
    // terlihat). Ping SENJA_09 merah 280 ms. VO3 mengalir (lf 0-196).
    const mx: [number, number] = pathAt([[0, 0.9, 9.6], [100, 0.9, 8.8], [201, 0.9, 9.6]], lf);
    return {
      ...B,
      people: [
        teenraka([-0.5, 0, 8.2], {
          ry: 180, view: 'back', ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-1.3, 1.1, 7.35],
        }),
        ayahgame([mx[0], 0, mx[1]], {
          ry: 180, view: 'back', ...seq(lf, [[0, 'idle', 'neutral']]), pace: 0.3, gaze: [0.9, 0.3, 8.0],
        }),
      ],
      fx: { ...NOFX, ping: lf >= 60, mop: true },
    };
  }
  if (name === 's4b') {
    // PETUNJUK (2): Raka ke kasir untuk bayar. Mbak Kasir (lf 0-53):
    // "Udah dibayar, Dek. Kayak biasa." Raka bingung sebentar, lalu cuek.
    return {
      ...B,
      people: [
        teenraka([1.9, 0, 8.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [30, 'idle', 'neutral']]), gaze: [1.9, 1.2, 7.0],
        }),
        mbakkasir([1.9, 0, 7.0], {
          ry: 0, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf >= 0 && lf < 54, gaze: [1.9, 1.2, 8.6],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's5a') {
    // MISDIRECT 2 (1): close-up chat. SENJA_09: "sdh makan?" lalu
    // "jgn pulang kemaleman." Bayu berbisik (lf 0-74): "Hati-hati, Ka.
    // Penipu suka sok perhatian dulu."
    return {
      ...B,
      people: [
        teenraka([-0.5, 0, 8.2], {
          ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-1.3, 1.1, 7.35],
        }),
        bayu([-1.6, 0, 8.6], {
          ry: 0, ...seq(lf, [[0, 'talk', 'worried']]), talk: lf >= 0 && lf < 75, gaze: [-0.5, 1.2, 8.2],
        }),
      ],
      fx: { ...NOFX, title: lf >= 30 ? 'PENIPU? STALKER?' : null, chatA: true },
    };
  }
  if (name === 's5b') {
    // MISDIRECT 2 (2): Raka mengerutkan dahi, mengetik: "Kamu siapa sih?
    // Mau minta akun gue ya?" Tiga titik mengetik muncul, hilang, muncul lagi.
    // VO4 mengalir (lf 0-169).
    return {
      ...B,
      people: [teenraka([-0.5, 0, 8.2], {
        ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-1.3, 1.1, 7.35],
      })],
      fx: { ...NOFX, chatB: true, dots: lf >= 100 },
    };
  }
  if (name === 's6') {
    // KONFLIK: Raka sengaja menolak undangan. "TOLAK." "TOLAK." Kotak undangan
    // terus muncul, lalu berhenti. Ksatria jingga berdiri diam di lobi game,
    // lalu mengetik: "maaf. ayah cuma kangen." TANPA AUDIO — hening total.
    // Headset Raka melorot (visual: Raka menunduk, ekspresi membeku).
    return {
      ...B,
      people: [
        teenraka([-0.5, 0, 8.2], {
          ry: 180, view: 'back', ...seq(lf, [[0, 'idle', 'surprised'], [40, 'idle', 'sad']]), gaze: [-1.3, 1.1, 7.35],
        }),
        senja([0.9, 0, 8.2], {
          ry: 180, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-0.5, 1.2, 8.2],
        }),
      ],
      fx: { ...NOFX, tolak: lf < 40, maaf: lf >= 40, shield: true },
    };
  }
  if (name === 's7') {
    // TWIST PERTAMA: close-up wajah Raka, layar memantul di matanya. Kamera
    // zoom ke perisai ksatria jingga: gambar perahu kecil, sama persis dengan
    // logo di seragam Ayah di foto. VO5 mengalir (lf 0-151). Balasan muncul:
    // "kalau di kapal, kita bisa ketemu di sini."
    return {
      ...B,
      people: [
        teenraka([-0.5, 0, 8.2], {
          ry: 0, ...seq(lf, [[0, 'idle', 'surprised'], [80, 'idle', 'sad']]), gaze: [0.6, 1.2, 7.4],
        }),
        senja([0.6, 0, 7.4], {
          ry: 0, ...seq(lf, [[0, 'present', 'neutral']]), gaze: [-0.5, 1.2, 8.2],
        }),
      ],
      fx: { ...NOFX, reply: lf >= 100, shield: true },
    };
  }
  if (name === 's8a') {
    // TWIST KEDUA (1): lorong belakang. Raka mendorong pintu ruang belakang.
    // Petugas kebersihan duduk di depan komputer tua (PUNGGUNG — wajah belum
    // terlihat), pel bersandar di meja, layar menampilkan ksatria jingga.
    // Ayah clip 1 (lf 0-124) terdengar dari balik punggung — ia bicara sambil
    // masih membelakangi Raka, lalu menoleh di s8b.
    const rx: [number, number] = pathAt([[0, 13.2, 10.0], [60, 13.6, 9.0], [129, 13.6, 9.0]], lf);
    return {
      ...B,
      people: [
        darso([14.5, 0, 8.0], {
          ry: 180, view: 'back', ...seq(lf, [[0, 'idle', 'sad']]), talk: lf >= 0 && lf < 125, gaze: [14.5, 1.1, 7.35],
        }),
        teenraka([rx[0], 0, rx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'worried'], [60, 'idle', 'surprised']]), pace: 0.8, gaze: [14.5, 1.2, 8.0],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's8b') {
    // TWIST KEDUA (2): Ayah menoleh — wajah terungkap (darso, tanpa topi).
    // Jam tangan karet hitam. Ayah clip 2 (lf 0-143): "Jadi Ayah kerja di
    // sini. Biar bisa bayarin main kamu dan nemenin kamu tiap malam."
    // Ping 280 ms: komputer paling rusak di game center.
    return {
      ...B,
      people: [
        darso([14.5, 0, 8.0], {
          ry: 0, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 0 && lf < 144, gaze: [13.5, 1.2, 8.6],
        }),
        teenraka([13.5, 0, 8.6], {
          ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [14.5, 1.2, 8.0],
        }),
      ],
      fx: { ...NOFX, ping: lf >= 60 },
    };
  }
  if (name === 's9a') {
    // RESOLUSI (1): Raka menyeret kursi dari bilik 9, duduk tepat di sebelah
    // Ayah. Raka (lf 0-79): "Pa, mulai sekarang mabarnya sebelahan aja."
    const rx: [number, number] = pathAt([[0, 13.0, 9.8], [40, 14.6, 8.6], [83, 15.3, 8.2]], lf);
    return {
      ...B,
      people: [
        teenraka([rx[0], 0, rx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'happy'], [40, 'idle', 'happy']]), pace: 0.7,
          talk: lf >= 0 && lf < 80, gaze: [14.5, 1.2, 8.0],
        }),
        darso([14.5, 0, 8.0], {
          ry: 180, view: 'back', ...seq(lf, [[0, 'idle', 'happy']]), gaze: [14.5, 1.1, 7.35],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's9b') {
    // RESOLUSI (2): duduk sebelahan, mabar bareng. Satu headset dibagi dua
    // (batasan rig — headset tidak dirender; kedekatan + VO yang menyampaikan).
    // VO6 mengalir ke s10 (lf 0-183).
    return {
      ...B,
      people: [
        darso([14.5, 0, 8.0], {
          ry: 180, view: 'back', sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [14.5, 1.1, 7.35],
        }),
        teenraka([15.3, 0, 8.2], {
          ry: 180, view: 'back', sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [14.5, 1.1, 7.35],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  // s10 — penutup + CTA: "13 TAHUN KEMUDIAN". Raka dewasa membuka akun game
  // lamanya; SENJA_09 masih ada, status "online", ping hijau. Di ruang tamu
  // sebelah, Ayah beruban melambai sambil memegang ponsel. VO6 mengalir
  // sampai 58.19; CTA teks layar.
  return {
    ...B,
    people: [
      raka([14.0, 0, 7.8], {
        ry: 0, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [14.0, 1.0, 8.6],
      }),
      darso([15.6, 0, 8.6], {
        ry: 0, ...seq(lf, [[0, 'present', 'happy']]), gaze: [14.0, 1.2, 7.8],
      }),
    ],
    fx: { ...NOFX, title: lf < 60 ? '13 TAHUN KEMUDIAN' : null, monthTitle: true, cta: lf >= 60, phone: true },
  };
};
