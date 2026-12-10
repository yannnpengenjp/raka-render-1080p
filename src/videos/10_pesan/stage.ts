// "Pesan dari Nomor Asing" — staging (10 adegan / 18 beat, 60 detik).
// Naskah #4 dari 10 (PDF 10 naskah, 8 Des 11:39 WIB; verbatim: pesan-dari-nomor-asing-script.md).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// KOS (offset x 0, INTERIOR centre [0, 7]): lantai 7x5.5, dinding belakang z=5,
// dinding kiri x -3.5, kasur [-2.2, 8.6], meja [1.8, 8.0], jendela + tirai di
// dinding belakang x -1.2, jam dinding [0.8, 2.3], tumpukan piring [2.4, 8.9],
// tikar [0, 8.5].
// KANTOR (offset x -14): lantai 7x5.5, dinding belakang z=5, meja Raka [-14, 8.0],
// pantry counter [-12.3, 7.2], cangkir kopi di meja.
// KAMPUNG (offset x +14, TERBUKA): teras, dinding rumah z=5, bangku [14, 7.6],
// sawah hijau di depan (lantai z 9..12 tekstur petak sawah).
// LORONG + TERAS KOS (offset x -28): koridor lantai 2 (pintu di dinding belakang
// z=5, nasi bungkus di gagang pintu); teras bawah (tangga 3 anak tangga, lampu
// teras kuning). Halaman kos (s3b/s8d) di x 0, z 9..13 (di luar dinding kamar).
//
// BATASAN NASKAH (wajib): jangan perlihatkan wajah penjaga malam sebelum adegan 8
// — s3b hanya punggung (kamera az 180, ia berjalan menjauh); s8d wajah Ayah
// terlihat penuh untuk pertama kalinya. Masker kain TIDAK dirender rig (tidak ada
// part masker) — penyembunyian lewat kamera dari belakang. Papan nama "RAHM..."
// di dada penjaga. Pesan HP hanya teks layar, tidak disuarakan. Raka TIDAK PERNAH
// menatap kamera. Telepon split-screen (s7) dipisah jadi s7a (Pak Udin di teras
// kampung) dan s7b (Raka di lantai kos), dialog mengalir melewati cut.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const PHONE_BLOCKED: V3 = [0, 1.2, 8.0]; // HP CU s2b: kontak "Ayah – DIBLOKIR"
export const PHONE_UNBLOCK: V3 = [0, 1.2, 8.0]; // HP CU s10: buka blokir + ketik pesan
export const BED_KOS: V3 = [-2.2, 0, 8.6];      // kasur Raka di kamar kos
export const DESK_KOS: V3 = [1.8, 0, 8.0];      // meja kamar kos
export const WINDOW_KOS: V3 = [-1.2, 1.5, 5.36]; // jendela + tirai kamar kos (z > 5.31 = di DEPAN muka dinding 5.25; dulu 5.06 = TERSEMBUNYI di balik dinding!)
export const CLOCK_KOS: V3 = [0.8, 2.3, 5.34];  // jam dinding 21:00 kamar kos (di depan dinding)
export const DISHES_KOS: V3 = [2.4, 0, 8.9];    // tumpukan piring belum dicuci
export const MAT_KOS: V3 = [0, 0, 8.5];         // tikar lantai (s7b Raka terduduk)
export const DESK_OFFICE: V3 = [-14, 0, 8.0];   // meja Raka di kantor
export const COUNTER_PANTRY: V3 = [-12.3, 0, 7.2]; // pantry counter kantor
export const BENCH_KAMPUNG: V3 = [14, 0, 7.6];  // bangku teras kampung Pak Udin
export const DOOR_CORRIDOR: V3 = [-28, 0, 5.05]; // pintu kamar kos (lorong lantai 2)
export const NASI_DOOR: V3 = [-27.7, 1.0, 5.45]; // nasi bungkus tergantung di gagang pintu (di depan pintu 5.40)
export const STAIRS_TERRACE: V3 = [-28, 0, 8.6]; // tangga teras kos (3 anak tangga)
export const LAMP_TERRACE: V3 = [-26.3, 0, 9.6]; // lampu teras kuning

