# "Surat di Rak Tujuh" — Paper Spec (kit §3 format)

## BRIEF
Siapa: Raka kecil ~9 th (kaos kuning) + Raka remaja + Raka dewasa ~30 th
(kini pustakawan) + Ayah/Darso (kurus, kumis tipis, selalu lelah) + Bu Sari
(pustakawan paruh baya, kerudung cokelat, kacamata) + Dimas ~8 th (pendiam,
tas kebesaran). Apa: Raka kecil tukar surat dengan "Teman dari Rak Tujuh"
lewat buku di perpustakaan rak 7; twist: penulisnya Ayah (Darso, petugas
malam perpustakaan, bukan kerja pabrik); 20 tahun kemudian Raka jadi
pustakawan dan membalas surat Dimas. Kenapa: cerita standalone 60 detik,
emosional, hook surat misterius di 3 detik pertama, twist identitas di
akhir, CTA komentar. Gaya: 2D flat cartoon ala Shorts "Agus & Dimas"
(kepala bola putih, garis tinta gelap, warna datar) — BUKAN live-action,
BUKAN 3D realistis.

## SUBJECT
- kidraka (reuse, ~9 th): kaos kuning 3 kancing, celana hitam, skala 0.64.
  Ekspresi: penasaran (s1) -> malu-malu (s3) -> mata membulat, senyum lebar (s4).
- teenraka (reuse, montase s5c + s6-s8): skala 0.82.
- raka dewasa (reuse, s9): desain referensi persis, kini pustakawan.
- darso (BARU): Ayah, kurus, kumis tipis, selalu tampak lelah; seragam
  tersembunyi baju petugas kebersihan biru tua + kartu nama
  "DARSO – PETUGAS MALAM". Lean 0.03 (bungkuk lelah).
- busari (BARU): pustakawan paruh baya, kerudung cokelat (rambut bob cokelat),
  kacamata di ujung hidung, dress cokelat.
- murid (reuse sebagai Dimas, s9a): anak SD berseragam biru, pendiam.
- GAZE: Raka TIDAK PERNAH menatap kamera (naskah tidak meminta pengecualian).

## STOCK
Set dari primitif kit: perpustakaan (offset x -14, pola kerupuk s8: rak buku
warna-warni di dinding + lampu gantung hijau + meja stempel + kursi baca)
+ rumah kontrakan (offset x +14, pola kelas kerupuk: dinding biru-kelabu +
pintu + meja kecil + 2 kursi + kasur tipis + lemari) + buku dongeng (BARU)
+ surat-surat (BARU: plane tekstur kanvas — tulisan anak cursive biru vs
tulisan rapi miring serif hitam) + stempel (BARU) + jam dinding (BARU:
jarum berputar cepat) + sapu + senter (BARU: badan + sorot cone) +
seragam biru terlipat + kartu nama (BARU: tekstur kanvas) + daftar belanja
(BARU: tekstur kanvas, tulisan sama persis dengan surat — petunjuk twist).
Tidak ada aset luar.

## PALETTE
Perpustakaan oranye hangat (TOD golden s1, indoor sesudahnya); rumah
biru-kelabu sepi (MOOD 0.7 malam, 0.35 siang); pagi cerah masa dewasa
(TOD day s9-s10, MOOD 0). Lampu gantung hijau = penanda surat baru.
Kulit #f0d2b6, rambut #17120f, seragam Darso #1e3a5f, kerudung Bu Sari #6a4a2a.

## LIGHT
Sore oranye (s1 golden), indoor hangat perpustakaan, malam biru rumah
(MOOD 0.7), tengah malam gelap flashback (MOOD 0.85, hanya senter),
pagi cerah (s9-s10 day). Bayangan lembut, satu arah.

## LENS
Kamera sinematik: MS/CU dominan, WS untuk s9a (ruang kepala buat judul).
Push-in pelan (1.02-1.06), hard cut antar beat. FOV 40-42 (CU kartu s7b el 35).

