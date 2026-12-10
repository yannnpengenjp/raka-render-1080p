// "Paket Tanpa Pengirim" — staging (10 adegan / 11 beat, 60 detik).
// Naskah #7 Gen Z (verbatim: 18_paket-script.md).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// RUMAH (offset x 0, INTERIOR centre [0, 7]): teras + kamar Raka + kamar Ibu.
//   Lantai 7x5.5, dinding belakang z=5, pintu depan [-1.5, 5.36], tumpukan paket
//   berlakban biru di depan pintu, laci lemari kamar Ibu [1.8, 7.8], ranjang Raka.
// KELAS (offset x -14, INTERIOR kedua — hanya mesh, tanpa INTERIOR kedua di look):
//   lantai + dinding jauh z 12.5, bangku kelas, papan tulis.
// LAUNDRY (offset x +14, TERBUKA): mesin cuci di dinding belakang, counter,
//   motor bebek tua (s8b flashback memakai zona ini dengan TOD golden).
//
// BATASAN NASKAH (wajib): JANGAN tampakkan wajah kurir sebelum adegan 8 —
// s4 hanya punggung (view 'back', az 180 pola Harun roti); s8a kurir punggung
// di awal beat, lalu diganti ibupaket saat helm "terangkat" (lf>=70).
// Raka TIDAK PERNAH menatap kamera. Kilas balik s8b memakai TOD golden (pastel).
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const DOOR_HOME: V3 = [-1.5, 1.1, 5.36]; // pintu depan rumah
export const PACK_STACK: V3 = [-1.5, 0.5, 6.6]; // tumpukan paket di depan pintu
export const PHONE_CU: V3 = [1.1, 1.2, 7.2];   // layar HP keranjang s2/s9 (di samping kepala Raka, bukan di belakangnya)
export const BOOK_LACI: V3 = [1.2, 1.0, 7.6];  // buku catatan + lakban s7
export const COUNTER_LAUNDRY: V3 = [14.6, 0, 6.4]; // counter laundry
export const MOTOR_POS: V3 = [14.8, 0, 7.6];   // motor bebek tua s8b
export const PACKET_HAND: V3 = [-1.2, 1.0, 6.0]; // paket di tangan kurir s4

const teenraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const raka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka', p, ...o } as PersonP);
const ibu = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'ibupaket', p, ...o } as PersonP);
const kurir = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'kurir', p, ...o } as PersonP);
const nadia = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'nadiamuda', p, ...o } as PersonP);
const dodi = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'dodi', p, ...o } as PersonP);
const penjaga = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'mbakkasir', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    packStack: boolean; packHand: boolean; phoneScreen: boolean; bookOpen: boolean;
    letterDoor: boolean; motor: boolean; cta: boolean; monthTitle: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  packStack: false, packHand: false, phoneScreen: false, bookOpen: false,
  letterDoor: false, motor: false, cta: false, monthTitle: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 21, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: teras malam, neon berkedip. Tumpukan paket berlakban biru di depan
    // pintu, label pengirim kosong. Raka remaja mematung memegang HP retak.
    // VO1 (0-6.83). Judul muncul lf>=40.
    return {
      ...B,
      people: [teenraka([-0.2, 0, 7.6], {
        ry: 180, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [-1.5, 0.8, 6.6],
      })],
      fx: { ...NOFX, title: lf >= 40 ? 'AKU NGGAK PERNAH CHECKOUT.' : null, packStack: true },
    };
  }
  if (name === 's2') {
    // LATAR: kamar Raka malam. Layar HP: keranjang belanja (sepatu futsal,
    // headset, komik, jaket). Ibu pamit di pintu kamar (lf 0-71).
    // Ibu: "Ibu shift malam di laundry ya, Ka. Kunci pintunya." (6.98-9.34)
    // VO2 mengalir (9.49-13.21).
    return {
      ...B,
      people: [
        teenraka([0.5, 0, 7.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [71, 'idle', 'sad']]), gaze: [1.1, 1.2, 7.2],
        }),
        ibu([1.9, 0, 6.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [71, 'walk', 'neutral']]),
          talk: lf >= 0 && lf < 72, gaze: [0.5, 1.2, 7.6],
        }),
      ],
      fx: { ...NOFX, phoneScreen: true },
    };
  }
  if (name === 's3') {
    // MISDIRECT 1: kelas jam istirahat. Raka pamer sepatu futsal baru.
    // Dodi: "Hati-hati, Ka. Itu modus..." (lf 0-102). Nadia tersenyum malu
    // di belakang, menunduk saat Raka menoleh. VO3 mengalir.
    return {
      ...B,
      people: [
        teenraka([-14.6, 0, 7.4], {
          ry: 0, ...seq(lf, [[0, 'present', 'happy'], [102, 'idle', 'happy']]), gaze: [-13.4, 1.2, 7.4],
        }),
        dodi([-13.4, 0, 7.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [20, 'talk', 'worried']]),
          talk: lf >= 0 && lf < 103, gaze: [-14.6, 1.2, 7.4],
        }),
        nadia([-15.4, 0, 6.6], {
          ry: 0, ...seq(lf, [[0, 'idle', 'happy'], [120, 'idle', 'worried']]), gaze: [-14.6, 1.2, 7.4],
        }),
      ],
      fx: { ...NOFX, title: lf >= 150 ? 'SECRET ADMIRER?' : null },
    };
  }
  if (name === 's4') {
    // PETUNJUK: teras Jumat malam. Kurir berjaket biru datang ("tin-tin"),
    // menyodorkan paket. PUNGGUNG SAJA (view back) — wajah kurir rahasia.
    // Kurir: "Udah lunas..." (lf 0-92). Sarung tangan robek + plester bintang
    // = prop kecil di tangan kanan kurir (SetAfter).
    return {
      ...B,
      people: [
        kurir([-1.2, 0, 6.0], {
          ry: 0, view: 'back', ...seq(lf, [[0, 'idle', 'neutral'], [40, 'present', 'neutral']]),
          talk: lf >= 0 && lf < 93, gaze: [0.5, 1.2, 7.6],
        }),
        teenraka([0.5, 0, 7.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [60, 'idle', 'happy']]), gaze: [-1.2, 1.2, 6.0],
        }),
      ],
      fx: { ...NOFX, packStack: true, packHand: lf >= 40 && lf < 96 },
    };
  }
  if (name === 's5') {
    // MONTASE + MISDIRECT 2: satu beat di teras — Raka menempel surat di pintu
    // ("Kamu siapa? Nadia ya?"), paket kaos kaki dinosaurus sudah datang.
    // VO5 mengalir. Surat hilang diganti stiker bintang (prop pintu).
    return {
      ...B,
      people: [teenraka([-0.6, 0, 7.0], {
        ry: 180, ...seq(lf, [[0, 'present', 'happy'], [45, 'idle', 'worried']]), gaze: [-1.5, 1.4, 5.36],
      })],
      fx: { ...NOFX, title: lf >= 40 ? 'AKUN KU DIRETAS?' : null, packStack: true, letterDoor: true },
    };
  }
  if (name === 's6') {
    // KONFLIK: laundry 24 jam malam. Raka masuk membawa surat untuk Ibu.
    // Penjaga di balik counter menggeleng.
    // Penjaga: "Bu Rini? Sudah nggak kerja di sini dari tiga bulan lalu." (lf 0-88)
    // VO6 mengalir (lf 91-244).
    return {
      ...B,
      people: [
        teenraka([13.0, 0, 7.8], {
          ry: 0, ...seq(lf, [[0, 'walk', 'worried'], [50, 'idle', 'worried'], [88, 'idle', 'sad']]),
          pace: 0.7, gaze: [14.6, 1.2, 6.4],
        }),
        penjaga([14.6, 0, 6.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'neutral'], [20, 'talk', 'neutral']]),
          talk: lf >= 0 && lf < 89, gaze: [13.0, 1.2, 7.8],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's7') {
    // TWIST PERTAMA: kamar Ibu, lampu temaram. Raka membuka laci lemari:
    // gulungan lakban biru, lembaran stiker bintang, buku catatan kecil.
    // HP lama Ibu login akun Raka. VO7 mengalir. CU buku via prop target.
    return {
      ...B,
      people: [teenraka([0.8, 0, 7.6], {
        ry: 180, ...seq(lf, [[0, 'idle', 'surprised'], [60, 'idle', 'sad']]), gaze: [1.2, 1.0, 7.6],
      })],
      fx: { ...NOFX, bookOpen: true },
    };
  }
  if (name === 's8a') {
    // TWIST KEDUA: teras hujan rintik. Kurir datang lagi. Raka tidak membuka
    // paketnya; ia memandangi sarung tangan robek + plester bintang.
    // Raka: "Bu, buka helmnya." (lf 0-49). Kaca helm terangkat: wajah Ibu.
    // Kurir punggung lf<54; Ibu menghadap Raka lf>=54.
    // Ibu: "Laundry nggak cukup, Ka..." (lf 54-206). Pelukan di akhir beat.
    const hug: [number, number] = pathAt([[0, 0.6, 7.8], [150, -0.4, 6.8], [210, -0.4, 6.8]], lf);
    const showIbu = lf >= 54;
    return {
      ...B,
      people: [
        ...(showIbu ? [] : [kurir([-1.2, 0, 6.0], {
          ry: 0, view: 'back', ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [0.6, 1.2, 7.8],
        })]),
        ...(showIbu ? [ibu([-1.2, 0, 6.0], {
          ry: 0, ...seq(lf, [[0, 'idle', 'sad'], [30, 'talk', 'sad']]),
          talk: lf >= 54 && lf < 207, gaze: [hug[0], 1.2, hug[1]],
        })] : []),
        teenraka([hug[0], 0, hug[1]], {
          ry: 180, ...seq(lf, [[0, 'idle', 'worried'], [49, 'idle', 'sad'], [150, 'walk', 'sad']]),
          pace: 0.5, talk: lf >= 0 && lf < 50, gaze: [-1.2, 1.2, 6.0],
        }),
      ],
      fx: { ...NOFX, packStack: true },
    };
  }
  if (name === 's8b') {
    // FLASHBACK PASTEL (TOD golden): Ibu di lampu merah, motor penuh paket,
    // menghitung uang receh, menempel stiker bintang di paket Raka.
    // VO8 mengalir. Zona laundry dipakai sebagai jalan (motor + paket).
    return {
      ...B,
      people: [ibu([14.0, 0, 7.6], {
        ry: 180, ...seq(lf, [[0, 'present', 'happy'], [60, 'idle', 'happy']]), gaze: [14.8, 1.0, 7.6],
      })],
      fx: { ...NOFX, motor: true, packStack: false },
    };
  }
  if (name === 's9') {
    // RESOLUSI: kamar Raka malam itu juga. Layar HP: Raka menghapus semua
    // barang di keranjang, mengetik "sarung tangan motor, ukuran S, wanita",
    // menekan Checkout dengan uang tabungan. VO9 mengalir ke s10.
    return {
      ...B,
      people: [teenraka([0.5, 0, 7.6], {
        ry: 180, ...seq(lf, [[0, 'idle', 'sad'], [50, 'idle', 'happy']]), gaze: [1.1, 1.2, 7.2],
      })],
      fx: { ...NOFX, phoneScreen: true },
    };
  }
  // s10 — penutup + CTA: teras pagi, 15 tahun kemudian. Raka dewasa menaruh
  // paket berlakban biru di depan pintu rumah Ibu, membunyikan klakson motor.
  // "Tin-tin." CTA teks layar.
  return {
    ...B,
    people: [raka([-0.8, 0, 7.2], {
      ry: 180, ...seq(lf, [[0, 'present', 'happy'], [40, 'idle', 'happy']]), gaze: [-1.5, 0.8, 6.6],
    })],
    fx: { ...NOFX, packStack: true, cta: true },
  };
};
