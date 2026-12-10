# SPEC — 16_layar "IBU DAN LAYAR YANG TAK PERNAH MATI" (005)

- Naskah: `~/workspace/pov-series/16_layar-script.md` (verbatim dari `naskah-genz-001-010.pdf`, 10 adegan, ±60 detik).
- Proyek: `src/videos/16_layar/` (copy 15_ojol, diadaptasi penuh).
- Durasi: 1800 frame, 30 fps, 60 detik, 1080x1920 (Preview 540x960).

## Cerita
Screen time Ibu 9 jam sehari. Raka mengira Ibu kecanduan gim. Teman
mabarnya, Bintang_77, ternyata Ibu sendiri. Twist: sebagian besar waktu
Ibu habis belajar membaca dari nol — Ibu tidak pernah sekolah — supaya
bisa membalas chat Raka. Resolusi: Raka dewasa membacakan buku untuk Ibu;
Ibu membalas chatnya sendiri, huruf demi huruf. CTA: "Kapan terakhir
kamu membalas chat Ibu?"

## Tokoh + suara
- Raka remaja (teenraka) + Dimas (dimas): qvd_00173.
- Raka dewasa (raka): VO = **Miles** (`avocado_v2:miles`, 115–125).
- Ibu (ibubiru) + Bintang_77: **Aria** (`avocado_v2:MAI_01`) — Bintang
  memang Ibu, jadi suaranya sama.
- Dimas hanya suara chat di s4 (tidak ada model fisik).

## Audio
- TTS: `make-layar-clips.py` (15 klip). Putaran 1 di 145: 47,64 dtk
  (ekor 10,26 dtk — Miles jauh lebih cepat dari perkiraan; speed 145
  roti tidak muat). Putaran 2 semua ke 125 (vo6 120, ibu_s8 140):
  53,42 dtk, ekor 4,48 dtk. Putaran 3 VO Miles ke 115 (vo6 115):
  **ucapan 56,39 dtk + 14 jeda = 58,49 dtk, ekor 1,51 dtk**.
  Catatan: respons speed Miles lemah/nonlinear — vo1 di 125 tetap
  5,04 dtk (sama persis dengan di 145); vo3 di 115 = 4,78 dtk vs
  4,85 dtk di 125.
- Mix: `make-layar-mix.py` → `public/audio/16_layar_voice.mp3`
  60,00 dtk, `16_layar_voice_44100.wav`, `16_layar_timing.txt`;
  jeda bersih 15/14.
- Final: `make-layar-audio.py` (synth pelan, ting-ting, sendok, pintu,
  revive, mesin jahit, detak jam, piano+string s8) →
  `public/audio/16_layar_final_audio.wav` 60,00 dtk, peak -1 dBFS
  (peak sebelum norm 0,5951).

## Timeline
- Generator: `make-layar-timeline.py` → 159 kata, 68 caps.
- Beats: s1 0.00, s2 6.63, s3 15.55, s4 22.91, s5 30.86, s6 34.46,
  s7 40.00 (tanpa klip sendiri — dimulai di tengah VO5 yang mengalir),
  s8a 42.65, s8b 45.82, s9 48.98, s10 57.00 (tanpa dialog — dimulai di
  ekor VO6).
- WORDS verbatim naskah (termasuk "kamu hebat td. makan dulu ya." —
  TTS Bintang membaca "tadi").

## Ruang & staging
- RUMAH x 0 (INTERIOR centre [0,7]): pintu kamar Ibu + celah cahaya
  biru, meja makan, mesin jahit + buku "B-I-N-T-A-N-G", dua HP
  tertelungkup.
- KAMAR RAKA x -14 (RGB ungu, kasur, layar gim).
- KAMAR IBU x +14 (laci + tumpukan buku, layar HP: profil Bintang_77
  s6, daftar aplikasi "Belajar Membaca Dewasa | 5 jam 40 menit" s7,
  riwayat chat s8b).
- Aturan: jangan perlihatkan isi layar HP Ibu sebelum s6. HP di tangan
  = kotak hitam kecil di tangan kanan (SetAfter).

## Gates journey
- Ronde 1: hard=107 (raka s10 di dalam solid meja; OCCL s8b ibubiru di
  balik teenraka; warn EDGE s7 ibubiru 27 frame).
- Perbaikan: raka s10 pindah ke [0.9, 8.6] + PHONE_IBU10 ke
  [0.9, 1.2, 7.4] + CTA cards ke x 0.9; teenraka s8b berakhir di
  [13.2, 8.4]; s7 take tambah 'ibubiru'.
- Ronde 2: **PASS hard=0, waived=0, warnings=0.**
- **BUG CTA s10 (ditemukan saat cek contact sheet, SETELAH gates PASS):**
  kartu CTA di x 0,9 menumpuk tepat di atas plane HP Ibu (y 0,9–1,35 vs
  HP y 0,8–1,6, z sama 7,4) + ujung kanan terpotong kepala Raka —
  teks "KAPAN TERAKH..." tak terbaca, HP tak terlihat.
  Perbaikan 1: kartu pindah ke x -0,6 + ikut di-frame lewat prop
  `ctaLayar` di take s10. Gates ulang: PASS hard=0.
  Perbaikan 2 (ditemukan di still ronde 1): teks putih hilang di
  dinding putih terang (f1740/f1780 nyaris tak terbaca) → backing
  gelap `#181822` (1,3 × 0,75) di belakang kartu, z 7,38.
  Gates ulang: **PASS hard=0, waived=0, warnings=0.** Still f1740/
  f1780 di-render ulang; CTA kini terbaca penuh.
- **Keterbatasan visual lain yang diterima:** judul layar s3 "TEMAN
  ONLINE LEBIH PEDULI" sedikit menabrak lingkaran lampu di atasnya
  (masih terbaca); frame s1 Raka agak kecil di frame.

## Stills / preview / thumbnail
- Stills: `out/16_layar/render-stills.sh` (26 frame) → contact sheets
  `out/16_layar/contact_sheets.py`.
- Preview: `out/16_layar/render-previews.sh` — hook s1 (f0–59), twist
  s6 layar Bintang_77 (f1034–1093), resolusi s9 (f1469–1528).
- Thumbnail: `make-layar-thumbnail.py` → `~/workspace/pov-series/thumbnail-16_layar.jpg`.
  Frame terbaik: **f1100 (s6 layar Bintang_77, detik 36,7)** — Raka + Ibu
  dengan profil Bintang_77 di antara mereka.

## Keterbatasan visual yang diterima
- Isi layar HP Ibu (profil Bintang_77, daftar aplikasi, riwayat chat)
  adalah plane kanvas 2D, bukan UI HP 3D.
- "Belajar Membaca Dewasa | 5 jam 40 menit" ditampilkan sebagai teks
  daftar aplikasi di layar HP (s7), bukan animasi aplikasi.
- Mesin jahit = dengung SFX + model meja jahit sederhana, tanpa animasi
  jarum.
