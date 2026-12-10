// "Satu Pertanyaan" — timeline (60 detik, 12 adegan, 30 fps).
// Naskah final Edrian 7 Des 02:14 WIB (menggantikan draf 6 adegan).
// Adegan: s1 0-3, s2a 3-5.5 / s2b 5.5-7 / s2c 7-8 (s2 dipecah jadi
// shot/reverse-shot — lihat catatan di bawah), s3 8-12, s4 12-18,
// s5a 18-20, s5b 20-22, s5c 22-24 (montase 3 potongan), s6a 24-26 /
// s6b 26-27.5 / s6c 27.5-29 (s6 dipecah sama), s7 29-36, s8 36-42,
// s9 42-48, s10 48-51, s10b 51-52 (flash 1 dtk Bu Laras), s10c 52-54
// (jendela kelas), s11 54-58, s12 58-60 (fade + CTA).
//
// CATATAN SPLIT s2/s6 (round 3 gates): dialog anak <-> Bu Laras TIDAK
// boleh dalam satu take multi-key. Kamera MS anak (d ~2 m, y ~0.5) duduk
// di dalam kotak mobil biru (CAMIN), busur/dolly antar kunci menyapu
// badan mobil (CAMIN x7), dan Bu Laras yang duduk 0.4 m di depan bidang
// kamera memproyeksikan badan raksasa menutupi subjek (FGBLOCK 100%).
// Solusi: shot/reverse-shot — tiap beat satu kunci, hard cut antar beat.
// Bu Laras hanya ada di stage saat beat MCU-nya (s2b/s6b/s6c); di beat
// anak (s2a/s2c/s6a) dia TIDAK dirender (jendela "naik").
//
// WORDS = VO narasi + dialog, di-retime 7 Des ke start audio aktual
// (mix scene-anchored public/audio/04_kerupuk_voice_fast.mp3; tiap dialog
// mulai DAN berakhir di dalam adegannya, VO mengalir lewati cut tanpa
// menabrak dialog). Tiap kata dibagi rata dalam durasi klipnya. CTA s12: teks layar,
// pace cepat 0.12 dtk/kata, satu cap utuh. Judul layar s1 ("3 tahun. 0
// kerupuk dibawa pulang.") dan s9 ("20 tahun kemudian") BUKAN caption —
// dirender sebagai HUD plane di set.tsx (caption kit hanya satu track).
// Narasi penuh ada di export NARRATION di bawah — dipakai untuk re-record
// audio. TIDAK ADA audio lama yang dipakai.
import { V3 } from '../../engine/core/clock';

export const WORDS: [string, number, number][] = [["Selama",0.0,0.37],["tiga",0.37,0.73],["tahun,",0.73,1.1],["seorang",1.1,1.47],["wanita",1.47,1.83],["membeli",1.83,2.2],["semua",2.2,2.57],["kerupuk",2.57,2.94],["saya...",2.94,3.3],["tapi",3.3,3.67],["tidak",3.67,4.04],["pernah",4.04,4.4],["membawa",4.4,4.77],["satu",4.77,5.14],["pun",5.14,5.5],["pulang.",5.5,5.87],["Hari",5.97,6.34],["ini",6.34,6.71],["kamu",6.71,7.09],["belajar",7.09,7.46],["apa?",7.46,7.83],["Kalau",7.93,8.36],["saya",8.36,8.8],["bisa",8.8,9.23],["jawab,",9.23,9.66],["semua",9.66,10.09],["kerupuk",10.09,10.53],["dibeli.",10.53,10.96],["Kalau",10.96,11.39],["tidak...",11.39,11.83],["dia",11.83,12.26],["cuma",12.26,12.69],["tersenyum,",12.69,13.12],["lalu",13.12,13.56],["pergi.",13.56,13.99],["Saya",14.09,14.55],["tidak",14.55,15.0],["sekolah.",15.0,15.46],["Jadi",15.46,15.91],["saya",15.91,16.37],["mulai",16.37,16.82],["membaca",16.82,17.28],["koran",17.28,17.73],["bekas",17.73,18.19],["pembungkus",18.19,18.64],["kerupuk.",18.64,19.1],["Hari-hari",19.2,19.69],["saya",19.69,20.18],["punya",20.18,20.66],["tujuan",20.66,21.15],["baru:",21.15,21.64],["punya",21.64,22.13],["jawaban",22.13,22.62],["sebelum",22.62,23.11],["lampu",23.11,23.59],["berubah",23.59,24.08],["hijau.",24.08,24.57],["Hari",24.67,25.04],["ini",25.04,25.41],["kamu",25.41,25.79],["belajar",25.79,26.16],["apa?",26.16,26.53],["Bulan",26.63,27.12],["itu",27.12,27.61],["tidak",27.61,28.09],["bersinar",28.09,28.58],["sendiri,",28.58,29.07],["Bu.",29.07,29.56],["Dia",29.56,30.04],["memantulkan",30.04,30.53],["cahaya",30.53,31.02],["matahari!",31.02,31.51],["Lalu",32.0,32.55],["suatu",32.55,33.11],["hari,",33.11,33.66],["mobil",33.66,34.22],["itu",34.22,34.77],["tidak",34.77,35.33],["datang",35.33,35.88],["lagi.",35.88,36.44],["Besoknya",36.44,36.99],["juga.",36.99,37.55],["Sampai",37.55,38.11],["berbulan-bulan.",38.11,38.66],["Tapi",38.76,39.21],["saya",39.21,39.65],["tetap",39.65,40.1],["membaca.",40.1,40.54],["Saya",40.54,40.99],["sudah",40.99,41.44],["kecanduan",41.44,41.88],["belajar.",41.88,42.33],["Dua",42.43,42.78],["puluh",42.78,43.13],["tahun",43.13,43.48],["kemudian,",43.48,43.84],["saya",43.84,44.19],["jadi",44.19,44.54],["guru.",44.54,44.89],["Pak...",44.99,45.51],["nenek",45.51,46.03],["saya",46.03,46.55],["titip",46.55,47.07],["pesan.",47.07,47.59],["Hari",48.1,48.5],["ini",48.5,48.89],["Bapak",48.89,49.29],["belajar",49.29,49.68],["apa?",49.68,50.08],["Hari",53.93,54.48],["ini...",54.48,55.03],["Bapak",55.03,55.59],["belajar",55.59,56.14],["bahwa",56.14,56.69],["satu",56.69,57.24],["pertanyaan",57.24,57.79],["bisa",57.79,58.34],["mengubah",58.34,58.9],["hidup",58.9,59.45],["seseorang.",59.45,60.0],["Siapa",58.2,58.52],["orang",58.32,58.64],["yang",58.44,58.76],["pernah",58.56,58.88],["mengubah",58.68,59.0],["hidupmu?",58.8,59.12],["Tulis",59.22,59.54],["di",59.34,59.66],["komentar.",59.46,59.78]];

