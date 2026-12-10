// "Jam Tangan yang Mati" — staging (10 adegan / 19 beat, 60 detik).
// Naskah #2 dari 10 (PDF 10 naskah, 8 Des 11:39 WIB; verbatim: jam-tangan-yang-mati-script.md).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// SEKOLAH (offset x -14, pola kelas kursi): lantai 10x7 (x -19..-9, z 5..10.5),
// dinding belakang z=5, dinding kiri x -19, 2 meja SMA [-16.2, 8.3] + [-13.2, 8.3].
// PANTI (offset x 0): lantai 7x5.5, dinding z=5, meja panjang [0, 8.2], jendela
// ke gerbang [2.2, 1.6, 5.06], ranjang susun [-2.5, 9.0] (BUKAN solid), meja belajar
// [-2.0, 7.4].
// GERBANG (offset x +14): halaman terbuka TANPA dinding belakang; pagar z 5.5
// (bukaan x 12.7..15.3) + 2 pilar, jalan z 4.5, sedan merah.
// KANTOR (offset x +28): lantai 7x5.5, dinding z=5, meja [28, 8.0].
// WISUDA (offset x -28): lantai 10x7, dinding z=5, deret kursi tamu z 8.2,
// tangga [ -28, 9.6] (visual).
//
// BATASAN NASKAH (wajib): pergelangan Bu Ningsih JANGAN terlihat sebelum s8 —
// jam kembaran HANYA di s8a2/s9b/s10 (fx.watchTwin). Wajah siluet bercelemek di
// s5b tetap dalam bayangan (punggung ke kamera). Jam Widya di s4 HARUS tampak
// perak; baru di s7b jelas itu jam emas. Raka TIDAK PERNAH menatap kamera.
// Jam perak di pergelangan KIRI Raka kelihatan di tiap adegan yang menyebutnya.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const WATCH_S1: V3 = [-14.15, 1.0, 8.9];   // jam s1 di pergelangan kiri Raka remaja (pose 'present')
export const WATCH_TWIN: V3 = [-27.3, 1.0, 9.4]; // jam kembaran Bu Ningsih (s8a2, prop lengan + jam)
export const NOTE_OFFICE: V3 = [28.0, 0.78, 8.0]; // catatan keranjang di atas meja kantor (s6b CU)
export const WATCH_PAIR: V3 = [-28.0, 1.0, 8.8];  // dua jam berdampingan (s10 CU)
export const GATE: V3 = [14.0, 1.2, 5.5];         // gerbang panti
export const SEDAN_PARKED: V3 = [15.5, 0, 7.2];   // sedan merah parkir (s4a, dekat grup)
export const ENVELOPE: V3 = [14.2, 0.9, 8.6];     // amplop Widya -> Harun (s4a)
export const EGG_S3: V3 = [-0.7, 0.8, 8.2];        // telur ekstra di piring Raka (s3)
export const EGG_S9: V3 = [-27.45, 0.04, 9.05];   // telur ekstra di sisi Raka (s9a, di lantai)
export const NASI_S8: V3 = [-27.0, 0.9, 9.3];     // kotak nasi di tangan Bu Ningsih (s8a)
export const NASI_S9: V3 = [-27.8, 0.06, 8.9];    // kotak nasi di antara Raka + Bu Ningsih (s9a, di lantai)
export const BASKET_GATE: V3 = [13.9, 0.1, 6.3];  // keranjang bayi di gerbang (s8c flashback, di tanah)
export const TEA_DESK: V3 = [1.5, 0.85, 7.4];     // segelas teh hangat di meja belajar (s5c)
export const DESK1: V3 = [-16.2, 0, 8.3];         // meja SMA 1
export const DESK2: V3 = [-13.2, 0, 8.3];         // meja SMA 2
export const TABLE_PANTI: V3 = [0, 0, 8.2];       // meja panjang ruang makan
export const DESK_OFFICE: V3 = [28, 0, 8.0];      // meja kantor Harun
export const WINDOW_PANTI: V3 = [2.2, 1.6, 5.1];   // jendela panti ke gerbang

