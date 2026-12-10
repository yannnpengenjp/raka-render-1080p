# SPEC — "Komentar Pertama" (14_komentar)

**Sumber naskah**: `~/workspace/pov-series/14_komentar-script.md` (naskah Gen Z #003).

## Cerita (60 detik, 10 adegan / 14 beat)

Setiap Raka remaja (±15 th) upload video, akun tanpa wajah selalu komen
paling pertama: "skip aja, beban FYP bgt bgt". Raka mulai menghapus semua
videonya (17 video). Misdirect: Bima, teman sekelas yang tertawa keras
menatap ponsel, terlihat mencurigakan — Raka menuduhnya di kantin, tapi Bima
bahkan tidak follow Raka. Twist 1: akun anonim itu akun LAMA RAKA SENDIRI,
dulu dipakai merundung Nayla sampai berhenti menari (salah ketik "bgt bgt"
yang sama di komentar lama setahun lalu). Twist 2: akun itu sekarang dipakai
Mila (8 th) yang meniru Raka karena ingin "keren kayak Kakak" — kata-kata
jahat itu sudah menyebar ke video anak kecil lain. Raka meminta maaf ke
Nayla, akun dihapus permanen, lalu Raka dan Mila menulis komentar baru di
video yang dulu mereka lukai. CTA: "Pernah nulis komentar yang sekarang kamu
sesali? Ceritakan di komentar."

## Tokoh & suara

| Tokoh | Model | Suara | Catatan |
|---|---|---|---|
| Raka remaja (±15 th) — NARATOR | `teenraka` | qvd_00173 (`avocado_v2:qvd_00173`) | NARATOR = Raka REMAJA (bukan Miles); ponsel bercasing hitam polos; menggigit ujung ibu jari |
| Mila (±8 th) | `mila` (baru) | qvd_00173 | kuncir satu tinggi, piyama biru bintang, tablet biru stiker bintang kuning |
| Bima (±15 th) | `bima15` (baru) | qvd_00173 | jaket abu-abu, tawa keras, senyum miring |
| Nayla (±15 th) | `nayla` (baru) | — (tanpa dialog) | hoodie lilac, gantungan sepatu balet |
| Ibu Raka (hanya suara dari dapur) | — | Aria (`avocado_v2:MAI_01`) | tanpa person (off-screen) |

## Audio (sudah selesai, mix terverifikasi)

- 13 klip TTS, speed 130 (VO) / 135 (dialog). SEMUA VO = qvd_00173.
- Total ucapan 55,44 dtk + 12 jeda × 0,15 = 57,24, ekor hening 2,76 dtk.
- Mix `public/audio/14_komentar_voice.mp3` tepat **60,00 dtk**, 13/12 jeda bersih.
- Wav copy `14_komentar_voice_44100.wav` + final SFX/musik `14_komentar_final_audio.wav`
  (peak -1 dBFS, 60,00 dtk; script `kit-raka/make-komentar-audio.py`).
- Timing `public/audio/14_komentar_timing.txt`; script `kit-raka/make-komentar-clips.py`,
  `kit-raka/make-komentar-mix.py`, `kit-raka/make-komentar-timeline.py`.
- SFX/musik (disintesis): "ting-ting" ganda (1,0 / 6,5 / 7,5 / 17,0 pelan /
  24,5 / 31,0 bergema / 47,0 lembut / 58,5 terakhir), getar ponsel (1,3),
  bunyi hapus ponsel (8,5), tawa anak-anak (10,5), kursi berderit (11,5),
  bisik-bisik (21,5–23,0), hujan di jendela (25,2–29,3 — musik BERHENTI TOTAL
  s6), piano+string naik pelan s8 (42,5–48,3), arpeggio cerah s9.

## Timeline

161 kata, 71 caption. 14 beat: s1 0,00; s2 5,92; s3 9,50; s4a 12,54 /
s4b 15,11; s5a 19,95 / s5b 23,41; s6 25,20; s7 29,34; s8a 36,37 / s8b 42,46;
s9a 48,29 / s9b 51,74; s10 56,00. SHOT_START (frame): 0, 178, 285, 376, 453,
599, 702, 756, 880, 1091, 1274, 1449, 1552, 1680.
`WORDS_REAL` dalam bentuk `[kata, mulai, akhir]` (benar).
VO7 mengalir s9b -> s10 (CTA).

## Ruang

- KAMAR (offset x 0, INTERIOR centre [0, 7]): lantai + dinding biru gelap,
  ranjang [0,3, 8,4] (BUKAN solid), meja kamar, jendela hujan (s6),
  kartu komentar jahat + avatar (s1/s6), 3 thumbnail video (s2),
  kartu pengaturan akun CU (s7), kartu video tari Nayla CU (s10).
- KELAS (offset x -14, TERBUKA): lantai + dinding, papan tulis, meja kelas
  kosong [-15,0, 8,2], bangku Nayla + bangku Bima (BUKAN solid).
- RUANG (offset x +14, TERBUKA): lantai kayu + dinding krem, sofa
  [15,2, 8,6] (BUKAN solid — tempat duduk Mila), meja ruang, lampu tidur
  bintang (s8a/s8b), tablet biru di pangkuan Mila.
- s10 "video tari Nayla" memakai KAMAR (close-up layar).

## Batasan naskah (wajib)

- JANGAN tampilkan tablet Mila dari dekat sebelum adegan 8; stiker bintang
  di adegan 4 hanya 2 detik (fx.sticker, lf < 60).
- Raka TIDAK PERNAH menatap kamera.
- Raka adalah korban SEKALIGUS pelaku — jangan bocorkan sebelum s7.
- Ibu hanya suara dari dapur (tanpa person).
- Rig tidak punya pose berlutut — "berlutut, memeluk Mila" = duduk
  berdampingan (pola jam s5b).
- Petunjuk twist: komentar selalu menjelang jam tujuh malam (jam tablet Mila
  dikembalikan, bukan jam Bima main gim), avatar abu-abu berbintang kuning =
  stiker tablet Mila = lampu tidur bintang, salah ketik "bgt bgt" identik di
  komentar lama video balet Nayla.

## TOD / mood

- TOD: 'indoor' (kamar malam s1/s2/s6/s7, ruang keluarga malam s4a/s4b,
  kamar Mila malam s8a/s8b, s10) -> 'day' (kelas pagi s3, kantin siang
  s5a/s5b, depan kelas pagi cerah s9a/s9b).
- MOOD (night mood 0..1): kamar malam 0,8 (biru gelap dingin); ruang
  keluarga / kamar Mila malam 0,6; s10 0,5; kelas/kantin/s9 0.
- INTERIOR: hanya kamar Raka (centre x 0).

## Gates — perjalanan ke PASS

- Ronde 1 (hard=289): LOGIC s7 x211 (nayla [1,4, 7,6] masuk solid desk-kamar
  — checker memakai margin radius) + OCCL s5a x51 / s5b x27 (wajah Bima di
  belakang Raka — jarak x cuma 0,4 m) + warn EDGE s7 x106 (wajah Raka di tepi
  frame CU). Perbaikan: s5a/s5b dipisah lateral (Raka [-14,8, 9,0], Bima
  [-13,0, 8,2]); s7 Raka digeser ke [-1,2, 8,6] dan Nayla ke [2,8, 8,0]
  (di luar frame CU).
- **PASS ronde 2 (hard=0, waived=0, warnings=0).**

## Stills / preview / thumbnail

- Stills: 30 + 3 contact sheets di `kit-raka/out/14_komentar/` (fNNNN.png +
  sheet1_s1-s4b / sheet2_s5-s7 / sheet3_s8-s10).
- Preview 3 klip (540×960, 60 frame, 2,005 dtk, terverifikasi ffprobe):
  `kit-raka/out/14_komentar/previews/01_hook_s1.mp4` (f 0–59, komentar pertama),
  `02_twist_s7.mp4` (f 880–939, kartu pengaturan akun),
  `03_resolusi_s9a.mp4` (f 1449–1508, Raka minta maaf ke Nayla).
- Perbaikan visual ronde 1 (setelah cek contact sheets): kartu komentar s1/s6
  + thumbnail s2 tidak masuk frame (take MCU/MS terlalu ketat, kartu di y 1,7)
  → take s1 MCU→WS, s2 MS→WS; kartu komentar ke [0,3, 0,85, 8,6] (depan dada
  Raka, seperti layar ponsel); thumbnail ke [0,3, 1,25, 8,6] (di atas kartu
  komentar — s2 memang menampilkan keduanya); s10 CTA terpotong/tertutup
  kartu video → VIDEO_CARD turun ke y 0,85, take s10 CU→MS→WS, 4 kartu CTA
  di atas kartu video (y 1,35–1,89, urutan baca benar). Gates diulang tiap
  perubahan, tetap PASS (hard=0, waived=0, warnings=0).
- Thumbnail: `~/workspace/pov-series/thumbnail-komentar-pertama.jpg`
  (1080×1920, frame ASLI still f0040 = detik 1,33 — Raka + kartu komentar
  jahat "skip aja, beban FYP bgt bgt" + judul "SIAPA DIA?").
  Judul thumbnail: "KOMENTAR PERTAMA / TERNYATA AKUNKU SENDIRI".

## Keterbatasan visual yang diketahui (untuk Edrian)

1. **"Menggigit ujung ibu jari" (s1)** — tidak ada animasi gigit jari; ekspresi
   worried + tatapan ke ponsel yang menyampaikan.
2. **Flashback Raka setahun lalu (s7)** — tidak ada gradasi warna kusam
   terpisah; s7 adalah CU kartu pengaturan akun + VO; Nayla di panggung kosong
   ditampilkan sebagai Nayla berdiri sendiri di tepi frame (di luar CU).
3. **"Berlutut, memeluk Mila" (s8b)** — tidak ada pose berlutut; duduk
   berdampingan dengan ekspresi sedih.
4. **Video anak kecil menangis (s8b)** — hanya tekstur layar tablet (kartu
   kanvas), bukan video.
5. **Ibu (s4a)** — hanya suara; tidak ada person Ibu di frame.
6. **"17 VIDEO DIHAPUS"** — kartu judul, bukan animasi penghapusan.
7. **Akun dihapus permanen (s9a)** — tidak ada kartu "dihapus"; ponsel +
   dialog yang menyampaikan.

## File

- `src/videos/14_komentar/`: SPEC.md, timeline.ts, takes.ts, look.ts, solids.ts,
  stage.ts, set.tsx, tsconfig.json.
- Karakter baru di `src/engine/chars/charparts.ts`: `mila`, `bima15`, `nayla`
  (sudah ditambahkan koordinator — JANGAN ubah file itu).
- `public/audio/14_komentar_voice.mp3` (60,00 dtk), `14_komentar_voice_44100.wav`,
  `14_komentar_final_audio.wav`, `14_komentar_timing.txt`, klip di `public/audio/clips/14_*.mp3`.
- Script: `kit-raka/make-komentar-clips.py`, `kit-raka/make-komentar-mix.py`,
  `kit-raka/make-komentar-timeline.py`, `kit-raka/make-komentar-audio.py`,
  `kit-raka/make-komentar-thumbnail.py`.
- Stills: `kit-raka/out/14_komentar/stills/`, contact sheets `kit-raka/out/14_komentar/`.
- Preview: `kit-raka/out/14_komentar/previews/`.
- Render full: Kaggle GPU (urusan koordinator — JANGAN render lokal).
