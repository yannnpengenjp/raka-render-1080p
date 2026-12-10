# "Kursi Nomor 13" — Paper Spec (kit §3 format)

## BRIEF
Siapa: Raka kecil ~10 th (kaos kuning, bekas luka garis di pergelangan kiri)
+ Raka dewasa ~30 th (kini pemilik kantin, celemek hijau) + Ibu Raka (daster
lusuh, seragam buruh cuci di tas plastik) + Bu Lastri (ibu kantin ~45 th,
kerudung hijau pudar, celemek bunga, mata sayu; ibu Bagas) + Bagas ~11 th
(hanya di foto + flashback; jaket hijau resleting kuning, gigi depan ompong
satu) + Dodi (gendut berkacamata, suka menakut-nakuti) + Wulan (berkuncir
dua) + anak perempuan kurus di kursi 12 (s9a). Apa: kursi nomor 13 selalu
kosong tapi tiap pagi ada bekal hangat di atasnya; Raka mengira hantu Bagas
yang mengirimnya; twist ganda — pengirimnya Bu Lastri, ibu Bagas, dan Raka
adalah anak yang diselamatkan Bagas dari sungai. 20 tahun kemudian Raka
meneruskan bekal itu untuk anak lain. Kenapa: cerita standalone 60 detik,
emosional, hook kursi kosong + bekal misterius di 3 detik pertama, misdirect
"hantu baik", twist identitas di akhir, CTA komentar. Gaya: 2D flat cartoon
ala Shorts "Agus & Dimas" (kepala bola putih, garis tinta gelap, warna
datar) — BUKAN live-action, BUKAN 3D realistis.

## SUBJECT
- kidraka (reuse, ~10 th): kaos kuning 3 kancing, celana hitam, skala 0.64.
  Bekas luka garis di pergelangan kiri (fx.scar, s1/s2/CU s8a); ia usap saat
  gugup. Ekspresi: penasaran (s1) -> lapar/sedih (s2) -> takut (s3) ->
  senyum (s5c) -> sedih (s6) -> kaget (s7/s8) -> tangis pecah (s8d).
- raka dewasa (reuse, s9): desain referensi persis, kini pemilik kantin,
  CELEMEK HIJAU (fx.apron, plane kanvas di depan torso).
- ibraka (reuse, s2a): daster sage-abu, sanggul; lelah, pamit di pintu.
- lastri (BARU): ibu kantin ~45 th, kerudung hijau pudar (rambut bob #5a6b52),
  dress #5a6b52, dots bunga #e8dcc0, skala 0.95. Lengan diperban (s7/s8,
  fx.bandage). Ekspresi: sedih (s7/s8) — senyumnya di s9b versi beruban.
- lastrigrey (BARU): sama, rambut beruban #dedbe4, senyum (s9b).
- bagas (BARU): anak ~11 th, jaket hijau #2f6f53 + resleting kuning #f2b234,
  skala 0.72, headK 1.08. Hanya di foto + flashback s8c, TANPA dialog.
- dodi (BARU): anak gendut (wide 1.18), berkacamata, merah #c8432a, skala
  0.68. Senter mainan (fx.flashlight, sorot ke dagunya sendiri, s3a).
- wulan (BARU): anak perempuan, #d0532f, skala 0.62. Kuncir dua TIDAK
  dirender rig (batasan kit). Dipakai lagi sebagai anak perempuan kurus
  di kursi 12 (s9a).
- todraka (BARU): balita Raka ~4-5 th, kuning, skala 0.5, headK 1.15
  (flashback s8c).
- GAZE: Raka TIDAK PERNAH menatap kamera (naskah tidak meminta pengecualian).

## STOCK
Set dari primitif kit: KELAS (offset x -14, pola kelas kerupuk: dinding
belakang + papan tulis, dinding kiri BERJENDELA bukaan z 8.8..10, 2 meja
murid, kursi 13) + RUMAH (offset x +14, pola rumah surat: dinding
biru-kelabu + pintu + meja kecil + 2 kursi) + KANTIN (offset x 0: kompor +
panci + uap, rak tumpukan bekal hijau, foto Bagas berbingkai + kain lap,
bangku panjang) + TEPI SUNGAI (offset x -28: rumput pastel + semak, TANPA
air) + kotak bekal hijau 3D (BARU: tutup bisa terbuka, telur dadar bintang
di dalam, uap tipis) + lengan hijau (BARU: silinder hijau + tangan + manset
resleting kuning, animasi lf s5b) + kertas Raka (BARU: tulisan anak cursive
biru) + kliping koran (BARU: headline + foto balita berperban) + foto Bagas
(BARU: kanvas) + papan kecil (BARU: "Untuk Bagas. Untuk siapa saja yang
lapar.") + hujan (pola kerupuk) + tambalan cahaya jendela bergerak (BARU,
s6a). Tidak ada aset luar.

