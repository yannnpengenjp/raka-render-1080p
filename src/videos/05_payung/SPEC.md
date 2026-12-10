# "Payung Kuning" — Paper Spec (kit §3 format)

## BRIEF
Siapa: Raka kecil ~12 th (kaos kuning, sepeda tua, payung kuning) + Raka
dewasa ~30 th + Pak Darmo (kakek tunanetra penjual sapu lidi, kacamata
hitam, peci, tongkat) + Ibu Raka (daster) + Bima ~20 th (cucu Pak Darmo,
kaos abu-abu). Apa: tiap hujan Raka diam-diam memayungi Pak Darmo di halte
bocor; tiap pagi payungnya kembali kering di pagar — ternyata Pak Darmo
yang tunanetra berjalan 2.317 langkah setiap pagi untuk mengembalikannya.
15 tahun kemudian Raka memasang rak payung kuning di halte. Kenapa: cerita
standalone 60 detik, emosional, hook hujan di 3 detik pertama, twist
simpul-langkah di akhir, CTA komentar. Gaya: 2D flat cartoon ala Shorts
"Agus & Dimas" (kepala bola putih, garis tinta gelap, warna datar) — BUKAN
live-action, BUKAN 3D realistis.

## SUBJECT
- kidraka12 (Raka ~12, BARU): rambut hitam poni, kaos kuning 3 kancing
  (#f6c90e), celana hitam, skala 0.74 (antara kidraka 0.64 dan teenraka
  0.82), tas sekolah lusuh, sepeda tua + bel bulat perak. Ekspresi: basah
  menggigil tapi puas (s2) -> nyengir (s3) -> bingung (s4) -> cemas (s6) ->
  terpaku, air mata (s8d).
- teenraka (reuse, montase s5b: sedikit lebih tinggi, sepeda dicat ulang).
- raka-sma (BARU, montase s5c): seragam SMA putih + celana abu, skala 0.82.
- raka dewasa (reuse, s9): desain referensi persis, tenang.
- pakdarmo (BARU): kakek tunanetra, rambut abu-abu, peci hitam (cap),
  KACAMATA HITAM (darkGlasses, BARU di engine), vest cokelat, punggung agak
  bungkuk (lean 0.03), tongkat kayu, memeluk ikatan sapu lidi. Tersenyum
  tiap mendengar bel sepeda. SELALU duduk di halte / berjalan dengan tongkat
  — TIDAK PERNAH terlihat berjalan sebelum adegan 8 (naskah).