const kid = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'kidraka', p, ...o } as PersonP);
const teen = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const adult = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka', p, ...o } as PersonP);
const ningsih = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'buningsih', p, ...o } as PersonP);
const widya = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'widya', p, ...o } as PersonP);
const harun = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'pakharun', p, ...o } as PersonP);
const tio = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'tio', p, ...o } as PersonP);
const teman1 = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teman1', p, ...o } as PersonP);
const teman2 = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teman2', p, ...o } as PersonP);
const murid = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'murid', p, ...o } as PersonP);
const daughter = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'youngwoman', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    watch: boolean; watchTwin: boolean; watchWidya: 'silver' | 'gold' | null;
    toga: boolean; togacap: boolean; egg: boolean; envelope: boolean;
    noteOffice: boolean; photoBasket: boolean; nasiBox: boolean;
    sedanParked: boolean; sedanMove: boolean; basket: boolean; tea: boolean;
    lamp: boolean; bell: boolean; watchPair: boolean; watchHandsMove: boolean;
    cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  watch: false, watchTwin: false, watchWidya: null as 'silver' | 'gold' | null,
  toga: false, togacap: false, egg: false, envelope: false,
  noteOffice: false, photoBasket: false, nasiBox: false,
  sedanParked: false, sedanMove: false, basket: false, tea: false,
  lamp: false, bell: false, watchPair: false, watchHandsMove: false,
  cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 16, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: ECU jam perak (jarum diam 07.15) — Raka remaja 'present' (kedua tangan
    // ke depan, jam di pergelangan kiri terbaca), lalu menutupinya cepat-cepat
    // (seq ke 'idle' di akhir beat). VO1 (0-4.42) mengalir ke s2a.
    return {
      ...B,
      people: [teen([-14, 0, 8.6], {
        ry: 180, ...seq(lf, [[0, 'present', 'worried'], [70, 'idle', 'worried']]), gaze: WATCH_S1,
      })],
      fx: { ...NOFX, title: lf >= 30 ? 'KENAPA 07.15?' : null, watch: true },
    };
  }
  if (name === 's2a') {
    // Kelas, istirahat: Tio merebut pergelangan Raka, memamerkan ke teman-teman.
    // Dialog Tio 4.57-8.18 (lf 47-155). Tawa pecah (teman1/teman2 'happy').
    return {
      ...B,
      people: [
        tio([-14.9, 0, 7.7], { ry: 180, ...seq(lf, [[0, 'talk', 'smug']]), talk: lf >= 47 && lf < 156, gaze: [-15.4, 1.0, 7.7] }),
        teen([-15.4, 0, 7.7], { ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-14.9, 1.0, 7.7] }),
        teman1([-14.2, 0, 7.9], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-14.9, 1.0, 7.7] }),
        teman2([-13.6, 0, 7.6], { ry: 180, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-14.9, 1.0, 7.7] }),
      ],
      fx: { ...NOFX, watch: true },
    };
  }
  if (name === 's2b') {
    // Raka menarik tangannya, memeluk jam ke dada. VO2 (8.33-12.58) mengalir ke s3.
    return {
      ...B,
      people: [teen([-14.5, 0, 7.7], {
        ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [60, 'think', 'worried']]),
        gaze: [-14.7, 0.9, 8.0],
      })],
      fx: { ...NOFX, watch: true },
    };
  }
  if (name === 's3') {
    // Ruang makan panti, pagi: anak-anak antre; lonceng "teng"; Bu Ningsih menyendok,
    // menatap gerbang lewat jendela, menyelipkan telur ekstra di piring Raka.
    // Lengan panjang ditarik turun saat Raka melihat (tidak ada jam terlihat).
    // VO3 (12.73-16.44) mengalir ke s4a.
    return {
      ...B,
      people: [
        ningsih([1.3, 0, 6.9], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: WINDOW_PANTI }),
        kid([-0.7, 0, 8.8], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [1.3, 1.0, 6.9] }),
        murid([0.25, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [1.3, 1.0, 6.9] }),
        murid([0.75, 0, 7.5], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [1.3, 1.0, 6.9] }),
      ],
      fx: { ...NOFX, watch: true, egg: true, bell: true },
    };
  }
  if (name === 's4a') {
    // Halaman panti, sore: sedan merah berhenti di gerbang; Widya turun, serahkan
    // amplop ke Harun, lepas kacamata hitam, menatap Raka lama. Raka menatap balik,
    // tangan menyentuh jamnya sendiri. Jam Widya tampak PERAK dari jauh.
    // VO4 (16.59-22.18) mengalir ke s5a.
    return {
      ...B,
      people: [
        widya([14.8, 0, 8.6], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [12.8, 1.0, 8.2] }),
        harun([13.6, 0, 8.6], { ry: 180, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [14.8, 1.0, 8.6] }),
        teen([12.8, 0, 8.2], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [14.8, 1.0, 8.6] }),
      ],
      fx: { ...NOFX, title: lf >= 40 ? 'DIAKAH IBUNYA?' : null, watch: true, watchWidya: 'silver', envelope: true, sedanParked: true },
    };
  }
  if (name === 's5a') {
    // Montase 1: Raka kecil berdiri di gerbang tepat saat lonceng 07.15, menunggu.
    // Sedan merah lewat tanpa berhenti (bergerak x 18 -> 11 selama beat).
    return {
      ...B,
      people: [kid([14.0, 0, 6.5], { ry: 0, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [14, 1.0, 4.5] })],
      fx: { ...NOFX, watch: true, sedanMove: true, bell: true },
    };
  }
  if (name === 's5b') {
    // Montase 2: Raka tertidur di ranjang susun (duduk, mata tertutup — rig tidak
    // punya pose berbaring). Dari ambang pintu, siluet bercelemek ikut bersenandung:
    // Bu Ningsih MEMBELAKANGI kamera (wajah dalam bayangan, sesuai naskah).
    return {
      ...B,
      people: [
        kid([-2.5, 0, 9.0], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'closed']]), gaze: [-2.5, 0.5, 9.0] }),
        ningsih([-1.5, 0, 8.7], { ry: 0, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-2.5, 0.8, 9.0] }),
      ],
      fx: { ...NOFX, watch: true },
    };
  }
  if (name === 's5c') {
    // Montase 3: Raka remaja belajar di bawah lampu redup; segelas teh hangat yang
    // tidak ia tahu siapa yang menaruh. VO5 (22.33-26.50) mengalir melewati montase.
    return {
      ...B,
      people: [teen([1.5, 0, 8.2], {
        ry: 180, sit: true, ...seq(lf, [[0, 'think', 'neutral']]), gaze: [1.5, 0.8, 7.4],
      })],
      fx: { ...NOFX, watch: true, tea: true, lamp: true },
    };
  }
  if (name === 's6a') {
    // Twist 1: kantor Harun, malam sebelum Raka lulus SMA. Harun membuka map lusuh,
    // menyodorkan catatan + foto keranjang bayi. Dialog Harun 26.65-33.04 (lf 1-191).
    return {
      ...B,
      people: [
        harun([28, 0, 7.2], { ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 1 && lf < 192, gaze: [28, 1.0, 8.9] }),
        teen([28, 0, 8.9], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [28, 1.0, 7.2] }),
      ],
      fx: { ...NOFX, watch: true, noteOffice: true, photoBasket: true },
    };
  }
  if (name === 's6b') {
    // CU catatan keranjang (tulisan tangan gemetar) — shot prop murni, pola kursi s8a.
    // VO6 (33.19-36.77) adalah VO di atas CU ini.
    return {
      ...B,
      people: [],
      fx: { ...NOFX, noteOffice: true },
    };
  }
  if (name === 's7a') {
    // "5 TAHUN KEMUDIAN" — gedung wisuda, pagi, ramai. Raka dewasa bertoga menatap
    // kursi tamu; sedan merah parkir di luar (tidak dirender — di luar frame aula).
    // Nyonya Widya duduk di barisan depan. VO7 (36.92-39.95) mengalir ke s7b.
    return {
      ...B,
      people: [
        adult([-27.6, 0, 8.6], { ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [-26.5, 1.0, 8.2] }),
        widya([-26.5, 0, 8.2], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-27.6, 1.0, 8.6] }),
        daughter([-25.8, 0, 8.2], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-26.5, 1.0, 8.2] }),
      ],
      fx: { ...NOFX, title: lf >= 10 ? '5 TAHUN KEMUDIAN' : null, watch: true, toga: true },
    };
  }
  if (name === 's7b') {
    // Widya tersenyum lalu memeluk putrinya sendiri. Jam di tangannya ternyata jam
    // EMAS bermerek, bukan perak. Dialog Widya 40.10-44.12 (lf 1-121). Raka mundur
    // selangkah, senyum retak.
    const pos: [number, number] = pathAt([[0, -27.6, 8.6], [40, -28.6, 8.8], [125, -28.6, 8.8]], lf);
    return {
      ...B,
      people: [
        widya([-26.5, 0, 8.2], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), talk: lf >= 1 && lf < 122, gaze: [-25.8, 1.0, 8.2] }),
        daughter([-25.8, 0, 8.2], { ry: 180, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-26.5, 1.0, 8.2] }),
        adult([pos[0], 0, pos[1]], { ...seq(lf, [[0, 'walk', 'sad'], [40, 'idle', 'sad']]), pace: 0.5, gaze: [-26.5, 1.0, 8.2] }),
      ],
      fx: { ...NOFX, watch: true, watchWidya: 'gold', toga: true },
    };
  }
  if (name === 's8a') {
    // Twist 2: lorong luar gedung. Raka berbalik dan berhenti. Bu Ningsih berdiri
    // memakai kebaya sederhana, memegang kotak nasi, tidak berani mendekat.
    // Dialog Ningsih s8a 44.27-47.87 (lf 1-108) mengalir ke s8a2.
    return {
      ...B,
      people: [
        ningsih([-27.0, 0, 9.0], { ry: 180, ...seq(lf, [[0, 'present', 'worried']]), talk: lf >= 1 && lf < 58, gaze: [-28.5, 1.0, 8.6] }),
        adult([-28.5, 0, 8.6], { ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-27.0, 1.0, 9.0] }),
      ],
      fx: { ...NOFX, watch: true, nasiBox: true },
    };
  }
  if (name === 's8a2') {
    // CU jam perak kembaran di pergelangan Bu Ningsih — shot prop murni (lengan
    // berkerudung krem + jam, tanpa orang — pola kursi s8a, aman dari CAMFACE).
    // "Dua tik bersamaan, dari dua jam, lalu sunyi."
    return {
      ...B,
      people: [],
      fx: { ...NOFX, watchTwin: true },
    };
  }
  if (name === 's8b') {
    // Bu Ningsih: "Ibu tidak pernah pergi jauh..." Dialog 48.02-53.61 (lf 1-168)
    // mengalir ke s8c (flashback, sebagai VO).
    return {
      ...B,
      people: [
        ningsih([-27.0, 0, 9.0], { ry: 180, ...seq(lf, [[0, 'talk', 'sad']]), talk: lf >= 1 && lf < 104, gaze: [-28.5, 1.0, 8.6] }),
        adult([-28.5, 0, 8.6], { ry: 180, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-27.0, 1.0, 9.0] }),
      ],
      fx: { ...NOFX, watch: true, nasiBox: true },
    };
  }
  if (name === 's8c') {
    // Flashback cepat: pagi 07.15, Bu Ningsih muda menaruh keranjang di gerbang,
    // berjalan memutar ke pintu dapur panti, mengikat celemek sambil menangis.
    // Satu beat statis di gerbang (keranjang sudah di gerbang; Bu Ningsih berjalan
    // pelan menjauh ke pintu dapur).
    const pos: [number, number] = pathAt([[0, 14.0, 6.5], [68, 15.2, 7.6]], lf);
    return {
      ...B,
      people: [ningsih([pos[0], 0, pos[1]], {
        ...seq(lf, [[0, 'walk', 'sad']]), pace: 0.6, gaze: BASKET_GATE,
      })],
      fx: { ...NOFX, basket: true, bell: true },
    };
  }
  if (name === 's9a') {
    // Resolusi: halaman gedung, cahaya keemasan. Raka memakaikan topi toganya ke
    // kepala Bu Ningsih (pelukan dulu di awal beat — adaptasi: pelukan s8 dipindah
    // ke sini, menyatu dengan adegan topi toga). Mereka duduk di tangga, makan
    // dari kotak nasi yang sama. Ada telur ekstra di sisi Raka.
    // VO8 (53.76-58.46) mengalir ke s9b/s10.
    return {
      ...B,
      people: [
        adult([-28.3, 0, 9.4], { ry: 180, sit: true, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-27.3, 1.0, 9.4] }),
        ningsih([-27.3, 0, 9.4], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-28.3, 1.0, 9.4] }),
      ],
      fx: { ...NOFX, watch: true, toga: true, togacap: true, nasiBox: true, egg: true },
    };
  }
  if (name === 's9b') {
    // Raka memutar kenop jamnya. Bu Ningsih ikut memutar kenop jamnya. Jarum kedua
    // jam bergerak bersamaan (fx.watchHandsMove — jarum beranimasi lewat lf).
    return {
      ...B,
      people: [
        adult([-28.3, 0, 9.4], { ry: 180, sit: true, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-27.3, 1.0, 9.4] }),
        ningsih([-27.3, 0, 9.4], { ry: 180, sit: true, ...seq(lf, [[0, 'present', 'happy']]), gaze: [-28.3, 1.0, 9.4] }),
      ],
      fx: { ...NOFX, watch: true, watchTwin: true, toga: true, togacap: true, watchHandsMove: true },
    };
  }
  // s10 — penutup + CTA: CU dua pergelangan berdampingan, dua jam perak berdetak
  // serempak, jarum meninggalkan 07.15 untuk pertama kalinya. Shot prop murni
  // (dua jam di atas bidang hangat, pola kursi s10). VO8 berakhir 58.46 di atas
  // beat ini; 1.54 dtk hening untuk SFX "tik... tok...". CTA teks layar (TitleCard).
  return {
    ...B,
    people: [],
    fx: { ...NOFX, watchPair: true, watchHandsMove: true, cta: true },
  };
};