export const CAPS: [number, number][] = [[0,4],[5,8],[9,13],[14,15],[16,20],[21,25],[26,27],[28,29],[30,34],[35,37],[38,42],[43,45],[46,50],[51,55],[56,56],[57,61],[62,66],[67,67],[68,71],[72,76],[77,79],[80,81],[82,83],[84,87],[88,91],[92,96],[97,98],[99,99],[100,103],[104,108],[109,110],[111,115],[116,119],[120,128]];
export const WORDS_REAL: [number, number][] = WORDS.map((w, i) => [w[1], i] as [number, number]);

export const SHOT_START: Record<string, number> = {
  s1: 0, s2a: 90, s2b: 165, s2c: 210, s3: 240, s4: 360, s5a: 540, s5b: 600, s5c: 660,
  s6a: 720, s6b: 780, s6c: 825, s7: 960, s8: 1080, s9: 1260, s10: 1440, s10b: 1530,
  s10c: 1560, s11: 1620, s12: 1740,
};
export const SHOT_REAL: Record<string, number> = {
  s1: 0, s2a: 3, s2b: 5.5, s2c: 7, s3: 8, s4: 12, s5a: 18, s5b: 20, s5c: 22,
  s6a: 24, s6b: 26, s6c: 27.5, s7: 32, s8: 36, s9: 42, s10: 48, s10b: 51,
  s10c: 52, s11: 54, s12: 58,
};
export const OLD_TOTAL = 1800;
export const END_REAL = 60;
export const VOICE_END = 60;
export const WARP: [number, number][] = [[0, 0], [5, 5]];
export const warp = (t: number) => t;

// Narasi penuh (dari naskah final Edrian, 7 Des 02:14 WIB) — untuk re-record audio.
export const NARRATION: { shot: string; text: string }[] = [
  { shot: 's1', text: 'Selama tiga tahun, seorang wanita membeli semua kerupuk saya... tapi tidak pernah membawa satu pun pulang.' },
  { shot: 's2a', text: 'Anak berlari mendekat ke mobil biru. (tanpa dialog)' },
  { shot: 's2b', text: "Bu Laras: 'Hari ini kamu belajar apa?'" },
  { shot: 's2c', text: 'Raka kaget, mata membesar, mulut sedikit terbuka. (tanpa dialog)' },
  { shot: 's3', text: 'Kalau saya bisa jawab, semua kerupuk dibeli. Kalau tidak... dia cuma tersenyum, lalu pergi.' },
  { shot: 's4', text: 'Saya tidak sekolah. Jadi saya mulai membaca koran bekas pembungkus kerupuk.' },
  { shot: 's5a', text: 'Hari-hari saya punya tujuan baru: punya jawaban sebelum lampu berubah hijau.' },
  { shot: 's6a', text: "Bu Laras: 'Hari ini kamu belajar apa?'" },
  { shot: 's6b', text: "Raka: 'Bulan itu tidak bersinar sendiri, Bu. Dia memantulkan cahaya matahari!'" },
  { shot: 's6c', text: 'Bu Laras tertawa, menyerahkan uang, membagikan kerupuk ke pengamen cilik. (tanpa dialog)' },
  { shot: 's7', text: 'Lalu suatu hari, mobil itu tidak datang lagi. Besoknya juga. Sampai berbulan-bulan.' },
  { shot: 's8', text: 'Tapi saya tetap membaca. Saya sudah kecanduan belajar.' },
  { shot: 's9', text: "Dua puluh tahun kemudian, saya jadi guru. Nara: 'Pak... nenek saya titip pesan.'" },
  { shot: 's10', text: "Nara: 'Hari ini Bapak belajar apa?'" },
  { shot: 's11', text: 'Hari ini... Bapak belajar bahwa satu pertanyaan bisa mengubah hidup seseorang.' },
  { shot: 's12', text: 'Siapa orang yang pernah mengubah hidupmu? Tulis di komentar.' },
];
