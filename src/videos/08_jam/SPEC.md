# "Jam Tangan yang Mati" — Paper Spec (kit §3 format)

## BRIEF
Siapa: Raka kecil ~7 th + Raka remaja ~17 th (jam perak retak di pergelangan
kiri, jarum berhenti 07.15) + Raka dewasa ~23 th (wisuda, toga hitam di atas
kaos kuning, jam yang sama) + Bu Ningsih (juru masak panti ~40 th, kerudung
krem, celemek bernoda kecap, SELALU berlengan panjang) + Nyonya Widya
(donatur ~50 th, mantel merah, mobil sedan merah, kacamata hitam) + Pak Harun
(kepala panti, kumis putih, rompi rajut cokelat) + Tio + 2 teman (geng SMA).
Apa: jam Raka mati di 07.15 dan tak pernah diperbaiki; Raka mengira donatur
bermantel merah itu ibunya; twist ganda — 07.15 adalah detik ia ditinggal di
gerbang panti, dan ibunya adalah Bu Ningsih, tukang masak panti yang memakai
jam kembaran dan menemaninya 18 tahun. Akhirnya kedua jam diputar dan berdetak
lagi bersamaan. Kenapa: cerita standalone 60 detik, emosional, hook jam mati
07.15 di 3 detik pertama, misdirect "ibu kaya", twist identitas di akhir, CTA
komentar. Gaya: 2D flat cartoon ala Shorts "Agus & Dimas" (kepala bola putih,
garis tinta gelap, warna datar) — BUKAN live-action, BUKAN 3D realistis.

## SUBJECT
- kidraka (reuse, ~7 th): kaos kuning 3 kancing, skala 0.64. Jam perak di
  pergelangan kiri (fx.watch, s5a/s5b). Bersenandung "Nina Bobo" (visual saja,
  tanpa dialog). Ekspresi: menunggu (s5a) -> tidur (s5b, 'closed').
- teenraka (reuse, ~17 th): kaos kuning, skala 0.82. Jam perak di pergelangan
  kiri (fx.watch, s1/s2/s4/s5c/s6). Ekspresi: malu/menahan (s1/s2) -> kaget
  (s4) -> sedih (s6) -> runtuh lalu tangis pecah (s8b/s9a).
- raka (reuse, ~23 th): desain referensi persis + TOGA HITAM (fx.toga, plane
  kanvas di depan torso, pola celemek kursi s9). Jam yang sama (fx.watch).
