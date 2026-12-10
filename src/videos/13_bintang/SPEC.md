# SPEC — "Penonton Jam Dua Pagi" (13_bintang)

**Sumber naskah**: `~/workspace/pov-series/13_bintang-script.md` (naskah Gen Z #002).

## Cerita (60 detik, 10 adegan / 15 beat)

Setiap video Raka remaja (±16 th) selalu dapat satu like pertama — selalu jam
02.00, dari akun @bintang_kecil tanpa foto profil. Misdirect: Dimas bilang itu
bot atau fans gelap yang naksir Raka (Wulan, yang kebetulan menguap dengan
kantung mata hitam). Twist 1: Nek Ijah tidak sengaja masuk kamera — ia latihan
joget berminggu-minggu tiap malam sambil menahan sakit lutut supaya video Raka
viral. Twist 2: @bintang_kecil adalah Nek Ijah — 200 view yang dikeluhkan Raka
hampir semuanya dari Nek Ijah yang memutar ulang videonya tiap jam dua pagi
agar Raka tidak menyerah. Raka memasang lampu cincin menghadap Nek Ijah:
"Sekarang kita satu frame." 10 tahun kemudian video yang dipin: "Penonton
Pertamaku". CTA: "Siapa penonton pertama dalam hidupmu? Tulis di komentar."

## Tokoh & suara

| Tokoh | Model | Suara | Catatan |
|---|---|---|---|
| Raka dewasa (VO + s10) | `raka` | Miles (`avocado_v2:miles`) | VO Raka dewasa WAJIB suara no. 2 |
| Raka remaja (±16 th) | `teenraka` | qvd_00173 (`avocado_v2:qvd_00173`) | tripod mini + lampu cincin |
| Nek Ijah (±70 th) | `nekijah` (baru) | Aria (`avocado_v2:MAI_01`) | kerudung krem, kacamata tebal bertali manik, daster bunga; ponsel layar retak bintang |
| Dimas (teman sekelas) | `dimas` (baru) | qvd_00173 | rambut klimis, jaket kulit palsu |
| Wulan (cameo s3b) | `wulan` | — (tanpa dialog) | menguap, kantung mata hitam |

## Audio (sudah selesai, mix terverifikasi)

- 14 klip TTS, speed 130 (VO) / 135 (dialog); VO1 135; VO5 + VO6 + VO7 140
  (klip terpanjang dipercepat — ekor awal cuma 0,35 dtk).
- Total ucapan 56,39 dtk + 13 jeda × 0,15 = 58,34, ekor hening 1,66 dtk.
- Mix `public/audio/13_bintang_voice.mp3` tepat **60,00 dtk**, 14/13 jeda bersih.
- Wav copy `13_bintang_voice_44100.wav` + final SFX/musik `13_bintang_final_audio.wav`
  (peak -1 dBFS, 60,00 dtk; script `kit-raka/make-bintang-audio.py`).
- Timing `public/audio/13_bintang_timing.txt`; script `kit-raka/make-bintang-clips.py`,
  `kit-raka/make-bintang-mix.py`, `kit-raka/make-bintang-timeline.py`.
- SFX/musik (disintesis): "ting!" like (1,0 / 14,0 / 25,0 / 26,0 / 27,0 /
  42,2 / 58,6), detak jam dinding (2,0 / 3,0), jangkrik jauh (0–5,6),
  senandung tiga nada Nek Ijah (6,5 / 37,0 samar / 57,5 utuh), sandal diseret
  (8,0), blink-blink (15,0), dengkur halus (21,0), pintu ditutup (23,0),
  air keran menetes (31,0 / 33,0 / 34,5 — musik BERHENTI TOTAL s6), montase
  naik (24–29), piano+string naik penuh s8 (41,8–50,7), arpeggio cerah s9.

## Timeline

164 kata, 71 caption. 15 beat: s1 0,00; s2a 5,62 / s2b 7,30; s3a 12,66 /
s3b 16,98; s4 20,13; s5 24,05; s6a 29,53 / s6b 32,90; s7 35,86;
s8a 41,77 / s8b 44,52; s9a 50,72 / s9b 53,17; s10 56,00. SHOT_START (frame):
0, 169, 219, 380, 509, 604, 722, 886, 987, 1076, 1253, 1336, 1522, 1595, 1680.
`WORDS_REAL` dalam bentuk `[kata, mulai, akhir]` (benar).
VO8 mengalir s9b -> s10 (CTA).

## Ruang

- KAMAR (offset x 0, INTERIOR centre [0, 7]): lantai + dinding, ranjang
  [0,3, 8,4] (BUKAN solid), meja kamar + buku latihan joget (s7),
  kartu notifikasi @bintang_kecil (s1), kartu "3 JUTA VIEWS" (s5).
- DAPUR (offset x -14, TERBUKA): lantai kayu + dinding krem, meja dapur
  [-13,2, 8,2], wastafel [-15,0, 7,8], kursi rotan [-14,8, 8,8] (BUKAN solid),
  lampu cincin + tripod (s2a/s2b di dapur, s9a/s9b di ruang tengah).
- KELAS (offset x +14, TERBUKA): lantai + dinding, papan tulis "FYP =
  For You Page", bangku depan (Wulan — BUKAN solid).
- s8a "kamar Nek Ijah" memakai KAMAR (ranjang yang sama, Nek Ijah duduk di
  kasur); s10 "profil lama" memakai KAMAR dengan grade cerah.

## Batasan naskah (wajib)

- JANGAN tampilkan Nek Ijah memegang ponsel dalam keadaan bangun sebelum
  adegan 8 — s4 Nek Ijah TERTIDUR (ponsel di pangkuan, baterai habis); s8a
  pertama kali Nek Ijah bangun memegang ponsel.
- Raka TIDAK PERNAH menatap kamera.
- Rig tidak punya pose berbaring — Raka di ranjang selalu DUDUK.
- Petunjuk twist: "ting!" jam dua pagi dari balik dinding (arah kamar Nek
  Ijah), earphone + baterai habis (s4), buku "Cara bikin akun. Cara pencet
  hati." (s4, 2 detik — kartu di meja), layar retak berbentuk bintang =
  nama akun, Nek Ijah memegangi lutut (bekas latihan), senandung tiga nada =
  ketukan lagu tren.

## TOD / mood

- TOD: 'indoor' (kamar malam s1/s5/s7/s8a/s8b, dapur malam s6a/s6b) ->
  'day' (dapur sore s2a/s2b, kelas siang s3a/s3b, ruang tengah pagi s4,
  ruang tengah siang s9a/s9b, s10).
- MOOD (night mood 0..1): kamar malam 0,7; dapur malam 0,6; dapur sore 0,2;
  ruang tengah pagi 0,1; kelas/s9/s10 0,1.
- INTERIOR: hanya kamar Raka (centre x 0).

## Gates — perjalanan ke PASS

- Ronde 1 (hard=30): LOGIC s4 x25 (f697-721, PP nekijah/teenraka — jalur Raka
  lewat berakhir 0,28 m dari Nek Ijah) + OCCL s40 x5 (f712-720, wajah Raka di
  belakang Nek Ijah) → jalur Raka s4 digeser ke [-13,4, 9,2] (jarak 1,46 m).
- **PASS ronde 2 (hard=0, waived=0, warnings=0).**
- Perbaikan visual ronde 1 (setelah cek still f0040): take s1 MCU terlalu ketat
  — kartu notifikasi @bintang_kecil + judul "SIAPA YANG BEGADANG NONTON AKU?"
  tidak masuk frame → take s1 diubah ke MS, lalu ke WS (judul masuk frame,
  kartu masih tertutup kepala Raka) → kartu notif dipindah ke [0,3, 0,85, 8,6]
  (di depan dada Raka, seperti layar ponsel — terbaca penuh). Gates diulang
  tiap perubahan, tetap PASS (hard=0, waived=0, warnings=0).

## Stills / preview / thumbnail

- Stills: 30 + 3 contact sheets di `kit-raka/out/13_bintang/` (fNNNN.png +
  sheet1_s1-s4 / sheet2_s5-s7 / sheet3_s8-s10).
- Preview 3 klip (540×960, 60 frame, 2,005 dtk, terverifikasi ffprobe):
  `kit-raka/out/13_bintang/previews/01_hook_s1.mp4` (f 0–59, notifikasi 02.00),
  `02_twist_s7.mp4` (f 1076–1135, putar ulang 0,25x + buku latihan),
  `03_resolusi_s9b.mp4` (f 1595–1654, joget bareng).
- Perbaikan visual ronde 2 (setelah cek contact sheets): s8b CU — wajah Nek Ijah
  menutupi layar retak (take CU pada prop, orang di tengah frame) → Raka/Nek
  Ijah digeser ke tepi frame ([-0,6, 8,8] / [2,2, 8,8]); s10 — judul + CTA
  terpotong (take MS terlalu ketat) → take s10 ke WS, kartu CTA digeser ke
  x 1,2 (di kanan Raka, terbaca penuh). Gates diulang, tetap PASS.
- Thumbnail: `~/workspace/pov-series/thumbnail-penonton-jam-dua-pagi.jpg`
  (1080×1920, frame ASLI still f0040 = detik 1,33 — Raka + kartu notifikasi
  @bintang_kecil jam 02.00 + judul "SIAPA YANG BEGADANG NONTON AKU?").
  Judul thumbnail: "PENONTON JAM 2 PAGI / TERNYATA NEK IJAH".

## Keterbatasan visual yang diketahui (untuk Edrian)

1. **Earphone kabel Nek Ijah (s4)** — tidak ada prop earphone; tidur + ponsel
   di pangkuan yang menyampaikan.
2. **"Ditonton 150 kali"** — teks di tekstur layar ponsel retak (kartu kanvas),
   bukan UI aplikasi.
3. **Aba-aba hitungan satu-dua-tiga (s7)** — tidak ada animasi jari; VO +
   buku latihan yang menyampaikan ("1, 2, 3!" di tekstur buku).
4. **Kamar Nek Ijah (s8a)** — memakai set kamar Raka (ranjang yang sama);
   dibedakan lewat Nek Ijah duduk di kasur + lampu tidur tidak dirender
   terpisah.
5. **"Berlutut, memeluk Nek Ijah" (s8b)** — tidak ada pose berlutut; duduk
   berdampingan dengan ekspresi sedih.
6. **Angka views montase (s5)** — hanya kartu "3 JUTA VIEWS" (lf >= 60),
   bukan animasi angka naik 200 → 2.000 → 200.000.
7. **Dimas "jutaan pengikut"** — tidak ada angka pengikut; ponsel + senyum
   sombong yang menyampaikan.

## File

- `src/videos/13_bintang/`: SPEC.md, timeline.ts, takes.ts, look.ts, solids.ts,
  stage.ts, set.tsx, tsconfig.json.
- Karakter baru di `src/engine/chars/charparts.ts`: `nekijah`, `dimas`
  (sudah ditambahkan koordinator — JANGAN ubah file itu).
- `public/audio/13_bintang_voice.mp3` (60,00 dtk), `13_bintang_voice_44100.wav`,
  `13_bintang_final_audio.wav`, `13_bintang_timing.txt`, klip di `public/audio/clips/13_*.mp3`.
- Script: `kit-raka/make-bintang-clips.py`, `kit-raka/make-bintang-mix.py`,
  `kit-raka/make-bintang-timeline.py`, `kit-raka/make-bintang-audio.py`,
  `kit-raka/make-bintang-thumbnail.py`.
- Stills: `kit-raka/out/13_bintang/stills/`, contact sheets `kit-raka/out/13_bintang/`.
- Preview: `kit-raka/out/13_bintang/previews/`.
- Render full: Kaggle GPU (urusan koordinator — JANGAN render lokal).
