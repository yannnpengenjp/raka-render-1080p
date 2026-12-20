// EP51 Part 4 — VO tempo natural intonasi per adegan, durasi 75.55 dtk (tidak dipaksa 60).
import { V3 } from '../../engine/core/clock';
export const WORDS: [string, number, number][] = [["Dulu", 0.11, 0.37], ["Ibu", 0.37, 0.76], ["selalu", 0.76, 1.13], ["bela", 1.13, 1.39], ["Kak", 1.39, 1.61], ["Dimas.", 1.61, 2.055], ["Hari", 2.289, 2.509], ["ini", 2.509, 2.699], ["Ibu", 2.699, 2.979], ["pegang", 2.979, 3.289], ["tagihan", 3.289, 3.639], ["atas", 3.639, 3.869], ["namanya", 3.869, 4.229], ["sendiri.", 4.229, 4.682], ["Lima", 4.901, 5.391], ["juta!", 5.391, 6.181], ["Semalam", 6.63, 6.99], ["sebelumnya,", 6.99, 7.73], ["aplikasi", 7.73, 8.13], ["keempat", 8.13, 8.49], ["muncul.", 8.49, 8.92], ["Atas", 9.154, 9.504], ["nama", 9.504, 9.864], ["Ibu.", 9.864, 10.392], ["Padahal", 10.626, 10.956], ["Kak", 10.956, 11.366], ["Dimas", 11.366, 11.616], ["baru", 11.616, 11.836], ["kirim", 11.836, 12.086], ["dua", 12.086, 12.256], ["ratus", 12.256, 12.516], ["ribu,", 12.516, 12.766], ["terus", 12.766, 13.256], ["hilang", 13.256, 13.546], ["lagi.", 13.546, 13.879], ["Raka...", 14.277, 14.907], ["Ibu", 14.907, 15.107], ["yang", 15.107, 15.347], ["kasih", 15.347, 15.697], ["KTP-mu", 15.697, 16.027], ["ke", 16.027, 16.177], ["dia.", 16.177, 16.487], ["Sekarang", 16.768, 17.348], ["nama", 17.348, 17.598], ["Ibu", 17.598, 17.808], ["juga", 17.808, 18.068], ["dia", 18.068, 18.278], ["pakai?", 18.278, 18.683], ["Tagihanku", 19.087, 19.607], ["sebelas", 19.607, 20.037], ["juta", 20.037, 20.317], ["empat", 20.317, 20.647], ["ratus.", 20.647, 21.16], ["Tagihan", 21.356, 21.806], ["Ibu", 21.806, 22.046], ["lima", 22.046, 22.426], ["juta.", 22.426, 22.859], ["Totalnya", 23.056, 23.546], ["enam", 23.546, 23.946], ["belas", 23.946, 24.286], ["juta", 24.286, 24.576], ["empat", 24.576, 24.906], ["ratus.", 24.906, 25.449], ["Saldoku?", 25.683, 26.073], ["Empat", 26.073, 26.543], ["puluh", 26.543, 26.873], ["tujuh", 26.873, 27.123], ["ribu.", 27.123, 27.45], ["Pagi", 27.826, 28.036], ["itu,", 28.036, 28.246], ["untuk", 28.246, 28.716], ["pertama", 28.716, 29.126], ["kalinya,", 29.126, 29.486], ["Ibu", 29.486, 29.876], ["berdiri", 29.876, 30.206], ["di", 30.206, 30.336], ["pihakku.", 30.336, 30.882], ["Kami", 31.116, 31.366], ["lapor", 31.366, 31.666], ["ke", 31.666, 31.826], ["aplikasinya.", 31.826, 32.54], ["Minta", 32.759, 33.189], ["tagihan", 33.189, 33.769], ["Ibu", 33.769, 34.019], ["dibekukan.", 34.019, 34.769], ["Aplikasinya", 35.169, 35.889], ["minta", 35.889, 36.269], ["bukti.", 36.269, 36.892], ["Bukti", 37.136, 37.486], ["terkuatku", 37.486, 38.026], ["cuma", 38.026, 38.266], ["satu:", 38.266, 38.766], ["rekaman", 38.766, 39.146], ["pengakuan", 39.146, 39.616], ["Kak", 39.616, 39.816], ["Dimas.", 39.816, 40.214], ["Kalau", 40.462, 40.802], ["kukirim,", 40.802, 41.302], ["kakakku", 41.302, 41.972], ["ketahuan.", 41.972, 42.604], ["Belum", 43.022, 43.282], ["sempat", 43.282, 43.592], ["kukirim,", 43.592, 43.982], ["email", 43.982, 44.482], ["masuk.", 44.482, 44.935], ["Pengajuan", 45.168, 45.718], ["kerjaku", 45.718, 46.158], ["ditolak.", 46.158, 46.812], ["Alasannya:", 47.083, 47.583], ["riwayat", 47.583, 48.163], ["kreditku", 48.163, 48.653], ["masuk", 48.653, 48.933], ["daftar", 48.933, 49.403], ["hitam.", 49.403, 49.808], ["Kirim", 50.216, 50.486], ["rekamannya,", 50.486, 51.026], ["Ka.", 51.026, 51.266], ["Kamu", 51.266, 51.726], ["nggak", 51.726, 52.006], ["salah.", 52.006, 52.422], ["Ibu", 52.676, 52.926], ["yang", 52.926, 53.246], ["dulu", 53.246, 53.566], ["salah.", 53.566, 54.162], ["Rekaman", 54.433, 54.753], ["kukirim.", 54.753, 55.373], ["Tagihan", 55.373, 55.693], ["Ibu", 55.693, 55.863], ["dibekukan", 55.863, 56.263], ["sementara.", 56.263, 56.769], ["Dendanya", 56.988, 57.508], ["berhenti.", 57.508, 58.187], ["Malamnya,", 58.517, 58.947], ["perusahaan", 58.947, 59.527], ["impianku", 59.527, 59.917], ["menelepon.", 59.917, 60.462], ["Gaji", 60.706, 60.966], ["tujuh", 60.966, 61.366], ["juta.", 61.366, 61.778], ["Besok", 62.037, 62.447], ["aku", 62.447, 62.657], ["harus", 62.657, 62.947], ["bawa", 62.947, 63.197], ["SKCK...", 63.197, 63.537], ["dan", 63.537, 63.747], ["riwayat", 63.747, 64.127], ["kredit", 64.127, 64.467], ["yang", 64.467, 64.717], ["bersih.", 64.717, 65.176], ["Dulu", 65.562, 65.842], ["Ibu", 65.842, 66.302], ["selalu", 66.302, 66.692], ["bela", 66.692, 66.982], ["Kak", 66.982, 67.222], ["Dimas.", 67.222, 67.697], ["Sekarang", 67.941, 68.461], ["Ibu", 68.461, 68.821], ["juga", 68.821, 69.131], ["jadi", 69.131, 69.441], ["korban.", 69.441, 70.074], ["Kalian", 70.346, 70.636], ["bisa", 70.636, 70.846], ["memaafkan", 70.846, 71.256], ["kakak,", 71.256, 71.776], ["kalau", 71.776, 72.036], ["Ibu", 72.036, 72.206], ["juga", 72.206, 72.426], ["dikhianati?", 72.426, 72.989], ["Tulis", 73.232, 73.482], ["di", 73.482, 73.622], ["komentar.", 73.622, 74.312], ["Part", 74.312, 74.532], ["lima", 74.532, 74.832], ["besok.", 74.832, 75.289]];
export const CAPS: [number, number][] = [[0, 2], [3, 5], [6, 8], [9, 11], [12, 13], [14, 15], [16, 18], [19, 21], [22, 24], [25, 27], [28, 30], [31, 32], [33, 34], [35, 37], [38, 40], [41, 43], [44, 45], [46, 47], [48, 50], [51, 53], [54, 56], [57, 59], [60, 62], [63, 65], [66, 67], [68, 70], [71, 73], [74, 76], [77, 79], [80, 82], [83, 84], [85, 87], [88, 90], [91, 93], [94, 96], [97, 99], [100, 102], [103, 105], [106, 108], [109, 111], [112, 113], [114, 116], [117, 119], [120, 122], [123, 125], [126, 128], [129, 131], [132, 134], [135, 137], [138, 140], [141, 143], [144, 146], [147, 148], [149, 151], [152, 154], [155, 157], [158, 160], [161, 163], [164, 166], [167, 169], [170, 171], [172, 173]];
export const WORDS_REAL: [string, number, number][] = WORDS;
export const SHOT_START: Record<string, number> = {"s1": 0, "s2": 194, "s3": 424, "s4": 568, "s5": 830, "s6": 1050, "s7": 1286, "s8": 1501, "s9": 1752, "s10": 1963};
export const SHOT_REAL: Record<string, number> = {"s1": 0.0, "s2": 6.46, "s3": 14.117, "s4": 18.927, "s5": 27.666, "s6": 34.999, "s7": 42.852, "s8": 50.046, "s9": 58.387, "s10": 65.432};
export const OLD_TOTAL = 2266;
export const END_REAL = 75.55;
export const VOICE_END = 75.55;
export const WARP: [number, number][] = [[0, 0], [75.55, 75.55]];
export const warp = (t: number) => t;
export const NARRATION: { shot: string; text: string }[] = [
 {
  "shot": "s1",
  "text": "VO: Dulu Ibu selalu bela Kak Dimas. Hari ini Ibu pegang tagihan atas namanya sendiri. Lima juta!"
 },
 {
  "shot": "s2",
  "text": "VO: Semalam sebelumnya, aplikasi keempat muncul. Atas nama Ibu. Padahal Kak Dimas baru kirim dua ratus ribu, terus hilang lagi."
 },
 {
  "shot": "s3",
  "text": "VO: Raka... Ibu yang kasih KTP-mu ke dia. Sekarang nama Ibu juga dia pakai?"
 },
 {
  "shot": "s4",
  "text": "VO: Tagihanku sebelas juta empat ratus. Tagihan Ibu lima juta. Totalnya enam belas juta empat ratus. Saldoku? Empat puluh tujuh ribu."
 },
 {
  "shot": "s5",
  "text": "VO: Pagi itu, untuk pertama kalinya, Ibu berdiri di pihakku. Kami lapor ke aplikasinya. Minta tagihan Ibu dibekukan."
 },
 {
  "shot": "s6",
  "text": "VO: Aplikasinya minta bukti. Bukti terkuatku cuma satu: rekaman pengakuan Kak Dimas. Kalau kukirim, kakakku ketahuan."
 },
 {
  "shot": "s7",
  "text": "VO: Belum sempat kukirim, email masuk. Pengajuan kerjaku ditolak. Alasannya: riwayat kreditku masuk daftar hitam."
 },
 {
  "shot": "s8",
  "text": "VO: Kirim rekamannya, Ka. Kamu nggak salah. Ibu yang dulu salah. Rekaman kukirim. Tagihan Ibu dibekukan sementara. Dendanya berhenti."
 },
 {
  "shot": "s9",
  "text": "VO: Malamnya, perusahaan impianku menelepon. Gaji tujuh juta. Besok aku harus bawa SKCK... dan riwayat kredit yang bersih."
 },
 {
  "shot": "s10",
  "text": "VO: Dulu Ibu selalu bela Kak Dimas. Sekarang Ibu juga jadi korban. Kalian bisa memaafkan kakak, kalau Ibu juga dikhianati? Tulis di komentar. Part lima besok."
 }
];
