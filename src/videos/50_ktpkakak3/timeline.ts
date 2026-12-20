// EP50 Part 3 v2 — VO tempo natural intonasi per adegan, durasi 74.31 dtk (tidak dipaksa 60).
import { V3 } from '../../engine/core/clock';
export const WORDS: [string, number, number][] = [["Jangan", 0.11, 0.47], ["gembok", 0.47, 0.84], ["dulu,", 0.84, 1.16], ["Bu!", 1.16, 1.458], ["Kontrakan", 1.739, 2.169], ["ini...", 2.169, 2.659], ["saya", 2.659, 2.889], ["yang", 2.889, 3.119], ["bayar.", 3.119, 3.495], ["Semalam", 3.951, 4.281], ["sebelumnya,", 4.281, 4.781], ["istri", 4.781, 5.271], ["kakakku", 5.271, 5.681], ["datang", 5.681, 6.071], ["menggendong", 6.071, 6.571], ["bayi.", 6.571, 6.905], ["Dia", 7.139, 7.339], ["bahkan", 7.339, 7.689], ["tidak", 7.689, 7.999], ["tahu...", 7.999, 8.349], ["soal", 8.349, 8.669], ["pinjol", 8.669, 9.019], ["itu.", 9.019, 9.339], ["Mas", 9.745, 9.975], ["Dimas", 9.975, 10.305], ["hilang", 10.305, 10.685], ["tiga", 10.685, 11.045], ["hari,", 11.045, 11.375], ["Ka...", 11.375, 11.684], ["Besok", 11.918, 12.258], ["kontrakan", 12.258, 13.008], ["kami", 13.008, 13.308], ["diusir.", 13.308, 13.853], ["Sewa", 14.082, 14.322], ["yang", 14.322, 14.572], ["nunggak...", 14.572, 15.352], ["satu", 15.352, 15.602], ["juta", 15.602, 15.852], ["lima", 15.852, 16.092], ["ratus.", 16.092, 16.522], ["Saldoku", 16.934, 17.284], ["empat", 17.284, 17.654], ["puluh", 17.654, 18.004], ["tujuh", 18.004, 18.284], ["ribu.", 18.284, 18.648], ["Tagihanku", 18.832, 19.382], ["sebelas", 19.382, 19.832], ["juta", 19.832, 20.122], ["empat", 20.122, 20.542], ["ratus!", 20.542, 21.078], ["Dan", 21.274, 21.494], ["rekaman", 21.494, 21.914], ["kakakku", 21.914, 22.334], ["masih", 22.334, 22.654], ["kusimpan.", 22.654, 23.243], ["Ibu", 23.439, 23.629], ["menangis,", 23.629, 24.069], ["jadi", 24.069, 24.379], ["kutelepon", 24.379, 24.929], ["Kak", 24.929, 25.119], ["Dimas", 25.119, 25.399], ["malam", 25.399, 25.679], ["itu", 25.679, 25.869], ["juga.", 25.869, 26.224], ["Kutelepon", 26.618, 26.978], ["Kak", 26.978, 27.138], ["Dimas.", 27.138, 27.428], ["Tidak", 27.428, 27.878], ["aktif!", 27.878, 28.263], ["Kosnya", 28.469, 28.859], ["kosong.", 28.859, 29.381], ["Kata", 29.577, 29.777], ["tetangga,", 29.777, 30.177], ["dia", 30.177, 30.457], ["pergi", 30.457, 30.707], ["bawa", 30.707, 30.907], ["satu", 30.907, 31.117], ["tas,", 31.117, 31.397], ["ninggalin", 31.397, 32.017], ["utang", 32.017, 32.327], ["di", 32.327, 32.467], ["warung.", 32.467, 32.844], ["Tiba-tiba", 33.239, 33.629], ["ada", 33.629, 33.909], ["transfer", 33.909, 34.269], ["masuk!", 34.269, 34.632], ["Dua", 34.876, 35.116], ["ratus", 35.116, 35.476], ["ribu.", 35.476, 35.918], ["Dari", 36.137, 36.367], ["nomor", 36.367, 36.637], ["yang", 36.637, 36.867], ["tidak", 36.867, 37.147], ["kukenal...", 37.147, 37.587], ["tanpa", 37.587, 38.087], ["nama.", 38.087, 38.425], ["Kurang", 38.835, 39.255], ["satu", 39.255, 39.555], ["juta", 39.555, 39.935], ["tiga", 39.935, 40.345], ["ratus.", 40.345, 40.857], ["Kuberanikan", 41.086, 41.766], ["minta", 41.766, 42.126], ["kasbon", 42.126, 42.536], ["ke", 42.536, 42.726], ["bosku.", 42.726, 43.224], ["Kujujur:", 43.443, 44.013], ["ini", 44.013, 44.203], ["buat", 44.203, 44.443], ["bayi", 44.443, 44.683], ["kakakku,", 44.683, 45.103], ["bukan", 45.103, 45.533], ["buat", 45.533, 45.773], ["judi.", 45.773, 46.118], ["Pagi", 46.516, 46.756], ["itu", 46.756, 46.956], ["kubayar", 46.956, 47.336], ["lunas", 47.336, 47.636], ["satu", 47.636, 47.876], ["juta", 47.876, 48.126], ["lima", 48.126, 48.366], ["ratus.", 48.366, 48.779], ["Gemboknya", 49.013, 49.633], ["batal.", 49.633, 50.261], ["Bayi", 50.495, 50.755], ["itu", 50.755, 50.975], ["tidak", 50.975, 51.415], ["jadi", 51.415, 51.685], ["tidur", 51.685, 51.995], ["di", 51.995, 52.165], ["jalan.", 52.165, 52.606], ["Lalu", 52.981, 53.221], ["nomor", 53.221, 53.521], ["misterius", 53.521, 53.991], ["itu", 53.991, 54.271], ["mengirim", 54.271, 54.781], ["pesan:", 54.781, 55.145], ["Maaf,", 55.398, 55.728], ["Ka.", 55.728, 56.228], ["Jangan", 56.228, 56.618], ["cari", 56.618, 56.888], ["aku.", 56.888, 57.253], ["Itu", 57.524, 57.784], ["Kak", 57.784, 58.114], ["Dimas!", 58.114, 58.64], ["Dan", 58.874, 59.134], ["detik", 59.134, 59.734], ["itu", 59.734, 60.094], ["juga...", 60.094, 60.556], ["aplikasi", 60.939, 61.349], ["keempat", 61.349, 61.789], ["muncul.", 61.789, 62.44], ["Atas", 62.785, 63.105], ["nama...", 63.105, 63.545], ["Ibu.", 63.545, 64.173], ["Dulu", 64.561, 64.821], ["Ibu", 64.821, 65.151], ["bilang,", 65.151, 65.551], ["kakakmu", 65.551, 66.191], ["lagi", 66.191, 66.461], ["susah.", 66.461, 66.882], ["Sekarang", 67.116, 67.566], ["yang", 67.566, 67.836], ["susah...", 67.836, 68.236], ["kami", 68.236, 68.726], ["semua.", 68.726, 69.167], ["Rekaman", 69.438, 69.818], ["ini", 69.818, 70.018], ["masih", 70.018, 70.308], ["harus", 70.308, 70.598], ["kusimpan", 70.598, 71.028], ["demi", 71.028, 71.268], ["Ibu?", 71.268, 71.581], ["Tulis", 71.825, 72.075], ["di", 72.075, 72.205], ["komentar.", 72.205, 72.865], ["Part", 72.865, 73.085], ["empat", 73.085, 73.575], ["besok.", 73.575, 74.055]];
export const CAPS: [number, number][] = [[0, 2], [3, 5], [6, 8], [9, 11], [12, 14], [15, 17], [18, 20], [21, 23], [24, 26], [27, 29], [30, 32], [33, 35], [36, 38], [39, 41], [42, 44], [45, 47], [48, 50], [51, 53], [54, 56], [57, 59], [60, 62], [63, 65], [66, 68], [69, 71], [72, 74], [75, 77], [78, 80], [81, 83], [84, 86], [87, 89], [90, 92], [93, 95], [96, 98], [99, 101], [102, 104], [105, 107], [108, 110], [111, 113], [114, 116], [117, 119], [120, 122], [123, 125], [126, 128], [129, 131], [132, 134], [135, 137], [138, 140], [141, 143], [144, 146], [147, 149], [150, 152], [153, 155], [156, 158], [159, 161], [162, 164], [165, 167], [168, 170], [171, 173], [174, 176], [177, 178]];
export const WORDS_REAL: [string, number, number][] = WORDS;
export const SHOT_START: Record<string, number> = {"s1": 0, "s2": 114, "s3": 288, "s4": 503, "s5": 794, "s6": 992, "s7": 1160, "s8": 1391, "s9": 1585, "s10": 1933};
export const SHOT_REAL: Record<string, number> = {"s1": 0.0, "s2": 3.791, "s3": 9.585, "s4": 16.754, "s5": 26.458, "s6": 33.079, "s7": 38.665, "s8": 46.356, "s9": 52.841, "s10": 64.421};
export const OLD_TOTAL = 2229;
export const END_REAL = 74.308;
export const VOICE_END = 74.308;
export const WARP: [number, number][] = [[0, 0], [74.308, 74.308]];
export const warp = (t: number) => t;
export const NARRATION: { shot: string; text: string }[] = [
 {
  "shot": "s1",
  "text": "VO: Jangan gembok dulu, Bu! Kontrakan ini... saya yang bayar."
 },
 {
  "shot": "s2",
  "text": "VO: Semalam sebelumnya, istri kakakku datang menggendong bayi. Dia bahkan tidak tahu... soal pinjol itu."
 },
 {
  "shot": "s3",
  "text": "VO: Mas Dimas hilang tiga hari, Ka... Besok kontrakan kami diusir. Sewa yang nunggak... satu juta lima ratus."
 },
 {
  "shot": "s4",
  "text": "VO: Saldoku empat puluh tujuh ribu. Tagihanku sebelas juta empat ratus! Dan rekaman kakakku masih kusimpan. Ibu menangis, jadi kutelepon Kak Dimas malam itu juga."
 },
 {
  "shot": "s5",
  "text": "VO: Kutelepon Kak Dimas. Tidak aktif! Kosnya kosong. Kata tetangga, dia pergi bawa satu tas, ninggalin utang di warung."
 },
 {
  "shot": "s6",
  "text": "VO: Tiba-tiba ada transfer masuk! Dua ratus ribu. Dari nomor yang tidak kukenal... tanpa nama."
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
  "text": "VO: Lalu nomor misterius itu mengirim pesan: Maaf, Ka. Jangan cari aku. Itu Kak Dimas! Dan detik itu juga... aplikasi keempat muncul. Atas nama... Ibu."
 },
 {
  "shot": "s10",
  "text": "VO: Dulu Ibu bilang, kakakmu lagi susah. Sekarang yang susah... kami semua. Rekaman ini masih harus kusimpan demi Ibu? Tulis di komentar. Part empat besok."
 }
];
