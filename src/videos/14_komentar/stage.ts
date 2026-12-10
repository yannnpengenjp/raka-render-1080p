// "Komentar Pertama" — staging (10 adegan / 14 beat, 60 detik).
// Naskah Gen Z #003 (verbatim: 14_komentar-script.md).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
// NARATOR = Raka REMAJA (semua VO qvd_00173) — BUKAN Raka dewasa/Miles.
//
// RUANG:
// KAMAR (offset x 0, INTERIOR centre [0, 7]): kamar Raka malam, ranjang
// [0.3, 8.4] (BUKAN solid — tempat duduk), meja, ponsel bercasing hitam.
// KELAS (offset x -14, TERBUKA): kelas SMP + kantin, papan tulis, bangku.
// RUANG (offset x +14, TERBUKA): ruang keluarga + kamar Mila, sofa (BUKAN
// solid), tablet biru stiker bintang kuning, lampu tidur berbentuk bintang.
// s10 "video tari Nayla" memakai KAMAR (close-up layar).
//
// BATASAN NASKAH (wajib): JANGAN tampilkan tablet Mila dari dekat sebelum
// adegan 8; stiker bintang di adegan 4 hanya 2 detik (kartu kecil, lf pendek).
// Raka TIDAK PERNAH menatap kamera. Rig tidak punya pose berlutut — "berlutut,
// memeluk Mila" = duduk berdampingan (pola jam s5b).
// Raka adalah korban SEKALIGUS pelaku — jangan bocorkan sebelum s7.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const BED_POS: V3 = [0.3, 0, 8.4];      // ranjang kamar Raka
export const DESK_KAMAR: V3 = [1.6, 0, 7.2];   // meja kamar
export const SOFA_POS: V3 = [15.2, 0, 8.6];    // sofa ruang keluarga / ranjang Mila
export const STAR_LAMP: V3 = [15.2, 2.0, 5.34];// lampu tidur berbentuk bintang
export const SETTINGS_CARD: V3 = [0.3, 1.1, 7.6]; // kartu pengaturan akun (CU s7)
export const VIDEO_CARD: V3 = [0.3, 0.85, 7.6];    // kartu video tari Nayla (CU s10)

const teenraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const mila = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'mila', p, ...o } as PersonP);
const bima15 = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'bima15', p, ...o } as PersonP);
const nayla = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'nayla', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    comment: boolean; avatar: boolean; thumbs: boolean; sticker: boolean;
    settings: boolean; tablet: boolean; tabletKid: boolean; video: boolean; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  comment: false, avatar: false, thumbs: false, sticker: false,
  settings: false, tablet: false, tabletKid: false, video: false, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 19, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: kamar malam, hanya cahaya layar ponsel. Video Raka baru terunggah,
    // "0 suka". Dalam satu detik muncul komentar pertama dari akun tanpa nama,
    // avatar abu-abu berbintang kuning: "skip aja, beban FYP bgt bgt".
    // VO1 (lf 0-178). Raka menggigit ujung ibu jari, mata menyipit.
    return {
      ...B,
      people: [teenraka([0.3, 0, 8.4], {
        ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.3, 1.0, 8.0],
      })],
      fx: { ...NOFX, title: lf >= 40 ? 'SIAPA DIA?' : null, comment: true, avatar: true },
    };
  }
  if (name === 's2') {
    // LATAR: montase tiga video Raka (main gitar, masak mi, joget kecil).
    // Tiap video, komentar yang sama di urutan teratas. Raka menghapus satu
    // video, lalu membenamkan wajah ke bantal. VO2 (lf 0-107).
    return {
      ...B,
      people: [teenraka([0.3, 0, 8.4], {
        ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad'], [60, 'idle', 'tired']]), gaze: [0.3, 1.0, 8.0],
      })],
      fx: { ...NOFX, title: lf >= 40 ? '17 VIDEO DIHAPUS' : null, thumbs: true, comment: true },
    };
  }
  if (name === 's3') {
    // MISDIRECT 1: kelas SMP pagi. Bima di bangku belakang tertawa keras
    // menatap ponsel, lalu melirik Raka dengan senyum miring.
    // Bima (lf 0-87): "Eh, Rak. Kontenmu kok hilang semua? Malu, ya?"
    // Nayla menunduk, memainkan gantungan sepatu balet di tasnya.
    return {
      ...B,
      people: [
        bima15([-13.2, 0, 8.0], {
          ry: 0, ...seq(lf, [[0, 'present', 'smug'], [20, 'talk', 'smug']]),
          talk: lf >= 0 && lf < 88, gaze: [-14.6, 1.2, 8.8],
        }),
        teenraka([-14.6, 0, 8.8], {
          ry: 0, ...seq(lf, [[0, 'idle', 'angry']]), gaze: [-13.2, 1.2, 8.0],
        }),
        nayla([-15.2, 0, 7.4], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-15.2, 0.8, 7.4],
        }),
      ],
      fx: { ...NOFX, title: lf >= 30 ? 'PASTI DIA.' : null },
    };
  }
  if (name === 's4a') {
    // PETUNJUK (1): ruang keluarga malam. Raka lewat sambil menatap ponsel.
    // Di sofa, Mila mengetik di tablet biru, wajahnya diterangi layar.
    // Ibu (dari dapur, HANYA SUARA — tanpa person): "Mila, jam tujuh tabletnya
    // dikembalikan, ya!" (lf 0-73).
    const rx: [number, number] = pathAt([[0, 13.0, 10.2], [77, 12.2, 9.4]], lf);
    return {
      ...B,
      people: [
        mila([15.2, 0, 8.6], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [15.2, 1.0, 8.4],
        }),
        teenraka([rx[0], 0, rx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'neutral']]), pace: 0.9, gaze: [15.2, 1.0, 8.6],
        }),
      ],
      fx: { ...NOFX, tablet: true },
    };
  }
  if (name === 's4b') {
    // PETUNJUK (2): kamera sempat menangkap (2 detik) stiker bintang kuning di
    // pojok casing tablet. Mila cepat-cepat membalik tablet saat Raka lewat.
    // VO3 mengalir (lf 0-146). Stiker hanya tampil lf 0-60 (2 detik).
    return {
      ...B,
      people: [
        mila([15.2, 0, 8.6], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'surprised'], [40, 'idle', 'worried']]), gaze: [12.2, 1.2, 9.4],
        }),
        teenraka([12.2, 0, 9.4], {
          ry: 0, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [15.2, 1.0, 8.6],
        }),
      ],
      fx: { ...NOFX, tablet: true, sticker: lf < 60 },
    };
  }
  if (name === 's5a') {
    // MISDIRECT 2 (1): kantin sekolah siang. Raka berdiri di depan meja Bima,
    // ponsel teracung, kelas mulai berkerumun.
    // Raka (lf 0-99): "Ngaku aja! Kamu kan yang tiap malam komen 'beban FYP'?"
    return {
      ...B,
      people: [
        teenraka([-14.8, 0, 9.0], {
          ry: 0, ...seq(lf, [[0, 'talk', 'angry']]), talk: lf >= 0 && lf < 100, gaze: [-13.0, 1.2, 8.2],
        }),
        bima15([-13.0, 0, 8.2], {
          ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-14.8, 1.2, 9.0],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's5b') {
    // MISDIRECT 2 (2): Bima bengong, lalu menyodorkan ponselnya sendiri: layar
    // penuh gim, riwayat komentar kosong.
    // Bima (lf 0-49): "Aku bahkan nggak follow kamu, Rak."
    return {
      ...B,
      people: [
        bima15([-13.0, 0, 8.2], {
          ry: 0, ...seq(lf, [[0, 'talk', 'surprised']]), talk: lf >= 0 && lf < 50, gaze: [-14.8, 1.2, 9.0],
        }),
        teenraka([-14.8, 0, 9.0], {
          ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-13.0, 1.2, 8.2],
        }),
      ],
      fx: { ...NOFX, title: lf >= 20 ? 'SALAH ORANG?' : null },
    };
  }
  if (name === 's6') {
    // KONFLIK: kamar Raka malam, hujan di jendela. Raka menelusuri profil akun
    // anonim itu, menggulir ke paling bawah. Komentar lama setahun lalu, di
    // video tari balet Nayla: "skip aja, beban FYP bgt bgt".
    // VO4 (lf 0-124). Musik berhenti total, hanya hujan.
    return {
      ...B,
      people: [teenraka([0.3, 0, 8.4], {
        ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'worried'], [60, 'idle', 'surprised']]), gaze: [0.3, 1.0, 8.0],
      })],
      fx: { ...NOFX, comment: true, avatar: true },
    };
  }
  if (name === 's7') {
    // TWIST PERTAMA: close-up layar: halaman pengaturan akun, tanggal dibuat,
    // email terdaftar: email lama Raka sendiri. Flashback (warna kusam): Raka
    // setahun lalu mengetik komentar itu di video Nayla menari, lalu "kirim".
    // Insert: Nayla di panggung kelas yang kosong, tak pernah menari lagi.
    // VO5 (lf 0-211).
    return {
      ...B,
      people: [
        teenraka([-1.2, 0, 8.6], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [0.3, 0.8, 8.0],
        }),
        nayla([2.8, 0, 8.0], {
          ry: 0, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [2.8, 0.8, 8.0],
        }),
      ],
      fx: { ...NOFX, settings: true },
    };
  }
  if (name === 's8a') {
    // TWIST KEDUA (1): kamar Mila, lampu tidur berbentuk bintang. Raka membuka
    // pintu pelan. Mila tertidur memeluk tablet biru. Layar masih menyala: akun
    // anonim masuk otomatis, tersimpan dari dulu. Mila terbangun, panik.
    // Mila (lf 0-178): "Maaf, Kak. Aku lihat Kakak dulu nulis gitu, terus
    // temen-temen Kakak ketawa. Aku cuma mau keren... kayak Kakak."
    const rx: [number, number] = pathAt([[0, 13.4, 10.4], [60, 13.4, 9.6], [183, 13.4, 9.6]], lf);
    return {
      ...B,
      people: [
        mila([15.2, 0, 8.6], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'closed'], [60, 'idle', 'surprised'], [90, 'talk', 'sad']]),
          talk: lf >= 0 && lf < 179, gaze: [13.4, 1.2, 9.6],
        }),
        teenraka([rx[0], 0, rx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'surprised'], [60, 'idle', 'surprised']]), pace: 0.8, gaze: [15.2, 1.2, 8.6],
        }),
      ],
      fx: { ...NOFX, tablet: true },
    };
  }
  if (name === 's8b') {
    // TWIST KEDUA (2): kamera turun ke layar: kalimat yang sama juga Mila kirim
    // ke video teman sekelasnya, seorang anak kecil yang menangis di videonya.
    // VO6 (lf 0-175). Raka berlutut, memeluk Mila erat (batasan rig: duduk
    // berdampingan).
    return {
      ...B,
      people: [
        teenraka([14.4, 0, 9.0], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [15.2, 1.2, 8.6],
        }),
        mila([15.2, 0, 8.6], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [14.4, 1.2, 9.0],
        }),
      ],
      fx: { ...NOFX, tabletKid: true },
    };
  }
  if (name === 's9a') {
    // RESOLUSI (1): depan kelas, pagi cerah. Raka menghampiri Nayla,
    // membungkuk dalam, menunjukkan ponsel: akun lama itu sudah dihapus
    // permanen. Raka (lf 0-93): "Itu aku, Nay. Maaf. Kamu nggak pernah jadi
    // beban."
    return {
      ...B,
      people: [
        teenraka([-13.8, 0, 8.6], {
          ry: 0, ...seq(lf, [[0, 'present', 'sad']]), talk: lf >= 0 && lf < 94, gaze: [-13.0, 1.2, 8.0],
        }),
        nayla([-13.0, 0, 8.0], {
          ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [60, 'idle', 'smirk']]), gaze: [-13.8, 1.2, 8.6],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's9b') {
    // RESOLUSI (2): Nayla terdiam lama, lalu pelan-pelan menyentuh gantungan
    // sepatu balet di tasnya, tersenyum tipis. VO7 mengalir ke s10 (lf 0-128).
    return {
      ...B,
      people: [
        teenraka([-13.8, 0, 8.6], {
          ry: 0, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-13.0, 1.2, 8.0],
        }),
        nayla([-13.0, 0, 8.0], {
          ry: 0, ...seq(lf, [[0, 'idle', 'smirk']]), gaze: [-13.8, 1.2, 8.6],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  // s10 — penutup + CTA: close-up layar video tari Nayla yang baru diunggah.
  // Komentar pertama dari akun Raka: "Kamu keren banget. Lanjut, ya."
  // VO7 mengalir sampai 57.24.
  return {
    ...B,
    people: [],
    fx: { ...NOFX, video: true, cta: lf >= 60 },
  };
};
