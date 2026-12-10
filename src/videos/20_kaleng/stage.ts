// "Kaleng Goceng Dimas" — staging (10 adegan / 11 beat, 60 detik).
// Naskah #9 Gen Z (verbatim: 20_kaleng-script.md).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// SEKOLAH (offset x 0, INTERIOR centre [0, 7]): s1 kantin, s5 kelas,
//   s7 kelas Jumat pagi, s8a surat di dasar kaleng (CU di kelas).
// RUMAH (offset x -14, TERBUKA): s2 rumah pagi, s4 gang depan rumah,
//   s6 kamar Raka, s8b kilas balik sepia (gang), s9 rumah sore.
// KONTER (offset x +14, TERBUKA): s3 konter pulsa neon ungu-hijau.
//
// BATASAN NASKAH (wajib): jangan tampilkan apa yang Dimas beli di konter
// (kamera terhalang — Dimas membelakangi kamera saat transaksi, view 'back').
// Raka TIDAK PERNAH menatap kamera. Kilas balik s8b memakai TOD golden (sepia).
// CATATAN: s2 Dimas dipindah ke depan pintu rumah (satu beat, satu ruang —
// naskah menempatkannya "di sekolah"; VO tetap). Dimas memeluk tas selempang
// erat saat dibentak (s5) = prop tas di SetAfter.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const CAN_TIN: V3 = [-0.2, 1.0, 8.0]; // kaleng biskuit penyok s7/s10 (di tengah meja, DI ATAS meja z 8.0 — dulu x -0.6 z 7.2, tersembunyi di balik Dimas)
export const GOCENG: V3 = [0.3, 1.0, 7.4];   // lipatan goceng segitiga s1
export const LETTER_CAN: V3 = [0.0, 1.0, 7.2]; // surat di dasar kaleng s8a
export const FORM_KARYA: V3 = [-1.6, 1.4, 6.6]; // formulir karyawisata s5
export const PHONE_GAME: V3 = [-14.2, 1.2, 7.2]; // HP game "GACHA SPESIAL!" s6
export const COUNTER_TOPUP: V3 = [15.2, 0, 6.4]; // counter konter s3

const teenraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const dimas = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'dimas', p, ...o } as PersonP);
const ibu = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'ibucuci', p, ...o } as PersonP);
const seno = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'pakguru', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    gocengHand: boolean; canTin: boolean; letterCan: boolean; phoneGame: boolean;
    bagHug: boolean; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  gocengHand: false, canTin: false, letterCan: false, phoneGame: false,
  bagHug: false, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 12, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: depan kantin siang ramai. Close-up tangan Dimas menengadah; tangan
    // Raka menaruh goceng lipat segitiga. Raka memutar bola mata, pasrah.
    // VO1 (0-5.25). Judul muncul lf>=40.
    return {
      ...B,
      people: [
        dimas([-0.6, 0, 7.4], {
          ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [0.5, 1.2, 7.4],
        }),
        teenraka([0.5, 0, 7.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'tired'], [60, 'present', 'tired']]), gaze: [-0.6, 1.0, 7.4],
        }),
      ],
      fx: { ...NOFX, title: lf >= 40 ? '120 HARI. NGGAK PERNAH DIBALIKIN.' : null, gocengHand: true },
    };
  }
  if (name === 's2') {
    // LATAR: rumah kontrakan pagi. Ibu menyerahkan sepuluh ribu, tangan merah
    // basah (lf 0-29). Raka mengangguk sambil melirik HP (notifikasi gacha).
    // Dimas menepuk dahi dua kali, nyengir (lf 33-121).
    // VO2 mengalir (lf 126-246).
    return {
      ...B,
      people: [
        ibu([-15.6, 0, 6.6], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy'], [30, 'idle', 'happy']]),
          talk: lf >= 0 && lf < 30, gaze: [-14.4, 1.2, 7.6],
        }),
        teenraka([-14.4, 0, 7.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [30, 'idle', 'happy']]), gaze: [-15.6, 1.2, 6.6],
        }),
        dimas([-13.2, 0, 7.8], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [33, 'talk', 'happy']]),
          talk: lf >= 33 && lf < 122, gaze: [-14.4, 1.2, 7.6],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's3') {
    // MISDIRECT 1: konter pulsa sore, dari seberang jalan. Dimas masuk konter,
    // mengeluarkan lipatan goceng segitiga — MEMBELAKANGI kamera (view 'back',
    // jangan tampilkan apa yang dibeli). Raka mengintip dari seberang,
    // rahang mengeras. VO3 mengalir.
    return {
      ...B,
      people: [
        dimas([15.0, 0, 6.6], {
          ry: 0, view: 'back', ...seq(lf, [[0, 'walk', 'neutral'], [40, 'present', 'neutral']]),
          pace: 0.6, gaze: [15.2, 1.2, 6.4],
        }),
        teenraka([12.8, 0, 8.2], {
          ry: 0, ...seq(lf, [[0, 'idle', 'angry']]), gaze: [15.0, 1.2, 6.6],
        }),
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'DIMANFAATIN SAHABAT SENDIRI?' : null },
    };
  }
  if (name === 's4') {
    // PETUNJUK: gang depan rumah sore. Raka pulang lebih awal; dari ujung gang
    // ia melihat Dimas di pintu rumah bicara dengan Ibu. Dimas: "Siap, Bu.
    // Aman." (lf 0-39). Dimas melihat Raka, kaget, lalu kabur. Di tangan Ibu:
    // lipatan goceng segitiga (2 detik, SetAfter).
    const dx: [number, number] = pathAt([[0, -15.2, 6.8], [40, -15.2, 6.8], [100, -16.6, 6.2], [156, -16.6, 6.2]], lf); // diam sampai lf 40 (selesai bicara), baru kabur ke kiri
    // Raka BERDIRI DIAM di ujung gang sepanjang beat (menonton dari jauh, sesuai
    // naskah) — jalan kaki melintasi garis pandang Ibu memicu OCCL s4 (passing).
    return {
      ...B,
      people: [
        dimas([dx[0], 0, dx[1]], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [39, 'walk', 'worried']]),
          pace: 0.8, talk: lf >= 0 && lf < 40, gaze: [-13.6, 1.2, 6.6],
        }),
        ibu([-12.8, 0, 6.4], { // geser kanan (x -12.8) supaya tak tertutup Raka di akhir beat — OCCL s4
          ry: 0, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [dx[0], 1.2, dx[1]],
        }),
        teenraka([-13.0, 0, 9.0], {
          ry: 0, ...seq(lf, [[0, 'idle', 'worried'], [80, 'idle', 'angry']]), gaze: [dx[0], 1.2, dx[1]],
        }),
      ],
      fx: { ...NOFX, gocengHand: lf < 60 },
    };
  }
  if (name === 's5') {
    // KONFLIK: kelas pagi. Pak Guru Seno membagikan formulir karyawisata
    // (lf 0-92). Raka melipat formulir ke kolong meja. VO5 (lf 94-196).
    // Dimas menepuk dahi dua kali; Raka membanting tangannya:
    // "Nggak ada lagi! Lo itu benalu, Dim!" (lf 200-266). Dimas menunduk,
    // memeluk tas selempangnya erat (bagHug).
    return {
      ...B,
      people: [
        seno([-1.6, 0, 6.4], {
          ry: 0, ...seq(lf, [[0, 'present', 'neutral'], [20, 'talk', 'neutral']]),
          talk: lf >= 0 && lf < 93, gaze: [-0.9, 1.2, 7.4],
        }),
        teenraka([-0.9, 0, 7.4], {
          ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [196, 'idle', 'angry'], [200, 'talk', 'angry']]),
          talk: lf >= 200 && lf < 267, gaze: [0.3, 1.2, 7.4],
        }),
        dimas([0.3, 0, 7.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [196, 'idle', 'sad']]), gaze: [-0.9, 1.2, 7.4],
        }),
      ],
      fx: { ...NOFX, bagHug: lf >= 200 },
    };
  }
  if (name === 's6') {
    // JEDA: kamar Raka malam. Raka berbaring, HP di wajah, saldo Diamond 0.
    // Dari dapur terdengar Ibu batuk sambil menyetrika. VO6 mengalir.
    return {
      ...B,
      people: [teenraka([-14.2, 0, 7.6], {
        ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'tired']]), gaze: [-14.2, 1.2, 7.2],
      })],
      fx: { ...NOFX, phoneGame: true },
    };
  }
  if (name === 's7') {
    // TWIST PERTAMA: kelas Jumat pagi. Dimas meletakkan kaleng biskuit penyok
    // di meja Raka. Raka membuka: ratusan goceng segitiga + kuitansi
    // "SETOR TABUNGAN". Dimas: "Gue nggak top up..." (lf 0-144, seluruh beat).
    // Judul "DIA NGGAK PERNAH NGAMBIL." lf>=80.
    return {
      ...B,
      people: [
        dimas([-0.9, 0, 7.4], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy'], [20, 'talk', 'happy']]),
          talk: lf >= 0 && lf < 143, gaze: [0.5, 1.2, 7.4],
        }),
        teenraka([0.5, 0, 7.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [60, 'idle', 'sad']]), gaze: [-0.9, 1.2, 7.4],
        }),
      ],
      fx: { ...NOFX, title: lf >= 80 ? 'DIA NGGAK PERNAH NGAMBIL.' : null, canTin: true },
    };
  }
  if (name === 's8a') {
    // TWIST KEDUA (1): close-up surat di dasar kaleng, tulisan tangan miring.
    // Dibacakan suara Ibu (Aria, tanpa Ibu visual — suara surat). Raka menatap
    // surat, lalu kamera turun ke tumpukan uang lusuh berbau sabun.
    return {
      ...B,
      people: [teenraka([0.5, 0, 7.6], {
        ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [100, 'idle', 'sad']]), gaze: [0.0, 1.0, 7.2],
      })],
      fx: { ...NOFX, letterCan: true },
    };
  }
  if (name === 's8b') {
    // TWIST KEDUA (2): KILAS BALIK SEPIA (TOD golden). Gang depan rumah: Ibu
    // memberi Dimas lipatan goceng di pintu, menyelipkan uang upah setrikanya.
    // Dimas: "Separuhnya dari Ibu lo, Ka..." (lf 0-97). VO8 mengalir (lf 99-317).
    return {
      ...B,
      people: [
        ibu([-13.6, 0, 6.6], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy'], [60, 'idle', 'happy']]), gaze: [-15.0, 1.2, 7.2],
        }),
        dimas([-15.0, 0, 7.2], {
          ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [20, 'talk', 'sad']]),
          talk: lf >= 0 && lf < 98, gaze: [-13.6, 1.2, 6.6],
        }),
      ],
      fx: { ...NOFX, gocengHand: lf < 100 },
    };
  }
  if (name === 's9') {
    // RESOLUSI: rumah kontrakan sore. Raka memeluk Ibu dari belakang yang
    // sedang menyetrika. HP Raka: game dihapus. Dimas di pintu, nyengir,
    // menepuk dahi dua kali. Dimas: "Pinjem goceng dong." (lf 0-38).
    // Raka: "Buat kaleng kita berdua." (lf 55-94). Judul "SEPULANG SEKOLAH" lf<60.
    return {
      ...B,
      people: [
        ibu([-14.8, 0, 7.0], {
          ry: 0, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-13.6, 1.2, 7.8],
        }),
        teenraka([-14.0, 0, 7.6], { // di samping Ibu (bukan tepat di belakangnya — OCCL s9)
          ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [55, 'talk', 'happy']]),
          talk: lf >= 55 && lf < 95, gaze: [-13.6, 1.2, 7.8],
        }),
        dimas([-13.2, 0, 7.8], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [20, 'talk', 'happy']]),
          talk: lf >= 0 && lf < 39, gaze: [-14.8, 1.2, 7.0],
        }),
      ],
      fx: { ...NOFX, title: lf < 60 ? 'SEPULANG SEKOLAH' : null, canTin: true },
    };
  }
  // s10 — penutup + CTA: close-up kaleng biskuit, label baru "TABUNGAN BERDUA".
  // Selembar goceng segitiga jatuh ke dalam. "Cring" terakhir, lalu hening.
  return {
    ...B,
    people: [],
    fx: { ...NOFX, canTin: true, cta: true },
  };
};
