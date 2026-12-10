# SPEC — 17_mengetik "SEDANG MENGETIK..." (006)

- Naskah: `~/workspace/pov-series/17_mengetik-script.md` (verbatim dari `naskah-genz-001-010.pdf`, 10 adegan, ±60 detik).
- Proyek: `src/videos/17_mengetik/` (copy 15_ojol, diadaptasi penuh).
- Durasi: 1800 frame, 30 fps, 60 detik, 1080x1920 (Preview 540x960).

## Cerita
Raka kirim 1.095 pesan ke Nadia (crush SMP) tanpa satu pun balasan. Dimas
bilang itu ditolak halus. Sepuluh tahun kemudian Raka dewasa, pulang kerja
naik mobil tua setelah PHK, ditemani suara penyiar radio malam "Kak Senja"
yang tiap malam berkata "Selamat malam. Kamu hebat hari ini." Di reuni,
Nadia dewasa menunjukkan folder Draf: ratusan pesan tak terkirim — tiap
malam ia mengetik tapi takut kata-katanya salah lagi. Twist kedua: kalimat
yang Raka kirim dulu yang mengajarinya berani ngomong; suara yang
menyelamatkan Raka adalah balasan yang ia tunggu sepuluh tahun. Resolusi:
Raka mengirim kalimat itu kembali; Nadia membalas "Kamu juga. Dari dulu."
+ bintang biru. CTA: "Pernah nunggu balasan chat dari seseorang? Ceritain
di komentar."

## Tokoh + suara
- Raka remaja (teenraka): qvd_00173 (tidak ada dialog — hanya VO dewasa + visual).
- Raka dewasa (raka): VO = **Miles** (`avocado_v2:miles`, 110–120).
- Nadia remaja (nadiamuda) + Nadia dewasa (nadiadew) + Kak Senja: **MAI_03**
  (`avocado_v2:MAI_03`, 110–115) — satu suara untuk satu identitas Nadia,
  termasuk suara radionya.
- Dimas (dimas): qvd_00173 (115).
- Teman kelas (teman1): tanpa dialog.

## Audio
- TTS: `make-mengetik-clips.py` (12 klip). Putaran 1 di 135: 48,24 dtk
  (ekor 10,11 dtk — Miles jauh lebih cepat dari perkiraan). Putaran 2
  (VO 110, dialog 115): 59,26 dtk (kelebihan 0,91 dtk). Putaran 3
  (4 klip VO terpanjang ke 120): **ucapan 57,20 dtk + 11 jeda × 0,15 =
  58,85 dtk, ekor 1,15 dtk**.
- Mix: `make-mengetik-mix.py` → `public/audio/17_mengetik_voice.mp3`
  60,00 dtk, `17_mengetik_voice_44100.wav`, `17_mengetik_timing.txt`;
  jeda bersih 12/11 (satu silence ekstra terdeteksi — tidak masalah).
- Final: `make-mengetik-audio.py` (ketikan HP, bunyi pesan, tawa menahan,
  hujan, mesin mobil, desis radio, piano+string s8a) →
  `public/audio/17_mengetik_final_audio.wav` 60,00 dtk, peak -1 dBFS
  (peak sebelum norm 0,6194).

## Timeline
- Generator: `make-mengetik-timeline.py` → 149 kata, 61 caps.
- Beats: s1 0.00, s2 6.53, s3 12.16, s4 16.82, s5 21.34, s6 29.52,
  s7 39.67, s8a 42.44, s8b 48.21, s9 53.64, s10 57.00.
- s10 tanpa dialog (close-up layar retak + balasan + CTA), dimulai di ekor
  VO7 (57.00). s8a/s8b: flashback (Nadia s8) lalu Raka di mobil (VO6).

## Ruang & staging
- SEKOLAH x 0 (INTERIOR centre [0,7]): kamar Raka s1, kelas s2, kantin s3,
  perpustakaan s4, close-up layar s10. Kasur, papan tulis "PUISI", meja
  kantin/perpus, buku catatan Nadia ("Se... Selamat malam..." + brosur
  lomba siaran radio), layar retak chat Nadia.
- MOBIL x -14 (TERBUKA + grade malam hujan): s5 + s8b. Kursi mobil,
  dasbor, surat PHK di kursi penumpang.
- AULA/HALAMAN x +14 (TERBUKA + grade): reuni s6 (folder Draf HP Nadia),
  close-up Nadia s7, flashback studio s8a (cermin + papan nama "Kak Senja",
  TOD golden), halaman malam s9 (bangku + lampu taman + chat terkirim).
- Aturan naskah: JANGAN perlihatkan wajah/nama asli penyiar "Kak Senja"
  sebelum s8 — s5 hanya suara radio (tanpa wajah, tanpa nama di layar).
  Raka TIDAK PERNAH menatap kamera.

## Gates journey
- Ronde 1: **PASS hard=0, waived=0, warnings=0** — langsung lolos.
- **BUG teks putih di latar terang (ditemukan saat cek contact sheet,
  SETELAH gates PASS):** judul s1 "1.095 PESAN. 0 BALASAN." (f60/f110)
  dan CTA s10 "PERNAH NUNGGU..." (f1740/f1780) nyaris tak terbaca —
  teks putih di dinding/lantai terang. Perbaikan: backing gelap
  `#181822` di belakang judul s1 (1,9 × 0,42, z 7,18) + kartu CTA s10
  (1,4 × 0,62, z 7,38). Gates ulang: **PASS hard=0, waived=0,
  warnings=0.** 6 still di-render ulang (f40/f60/f110/f180/f1740/
  f1780); judul + CTA kini terbaca penuh. Cacat minor diterima:
  caption "butuh waktu buat" menumpuk sebagian baris tengah CTA di
  f1740 (transien, ~1 dtk) — CTA tetap terbaca.
- **Catatan proses:** render preview 03_resolusi_s9 sempat mati di
  frame 32/60 karena VM/runtime restart 10 Des ~14:33 UTC; script
  preview me-skip klip yang sudah ada, jadi hanya klip 03 yang
  di-render ulang — selesai 14:37:32 UTC.

## Stills / preview / thumbnail
- Stills: `out/17_mengetik/render-stills.sh` (26 frame) → contact sheets
  `out/17_mengetik/contact_sheets.py`.
- Preview: `out/17_mengetik/render-previews.sh` — hook s1 (f0–59), twist
  s6 folder Draf (f886–945), resolusi s9 (f1609–1668).
- Thumbnail: `make-mengetik-thumbnail.py` → `~/workspace/pov-series/thumbnail-17_mengetik.jpg`.
  Frame terbaik: **f1640 (s9 bangku reuni, detik 54,7)** — Raka + Nadia
  tersenyum di bangku, layar chat di belakang.

## Keterbatasan visual yang diterima
- Gagap Nadia digambarkan lewat ekspresi 'worried'/'sad' + bibir bergerak
  (talk), bukan lewat teks atau animasi khusus — batasan rig.
- Flashback s8a (cermin + studio + lomba radio) disajikan dalam satu
  staging dua aktor (Nadia remaja di cermin + Nadia dewasa di studio),
  bukan tiga adegan terpisah — batasan 60 detik.
- Hujan di kaca mobil = grade + SFX, tanpa partikel hujan visual.
- Layar HP (chat, folder Draf) adalah plane kanvas 2D, bukan UI HP 3D.
