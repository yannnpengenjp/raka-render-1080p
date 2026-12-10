// "Jawaban Yang Sama" — staging (10 adegan / 10 beat, 60 detik).
// Naskah #8 Gen Z (verbatim: 19_jawaban-script.md).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// KELAS (offset x 0, INTERIOR centre [0, 7]): s1 ujian, s3 pengumuman nilai,
//   s5 montase jebakan, s10 kelas 16 tahun kemudian. Bangku kelas + papan tulis.
// LORONG + GERBANG (offset x -14, TERBUKA): s2 mading (kertas beasiswa pink),
//   s8 gerbang senja + mobil hitam mengilap.
// WARUNG + RUANG GURU (offset x +14, TERBUKA): s4 warung depan sekolah,
//   s6/s7 ruang guru, s9 ruang kepala sekolah (meja + kertas jawaban + formulir).
//
// BATASAN NASKAH (wajib): Bima selalu MENGHAPUS setelah melirik, bukan menulis
// (bunyi "srek-srek-srek" = SFX); R terbalik di pojok kertas Raka DAN Bima.
// Pak Hendra (sopir) tanpa dialog — kehadirannya visual (cium tangan, kursi
// depan). Raka TIDAK PERNAH menatap kamera.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const PAPER_DUO: V3 = [-0.6, 1.0, 7.2]; // dua lembar jawaban s1/s5
export const MADING: V3 = [-14.5, 1.8, 5.32];  // kertas beasiswa pink s2 (dinding z 5.25 — dulu z 12.4, di belakang kamera, frame s2 kosong abu-abu)
export const CAR_BLACK: V3 = [-14.8, 0, 6.0];  // mobil hitam mengilap s2/s8
export const PAPER_HOLD: V3 = [14.0, 1.2, 7.2]; // kertas diterawang s7
export const FORMULIR: V3 = [14.0, 1.0, 7.4];  // formulir "2 PENERIMA" s9

const teenraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const raka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka', p, ...o } as PersonP);
const bima = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'bima15', p, ...o } as PersonP);
const dodi = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'dodi', p, ...o } as PersonP);
const ratna = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'buratna', p, ...o } as PersonP);
const sopir = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'sopir', p, ...o } as PersonP);
const warung = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'mbakkasir', p, ...o } as PersonP);
const murid = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'murid', p, ...o } as PersonP);
const teman1 = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teman1', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    paperDuo: boolean; paperHold: boolean; eraser: boolean; formulir: boolean;
    car: boolean; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  paperDuo: false, paperHold: false, eraser: false, formulir: false,
  car: false, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 13, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: kelas saat ujian, siang. Dua lembar jawaban berdampingan, jawaban
    // A-C-B-D sama persis. Bima melirik ke kertas Raka; Raka menutupi kertasnya.
    // VO1 (0-4.91). Judul muncul lf>=40.
    return {
      ...B,
      people: [
        teenraka([-0.9, 0, 7.4], {
          ry: 0, ...seq(lf, [[0, 'idle', 'angry'], [60, 'present', 'angry']]), gaze: [0.3, 1.2, 7.4],
        }),
        bima([0.3, 0, 7.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [40, 'idle', 'worried']]), gaze: [-0.9, 1.0, 7.4],
        }),
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'NYONTEK TERUS. NILAI KEMBAR.' : null, paperDuo: true, eraser: true },
    };
  }
  if (name === 's2') {
    // LATAR: lorong sekolah depan mading. Kertas beasiswa pink berkibar.
    // Raka menatapnya lama, lalu melihat sepatu sobeknya. Di belakang, mobil
    // hitam menjemput Bima di gerbang. VO2 (lf 0-140), Dodi lewat (lf 115-218).
    const dx: [number, number] = pathAt([[0, -16.0, 8.4], [100, -14.6, 8.4], [221, -13.2, 8.4]], lf);
    return {
      ...B,
      people: [
        teenraka([-14.4, 0, 7.6], {
          ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [140, 'idle', 'sad']]), gaze: [-14.5, 1.8, 5.32], // mading di dinding z 5.32
        }),
        dodi([dx[0], 0, dx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'happy']]), pace: 0.7,
          talk: lf >= 115 && lf < 219, gaze: [-14.4, 1.2, 7.6],
        }),
      ],
      fx: { ...NOFX, car: true },
    };
  }
  if (name === 's3') {
    // MISDIRECT 1: kelas, pengumuman nilai. Bu Ratna membacakan nilai
    // (lf 0-83). Dodi berbisik ke Raka (lf 88-186). Bima tersenyum kecil,
    // Raka memalingkan muka. VO3 mengalir (lf 191-329).
    return {
      ...B,
      people: [
        ratna([-1.6, 0, 6.4], {
          ry: 0, ...seq(lf, [[0, 'present', 'neutral'], [20, 'talk', 'neutral']]),
          talk: lf >= 0 && lf < 84, gaze: [-0.9, 1.2, 7.4],
        }),
        teenraka([-0.9, 0, 7.4], {
          ry: 0, ...seq(lf, [[0, 'idle', 'neutral'], [186, 'idle', 'angry']]), gaze: [-1.6, 1.2, 6.4],
        }),
        bima([0.3, 0, 7.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [100, 'idle', 'sad']]), gaze: [-0.9, 1.2, 7.4],
        }),
        dodi([1.5, 0, 7.8], {
          ry: 180, ...seq(lf, [[0, 'idle', 'smug'], [88, 'talk', 'smug']]),
          talk: lf >= 88 && lf < 187, gaze: [-0.9, 1.2, 7.4],
        }),
      ],
      fx: { ...NOFX, title: lf >= 200 ? 'DIA NUMPANG PINTER?' : null },
    };
  }
  if (name === 's4') {
    // PETUNJUK: warung depan sekolah, sore. Bima membantu ibu warung
    // menghitung kembalian dalam sekejap. Mobil hitam datang; Bima membuka
    // pintu depan, duduk di samping sopir berpeci, mencium tangan sopir itu.
    // VO4 mengalir (lf 0-129).
    return {
      ...B,
      people: [
        bima([13.6, 0, 7.6], {
          ry: 180, ...seq(lf, [[0, 'present', 'happy'], [60, 'walk', 'happy'], [100, 'idle', 'happy']]),
          pace: 0.6, gaze: [15.0, 1.2, 6.4],
        }),
        warung([15.2, 0, 6.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [13.6, 1.2, 7.6],
        }),
        sopir([12.4, 0, 6.6], {
          ry: 0, ...seq(lf, [[0, 'idle', 'neutral'], [100, 'present', 'happy']]), gaze: [13.6, 1.2, 7.6],
        }),
        teenraka([16.2, 0, 8.2], {
          ry: 180, ...seq(lf, [[0, 'idle', 'angry']]), gaze: [13.6, 1.2, 7.6],
        }),
      ],
      fx: { ...NOFX, car: false },
    };
  }
  if (name === 's5') {
    // MONTASE + MISDIRECT 2: kelas ujian IPA. Raka memiringkan kertasnya
    // (jebakan); Bima melirik, lalu MENGHAPUS jawabannya sendiri. R terbalik
    // di pojok kertas Bima juga. Raka berbisik ke Bu Ratna menunjuk Bima.
    // VO5 mengalir (lf 0-137). Judul "KETAHUAN!" lf>=40.
    return {
      ...B,
      people: [
        teenraka([-0.9, 0, 7.4], {
          ry: 0, ...seq(lf, [[0, 'present', 'smug'], [70, 'idle', 'smug']]), gaze: [0.3, 1.0, 7.4],
        }),
        bima([0.3, 0, 7.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [50, 'present', 'worried']]), gaze: [-0.9, 1.0, 7.4],
        }),
        ratna([-1.6, 0, 6.4], {
          ry: 0, ...seq(lf, [[0, 'idle', 'neutral'], [100, 'talk', 'neutral']]), gaze: [-0.9, 1.2, 7.4],
        }),
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'KETAHUAN!' : null, paperDuo: true, eraser: true },
    };
  }
  if (name === 's6') {
    // KONFLIK: ruang guru, sore. Bu Ratna menjajarkan kertas Raka dan Bima.
    // Bima berdiri diam, kepala menunduk, tidak membela diri.
    // Bu Ratna: "Bima, kamu salin jawaban Raka?" (lf 0-58). Bima: "Iya, Bu." (lf 62-77).
    return {
      ...B,
      people: [
        ratna([13.2, 0, 6.6], {
          ry: 0, ...seq(lf, [[0, 'present', 'angry'], [20, 'talk', 'angry']]),
          talk: lf >= 0 && lf < 59, gaze: [14.8, 1.2, 7.6],
        }),
        bima([14.8, 0, 7.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'sad']]), talk: lf >= 62 && lf < 78, gaze: [13.2, 1.2, 6.6],
        }),
        teenraka([16.0, 0, 7.8], {
          ry: 180, ...seq(lf, [[0, 'idle', 'smug'], [60, 'idle', 'worried']]), gaze: [14.8, 1.2, 7.6],
        }),
      ],
      fx: { ...NOFX, paperDuo: true },
    };
  }
  if (name === 's7') {
    // TWIST PERTAMA: ruang guru, sore yang sama. Bu Ratna menerawang kertas
    // Bima ke arah jendela — jawaban lama samar, semua benar, lalu dihapus.
    // Bu Ratna: "Kamu sudah benar semua..." (lf 0-135). VO7 (lf 139-247).
    // Raka: mulut terbuka, pensil jatuh (present -> idle).
    return {
      ...B,
      people: [
        ratna([13.2, 0, 6.6], {
          ry: 0, ...seq(lf, [[0, 'present', 'surprised'], [20, 'talk', 'surprised']]),
          talk: lf >= 0 && lf < 136, gaze: [14.8, 1.2, 7.6],
        }),
        bima([14.8, 0, 7.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [13.2, 1.2, 6.6],
        }),
        teenraka([16.0, 0, 7.8], {
          ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [139, 'idle', 'sad']]), gaze: [14.0, 1.2, 7.2],
        }),
      ],
      fx: { ...NOFX, paperHold: true },
    };
  }
  if (name === 's8') {
    // TWIST KEDUA: gerbang sekolah, senja jingga. Mobil hitam datang. Sopir
    // berpeci turun membuka pintu belakang, memanggil Bima. Bima naik ke kursi
    // depan. Raka menahan pintu mobil. Raka: "Itu, ayah kamu?" (lf 0-40).
    // Bima: "Ayah sopir, Ka..." (lf 45-159) + "Kita sama-sama butuh..." (lf 162-293).
    // Pelukan di samping mobil di akhir beat.
    const rx: [number, number] = pathAt([[0, -13.2, 8.2], [200, -13.4, 7.9], [316, -13.4, 7.9]], lf); // akhir di samping Bima (bukan di belakangnya — LOGIC/OCCL s8)
    return {
      ...B,
      people: [
        sopir([-15.6, 0, 6.6], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy'], [60, 'idle', 'happy']]), gaze: [-14.2, 1.2, 7.4],
        }),
        bima([-14.2, 0, 7.4], {
          ry: 0, ...seq(lf, [[0, 'idle', 'happy'], [45, 'talk', 'happy'], [162, 'talk', 'sad']]),
          talk: (lf >= 45 && lf < 160) || (lf >= 162 && lf < 294), gaze: [rx[0], 1.2, rx[1]],
        }),
        teenraka([rx[0], 0, rx[1]], {
          ry: 180, ...seq(lf, [[0, 'walk', 'worried'], [40, 'idle', 'surprised'], [200, 'idle', 'sad']]),
          pace: 0.6, talk: lf >= 0 && lf < 41, gaze: [-14.2, 1.2, 7.4],
        }),
      ],
      fx: { ...NOFX, car: true },
    };
  }
  if (name === 's9') {
    // RESOLUSI: ruang kepala sekolah, pagi. Raka dan Bima berdampingan di
    // depan Bu Ratna. Bu Ratna mencoret "PERINGKAT 1", menulis "2 PENERIMA".
    // VO9 mengalir ke s10.
    return {
      ...B,
      people: [
        ratna([13.2, 0, 6.6], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy'], [50, 'idle', 'happy']]), gaze: [14.8, 1.2, 7.6],
        }),
        teenraka([14.6, 0, 7.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [13.2, 1.2, 6.6],
        }),
        bima([15.6, 0, 7.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [13.2, 1.2, 6.6],
        }),
      ],
      fx: { ...NOFX, formulir: true, title: lf >= 50 ? '2 PENERIMA.' : null },
    };
  }
  // s10 — penutup + CTA: kelas yang sama, 16 tahun kemudian. Raka dewasa,
  // guru matematika, membagikan kertas ujian. Papan tulis: "R" terbalik dan
  // "B". Penghapus putih besar untuk murid-murid. CTA teks layar.
  return {
    ...B,
    people: [
      raka([-0.9, 0, 7.0], {
        ry: 0, ...seq(lf, [[0, 'present', 'happy'], [40, 'idle', 'happy']]), gaze: [0.3, 1.0, 7.4],
      }),
      murid([0.3, 0, 7.4], {
        ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-0.9, 1.2, 7.0],
      }),
      teman1([1.5, 0, 7.8], {
        ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-0.9, 1.2, 7.0],
      }),
    ],
    fx: { ...NOFX, eraser: true, cta: true },
  };
};
