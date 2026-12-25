// 54_garam — timing dari timing10.json + karaoke subs10.ass (total 112.2 dtk, 30fps).
import { V3 } from '../../engine/core/clock';
export const WORDS: [string, number, number][] = [["Tiap", 0.3, 0.65], ["subuh,", 0.65, 1.14], ["Raka", 1.14, 1.49], ["jongkok", 1.49, 2.05], ["di", 2.05, 2.26], ["bibir", 2.26, 2.68], ["sumur,", 2.68, 3.17], ["lalu", 3.17, 3.52], ["menabur", 3.52, 4.08], ["segenggam", 4.08, 4.78], ["garam", 4.78, 5.2], ["ke", 5.2, 5.41], ["dalamnya.", 5.41, 6.11], ["Tetangganya", 6.11, 6.95], ["sampai", 6.95, 7.44], ["berbisik,", 7.44, 8.14], ["itu", 8.14, 8.42], ["sumur", 8.42, 8.84], ["dikasih", 8.84, 9.4], ["makan?", 9.4, 9.89], ["Sumur", 10.35, 10.77], ["Raka", 10.77, 11.12], ["dan", 11.12, 11.4], ["pompa", 11.4, 11.82], ["Pak", 11.82, 12.1], ["RT", 12.1, 12.31], ["cuma", 12.31, 12.66], ["berjarak", 12.66, 13.29], ["tiga", 13.29, 13.64], ["langkah.", 13.64, 14.27], ["Yang", 14.27, 14.62], ["satu", 14.62, 14.97], ["sumur", 14.97, 15.39], ["tua", 15.39, 15.67], ["peninggalan", 15.67, 16.51], ["kakek,", 16.51, 17.0], ["yang", 17.0, 17.35], ["satu", 17.35, 17.7], ["pompa", 17.7, 18.12], ["paling", 18.12, 18.61], ["mahal", 18.61, 19.03], ["se-kampung.", 19.03, 19.87], ["Raka", 20.4, 20.76], ["cuma", 20.76, 21.12], ["modal", 21.12, 21.55], ["segenggam", 21.55, 22.28], ["garam.", 22.28, 22.79], ["Pak", 22.79, 23.08], ["RT", 23.08, 23.29], ["modal", 23.29, 23.72], ["pompa", 23.72, 24.15], ["besar,", 24.15, 24.66], ["filter", 24.66, 25.17], ["baru,", 25.17, 25.6], ["dan", 25.6, 25.89], ["sebotol", 25.89, 26.47], ["obat", 26.47, 26.83], ["penjernih.", 26.83, 27.63], ["Kata", 27.63, 27.99], ["Pak", 27.99, 28.28], ["RT,", 28.28, 28.57], ["airku", 28.57, 29.0], ["nggak", 29.0, 29.43], ["akan", 29.43, 29.79], ["pernah", 29.79, 30.3], ["keruh!", 30.3, 30.81], ["Lalu", 31.37, 31.71], ["hujan", 31.71, 32.12], ["turun", 32.12, 32.53], ["tiga", 32.53, 32.87], ["hari", 32.87, 33.21], ["berturut-turut.", 33.21, 34.3], ["Air", 34.3, 34.57], ["tanah", 34.57, 34.98], ["naik,", 34.98, 35.39], ["sumur-sumur", 35.39, 36.21], ["kampung", 36.21, 36.75], ["mulai", 36.75, 37.16], ["keruh.", 37.16, 37.64], ["Kata", 37.64, 37.98], ["Pak", 37.98, 38.25], ["RT,", 38.25, 38.52], ["ini", 38.52, 38.79], ["cuma", 38.79, 39.13], ["kurang", 39.13, 39.61], ["obat.", 39.61, 40.02], ["Benar", 40.54, 40.98], ["saja,", 40.98, 41.42], ["air", 41.42, 41.71], ["Pak", 41.71, 42.0], ["RT", 42.0, 42.22], ["kuning", 42.22, 42.73], ["karat", 42.73, 43.17], ["dan", 43.17, 43.46], ["bau", 43.46, 43.75], ["besi.", 43.75, 44.19], ["Punya", 44.19, 44.63], ["Raka?", 44.63, 45.07], ["Tetap", 45.07, 45.51], ["jernih.", 45.51, 46.1], ["Pak", 46.1, 46.39], ["RT", 46.39, 46.61], ["menuduh,", 46.61, 47.27], ["Ka,", 47.27, 47.56], ["jangan-jangan", 47.56, 48.59], ["garam", 48.59, 49.03], ["kamu", 49.03, 49.4], ["yang", 49.4, 49.77], ["bikin", 49.77, 50.21], ["sumurku", 50.21, 50.8], ["keruh!", 50.8, 51.31], ["Pak", 51.87, 52.16], ["RT", 52.16, 52.38], ["tambah", 52.38, 52.9], ["obat,", 52.9, 53.34], ["kuras", 53.34, 53.78], ["sumur,", 53.78, 54.3], ["ganti", 54.3, 54.74], ["filter.", 54.74, 55.33], ["Besoknya", 55.33, 55.99], ["tetap", 55.99, 56.43], ["kuning.", 56.43, 57.02], ["Ditambah", 57.02, 57.68], ["lagi,", 57.68, 58.12], ["tetap", 58.12, 58.56], ["bau", 58.56, 58.85], ["besi.", 58.85, 59.29], ["Pompa", 59.29, 59.73], ["mahal", 59.73, 60.17], ["pun", 60.17, 60.46], ["menyerah.", 60.46, 61.2], ["Ternyata", 61.76, 62.4], ["masalahnya", 62.4, 63.19], ["bukan", 63.19, 63.62], ["di", 63.62, 63.83], ["airnya,", 63.83, 64.4], ["tapi", 64.4, 64.76], ["di", 64.76, 64.97], ["dinding", 64.97, 65.54], ["sumurnya.", 65.54, 66.26], ["Bertahun-tahun,", 66.26, 67.41], ["kerak", 67.41, 67.84], ["besi", 67.84, 68.2], ["menempel", 68.2, 68.84], ["di", 68.84, 69.05], ["dinding", 69.05, 69.62], ["sumur.", 69.62, 70.12], ["Garam", 70.12, 70.55], ["melarutkan", 70.55, 71.34], ["kerak", 71.34, 71.77], ["itu", 71.77, 72.05], ["pelan-pelan.", 72.05, 72.98], ["Bayangkan", 73.53, 74.26], ["kerak", 74.26, 74.7], ["di", 74.7, 74.92], ["dasar", 74.92, 75.36], ["ketel.", 75.36, 75.87], ["Pompa", 75.87, 76.31], ["sekuat", 76.31, 76.82], ["apa", 76.82, 77.11], ["pun", 77.11, 77.4], ["cuma", 77.4, 77.76], ["mendorong", 77.76, 78.49], ["air", 78.49, 78.78], ["melewati", 78.78, 79.44], ["kerak.", 79.44, 79.95], ["Selama", 79.95, 80.46], ["keraknya", 80.46, 81.12], ["ada,", 81.12, 81.48], ["air", 81.48, 81.77], ["tetap", 81.77, 82.21], ["kuning", 82.21, 82.72], ["dan", 82.72, 83.01], ["bau.", 83.01, 83.37], ["Caranya", 83.9, 84.52], ["sederhana.", 84.52, 85.38], ["Satu,", 85.38, 85.85], ["tabur", 85.85, 86.32], ["segenggam", 86.32, 87.1], ["garam", 87.1, 87.57], ["secukupnya.", 87.57, 88.51], ["Dua,", 88.51, 88.9], ["diamkan", 88.9, 89.52], ["semalaman.", 89.52, 90.38], ["Tiga,", 90.38, 90.85], ["timba", 90.85, 91.32], ["dan", 91.32, 91.63], ["buang", 91.63, 92.1], ["air", 92.1, 92.41], ["pertama", 92.41, 93.03], ["di", 93.03, 93.26], ["pagi", 93.26, 93.65], ["hari.", 93.65, 94.12], ["Jangan", 94.12, 94.67], ["berlebihan,", 94.67, 95.61], ["dan", 95.61, 95.92], ["kalau", 95.92, 96.39], ["baunya", 96.39, 96.94], ["menyengat,", 96.94, 97.8], ["periksa", 97.8, 98.42], ["airnya", 98.42, 98.97], ["dulu.", 98.97, 99.44], ["Seminggu", 99.99, 100.6], ["kemudian,", 100.6, 101.28], ["Pak", 101.28, 101.55], ["RT", 101.55, 101.75], ["datang", 101.75, 102.22], ["membawa", 102.22, 102.76], ["mangkuk", 102.76, 103.3], ["kosong.", 103.3, 103.84], ["Ka...", 103.84, 104.25], ["ajarin", 104.25, 104.72], ["dong.", 104.72, 105.13], ["Di", 105.13, 105.33], ["kampungmu,", 105.33, 106.08], ["ada", 106.08, 106.35], ["cara", 106.35, 106.69], ["aneh", 106.69, 107.03], ["orang", 107.03, 107.44], ["tua", 107.44, 107.71], ["yang", 107.71, 108.05], ["ternyata", 108.05, 108.66], ["ada", 108.66, 108.93], ["ilmunya?", 108.93, 109.54], ["Ceritain", 109.54, 110.15], ["di", 110.15, 110.35], ["komentar!", 110.35, 111.03]];
export const CAPS: [number, number][] = []; // caption bawaan engine OFF: subtitle kecil dibakar dari subs10.ass (Top34/Kara52/Head40) saat mux
export const WORDS_REAL: [string, number, number][] = WORDS;
export const SHOT_START: Record<string, number> = {"s1": 0, "s2": 311, "s3": 613, "s4": 942, "s5": 1217, "s6": 1557, "s7": 1853, "s8": 2206, "s9": 2518, "s10": 3000};
export const SHOT_REAL: Record<string, number> = {"s1": 0, "s2": 10.35, "s3": 20.4, "s4": 31.37, "s5": 40.54, "s6": 51.87, "s7": 61.76, "s8": 73.53, "s9": 83.9, "s10": 99.99};
export const OLD_TOTAL = 3366;
export const END_REAL = 112.2;
export const VOICE_END = 112.2;
export const WARP: [number, number][] = [[0, 0], [112.2, 112.2]];
export const warp = (t: number) => t;
export const NARRATION: { shot: string; text: string }[] = [
 {
  "shot": "s1",
  "text": "VO: Tiap subuh, Raka jongkok di bibir sumur, lalu menabur segenggam garam ke dalamnya. Tetangganya sampai berbisik, itu sumur dikasih makan?"
 },
 {
  "shot": "s2",
  "text": "VO: Sumur Raka dan pompa Pak RT cuma berjarak tiga langkah. Yang satu sumur tua peninggalan kakek, yang satu pompa paling mahal se-kampung."
 },
 {
  "shot": "s3",
  "text": "VO: Raka cuma modal segenggam garam. Pak RT modal pompa besar, filter baru, dan sebotol obat penjernih. Kata Pak RT, airku nggak akan pernah keruh!"
 },
 {
  "shot": "s4",
  "text": "VO: Lalu hujan turun tiga hari berturut-turut. Air tanah naik, sumur-sumur kampung mulai keruh. Kata Pak RT, ini cuma kurang obat."
 },
 {
  "shot": "s5",
  "text": "VO: Benar saja, air Pak RT kuning karat dan bau besi. Punya Raka? Tetap jernih. Pak RT menuduh, Ka, jangan-jangan garam kamu yang bikin sumurku keruh!"
 },
 {
  "shot": "s6",
  "text": "VO: Pak RT tambah obat, kuras sumur, ganti filter. Besoknya tetap kuning. Ditambah lagi, tetap bau besi. Pompa mahal pun menyerah."
 },
 {
  "shot": "s7",
  "text": "VO: Ternyata masalahnya bukan di airnya, tapi di dinding sumurnya. Bertahun-tahun, kerak besi menempel di dinding sumur. Garam melarutkan kerak itu pelan-pelan."
 },
 {
  "shot": "s8",
  "text": "VO: Bayangkan kerak di dasar ketel. Pompa sekuat apa pun cuma mendorong air melewati kerak. Selama keraknya ada, air tetap kuning dan bau."
 },
 {
  "shot": "s9",
  "text": "VO: Caranya sederhana. Satu, tabur segenggam garam secukupnya. Dua, diamkan semalaman. Tiga, timba dan buang air pertama di pagi hari. Jangan berlebihan, dan kalau baunya menyengat, periksa airnya dulu."
 },
 {
  "shot": "s10",
  "text": "VO: Seminggu kemudian, Pak RT datang membawa mangkuk kosong. Ka... ajarin dong. Di kampungmu, ada cara aneh orang tua yang ternyata ada ilmunya? Ceritain di komentar!"
 }
];
