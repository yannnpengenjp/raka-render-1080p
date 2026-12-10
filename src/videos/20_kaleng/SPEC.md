# SPEC — 009 "KALENG GOCENG DIMAS" (20_kaleng)

## Cerita
Dimas pinjam goceng tiap hari, 120 hari, tak pernah balik. Raka marah, mengira Dimas top up game di konter. Ternyata Dimas menabung semua goceng di konter (agen bank) untuk karyawisata Raka Rp600.000. Twist kedua: separuh isi kaleng adalah upah setrika Ibu yang ia sisihkan sambil melewatkan makan siang. Kaleng biskuit jadi "TABUNGAN BERDUA". Narasi orang pertama, 10 adegan (s8 dipecah s8a/s8b), twist ganda.

## Tokoh + suara
- Narator = Raka REMAJA (per naskah): `avocado_v2:qvd_00173` speed 130 — BUKAN Miles
- Raka remaja + Dimas: `avocado_v2:qvd_00173` (145)
- Ibu (ibucuci): `avocado_v2:MAI_01` (Aria, 145; surat s8 dibacakan suara Ibu, 140)
- Pak Guru Seno: `avocado_v2:vd2_r82_rep5k_0294_v068_28k_g5k` (Heartfelt Boot, ID lengkap, 145)

## Audio
- TTS: 17 klip (`make-20_kaleng-clips.py`). Awal 53,71 + 2,4 = 56,11 (ekor 3,89 dtk) → VO remaja diperlambat 140→130. Ucapan 55,95 dtk + 2,4 = 58,35 dtk (ekor 1,65 dtk).
- Mix: `make-20_kaleng-mix.py` → `public/audio/20_kaleng_voice.mp3` 60,00 dtk, jeda bersih 17/16, + `20_kaleng_voice_44100.wav`, `20_kaleng_timing.txt`.
- Starts: [0.0, 5.4, 6.5, 9.59, 13.58, 16.88, 18.32, 22.05, 25.28, 28.8, 31.12, 33.69, 38.46, 44.8, 48.17, 55.35, 56.73]; akhir terakhir 58,35.
- Audio final: `make-20_kaleng-audio.py` → `public/audio/20_kaleng_final_audio.wav` 60,00 dtk, peak -1 dBFS (peak sebelum norm 0,6100). SFX baru: "cring" koin, neon konter, dengung setrika, thud bantingan, batuk Ibu.

## Timeline
- 166 kata, 73 caption. Beats (11, s8 dipecah s8a/s8b): s1 0.00, s2 5.40, s3 13.58, s4 16.88, s5 22.05, s6 31.12, s7 33.69, s8a 38.46, s8b 44.80, s9 55.35, s10 58.50.
- SHOT_START (frame): {s1: 0, s2: 162, s3: 407, s4: 506, s5: 662, s6: 934, s7: 1011, s8a: 1154, s8b: 1344, s9: 1661, s10: 1755}.
- Zona: SEKOLAH x0 (INTERIOR centre [0,7]: kantin s1, kelas s5/s7/s8a), RUMAH x-14 (s2/s4/s6/s8b/s9), KONTER x+14 (s3). Kilas balik s8b TOD golden (sepia). Dimas di konter MEMBELAKANGI kamera (view 'back') — jangan tampilkan apa yang dibeli (aturan naskah).

## Gates journey
- Ronde 1: hard=15 — LOGIC s4 x15 f556-570 PP dimas/teenraka. Perbaikan: Dimas diam sampai lf 40 (selesai bicara), baru kabur ke kiri (z 6.2).
- Ronde 2: hard=9 — OCCL s4 x9 f528-544 dimas face behind teenraka. Perbaikan: Raka menunggu di sisi kanan gang (x -13.0).
- Ronde 3: hard=18 — OCCL s4 x18 f626-660 ibucuci face behind teenraka. Perbaikan: Ibu digeser ke kanan (x -12.8).
- Ronde 4: hard=5 — OCCL s4 x5 f606-614 ibucuci face behind teenraka (passing). Perbaikan: Raka BERDIRI DIAM di ujung gang sepanjang beat (menonton dari jauh, sesuai naskah) — jalan kaki melintasi garis pandang Ibu dihapus.
- PASS: hard=0, waived=0, warnings=0.

## Stills / preview / thumbnail
- Stills: 25 frame (out/20_kaleng/stills/) + 3 contact sheet. Cek visual: s3/s7/s9/s10 diperbaiki (di bawah); s1/s2/s4/s5/s6/s8a/s8b OK.
- Preview: 3 klip 2 dtk (540×960 h264+AAC, 2,005 dtk, terverifikasi ffprobe) — hook s1 f0-59, twist s7 f1011-1070 (kaleng di meja), resolusi s9 f1661-1720 (peluk Ibu).
- Thumbnail: `~/workspace/pov-series/thumbnail-20_kaleng.jpg` (1080×1920) — frame ASLI s7 f1120 = detik 37,3 (kaleng di meja antara Dimas dan Raka) + judul "120 HARI PINJAM GOCENG".

## Perbaikan visual pasca-stills
- s3 judul "DIMANFAATIN SAHABAT SENDIRI?" menumpuk di atas poster "TOP UP DIAMOND MURAH" (keduanya tak terbaca) — poster diperkecil 1.6×1.2→1.2×0.9 dan diturunkan ke y 1.45 (judul di y 2.05 kini terpisah di atas poster).
- s9 kaleng menutup wajah Raka — kaleng di [-14.0, 0.8, 7.6] = posisi Raka sendiri (karakter kit ~1,2 m: y 0,5-0,8 = tinggi wajah). Dipindah ke lantai di samping Raka [-13.4, 0, 8.0] (terverifikasi: hapus kaleng → wajah kembali; pindah ke lantai → semua wajah normal, kaleng terlihat di lantai). Pelajaran: prop JANGAN ditaruh di x/z aktor yang sama pada tinggi wajah; kaleng di lantai pakai y 0, di meja pakai y 0,5 (atas meja 0,49).
- s7 kaleng tersembunyi di balik Dimas — CAN_TIN dipindah dari [-0.6, 1.0, 7.2] ke [-0.2, 1.0, 8.0] (tengah meja, DI ATAS meja z 8.0; s10 ikut: can + dinding + CTA digeser ke x -0.2). Re-render f1120: kaleng kini jelas di tengah meja antara Dimas dan Raka.
- s10 CTA "TERNYATA PALING PEDULI?" menumpuk — spasi kartu 0.15→0.19 (>= tinggi kartu 0.172). Re-render f1770: 4 baris terbaca + label merah "TABUNGAN BERDUA" + goceng hijau jatuh ke kaleng.

## Keterbatasan visual yang diterima
- s2: Dimas dipindah ke depan pintu rumah (satu beat, satu ruang — naskah menempatkannya "di sekolah"; VO tetap). Dicatat sebagai penyederhanaan staging.
- s4: Raka berdiri diam di ujung gang (tidak berjalan mendekat) — demi lolos OCCL; narasi tetap ("dari ujung gang ia melihat Dimas").
- s9: Raka di samping Ibu (bukan tepat di belakangnya) — demi lolos OCCL; pelukan tetap terbaca.
- s8a: surat dibacakan suara Ibu tanpa Ibu visual (suara surat).
- Raka TIDAK PERNAH menatap kamera (sesuai aturan keras).
