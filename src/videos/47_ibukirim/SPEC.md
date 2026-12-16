# SPEC — "IBU KIRIM UANG, PADAHAL HP-NYA DI TANGANKU" (47_ibukirim, video riset)

## Cerita
Jam 03.03 Raka menerima transfer Rp3.030 dari "IBU" padahal HP Ibu ada di
tangannya dan Ibu tidur di sebelahnya. Tiga malam catatan itu tahu persis
kondisinya (begadang, belum makan, teman mau pinjam), bahkan setelah HP Ibu
dimatikan. Twist s7: Ayah yang memegang akun Ibu karena Ibu lupa kata sandi.
Twist emosi s9: Rp3.030 / 03.03 adalah jam kelahiran Raka. Closing: Raka
kirim balik "Sudah makan, Yah." + peluk + CTA tim langsung peluk vs tim
pura-pura tidak tahu. Naskah: ~/workspace/pov-series/47_ibukirim-script.md
(tidak diubah). Riset saja: tidak di-upload, tidak backup email/Drive.
Thumbnail poster ~/workspace/pov-series/thumbnail-47-ibukirim.jpg tidak diubah.

## Tokoh + suara
- Raka dewasa (raka, kaos kuning 3 kancing): VO Miles speed 162, CTA 155.
- Ibu (ibraka, karakter lama): tidur s1, tanpa dialog.
- Ayah (darso, karakter lama): dialog Heartfelt Boot ID LENGKAP speed 166.
- Tidak ada karakter baru. Desain tokoh terkunci semua adegan; Ibu (sanggul,
  daster sage) dan Ayah (kumis, kemeja biru tua) mudah dibedakan dari Raka.

## Audio (tidak diubah pada perbaikan visual v2)
- 14 klip, ucapan 57,02 dtk + 13 jeda x 0,15 = berakhir 58,97; mix + final
  tepat 60,00 dtk (ffprobe 60.000000), peak -1 dBFS.
- SFX: buzz + ting notifikasi transfer, detik jam 03.03, langkah pelan ke
  dapur, gelas teh, ting kirim balik. Musik: motif malam minor jarang
  (s1-s6) menghangat ke mayor dapur (s7-s10).

## Timeline / zona
- Beats: s1 0.00 s2 5.33 s3 10.63 s4 15.93 s5 20.37 s6 25.70 s7 30.76
  s8 36.63 s9 44.61 s10 51.46. CTA VO mulai 54.54.

## Perbaikan visual v2 (16 Des 2026 — koreksi Edrian: tidak sinkron, karakter
kecil, ruang biru kosong, sign menggantikan aksi; gaya referensi Cerita Bang
Andy poin 11 skill Raka: tokoh terkunci, chibi kepala besar, prop raksasa,
label nama kotak, hook kontras, sinkron beat-per-beat)
- Kamera jauh lebih dekat: ECU semua adegan, kotak prop kamera kecil
  (radius lama 0,75 memaksa kamera mundur), komposisi vertikal bertumpuk
  (Raka besar kiri, kartu HP portrait raksasa kanan-atas, Ibu tidur
  kanan-bawah), sy -0,22 mengurangi lantai kosong. Meja penghalang dan
  motif bintang dihapus. Malam biru gelap + glow lampu/HP hangat (s1-s6),
  dapur cokelat-kuning hangat jenuh (s7-s10), grade hangat konsisten.
- Aksi nyata, bukan sign: Ibu berbaring di kasur/bantal/selimut mata
  tertutup; dua HP fisik di tangan Raka (menyala + gelap); piring kosong
  besar; HP Ibu dimatikan (layar gelap) lalu diletakkan jauh di meja;
  Raka pura-pura tidur mata terbuka di kasur, cahaya pintu + Ayah berjalan
  masuk; Ayah memegang HP fisik; gelas teh fisik besar + uap; peluk rapat.
