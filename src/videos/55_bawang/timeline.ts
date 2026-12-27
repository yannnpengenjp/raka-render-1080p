// 55_bawang — timing dari timing10.json (VO Miles atempo 1.09) + karaoke subs10-satu-lapis.ass (total 114.06 dtk, 30fps).
import { V3 } from '../../engine/core/clock';
export const WORDS: [string, number, number][] = [["Subuh", 0.3, 0.71], ["itu", 0.71, 0.98], ["Raka", 0.98, 1.32], ["naik", 1.32, 1.66], ["tangga", 1.66, 2.14], ["membawa", 2.14, 2.68], ["nampan", 2.68, 3.16], ["bawang", 3.16, 3.63], ["ke", 3.63, 3.84], ["atap.", 3.84, 4.25], ["Ibunya", 4.25, 4.72], ["heran,", 4.72, 5.2], ["bawang", 5.2, 5.68], ["kok", 5.68, 5.95], ["di", 5.95, 6.15], ["atap?", 6.15, 6.56], ["Mau", 6.56, 6.83], ["panen", 6.83, 7.24], ["di", 7.24, 7.44], ["langit?", 7.44, 7.99], ["Biar", 7.99, 8.33], ["nggak", 8.33, 8.74], ["kebanyakan", 8.74, 9.49], ["air,", 9.49, 9.83], ["Bu.", 9.83, 10.1], ["Pak", 10.55, 10.82], ["RT", 10.82, 11.02], ["tertawa.", 11.02, 11.62], ["Bawang", 11.62, 12.09], ["ditanam", 12.09, 12.63], ["di", 12.63, 12.83], ["tanah,", 12.83, 13.3], ["Ka,", 13.3, 13.57], ["bukan", 13.57, 13.97], ["di", 13.97, 14.17], ["genteng!", 14.17, 14.77], ["Ia", 14.77, 14.97], ["siapkan", 14.97, 15.51], ["pot", 15.51, 15.78], ["besar,", 15.78, 16.25], ["karung", 16.25, 16.72], ["tanah,", 16.72, 17.19], ["pupuk", 17.19, 17.59], ["mahal.", 17.59, 18.06], ["Saya", 18.06, 18.39], ["coba", 18.39, 18.73], ["dulu,", 18.73, 19.13], ["Pak.", 19.13, 19.46], ["Siang", 19.91, 20.31], ["terik,", 20.31, 20.77], ["Pak", 20.77, 21.04], ["RT", 21.04, 21.23], ["menyiram", 21.23, 21.83], ["berkali-kali", 21.83, 22.69], ["sampai", 22.69, 23.15], ["menggenang.", 23.15, 23.94], ["Raka", 23.94, 24.27], ["cek", 24.27, 24.53], ["kelembapan", 24.53, 25.26], ["dengan", 25.26, 25.72], ["jari,", 25.72, 26.12], ["menyiram", 26.12, 26.71], ["secukupnya,", 26.71, 27.5], ["air", 27.5, 27.77], ["keluar", 27.77, 28.23], ["lubang", 28.23, 28.69], ["drainase.", 28.69, 29.35], ["Bawang", 29.35, 29.81], ["Raka", 29.81, 30.14], ["hijau", 30.14, 30.54], ["tegak,", 30.54, 31.0], ["punya", 31.0, 31.4], ["Pak", 31.4, 31.66], ["RT", 31.66, 31.86], ["pucat.", 31.86, 32.32], ["Hujan", 32.77, 33.14], ["deras", 33.14, 33.51], ["berhari-hari.", 33.51, 34.38], ["Pot", 34.38, 34.63], ["Pak", 34.63, 34.87], ["RT", 34.87, 35.06], ["tergenang,", 35.06, 35.74], ["dipindah", 35.74, 36.3], ["pun", 36.3, 36.54], ["tetap", 36.54, 36.91], ["basah.", 36.91, 37.35], ["Raka", 37.35, 37.66], ["berteduh", 37.66, 38.21], ["mengecek", 38.21, 38.77], ["nampan", 38.77, 39.2], ["di", 39.2, 39.39], ["bawah", 39.39, 39.76], ["pelindung", 39.76, 40.38], ["transparan,", 40.38, 41.12], ["drainasenya", 41.12, 41.87], ["lancar.", 41.87, 42.36], ["Kenapa", 42.36, 42.79], ["airnya", 42.79, 43.23], ["nggak", 43.23, 43.6], ["habis-habis?", 43.6, 44.4], ["Seminggu", 44.85, 45.42], ["kemudian", 45.42, 45.98], ["umbi", 45.98, 46.3], ["Pak", 46.3, 46.55], ["RT", 46.55, 46.74], ["lembek", 46.74, 47.18], ["hitam", 47.18, 47.55], ["busuk.", 47.55, 47.99], ["Daun", 47.99, 48.31], ["bawang", 48.31, 48.75], ["Raka", 48.75, 49.06], ["menguning,", 49.06, 49.75], ["tanda", 49.75, 50.13], ["panen,", 50.13, 50.57], ["dan", 50.57, 50.82], ["ia", 50.82, 51.01], ["memanen", 51.01, 51.51], ["bawang", 51.51, 51.95], ["merah", 51.95, 52.33], ["segar.", 52.33, 52.77], ["Lho,", 52.77, 53.08], ["yang", 53.08, 53.4], ["di", 53.4, 53.59], ["atap", 53.59, 53.9], ["malah", 53.9, 54.28], ["berhasil?", 54.28, 54.91], ["Pak", 55.36, 55.62], ["RT", 55.62, 55.82], ["menambah", 55.82, 56.41], ["pupuk,", 56.41, 56.87], ["mengganti", 56.87, 57.52], ["tanah", 57.52, 57.91], ["mahal,", 57.91, 58.37], ["air", 58.37, 58.64], ["tetap", 58.64, 59.03], ["menggenang,", 59.03, 59.82], ["drainasenya", 59.82, 60.6], ["buruk.", 60.6, 61.06], ["Ia", 61.06, 61.26], ["menggaruk", 61.26, 61.92], ["kepala.", 61.92, 62.44], ["Ini", 62.44, 62.7], ["tanahnya", 62.7, 63.29], ["yang", 63.29, 63.62], ["salah,", 63.62, 64.08], ["atau", 64.08, 64.41], ["saya", 64.41, 64.74], ["yang", 64.74, 65.06], ["salah?", 65.06, 65.52], ["Ternyata", 65.97, 66.58], ["bukan", 66.58, 66.99], ["kalah", 66.99, 67.39], ["pupuk.", 67.39, 67.87], ["Tanah", 67.87, 68.27], ["Pak", 68.27, 68.55], ["RT", 68.55, 68.75], ["padat", 68.75, 69.16], ["tergenang,", 69.16, 69.9], ["akar", 69.9, 70.24], ["kekurangan", 70.24, 70.98], ["oksigen.", 70.98, 71.59], ["Tanah", 71.59, 72.0], ["Raka", 72.0, 72.34], ["gembur,", 72.34, 72.88], ["air", 72.88, 73.15], ["keluar", 73.15, 73.63], ["lubang", 73.63, 74.1], ["bawah.", 74.1, 74.57], ["Rahasianya", 74.57, 75.32], ["mengatur", 75.32, 75.93], ["air", 75.93, 76.2], ["dan", 76.2, 76.47], ["media.", 76.47, 76.94], ["Bayangkan", 77.39, 78.08], ["sepatu", 78.08, 78.56], ["direndam", 78.56, 79.17], ["ember", 79.17, 79.58], ["seminggu:", 79.58, 80.27], ["lembap,", 80.27, 80.81], ["bau,", 80.81, 81.16], ["berjamur.", 81.16, 81.84], ["Ditiriskan,", 81.84, 82.66], ["sepatu", 82.66, 83.14], ["kering", 83.14, 83.62], ["awet.", 83.62, 84.03], ["Akar", 84.03, 84.37], ["bawang", 84.37, 84.85], ["butuh", 84.85, 85.26], ["air,", 85.26, 85.6], ["tapi", 85.6, 85.94], ["tidak", 85.94, 86.35], ["boleh", 86.35, 86.76], ["tergenang", 86.76, 87.45], ["terus.", 87.45, 87.93], ["Tiga", 88.38, 88.69], ["kunci", 88.69, 89.07], ["bawang", 89.07, 89.52], ["sehat:", 89.52, 89.96], ["tanah", 89.96, 90.34], ["gembur,", 90.34, 90.85], ["drainase", 90.85, 91.42], ["lancar", 91.42, 91.87], ["lubang", 91.87, 92.31], ["bawah,", 92.31, 92.76], ["siram", 92.76, 93.14], ["sesuai", 93.14, 93.58], ["kelembapan", 93.58, 94.28], ["pagi", 94.28, 94.6], ["dan", 94.6, 94.85], ["matahari", 94.85, 95.43], ["cukup.", 95.43, 95.87], ["Di", 95.87, 96.06], ["atap", 96.06, 96.38], ["seng,", 96.38, 96.76], ["beri", 96.76, 97.08], ["naungan", 97.08, 97.58], ["agar", 97.58, 97.9], ["tidak", 97.9, 98.28], ["kepanasan.", 98.28, 98.98], ["Senja", 99.43, 99.79], ["itu", 99.79, 100.02], ["Pak", 100.02, 100.26], ["RT", 100.26, 100.44], ["membawa", 100.44, 100.91], ["nampan", 100.91, 101.33], ["kosong", 101.33, 101.74], ["minta", 101.74, 102.09], ["diajari.", 102.09, 102.63], ["Boleh,", 102.63, 103.04], ["Pak,", 103.04, 103.34], ["tapi", 103.34, 103.63], ["jangan", 103.63, 104.05], ["bawa", 104.05, 104.34], ["pupuk", 104.34, 104.7], ["satu", 104.7, 104.99], ["karung", 104.99, 105.41], ["lagi.", 105.41, 105.76], ["Yang", 105.76, 106.06], ["mahal", 106.06, 106.41], ["belum", 106.41, 106.77], ["tentu", 106.77, 107.12], ["paling", 107.12, 107.54], ["pintar.", 107.54, 108.01], ["Di", 108.01, 108.19], ["kampungmu", 108.19, 108.78], ["ada", 108.78, 109.02], ["cara", 109.02, 109.31], ["unik", 109.31, 109.61], ["orang", 109.61, 109.96], ["tua", 109.96, 110.2], ["yang", 110.2, 110.5], ["ternyata", 110.5, 111.03], ["ilmiah?", 111.03, 111.5], ["Ceritakan", 111.5, 112.09], ["di", 112.09, 112.27], ["komentar!", 112.27, 112.86]];
export const CAPS: [number, number][] = []; // caption engine OFF: subtitle satu lapis kecil dibakar saat mux
export const WORDS_REAL: [string, number, number][] = WORDS;
export const SHOT_START: Record<string, number> = {"s1": 0, "s2": 316, "s3": 597, "s4": 983, "s5": 1346, "s6": 1661, "s7": 1979, "s8": 2322, "s9": 2651, "s10": 2983};
export const SHOT_REAL: Record<string, number> = {"s1": 0.3, "s2": 10.548, "s3": 19.915, "s4": 32.769, "s5": 44.852, "s6": 55.357, "s7": 65.972, "s8": 77.394, "s9": 88.376, "s10": 99.432};
export const OLD_TOTAL = 3422;
export const END_REAL = 114.06;
export const VOICE_END = 114.06;
export const WARP: [number, number][] = [[0, 0], [114.06, 114.06]];
export const warp = (t: number) => t;
export const NARRATION: { shot: string; text: string }[] = [
 {
  "shot": "s1",
  "text": "VO: Subuh itu Raka naik tangga membawa nampan bawang ke atap. Ibunya heran, bawang kok di atap? Mau panen di langit? Biar nggak kebanyakan air, Bu."
 },
 {
  "shot": "s2",
  "text": "VO: Pak RT tertawa. Bawang ditanam di tanah, Ka, bukan di genteng! Ia siapkan pot besar, karung tanah, pupuk mahal. Saya coba dulu, Pak."
 },
 {
  "shot": "s3",
  "text": "VO: Siang terik, Pak RT menyiram berkali-kali sampai menggenang. Raka cek kelembapan dengan jari, menyiram secukupnya, air keluar lubang drainase. Bawang Raka hijau tegak, punya Pak RT pucat."
 },
 {
  "shot": "s4",
  "text": "VO: Hujan deras berhari-hari. Pot Pak RT tergenang, dipindah pun tetap basah. Raka berteduh mengecek nampan di bawah pelindung transparan, drainasenya lancar. Kenapa airnya nggak habis-habis?"
 },
 {
  "shot": "s5",
  "text": "VO: Seminggu kemudian umbi Pak RT lembek hitam busuk. Daun bawang Raka menguning, tanda panen, dan ia memanen bawang merah segar. Lho, yang di atap malah berhasil?"
 },
 {
  "shot": "s6",
  "text": "VO: Pak RT menambah pupuk, mengganti tanah mahal, air tetap menggenang, drainasenya buruk. Ia menggaruk kepala. Ini tanahnya yang salah, atau saya yang salah?"
 },
 {
  "shot": "s7",
  "text": "VO: Ternyata bukan kalah pupuk. Tanah Pak RT padat tergenang, akar kekurangan oksigen. Tanah Raka gembur, air keluar lubang bawah. Rahasianya mengatur air dan media."
 },
 {
  "shot": "s8",
  "text": "VO: Bayangkan sepatu direndam ember seminggu: lembap, bau, berjamur. Ditiriskan, sepatu kering awet. Akar bawang butuh air, tapi tidak boleh tergenang terus."
 },
 {
  "shot": "s9",
  "text": "VO: Tiga kunci bawang sehat: tanah gembur, drainase lancar lubang bawah, siram sesuai kelembapan pagi dan matahari cukup. Di atap seng, beri naungan agar tidak kepanasan."
 },
 {
  "shot": "s10",
  "text": "VO: Senja itu Pak RT membawa nampan kosong minta diajari. Boleh, Pak, tapi jangan bawa pupuk satu karung lagi. Yang mahal belum tentu paling pintar. Di kampungmu ada cara unik orang tua yang ternyata ilmiah? Ceritakan di komentar!"
 }
];
