# SPEC — 15_ojol "OJOL MALAIKAT" (004)

- Naskah: `~/workspace/pov-series/15_ojol-script.md` (verbatim dari `naskah-genz-001-010.pdf`, 10 adegan, ±60 detik).
- Proyek: `src/videos/15_ojol/` (copy 11_roti, diadaptasi penuh).
- Durasi: 1800 frame, 30 fps, 60 detik, 1080x1920 (Preview 540x960).

## Cerita
Ojol misterius berjaket oranye dan helm stiker bintang mengantar Raka
pulang gratis tiap hujan. Teman-teman mengejeknya; Dion bilang ojol itu
cuma cari muka. Raka mengikuti motor tua itu pulang — ternyata Ayah
sendiri. Twist: Ayah tidak pernah kerja kantoran; ia meminjam kemeja
Pak RT supaya Raka tidak malu, menahan lapar demi bensin, supaya
teman-teman menghormati ojol. Resolusi: di aula sekolah, Raka
memperkenalkan Ayah di depan semua orang; tepuk tangan. CTA: "Siapa
ojol malaikat di hidupmu?"

## Tokoh + suara
- Raka remaja (teenraka): VO narator episode ini = **qvd_00173**
  (narator episode ini Raka remaja 16 th — sinkron umur menang atas
  aturan Miles; Miles hanya untuk VO Raka dewasa, dan episode ini
  tidak ada VO dewasa).
- Ayah (ayahojol/darso) + Pak RT (pakrt): Heartfelt Boot
  (`avocado_v2:vd2_r82_rep5k_0294_v068_28k_g5k`, ID lengkap).
- Dion (dion): qvd_00173.
- Siswa-siswa (murid/teman1/teman2): tanpa dialog.

## Audio
- TTS: `make-ojol-clips.py` (15 klip). Putaran 1 total 52,23 dtk
  (ekor 5,67 dtk — terlalu panjang); diperlambat: vo1 + dion ke 130,
  VO lain + Pak RT ke 135, dialog pendek tetap 145. **Hasil akhir:
  ucapan 56,74 dtk + 14 jeda × 0,15 = 58,84 dtk, ekor 1,16 dtk.**
- Mix: `make-ojol-mix.py` → `public/audio/15_ojol_voice.mp3`
  60,00 dtk, `15_ojol_voice_44100.wav`, `15_ojol_timing.txt`;
  jeda bersih 15/14.
- Final: `make-ojol-audio.py` (klakson "tin-tin" 2 blip 740+932 Hz,
  hujan, mesin motor, detak jam, tepuk tangan, gitar, piano+string s8)
  → `public/audio/15_ojol_final_audio.wav` 60,00 dtk, peak -1 dBFS
  (peak sebelum norm 0,6822).

## Timeline
- Generator: `make-ojol-timeline.py` → 169 kata, 73 caps.
- Beats: s1 0.00, s2 7.12, s3 13.53, s4 15.82, s5 19.84, s6 30.25,
  s7a 34.62, s7b 36.69, s8a 39.38, s8b 44.20, s9 48.57, s10 56.70.
- SHOT_START (frame): s1 0, s2 214, s3 406, s4 475, s5 595, s6 908,
  s7a 1039, s7b 1101, s8a 1181, s8b 1326, s9 1457, s10 1701.

## Ruang & staging
- GERBANG x 0 (TERBUKA): tiang gerbang, motor tua, atap peneduh.
- RUMAH x -14 (INTERIOR centre [-14,7]): meja makan, tong sampah +
  jaket oranye, bangku pos ronda.
- AULA x +14: layar besar, panggung.
- Ayah s3/s4/s8b pakai `darso` (tanpa jaket oranye — sedang
  "kantoran"); `ayahojol` hanya untuk adegan ojol; reveal wajah s7b
  pakai `darso` (tanpa helm). s7a: ayahojol ry 180 view back, kamera
  az 90 (sisi helm + stiker bintang via SetAfter star plane di kepala).
  s1 kamera az 180.

