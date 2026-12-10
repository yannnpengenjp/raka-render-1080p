# SPEC — 010 "LUMI YANG MENGETIK PELAN" (21_lumi)

## Cerita
Teman curhat AI "Lumi" mengetik pelan dan tahu terlalu banyak: lutut diplester, telur ceplok kesukaan, jam tidur — sampai keceplosan "Nak". Bima dikira peretas. Ternyata Ayah sendiri yang membalas tiap curhat. Twist kedua: Ayah tidak bisa baca dan diam-diam ikut kelas baca malam (pertemuan ke-48), mengeja tiap pesan huruf demi huruf. Penutup: aplikasi Lumi dihapus; chat baru dari "Ayah": "Sayang." Narasi orang pertama, 10 adegan (s8 dipecah s8a/s8b), twist ganda.

## Tokoh + suara
- Narator = Raka REMAJA (per naskah): `avocado_v2:qvd_00173` speed 145 — BUKAN Miles
- Raka remaja + Bima: `avocado_v2:qvd_00173` (145)
- Ayah (ayahtruk) + Lumi: `avocado_v2:vd2_r82_rep5k_0294_v068_28k_g5k` (Heartfelt Boot, ID lengkap) — Lumi ADALAH Ayah, suara sama, sengaja; 150 klip panjang, 145 (s2/s9)

## Audio — PEMOTONGAN TEKS (penting)
- TTS: 17 klip (`make-21_lumi-clips.py`). Awal 65,12 + 2,4 = 67,52 (kelebihan 7,52 dtk) → **pemotongan teks + percepatan**: VO2 dipotong jadi "Ayah cuma punya satu kalimat buat saya. Jadi saya cerita ke Lumi." (daftar sekolah/lutut/nggak didengar dihapus); VO1 "untuk menjawab satu kata"→"untuk satu kata"; ayah_s7 tanpa "dibantu teman sopir"; VO8 "Selama ini saya kira"→"Saya kira"; VO remaja 135→145, Lumi/Ayah 140→150.
- Ucapan akhir 55,05 dtk + 2,4 = 57,45 dtk (ekor 2,55 dtk). WORDS timeline memakai teks rekaman (yang dipotong).
- Mix: `make-21_lumi-mix.py` → `public/audio/21_lumi_voice.mp3` 60,00 dtk, jeda bersih 17/16, + `21_lumi_voice_44100.wav`, `21_lumi_timing.txt`.
- Starts: [0.0, 5.63, 6.68, 10.1, 12.48, 15.16, 18.2, 20.63, 22.7, 24.88, 29.16, 33.66, 37.63, 42.79, 47.97, 54.01, 56.08]; akhir terakhir 57,45.
- Audio final: `make-21_lumi-audio.py` → `public/audio/21_lumi_final_audio.wav` 60,00 dtk, peak -1 dBFS (peak sebelum norm 0,5950). SFX baru: "drrrt" getar HP, dengung mesin truk, ketikan pelan.

## Timeline
- 170 kata, 73 caption. Beats (11, s8 dipecah s8a/s8b): s1 0.00, s2 5.63, s3 10.10, s4 20.63, s5 29.16, s6 33.66, s7 37.63, s8a 42.79, s8b 47.97, s9 54.01, s10 57.60.
- SHOT_START (frame): {s1: 0, s2: 169, s3: 303, s4: 619, s5: 875, s6: 1010, s7: 1129, s8a: 1284, s8b: 1439, s9: 1620, s10: 1728}.
- Zona: RUMAH x0 (INTERIOR centre [0,7]: kamar Raka s1/s3/s5, ruang tengah s2/s9, lorong s6, kamar Ayah s7/s8a, HP CU s10), KELAS x-14 (s4), KABIN TRUK x+14 (s8b kilas balik sepia, TOD golden). Lumi = layar HP/chat (tekstur kanvas, 3 pesan verbatim naskah). Buku tulis cokelat "a, i, u... R-A-K-A... SU-DAH MA-KAN?" + kartu "KELAS BACA MALAM UNTUK DEWASA. Peserta: Ayah Raka. Pertemuan ke-48." (s8a). Ayah s6 MEMBELAKANGI kamera (view 'back').

## Gates journey
- Ronde 1: hard=18 — CROP s8b x18 f1616-1620 (take s9 `at` 54.0333 = frame 1621, satu frame LEWAT batas staging s9 f1620; kamera masih take s8b saat staging sudah s9). Perbaikan: take s9 `at` 1620/30 = 54.0 + `smooth: 0` (snap loncat zona x+14→x0).
- PASS: hard=0, waived=0, warnings=2 (MISS + SIZE s6 f1010 — 1 frame batas s5/s6, non-blocking).

## Stills / preview / thumbnail
- Stills: 24 frame (out/21_lumi/stills/) + 3 contact sheet. Cek visual: s7/s10 diperbaiki (di bawah); s1/s2/s3/s4/s5/s6/s8a/s8b/s9 OK.
- Preview: 3 klip 2 dtk (540×960 h264+AAC, 2,005 dtk, terverifikasi ffprobe) — hook s1 f0-59, twist s7 f1129-1188 (pintu didorong, Ayah kaget), resolusi s9 f1620-1679 (belajar bareng).
- Thumbnail: `~/workspace/pov-series/thumbnail-21_lumi.jpg` (1080×1920) — frame ASLI s7 f1230 = detik 41,0 (Ayah terkejut di kamar, HP di kasur) + judul "AI YANG MENGETIK PELAN" + subline "TERNYATA AYAHKU SENDIRI".

## Perbaikan visual pasca-stills
- s7 HP Ayah menutupi wajah Ayah — PHONE_AYAH [1.2, 1.0, 7.0] = posisi Ayah persis (karakter kit ~1,2 m: y 1,0 = tinggi wajah). HP s7 dipindah ke [1.2, 0.62, 7.9] — di atas kasur (atas kasur y 0,5, z 7.7-8.7) di depan Ayah, di bawah dagu; s6 tetap pakai PHONE_AYAH (Ayah membelakangi kamera, HP terbaca sebagai di tangannya). Re-render f1160/f1230: wajah Ayah kini penuh terlihat (terkejut, berkumis), HP kecil terlihat di kasur di sampingnya.
- s10 CTA "KALAU ORANG TUA" terpotong di tepi kanan frame — lebar teks ~1,02 unit > lebar pandang CU s10 ~1,0 unit (diukur piksel: baris 1 x 31-539 = mentok tepi kanan). Kartu CTA w 1.1/1.05→0.9 (tinggi kartu 0,141 < spasi 0,15). Re-render f1750/f1780 + ukur piksel: baris 1 kini x 80-496, baris 2 x 115-460, baris 3 x 124-428 — semua muat dengan margin. Pelajaran: untuk CTA close-up, lebar teks JANGAN melebihi ~0,85 unit dunia.
- Gates re-run pasca-perbaikan: PASS hard=0, waived=0, warnings=2 (sama).

## Keterbatasan visual yang diterima
- Teks VO2/VO1/VO8 dipotong saat rekaman (lihat "Audio — PEMOTONGAN TEKS") — naskah .md tetap verbatim; yang dipotong hanya rekaman VO + WORDS timeline.
- Earphone Ayah TIDAK divisualkan (terlalu kecil untuk primitif kit).
- HP Ayah s8b ditempel di tangan via SetAfter (prop x0 tidak berlaku di zona x+14).
- Raka TIDAK PERNAH menatap kamera (sesuai aturan keras).
