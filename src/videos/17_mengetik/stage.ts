// "Sedang Mengetik..." — staging (10 adegan / 11 beat, 60 detik).
// Naskah #6 Gen Z (verbatim: 17_mengetik-script.md, dari naskah-genz-001-010.pdf).
// Audio sudah direkam (mix 60.00 dtk); adegan diatur dari durasi audio ASLI (timeline.ts).
//
// RUANG:
// SEKOLAH (offset x 0, INTERIOR centre [0, 7]): kamar Raka (s1) + kelas (s2) +
// kantin (s3) + perpustakaan (s4) — satu ruang, dressing beda per beat.
//   Lantai 7x5.5, dinding belakang z=5, kasur [0.5, 8.8], papan tulis [0, 2.2, 5.34],
//   meja kantin/perpus [0, 8.0].
// MOBIL (offset x -14, TERBUKA + grade malam hujan): s5 + s8b, kursi mobil +
// surat PHK di kursi penumpang.
// AULA/HALAMAN (offset x +14, TERBUKA + grade): reuni (s6), close-up Nadia (s7),
// flashback studio (s8a), halaman malam + bangku (s9).
//
// BATASAN NASKAH (wajib): JANGAN perlihatkan wajah/nama asli penyiar "Kak Senja"
// sebelum adegan 8 — s5 hanya suara radio (tanpa wajah, tanpa nama); s8a papan
// nama "Kak Senja" pertama kali terlihat. Raka TIDAK PERNAH menatap kamera.
// Kilas balik s8a: TOD golden (pastel lewat grade). Gagap digambarkan hormat:
// Nadia tersendat = 'worried'/'sad', bukan bahan lelucon.
// Nadia remaja (nadiamuda) vs dewasa (nadiadew): model beda, jepit bintang sama.
import { V3, shotAt } from '../../engine/core/clock';
import { PersonP, seq } from '../../engine/chars/rig';
import { pathAt } from '../../engine/core/staging';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';

// ---- posisi properti (dipakai juga oleh takes.ts + set.tsx) ----
export const PHONE_CHAT: V3 = [0, 1.2, 7.4];    // layar retak: chat Nadia s1/s10
export const BOARD_KELAS: V3 = [0, 2.2, 5.34];  // papan tulis kelas s2
export const TABLE_SEKOLAH: V3 = [0, 0, 8.0];   // meja kantin/perpus
export const BOOK_NADIA: V3 = [-0.6, 0.8, 8.0]; // buku catatan Nadia s4
export const PHK_LETTER: V3 = [-13.5, 0.8, 8.2]; // surat PHK kursi penumpang s5
export const PHONE_DRAF: V3 = [14, 1.2, 7.4];   // folder Draf HP Nadia s6
export const MIRROR_POS: V3 = [13.2, 1.4, 5.6]; // cermin latihan Nadia s8a
export const NAME_SENJA: V3 = [15.2, 1.6, 7.0]; // papan nama "Kak Senja" s8a
export const BENCH_HALAMAN: V3 = [14, 0, 8.6];  // bangku halaman s9
export const PHONE_BALAS: V3 = [14, 1.2, 7.6];  // chat terkirim + balasan s9

const teenraka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teenraka', p, ...o } as PersonP);
const raka = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'raka', p, ...o } as PersonP);
const nadiamuda = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'nadiamuda', p, ...o } as PersonP);
const nadiadew = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'nadiadew', p, ...o } as PersonP);
const dimas = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'dimas', p, ...o } as PersonP);
const teman1 = (p: V3, o: Partial<PersonP> & { act?: any; expr?: any }): PersonP =>
  ({ who: 'teman1', p, ...o } as PersonP);

export type Stage = {
  people: PersonP[]; carts: CartP[]; extra: any[]; cars: CarP[]; meters: MeterP[];
  things: Things; clock: number; nStoryCars: number;
  fx: {
    title: string | null; fade: boolean;
    phoneHand: boolean; phoneChat: boolean; boardKelas: boolean;
    bookNadia: boolean; phkLetter: boolean; phoneDraf: boolean;
    mirror: boolean; nameSenja: boolean; bench: boolean;
    phoneBalas: boolean; phoneReply: boolean; cta: boolean;
  };
};

const NOFX = {
  title: null as string | null, fade: false,
  phoneHand: false, phoneChat: false, boardKelas: false,
  bookNadia: false, phkLetter: false, phoneDraf: false,
  mirror: false, nameSenja: false, bench: false,
  phoneBalas: false, phoneReply: false, cta: false,
};