## Gates journey
- Ronde 1: hard=405 (darso s3 + pakrt s8a di dalam solid meja; OCCL
  s9 teenraka di balik teman2) → posisi digeser (darso s3 ke z 7.0;
  bangku pos ronda pindah ke [-15.0, 9.2] + pakrt [-14.6, 9.2] +
  teenraka [-15.6, 9.2]; teman2 s9 pindah).
- Ronde 2: hard=366 (PP + OCCL dion/teman2 s9) → penonton s9 disebar
  (dion [12.4, 8.6], siswa1 [15.6, 8.6], siswa2 [16.4, 8.8]).
- Ronde 3: **PASS hard=0, waived=0, warnings=0.**
- Pelajaran: checker solid memakai footprint aktor (bukan hanya titik
  tengah): jarak 0,1 m dari kotak solid masih FAIL — jaga jarak
  ≥ ~0,3 m dari kotak solid. Occlusion: sebar audience di x (jarak
  ≥ ~0,8 m antar aktor sejajar, ≥ ~1,0 m dari subjek utama di sumbu
  kamera).
- **BUG KAMERA Fasad (ditemukan 10 Des saat cek contact sheet, SETELAH
  gates PASS):** frame s2 (f240/320/380), s6 (f940/1000), s10 (f1740)
  KOSONG total (hanya gradien biru / cokelat gelap). Penyebab: kamera
  az -20 mendarat di z 12,6–19,1 — DI BALIK fasad jauh GERBANG
  (box [0, 1.9, 12.5]) — sehingga fasad memenuhi frame. **Gates TIDAK
  menangkap ini: gates tidak memeriksa subjek terlihat di frame.**
  Verifikasi posisi kamera via probe `camAt` (f240: z 12,65; f320:
  z 17,12; f940: z 19,13; f1740: z 13,96 — semua > 12,56 tepi fasad;
  f1780: z 10,88 — di depan fasad, makanya terlihat).
  Perbaikan: takes s2/s6/s10 az -20 → **180** (sisi -z, seperti s1
  yang terbukti bagus); CTA s10 dibalik ry=π (TitleCard single-sided).
  Gates ulang setelah perbaikan: **PASS hard=0, waived=0, warnings=0.**
  Posisi kamera baru terverifikasi via probe: semua di z -2,96 s.d.
  3,33 (sisi -z, fasad kini jadi latar di belakang aktor).
  Aturan baru: **az -20 DILARANG di ruang dengan fasad/dinding di sisi
  +z** (GERBANG); 16_layar + 17_mengetik aman (tidak ada geometri di
  z > 8,9 — dinding hanya di z 5,25, di belakang aktor dari kamera +z).
- Stills yang di-render ulang setelah perbaikan: f240, f320, f380,
  f940, f1000, f1740, f1780.

## Stills / preview / thumbnail
- Stills: `out/15_ojol/render-stills.sh` (26 frame) → contact sheets
  `out/15_ojol/contact_sheets.py`.
- Preview: `out/15_ojol/render-previews.sh` — hook s1 (f0–59), twist
  s7b reveal (f1101–1160), resolusi s9 (f1457–1516).
- Thumbnail: `make-ojol-thumbnail.py` → `~/workspace/pov-series/thumbnail-15_ojol.jpg`.
  Frame terbaik: **f1140 (s7b reveal darso, detik 38,0)** — Raka terkejut +
  darso tersenyum + judul layar "AYAHKU SENDIRI." (judul dipindah y 2,0 →
  1,8 agar tidak terpotong tepi atas frame; terverifikasi di still baru).

## Keterbatasan visual yang diterima
- Stiker bintang di helm Ayah = plane kanvas di kepala (SetAfter),
  bukan model helm 3D.
- Hujan di gerbang = grade + SFX, tanpa partikel hujan visual.
- Motor tua Ayah = primitif kit (kotak + roda), bukan model motor 3D.
