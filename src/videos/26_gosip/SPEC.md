# SPEC — 26_gosip "AKUN GOSIP SEKOLAH" (#015)

- Naskah: `~/workspace/pov-series/26_gosip-script.md` (verbatim batch25/scripts/26_gosip.txt, 10 adegan, ±60 detik).
- Proyek: `src/videos/26_gosip/` (pola 15_ojol + 21_lumi). Durasi 1800 frame, 30 fps, 1080x1920 (Preview 540x960).
- Suara: Raka remaja 15 th (VO qvd_00173); Gilang qvd_00173; Bu Wati Aria; Nala Aria speed tinggi (anak perempuan).
- Audio: make-gosip-clips.py (17 klip) → make-gosip-mix.py (60,00 dtk) →
  make-gosip-audio.py (motif pling + pad piano/string tersintesis) → `public/audio/26_gosip_final_audio.wav` 60,00 dtk.
- Timeline: make-gosip-timeline.py dari timing ASLI klip. Beats: s1 0.00, s2 4.95, s3 9.95, s4 16.37, s5 22.83, s6 25.87, s7 33.07, s8 37.61, s9 48.04, s10 55.42.
- Ruang: A x0 RUMAH; B x-14 KELAS ungu neon; C x+14 RUANG BK hijau lembut.
  Dinding belakang z 5.25 saja, kamera az -20 statis per adegan (tidak ada fasad +z).
- Karakter: semua existing dari charparts.ts, TIDAK ada karakter baru (menghindari edit bersama).
- Keterbatasan visual yang diterima: Nala pakai mila existing (anak kecil), Gilang tio (seragam SMA), Bu Wati lastri (kerudung hijau); stiker kucing oranye = plane SetAfter + tekstur kucing kanvas. CTA VO s10 diucapkan Raka: 'Kalau lihat teman dibully, kamu tim lapor atau tim diam? Jawab di komentar ya!' + teks pertanyaan BESAR di layar.