- ibraka (BARU): daster sage-abu (#6a7a72), sanggul, wajah lelah tapi sayang.
- bima (BARU): ~20 th, rambut slick, kaos abu-abu (#6e7280), wajah mirip
  kakeknya. Mata sembab (s7).
- murid (reuse, s9b): anak SD berseragam biru.
- GAZE: Raka TIDAK PERNAH menatap kamera (naskah Payung Kuning tidak
  meminta pengecualian — tidak seperti hook kerupuk). Semua gaze 3/4 ke
  lawan bicara / objek.

## STOCK
Set dari primitif kit: jalan town kit (fasad, trotoar, jalan) + halte bus
(BARU: 2 tiang depan + atap seng kantilever + bangku — tiang belakang
DIHAPUS, lihat GATES) + sepeda tua (BARU: 2 roda
torus + rangka + sadel + setang + bel perak) + payung kuning (BARU: terbuka
/ terlipat / pudar) + sapu lidi (BARU: ikatan silinder tipis) + tongkat
kayu (BARU) + rumah Raka (BARU: fasad + pintu + jendela + pagar + gapura)
+ rumah kayu Pak Darmo (BARU, offset x -14: dinding kayu + pintu + tali
simpul) + rak payung (BARU, s9: rangka + 5 payung terlipat + papan
"PAKAI SAJA. KEMBALIKAN KALAU SEMPAT.") + hujan (pola kerupuk s7).
Tidak ada aset luar.

## PALETTE
Dunia hujan kelabu-biru (MOOD 0.5-0.6): payung kuning + kaos Raka jadi
SATU-SATUNYA warna cerah (penanda visual kebaikan). Pagi s4 cerah (MOOD 0).
Malam s3 gelap (MOOD 0.85). Fajar s8b golden. Payung memudar tiap montase
(s5a #f6c90e -> s5b #e8c832 -> s5c #d8b93a; s10 tua pudar #cbb54a).
Kulit #f0d2b6, rambut #17120f, peci #1c1c1e, kacamata hitam #141018.

## LIGHT
Hujan kelabu-biru datar (day + MOOD), malam biru (MOOD 0.85), pagi cerah
(MOOD 0), fajar hangat golden (s8b). Bayangan lembut, satu arah.

## LENS
Kamera sinematik: MS/CU dominan, FS untuk halte + fajar, WS untuk s9a
(ruang kepala buat judul — pelajaran kerupuk s9). Push-in pelan
(1.02-1.1), arc pendek. Hard cut antar beat (ganti waktu/lokasi). JANGAN
jump cut di tengah adegan yang sama. FOV 40-42.

## FORMAT
Vertikal 9:16, 1080x1920 (Preview 540x960). 30 fps. 60 detik, 10 adegan /
20 beat: s1 3 dtk, s2a 1.2 / s2b 2.6 / s2c 2.2, s3 5, s4 6, s5a/b/c 2 tiap
potongan, s6a 2.5 / s6b 3.5, s7a 4 / s7b 2, s8a 6.5 / s8b 4 / s8c 2.5 /
s8d 2, s9a 2.5 / s9b 2.5, s10 2. Teks layar: caption kit (Archivo Black,
putih + stroke hitam, ~70% tinggi frame, lowercase otomatis) + judul HUD
plane (s1, s4, s9a). Narasi first-person "saya" — audio SUDAH direkam dari
suara asli (mix 60.00 dtk, public/audio/05_payung_voice.mp3); timeline
pakai durasi audio ASLI (bukan estimasi 0.34 dtk/kata — pelajaran kerupuk:
aktual ~30% lebih panjang).

## GROUND
Jalan: trotoar z 4.25-8.3, parkir z 8.3-10.6, lajur z 11.7/14.4.
Halte di [-4.5, 0, 7.3] (bangku z 7.55, atap y 2.1-2.35, HANYA tiang
depan z 6.9 — tiang belakang dihapus, lihat GATES). Pak Darmo duduk
[-4.5, 0, 7.5] menghadap +z (jalan/kamera). Rumah Raka: fasad x 5.5-8.5
z 4.2; pagar z 5.2 (x 5.5-8.5, gapura di x 7); payung tergantung di pagar
[6.4, 0.95, 5.2]; Ibu di gapura [7, 0, 5.6]; Raka [7, 0, 6.6].
Rumah Pak Darmo (offset x -14): dinding z=5, x -17.5..-10.5; pintu
(-14, 5.1); tali simpul di dinding y 1.15, x -15.3..-12.7, z 5.08;
Bima di pintu [-14, 0, 5.6]; Raka [-14, 0, 6.6].
Raka naik sepeda: s1 jalur [0.5, 9.5] -> [0.5, 7.2] (ke arah kamera, -z);
s2a jalur [0.5, 7.2] -> [-3.4, 7.2] (lanjutan s1, mengerem 45 frame);
s5a/s5b/s5c/s6a jalur [-1.5, 7.0] -> [-3.4, 7.2] (ke halte, -x).
s2c menaruh payung di [-3.8, 7.3], s6b berdiri di [-3.5, 7.3] (z 7.3
supaya bersih dari tiang depan — cek LOGIC tiang pakai margin 0.12).
Rak payung s9 di halte [-3.2, 0, 7.5].

## LAYOUT
Halte di kiri sebagai jangkar visual jalan (lawan arah lampu merah kerupuk
di -1.6). Raka + halte di tengah trotoar; payung kuning selalu di tengah
frame saat muncul. Rumah Raka di kanan (x 7) sebagai jangkar kedua. Tali
simpul di dinding sebagai jangkar s7b/s8a. Rak payung sebagai jangkar s9/s10.

## MOTION
- S1: Raka mengayuh ke arah kamera (push act = tangan ke setang + kaki
  mengayuh), hujan deras, CU -> MS pull-back.
- S2 (shot/reverse-shot, 3 beat — pola kerupuk s2/s6): s2a Raka mengerem
  (FS); s2b MCU Pak Darmo menoleh + bicara; s2c Raka menyandarkan payung
  di atas kepala Darmo lalu mengayuh pergi.
- S3: Ibu di gapura bertanya; Raka nyengir, Ibu mengusap kepala (tangan
  dekat kepala — act present/think, tanpa prop handuk).
- S4: Raka keluar gapura, berhenti, bingung; kamera turun ke payung
  terlipat di pagar (CU prop:fence).
- S5: 3 potongan 2 dtk (hujan/tinggi/seragam), pola sama, payung memudar.
- S6: Raka mengerem (FS); pan ke bangku kosong + sapu basah; Raka berdiri
  lama di hujan memegang payung.
- S7: Raka mengetuk pintu; Bima membuka (mata sembab); kamera ke tali
  simpul di dinding.
- S8 (4 beat): s8a CU tangan Bima menyentuh simpul (Bima bicara); s8b
  FLASH fajar: Darmo berjalan pelan dengan tongkat (side profile, pace
  0.6); s8c Darmo menggantung payung di pagar (CU); s8d CU Raka terpaku,
  air mata, menggenggam payung.
- S9: Raka dewasa memasang rak (WS + judul); anak SD berlari, mengambil
  payung, tersenyum; Raka mengangguk.
- S10: CU payung kuning tua di rak paling atas, pudar tapi rapi; CTA.

## LIFE
Sesuatu bergerak di ~90% frame: napas/idle, kedipan, hujan, sepeda
mengayuh, Darmo menoleh ke bel, daun? (tidak), tali simpul disentuh,
anak SD berlari. Tidak ada yang beku lebih dari 1 detik.

## TYPES
Satu jenis teks: caption kit (lowercase otomatis). Judul s1/s4/s9a sebagai
HUD plane kanvas (bukan caption). Papan rak s9 sebagai plane kanvas
(titleTexture, auto-split 2 baris).

## SOUND
VO + dialog SUDAH DIREKAM (mix 60.00 dtk, terverifikasi silencedetect):
VO Raka dewasa Miles speed 120 (VO6 speed 130); Pak Darmo Heartfelt Boot
120; Ibu Aria 120; Bima Floating Lilypad 120. SFX nanti: kring-kring bel
(s2a ~3.5, s6a ~26.5), "kring" lembut (s4 ~14.8, s10 ~58.5), hujan deras,
petir jauh (s1), ketukan tongkat "tok... tok..." (s8b), rantai sepeda.
Musik: piano pelan, naik di s5, berhenti di s6, piano+string di s8,
hangat di s9. Target -14 LUFS.

## BANNED
- Raka menatap kamera — TANPA pengecualian di episode ini (naskah tidak
  meminta; beda dengan hook kerupuk).
- Pak Darmo berjalan SEBELUM adegan 8 (naskah) — s8b adalah kemunculan
  pertama dia berjalan.
- Orang menembus halte/tiang/pagar/dinding/meja; sepeda menembus orang.
- Foto realistis, wajah AI, teks AI berantakan.
- Dubbing audio lama (tidak ada audio lama untuk cerita ini).

## QA
- kidraka12/raka-sma/raka on-model: atasan kuning (kecuali SMA putih),
  rambut hitam.
- Pak Darmo: peci hitam + kacamata HITAM + tongkat + sapu lidi konsisten;
  TIDAK PERNAH berdiri/berjalan sebelum s8b.
- Payung kuning: satu-satunya kuning cerah selain kaos Raka; memudar tiap
  montase; posisi konsisten (di atas kepala Darmo s2c/s5a, di pagar s4,
  di tangan Raka s6b/s8d, di rak s9/s10).
- Bel perak di setang sepeda terlihat di s1 (CU).
- Teks layar benar per adegan; CTA s10 satu kalimat utuh.
- Gates kit lulus (hard: LOGIC, FLOOR, CAMIN, CAMFACE, CROP, OCCL, FGBLOCK).
- Stills: 1-2 per adegan + beat kunci (hook hujan, halte, pagar, tali
  simpul, fajar, rak, payung tua).

## GATES (7 Des 2026 — PASS, hard=0, waived=0, warnings=28)
Perjalanan: 1012 -> 231 (fov 0->40, atap+dinding keluar LOGIC_SOLIDS)
-> 58 (tiang belakang dihapus, az halte +20/+25, track 4) -> 0 (s2c
dua kunci). Sisa warnings (tidak memblokir): EDGE s3 Ibu di tepi frame
x25, OFFC s5a/b/c 1 frame di titik balik (head centre -0.30..-0.33).
- TIANG BELAKANG HALTE DIHAPUS (solids.ts + set.tsx): sinar kamera ke
  wajah orang di halte (z 7.0-7.5) selalu melewati tiang belakang
  (z 7.7) dan menggores pipi (OCCL) saat orang berjalan melewatinya.
  Atap kini kantilever: 2 tiang depan + penopang diagonal (y 2.1-2.35,
  di atas semua sinar wajah). Tiang depan (z 6.9) aman: selalu DI
  BELAKANG wajah dari kamera (+z), sinar tidak pernah sampai ke sana.
- KAMERA HALTE az +20/+25 (timur, menghadap barat): halte + bangku
  kosong jadi latar (penting buat s6a); sinar ke wajah tidak lagi
  melewati tiang. s2a/s5a/s5b/s5c/s6a + s2c.
- TRACK KETAT SEPEDA (track: 4, smooth: 2) di kunci sepeda bergerak
  (s2a, s5a/b/c, s6a, s9b kunci 1): default track 10 (±0.33 dtk)
  membuat anchor tertinggal ~0.3 m saat subjek melaju 2.3 m/dtk dari
  diam — pipi keluar frame (CROP) di awal take + titik balik.
- KONTINUITAS POTONG: s2a mulai di [0.5, 7.2] (= ujung s1, mengerem
  45 frame); s6a mulai di [-1.2, 7.0] (= ujung s5c). Lompat posisi di
  cut membuat kamera lag + FGBLOCK (Darmo di samping kamera, depth
  0.26 m, siluet 100%).
- DUA KUNCI (reframing pan, cek dilewati selama move): s2c (grup saat
  menaruh payung -> Raka saja saat mengayuh pergi; grup melebar sampai
  kamera mundur ke lajur far car = CAMIN+OCCL); s7a (Raka saja -> grup
  saat Bima muncul lf 18); s9b (murid saja saat berlari -> grup di rak).
- S9B MURID DI TROTOAR: lari dari [1.5, 8.0] ke [-3.0, 7.6] (bukan
  [−1.0, 9.0] di lajur parkir — far car z 16-17.9 menutupi dari kamera
  seberang). Kamera grup jauh (z 20) adalah akar masalahnya.
- LOGIC TIANG DEPAN: orang di z 7.0 tepat di tepi tiang (margin 0.12)
  — s2c/s6b digeser ke z 7.3.
- FOV: draf awal semua kunci fov 0 (bukan 40) — framing kacau total.
  Selalu cek fov kunci baru = 40 (42 untuk FS s2a).

## STILLS (7 Des 2026 — 27 stills, out/payung/; perbaikan dari cek visual)
- SANDARAN BANGKU DIHAPUS (set.tsx Halte): sandaran 1.0 m menutupi
  Darmo yang duduk (s2b MCU: mulut tersembunyi) + Raka di belakangnya
  (s6b: hanya kepala mengintip; s9a: bangku mendominasi frame). Bangku
  halte tanpa sandaran tetap terbaca.
- S1 CU az 30 -> 80: kamera di belakang kepala Raka (ia menghadap utara,
  kamera di tenggara) — CU hanya gumpalan rambut hitam. Az 80 (timur)
  = profil kanan, wajah + ekspresi cemas terlihat.
- PROP TALI DIPERSEMPIT: CU tali 2.8 m terlalu lebar (kamera 7 m, tali
  kecil di frame). Prop jadi 1.0 m di x -14 (simpul yang disentuh
  Bima) — TAPI kamera dekat membuat Bima menutupi tali (FGBLOCK):
  prop dipindah ke x -14 (Bima di x -13.6 jadi di luar frame, hanya
  tangannya masuk). EDGE Bima di tepi frame s7b/s8a = warning, diterima
  (tangannya yang jadi subjek CU, bukan wajahnya).
- PAYUNG TERLIPAT DITEBALKAN (r 0.04/0.065 + 2 tali pengikat): versi
  tipis terbaca sebagai tongkat (s4b, s9b, s10).
- PAPAN RAK w 1.3 -> 0.9 + s9a sy 0.08: papan terpotong tepi atas frame
  WS s9a.
- S8C JADI GRUP [pakdarmo, prop:fence]: payung di pagar (x 6.4) di luar
  frame MS Darmo saja — grup memastikan payung yang digantung terlihat.

## CATATAN vs SKRIP (adaptasi staging — dicatat jujur)
- S1: VO1 (4.56 dtk asli, 3.80 dtk di speed 120) LEBIH PANJANG dari hook
  3 dtk — VO mengalir melewati cut ke s2 (pola kerupuk VO1). Judul
  "PUNYA PAYUNG. TAPI SELALU BASAH." tampil di s1.
- S2 dipecah shot/reverse-shot (s2a/s2b/s2c) — pola kerupuk s2/s6: dialog
  di dekat halte + kamera MS tidak boleh satu take multi-key (risiko
  CAMIN/FGBLOCK seperti mobil biru kerupuk).
- S3: handuk Ibu TIDAK divisualkan sebagai prop (tangan Ibu mendekat ke
  kepala Raka via act — cukup terbaca di MS).
- S4: payung di pagar — pagar adalah bagian dari set jalan (x 7), bukan
  set offset: kamera dari jalan melihat pagar + Raka tanpa OCCL.
- S5: sepeda dicat ulang (s5b) = warna rangka sepeda biru (bukan kuning);
  seragam SMA (s5c) = karakter 'raka-sma' baju putih.
- S6: "kamera pan ke ujung halte" = hard cut s6a -> s6b (bukan pan
  kontinu — pola kerupuk: hard cut antar beat).
- S8: dialog Bima 16.08 dtk asli (13.4 dtk di speed 120) TIDAK MUAT di
  9 dtk naskah — adegan 8 diperpanjang jadi 38-53 (15 dtk) dengan 4 beat
  (s8a bicara, s8b flash jalan, s8c flash gantung, s8d Raka menangis);
  s9 digeser ke 53-58, VO6 mulai di ekor s8d (52.6) dan mengalir ke s9.
- S8b flash: Darmo berjalan di trotoar jalan (set sama, TOD golden =
  fajar), BUKAN di gang rumah Raka; gantung payung di pagar (set jalan
  x 7) sebagai beat s8c terpisah (hard cut menutupi teleport).
- S9: rak payung dipasang DI halte yang sama (bangku tetap ada, rak di
  sampingnya x -3.2); papan tanda via titleTexture.
- S10: tanpa fade ke hitam (CTA caption harus tetap terbaca); video
  berakhir di CU payung tua.
- SFX "kring" + musik BELUM ada di mix (voice-only, seperti kerupuk) —
  ditambahkan saat finalisasi audio.
