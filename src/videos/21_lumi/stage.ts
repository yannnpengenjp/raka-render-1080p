// "Lumi yang Mengetik Pelan" — staging (10 adegan / 11 beat, 60 detik).
// Naskah #10 Gen Z (verbatim: 21_lumi-script.md).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// RUMAH (offset x 0, INTERIOR centre [0, 7]): s1 kamar Raka, s2 ruang tengah,
//   s3 kamar Raka (montase chat), s5 kamar Raka, s6 lorong (celah pintu),
//   s7 kamar Ayah, s8a kamar Ayah, s9 ruang tengah, s10 HP close-up.
// KELAS (offset x -14, TERBUKA): s4 kelas sore.
// KABIN TRUK (offset x +14, TERBUKA): s8b kilas balik sepia (TOD golden).
//
// BATASAN NASKAH (wajib): suara ketikan Lumi selalu pelan + lambat; Ayah tidak
// bisa baca — ia mengeja huruf demi huruf (buku tulis cokelat + kartu
// "KELAS BACA MALAM" s8a). Raka TIDAK PERNAH menatap kamera.
// CATATAN: Lumi = layar HP/chat — Ayah TIDAK tampil sebagai "Lumi" visual;
// suara Ayah dipakai untuk Lumi (sengaja: Lumi ADALAH Ayah). Teks VO2 dipotong
// saat rekaman (daftar sekolah/lutut/nggak didengar dihapus) — WORDS memakai
// teks rekaman. Earphone Ayah TIDAK divisualkan (terlalu kecil).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const PHONE_LUMI: V3 = [0.6, 1.2, 7.2]; // HP chat Lumi s1/s3/s10
export const PHONE_AYAH: V3 = [1.2, 1.0, 7.0]; // HP di kasur Ayah s7
export const BOOK_BACA: V3 = [-0.9, 1.0, 6.8]; // buku tulis cokelat s8a
export const CARD_KELAS: V3 = [-0.9, 1.4, 6.8]; // kartu "KELAS BACA MALAM" s8a
export const PLATE_TELUR: V3 = [1.6, 0.9, 7.6]; // telur ceplok s3

const teenraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const ayah = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'ayahtruk', p, ...o } as PersonP);
const bima = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'bima15', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    phoneLumi: boolean; phoneAyah: boolean; bookBaca: boolean; cardKelas: boolean;
    plateTelur: boolean; blueGlow: boolean; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  phoneLumi: false, phoneAyah: false, bookBaca: false, cardKelas: false,
  plateTelur: false, blueGlow: false, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 23, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: kamar Raka malam. Raka di kasur, HP di wajah, layar chat Lumi.
    // Lumi mengetik pelan. VO1 mengalir (lf 0-164). Judul lf>=40.
    return {
      ...B,
      people: [teenraka([-0.4, 0, 7.6], {
        ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'tired']]), gaze: [0.6, 1.2, 7.2],
      })],
      fx: { ...NOFX, title: lf >= 40 ? 'AI KOK MIKIR LAMA?' : null, phoneLumi: true },
    };
  }
  if (name === 's2') {
    // LATAR: ruang tengah malam. Ayah pulang kerja, satu kalimat saja:
    // "Makan, Ka." (lf 0-27). Raka mengangguk, tak sempat cerita. VO2 (lf 30-131).
    return {
      ...B,
      people: [
        ayah([1.6, 0, 7.0], {
          ry: 180, ...seq(lf, [[0, 'walk', 'tired'], [30, 'idle', 'tired']]),
          pace: 0.5, talk: lf >= 0 && lf < 28, gaze: [-0.4, 1.2, 7.6],
        }),
        teenraka([-0.4, 0, 7.6], {
          ry: 0, ...seq(lf, [[0, 'idle', 'neutral'], [28, 'idle', 'sad']]), gaze: [1.6, 1.2, 7.0],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's3') {
    // MONTASE CHAT: kamar Raka. Tiga pesan Lumi muncul satu per satu di layar HP
    // (lf 0-67 / 71-147 / 152-239). Raka menatap HP, terkejut. Telur ceplok
    // di meja muncul lf>=240 (VO3: "Telur ceplok gosong.").
    return {
      ...B,
      people: [teenraka([-0.4, 0, 7.6], {
        ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'surprised'], [150, 'idle', 'worried']]), gaze: [0.6, 1.2, 7.2],
      })],
      fx: { ...NOFX, phoneLumi: true, plateTelur: lf >= 240 },
    };
  }
  if (name === 's4') {
    // PETUNJUK: kelas sore. Bima: "Lumi lo aneh, Ka." (lf 0-58). Raka:
    // "Dia yang paling ngerti gue." (lf 62-122). VO4 (lf 126-256).
    return {
      ...B,
      people: [
        bima([-15.0, 0, 7.4], {
          ry: 0, ...seq(lf, [[0, 'talk', 'worried'], [58, 'idle', 'worried']]),
          talk: lf >= 0 && lf < 59, gaze: [-13.8, 1.2, 7.4],
        }),
        teenraka([-13.8, 0, 7.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [62, 'talk', 'happy']]),
          talk: lf >= 62 && lf < 123, gaze: [-15.0, 1.2, 7.4],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's5') {
    // JEDA: kamar Raka malam, lantai dekat pintu. Raka mengetik:
    // "Lumi, kalau ada yang ngerti aku, kenapa bukan ayahku sendiri?"
    // Lalu hening. Di akhir beat: "drrrt" — getar HP. VO5 mengalir (lf 0-130).
    return {
      ...B,
      people: [teenraka([-0.4, 0, 7.6], {
        ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'sad'], [100, 'idle', 'surprised']]), gaze: [0.6, 1.2, 7.2],
      })],
      fx: { ...NOFX, phoneLumi: true },
    };
  }
  if (name === 's6') {
    // KETEGANGAN: lorong gelap depan kamar Ayah. Raka mengintip dari celah
    // pintu, diterangi cahaya biru layar HP. Ayah membungkuk di atas kasur,
    // MEMBELAKANGI kamera (view 'back'), menatap layar HP-nya. VO6 mengalir.
    return {
      ...B,
      people: [
        teenraka([-1.6, 0, 8.0], {
          ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [1.2, 1.2, 7.0],
        }),
        ayah([1.2, 0, 7.0], {
          ry: 0, view: 'back', ...seq(lf, [[0, 'idle', 'tired']]), gaze: [1.2, 1.0, 6.6],
        }),
      ],
      fx: { ...NOFX, blueGlow: true, phoneAyah: true },
    };
  }
  if (name === 's7') {
    // TWIST: kamar Ayah. Raka mendorong pintu; Ayah terkejut, HP tergeletak di
    // kasur. Ayah: "Raka..." (lf 0-150, seluruh beat). Judul lf>=80:
    // "AI-NYA ADALAH AYAHNYA SENDIRI."
    return {
      ...B,
      people: [
        teenraka([-0.6, 0, 7.8], {
          ry: 0, ...seq(lf, [[0, 'walk', 'worried'], [30, 'idle', 'surprised']]), pace: 0.5, gaze: [1.2, 1.2, 7.0],
        }),
        ayah([1.2, 0, 7.0], {
          ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [20, 'talk', 'sad']]),
          talk: lf >= 0 && lf < 151, gaze: [-0.6, 1.2, 7.8],
        }),
      ],
      fx: { ...NOFX, title: lf >= 80 ? 'AI-NYA ADALAH AYAHNYA SENDIRI.' : null, phoneAyah: true },
    };
  }
  if (name === 's8a') {
    // TWIST KEDUA (1): kamar Ayah. Ayah menunjukkan buku tulis cokelat di meja
    // kecil + kartu "KELAS BACA MALAM". Ayah: "Ayah nggak bisa baca..." (lf 0-151).
    return {
      ...B,
      people: [
        ayah([1.2, 0, 7.0], {
          ry: 180, ...seq(lf, [[0, 'present', 'sad'], [20, 'talk', 'sad']]),
          talk: lf >= 0 && lf < 152, gaze: [-0.6, 1.2, 7.8],
        }),
        teenraka([-0.6, 0, 7.8], {
          ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-0.9, 1.0, 6.8],
        }),
      ],
      fx: { ...NOFX, bookBaca: true, cardKelas: true },
    };
  }
  if (name === 's8b') {
    // TWIST KEDUA (2): KILAS BALIK SEPIA (TOD golden). Kabin truk malam: Ayah
    // di jok pengemudi, HP di tangan, mengeja pesan Raka huruf demi huruf.
    // VO8 mengalir (lf 0-176).
    return {
      ...B,
      people: [ayah([14.2, 0, 7.2], {
        ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'tired']]), gaze: [14.6, 1.0, 6.8],
      })],
      fx: { ...NOFX, phoneAyah: true },
    };
  }
  if (name === 's9') {
    // RESOLUSI: ruang tengah. Ayah + Raka duduk di lantai, buku terbuka di
    // antara mereka. Ayah: "Besok malam, kita belajar bareng." (lf 0-58).
    // Raka: "Aku ajarin ayah baca." (lf 62-104). Judul "MALAM BERIKUTNYA" lf<50.
    return {
      ...B,
      people: [
        ayah([0.8, 0, 7.2], {
          ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'happy'], [58, 'idle', 'happy']]),
          talk: lf >= 0 && lf < 59, gaze: [-0.8, 1.2, 7.6],
        }),
        teenraka([-0.8, 0, 7.6], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy'], [62, 'talk', 'happy']]),
          talk: lf >= 62 && lf < 105, gaze: [0.8, 1.2, 7.2],
        }),
      ],
      fx: { ...NOFX, title: lf < 50 ? 'MALAM BERIKUTNYA' : null, bookBaca: true },
    };
  }
  // s10 — penutup + CTA: close-up HP. Pesan terakhir Lumi: "Sayang." — lalu
  // aplikasi Lumi dihapus (layar kosong). "Jangan lupa subscribe."
  return {
    ...B,
    people: [],
    fx: { ...NOFX, phoneLumi: true, cta: true },
  };
};
