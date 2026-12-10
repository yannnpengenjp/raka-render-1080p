# SPEC — "Pesan dari Nomor Asing" (10_pesan)

**Sumber naskah**: PDF `workspace/user/files/10-naskah-animasi-raka.pdf` (naskah #4 dari 10),
verbatim di `~/workspace/pov-series/pesan-dari-nomor-asing-script.md` (7.797 byte).

## Cerita (60 detik, 10 adegan / 18 beat)

Raka dewasa (±27 th) di kos lantai 2, 90 malam berturut-turut dapat pesan "Sudah makan?"
dari nomor asing, tiap malam juga ada nasi bungkus di pintu (dua karet gelang menyilang).
Ia sudah memblokir Ayah (Pak Rahmat, ±60 th). Nadia, rekan kantor, mengucapkan kalimat
yang sama persis ("Kamu pucat banget. Sudah makan?") — tapi bukan dia. Raka menelepon
nomor asing itu: Pak Udin (±65 th, tetangga Ayah di kampung) menjawab — HP itu dipinjamkan
ke Ayah, nomornya diblokir Raka, Ayah minta diajari mengetik. Twist kedua: Ayah sudah
tiga bulan di kota Raka, jadi penjaga malam kos supaya bisa melihat lampu kamar Raka
menyala. Raka berlari turun, memeluk Ayah, membuka blokir, mengetik: "Sudah makan, Yah?
Besok aku traktir." CTA: "Kapan terakhir kamu tanya 'sudah makan?' ke orang tuamu?"

## Tokoh & suara

| Tokoh | Model | Suara | Catatan |
|---|---|---|---|
| Raka dewasa (VO) | `raka` | Miles (`avocado_v2:miles`) | VO Raka dewasa WAJIB suara no. 2 |
| Raka kecil (±8 th, flashback) | `kidraka` | qvd_00173 (`avocado_v2:qvd_00173`) | skala 0,64; hanya 1 kalimat teriak |
| Ayah / Pak Rahmat (±60 th) | `pakrahmat` (baru) | Heartfelt Boot (`avocado_v2:vd2_r82_rep5k_0294_v068_28k_g5k`) | rambut+kumis memutih, jas hujan hijau penjaga |
| Penjaga malam kos | `penjaga` (baru) | — (tanpa dialog) | model sama seperti Pak Rahmat + topi satpam; wajah disembunyikan sampai s8d |
| Nadia (±26 th) | `nadia` (baru) | Aria (`avocado_v2:MAI_01`) | kerudung pastel (rambut bob warna pastel) |
| Pak Udin (±65 th) | `pakudin` (baru) | Heartfelt Boot | peci hitam (cap), baju koko cokelat, sarung gelap |

## Audio (sudah selesai, mix terverifikasi)

- 17 klip TTS, speed 145 (udin_s7 terpanjang diperlambat ke 130; raka_s8 serak 140).
- Total ucapan 55,86 dtk + 16 jeda × 0,15 = 58,26, ekor hening 1,74 dtk.
- Mix `public/audio/10_pesan_voice.mp3` tepat **60,00 dtk**, 17/17 jeda bersih.
- Wav copy `10_pesan_voice_44100.wav` untuk finalisasi SFX nanti.
- Timing `public/audio/10_pesan_timing.txt`; script `kit-raka/make-pesan-mix.py`,
  `kit-raka/make-pesan-clips.py`, `kit-raka/make-pesan-timeline.py`.
- Pesan HP di layar ("Sudah makan?", "Orang yang ingin kamu sehat", "Jangan lupa minum
  juga", "Lampumu masih nyala. Sudah makan?") TIDAK disuarakan — hanya teks layar,
  supaya pengirim tetap misterius.

## Timeline

171 kata, 73 caption. 18 beat: s1 0,00; s2a 3,48; s2b 5,02; s2c 6,80; s3a 8,23;
s3b 11,50; s4 16,48; s5 20,26; s6 25,64; s7a 28,71; s7b 33,50; s8a 38,32; s8b 40,06;
s8c 45,66; s8d 47,00; s9a 48,67; s9b 51,76; s10 54,91. SHOT_START (frame): 0, 104,
151, 204, 247, 345, 494, 608, 769, 861, 1005, 1150, 1202, 1370, 1410, 1460, 1553,
1647. `WORDS_REAL` dalam bentuk `[kata, mulai, akhir]` (benar).

## Ruang

- KOS (offset x 0, INTERIOR centre [0, 7]): lantai 7×5,5, dinding belakang z 5,
  dinding kiri x -3,5, kasur [-2,2, 8,6], meja [1,8, 8,0], jendela + tirai di dinding
  belakang x -1,2, jam dinding [0,8, 2,3], tumpukan piring [2,4, 8,9], tikar [0, 8,5].
- KANTOR (offset x -14): lantai 7×5,5, dinding belakang z 5, meja Raka [-14, 8,0],
  pantry counter [-12,3, 7,2], cangkir kopi di meja.
- KAMPUNG (offset x +14, TERBUKA): teras, dinding rumah z 5, bangku [14, 7,6],
  sawah hijau di depan (lantai z 9..12 tekstur petak sawah).
- LORONG + TERAS KOS (offset x -28): koridor lantai 2 (pintu di dinding belakang
  z 5, nasi bungkus tergantung di gagang pintu); teras bawah (tangga 3 anak tangga,
  lampu teras kuning). Halaman kos (s3b/s8d) di x 0, z 9..13 (di luar dinding kamar).

## Batasan naskah (wajib)

- Jangan perlihatkan wajah penjaga malam sebelum adegan 8 — s3b hanya punggung
  (kamera az 180, ia berjalan menjauh); s8d wajah Ayah terlihat penuh untuk
  pertama kalinya.
- Masker kain penjaga TIDAK dirender rig (tidak ada part masker) — penyembunyian
  wajah dilakukan lewat kamera dari belakang (s3b); di s8d "menurunkan masker"
  = wajah Ayah tampil frontal.
- Papan nama "RAHM..." di balik jas hujan: name tag kecil di dada penjaga (s3b/s8d).
- Depresi digambarkan lewat ruang (kamar gelap, piring menumpuk, tirai tertutup),
  tanpa adegan menyakiti diri. Teks kecil layanan konseling di akhir video
  TIDAK dicantumkan (naskah: opsional, cek nomor resmi dulu — belum dicek).
- Raka TIDAK PERNAH menatap kamera.
- Pesan HP hanya teks layar, tidak disuarakan.

## TOD / mood

- TOD: 'indoor' (kos malam s1/s2b/s2c/s6/s7b/s8a/s8c, koridor s3a) → 'golden'
  (flashback s2a, teras s9/s10) → 'day' (halaman malam s3b/s8d, kantor s4/s5,
  kampung malam s7a/s8b).
- MOOD (night mood 0..1): kos malam 0,7; halaman malam 0,7; kampung malam 0,6;
  kantor 0; flashback/teras 0,1; s10 0,1.
- INTERIOR: hanya kos (centre x 0) — kantor + koridor pakai grade TOD + lampu
  visual saja (INTERIOR hanya mendukung satu centre, pola jam s8).

## Keterbatasan visual yang diketahui (untuk Edrian)

1. **Pelukan s9b** — rig tidak punya pose pelukan; digambarkan berhadapan dekat
   lalu duduk berdampingan di anak tangga (batasan rig 2D kit, sama seperti
   kursi s8 / jam s8b).
2. **Raka "berlari menuruni tangga" (s9a)** — rig tidak bisa jalan menuruni anak
   tangga (y selalu 0 saat berjalan); Raka sudah di bawah tangga, berjalan cepat
   ke arah Ayah. Turunnya tangga tersirat lewat posisi + VO.
3. **Raka "terduduk di lantai" (s7b)** — rig tidak punya pose duduk lantai;
   dipakai `sit` di atas tikar (pinggul 0,5 m di atas tikar, terbaca duduk).
4. **Masker kain penjaga** — tidak dirender (lihat Batasan naskah); wajah
   disembunyikan lewat kamera, bukan lewat prop.
5. **Kerudung Nadia** — diwakili rambut bob warna pastel (rig tidak punya part
   kerudung); sarung Pak Udin diwakili celana gelap.
6. **Hujan** — tidak ada partikel hujan di kit; hujan disampaikan lewat grade
   malam biru + SFX saat finalisasi audio (pola kursi/jam).
7. **Telepon split-screen (s7)** — naskah minta layar terbelah; kit satu lokasi
   per beat, jadi dipisah jadi s7a (Pak Udin di teras kampung) dan s7b (Raka di
   lantai kos), dialog mengalir melewati cut (pola pemenang).
8. **Siulan "Gundul-Gundul Pacul"** — hanya SFX di finalisasi audio; penjaga di
   s3b berjalan sambil bersiul (visual: punggung menjauh).
9. **HP di tangan** — plane kecil di tangan aktor (pola pemenang: prop melekat
   pada aktor); teks layar HP yang penting ("Ayah – DIBLOKIR", pesan terakhir)
   dibuat shot prop CU tersendiri (s2b, s10) agar terbaca.
10. **Barang di dinding HARUS di depan muka dinding (z > 5.31)** — dinding mesh
    di z 5.19–5.31; barang di z ≤ 5.31 TERSEMBUNYI di balik dinding (pintu,
    gagang, nasi, jendela, tirai, jam sempat hilang total di ronde 1; terbukti
    lewat pintu merah debug). Patokan: pintu z 5.36, gagang 5.42, nasi 5.45,
    jendela 5.34, tirai 5.38, jam 5.34. (Solid dinding di z 4.95–5.05 adalah
    barrier logika, BUKAN posisi mesh — jangan pakai z solid untuk prop.)

## File

- `src/videos/10_pesan/`: SPEC.md, timeline.ts, takes.ts, look.ts, solids.ts,
  stage.ts, set.tsx, tsconfig.json.
- `public/audio/10_pesan_voice.mp3` (60,00 dtk), `10_pesan_voice_44100.wav`,
  `10_pesan_timing.txt`, klip di `public/audio/clips/10_*.mp3`.
- Script: `kit-raka/make-pesan-clips.py`, `kit-raka/make-pesan-mix.py`,
  `kit-raka/make-pesan-timeline.py`.
- Stills: `kit-raka/out/pesan/stills/`, contact sheets `kit-raka/out/pesan/`.
- Preview: `kit-raka/out/pesan/previews/`.