## FORMAT
Vertikal 9:16, 1080x1920 (Preview 540x960). 30 fps. 60 detik, 10 adegan /
20 beat: s1 3 dtk, s2a 4.2 / s2b 1.8, s3a 3 / s3b 3, s4a 3 / s4b 3,
s5a/b/c 2.67 tiap potongan, s6a 3 / s6b 3, s7a 3 / s7b 3,
s8a 3 / s8b 3.5 / s8c 1.5, s9a 3.5 / s9b 3.5, s10 4. Teks layar: caption
kit (Archivo Black, putih + stroke hitam, lowercase otomatis) + judul HUD
plane (s1, s3b, s4b, s9a, s10). Narasi first-person "saya" — audio SUDAH
direkam dari suara asli (mix 60.00 dtk, public/audio/06_surat_voice.mp3);
timeline pakai durasi audio ASLI (bukan estimasi 0.34 dtk/kata).

## GROUND
Perpustakaan (x -14): dinding z=5, rak z 5.05-5.65, Raka di z 6.6-6.9
(0.85+ m di depan rak), meja stempel [-15.8, 7.6] (di [-13, 7.6] mejanya
tepat di depan kamera MS rak 7 — slab oranye menutupi frame), Bu Sari
[-15.8, 7.0], kursi baca [-15.6, 8.4] (alasan sama), lampu rak 7
[-12, 2.05, 6.6] (digantung RENDAH — di 2.45 ia di luar frame MS).
Rumah (x +14): dinding z=5, pintu [15.5, 5.9], meja [13.3, 7.6],
Raka duduk [13.3, 8.2], kursi kosong [13.3, 7.0] (kursi rumah HANYA
di-render di s2a/s2b — di s8a kursi menutupi Raka + surat), kasur
[16.95, 7.6], lemari [16.95, 5.9], Raka di lemari [16.2, 6.6].

## LAYOUT
Rak 7 (paling kanan, label "7" besar) sebagai jangkar visual perpustakaan;
lampu hijau rak 7 sebagai penanda surat baru. Meja kecil + kursi kosong
sebagai jangkar rumah sepi. Kasur + lemari sebagai jangkar s7/s8c.

## MOTION
- S1: CU Raka membuka buku; surat jatuh (lf 45).
- S2: shot/reverse-shot (pola payung s2): Ayah di pintu pamit (talk),
  lalu MCU Raka menatap kursi kosong.
- S3: Raka menulis (think) + Bu Sari menstempel di latar; CU surat anak + "TAK!".
- S4: Raka berjalan ke rak 7, ambil buku; MS reaksi + surat balasan, lampu berkedip.
- S5: 3 potongan montase 2.67 dtk (pola sama, surat berganti).
- S6: Raka membuka buku kosong; menulis besar "Kamu ke mana?", jam berputar, lampu padam.
- S7: Ayah terbaring (duduk bersandar di kasur); Raka membereskan lemari; CU kartu nama.
- S8: CU daftar belanja + surat (tulisan sama); flashback Ayah duduk di lantai
  rak 7 dengan sapu + senter, berbisik; Raka memeluk Ayah.
- S9: WS Raka dewasa + Dimas menyelipkan kertas; Raka membuka + menulis balasan.
- S10: CU surat balasan Raka + "TAK!" terakhir; CTA.

## LIFE
Sesuatu bergerak di ~90% frame: napas/idle, kedipan, Raka menulis/berjalan,
lampu berkedip, jam berputar, Ayah berbisik, senter menyala.

## TYPES
Satu jenis teks: caption kit (lowercase otomatis). Judul s1/s3b/s4b/s9a/s10
sebagai HUD plane kanvas. Surat/kartu/daftar belanja sebagai plane kanvas
(titleTexture/letterTexture/cardTexture).

## SOUND
VO + dialog SUDAH DIREKAM (mix 60.00 dtk, terverifikasi silencedetect):
VO Raka dewasa Miles speed 120; Ayah Heartfelt Boot
(avocado_v2:vd2_r82_rep5k_0294_v068_28k_g5k — ID lengkap, versi pendek
vd2_r82_rep5k_0294 DISUBSTITUSI CLI jadi Helio, jangan pakai) speed 120
(s2) / 110 (s8 bisik). Bu Sari dan Dimas TIDAK ada dialog. SFX nanti:
halaman dibalik + kertas jatuh "srek" (s1), "TAK!" stempel (s3b, s10),
kartu plastik jatuh "tik" (s7b). Musik: celesta misterius (s1),
hangat naik (s5), berhenti (s6), piano+string (s8). Target -14 LUFS.

