// "KAKAKKU HILANG, UTANGNYA TINGGAL DI AKU (EP50 Part 3)" — timeline 60 detik, 10 adegan, 30 fps.
// Timing kata ASLI dari public/audio/50_ktpkakak3_timing.json (audio final 60,000000 dtk,
// jeda 0,45 dtk sebelum "aplikasi keempat", SFX notif jelas s6/s9, backsound tegang 1-7/
// tenang 8/potong mendadak 9 — semua sudah di mix final). Caption chunk sinkron kata asli.
import { V3 } from '../../engine/core/clock';

export const WORDS: [string, number, number][] = [["Jangan", 0.13, 0.52], ["gembok", 0.52, 0.91], ["dulu,", 0.91, 1.34], ["Bu.", 1.34, 1.66], ["Kontrakan", 2.07, 2.57], ["ini,", 2.57, 3.18], ["saya", 3.18, 3.45], ["yang", 3.45, 3.71], ["bayar.", 3.71, 4.16], ["Semalam", 5.18, 5.51], ["sebelumnya,", 5.51, 6.01], ["istri", 6.01, 6.42], ["kakakku", 6.42, 6.76], ["datang", 6.76, 7.05], ["menggendong", 7.05, 7.55], ["bayi.", 7.55, 7.85], ["Dia", 7.85, 8.38], ["bahkan", 8.38, 8.68], ["tidak", 8.68, 8.94], ["tahu", 8.94, 9.15], ["soal", 9.15, 9.37], ["pinjol", 9.37, 9.67], ["itu.", 9.67, 9.935], ["Mas", 11.18, 11.36], ["Dimas", 11.36, 11.62], ["hilang", 11.62, 11.92], ["tiga", 11.92, 12.15], ["hari,", 12.15, 12.41], ["Ka.", 12.41, 12.63], ["Besok", 12.63, 13.07], ["kontrakan", 13.07, 13.6], ["kami", 13.6, 13.82], ["diusir.", 13.82, 14.21], ["Sewa", 14.21, 14.61], ["yang", 14.61, 14.83], ["nunggak", 14.83, 15.27], ["satu", 15.27, 15.5], ["juta", 15.5, 15.72], ["lima", 15.72, 15.94], ["ratus.", 15.94, 16.42], ["Saldoku", 17.17, 17.42], ["empat", 17.42, 17.61], ["puluh", 17.61, 17.8], ["tujuh", 17.8, 17.99], ["ribu.", 17.99, 18.21], ["Tagihanku", 18.21, 18.67], ["sebelas", 18.67, 18.92], ["juta", 18.92, 19.08], ["empat", 19.08, 19.28], ["ratus.", 19.28, 19.53], ["Dan", 19.53, 19.66], ["rekaman", 19.66, 20.06], ["kakakku", 20.06, 20.31], ["masih", 20.31, 20.5], ["kusimpan.", 20.5, 20.84], ["Ibu", 20.84, 21.12], ["menangis,", 21.12, 21.43], ["jadi", 21.43, 21.6], ["kutelepon", 21.6, 21.98], ["Kak", 21.98, 22.11], ["Dimas", 22.11, 22.3], ["malam", 22.3, 22.49], ["itu", 22.49, 22.62], ["juga.", 22.62, 22.887], ["Kutelepon", 23.18, 23.52], ["Kak", 23.52, 23.67], ["Dimas.", 23.67, 23.95], ["Tidak", 23.95, 24.34], ["aktif.", 24.34, 24.88], ["Kosnya", 24.88, 25.13], ["kosong.", 25.13, 25.44], ["Kata", 25.44, 25.8], ["tetangga,", 25.8, 26.15], ["dia", 26.15, 26.37], ["pergi", 26.37, 26.59], ["bawa", 26.59, 26.77], ["satu", 26.77, 26.95], ["tas,", 26.95, 27.21], ["ninggalin", 27.21, 27.67], ["utang", 27.67, 27.89], ["di", 27.89, 28.0], ["warung.", 28.0, 28.35], ["Tiba-tiba", 29.17, 29.62], ["ada", 29.62, 29.89], ["transfer", 29.89, 30.3], ["masuk.", 30.3, 31.04], ["Dua", 31.04, 31.23], ["ratus", 31.23, 31.52], ["ribu.", 31.52, 32.09], ["Dari", 32.09, 32.33], ["nomor", 32.33, 32.62], ["yang", 32.62, 32.86], ["tidak", 32.86, 33.14], ["kukenal,", 33.14, 33.62], ["tanpa", 33.62, 33.91], ["nama.", 33.91, 34.271], ["Kurang", 35.18, 35.43], ["satu", 35.43, 35.61], ["juta", 35.61, 35.8], ["tiga", 35.8, 35.99], ["ratus.", 35.99, 36.53], ["Kuberanikan", 36.53, 36.95], ["minta", 36.95, 37.17], ["kasbon", 37.17, 37.43], ["ke", 37.43, 37.55], ["bosku.", 37.55, 37.83], ["Kujujur:", 37.83, 38.33], ["ini", 38.33, 38.66], ["buat", 38.66, 38.85], ["bayi", 38.85, 39.04], ["kakakku,", 39.04, 39.44], ["bukan", 39.44, 39.8], ["buat", 39.8, 39.98], ["judi.", 39.98, 40.27], ["Pagi", 41.18, 41.4], ["itu", 41.4, 41.59], ["kubayar", 41.59, 42.04], ["lunas", 42.04, 42.31], ["satu", 42.31, 42.53], ["juta", 42.53, 42.83], ["lima", 42.83, 43.06], ["ratus.", 43.06, 43.48], ["Gemboknya", 43.48, 44.09], ["batal.", 44.09, 44.44], ["Bayi", 44.44, 44.85], ["itu", 44.85, 45.04], ["tidak", 45.04, 45.4], ["jadi", 45.4, 45.63], ["tidur", 45.63, 45.9], ["di", 45.9, 46.04], ["jalan.", 46.04, 46.43], ["Lalu", 47.13, 47.31], ["nomor", 47.31, 47.53], ["misterius", 47.53, 47.88], ["itu", 47.88, 48.03], ["mengirim", 48.03, 48.35], ["pesan:", 48.35, 48.77], ["Maaf,", 48.77, 48.99], ["Ka.", 48.99, 49.33], ["Jangan", 49.33, 49.58], ["cari", 49.58, 49.76], ["aku.", 49.76, 50.12], ["Itu", 50.12, 50.27], ["Kak", 50.27, 50.42], ["Dimas.", 50.42, 50.86], ["Dan", 50.86, 51.01], ["detik", 51.01, 51.23], ["itu", 51.23, 51.38], ["juga", 51.38, 51.594], ["aplikasi", 52.054, 52.404], ["keempat", 52.404, 52.714], ["muncul.", 52.714, 53.234], ["Atas", 53.234, 53.434], ["nama", 53.434, 53.644], ["Ibu.", 53.644, 53.886], ["Dulu", 54.13, 54.28], ["Ibu", 54.28, 54.41], ["bilang,", 54.41, 54.66], ["kakakmu", 54.66, 55.02], ["lagi", 55.02, 55.18], ["susah.", 55.18, 55.42], ["Sekarang", 55.42, 55.85], ["yang", 55.85, 56.0], ["susah,", 56.0, 56.22], ["kami", 56.22, 56.48], ["semua.", 56.48, 56.72], ["Rekaman", 56.72, 57.13], ["ini", 57.13, 57.26], ["masih", 57.26, 57.44], ["harus", 57.44, 57.63], ["kusimpan", 57.63, 57.9], ["demi", 57.9, 58.06], ["Ibu?", 58.06, 58.25], ["Tulis", 58.25, 58.43], ["di", 58.43, 58.71], ["komentar.", 58.71, 59.04], ["Part", 59.04, 59.34], ["empat", 59.34, 59.53], ["besok.", 59.53, 59.872]];
export const CAPS: [number, number][] = [[0, 2], [3, 5], [6, 8], [9, 11], [12, 14], [15, 17], [18, 20], [21, 22], [23, 25], [26, 28], [29, 31], [32, 34], [35, 37], [38, 39], [40, 42], [43, 45], [46, 48], [49, 51], [52, 54], [55, 57], [58, 60], [61, 63], [64, 66], [67, 69], [70, 72], [73, 75], [76, 78], [79, 81], [82, 84], [85, 87], [88, 90], [91, 93], [94, 95], [96, 98], [99, 101], [102, 104], [105, 107], [108, 110], [111, 113], [114, 116], [117, 119], [120, 122], [123, 125], [126, 128], [129, 130], [131, 133], [134, 136], [137, 139], [140, 142], [143, 145], [146, 148], [149, 151], [152, 154], [155, 157], [158, 160], [161, 163], [164, 166], [167, 169], [170, 172], [173, 175], [176, 178]];
export const WORDS_REAL: [string, number, number][] = WORDS;
export const SHOT_START: Record<string, number> = {"s1": 0, "s2": 150, "s3": 330, "s4": 510, "s5": 690, "s6": 870, "s7": 1050, "s8": 1230, "s9": 1410, "s10": 1620};
export const SHOT_REAL: Record<string, number> = {"s1": 0.0, "s2": 5.0, "s3": 11.0, "s4": 17.0, "s5": 23.0, "s6": 29.0, "s7": 35.0, "s8": 41.0, "s9": 47.0, "s10": 54.0};
export const OLD_TOTAL = 1800;
export const END_REAL = 60;
export const VOICE_END = 60;
export const WARP: [number, number][] = [[0, 0], [60, 60]];
export const warp = (t: number) => t;
export const NARRATION: { shot: string; text: string }[] = [
  {
    "shot": "s1",
    "text": "VO: Jangan gembok dulu, Bu. Kontrakan ini, saya yang bayar."
  },
  {
    "shot": "s2",
    "text": "VO: Semalam sebelumnya, istri kakakku datang menggendong bayi. Dia bahkan tidak tahu soal pinjol itu."
  },
  {
    "shot": "s3",
    "text": "VO: Mas Dimas hilang tiga hari, Ka. Besok kontrakan kami diusir. Sewa yang nunggak satu juta lima ratus."
  },
  {
    "shot": "s4",
    "text": "VO: Saldoku empat puluh tujuh ribu. Tagihanku sebelas juta empat ratus. Dan rekaman kakakku masih kusimpan. Ibu menangis, jadi kutelepon Kak Dimas malam itu juga."
  },
  {
    "shot": "s5",
    "text": "VO: Kutelepon Kak Dimas. Tidak aktif. Kosnya kosong. Kata tetangga, dia pergi bawa satu tas, ninggalin utang di warung."
  },
  {
    "shot": "s6",
    "text": "VO: Tiba-tiba ada transfer masuk. Dua ratus ribu. Dari nomor yang tidak kukenal, tanpa nama."
  },
  {
    "shot": "s7",
    "text": "VO: Kurang satu juta tiga ratus. Kuberanikan minta kasbon ke bosku. Kujujur: ini buat bayi kakakku, bukan buat judi."
  },
  {
    "shot": "s8",
    "text": "VO: Pagi itu kubayar lunas satu juta lima ratus. Gemboknya batal. Bayi itu tidak jadi tidur di jalan."
  },
  {
    "shot": "s9",
    "text": "VO: Lalu nomor misterius itu mengirim pesan: Maaf, Ka. Jangan cari aku. Itu Kak Dimas. Dan detik itu juga aplikasi keempat muncul. Atas nama Ibu."
  },
  {
    "shot": "s10",
    "text": "VO: Dulu Ibu bilang, kakakmu lagi susah. Sekarang yang susah, kami semua. Rekaman ini masih harus kusimpan demi Ibu? Tulis di komentar. Part empat besok."
  }
];