- Sinkronisasi ketat ke timing kata asli (lf = frame lokal, elemen tidak
  muncul sebelum kata pemicu; ragu = lebih telat):
  s1 notifikasi lf49, chip IBU lf41, judul lf74, Zzz lf131;
  s2 nominal lf9, catatan lf91, jam+lelah lf136;
  s3 notifikasi lf35, catatan lf77, penekanan piring lf146;
  s4 chat teman lf8 (tanpa IBU), notifikasi menimpa lf38, catatan lf68;
  s5 gerak matikan/letakkan lf22-56 (layar mati lf44), HP Raka menyala
  lf89, catatan lf111; s6 cahaya+langkah lf57, jam lf114;
  s7 teks AKUN IBU + chip AYAH lf48, judul lf161;
  s8 gelas teh sejak awal tanpa sign; s9 nominal lf0, jam 03.03 lf41,
  judul lf185; s10 kirim balik lf26, catatan lf62, peluk lf75-92,
  CTA besar bertahap lf92/137/157.
- Label nama dalam kotak: header kartu IBU/TEMAN/AKUN IBU + chip IBU (s1)
  dan AYAH (s7) muncul sinkron kata. Kata kunci besar kuning: judul,
  nominal/jam di kartu, CTA.

## Gates / stills / preview
- Gates: PASS hard=0, warnings=8 (EDGE s6: wajah Ayah terpotong tepi
  frame saat masuk pintu lf57-71, disengaja sebagai walk-in).
- Stills 34 frame sebelum/sesudah tiap pemicu + contact sheet1-3.png di
  out/47_ibukirim/ (label lf per frame), dicek visual oleh worker.
- Render full 1080p + push/dispatch = koordinator. Jangan upload/backup.

## Keterbatasan jujur
- Caption engine satu lapis (1-3 kata putih outline hitam di 70% tinggi,
  src/engine/render/Video.tsx) — subtitle dua lapis persis gaya referensi
  (kalimat putih kecil + kata kunci besar kuning-putih) tidak bisa tanpa
  mengubah engine; dimaksimalkan lewat kata kunci besar di kartu HP,
  judul, CTA, dan label nama kotak. Engine tidak diedit.
- Rig tidak punya pose berbaring: Ibu tidur = badan diturunkan di kasur,
  kepala di bantal, selimut menutup badan, mata tertutup; Raka s6 =
  bersandar di kasur berselimut mata terbuka. Pelukan s10 = berdampingan
  rapat lengan present ke arah Ayah, bukan pelukan penuh.
- HP fisik kecil di tangan adalah plane tekstur di posisi tangan kira-kira
  (rig tidak punya grip HP); kartu layar raksasa adalah prop utama agar
  teks terbaca. Catatan s4 baris ketiga ("yang susah") hanya di caption VO,
  kartu menampilkan dua baris pertama agar huruf tetap besar.

## Perbaikan v3 (16 Des 2026 — kontinuitas prop, keluhan Edrian)
- Lembar kontinuitas tertulis: CONTINUITY.md (tabel per adegan/beat).
- Casing HP dibedakan: Raka hijau (selalu tangan kanan), Ibu ungu-pink
  (tangan kiri s1-s2 / nakas s3-s6), Ayah biru (tangan Ayah s6-s10).
- s5 rantai terlihat: HP Ibu diambil nakas->tangan kiri lf2-22, dimatikan
  lf44, ditaruh kembali nakas lf50-80 tetap terlihat mati; HP Raka menyala
  lf89. Layar HP kecil idle/chat/notif berubah hanya pada kata pemicu.
- Kartu raksasa zoom dari HP fisik; kartu gelap awal adegan dihapus;
  nakas+lampu tetap s2-s5; jam/plate membesar halus; chip/judul/CTA tidak
  terpotong; HP Ayah tidak hilang s8, diangkat s9; HP Raka diambil naik s10.
- Gates PASS hard=0 warnings=4 (EDGE walk-in Ayah s6 disengaja).
- Thumbnail final: ~/workspace/pov-series/thumbnail-47-ep47.jpg (standar
  terkunci poin 12 skill; tidak diubah).