- buningsih (BARU): juru masak panti ~40 th, kerudung krem (rambut bob
  #e8dcc0), dress cokelat hangat #8a6b46 + celemek (apron), skala 0.95.
  SELALU berlengan panjang (lengan panjang = lengan rig standar; jam kembaran
  TERSEMBUNYI sampai s8a — fx.watchTwin HANYA di s8a2/s9b/s10). Ekspresi:
  sayu/senyum tipis (s3) -> gemetar + berbisik (s8) -> lega (s9).
- widya (BARU): donatur ~50 th, mantel merah #b2391f (dress), kacamata HITAM
  (darkGlasses), rambut bob gelap, skala 0.95. Jam di pergelangan: tampak
  PERAK dari jauh (s4, fx.watchWidya perak) — ternyata EMAS bermerek (s7b,
  fx.watchWidyaGold). Ekspresi: tenang/ramah (s4/s7b).
- pakharun (BARU): kepala panti, kumis putih (mustache), rompi rajut cokelat
  #7a5a3a (vest), rambut putih, skala 0.95. Ekspresi: tenang/sedih (s6).
- tio (BARU): geng SMA, seragam putih + celana abu (pola 'raka-sma'), aksen
  merah, skala 0.82. Ekspresi: smug (s2a, mengejek).
- teman1/teman2 (BARU): geng SMA, seragam putih, skala 0.82, rambut/aksen
  beda (teman1 cokelat, teman2 hitam). Tertawa di latar s2a.
- murid (reuse, s3): anak-anak panti antre makan, skala 0.64.
- youngwoman (reuse, s7b): putri Nyonya Widya, wisudawati lain.
- GAZE: Raka TIDAK PERNAH menatap kamera (naskah tidak meminta pengecualian).

## STOCK
Set dari primitif kit: SEKOLAH (offset x -14: lorong putih menyilaukan + kelas
SMA, 2 meja + kursi, jendela terang) + PANTI (offset x 0: ruang makan cokelat
hangat, meja panjang + bangku, jendela ke gerbang, ranjang susun s5b, meja
belajar + lampu s5c) + GERBANG (offset x +14: pagar + 2 pilar, jalan, sedan
merah) + KANTOR (offset x +28: meja + map lusuh + catatan + foto keranjang
bayi) + WISUDA (offset x -28: aula, deret kursi tamu, tangga, cahaya keemasan)
+ jam perak (BARU: muka bundar perak + kaca retak + jarum 07.15, di pergelangan
kiri; jarum BERGERAK di s9b/s10) + sedan merah (BARU: box mobil merah) +
amplop (BARU: plane putih s4a) + catatan keranjang (BARU: tulisan tangan
gemetar s6b) + foto keranjang bayi (BARU: kanvas s6a) + kotak nasi (BARU:
kotak putih + telur ekstra s8a/s9a) + toga hitam (BARU: plane kanvas s7/s9) +
topi toga (BARU: kotak hitam kecil di kepala Bu Ningsih s9a) + lonceng panti
(BARU: lonceng kecil di dinding panti s3/s5a) + jam dinding 07.15 (BARU:
muka bundar di dinding panti s3). Tidak ada aset luar.

## PALETTE
Putih menyilaukan untuk sekolah (dingin, terasing, MOOD 0.2); cokelat hangat
untuk dapur/ruang makan panti; merah mencolok untuk Nyonya Widya (umpan
visual, #b2391f); keemasan untuk wisuda (TOD golden s7/s8/s9); malam gelap
kantor Harun (MOOD 0.6). Perak jam = benang merah Raka dan ibunya (#c8ccd0,
jarum hitam). Kulit #f0d2b6, rambut #17120f.

## LIGHT
Siang putih menyilaukan (s1/s2 indoor MOOD 0.2), pagi panti (s3 day),
sore halaman (s4a golden), montase hangat sendu (s5 day, MOOD 0.1),
malam kantor (s6a/s6b indoor MOOD 0.6), pagi wisuda cerah (s7 day),
lorong luar gedung (s8 golden), halaman keemasan (s9 golden), CU jam
hangat (s10 golden). Bayangan lembut, satu arah.

## LENS
Kamera sinematik: MS/CU dominan, WS untuk s3/s7a. Push-in pelan (1.02-1.04),
hard cut antar beat. FOV 40 (CU catatan s6b el 35, CU jam s8a2 el 30).
Kamera sisi az 80 hanya untuk s5a (gerbang/jalan, sedan lewat); hook s1 az 20
(depan, bukan sisi — az 80 membuat kepala Raka di bawah top meja + OCCL,
pelajaran kursi s1).

## FORMAT
Vertikal 9:16, 1080x1920 (Preview 540x960). 30 fps. 60 detik, 10 adegan /
19 beat: s1 3 dtk, s2a 5.33 / s2b 4.4, s3 3.86, s4a 5.74, s5a 1.47 / s5b 1.4 /
s5c 1.45 (montase cepat), s6a 6.54 / s6b 3.73, s7a 3.18 / s7b 4.17,
s8a 1.93 / s8a2 1.83 (CU jam) / s8b 3.48 / s8c 2.26 (flashback), s9a 2.24 /
s9b 2.46, s10 1.54. Teks layar: caption kit (Archivo Black, putih + stroke
hitam, lowercase otomatis) + judul HUD plane (s1, s4a, s7a, CTA s10). Narasi
first-person "saya" — audio SUDAH direkam dari suara asli (mix 60.00 dtk,
public/audio/08_jam_voice.mp3); timeline pakai durasi audio ASLI (bukan
estimasi 0.34 dtk/kata).

## GROUND
Sekolah (x -14): lantai 10x7 (x -19..-9, z 5..10.5), dinding belakang z=5,
dinding kiri x -19, meja SMA [-16.2, 8.3] + [-13.2, 8.3], lorong s1 di
z 8.5-9.5. Panti (x 0): lantai 7x5.5, dinding z=5, meja panjang [0, 8.2],
ranjang susun [-2.5, 9.0], meja belajar [-2.0, 7.4]. Gerbang (x +14): pagar
z 5.5, 2 pilar [12.5, 5.5] + [15.5, 5.5], jalan z 9.5-10.5, sedan
[16.5, 9.8]. Kantor (x +28): lantai 7x5.5, dinding z=5, meja [28, 8.0].
Wisuda (x -28): lantai 10x7, dinding z=5, deret kursi tamu z 8.2-9.0,
tangga [ -28, 9.6]. Lorong luar gedung s8 = sisi lain aula (x -26, z 9.4).

## LAYOUT
Jam perak di pergelangan kiri Raka sebagai jangkar visual (selalu di frame
saat jam disebut); gerbang panti sebagai jangkar penantian (s3/s5a/s8c);
meja panjang panti sebagai jangkar ruang makan; sedan merah sebagai jangkar
misdirect; deret kursi tamu sebagai jangkar wisuda.

## MOTION
- S1: ECU jam perak (jarum diam 07.15) -> tarik mundur: tangan Raka remaja
  menutupinya cepat-cepat; judul "KENAPA 07.15?".
- S2: Tio merebut pergelangan Raka, memamerkan ke teman-teman; tawa pecah;
  Raka menarik tangan, memeluk jam ke dada.
- S3: anak-anak antre; lonceng "teng"; Bu Ningsih menyendok, menatap gerbang
  lewat jendela, menyelipkan telur ekstra di piring Raka; lengan panjang
  ditarik turun saat Raka melihat.
- S4: sedan merah berhenti di gerbang; Widya turun, serahkan amplop ke Harun,
  lepas kacamata hitam, menatap Raka lama; Raka menyentuh jamnya sendiri.
- S5: montase 3 potongan ~1.4 dtk: Raka kecil menunggu di gerbang (sedan merah
  lewat tanpa berhenti); Raka tertidur di ranjang susun, siluet bercelemek di
  ambang pintu ikut bersenandung; Raka remaja belajar, segelas teh hangat.
- S6: kantor Harun malam; map lusuh dibuka; catatan + foto keranjang bayi;
  CU catatan (tulisan gemetar); Raka menunduk, jam digenggam erat.
- S7: "5 TAHUN KEMUDIAN" — Raka bertoga menatap kursi tamu; Widya di barisan
  depan memeluk putrinya; jam Widya ternyata EMAS; Raka mundur selangkah.
- S8: Raka berbalik; Bu Ningsih di lorong luar memegang kotak nasi; ia
  menggulung lengan sampai siku; CU jam perak kembaran (dua "tik" bersamaan);
  dialog; flashback: Bu Ningsih muda menaruh keranjang di gerbang 07.15.
- S9: Raka memakaikan topi toga ke kepala Bu Ningsih; duduk di tangga, makan
  dari kotak nasi yang sama (telur ekstra di sisi Raka); kedua jam diputar,
  jarum bergerak bersamaan.
- S10: CU dua pergelangan berdampingan, dua jam perak berdetak serempak,
  jarum meninggalkan 07.15; CTA 2 kartu.

## LIFE
Sesuatu bergerak di ~90% frame: napas/idle, kedipan, sedan lewat (s5a),
lonceng berayun (s3), uap teh (s5c), map dibuka (s6a), jarum jam bergerak
(s9b/s10), Raka berjalan/menoleh.

## TYPES
Satu jenis teks: caption kit (lowercase otomatis). Judul s1/s4a/s7a/CTA s10
sebagai HUD plane kanvas (titleTexture). Catatan/foto/amplop sebagai plane
kanvas. Jam dinding + muka jam sebagai kanvas.

## SOUND
VO + dialog SUDAH DIREKAM (mix 60.00 dtk, terverifikasi silencedetect
12/12 jeda bersih): VO Raka dewasa Miles (avocado_v2:miles) speed 140
(vo1/vo2/vo4/vo8) / 130 (vo3/vo5/vo6/vo7); Tio qvd_00173 130; Pak Harun
Heartfelt Boot (avocado_v2:vd2_r82_rep5k_0294_v068_28k_g5k — ID lengkap)
140; Bu Ningsih Aria (MAI_01) 125 (s8a) / 140 (s8b); Nyonya Widya Aria 130.
Raka kecil TIDAK ada dialog. SFX nanti: "tik" tunggal tiap jam diperlihatkan,
"teng" lonceng 07.15, tawa geng (s2), "tik... tok..." berdetak (s10). Musik:
piano satu nada (s1), string tegang (s4), hangat sendu (s5), berhenti total
(s6), piano+string meledak + "Nina Bobo" piano (s8). Target -14 LUFS.

## BANNED
- Pergelangan Bu Ningsih terlihat SEBELUM adegan 8 — jam kembaran hanya di
  s8a2/s9b/s10 (fx.watchTwin). Lengan panjangnya TIDAK PERNAH tergulung
  sebelum s8a.
- Wajah siluet bercelemek di adegan 5: tetap dalam bayangan (punggung ke
  kamera, di ambang pintu) — jangan perlihatkan wajah Bu Ningsih di s5b.
- Raka menatap kamera — TANPA pengecualian di episode ini.
- Jam Widya di s4 HARUS tampak perak (kilau perak dari jauh); baru di s7b
  jelas itu jam emas (fx.watchWidyaGold).
- Orang menembus dinding/meja/pagar/kursi (bangku/kursi tempat duduk BUKAN
  solid, pola kursi/surat).
- Foto realistis, wajah AI, teks AI berantakan.
- Dubbing audio lama (tidak ada audio lama untuk cerita ini).

## QA
- kidraka/teenraka/raka on-model: kaos kuning, rambut hitam; jam perak di
  pergelangan KIRI selalu kelihatan saat disebut (s1/s2/s4/s5/s6/s9/s10).
- Jam: muka perak + kaca retak + jarum diam 07.15 (s.d. s9a); jarum BERGERAK
  di s9b/s10.
- Bu Ningsih: kerudung krem + celemek + lengan panjang (s3/s5b/s8); jam
  kembaran HANYA s8a2/s9b/s10.
- Widya: mantel merah + kacamata hitam + sedan merah; jam perak (s4) vs jam
  emas (s7b) konsisten.
- Pak Harun: kumis putih + rompi rajut cokelat; map + catatan + foto keranjang.
- Tio: seragam SMA + ekspresi smug; 2 teman tertawa di latar s2a.
- Teks layar benar per adegan; CTA s10 dua kartu utuh.
- Gates kit lulus (hard: LOGIC, FLOOR, CAMIN, CAMFACE, CROP, OCCL, FGBLOCK).
- Stills: 1-2 per beat + beat kunci (hook jam, Tio, telur ekstra, Widya,
  montase, catatan, wisuda, jam kembaran, flashback, topi toga, dua jam).

## GATES
- Perintah:
  `VIDEO=08_jam npx tsx --tsconfig src/videos/08_jam/tsconfig.json src/engine/check/gates.ts`.
- `takes.ts` WAJIB export KICKS/WHIPS/FLASHES (array kosong) dan `solids.ts`
  WAJIB export GATE_WAIVERS (array kosong) — tanpa itu gates crash.
- `look.ts` HARUS mengekspor bentuk yang sama seperti surat/kursi (TOD,
  INTERIOR objek, MOOD fungsi) — bentuk lain membuat render crash
  `moodAt is not a function`.
- Ekspresi HANYA dari daftar `Expr` di charparts.ts: neutral/happy/fake/sad/
  smirk/worried/surprised/closed/wink/angry/smug/tired/proud. 'serious'/
  'shocked' TIDAK ADA — crash saat render, bukan gates.

## STILLS
- Stills di `kit-raka/out/jam/f*.png` + 3 contact sheets
  (`sheet1_s1-s4.png`, `sheet2_s5-s7.png`, `sheet3_s8-s10.png`, script
  `out/jam/contact_sheets.py`). Semua stills dicek visual, 2 ronde perbaikan.

## PREVIEW
- 3 klip 540x960 h264+AAC, 60 frame (2 dtk), di `kit-raka/out/jam/previews/`:
  `08_jam_preview_s1-hook.mp4` (f 0–59, ECU jam perak 07.15),
  `08_jam_preview_s4a-widya.mp4` (f 498–557, sedan merah + Widya menatap Raka),
  `08_jam_preview_s8a2-watch.mp4` (f 1386–1445, CU jam perak kembaran).
  Render: `out/jam/render-previews.sh` (Remotion `--frames`, concurrency 2,
  dengan audio). BUKAN render full — full render nanti pakai chunk 300 frame
  setelah Edrian oke.

## CATATAN vs SKRIP (adaptasi staging — dicatat jujur)
- Audio ASLI 56.66 dtk ucapan (baseline 63.90 dtk, semua klip dipercepat +10,
  3 terpanjang +20) — adegan diatur dari durasi audio asli, bukan durasi
  nominal naskah. Akibatnya montase s5 terkompresi: 3 potongan ~1.4 dtk
  (bukan ~2.3 dtk); s10 hanya 1.54 dtk (CU statis dua jam + CTA, cukup).
- S5b "tertidur di ranjang": rig tidak punya pose berbaring — Raka kecil
  DUDUK di ranjang susun bawah, mata tertutup ('closed'), kepala miring;
  siluet bercelemek di ambang pintu = Bu Ningsih MEMBELAKANGI kamera.
- S8 dipecah 4 beat: s8a (MS Ningsih menggulung lengan + dialog s8a),
  s8a2 (CU jam kembaran + "dua tik"), s8b (dialog s8b, present), s8c
  (flashback gerbang, dialog s8b sebagai VO di atasnya). Pelukan Raka ke
  Bu Ningsih dipindah ke AWAL s9a (menyatu dengan adegan topi toga).
- S1: ECU jam lalu tarik mundur dalam SATU beat statis (kamera CU pada jam
  di pergelangan + Raka di frame; pull-back dibaca lewat push 1.04).
- S7: sedan merah "parkir di luar" TIDAK dirender (di luar frame aula);
  hanya disebut di SPEC — aula adalah interior.
- S10: dua pergelangan = DUA PROP jam di atas bidang hangat (tanpa orang) —
  pola shot prop murni kursi s8a/s10; jarum beranimasi lewat lf.
- SFX + musik BELUM ada di mix (voice-only, seperti kursi/payung/surat) —
  ditambahkan saat finalisasi audio.
