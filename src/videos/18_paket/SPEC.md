# SPEC — 007 "PAKET TANPA PENGIRIM" (18_paket)

## Cerita
Tiap Jumat paket datang tanpa pengirim, isinya barang dari keranjang belanja Raka — barang yang tidak pernah ia checkout. Dodi bilang data bocor; Nadia dikira secret admirer. Ternyata pengirimnya Ibu: ia membaca keranjang lewat akun Raka di HP lamanya. Kurir misterius itu Ibu sendiri, yang berhenti dari laundry dan narik paket sampai subuh. Raka membalas dengan membeli sarung tangan motor ukuran S untuk Ibu. Narasi orang pertama, 10 adegan, twist ganda (pengirim = Ibu; kurir = Ibu).

## Tokoh + suara
- Raka remaja: `avocado_v2:qvd_00173` (dialog); VO Raka dewasa: `avocado_v2:miles`
- Ibu + kurir: `avocado_v2:MAI_01` (Aria) — kurir ADALAH Ibu, suara sama, sengaja
- Dodi: `avocado_v2:qvd_00173`
- Penjaga laundry: `avocado_v2:MAI_03`
- Nadia: visual saja (tanpa dialog)
- Raka dewasa (adegan 10): Miles

## Audio
- TTS: 14 klip (`make-18_paket-clips.py`). Ucapan 57,08 dtk + 13 jeda × 0,15 = 59,03 dtk (ekor 0,97 dtk). VO8 flashback s8 ditambah; VO Miles diperlambat 145→135.
- Mix: `make-18_paket-mix.py` → `public/audio/18_paket_voice.mp3` 60,00 dtk, jeda bersih 14/13, + `18_paket_voice_44100.wav`, `18_paket_timing.txt`.
- Starts: [0.0, 6.98, 9.49, 13.36, 16.9, 21.95, 25.15, 28.17, 31.26, 36.31, 41.49, 43.28, 48.51, 53.77]; akhir terakhir 59,03.
- Audio final: `make-18_paket-audio.py` → `public/audio/18_paket_final_audio.wav` 60,00 dtk, peak -1 dBFS (peak sebelum norm 0,6644). SFX: "tin-tin", "sreeet" lakban, neon, mesin cuci, hujan.

## Timeline
- 182 kata, 77 caption. Beats: s1 0.00, s2 6.98, s3 13.36, s4 21.95, s5 25.15, s6 28.17, s7 36.31, s8a 41.49, s8b 48.51, s9 53.77, s10 57.50.
- SHOT_START (frame): {s1: 0, s2: 209, s3: 401, s4: 659, s5: 755, s6: 845, s7: 1089, s8a: 1245, s8b: 1455, s9: 1613, s10: 1725}.
- Zona: RUMAH x0 (INTERIOR centre [0,7]), KELAS x-14, LAUNDRY x+14 (s8b flashback lampu merah memakai zona laundry, TOD golden). Kurir s4 pakai `view:'back'`; s8a swap kurir→ibupaket pada lf>=54. Layar HP di PHONE_CU [1.1, 1.2, 7.2].

## Gates journey
- Ronde 1: hard=384 — OCCL s4 x384 (kamera az 180 ada di balik dinding rumah z 5). Perbaikan: kamera s4 az 180→-20 karena `view:'back'` memaksa render punggung apa pun posisi kamera.
- PASS: hard=0, waived=0, warnings=86 (mayoritas MISS s8a x78 — artefak swap kurir→Ibu).
- Perbaikan visual pasca-stills: (1) s3 frame kosong abu-abu — dinding KELAS di set.tsx terpasang di z 12.5 (di belakang kamera, menutupi subjek); dipindah ke z 5.25 + papan tulis ke z 5.32 (sesuai konvensi RUMAH/LAUNDRY + SOLIDS). (2) s8a wajah Raka raksasa di f1360/f1420 — take menarget `kurir` yang hilang setelah swap lf54, solver runtuh ke 1 subjek; take diubah menarget `kurir + ibupaket + teenraka` (keduanya di posisi sama [-1.2, 6.0], jumlah subjek tetap 2, framing stabil).
- Re-run gates pasca-perbaikan: PASS hard=0, waived=0, warnings=105 (MISS s8a x105 "ibupaket not in staging" — warning saja, expected: Ibu baru ada lf>=54).

## Stills / preview / thumbnail
- Stills: 27 frame (out/18_paket/stills/) + 3 contact sheet. Cek visual: s3 dan s8a diperbaiki (di atas); s1/s2/s4/s5/s6/s7/s8b/s9/s10 OK.
- Preview: 3 klip 2 dtk — hook s1 f0-59, twist s8a f1245-1304 (kurir buka helm → wajah Ibu), resolusi s9 f1613-1672 (checkout sarung tangan).
- Thumbnail: `~/workspace/pov-series/thumbnail-18_paket.jpg` (1080×1920) — frame ASLI s8b f1480 = detik 49,3 (Ibu narik paket di lampu merah) + judul "PAKET TANPA PENGIRIM".

## Keterbatasan visual yang diterima
- Title card layar ("AKU NGGAK PERNAH CHECKOUT.", "AKUN KU DIRETAS?", CTA s10) kecil di frame — pola pemenang (kartu kecil dekat kepala subjek); teks tetap terbaca di resolusi penuh 540×960.
- Counter laundry (s6) dan laci (s7) berupa balok besar polos — prop mesh sederhana, tanpa detail.
- s8a f1280 agak lebar (kedua subjek kecil) — transisi sebelum reveal; diterima karena reveal di f1299+ sudah dekat.
- Raka TIDAK PERNAH menatap kamera (sesuai aturan keras).