export const stage = (f: number): Stage => {
  const { name, lf } = shotAt(f);
  const B = { carts: [], extra: [], cars: [], meters: [], things: {}, clock: 21, nStoryCars: 0 };

  if (name === 's1') {
    // HOOK: kamar Raka remaja malam, hanya cahaya HP. Close-up layar retak:
    // chat "Nadia", pesan terakhir "Selamat malam. Kamu hebat hari ini.",
    // tanda dibaca, "sedang mengetik..." muncul lalu hilang. VO1 (0-6.38).
    return {
      ...B,
      people: [
        teenraka([0.9, 0, 8.6], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad']]), gaze: [0, 1.2, 7.4],
        }),
      ],
      fx: { ...NOFX, title: lf >= 60 ? '1.095 PESAN. 0 BALASAN.' : null, phoneHand: true, phoneChat: true },
    };
  }
  if (name === 's2') {
    // LATAR: kelas SMP siang. Nadia berdiri membaca puisi, kalimat tersendat
    // (bibir bergerak, ekspresi worried). Beberapa anak menahan tawa. Raka
    // satu-satunya yang menatap serius. VO2 mengalir.
    return {
      ...B,
      people: [
        nadiamuda([-0.8, 0, 7.8], {
          ry: 0, ...seq(lf, [[0, 'talk', 'worried']]), gaze: [0.9, 1.2, 8.6],
        }),
        teenraka([0.9, 0, 8.6], {
          ry: 180, ...seq(lf, [[0, 'idle', 'neutral']]), gaze: [-0.8, 1.2, 7.8],
        }),
        teman1([-1.8, 0, 8.6], { ry: 0, ...seq(lf, [[0, 'idle', 'smirk']]), gaze: [-0.8, 1.2, 7.8] }),
      ],
      fx: { ...NOFX, boardKelas: true },
    };
  }
  if (name === 's3') {
    // MISDIRECT 1: kantin. Dimas menyodorkan HP Raka sambil menggeleng.
    // Dimas: "Bro, dibaca doang tiga tahun. Itu namanya ditolak halus."
    // (lf 0-135). Di meja seberang, Nadia + temannya tertawa kecil; Nadia
    // cepat-cepat menyembunyikan HP saat Raka menoleh. Raka: senyum dipaksakan.
    return {
      ...B,
      people: [
        dimas([-0.8, 0, 7.8], {
          ry: 0, ...seq(lf, [[0, 'present', 'smug'], [40, 'talk', 'smug']]), talk: lf >= 0 && lf < 136, gaze: [0.8, 1.2, 8.4],
        }),
        teenraka([0.8, 0, 8.4], {
          ry: 180, ...seq(lf, [[0, 'idle', 'fake']]), gaze: [-0.8, 1.2, 7.8],
        }),
        nadiamuda([1.7, 0, 8.8], {
          ry: 180, ...seq(lf, [[0, 'idle', 'happy'], [100, 'idle', 'worried']]), gaze: [0.8, 1.2, 8.4],
        }),
      ],
      fx: { ...NOFX, title: lf >= 100 ? 'DIA NGETAWAIN CHAT GUE?' : null, phoneHand: true },
    };
  }
  if (name === 's4') {
    // PETUNJUK: perpustakaan sore. Raka mengembalikan buku. Buku catatan kecil
    // Nadia terbuka di meja: "Se... Selamat malam..." + brosur lomba siaran
    // radio pelajar. Nadia datang, buru-buru menutup buku, bertatapan, lalu
    // berlari pergi. VO3 mengalir.
    const nx: [number, number] = pathAt([[0, -1.0, 8.2], [100, -1.0, 8.2], [135, -1.8, 9.2], [135, -1.8, 9.2]], lf);
    return {
      ...B,
      people: [
        teenraka([0.9, 0, 8.4], {
          ry: 180, ...seq(lf, [[0, 'present', 'neutral']]), gaze: [nx[0], 1.2, nx[1]],
        }),
        nadiamuda([nx[0], 0, nx[1]], {
          ry: 0, ...seq(lf, [[0, 'walk', 'worried'], [100, 'walk', 'worried']]), pace: 0.8, gaze: [0.9, 1.2, 8.4],
        }),
      ],
      fx: { ...NOFX, bookNadia: true },
    };
  }
  if (name === 's5') {
    // MISDIRECT 2 + KONFLIK: mobil tua Raka dewasa malam, hujan di kaca.
    // Teks "10 TAHUN KEMUDIAN". Raka memijat kening, surat PHK di kursi
    // penumpang. Radio menyala — suara Kak Senja (MAI_03, audio saja):
    // "Selamat malam. Kamu hebat hari ini." (lf 0-79). Raka tersenyum kecil.
    // VO4 mengalir (lf 94-245).
    return {
      ...B,
      people: [
        raka([-14.5, 0, 8.0], {
          ry: 0, sit: true, ...seq(lf, [[0, 'tired', 'tired'], [80, 'idle', 'sad']]), gaze: [-14.5, 1.0, 9.5],
        }),
      ],
      fx: { ...NOFX, title: lf < 60 ? '10 TAHUN KEMUDIAN' : null, phkLetter: true },
    };
  }
  if (name === 's6') {
    // TWIST PERTAMA: aula reuni, lampu kuning. Nadia dewasa (jepit bintang
    // biru yang sama) menghampiri Raka, menyodorkan HP: folder "Draf" —
    // ratusan pesan tak terkirim. Nadia: "Tiap malam aku ngetik. Tapi dulu...
    // aku takut kata-kataku salah lagi." (lf 0-141). VO5 mengalir (lf 146-294).
    return {
      ...B,
      people: [
        nadiadew([13.2, 0, 7.8], {
          ry: 180, ...seq(lf, [[0, 'present', 'sad'], [40, 'talk', 'sad']]), talk: lf >= 0 && lf < 142, gaze: [14.6, 1.2, 8.4],
        }),
        raka([14.6, 0, 8.4], {
          ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [13.2, 1.2, 7.8],
        }),
      ],
      fx: { ...NOFX, phoneDraf: true },
    };
  }
  if (name === 's7') {
    // TRANSISI: close-up Nadia tersenyum, mengucapkan kalimat itu dengan
    // lancar, tanpa tersendat: "Selamat malam. Kamu hebat hari ini."
    // (lf 0-79). Raka membeku. Desis radio samar (audio).
    return {
      ...B,
      people: [
        nadiadew([14.0, 0, 7.8], {
          ry: 180, ...seq(lf, [[0, 'talk', 'happy']]), talk: lf >= 0 && lf < 80, gaze: [13.0, 1.2, 8.6],
        }),
        raka([13.0, 0, 8.6], {
          ry: 0, ...seq(lf, [[0, 'idle', 'surprised']]), gaze: [14.0, 1.2, 7.8],
        }),
      ],
      fx: { ...NOFX },
    };
  }
  if (name === 's8a') {
    // TWIST KEDUA (1): FLASHBACK pastel (TOD golden). Nadia remaja berlatih
    // membaca kalimat itu di depan cermin, tiap malam; Nadia dewasa di studio
    // radio, papan nama "Kak Senja". Nadia: "Kalimat kamu yang ngajarin aku
    // berani ngomong. Sekarang tiap malam aku bacain buat ribuan orang."
    // (lf 0-169).
    return {
      ...B,
      people: [
        nadiamuda([13.2, 0, 7.8], {
          ry: 0, ...seq(lf, [[0, 'talk', 'worried'], [80, 'talk', 'happy']]), talk: lf >= 0 && lf < 170, gaze: [13.2, 1.4, 5.6],
        }),
        nadiadew([15.2, 0, 8.4], {
          ry: 180, ...seq(lf, [[0, 'talk', 'happy']]), gaze: [13.2, 1.2, 7.8],
        }),
      ],
      fx: { ...NOFX, mirror: true, nameSenja: true },
    };
  }
  if (name === 's8b') {
    // TWIST KEDUA (2): Raka teringat malam-malam di mobil, suara radio yang
    // menemaninya setelah PHK. VO6 mengalir. Raka: tertawa sambil menangis,
    // mengusap mata.
    return {
      ...B,
      people: [
        raka([-14.5, 0, 8.0], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'sad'], [90, 'idle', 'happy']]), gaze: [-14.5, 1.0, 9.5],
        }),
      ],
      fx: { ...NOFX, phkLetter: true },
    };
  }
  if (name === 's9') {
    // RESOLUSI: halaman sekolah malam, lampu taman. Raka dan Nadia duduk di
    // bangku. Raka membuka chat lama, mengetik: "Selamat malam. Kamu hebat
    // hari ini." Terkirim. Tanda dibaca. Balasan muncul. VO7 mengalir.
    return {
      ...B,
      people: [
        raka([13.4, 0, 8.6], {
          ry: 0, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [14.6, 1.2, 8.6],
        }),
        nadiadew([14.6, 0, 8.6], {
          ry: 180, sit: true, ...seq(lf, [[0, 'idle', 'happy']]), gaze: [13.4, 1.2, 8.6],
        }),
      ],
      fx: { ...NOFX, bench: true, phoneBalas: true },
    };
  }
  // s10 — penutup + CTA: close-up layar retak. Balasan Nadia: "Kamu juga.
  // Dari dulu." + emoji bintang biru. SFX "tik-tik-tik" terakhir, bunyi pesan
  // masuk lembut, hening. CTA teks layar.
  return {
    ...B,
    people: [],
    fx: { ...NOFX, phoneReply: true, cta: true },
  };
};