## BANNED
- Tangan/wajah penulis surat terlihat SEBELUM adegan 8 — hanya tulisan.
- Raka menatap kamera — TANPA pengecualian di episode ini.
- Ayah terlihat menulis/membalas SEBELUM s8b (flashback).
- Orang menembus rak/dinding/meja/kasur/lemari.
- Foto realistis, wajah AI, teks AI berantakan.
- Dubbing audio lama (tidak ada audio lama untuk cerita ini).

## QA
- kidraka/teenraka/raka on-model: atasan kuning (kecuali dewasa vest kuning),
  rambut hitam.
- Darso: kumis tipis + seragam biru tua + kartu nama konsisten; noda sabun +
  kunci di jaket s2a.
- Surat: tulisan anak (cursive biru) vs tulisan rapi miring (serif hitam)
  konsisten; daftar belanja s8a tulisannya SAMA dengan surat balasan.
- Lampu hijau rak 7: nyala (s1-s5), berkedip (s4b, s9b), padam (s6b, s8b).
- Rak 7: label "7" besar terlihat; Raka selalu di rak kanan (x -11.8/-12.2).
- Teks layar benar per adegan; CTA s10 satu kalimat utuh.
- Gates kit lulus (hard: LOGIC, FLOOR, CAMIN, CAMFACE, CROP, OCCL, FGBLOCK).
- Stills: 1-2 per adegan + beat kunci (hook, jaket ayah, surat anak,
  surat balasan + lampu, montase, kartu nama, flashback senter, Dimas, penutup).

## GATES
- Run 2026-12-08 (setelah semua perbaikan visual): **PASS, hard=0, waived=0,
  warnings=0** — `VIDEO=06_surat npx tsx --tsconfig src/videos/06_surat/tsconfig.json src/engine/check/gates.ts`.
- Perjalanan: 1827 → 529 → 0 (perbaikan awal: hapus townSolids dari
  solids.ts — Town tidak di-render tapi kotaknya menutupi staging
  perpustakaan; pindah meja stempel + Bu Sari ke barat; LOGIC radius
  orang–solid ~0.2 m; CU-prop tanpa orang di frame).
- Gates tetap PASS setelah 3 putaran perbaikan visual (kursi, surat,
  kamera grup, jam, lampu).

## STILLS
- 29 stills di `kit-raka/out/surat/` (f0030–f1780, 1–2 per beat) + 3 contact
  sheet (`sheet1_s1-s4.png`, `sheet2_s4-s7.png`, `sheet3_s7-s10.png`).
- Cek visual 3 putaran, semua diperbaiki + stills di-render ulang + gates
  diulang (PASS tiap kali):
  1. Kursi baca menutupi frame MS (slab oranye s3a/s6a/s6b/s9b) → pindah
     ke barat; noda sabun jatuh di wajah Ayah → turun ke dada; buku
     sebesar nampan pink → dikecilkan + dimiringkan; kunci di pinggang
     diperkecil + digelapkan; surat s5a/s5c tersembunyi di belakang kepala
     (matahari jadi bola cokelat) → dipindah; lampu rak 7 di luar frame MS
     → digantung rendah (2.05); judul s9a tak terlihat di WS → diperbesar
     (w 1.5) + diturunkan; kursi rumah menutupi s8a → hanya di-render s2.
  2. Surat s5a/s5c di depan dada menutupi wajah; surat s6b tersembunyi di
     belakang badan + jam di luar frame; surat s8b terpotong tepi; kertas
     s8a kekecilan; surat s9b terpotong → surat dipindah ke samping Raka,
     jam dipindah ke muka rak (di z 5.12 ia tertanam di dalam kotak rak).
  3. Surat di samping Raka keluar frame MS orang-saja → kamera GRUP
     orang+surat (s5a/s5c/s6b/s8b/s9b, prop note5a/note5c/note6/note8b/
     note9b di takes.ts); sorot senter terlalu lebar/abu-abu → cone
     dipersempit (r 0.14, opacity 0.10); surat balasan s8a tertutup kepala
     Raka → digeser ke timur; framing grup yang lebih lebar menunjukkan
     tepi set → lantai + dinding perpustakaan dilebarkan ke 10 m.
