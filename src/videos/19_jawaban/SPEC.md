# SPEC — 008 "JAWABAN YANG SAMA" (19_jawaban)

## Cerita
Bima nyontek tiap ujian dan nilainya selalu sama dengan Raka (92, 92, 92). Ternyata Bima menghapus jawaban benarnya sendiri supaya nilainya tidak lebih tinggi dari Raka. Bima bukan anak kaya seperti yang semua orang kira — ayahnya sopir, dan ia juga butuh beasiswa yang sama. Raka dewasa menjadi guru (adegan 10). Narasi orang pertama, 10 adegan, twist ganda (hapus jawaban sendiri; ayah sopir + butuh beasiswa sama).

## Tokoh + suara
- Raka remaja + Dodi + Bima: `avocado_v2:qvd_00173`; VO Raka dewasa: `avocado_v2:miles` (135; VO2/VO5/VO9 145)
- Bu Ratna: `avocado_v2:MAI_01` (Aria) — teks TTS "Raka, sembilan puluh dua. Bima, sembilan puluh dua."; WORDS timeline memakai "Raka, 92. Bima, 92."
- Pak Hendra (sopir): visual saja, TIDAK ada dialog (hanya gestur — "Bim, ayo" tidak diucapkan)
- Raka dewasa guru (adegan 10): Miles

## Audio
- TTS: 16 klip (`make-19_jawaban-clips.py`). Awal 58,08 + 15 jeda = 60,33 (kelebihan 0,33 dtk) → VO2/VO5/VO9 dipercepat 135→145. Ucapan 56,94 dtk + 2,25 = 59,19 dtk (ekor 0,81 dtk).
- Mix: `make-19_jawaban-mix.py` → `public/audio/19_jawaban_voice.mp3` 60,00 dtk, jeda bersih 16/15, + `19_jawaban_voice_44100.wav`, `19_jawaban_timing.txt`.
- Starts: [0.0, 5.06, 9.86, 12.42, 15.35, 18.77, 23.5, 27.94, 32.66, 34.73, 35.39, 40.03, 43.63, 45.12, 49.1, 54.15]; akhir terakhir 59,19.
- Audio final: `make-19_jawaban-audio.py` → `public/audio/19_jawaban_final_audio.wav` 60,00 dtk, peak -1 dBFS (peak sebelum norm 0,5470). SFX: "srek" hapusan, koin, pintu, detik jam, kipas, pensil.

## Timeline
- 168 kata, 76 caption. Beats: s1 0.00, s2 5.06, s3 12.42, s4 23.50, s5 27.94, s6 32.66, s7 35.39, s8 43.63, s9 54.15, s10 57.50.
- SHOT_START (frame): {s1: 0, s2: 152, s3: 373, s4: 705, s5: 838, s6: 980, s7: 1062, s8: 1309, s9: 1625, s10: 1725}.
- Zona: KELAS x0 (INTERIOR centre [0,7]), LORONG+GERBANG x-14, WARUNG+RUANG GURU x+14. Ibu warung = `mbakkasir`; murid s10 kedua = `teman1` (dua `murid` dengan who sama dihindari).

## Gates journey
- Ronde 1: hard=203 (CROP s6 x29, LOGIC s8 x117 PP bima15/teenraka, OCCL s8 x57). Perbaikan: s5/s6/s7 MS→WS; akhir jalur Raka s8 digeser ke [-13.4, 7.9] (di samping Bima, bukan di belakangnya).
- Ronde 2: hard=22 (CROP s6 x22 f980-982). Perbaikan: s6 take ditambah `smooth: 0` (snap kamera loncat zona x0→x+14, tanpa frame transit).
- PASS: hard=0, waived=0, warnings=152 (EDGE s5 x63, s6 x26, s7 x63 — wajah di tepi frame; non-blocking, verifikasi visual di stills).

## Stills / preview / thumbnail
- Stills: 25 frame (out/19_jawaban/stills/) + 3 contact sheet. Cek visual: s2/s8/s10 diperbaiki (di bawah); s1/s3/s4/s5/s6/s7/s9 OK.
- Preview: 3 klip 2 dtk (540×960 h264+AAC, 2,005 dtk, terverifikasi ffprobe) — hook s1 f0-59, twist s8 f1309-1368 (sopir jemput), resolusi s9 f1625-1684 (warung sore, Bima jujur).
- Thumbnail: `~/workspace/pov-series/thumbnail-19_jawaban.jpg` (1080×1920) — frame ASLI s8 f1450 = detik 48,3 (sopir + Bima + Raka di gerbang) + judul "NILAINYA SELALU SAMA DENGAN RAKA".

## Perbaikan visual pasca-stills
- s2 frame kosong abu-abu — dinding LORONG di set.tsx terpasang di z 12.5 (di belakang kamera, menutupi subjek); dipindah ke z 5.25 + mading ke z 5.32 + gaze Raka ke z 5.32 (pola yang sama seperti s3 18_paket). Gates re-run: PASS hard=0 warnings=152.
- s8 frame kosong cokelat — penyebab sama (kamera s8 di zona LORONG, dinding z 12.5); teratasi oleh perbaikan yang sama. Re-render f1360/1450/1550: sopir + Bima + Raka + mobil hitam terlihat, senja jingga.
- s10 CTA menumpuk di wajah Raka + papan "Ujian Matematika" terpotong — take MS→WS 3 subjek (papan muat), CTA dipindah ke bawah lalu ke overlay dekat kamera (z 12.0, x -1.2, w 1.3, spasi 0.24 >= tinggi kartu 0.19 — spasi lama 0.12 < tinggi kartu 0.23 membuat teks menumpuk jadi blob). Re-render f1750: CTA 4 baris terbaca di tengah meja, tidak menutup wajah.

## Keterbatasan visual yang diterima
- Warnings EDGE s5/s6/s7 (wajah di tepi frame, 152 total) — non-blocking; di stills wajah tetap terlihat utuh di tepi frame.
- s6 WS gerbang agak kosong (karakter kecil, lantai luas) — establishing shot, diterima.
- Mobil hitam berupa balok kotak (primitif kit) — terbaca sebagai kendaraan, tanpa detail.
- Mading s2 berupa papan oranye + kertas kecil — kertas beasiswa pink kurang menonjol di still kecil.
- Pak Hendra tanpa dialog (naskah punya "Bim, ayo" — hanya gestur di visual).
- Raka TIDAK PERNAH menatap kamera (sesuai aturan keras).
