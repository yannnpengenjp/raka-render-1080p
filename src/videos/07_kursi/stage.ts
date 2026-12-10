// "Kursi Nomor 13" — staging (10 adegan / 19 beat, 60 detik).
// Naskah #1 dari 10 (PDF 10 naskah, 8 Des 11:39 WIB; verbatim: kursi-nomor-13-script.md).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// KELAS (offset x -14, pola kelas kerupuk): lantai 10x7 (x -19..-9, z 5..10.5),
// dinding belakang z=5 + papan tulis [-14, 1.5, 5.06], dinding kiri x -19 BERJENDELA
// (bukaan z 8.8..10, y 1.0..2.2 — jendela tempat lengan hijau masuk, s5b), 2 meja murid
// [-16.2, 0, 8.3] (kursi 12) + [-11.2, 0, 8.3], kursi 13 [-17.8, 0, 8.6] di
// belakang-kiri dekat jendela, angka "13" di sandaran + kotak bekal hijau di atasnya.
// RUMAH (offset x +14, pola rumah surat): lantai [14, 0, 7.5], dinding z=5,
// pintu [15.5, 5.06], meja [13.3, 0, 7.6] + kursi kosong [13.3, 0, 7.0].
// KANTIN (offset x 0): lantai [0, 0, 7.5] 7x5.5, dinding z=5, kompor [-1.3, 0, 6.0],
// rak bekal hijau [1.8, 1.2, 5.15] + foto Bagas berbingkai [1.8, 1.5, 5.12] (tertutup
// kain lap sampai s7b), bangku panjang [1.2, 0, 8.2].
// TEPI SUNGAI (offset x -28): lapangan rumput pastel terbuka, tanpa dinding.
//
// BATASAN NASKAH (wajib): wajah pengirim bekal JANGAN terlihat sebelum s7 —
// misdirect hantu Dodi (s3) + lengan hijau di jendela (s5b) harus membuat penonton
// yakin ini cerita "hantu baik". Bekas luka garis di pergelangan kiri Raka kelihatan
// (s1-s2, CU s8a) dan ia usap saat gugup. Hijau = Bagas + Bu Lastri; kuning = Raka;
// resleting kuning di jaket hijau = perpaduan keduanya. Tanpa gore: kecelakaan sungai
// hanya lewat koran + flashback pastel tangan menggenggam tangan (s8c), tanpa air
// bergolak atau tubuh. Genggaman tangan dibaca lewat kedekatan + gaze (batasan rig,
// seperti pelukan surat). Kuncir dua Wulan TIDAK dirender rig (batasan kit).
// GAZE: Raka TIDAK PERNAH menatap kamera (naskah tidak meminta pengecualian).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const CHAIR13: V3 = [-17.8, 0, 8.6];    // kursi 13 (belakang-kiri, dekat jendela)
export const LUNCH_CHAIR: V3 = [-17.8, 0.54, 8.6]; // kotak bekal hijau di atas kursi 13 (pusat bekal)
export const DESK1: V3 = [-16.2, 0, 8.3];      // meja murid 1 (kursi 12)
export const DESK2: V3 = [-11.2, 0, 8.3];      // meja murid 2
export const WIN: V3 = [-19, 1.4, 9.4];         // jendela kiri kelas (lengan hijau masuk)
export const DOOR: V3 = [15.5, 0, 5.9];         // pintu rumah
export const TABLE: V3 = [13.3, 0, 7.6];        // meja makan rumah
export const RAKA_TABLE: V3 = [13.3, 0, 8.2];   // Raka duduk di meja makan
export const EMPTY_CHAIR: V3 = [13.3, 0, 7.0];  // kursi kosong seberang meja
export const STOVE: V3 = [-1.3, 0, 6.0];        // kompor kantin
export const SHELF: V3 = [1.8, 1.2, 5.15];      // rak tumpukan kotak bekal hijau
export const PHOTO: V3 = [1.8, 1.5, 5.12];      // foto Bagas berbingkai di dinding kantin
export const BENCH: V3 = [1.2, 0, 8.2];         // bangku panjang kantin (Lastri duduk)
export const LUNCH_BENCH: V3 = [0.6, 0.5, 8.2]; // bekal terisi di samping Lastri
export const PAPER: V3 = [0.9, 0.46, 8.2];       // kliping koran — tergeletak di ujung kiri bangku (CU s8a, pola kartu surat s7b)
export const BAGAS_RIVER: V3 = [-28.5, 0, 7.5]; // Bagas di tepi sungai (flashback)
export const TOD_RIVER: V3 = [-28.0, 0, 7.5];   // balita Raka di tepi sungai (0.5 m dari Bagas — genggaman terbaca)

