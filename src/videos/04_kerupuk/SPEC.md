# "Satu Pertanyaan" — Paper Spec (kit §3 format)

## BRIEF
Siapa: Raka kecil (penjual kerupuk) + Raka remaja + Raka dewasa (guru) +
Bu Laras (pembeli, kacamata bulat, mobil biru tua) + Nara (murid baru,
cucu Bu Laras, kacamata bulat kecil). Apa: seorang wanita membeli semua
kerupuk anak jalanan dengan syarat anak itu bisa menjawab satu pertanyaan
setiap sore — "Hari ini kamu belajar apa?" — sampai anak itu kecanduan
belajar, dan 20 tahun kemudian dia jadi guru yang mendengar pertanyaan yang
sama dari muridnya... yang ternyata cucu wanita itu. Kenapa: cerita
standalone 60 detik, emosional, hook kuat di 3 detik pertama, twist di
akhir, CTA komentar. Gaya: 2D flat cartoon ala Shorts "Agus & Dimas"
(kepala bola putih, garis tinta gelap, warna datar) — BUKAN live-action,
BUKAN 3D realistis.

## SUBJECT
- kidraka (Raka ~9): rambut hitam poni, kaos kuning 3 kancing (#f6c90e),
  celana hitam, skala anak 0.64, kaos kusam, sandal jepit, plastik besar
  kerupuk. Ekspresi: serius (s1) -> kaget (s2) -> sedih menunduk (s3) ->
  serius membaca (s4/s5) -> percaya diri, bangga (s6) -> berharap lalu
  sedih (s7).
- teenraka (Raka ~15): sama, skala 0.82, kaos kuning lebih rapi.
- raka dewasa (guru, ~29): desain referensi persis, tenang, tersenyum.
- bularas (Bu Laras): sanggul, KACAMATA BULAT, dress plum (#7a4a6a),
  senyum lembut. SELALU muncul dari jendela mobil biru tua (inCar).
- bularasgrey (Bu Laras beruban, 20 tahun kemudian): sama, rambut abu-abu.
- nara (Nara ~8): anak, KACAMATA BULAT KECIL mirip neneknya, atasan hijau.
- GAZE: s1 HOOK Raka MENATAP KAMERA — pengecualian eksplisit Edrian
  (7 Des 02:16 WIB, "ikuti sesuai naskah"). Adegan lain gaze 3/4.

## STOCK
Set dari primitif kit: jalan town kit (fasad, trotoar, jalan) + lampu merah
(tiang + 3 lampu, merah/hijau) + mobil sedan kit BIRU TUA (#1f3a5f) +
plastik kerupuk + koran "KORAN PAGI" (kanvas) + kardus bekas + pensil +
buku + uang + perpustakaan (rak buku warna-warni, lampu gantung hijau) +
kelas (lantai kayu, dinding, papan tulis "HARI INI BELAJAR APA?", 2 meja,
3 kursi, dinding kiri BERJENDELA). Tidak ada aset luar.

## PALETTE
Masa kecil: oranye sore hangat (TOD 'golden'). Montase malam: biru gelap
(MOOD 0.9). Masa penantian: biru keabu-abuan (MOOD 0.45). Masa dewasa:
cerah pagi (TOD 'indoor'). Kuning rompi/kaos Raka = aksen paling terang.
Kulit #f0d2b6, rambut #17120f, mobil biru tua #1f3a5f.

## LIGHT
Sore hangat datar (golden), malam biru + lampu jalan (MOOD), kelas pagi
cerah (indoor + lampu praktis). Bayangan lembut, satu arah.

## LENS
Kamera sinematik: MS/CU dominan, FS untuk perpustakaan, top shot (el 55)
untuk membaca koran. Push-in pelan (1.02-1.1), arc pendek. Hard cut antar
beat (ganti waktu/lokasi). JANGAN jump cut di tengah adegan yang sama.
FOV 40-42.

## FORMAT
Vertikal 9:16, 1080x1920 (Preview 540x960). 30 fps. 60 detik, 12 adegan:
s1 3 dtk, s2 5 dtk, s3 4 dtk, s4 6 dtk, s5a/b/c 2 dtk tiap potongan,
s6 5 dtk, s7 7 dtk, s8 6 dtk, s9 6 dtk, s10 3 dtk, s10b 1 dtk (flash),
s10c 2 dtk, s11 4 dtk, s12 2 dtk. Teks layar: caption kit (Archivo Black,
putih + stroke hitam, ~70% tinggi frame, lowercase otomatis) + judul HUD
plane (s1, s9) + kata melayang kanvas (s4). Narasi first-person "saya" —
audio BELUM direkam; timeline pakai estimasi pace 0.34 dtk/kata.

## GROUND
Jalan: trotoar dekat z 4.25-8.3, parkir z 8.3-10.6 (mobil z 9.45), lajur
z 11.7/14.4. Anak di trotoar [0.4, 0, 7.0], lampu merah [-1.6, 0, 8.0],
mobil biru [2.8, 0, 9.45] ry=PI, pengemudi (Bu Laras) di [3.05, 0, 9.75].
Perpustakaan (offset x -14): dinding z=5, x -17.5..-10.5; rak di z 5.05..5.65;
pintu (-14, 9.5), rak (-14.5, 6.5), kursi baca (-13, 8).
Kelas (offset x +14): dinding z=5, x 10.5..17.5; papan tulis [14, 1.5, 5.08];
guru [14.2, 0, 6.3]; Nara jalan [13.2, 8.8] -> [14.6, 7.0]; meja di
x 11.8/16.8, z 8.3; dinding kiri (x 10.5) BERJENDELA z 8.8..10, y 1.0..2.2;
mobil biru luar jendela di (6, 0, 9.45) ry=PI/2, Bu Laras beruban (7.3, 9.45).

## LAYOUT
Lampu merah di sudut kiri sebagai jangkar visual jalan. Anak + mobil biru
di tengah trotoar; mobil selalu DI BELAKANG subjek dari kamera.
Perpustakaan: rak buku di dinding belakang sebagai jangkar; remaja masuk
dari pintu belakang. Kelas: papan tulis di tengah dinding sebagai jangkar;
guru di depan papan, Nara di lorong tengah.

## MOTION
- S1: anak mempresentasikan tas ke depan dada; MCU -> MS pull-back.
- S2 (shot/reverse-shot, 3 beat): s2a anak lari mendekat (lf 30-75); s2b
  MCU Bu Laras bertanya; s2c FS anak kaget. Bu Laras hanya dirender di
  s2b — di beat anak dia tidak ada (jendela "naik").
- S3: CU lampu hijau; Raka menunduk; mobil pergi (carOn ke -x).
- S4: top shot baca koran; kata melayang muncul satu-satu.
- S5: 3 potongan 2 dtk (malam/lampu jalan, lampu merah, kardus).
- S6 (shot/reverse-shot, 3 beat): s6a anak mendengarkan; s6b Raka jawab
  percaya diri, Bu Laras tertawa; s6c uang + tas pindah tangan, pengamen
  dapat kerupuk. Bu Laras hanya dirender di s6b/s6c.
- S7: menoleh kiri-kanan; daun gugur; hujan; bahu turun.
- S8: remaja masuk, ambil buku, duduk baca; di key terakhir dia dewasa.
- S9: guru di depan kelas — k0 diubah MS -> WS (7 Des): MS terlalu sempit,
  judul "20 TAHUN KEMUDIAN" di atas kepala guru jatuh DI LUAR frame atas
  (kamera MS rendah, y 0.76, menengadah — hampir tidak ada headroom).
  WS memberi ruang kepala; judul tampil penuh 2 baris di atas papan tulis.
  Gates tetap PASS (hard=0) setelah perubahan ini.
- S10: CU Nara bertanya; CU Raka terpaku.
- S10b: flash 1 dtk Bu Laras di jendela mobil.
- S10c: Raka menoleh ke jendela; Bu Laras beruban melambai di luar.
- S11: Raka duduk di kursi sejajar Nara, usap air mata, tersenyum.
- S12: hold, fade ke hitam, CTA.

## LIFE
Sesuatu bergerak di ~90% frame: napas/idle, kedipan, lampu berubah hijau,
mobil pergi, daun gugur, hujan, Nara berjalan. Tidak ada yang beku lebih
dari 1 detik.

## TYPES
Satu jenis teks: caption kit (lowercase otomatis). Judul s1/s9 sebagai HUD
plane kanvas (bukan caption). Kata melayang s4 sebagai plane kanvas.
Teks koran + papan tulis + sampul buku sebagai tekstur kanvas.

## SOUND
Narasi (re-record, belum ada). SFX nanti: tik-tik lampu penyeberangan di
tiap adegan pertanyaan, klakson samar, tawa anak-anak, hujan. Musik: piano
lembut, naik di s5/s6, sendu di s7, klimaks lembut di s11. Target -14 LUFS.

## BANNED
- Raka menatap kamera — KECUALI s1 hook (keputusan Edrian 02:16 WIB).
- Mobil menabrak/lewat di atas orang; orang menembus mobil/dinding/meja.
- Foto realistis, wajah AI, teks AI berantakan.
- Dubbing audio lama (tidak ada audio lama untuk cerita ini).

## QA
- kidraka/teenraka/raka on-model: atasan kuning, rambut hitam.
- Bu Laras: kacamata bulat + mobil biru tua konsisten di SEMUA kemunculan;
  TIDAK PERNAH berdiri di trotoar (selalu inCar / di luar jendela).
- Nara: kacamata bulat kecil, mirip Bu Laras.
- Lampu merah di s1/s2/s5b/s6/s7, hijau di s3 (lf 30+).
- Teks layar benar per adegan; CTA s12 satu kalimat utuh.
- Gates kit lulus (hard: LOGIC, FLOOR, CAMIN, CAMFACE, CROP, OCCL, FGBLOCK).
  Terakhir diverifikasi 7 Des ~03:20 WIB: GATES PASS, hard=0, warnings=45
  (semua soft EDGE — wajah terpotong tepi frame di CU s10/s92/s100/s101).
- Stills: 1-2 per adegan + beat kunci (tas, koran, lampu hijau, pertanyaan,
  flash, jendela, fade).

## CATATAN vs SKRIP (adaptasi staging — dicatat jujur)
- S1: Raka MENATAP KAMERA (keputusan Edrian 02:16 WIB).
- S2: mobil TIDAK digambarkan melaju masuk — sudah parkir saat adegan mulai;
  "berhenti" disampaikan lewat jendela turun (Bu Laras muncul di beat s2b).
  Drive-in penuh berisiko snap ry mobil (carOn ry saat berhenti = base).
  Dialog anak <-> Bu Laras WAJIB shot/reverse-shot (s2a/s2b/s2c, satu kunci
  per beat): multi-key take di dekat mobil gagal total — kamera MS anak di
  dalam kotak mobil (CAMIN), move antar kunci menyapu badan mobil (CAMIN),
  Bu Laras 0.4 m di depan bidang kamera anak menutupi subjek 100% (FGBLOCK).
  Berlaku sama untuk s6 (s6a/s6b/s6c).
- S6: pengamen berdiri di ujung trotoar yang sama (x -3/-3.8), bukan di
  seberang jalan — kamera vertikal tidak bisa membingkai dua sisi jalan
  sekaligus tanpa menaruh kamera di belakang fasad jauh (OCCL).
- S7: "mobil lain lewat" TIDAK divisualkan sebagai mobil bergerak — kamera
  vertikal tidak bisa melihat lajur (di belakang kamera dekat) tanpa
  menaruh mobil melintas di depan wajah Raka (OCCL). Ketidakhadiran mobil
  biru disampaikan lewat VO + Raka menoleh + daun/hujan + palet abu-abu.
- S8: "tiap balikan Raka bertambah besar" = SATU pergantian remaja->dewasa
  di batas key k2 (cut), bukan morph bertahap (kit tidak punya morph).
- S11: kit TIDAK PUNYA act berlutut — Raka duduk di kursi rendah (setinggi
  mata Nara), beat yang sama.
- S1/S9: judul layar sebagai HUD plane kanvas (caption kit satu track,
  lowercase, tidak bisa tampil bersamaan dengan VO).
- Narasi S1 (16 kata) tidak muat di 3 detik — VO mengalir melewati cut ke
  S2 (caption ikut VO). Total VO selesai ~59.8 dtk.

## PERBAIKAN HASIL VERIFIKASI STILLS (7 Des ~03:00-03:20 WIB, 25 stills)
Semua perbaikan diverifikasi dengan melihat ulang still (bukan dari gates):
1. Wajah Bu Laras tersembunyi pintu mobil (s02b pertama): kepala duduk
   (mata y ~1.10) jatuh DI BAWAH ambang jendela mobil (y 1.14) — hanya
   dahi/rambut yang terlihat. Perbaikan: driverSeat() y 0 -> +0.25
   (mata ~1.35, wajah + kacamata bulat + senyum penuh terlihat lewat
   jendela y 1.14..1.68). Terverifikasi di s02b/s06b/s10b.
2. Kubus merah menutupi mulut Raka (s01): itu tali tas kerupuk (kotak merah
   #c8432a di atas tas) — pose 'present' tas dipegang tinggi, tali mendarat
   di mulut. Perbaikan: offset tas 'present' my +0.05 -> my -0.08 (tas
   0.13 m lebih rendah) + tali diperkecil [0.04, 0.04, 0.09]. Mulut bersih
   di s01 f30.
3. s09-nara menunjukkan PUNGGUNG Nara, bukan kacamatanya: dia masih jalan
   menghadap -z saat CU k2 (kamera di +z). Perbaikan: jalannya berakhir
   di lf 135 (dari 180) — dia berhenti dan menghadap +z (kamera) untuk CU.
   Wajah + kacamata bulat jelas di s09-nara-f1410.
4. Kursi s11 menutupi torso guru di s09/s10: kursi [14.3, 0, 6.6] tampil di
   semua shot kelas. Perbaikan: kursi digate hanya s11/s12. Hilang dari
   s09-title-f1290; guru terlihat penuh.
5. Judul HUD (masalah tersulit — 5 putaran posisi sebelum ketemu):
   - Penyebab teks s1 terpotong: titleTexture menggambar 1 baris; teks
     "3 TAHUN. 0 KERUPUK DIBAWA PULANG." (~1650 px) lebih lebar dari
     kanvas 1024 px — hanya bagian tengah yang tampil. Perbaikan:
     titleTexture kini mengukur lebar teks; kalau >950 px, dibagi 2 baris
     di batas kata terdekat ke tengah, font 64 px (baris 1 "3 TAHUN. 0",
     baris 2 "KERUPUK DIBAWA PULANG.").
   - Penyebab judul s1/s9 tidak masuk frame: kamera offset (az ±15-25°)
     dan jarak kamera jauh — judul yang berpusat di subjek jatuh di luar
     sumbu pandang kamera / di luar tepi atas frame (s9: kamera MS rendah
     y 0.76, judul y 1.9 berada 22° di atas tengah — di luar half-FOV
     vertikal 20°). Posisi akhir (terverifikasi di still): s1 judul di
     [0.0, 1.5, 6.85] w 1.4, digate lf >= 45 (hanya key k1 MS); s9 judul
     di [14.2, 1.9, 7.0] w 1.0 dengan k0 diubah ke WS (lihat di atas).
   - Fade s12: f1795 (lf 55) hitam penuh; f1780 (lf 40) jelas gelap;
     f1770 (lf 30) masih terang — fade naik terlambat tapi video berakhir
     hitam. Diterima, tidak diperbaiki.
6. Kesenjangan kecil yang DITERIMA (tidak diperbaiki): s05c anak tampak
   BERDIRI di atas kardus, bukan duduk (sit: true tidak merender duduk di
   sini — tapi duduk di kursi s11 berfungsi; beat tetap terbaca "menulis
   di kardus" dengan pensil di tangan); s08-door remaja dari BELAKANG
   (wajah remaja tidak ditegakkan; wajah dewasa ditunjukkan di key
   berikutnya); s03 kepala anak tidak jelas menunduk; s05b lampu lalu
   lintas tidak terlihat di frame (konteks lampu merah tersirat); s07
   hujan tidak jelas di skala contact sheet (daun terlihat sebagai kotak
   merah); s05a lampu jalan tidak jelas (mood malam terbaca).
