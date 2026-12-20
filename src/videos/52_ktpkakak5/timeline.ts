// EP52 Part 5 — VO tempo natural intonasi per adegan, durasi 81.76 dtk.
import { V3 } from '../../engine/core/clock';
export const WORDS: [string, number, number][] = [["Gaji", 0.11, 0.36], ["pertamaku", 0.36, 0.85], ["seharusnya", 0.85, 1.38], ["tujuh", 1.38, 1.8], ["juta.", 1.8, 2.174], ["Hari", 2.393, 2.583], ["ini", 2.583, 2.753], ["perusahaan", 2.753, 3.233], ["impianku", 3.233, 3.583], ["bilang,", 3.583, 3.883], ["maaf,", 3.883, 4.333], ["kamu", 4.333, 4.693], ["tidak", 4.693, 5.023], ["bisa", 5.023, 5.223], ["kami", 5.223, 5.423], ["terima.", 5.423, 5.793], ["Padahal", 6.258, 6.618], ["semalam", 6.618, 7.058], ["mereka", 7.058, 7.378], ["menelepon.", 7.378, 7.937], ["Nilaiku", 8.132, 8.382], ["paling", 8.382, 8.602], ["tinggi,", 8.602, 8.852], ["besok", 8.852, 9.232], ["tanda", 9.232, 9.602], ["tangan", 9.602, 9.822], ["kontrak.", 9.822, 10.163], ["Alhamdulillah,", 10.376, 10.936], ["Ka.", 10.936, 11.306], ["Jangan", 11.306, 11.576], ["pulang", 11.576, 11.856], ["sebelum", 11.856, 12.166], ["bawa", 12.166, 12.366], ["kabar", 12.366, 12.596], ["baik.", 12.596, 12.998], ["Selamat,", 13.425, 13.745], ["Mas", 13.745, 13.895], ["Raka.", 13.895, 14.335], ["Tesnya", 14.335, 14.585], ["lolos,", 14.585, 14.845], ["gaji", 14.845, 15.115], ["tujuh", 15.115, 15.335], ["juta,", 15.335, 15.555], ["mulai", 15.555, 15.895], ["Senin.", 15.895, 16.198], ["Tinggal", 16.383, 16.693], ["verifikasi", 16.693, 17.233], ["terakhir.", 17.233, 17.661], ["Kebayang", 17.861, 18.321], ["kontrakan", 18.321, 18.841], ["dan", 18.841, 19.061], ["obat", 19.061, 19.331], ["Ibu", 19.331, 19.551], ["lunas.", 19.551, 19.995], ["Maaf,", 20.71, 20.95], ["Mas.", 20.95, 21.2], ["Pengecekan", 21.2, 21.82], ["kreditnya", 21.82, 22.22], ["bermasalah.", 22.22, 22.757], ["Tunggakan", 22.956, 23.436], ["sebelas", 23.436, 23.816], ["juta", 23.816, 24.076], ["empat", 24.076, 24.366], ["ratus,", 24.366, 24.716], ["atas", 24.716, 24.966], ["nama", 24.966, 25.216], ["Mas.", 25.216, 25.542], ["Itu", 25.755, 25.905], ["bukan", 25.905, 26.115], ["utang", 26.115, 26.335], ["saya,", 26.335, 26.555], ["Bu.", 26.555, 26.935], ["KTP", 26.935, 27.085], ["saya", 27.085, 27.275], ["dipakai", 27.275, 27.555], ["kakak,", 27.555, 27.805], ["ini", 27.805, 28.155], ["rekaman", 28.155, 28.445], ["pengakuannya.", 28.445, 29.053], ["Saya", 29.276, 29.466], ["percaya,", 29.466, 29.796], ["Mas.", 29.796, 30.026], ["Tapi", 30.026, 30.416], ["aturan", 30.416, 30.746], ["perusahaan", 30.746, 31.156], ["tidak", 31.156, 31.386], ["bisa", 31.386, 31.576], ["menunggu.", 31.576, 32.001], ["Pulang", 32.915, 33.215], ["itu,", 33.215, 33.575], ["kami", 33.575, 33.795], ["makan", 33.795, 34.055], ["mi", 34.055, 34.195], ["instan,", 34.195, 34.745], ["satu", 34.745, 34.965], ["bungkus", 34.965, 35.305], ["berdua.", 35.305, 35.711], ["Saldoku", 35.92, 36.25], ["empat", 36.25, 36.51], ["puluh", 36.51, 36.77], ["tujuh", 36.77, 37.03], ["ribu,", 37.03, 37.29], ["obat", 37.29, 37.69], ["Ibu", 37.69, 37.87], ["belum", 37.87, 38.13], ["kebeli.", 38.13, 38.523], ["Ka", 38.736, 38.866], ["Raka,", 38.866, 39.126], ["susu", 39.126, 39.546], ["bayi", 39.546, 39.766], ["habis.", 39.766, 40.096], ["Mas", 40.096, 40.476], ["Dimas", 40.476, 40.736], ["nggak", 40.736, 40.986], ["bisa", 40.986, 41.206], ["dihubungi.", 41.206, 41.728], ["Aku", 41.941, 42.121], ["mau", 42.121, 42.311], ["bantu,", 42.311, 42.621], ["tapi", 42.621, 42.931], ["aku", 42.931, 43.251], ["baru", 43.251, 43.481], ["gagal", 43.481, 43.751], ["kerja.", 43.751, 44.122], ["Tengah", 44.527, 44.757], ["malam,", 44.757, 44.987], ["pintu", 44.987, 45.287], ["diketuk.", 45.287, 45.607], ["Kak", 45.607, 46.047], ["Dimas", 46.047, 46.247], ["pulang.", 46.247, 46.594], ["Kurus,", 46.803, 47.093], ["bawa", 47.093, 47.303], ["tas", 47.303, 47.553], ["plastik,", 47.553, 47.923], ["nggak", 47.923, 48.313], ["berani", 48.313, 48.603], ["lihat", 48.603, 48.853], ["Ibu.", 48.853, 49.141], ["Ka,", 49.353, 49.573], ["maaf.", 49.573, 50.313], ["Aku", 50.313, 50.623], ["kerja", 50.623, 50.943], ["serabutan.", 50.943, 51.668], ["Tiga", 51.878, 52.148], ["ratus", 52.148, 52.478], ["ribu", 52.478, 52.748], ["ini", 52.748, 53.108], ["semua", 53.108, 53.428], ["yang", 53.428, 53.708], ["kupunya.", 53.708, 54.329], ["Aku", 54.063, 54.243], ["janji", 54.243, 54.523], ["berhenti", 54.523, 54.923], ["judi.", 54.923, 55.483], ["Aku", 55.483, 55.753], ["cicil", 55.753, 56.023], ["semuanya.", 56.023, 56.535], ["Kamu", 56.758, 56.978], ["pakai", 56.978, 57.248], ["nama", 57.248, 57.468], ["Ibu", 57.468, 57.658], ["juga,", 57.658, 57.928], ["Dimas.", 57.928, 58.295], ["Aku", 58.344, 58.534], ["nggak", 58.534, 58.814], ["minta", 58.814, 59.094], ["janji.", 59.094, 59.654], ["Janjimu", 59.654, 60.024], ["membatalkan", 60.024, 60.644], ["gajiku.", 60.644, 61.085], ["Tulis", 61.294, 61.554], ["pengakuanmu,", 61.554, 62.224], ["di", 62.224, 62.364], ["depan", 62.364, 62.634], ["Ibu", 62.634, 62.814], ["dan", 62.814, 62.994], ["penagih.", 62.994, 63.437], ["Iya.", 63.841, 64.341], ["Besok", 64.341, 64.611], ["aku", 64.611, 64.801], ["tulis,", 64.801, 65.111], ["di", 65.111, 65.371], ["depan", 65.371, 65.751], ["semuanya.", 65.751, 66.266], ["Jangan", 66.479, 66.739], ["sentuh", 66.739, 66.999], ["nama", 66.999, 67.189], ["adikmu", 67.189, 67.449], ["lagi,", 67.449, 67.679], ["Dimas.", 67.679, 67.969], ["Ibu", 67.969, 68.319], ["yang", 68.319, 68.509], ["bilang.", 68.509, 68.868], ["Malam", 69.08, 69.32], ["itu,", 69.32, 69.53], ["pertama", 69.53, 70.05], ["kalinya,", 70.05, 70.41], ["Ibu", 70.41, 70.72], ["membelaku", 70.72, 71.12], ["di", 71.12, 71.25], ["depan", 71.25, 71.5], ["kakakku.", 71.5, 71.998], ["Jam", 72.042, 72.262], ["dua", 72.262, 72.492], ["pagi,", 72.492, 72.822], ["HP-ku", 72.822, 73.342], ["bunyi.", 73.342, 73.811], ["Transfer", 74.021, 74.391], ["dari", 74.391, 74.611], ["rekening", 74.611, 74.981], ["Kak", 74.981, 75.161], ["Dimas,", 75.161, 75.461], ["tiga", 75.461, 75.861], ["ratus", 75.861, 76.111], ["ribu,", 76.111, 76.371], ["ke", 76.371, 76.701], ["situs", 76.701, 76.961], ["judi.", 76.961, 77.292], ["Kesempatan", 77.532, 77.962], ["kedua,", 77.962, 78.242], ["atau", 78.242, 78.552], ["sekali", 78.552, 78.832], ["khianat", 78.832, 79.152], ["tetap", 79.152, 79.482], ["khianat?", 79.482, 79.92], ["Part", 80.119, 80.569], ["enam", 80.569, 80.839], ["besok.", 80.839, 81.505]];
export const CAPS: [number, number][] = [[0, 2], [3, 5], [6, 8], [9, 11], [12, 14], [15, 17], [18, 20], [21, 23], [24, 26], [27, 29], [30, 32], [33, 35], [36, 38], [39, 41], [42, 44], [45, 47], [48, 50], [51, 53], [54, 56], [57, 59], [60, 62], [63, 65], [66, 68], [69, 71], [72, 74], [75, 77], [78, 80], [81, 83], [84, 86], [87, 89], [90, 92], [93, 95], [96, 98], [99, 101], [102, 104], [105, 107], [108, 110], [111, 113], [114, 116], [117, 119], [120, 122], [123, 125], [126, 128], [129, 131], [132, 134], [135, 137], [138, 140], [141, 143], [144, 146], [147, 149], [150, 152], [153, 155], [156, 158], [159, 161], [162, 164], [165, 167], [168, 170], [171, 173], [174, 176], [177, 179], [180, 182], [183, 185], [186, 188], [189, 191], [192, 194], [195, 197], [198, 200], [201, 203], [204, 206], [207, 209], [210, 212], [213, 215], [216, 218], [219, 221], [222, 224], [225, 227], [228, 228]];
export const WORDS_REAL: [string, number, number][] = WORDS;
export const SHOT_START: Record<string, number> = {"s1": 0, "s2": 183, "s3": 398, "s4": 616, "s5": 983, "s6": 1331, "s7": 1617, "s8": 1746, "s9": 1910, "s10": 2157};
export const SHOT_REAL: Record<string, number> = {"s1": 0.0, "s2": 6.098, "s3": 13.255, "s4": 20.54, "s5": 32.755, "s6": 44.367, "s7": 53.893, "s8": 58.184, "s9": 63.671, "s10": 71.902};
export const OLD_TOTAL = 2453;
export const END_REAL = 81.763;
export const VOICE_END = 81.763;
export const WARP: [number, number][] = [[0, 0], [81.763, 81.763]];
export const warp = (t: number) => t;
export const NARRATION: { shot: string; text: string }[] = [
 {
  "shot": "s1",
  "text": "VO: Gaji pertamaku seharusnya tujuh juta. Hari ini perusahaan impianku bilang, maaf, kamu tidak bisa kami terima."
 },
 {
  "shot": "s2",
  "text": "VO: Padahal semalam mereka menelepon. Nilaiku paling tinggi, besok tanda tangan kontrak. Alhamdulillah, Ka. Jangan pulang sebelum bawa kabar baik."
 },
 {
  "shot": "s3",
  "text": "VO: Selamat, Mas Raka. Tesnya lolos, gaji tujuh juta, mulai Senin. Tinggal verifikasi terakhir. Kebayang kontrakan dan obat Ibu lunas."
 },
 {
  "shot": "s4",
  "text": "VO: Maaf, Mas. Pengecekan kreditnya bermasalah. Tunggakan sebelas juta empat ratus, atas nama Mas. Itu bukan utang saya, Bu. KTP saya dipakai kakak, ini rekaman pengakuannya. Saya percaya, Mas. Tapi aturan perusahaan tidak bisa menunggu."
 },
 {
  "shot": "s5",
  "text": "VO: Pulang itu, kami makan mi instan, satu bungkus berdua. Saldoku empat puluh tujuh ribu, obat Ibu belum kebeli. Ka Raka, susu bayi habis. Mas Dimas nggak bisa dihubungi. Aku mau bantu, tapi aku baru gagal kerja."
 },
 {
  "shot": "s6",
  "text": "VO: Tengah malam, pintu diketuk. Kak Dimas pulang. Kurus, bawa tas plastik, nggak berani lihat Ibu. Ka, maaf. Aku kerja serabutan. Tiga ratus ribu ini semua yang kupunya."
 },
 {
  "shot": "s7",
  "text": "VO: Aku janji berhenti judi. Aku cicil semuanya. Kamu pakai nama Ibu juga, Dimas."
 },
 {
  "shot": "s8",
  "text": "VO: Aku nggak minta janji. Janjimu membatalkan gajiku. Tulis pengakuanmu, di depan Ibu dan penagih."
 },
 {
  "shot": "s9",
  "text": "VO: Iya. Besok aku tulis, di depan semuanya. Jangan sentuh nama adikmu lagi, Dimas. Ibu yang bilang. Malam itu, pertama kalinya, Ibu membelaku di depan kakakku."
 },
 {
  "shot": "s10",
  "text": "VO: Jam dua pagi, HP-ku bunyi. Transfer dari rekening Kak Dimas, tiga ratus ribu, ke situs judi. Kesempatan kedua, atau sekali khianat tetap khianat? Part enam besok."
 }
];
