# SPEC — "Pemenang yang Kalah" (09_pemenang)

**Sumber naskah**: PDF `workspace/user/files/10-naskah-animasi-raka.pdf` (naskah #3 dari 10),
verbatim di `~/workspace/pov-series/pemenang-yang-kalah-script.md` (8.800 byte).

## Cerita (60 detik, 10 adegan / 14 beat)

Raka (±13 th) ikut lomba lari dengan nomor kain "07" yang dijahit Ayah (Pak Tris, ±45 th,
kurus, topi lusuh, pincang kaki kanan, kalimat "Kalau ada yang jatuh, berhenti.").
Kepala juri Pak Hendra (±45 th, kumis tebal, topi hitam, stopwatch perak berukir "1996")
marah melihat nomor 07. Arya (±13 th, pelari unggulan, kaos merah nomor "01",
sepatu merah bergaris putih) mengejek, lalu tersandung 20 m sebelum finis.
Raka berhenti, menolong Arya, berjalan bersamanya ke finis — dan kalah.
Di ruang juri: Arya anak Hendra; Raka dapat beasiswa olahraga. Twist kedua:
1996 Ayah jatuh di samping Hendra, Hendra tidak berhenti dan menang, lutut Ayah
tidak pernah sembuh. Ayah menolak medali 1996 Hendra: "Anak saya sudah menjawabnya
untuk kita berdua." CTA: "Kalau kamu jadi Raka, berhenti atau terus lari?"

## Tokoh & suara

| Tokoh | Model | Suara | Catatan |
|---|---|---|---|
| Raka dewasa (VO) | — | Miles (`avocado_v2:miles`) | VO Raka dewasa WAJIB suara no. 2 |
| Raka 13 th | `kidraka12` | qvd_00173 (`avocado_v2:qvd_00173`) | skala 0,74 |
| Ayah / Pak Tris | `paktris` (baru) | Heartfelt Boot (`avocado_v2:vd2_r82_rep5k_0294_v068_28k_g5k`) | kurus, topi lusuh, vest cokelat, lean 0,03 |
| Pak Hendra | `pakhendra` (baru) | Helio (`avocado_v2:MAI_03`) | kumis tebal, fedora hitam, jas biru gelap, wide 1,1 |
| Arya | `arya` (baru) | qvd_00173 | kaos merah, skala 0,82, sepatu merah |
| Penonton/tribun | `murid`/`teman1`/`teman2` | — | reuse |

## Audio (sudah selesai, mix terverifikasi)

- 18 klip TTS, speed 145 (3 klip terpanjang diperlambat: hendra_s7/hendra_s8 130,
  vo8_s9 135; bisikan raka13_s8 125 — durasi sama dengan 110, TTS tidak mengubahnya).
- Total ucapan 55,94 dtk + 17 jeda × 0,15 = 58,49, ekor hening 1,51 dtk.
- Mix `public/audio/09_pemenang_voice.mp3` tepat **60,00 dtk**, 17/17 jeda bersih.
- Wav copy `09_pemenang_voice_44100.wav` untuk finalisasi SFX nanti.
- Timing `public/audio/09_pemenang_timing.txt`; script `kit-raka/make-pemenang-mix.py`.

## Timeline

162 kata, 72 caption. 14 beat: s1 0,00; s2a 3,51; s2b 8,14; s3 10,77; s4 17,17;
s5 20,56; s6 23,08; s7 27,85; s8a 36,11; s8b 40,00; s8c 45,12; s9a 48,46; s9b 50,92;
s10 55,41. SHOT_START (frame): 0, 105, 244, 323, 515, 617, 692, 836, 1083, 1200,
1354, 1454, 1528, 1662. `WORDS_REAL` dalam bentuk `[kata, mulai, akhir]` (benar).

## Ruang

- RUMAH x -14 (pola rumah kursi): lantai 7×5,5, dinding belakang z 5, dinding kiri
  x -17,5, bangku kayu [-15,5, 8,7], foto sobek di dinding [-13, 1,7].
- STADION x 0: TERBUKA tanpa dinding; lintasan merah bata z 7..10, garis finis x 2,8,
  tribun 3 anak tangga z 5,4..6,6, garis start x -2,5.
- RUANG JURI x +14: lantai 7×5,5, dinding belakang z 5, meja juri [14, 8,0],
  rak piala berdebu di dinding, laci.
- BANGKU LUAR x -28: TERBUKA senja; bangku kayu [-28, 9,2].

## Batasan naskah (wajib)

- Jangan perlihatkan wajah Hendra muda sebelum adegan 8 — di s8b ia MEMBELAKANGI
  kamera (ry 0, punggung ke kamera).
- Di adegan 2 hanya sepatu merah yang tersisa di foto sobek (kanan foto terpotong).
- Jatuhnya Arya dan Ayah muda tanpa darah: cukup debu, ekspresi meringis, plester.
- Raka TIDAK PERNAH menatap kamera.
- Nomor 07 di dada Raka: kain pudar benang merah — dilepas di s6 (hilang dari dada
  mulai lf 120), jadi TIDAK ADA lagi di s7+.
- Sepatu merah Arya = model yang sama dengan sepatu di foto (warisan ayahnya).

## TOD / mood

- TOD: day (stadion) → indoor (rumah/ruang juri) → golden (sore/flashback/senja).
- INTERIOR: hanya rumah (centre x -14). MOOD: s8b 0,2; s6/s9/s10 0,1; sisanya 0.

## Keterbatasan visual yang diketahui (untuk Edrian)

1. **Ayah muda 1996 (s8b) memakai model Raka 13 (`kidraka12`)** — rig tidak punya
   model remaja lain; wajahnya sama dengan Raka. Di flashback sepia dari jauh,
   konteks "pelari nomor 07 tersungkur" tetap terbaca.
2. **Hendra "berlutut" menyodorkan medali (s9a)** — rig tidak punya pose berlutut;
   dipakai `present` (membungkuk menyodorkan) sebagai gantinya.
3. **Ayah pincang** — rig tidak punya pincang; dipakai `tiredWalk` (lambat, lelah)
   untuk jalannya di s5.
4. **Stopwatch "1996"** — ukiran diwakili batang emas kecil di bawah muka stopwatch;
   angka 1996 tidak digambar sebagai teks di muka (terlalu kecil untuk dibaca di 540×960).
5. **Foto sobek** — potongan kanan foto digambar sebagai area kosong + sepatu merah;
   sobekan zigzag kanvas, bukan potongan 3D.
6. **Bu Ningsih / Ibu Raka tidak muncul** — naskah #3 memang tidak menyebutnya.
7. **Nomor 07 di dada** — plane kanvas menghadap kamera; dari kamera samping (s4)
   nomor tampak tipis/edge-on, wajar secara perspektif.
8. **Crowd tribun** — penonton berdiri di tepi lintasan di depan tribun (bukan duduk
   di atas anak tangga), karena gates FLOOR melarang orang melayang di atas anak tangga.
9. **Pelari 07 tersungkur (s4/s8b)** — rig tidak punya pose jatuh/berbaring; dipakai
   `slump` (s4, bahu merosot) dan `tired` (s8b, membungkuk kelelahan). Jatuhnya
   terbaca dari gerakan melambat + pose, bukan tubuh tergeletak.
10. **Flashback 1996 (s8b)** — kamera dari belakang pelari (az -90) agar wajah Hendra
    muda tidak terlihat (batasan naskah); tone golden, bukan sepia penuh.

## Perbaikan visual ronde 1 (8 Des, setelah cek 3 contact sheets)

- s2b: foto sobek sempat tersembunyi di balik dinding (z 5.06 < muka dinding 5.31) →
  dipindah ke z 5.33.
- s5: penonton dipindah dari z 6.2 ke tepi lintasan z 7.2 (lebih besar di frame);
  percobaan penonton berdiri di anak tangga (y 0.4/0.9/1.4) DITOLAK gates FLOOR.
- s6/s1/s7: judul sempat di luar frame MS (y 2.6) → diturunkan ke y 1.9–2.2 (pola jam).
- s7: amplop beasiswa dipindah ke sisi kanan meja (tidak tertutup Raka), diperbesar.
- s8a: dua potongan foto dipindah ke depan meja (z 8.2); stopwatch diperbesar 2.2x.
- s8b: Hendra muda sempat menghadap kamera (rig mengikuti arah gerak, `ry` tidak
  berlaku saat berjalan) → kamera dipindah ke az -90 (dari belakang pelari).
- s9: Hendra sempat tertutup sandaran bangku (z 9.0 di belakang papan 9.02) →
  dipindah ke z 9.3; Raka s9b dipindah ke samping bangku (tidak di belakang Hendra).
- s10: nomor 07 + medali sempat tergeletak datar di kursi (hampir tak terlihat) →
  disandarkan tegak di sandaran bangku (pola jam), kamera MCU, CTA 2 kartu.
- Gates: PASS hard=0, waived=0, warnings=0 (setelah 3 putaran perbaikan: FGBLOCK,
  LOGIC, OCCL s3/s4, FLOOR s5).

## Perbaikan visual ronde 2 (8 Des, cek ulang stills)

- s1: judul "KALAH... DENGAN SENGAJA?" DITOLAK masuk frame MS di 2 percobaan posisi →
  judul s1 DIHAPUS; hook dibawa VO + caption saja.
- s2b: foto kini terbaca (pelari 07 + sobekan + sepatu merah); foto tampak miring
  3–10° (roll kamera CU prop) — diterima sebagai foto tua yang tergantung miring.
- s6/s7: judul "DIDISKUALIFIKASI?"/"BEASISWA?!" kini terbaca penuh.
- s7: amplop dimiringkan 45° (dulu datar, hampir tak terlihat dari MS).
- s8a: stopwatch 2.2x sempat sebesar bulan menutupi wajah Hendra → 1.3x, lalu
  dipindah ke atas meja (tangan Hendra tertutup Raka dari kamera); dua potongan
  foto dimiringkan 45° dan kini terbaca (pelari 07 + Hendra muda + "1996").
- s8b: kamera az -90 BERHASIL — Hendra muda hanya terlihat dari belakang (fedora
  + punggung), pelari 07 membungkuk (`tired`) di belakangnya.
- s9: kedua pria kini utuh di bangku; medali (pita merah) terlihat di tangan Hendra.
- s10: medali sempat terbaca sebagai "X merah" (cakram emas menghadap atas, hanya
  tepi yang terlihat) → cakram diputar 90° menghadap kamera, kini medali emas utuh;
  CTA 2 kartu sempat terpotong → radius prop diperbesar (0.6/0.5), kartu w 1.4,
  kini terbaca penuh (sedikit lembut, VO membawa pertanyaan yang sama).

## File

- `src/videos/09_pemenang/`: SPEC.md, timeline.ts, takes.ts, look.ts, solids.ts,
  stage.ts, set.tsx, tsconfig.json.
- `public/audio/09_pemenang_voice.mp3` (60,00 dtk), `09_pemenang_voice_44100.wav`,
  `09_pemenang_timing.txt`, klip di `public/audio/clips/09_*.mp3`.
- Script: `kit-raka/make-pemenang-mix.py`, `kit-raka/make-pemenang-timeline.py`.
- Stills: `kit-raka/out/pemenang/stills/`, contact sheets `kit-raka/out/pemenang/`.
- Preview: `kit-raka/out/pemenang/previews/`.
