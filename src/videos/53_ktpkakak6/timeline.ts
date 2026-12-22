// EP53 Part 6 — VO tempo natural intonasi per adegan, durasi 69.02 dtk. J-cut 0.5dtk.
import { V3 } from '../../engine/core/clock';
export const WORDS: [string, number, number][] = [["Aku", 0.11, 0.48], ["janji", 0.48, 0.9], ["berhenti", 0.9, 1.6], ["judi.", 1.6, 2.138], ["Jam", 2.306, 2.466], ["dua", 2.466, 2.626], ["pagi,", 2.626, 2.866], ["dia", 2.866, 3.106], ["transfer", 3.106, 3.456], ["lagi.", 3.456, 3.926], ["Tiga", 3.926, 4.126], ["ratus", 4.126, 4.356], ["ribu,", 4.356, 4.596], ["ke", 4.596, 4.896], ["situs", 4.896, 5.126], ["judi.", 5.126, 5.422], ["Besok", 5.455, 5.715], ["aku", 5.715, 6.025], ["tulis", 6.025, 6.285], ["pengakuannya,", 6.285, 6.875], ["Ka.", 6.875, 7.335], ["Di", 7.335, 7.475], ["depan", 7.475, 7.745], ["penagih,", 7.745, 8.265], ["di", 8.265, 8.405], ["depan", 8.405, 8.675], ["Ibu.", 8.675, 8.935], ["Aku", 8.935, 9.365], ["janji.", 9.365, 9.751], ["Sekali", 9.951, 10.311], ["lagi", 10.311, 10.521], ["kamu", 10.521, 10.731], ["judi,", 10.731, 11.191], ["rekaman", 11.191, 11.511], ["ini", 11.511, 11.781], ["kulaporkan.", 11.781, 12.501], ["Bukan", 12.501, 12.751], ["ancaman.", 12.751, 13.361], ["Janji.", 13.361, 13.719], ["Pagi", 13.881, 14.091], ["harinya,", 14.091, 14.651], ["kertas", 14.651, 14.951], ["itu", 14.951, 15.131], ["masih", 15.131, 15.551], ["kosong.", 15.551, 15.947], ["Kakakku", 16.142, 16.522], ["sudah", 16.522, 16.822], ["pergi", 16.822, 17.122], ["sebelum", 17.122, 17.512], ["subuh.", 17.512, 17.917], ["Lalu", 18.694, 18.904], ["notifikasi", 18.904, 19.474], ["ini", 19.474, 19.654], ["masuk.", 19.654, 20.018], ["Itu", 20.799, 20.999], ["bukan", 20.999, 21.299], ["aku,", 21.299, 21.549], ["Ka.", 21.549, 22.039], ["Akunku", 22.039, 22.379], ["dibajak.", 22.379, 22.99], ["Dibajak?", 23.2, 23.54], ["Atau", 23.54, 23.91], ["kamu", 23.91, 24.09], ["yang", 24.09, 24.36], ["nggak", 24.36, 24.57], ["bisa", 24.57, 24.75], ["berhenti?", 24.75, 25.148], ["Ka,", 25.614, 25.784], ["semalam", 25.784, 26.294], ["Mas", 26.294, 26.464], ["Dimas", 26.464, 26.724], ["pulang", 26.724, 27.014], ["jam", 27.014, 27.194], ["tiga.", 27.194, 27.484], ["Bau", 27.484, 27.854], ["rokok.", 27.854, 28.184], ["HP-nya", 28.184, 28.684], ["nggak", 28.684, 28.934], ["lepas", 28.934, 29.294], ["dari", 29.294, 29.504], ["tangan.", 29.504, 29.911], ["Mbak", 30.11, 30.4], ["tahu", 30.4, 30.7], ["dia", 30.7, 30.95], ["masih", 30.95, 31.3], ["judi?", 31.3, 31.718], ["Aku", 32.479, 32.559], ["tahu", 32.559, 32.669], ["dari", 32.669, 32.769], ["dulu,", 32.769, 32.899], ["Ka.", 32.899, 32.999], ["Aku", 32.999, 33.089], ["yang", 33.089, 33.199], ["nutupin.", 33.199, 33.399], ["Dia", 33.399, 33.489], ["bilang", 33.489, 33.829], ["kalau", 33.829, 33.949], ["ketahuan,", 33.949, 34.159], ["kami", 34.159, 34.329], ["diusir.", 34.329, 34.534], ["Bayi", 34.746, 35.026], ["ini", 35.026, 35.256], ["mau", 35.256, 35.496], ["tidur", 35.496, 35.906], ["di", 35.906, 36.096], ["mana?", 36.096, 36.524], ["Saldoku", 36.764, 37.174], ["masih", 37.174, 37.484], ["empat", 37.484, 37.794], ["puluh", 37.794, 38.314], ["tujuh", 38.314, 38.624], ["ribu.", 38.624, 39.025], ["Jadi", 39.79, 40.01], ["selama", 40.01, 40.4], ["ini,", 40.4, 40.62], ["kalian", 40.62, 41.1], ["berdua", 41.1, 41.4], ["bohongi", 41.4, 41.74], ["Ibu?", 41.74, 42.02], ["Nama", 42.789, 42.989], ["adikmu", 42.989, 43.259], ["kamu", 43.259, 43.459], ["pakai.", 43.459, 43.839], ["Nama", 43.839, 44.139], ["Ibu", 44.139, 44.309], ["kamu", 44.309, 44.509], ["pakai.", 44.509, 44.819], ["Sekarang", 44.819, 45.369], ["istrimu", 45.369, 45.769], ["kamu", 45.769, 45.969], ["suruh", 45.969, 46.209], ["bohong.", 46.209, 46.578], ["Kamu", 46.791, 47.111], ["anak", 47.111, 47.541], ["Ibu", 47.541, 47.801], ["atau", 47.801, 48.191], ["bukan?", 48.191, 48.783], ["Jangan", 49.023, 49.383], ["sujud.", 49.383, 49.983], ["Sujudmu", 49.983, 50.393], ["kemarin", 50.393, 50.943], ["bohong.", 50.943, 51.414], ["Keluar.", 52.877, 53.527], ["Malam", 53.527, 53.847], ["ini", 53.847, 54.057], ["juga.", 54.057, 54.433], ["Ibu", 54.632, 54.802], ["nggak", 54.802, 55.042], ["mau", 55.042, 55.222], ["lihat", 55.222, 55.462], ["kamu", 55.462, 55.672], ["sebelum", 55.672, 56.002], ["utang", 56.002, 56.312], ["nama", 56.312, 56.602], ["kami", 56.602, 56.812], ["bersih.", 56.812, 57.204], ["Dulu", 57.996, 58.266], ["aku", 58.266, 58.576], ["simpan", 58.576, 58.956], ["rekaman", 58.956, 59.386], ["ini", 59.386, 59.616], ["demi", 59.616, 59.896], ["Ibu.", 59.896, 60.238], ["Sekarang", 60.437, 60.737], ["Ibu", 60.737, 60.967], ["sendiri", 60.967, 61.237], ["yang", 61.237, 61.417], ["bilang", 61.417, 61.657], ["cukup.", 61.657, 62.147], ["Besok", 62.147, 62.357], ["pagi,", 62.357, 62.777], ["aku", 62.777, 62.917], ["laporkan", 62.917, 63.227], ["kakakku", 63.227, 63.507], ["sendiri.", 63.507, 63.874], ["Kalian", 65.6, 65.77], ["tim", 65.77, 65.88], ["laporkan", 65.88, 66.17], ["kakak", 66.17, 66.33], ["sendiri,", 66.33, 66.55], ["atau", 66.55, 66.68], ["tim", 66.68, 66.79], ["kasih", 66.79, 66.94], ["kesempatan", 66.94, 67.21], ["terakhir?", 67.21, 67.585], ["Part", 67.798, 68.078], ["tujuh", 68.078, 68.328], ["besok.", 68.328, 68.843]];
export const CAPS: [number, number][] = [[0, 2], [3, 5], [6, 8], [9, 11], [12, 14], [15, 17], [18, 20], [21, 23], [24, 26], [27, 29], [30, 32], [33, 35], [36, 38], [39, 41], [42, 44], [45, 47], [48, 50], [51, 53], [54, 56], [57, 59], [60, 62], [63, 65], [66, 68], [69, 71], [72, 74], [75, 77], [78, 80], [81, 83], [84, 86], [87, 89], [90, 92], [93, 95], [96, 98], [99, 101], [102, 104], [105, 107], [108, 110], [111, 113], [114, 116], [117, 119], [120, 122], [123, 125], [126, 128], [129, 131], [132, 134], [135, 137], [138, 140], [141, 143], [144, 146], [147, 149], [150, 152], [153, 155], [156, 158], [159, 161], [162, 164], [165, 167], [168, 170], [171, 173], [174, 176], [177, 179], [180, 182], [183, 185], [186, 187]];
export const WORDS_REAL: [string, number, number][] = WORDS;
export const SHOT_START: Record<string, number> = {"s1": 0, "s2": 174, "s3": 427, "s4": 571, "s5": 634, "s6": 778, "s7": 985, "s8": 1204, "s9": 1294, "s10": 1597, "s11": 1750, "s12": 1950};
export const SHOT_REAL: Record<string, number> = {"s1": 0.0, "s2": 5.795, "s3": 14.221, "s4": 19.034, "s5": 21.129, "s6": 25.944, "s7": 32.819, "s8": 40.13, "s9": 43.129, "s10": 53.217, "s11": 58.326, "s12": 64.99};
export const OLD_TOTAL = 2071;
export const END_REAL = 69.017;
export const VOICE_END = 69.017;
export const WARP: [number, number][] = [[0, 0], [69.017, 69.017]];
export const warp = (t: number) => t;
export const NARRATION: { shot: string; text: string }[] = [
 {
  "shot": "s1",
  "text": "VO: Aku janji berhenti judi. Jam dua pagi, dia transfer lagi. Tiga ratus ribu, ke situs judi."
 },
 {
  "shot": "s2",
  "text": "VO: Besok aku tulis pengakuannya, Ka. Di depan penagih, di depan Ibu. Aku janji. Sekali lagi kamu judi, rekaman ini kulaporkan. Bukan ancaman. Janji."
 },
 {
  "shot": "s3",
  "text": "VO: Pagi harinya, kertas itu masih kosong. Kakakku sudah pergi sebelum subuh."
 },
 {
  "shot": "s4",
  "text": "VO: Lalu notifikasi ini masuk."
 },
 {
  "shot": "s5",
  "text": "VO: Itu bukan aku, Ka. Akunku dibajak. Dibajak? Atau kamu yang nggak bisa berhenti?"
 },
 {
  "shot": "s6",
  "text": "VO: Ka, semalam Mas Dimas pulang jam tiga. Bau rokok. HP-nya nggak lepas dari tangan. Mbak tahu dia masih judi?"
 },
 {
  "shot": "s7",
  "text": "VO: Aku tahu dari dulu, Ka. Aku yang nutupin. Dia bilang kalau ketahuan, kami diusir. Bayi ini mau tidur di mana? Saldoku masih empat puluh tujuh ribu."
 },
 {
  "shot": "s8",
  "text": "VO: Jadi selama ini, kalian berdua bohongi Ibu?"
 },
 {
  "shot": "s9",
  "text": "VO: Nama adikmu kamu pakai. Nama Ibu kamu pakai. Sekarang istrimu kamu suruh bohong. Kamu anak Ibu atau bukan? Jangan sujud. Sujudmu kemarin bohong."
 },
 {
  "shot": "s10",
  "text": "VO: Keluar. Malam ini juga. Ibu nggak mau lihat kamu sebelum utang nama kami bersih."
 },
 {
  "shot": "s11",
  "text": "VO: Dulu aku simpan rekaman ini demi Ibu. Sekarang Ibu sendiri yang bilang cukup. Besok pagi, aku laporkan kakakku sendiri."
 },
 {
  "shot": "s12",
  "text": "VO: Kalian tim laporkan kakak sendiri, atau tim kasih kesempatan terakhir? Part tujuh besok."
 }
];