## PALETTE
Hijau = Bagas + Bu Lastri (#2f6f53 jaket/bekal, #3d8a6a tutup); kuning =
Raka (#f2b234 resleting + kaos); resleting kuning di jaket hijau = perpaduan
keduanya. Rumah/pagi buta biru-kelabu sepi (MOOD 0.5-0.7); kantin sore
jingga hangat (TOD golden s7/s8); kelas pucat, bekal hijau satu-satunya
warna menonjol; flashback pastel terang (TOD day s8c); pagi cerah s9/s10
(TOD day, MOOD 0). Kulit #f0d2b6, rambut #17120f.

## LIGHT
Pagi buta biru pucat (s1 indoor MOOD 0.5), subuh gelap rumah (MOOD 0.7),
siang kelas (day), hujan kelabu (s5b indoor MOOD 0.4), sore jingga kantin
(golden s7/s8), flashback pastel (day s8c), pagi cerah (s9/s10 day).
Bayangan lembut, satu arah.

## LENS
Kamera sinematik: MS/CU dominan, WS untuk s9a (ruang kepala buat judul).
Push-in pelan (1.02-1.04), hard cut antar beat. FOV 40 (CU koran s8a el 35).
Kamera sisi az 80 hanya untuk s5b (jendela/lengan hijau); hook s1 az 20
(depan, bukan sisi — az 80 membuat kepala Raka di bawah top meja + OCCL).

## FORMAT
Vertikal 9:16, 1080x1920 (Preview 540x960). 30 fps. 60 detik, 10 adegan /
19 beat: s1 3 dtk, s2a 5.3 / s2b 4.9, s3a 5.3 / s3b 2.5, s4a 1.6, s5a 1.7 /
s5b 1.7 / s5c 1.6 (montase cepat), s6a 2.9, s7a 4.2 / s7b 4.6, s8a 6.2 /
s8b 1.8 / s8c 3.3 / s8d 2.4, s9a 3 / s9b 1.5, s10 2.5. Teks layar: caption
kit (Archivo Black, putih + stroke hitam, lowercase otomatis) + judul HUD
plane (s1, s3b, s9a, CTA s10). Narasi first-person "saya" — audio SUDAH
direkam dari suara asli (mix 60.00 dtk, public/audio/07_kursi_voice.mp3);
timeline pakai durasi audio ASLI (bukan estimasi 0.34 dtk/kata).

## GROUND
Kelas (x -14): dinding z=5, papan tulis [-14, 1.5, 5.06], dinding kiri
x -19 berjendela (bukaan z 8.8..10, y 1.0..2.2), meja murid [-16.2, 8.3]
(kursi 12) + [-11.2, 8.3], kursi 13 [-17.8, 8.6] dekat jendela, angka "13"
cat terkelupas di sandaran. Rumah (x +14): dinding z=5, pintu [15.5, 5.9],
meja [13.3, 7.6], Raka duduk [13.3, 8.2], kursi kosong [13.3, 7.0].
Kantin (x 0): dinding z=5, kompor [-1.3, 6.0], Lastri di depan kompor
[-1.3, 6.8] (BUKAN di dalam solid kompor), rak bekal [1.8, 1.2, 5.15],
foto Bagas [1.8, 1.5, 5.12], bangku [1.2, 8.2] (BUKAN solid — kursi/bangku
tempat duduk tidak memblokir LOGIC, pola kerupuk/surat). Sungai (x -28):
rumput terbuka, tanpa dinding. Lorong keluar s9b lewat z 9.7 (belakang meja,
menghindari solid meja murid).

## LAYOUT
Kursi 13 (belakang-kiri, dekat jendela) sebagai jangkar visual kelas;
angka "13" + bekal hijau di atasnya. Meja + kursi kosong sebagai jangkar
rumah sepi. Kompor + rak bekal + foto tertutup lap sebagai jangkar kantin.
Rumput pastel sebagai jangkar flashback.

## MOTION
- S1: dolly-in ke kursi 13; tangan Raka menyentuh tutup bekal beruap; judul.
- S2: shot/reverse-shot (pola payung s2): Ibu di pintu pamit (talk),
  lalu Raka di meja mengusap bekas luka.
- S3: Dodi berbisik dramatis + senter; Wulan menjerit; Raka melirik kursi 13
  kosong; judul "HANTU?".
- S4: Raka jalan cepat lewat depan kantin (48f); Lastri menunduk; rak bekal
  + foto tertutup lap di latar.
- S5: montase 3 potongan ~1.7 dtk: kertas di bawah bekal; hujan + lengan
  hijau menaruh bekal dari jendela (animasi lf: menjulur 5-25, menahan,
  menarik 40-50; bekal menumpang sampai lf 35); Raka memeluk bekal.
- S6: kursi 13 kosong; tambalan cahaya jendela bergerak (hari berganti);
  VO5 di atas beat ini.
- S7: Lastri duduk di bangku, lengan diperban, bekal terisi di samping;
  Raka mengintip; kain lap tersingkap (lf 0-12 s7b), foto Bagas terlihat.
- S8: CU kliping koran + bekas luka Raka (dialog Lastri di atas CU);
  "Anak itu kamu."; flashback pastel tepi sungai (Bagas + balita Raka);
  pelukan (present berhadapan).
- S9: WS "20 TAHUN KEMUDIAN" — Raka dewasa bercelemek hijau meletakkan
  bekal di kursi 13 (animasi lf 20-35); anak perempuan kurus di kursi 12;
  Raka menyelinap keluar; Lastri beruban tersenyum.
- S10: MCU bekal terbuka (telur dadar bintang) + papan kecil; CTA 2 kartu.

## LIFE
Sesuatu bergerak di ~90% frame: napas/idle, kedipan, Raka berjalan, uap
bekal/panci, hujan, lengan hijau, cahaya jendela bergerak, kain tersingkap,
bekal berpindah tangan-ke-kursi.

## TYPES
Satu jenis teks: caption kit (lowercase otomatis). Judul s1/s3b/s9a/CTA s10
sebagai HUD plane kanvas (titleTexture). Kertas/koran/foto/papan sebagai
plane kanvas. Angka "13" sebagai plane kanvas di sandaran kursi.

## SOUND
VO + dialog SUDAH DIREKAM (mix 60.00 dtk, terverifikasi silencedetect
12/12 jeda bersih): VO Raka dewasa Miles (avocado_v2:miles) speed 130
(vo1/vo2/vo6) / 120 (vo3/vo4/vo5); Ibu Raka Aria (MAI_01) 115; Dodi
qvd_00173 120; Bu Lastri Aria (MAI_01) 115 (s7a) / 125 (s7b) / 120 (s8a) /
110 (s8b/s8c). Wulan TIDAK ada dialog. Bagas tanpa dialog. SFX nanti:
"klik" tutup bekal + denting sendok kecil (tiap bekal muncul), hujan (s5b),
detak jam dinding (s6a). Musik: berhenti total di s6, piano+string naik
penuh di s8. Target -14 LUFS.

## BANNED
- Wajah/badan pengirim bekal terlihat SEBELUM adegan 7 — hanya lengan hijau.
- Raka menatap kamera — TANPA pengecualian di episode ini.
- Air bergolak / tubuh tenggelam di flashback — hanya koran + tangan
  menggenggam tangan (pastel).
- Orang menembus dinding/meja/kompor/rak (bangku/kursi BUKAN solid).
- Foto realistis, wajah AI, teks AI berantakan.
- Dubbing audio lama (tidak ada audio lama untuk cerita ini).

## QA
- kidraka/raka on-model: kaos kuning (dewasa + celemek hijau s9), rambut hitam.
- Bekas luka garis di pergelangan kiri Raka kelihatan (s1/s2/CU s8a).
- Lastri: kerudung hijau pudar + celemek bunga + perban di lengan (s7/s8);
  foto Bagas jaket hijau resleting kuning konsisten dengan lengan s5b.
- Bekal hijau: tutup "klik" + uap (s1/s10); telur dadar bintang di bekal
  terbuka (s10); tumpukan bekal hijau di rak kantin (s4a/s7).
- Angka "13" cat terkelupas di sandaran kursi 13; kursi 13 dekat jendela.
- Lengan hijau HANYA lengan (tanpa wajah/badan) di s5b; Raka terlonjak.
- Teks layar benar per adegan; CTA s10 dua kartu utuh.
- Gates kit lulus (hard: LOGIC, FLOOR, CAMIN, CAMFACE, CROP, OCCL, FGBLOCK).
- Stills: 1-2 per beat + beat kunci (hook, Ibu di pintu, Dodi + senter,
  lengan hijau, kursi kosong, Lastri + perban, foto Bagas, koran, flashback,
  pelukan, 20 tahun kemudian, bekal terbuka).

## GATES
- PASS (run terakhir 8 Des, setelah semua perbaikan visual): hard=0, waived=0,
  warnings=1 (OFFC s4a 1 frame di frame cut, diabaikan). Perintah:
  `VIDEO=07_kursi npx tsx --tsconfig src/videos/07_kursi/tsconfig.json src/engine/check/gates.ts`.
- Perjalanan: run pertama FAIL hard=147 (FGBLOCK s2a x4, FGBLOCK s8a x12,
  OCCL s1 x129) → diperbaiki (kamera s1 az 80→20; kamera s2a az -20→+20;
  s8a jadi shot prop murni tanpa orang; s3b/s8b jadi take grup).
- `takes.ts` WAJIB export KICKS/WHIPS/FLASHES (array kosong) dan `solids.ts`
  WAJIB export GATE_WAIVERS (array kosong) — tanpa itu gates crash.
- `look.ts` HARUS mengekspor bentuk yang sama seperti surat (TOD, INTERIOR
  objek, MOOD fungsi) — bentuk lain membuat render crash `moodAt is not a function`.
- Ekspresi TIDAK ADA di tipe `Expr` akan crash saat render (bukan gates):
  'serious'→'smug', 'shocked'→'surprised'. Cek ekspresi terhadap daftar
  `Expr` di charparts.ts SEBELUM render.

## STILLS
- 30 stills di `kit-raka/out/kursi/f*.png` + 3 contact sheets
  (`sheet1_s1-s4.png`, `sheet2_s5-s7.png`, `sheet3_s8-s10.png`, script
  `out/kursi/contact_sheets.py`). Semua stills dicek visual, 2 ronde perbaikan:
- Ronde 1 (15 perbaikan): judul s1 terpotong kanan → pos [-17.55, 1.15, 8.3]
  w 1.0; Ibu s2a 'present' (lengan T-pose) → 'idle'; judul s3b terpotong atas
  → [-14.1, 1.45, 7.2]; s4a jalan mulai x 1.5 (rak+foto masuk frame awal);
  kertas s5a datar tak kelihatan → dimiringkan (-1.0 rad) + maju ke z 8.9;
  lengan s5b lurus seperti pipa → 2 segmen + siku (naik 0.25 m) + sleeve r 0.08;
  s6a kursi terpotong → kamera grup [kidraka, prop:chair13]; s7a Raka diam di
  pintu (terlalu jauh) → jalan mendekat lf 0-60; koran s8a kecil → 0.6x0.74 +
  PROP radius 0.35; bekal hilang di s8b/s8d → lunch 'closed' (kontinuitas);
  balita s8c terlalu jauh (0.9 m) → 0.5 m dari Bagas; s8d berdiri di belakang
  bangku → maju ke z 8.6 (depan bangku); judul s9a kecil → w 2.0, y 2.0;
  CTA s10 di luar frame → kecil + rendah (masih tertutup sandaran — lihat ronde 2).
- Ronde 2 (2 perbaikan): s5c meja menutupi Raka (2 percobaan kamera gagal:
  MS+el 18 terlalu lebar karena PROP lunch menunjuk kursi 13; az 160 meja
  menutupi wajah) → Raka BERDIRI di samping meja [-15.4, 8.9] ry 135 +
  PROP baru 'lunchDesk' [-16.2, 0.81, 8.3] + kamera MS [kidraka, lunchDesk];
  CTA s10 tertutup sandaran kursi (z 8.2 di belakang sandaran z 8.4) →
  judul di ATAS sandaran (y 1.15/0.98) + DI DEPAN sandaran (z 8.7).
- Sisa yang diterima (bukan bug): judul s3b "HANTU?" menumpuk teks papan tulis
  (tetap terbaca jelas); bekal s9a menutupi mulut Raka 0.5 dtk saat animasi
  lf 20-35 (transien, gerakan meletakkan); bintang di bekal terbuka s10
  hampir tak kelihatan dari kamera level (datar, menghadap atas); pelukan s8d
  = present berhadapan (batasan rig); kuncir Wulan tidak dirender.

## PREVIEW
- 3 klip 540x960 h264+AAC, 60 frame (2 dtk), di `kit-raka/out/kursi/previews/`:
  `07_kursi_preview_s1-hook.mp4` (f 0–59), `07_kursi_preview_s5b-arm.mp4`
  (f 729–788, lengan hijau di jendela), `07_kursi_preview_s8c-flashback.mp4`
  (f 1419–1478, tepi sungai). Render: `out/kursi/render-previews.sh`
  (Remotion `--frames`, concurrency 2, dengan audio). BUKAN render full —
  full render nanti pakai chunk 300 frame setelah Edrian oke.

## CATATAN vs SKRIP (adaptasi staging — dicatat jujur)
- Audio ASLI 57.91 dtk ucapan (baseline 60.76 dtk, 6 klip dipercepat +10) —
  adegan diatur dari durasi audio asli, bukan durasi nominal naskah.
  Akibatnya montase s5 terkompresi: 3 potongan ~1.7 dtk (bukan ~2.3 dtk),
  dan s6 (bekal berhenti) TIDAK punya jendela audio sendiri — visual kursi
  kosong + cahaya bergerak dimainkan DI ATAS VO5 (27.60-30.38), karena
  Lastri s7a mulai 30.53. S4a juga terkompresi jadi 1.6 dtk (jalan cepat).
- S4 dipecah: s4a saja (jalan + Lastri menunduk + rak/foto di latar sebagai
  elemen set, bukan beat CU terpisah) — CU rak 2 detik dibaca lewat posisi
  rak di latar frame MS.
- S5 montase: VO4 (22.60-27.45) mengalir melewati s5a-s5c; VO5 mulai di s5c
  (lf 18) dan berlanjut ke s6a. S5c: Raka BERDIRI di samping meja (bukan
  duduk di belakangnya) — dari belakang meja, bekal tertutup badannya; dari
  depan (az 160), meja menutupi wajahnya. Berdiri di samping + PROP
  'lunchDesk' adalah satu-satunya staging yang menampilkan Raka + bekal
  sama-sama jelas.
- S6 dipecah: hanya s6a (kursi kosong + menunggu + cahaya bergerak).
  "Hari berganti" divisualkan sebagai tambalan cahaya jendela yang bergerak
  di lantai (bukan montase hari).
- S7 dipecah s7a (Lastri duduk + Raka mengintip, dialog s7a) / s7b (dialog
  s7b + kain tersingkap + foto Bagas).
- S8 dipecah 4 beat: s8a (CU koran + dialog s8a di atasnya), s8b ("Anak itu
  kamu.", 54f), s8c (flashback tepi sungai + dialog s8c sebagai VO), s8d
  (pelukan, VO6 mulai lf 3).
- S8c: genggaman tangan dibaca lewat kedekatan + gaze (batasan rig, seperti
  pelukan surat). TIDAK ada adegan tenggelam/air (sesuai naskah).
- S8d pelukan = present berhadapan (bukan pelukan kontak penuh — batasan rig
  2D kit, seperti s8c surat).
- S9 dipecah s9a (WS + judul 20 TAHUN KEMUDIAN + bekal diletakkan) / s9b
  (Raka keluar + Lastri beruban, 45f).
- S10: CTA teks layar (2 TitleCard) — kata CTA TIDAK masuk WORDS karena
  VO6 mengalir sampai 59.71 dan akan menabrak caption; papan kecil bersandar
  di kursi (masuk frame MCU) bukan di sandaran (di luar frame CU). Judul CTA
  HARUS di atas sandaran (y 1.15/0.98) + di depan sandaran (z 8.7) — z 8.2
  (di belakang sandaran z 8.4) membuat judul tertutup sandaran "13".
- S9a: bekal berpindah dari tangan Raka ke kursi (animasi lf 20-35).
- Kuncir dua Wulan TIDAK dirender rig (batasan kit, dicatat di naskah).
- SFX + musik BELUM ada di mix (voice-only, seperti payung/surat) —
  ditambahkan saat finalisasi audio.