const raka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka', p, ...o } as PersonP);
const kidraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'kidraka', p, ...o } as PersonP);
const rahmat = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'pakrahmat', p, ...o } as PersonP);
const penjaga = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'penjaga', p, ...o } as PersonP);
const nadia = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'nadia', p, ...o } as PersonP);
const udin = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'pakudin', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    phoneMsg: boolean; phoneBlocked: boolean; phoneMsg2: boolean; phoneUnblock: boolean;
    nasiDoor: boolean; nasiHand: boolean; nasiOpen: boolean; nameTag: boolean;
    clock: boolean; curtain: boolean; coffee: boolean; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  phoneMsg: false, phoneBlocked: false, phoneMsg2: false, phoneUnblock: false,
  nasiDoor: false, nasiHand: false, nasiOpen: false, nameTag: false,
  clock: false, curtain: false, coffee: false, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 21, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: kamar kos malam, gelap, hanya cahaya HP. Raka memegang HP ke arah
    // kamera (layar "Sudah makan?" 21:00), wajah pucat diterangi cahaya biru.
    // VO1 (0-3.33). HP diperbesar di depan tangan (SetAfter) agar teks terbaca.
    return {
      ...B,
      people: [raka([0.3, 0, 8.2], {
        ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), gaze: [0.3, 1.3, 9.5],
      })],
      fx: { ...NOFX, title: lf >= 40 ? 'SIAPA YANG MASIH PEDULI?' : null, phoneMsg: true, curtain: true, clock: true },
    };
  }
  if (name === 's2a') {
    // FLASHBACK (kuning hangat): rumah kampung, Raka kecil membanting pintu.
    // "Aku nggak butuh Ayah!" (lf 0-42). TOD golden di beat ini.
    return {
      ...B,
      people: [kidraka([0.5, 0, 7.6], {
        ry: 0, ...seq(lf, [[0, 'push', 'angry']]), talk: lf >= 0 && lf < 43, gaze: [1.5, 1.0, 5.05],
      })],
      fx: { ...NOFX },
    };
  }
  if (name === 's2b') {
    // CU layar HP — shot prop murni (pola pemenang s2b): daftar kontak,
    // terlihat "Ayah – DIBLOKIR". VO2 mengalir.
    return {
      ...B,
      people: [],
      fx: { ...NOFX, phoneBlocked: true },
    };
  }
  if (name === 's2c') {
    // TITIK GELAP: wide kamar kos. Raka meringkuk di kasur (sit + slump),
    // tumpukan piring belum dicuci, tirai tertutup. VO2 mengalir (5.02-8.08).
    return {
      ...B,
      people: [raka([-2.2, 0, 8.6], {
        ry: 180, sit: true, ...seq(lf, [[0, 'slump', 'sad']]), gaze: [0.3, 1.0, 8.2],
      })],
      fx: { ...NOFX, curtain: true, clock: true },
    };
  }
  if (name === 's3a') {
    // NASI DI PINTU: lorong kos lantai 2. Raka membuka pintu, nasi bungkus
    // tergantung di gagang pintu (dua karet gelang menyilang). Raka mengambilnya.
    // "Makasih, Bu Kos..." (lf 0-36). VO3 mengalir ke s3b.
    const rx: [number, number] = pathAt([[0, -28.9, 6.4], [50, -28.6, 6.0], [98, -28.6, 6.0]], lf);
    return {
      ...B,
      people: [raka([rx[0], 0, rx[1]], {
        ry: 0, view: 'back', ...seq(lf, [[0, 'walk', 'neutral'], [50, 'push', 'neutral']]),
        pace: 0.5, talk: lf >= 0 && lf < 37, gaze: [-27.7, 1.0, 5.45],
      })],
      fx: { ...NOFX, nasiDoor: true },
    };
  }
  if (name === 's3b') {
    // HALAMAN DARI JENDELA: penjaga malam berjas hujan hijau berjalan MENJAUH,
    // punggungnya saja, bersiul pelan. Kamera az 180 = di belakangnya (ia
    // berjalan ke +z, menjauh dari bangunan). VO3 mengalir (sampai 16.33).
    // Wajah TIDAK terlihat (batasan naskah).
    const gx: [number, number] = pathAt([[0, 0.5, 9.0], [149, 0.5, 12.0]], lf);
    return {
      ...B,
      people: [penjaga([gx[0], 0, gx[1]], {
        ry: 0, ...seq(lf, [[0, 'walk', 'neutral']]), pace: 0.5, gaze: [0.5, 1.0, 13.0],
      })],
      fx: { ...NOFX, nameTag: true },
    };
  }
  if (name === 's4') {
    // SALAH SANGKA: kantor siang, neon putih. Nadia meletakkan kopi di meja Raka.
    // "Kamu pucat banget. Sudah makan?" (lf 0-58). Raka membeku. VO4 mengalir.
    return {
      ...B,
      people: [
        raka([-14, 0, 8.9], { ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'worried'], [58, 'idle', 'surprised']]), gaze: [-13.2, 1.2, 8.4] }),
        nadia([-13.2, 0, 8.4], { ry: 180, ...seq(lf, [[0, 'present', 'happy'], [20, 'talk', 'happy']]), talk: lf >= 0 && lf < 59, gaze: [-14, 1.2, 8.9] }),
      ],
      fx: { ...NOFX, title: lf >= 60 ? 'DIA ORANGNYA?' : null, coffee: true },
    };
  }
  if (name === 's5') {
    // BUKAN DIA: pantry kantor. Raka menyodorkan HP, Nadia membuka HP-nya sendiri
    // (nomor berbeda). "Bukan aku. Tapi syukurlah ada yang nanya kamu." (lf 0-71).
    // "Ting" dari HP Raka di siang hari — pesan "Jangan lupa minum juga."
    // VO5 mengalir ke s6.
    return {
      ...B,
      people: [
        raka([-13, 0, 7.8], { ry: 180, ...seq(lf, [[0, 'present', 'neutral'], [71, 'idle', 'worried']]), gaze: [-12.3, 1.2, 7.9] }),
        nadia([-12.3, 0, 7.9], { ry: 180, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf >= 0 && lf < 72, gaze: [-13, 1.2, 7.8] }),
      ],
      fx: { ...NOFX, title: lf >= 90 ? 'LALU SIAPA?' : null, phoneMsg2: true },
    };
  }
  if (name === 's6') {
    // KONFLIK: kamar kos malam, hujan deras. Close-up jam dinding 21:00. "Ting."
    // Raka menekan tombol telepon (HP di tangan), nada sambung panjang, Raka
    // menggigit kuku. Pak Udin menjawab (lf 0-88). Musik berhenti, hanya hujan.
    return {
      ...B,
      people: [raka([0.3, 0, 8.2], {
        ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [40, 'talk', 'worried']]),
        talk: lf >= 40 && lf < 89, gaze: [0.3, 1.3, 9.5],
      })],
      fx: { ...NOFX, clock: true, curtain: true, phoneMsg: false },
    };
  }
  if (name === 's7a') {
    // TWIST PERTAMA (1): teras kampung, malam. Pak Udin duduk di bangku, HP di
    // telinga. "HP ini Bapak pinjamkan ke ayahmu..." (dialog panjang, berlanjut
    // ke s7b — VO mengalir melewati cut, pola pemenang).
    return {
      ...B,
      people: [udin([14, 0, 7.6], {
        ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'neutral']]), talk: true, gaze: [14, 1.2, 9.0],
      })],
      fx: { ...NOFX },
    };
  }
  if (name === 's7b') {
    // TWIST PERTAMA (2): kamar kos, Raka terduduk di lantai (sit di atas tikar),
    // mendengarkan. Dialog Pak Udin berlanjut (lf 0-140). Teks layar "AYAH?".
    return {
      ...B,
      people: [raka([0, 0, 8.5], {
        ry: 180, sit: true, view: 'side', ...seq(lf, [[0, 'slump', 'sad'], [60, 'idle', 'surprised']]), gaze: [0.3, 1.0, 9.5],
      })],
      fx: { ...NOFX, title: lf >= 60 ? 'AYAH?' : null, curtain: true, clock: true },
    };
  }
  if (name === 's8a') {
    // TWIST KEDUA (1): CU Raka, suara serak. "Ayah di kampung, Pak?" (lf 0-48).
    return {
      ...B,
      people: [raka([0.3, 0, 8.2], {
        ry: 180, ...seq(lf, [[0, 'idle', 'worried']]), talk: lf >= 0 && lf < 49, gaze: [0.3, 1.3, 9.5],
      })],
      fx: { ...NOFX, curtain: true },
    };
  }
  if (name === 's8b') {
    // TWIST KEDUA (2): teras kampung, Pak Udin menjawab. "Kampung? Ayahmu sudah
    // tiga bulan di kotamu. Jadi penjaga malam..." (lf 0-164).
    return {
      ...B,
      people: [udin([14, 0, 7.6], {
        ry: 180, sit: true, ...seq(lf, [[0, 'talk', 'neutral']]), talk: true, gaze: [14, 1.2, 9.0],
      })],
      fx: { ...NOFX },
    };
  }
  if (name === 's8c') {
    // TWIST KEDUA (3): kamar kos, Raka menyibak tirai, melihat ke bawah jendela.
    // Siulan "Gundul-Gundul Pacul" sumbang di ujung. VO6 mengalir ke s8d.
    // Tirai membuka seiring lf (fx.curtain, SetBefore menggeser tirai).
    return {
      ...B,
      people: [raka([-1.2, 0, 6.2], {
        ry: 0, view: 'back', ...seq(lf, [[0, 'present', 'worried'], [20, 'idle', 'surprised']]), gaze: [-1.2, 1.0, 5.05],
      })],
      fx: { ...NOFX, curtain: true },
    };
  }
  if (name === 's8d') {
    // TWIST KEDUA (4): halaman kos di bawah hujan. Penjaga malam mendongak,
    // memegang HP jadul. Ia menurunkan maskernya: Ayah. Kamera az 90 (samping)
    // agar wajahnya terlihat 3/4 saat menengadah ke jendela. VO6 mengalir.
    // Papan nama "RAHM..." di dada (nameTag).
    return {
      ...B,
      people: [rahmat([0.5, 0, 11.5], {
        ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [25, 'idle', 'neutral']]), gaze: [-1.2, 2.5, 5.05],
      })],
      fx: { ...NOFX, nameTag: true },
    };
  }
  if (name === 's9a') {
    // RESOLUSI (1): teras kos, hujan mereda, lampu kuning. Raka berlari dari
    // bawah tangga (sudah di bawah — rig tidak bisa turun tangga), berhenti di
    // depan Ayah. Ayah gugup, menyodorkan nasi bungkus berkaret menyilang.
    // "Maaf, Nak. Ayah cuma mau tahu kamu sudah makan." (lf 0-88).
    const rx: [number, number] = pathAt([[0, -28.6, 9.5], [50, -28.2, 9.3], [93, -28.2, 9.3]], lf);
    return {
      ...B,
      people: [
        rahmat([-27.5, 0, 9.8], { ry: 180, ...seq(lf, [[0, 'present', 'worried'], [40, 'talk', 'sad']]), talk: lf >= 40 && lf < 89, gaze: [rx[0], 1.2, 9.3] }),
        raka([rx[0], 0, rx[1]], { ry: 0, ...seq(lf, [[0, 'walk', 'worried'], [50, 'idle', 'surprised']]), pace: 1.4, gaze: [-27.5, 1.2, 9.8] }),
      ],
      fx: { ...NOFX, nasiHand: true },
    };
  }
  if (name === 's9b') {
    // RESOLUSI (2): Raka memeluk Ayah erat (digambarkan berhadapan dekat —
    // rig tidak punya pose pelukan), lalu duduk di anak tangga, membuka nasi
    // bungkus bersama. VO7 mengalir ke s10.
    return {
      ...B,
      people: [
        rahmat([-28.6, 0.55, 8.5], { ry: 90, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-27.6, 1.0, 8.5] }),
        raka([-27.6, 0.55, 8.5], { ry: -90, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [-28.6, 1.0, 8.5] }),
      ],
      fx: { ...NOFX, nasiOpen: true },
    };
  }
  // s10 — penutup + CTA: CU HP Raka. Ia membuka blokir "Ayah", mengetik:
  // "Sudah makan, Yah? Besok aku traktir." Shot prop murni (pola pemenang s10).
  // VO8 berakhir 58.26; 1.74 dtk hening untuk SFX "ting" terakhir. CTA teks layar.
  return {
    ...B,
    people: [],
    fx: { ...NOFX, phoneUnblock: true, cta: true },
  };
};