const kid = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'kidraka', p, ...o } as PersonP);
const tod = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'todraka', p, ...o } as PersonP);
const adult = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka', p, ...o } as PersonP);
const ibu = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'ibraka', p, ...o } as PersonP);
const dodi = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'dodi', p, ...o } as PersonP);
const wulan = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'wulan', p, ...o } as PersonP);
const lastri = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'lastri', p, ...o } as PersonP);
const lastrigrey = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'lastrigrey', p, ...o } as PersonP);
const bagas = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'bagas', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    lunch: 'hidden' | 'closed' | 'open'; lunchPlace: boolean;
    steam: boolean; note: 'under' | null; arm: boolean; rain: boolean;
    scar: boolean; bandage: boolean; photoCovered: boolean;
    paper: boolean; plaque: boolean; apron: boolean;
    lightShift: boolean; flashlight: boolean; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  lunch: 'hidden' as 'hidden' | 'closed' | 'open', lunchPlace: false,
  steam: false, note: null as 'under' | null, arm: false, rain: false,
  scar: false, bandage: false, photoCovered: false,
  paper: false, plaque: false, apron: false,
  lightShift: false, flashlight: false, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: dolly-in ke kursi 13; tangan kecil Raka gemetar menyentuh tutup bekal
    // yang masih mengepulkan uap tipis. VO1 (0-5.34) mengalir ke s2a.
    return {
      ...B,
      people: [kid([-17.3, 0, 8.2], {
        ...seq(lf, [[0, 'point', 'worried']]), gaze: LUNCH_CHAIR,
      })],
      fx: { ...NOFX, title: lf >= 30 ? 'KURSI KOSONG. BEKAL SIAPA?' : null, lunch: 'closed', steam: true, scar: true },
    };
  }
  if (name === 's2a') {
    // Rumah subuh: Ibu di pintu, pamit. Dialog Ibu 5.49-8.15 (lf 75-154).
    return {
      ...B,
      people: [
        ibu(DOOR, { ry: 145, ...seq(lf, [[0, 'idle', 'sad']]), talk: lf >= 75 && lf < 155, gaze: [13.3, 0.9, 8.2] }),
        kid(RAKA_TABLE, { ry: -160, sit: true, ...seq(lf, [[0, 'idle', 'worried']]), gaze: DOOR }),
      ],
      fx: { ...NOFX, scar: true },
    };
  }
  if (name === 's2b') {
    // Raka di meja, memegangi perut lalu mengusap bekas luka. VO2 (8.30-13.08) mengalir.
    return {
      ...B,
      people: [kid(RAKA_TABLE, {
        ry: -160, sit: true, ...seq(lf, [[0, 'idle', 'worried'], [60, 'think', 'worried']]),
        gaze: EMPTY_CHAIR,
      })],
      fx: { ...NOFX, scar: true },
    };
  }
  if (name === 's3a') {
    // Kelas istirahat: Dodi berbisik dramatis dengan senter mainan, Wulan + Raka mendengar.
    // Dialog Dodi 13.23-18.38 (lf 1-155).
    return {
      ...B,
      people: [
        dodi([-15.0, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'talk', 'smug']]), talk: lf >= 1 && lf < 156, gaze: [-13.6, 1.0, 7.6] }),
        wulan([-14.3, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-15.0, 1.0, 7.6] }),
        kid([-13.6, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-15.0, 1.0, 7.6] }),
      ],
      fx: { ...NOFX, flashlight: true },
    };
  }
  if (name === 's3b') {
    // Wulan menjerit kecil; Raka melirik kursi 13 — bekal sudah tidak ada. VO3 mulai 18.53.
    return {
      ...B,
      people: [
        kid([-13.8, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'lookSide', 'surprised']]), gaze: CHAIR13 }),
        wulan([-14.4, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-13.8, 1.0, 7.6] }),
      ],
      fx: { ...NOFX, title: lf >= 15 ? 'HANTU?' : null },
    };
  }
  if (name === 's4a') {
    // Lorong ke kantin: Raka lewat (jalan -x), Bu Lastri di kompor langsung menunduk
    // dalam-dalam; rak bekal + foto tertutup lap terlihat 2 detik di latar.
    // Beat pendek (48f) — jalan cepat. Raka mulai di x 1.5 (tepat di samping rak,
    // jadi rak + foto masuk frame di awal beat). VO3 berakhir 22.45, VO4 mulai 22.60.
    const pos: [number, number] = pathAt([[0, 1.5, 8.8], [48, -2.2, 8.8]], lf);
    return {
      ...B,
      people: [
        kid([pos[0], 0, pos[1]], { ...seq(lf, [[0, 'walk', 'neutral']]), pace: 1.0, gaze: [-14, 1.2, 5.1] }),
        lastri([-1.3, 0, 6.8], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [18, 'slump', 'worried']]), gaze: [-1.3, 0.9, 6.0] }),
      ],
      fx: { ...NOFX, photoCovered: true },
    };
  }
  if (name === 's5a') {
    // Montase 1: Raka menyelipkan kertas di bawah kotak bekal ("Terima kasih, Bagas...").
    // VO4 (22.60-27.45) mengalir melewati montase.
    return {
      ...B,
      people: [kid([-17.3, 0, 8.2], { ry: 110, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: LUNCH_CHAIR })],
      fx: { ...NOFX, lunch: 'closed', note: 'under' },
    };
  }
  if (name === 's5b') {
    // Montase 2: hujan — sekilas lengan berbaju HIJAU menaruh bekal dari jendela, lalu lenyap.
    // WAJAH/BADAN pengirim TIDAK PERNAH terlihat — hanya lengan. Raka terlonjak mundur.
    return {
      ...B,
      people: [kid([-16.5, 0, 9.0], { ry: -90, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: WIN })],
      fx: { ...NOFX, lunch: 'closed', arm: true, rain: true },
    };
  }
  if (name === 's5c') {
    // Montase 3: Raka memeluk bekal, makan pelan sambil tersenyum ke kursi kosong.
    // Raka BERDIRI di samping meja (bukan duduk di belakangnya) — dari belakang meja,
    // bekal di atas meja tertutup badannya; dari depan, meja menutupi wajahnya.
    // Berdiri di samping: Raka + bekal sama-sama kelihatan. VO5 mulai 27.60 (lf 18).
    return {
      ...B,
      people: [kid([-15.4, 0, 8.9], {
        ry: 135, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-16.2, 0.8, 8.3],
      })],
      fx: { ...NOFX, lunch: 'closed' },
    };
  }
  if (name === 's6a') {
    // Konflik: kursi 13 kosong, tidak ada bekal; Raka menunggu sampai sore.
    // VO5 (27.60-30.38) di atas beat ini — bayangan jendela bergerak = hari berganti.
    return {
      ...B,
      people: [kid([-17.3, 0, 8.2], { ry: 110, ...seq(lf, [[0, 'idle', 'sad']]), gaze: CHAIR13 })],
      fx: { ...NOFX, lightShift: true },
    };
  }
  if (name === 's7a') {
    // Twist 1: kantin tutup, dapur belakang sore jingga. Lastri duduk di bangku,
    // lengan diperban, bekal terisi di sampingnya. Raka mengintip dari ambang pintu,
    // lalu mendekat pelan (jalan lf 0-60 ke [2.0, 8.6], supaya kamera grup mengencang).
    // Dialog Lastri s7a 30.53-34.68 (lf 1-125).
    const pos7a: [number, number] = pathAt([[0, 2.8, 9.2], [60, 2.0, 8.6], [126, 2.0, 8.6]], lf);
    return {
      ...B,
      people: [
        lastri(BENCH, { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), talk: lf >= 1 && lf < 126 }),
        kid([pos7a[0], 0, pos7a[1]], { ...seq(lf, [[0, 'walk', 'worried'], [60, 'idle', 'worried']]), pace: 1.0, gaze: BENCH }),
      ],
      fx: { ...NOFX, bandage: true, lunch: 'closed', photoCovered: true },
    };
  }
  if (name === 's7b') {
    // Lastri: "Kursi 13 itu kursi anak Ibu..." — kain lap tersingkap, foto Bagas
    // (jaket hijau yang sama) terlihat di dinding. Dialog 34.83-39.23 (lf 4-136).
    return {
      ...B,
      people: [
        lastri(BENCH, { ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 4 && lf < 137 }),
        kid([2.0, 0, 8.6], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: BENCH }),
      ],
      fx: { ...NOFX, bandage: true, lunch: 'closed', photoCovered: false },
    };
  }
  if (name === 's8a') {
    // Twist 2: CU kliping koran menguning yang tergeletak di bangku (pola kartu
    // surat s7b — koran datar, kamera dari atas el 35). Dialog Lastri s8a
    // 39.38-45.40 (lf 2-183) adalah VO di atas CU koran; foto balita berperban
    // di koran adalah petunjuk paralel bekas luka Raka (CU pergelangan terpisah
    // tidak muat dalam satu kunci kamera — lihat CATATAN vs SKRIP).
    // Lastri + Raka SENGAJA tidak di-staging di beat ini: mereka duduk 0.6 m
    // dari koran, dan wajah Lastri yang setengah masuk frame CU memicu EDGE
    // (101 frame) — koran CU adalah shot prop murni, seperti s10.
    return {
      ...B,
      people: [],
      fx: { ...NOFX, paper: true, photoCovered: false },
    };
  }
  if (name === 's8b') {
    // "Anak itu kamu." — beat pendek (54f), CU Lastri + reaksi Raka.
    // Dialog 45.55-47.20 (lf 2-51).
    return {
      ...B,
      people: [
        lastri(BENCH, { ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 2 && lf < 52 }),
        kid([0.6, 0, 8.6], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: BENCH }),
      ],
      fx: { ...NOFX, bandage: true, lunch: 'closed', photoCovered: false },
    };
  }
  if (name === 's8c') {
    // Flashback tepi sungai (pastel, tanpa adegan tenggelam): tangan kecil Bagas
    // menggenggam pergelangan balita Raka, mendorongnya ke rumput. Dialog Lastri s8c
    // 47.35-50.56 (lf 2-98) adalah VO di atas flashback — Lastri TIDAK ada di beat ini.
    // Genggaman dibaca lewat kedekatan + gaze (batasan rig).
    return {
      ...B,
      people: [
        bagas(BAGAS_RIVER, { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: TOD_RIVER }),
        tod(TOD_RIVER, { ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: BAGAS_RIVER }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's8d') {
    // Raka tangis pecah, memeluk Bu Lastri erat (present berhadapan, seperti pelukan surat).
    // Berdiri di DEPAN bangku (z 8.6), bukan di belakangnya — bangku tidak menutupi kaki.
    // Bekal tetap di bangku (kontinuitas s7). VO6 mulai 50.71 (lf 3).
    return {
      ...B,
      people: [
        kid([0.9, 0, 8.6], { ry: 180, ...seq(lf, [[0, 'present', 'sad']]), gaze: BENCH }),
        lastri([1.3, 0, 8.6], { ry: 180, ...seq(lf, [[0, 'present', 'sad']]), gaze: [0.9, 1.0, 8.6] }),
      ],
      fx: { ...NOFX, bandage: true, lunch: 'closed', photoCovered: false },
    };
  }
  if (name === 's9a') {
    // Resolusi: "20 TAHUN KEMUDIAN" — Raka dewasa bercelemek hijau, pemilik kantin,
    // meletakkan bekal di kursi 13 yang sudah dicat ulang; anak perempuan kurus di kursi 12.
    // VO6 (50.71-59.71) mengalir. Bekal berpindah dari tangan ke kursi lf 20-35.
    return {
      ...B,
      people: [
        adult([-17.3, 0, 8.2], { ry: 110, ...seq(lf, [[0, 'idle', 'happy']]), gaze: LUNCH_CHAIR }),
        wulan([-16.2, 0, 8.9], { ry: -160, sit: true, ...seq(lf, [[0, 'idle', 'worried']]), gaze: LUNCH_CHAIR }),
      ],
      fx: { ...NOFX, title: lf >= 10 ? '20 TAHUN KEMUDIAN' : null, lunch: 'closed', lunchPlace: true, apron: true },
    };
  }
  if (name === 's9b') {
    // Raka menyelinap keluar tanpa menoleh; dari ambang pintu, Bu Lastri yang kini
    // beruban tersenyum memperhatikan. Beat pendek (45f).
    // Raka menyelinap keluar lewat lorong belakang meja (z 9.7, menghindari meja murid).
    const pos: [number, number] = pathAt([[0, -17.3, 8.2], [20, -17.3, 9.7], [45, -14.5, 9.7]], lf);
    return {
      ...B,
      people: [
        adult([pos[0], 0, pos[1]], { ...seq(lf, [[0, 'walk', 'happy']]), pace: 1.0, gaze: [-11.5, 1.0, 9.8] }),
        lastrigrey([-11.5, 0, 9.8], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [pos[0], 1.0, pos[1]] }),
      ],
      fx: { ...NOFX, lunch: 'closed', apron: true },
    };
  }
  // s10 — penutup + CTA: CU bekal hijau terbuka (telur dadar bentuk bintang),
  // papan kecil di sandaran kursi: "Untuk Bagas. Untuk siapa saja yang lapar."
  // VO6 berakhir 59.71 di atas beat ini. CTA teks layar (TitleCard) — tanpa kata
  // di WORDS karena VO6 mengalir sampai 59.71.
  return {
    ...B,
    people: [],
    fx: { ...NOFX, lunch: 'open', steam: true, plaque: true, cta: true },
  };
};