- Hasil akhir terverifikasi visual: hook s1 + buku + surat jatuh; Ayah di
  pintu (noda sabun + kunci halus di jaket); TAK! + surat anak; lampu hijau
  berkedip s4b; montase matahari; "Kamu ke mana?" + jam; kartu nama DARSO;
  daftar belanja terbaca + surat balasan; flashback senter + sapu; pelukan;
  WS "20 TAHUN KEMUDIAN" + Dimas; surat balasan Raka + TAK! terakhir.

## PREVIEW
- 3 klip 540×960 h264+AAC, 60 frame (2 dtk), di `kit-raka/out/surat/previews/`:
  `06_surat_preview_s1-hook.mp4` (f 0–59), `06_surat_preview_s4b-reply.mp4`
  (f 465–524, lampu berkedip), `06_surat_preview_s8b-twist.mp4` (f 1330–1389,
  bisikan Ayah). Render: `out/surat/render-previews.sh` (Remotion
  `--frames`, concurrency 2, dengan audio). BUKAN render full — full render
  nanti pakai chunk 300 frame setelah Edrian oke.

## CATATAN vs SKRIP (adaptasi staging — dicatat jujur)
- S1: VO1 (4.45 dtk asli) LEBIH PANJANG dari hook 3 dtk — VO mengalir
  melewati cut ke s2 (pola payung VO1).
- S2 dipecah shot/reverse-shot (s2a Ayah di pintu / s2b MCU Raka) — pola payung s2.
- VO2 (7.38-11.14) mengalir dari s2b ke s3a (pola payung VO2 mengalir ke s4).
- S3 dipecah s3a (menulis + Bu Sari) / s3b (CU surat + TAK!).
- S4 dipecah s4a (jalan + ambil buku) / s4b (reaksi + surat balasan + lampu).
- S5 montase: tiap potongan 2.67 dtk (8 dtk / 3); s5b CU surat balasan
  (bukan Raka menulis — variasi kamera).
- S6 dipecah s6a (buku kosong) / s6b (tulis besar + jam + lampu padam).
- S7 dipecah s7a (Ayah terbaring + Raka di lemari) / s7b (CU kartu nama).
- S8 dipecah 3 beat: s8a (daftar belanja + VO4), s8b (flashback senter +
  bisik Ayah 44.28-47.77, mengalir 0.27 dtk ke s8c), s8c (pelukan, 1.5 dtk).
- S9 dipecah s9a (WS + judul 20 TAHUN KEMUDIAN) / s9b (Raka menulis balasan).
- S7a/S8b: Ayah "terbaring"/"duduk di lantai" divisualkan sebagai duduk
  (sit) — rig kit tidak punya pose berbaring/duduk-lantai (batasan rig,
  seperti s8a payung). S8c pelukan = present berhadapan (bukan pelukan
  kontak penuh — batasan rig 2D kit).
- S9a: tas kebesaran Dimas TIDAK divisualkan (tidak ada prop tas di kit).
- Surat di samping Raka diframing dengan kamera GRUP orang+surat (s5a/s5c/
  s6b/s8b/s9b) — kamera MS orang saja tidak mencakup surat di sampingnya,
  dan surat di depan dada menutupi wajah / di belakang badan tersembunyi.
- S6b: jam dinding digantung di MUKA rak (z 5.7) — di z 5.12 ia tertanam di
  dalam kotak rak dan tak terlihat; lampu rak 7 digantung rendah (y 2.05)
  supaya masuk frame MS; lantai + dinding perpustakaan dilebarkan ke 10 m
  karena framing grup yang lebih lebar menunjukkan tepi set.
- SFX + musik BELUM ada di mix (voice-only, seperti payung/kerupuk) —
  ditambahkan saat finalisasi audio.
