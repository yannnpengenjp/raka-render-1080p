# SPEC — 23_ktp "SELFIE PEGANG KTP" (#012)

- Naskah: `~/workspace/pov-series/23_ktp-script.md` (verbatim batch25/scripts/23_ktp.txt, 10 adegan, ±60 detik).
- Proyek: `src/videos/23_ktp/` (pola 15_ojol + 21_lumi). Durasi 1800 frame, 30 fps, 1080x1920 (Preview 540x960).
- Suara: Raka remaja 18 th (VO qvd_00173); Kak Sinta Aria.
- Audio: make-ktp-clips.py (16 klip) → make-ktp-mix.py (60,00 dtk) →
  make-ktp-audio.py (motif dret + pad piano/string tersintesis) → `public/audio/23_ktp_final_audio.wav` 60,00 dtk.
- Timeline: make-ktp-timeline.py dari timing ASLI klip. Beats: s1 0.00, s2 4.81, s3 8.95, s4 15.94, s5 19.35, s6 22.69, s7 26.86, s8 36.19, s9 46.78, s10 54.65.
- Ruang: A x0 RUMAH; B x-14 KAFE cokelat kopi; C x+14 KAMAR SINTA.
  Dinding belakang z 5.25 saja, kamera az -20 statis per adegan (tidak ada fasad +z).
- Karakter: semua existing dari charparts.ts, TIDAK ada karakter baru (menghindari edit bersama).
- Keterbatasan visual yang diterima: Celemek cokelat biji kopi = plane SetAfter di torso; Kak Sinta pakai nadiadew existing; latte/KTP = tekstur kanvas. CTA VO s10 diucapkan Raka: 'Pernah nggak, data kamu dipakai orang lain? Cerita di komentar ya!' + teks pertanyaan BESAR di layar.
