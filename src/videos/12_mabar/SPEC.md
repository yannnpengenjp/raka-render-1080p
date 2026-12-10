# SPEC — "Teman Mabar Rank Satu" (12_mabar)

**Sumber naskah**: `~/workspace/pov-series/12_mabar-script.md` (naskah Gen Z #001).

## Cerita (60 detik, 10 adegan / 15 beat)

Raka remaja (±15 th) main tiap malam di game center, bilik 9. Akun SENJA_09,
pemain rank 1 server game fiktif "Arena Langit", mengajaknya mabar dan selalu
mengetik huruf kecil ("tdk", "sdh"), ping merah 280 ms. Misdirect: Bayu
menggiring ke "pemain pro yang mau merekrut" lalu "penipu sok perhatian".
Twist 1: SENJA_09 itu Ayah Raka. Twist 2: Ayah tidak pernah di kapal — sudah
lama diberhentikan, diam-diam kerja sebagai petugas kebersihan di game center
itu, berdiri di belakang kursi Raka tiap malam (komputer tua paling rusak =
ping 280 ms). Raka menyeret kursi bilik 9, mabar sebelahan. 13 tahun kemudian
SENJA_09 masih online, ping hijau. CTA: "Kalau kamu jadi Raka, kamu marah
karena dibohongi, atau langsung peluk ayahmu? Tulis di komentar."

## Tokoh & suara

| Tokoh | Model | Suara | Catatan |
|---|---|---|---|
| Raka dewasa (VO + s10) | `raka` | Miles (`avocado_v2:miles`) | VO Raka dewasa WAJIB suara no. 2 |
| Raka remaja (±15 th) | `teenraka` | qvd_00173 (`avocado_v2:qvd_00173`) | headset sobek tidak dirender (batasan rig) |
| SENJA_09 (ksatria jubah jingga) | `senja` (baru) | — (tanpa suara) | tidak pernah voice chat — semua chat teks layar; perisai perahu = prop SetAfter |
| Ayah (petugas kebersihan) | `ayahgame` (baru, s4a) | — (punggung saja) | topi abu, rompi biru, pel |
| Ayah (terungkap s8a/s8b/s9/s10) | `darso` | Heartfelt Boot (`avocado_v2:vd2_r82_rep5k_0294_v068_28k_g5k`) | wajah terungkap s8b; topi/masker dilepas disampaikan VO + putaran badan |
| Bayu (±15 th) | `bayu` (baru) | qvd_00173 | rambut jabrik, kacamata bulat |
| Mbak Kasir | `mbakkasir` (baru) | Aria (`avocado_v2:MAI_01`) | kerudung ungu |

## Audio (sudah selesai, mix terverifikasi)

- 12 klip TTS, speed 130 (VO) / 135 (dialog).
- Total ucapan 54,54 dtk + 11 jeda × 0,15 + jeda ekstra s6 2,00 dtk = 58,19, ekor hening 1,81 dtk.
- Mix `public/audio/12_mabar_voice.mp3` tepat **60,00 dtk**, 12/11 jeda bersih.
- Wav copy `12_mabar_voice_44100.wav` + final SFX/musik `12_mabar_final_audio.wav`
  (peak -1 dBFS, 60,00 dtk; script `kit-raka/make-mabar-audio.py`).
- Timing `public/audio/12_mabar_timing.txt`; script `kit-raka/make-mabar-clips.py`,
  `kit-raka/make-mabar-mix.py`, `kit-raka/make-mabar-timeline.py`.
- SFX/musik (disintesis): "tring-tring" undangan (0,8 / 10,5 / 36,0 / 39,0 / 58,6),
  "srek" pel (3,5 / 4,0 / 15,5 / 18,5), pintu dibanting + motor lewat (s2),
  sorak game MENANG (12,3), bass berdenyut tegang s5, "tring" setengah s6
  (musik putus total), piano+string naik penuh s8 (38–47), arpeggio hangat s9.
- Penyesuaian naskah: VO4 dipangkas ("Kok tahu saya suka pulang kemaleman?"
  dihapus) agar muat 60 detik; VO3 + VO6 speed 135.

## Timeline

163 kata, 70 caption. 15 beat: s1 0,00; s2a 5,00 / s2b 7,40; s3 9,93;
s4a 13,77 / s4b 20,46; s5a 22,37 / s5b 25,00; s6 30,77; s7 32,77;
s8a 37,94 / s8b 42,23; s9a 47,14 / s9b 49,91; s10 56,00. SHOT_START (frame): 0,
150, 222, 298, 413, 614, 671, 750, 923, 983, 1138, 1267, 1414, 1497, 1680.
`WORDS_REAL` dalam bentuk `[kata, mulai, akhir]` (benar).
s6 TANPA audio (jeda ekstra 2,00 dtk sebelum VO5). VO1 mengalir s1 -> s2;
VO6 mengalir s9b -> s10 (CTA).

## Ruang

- GAME (offset x 0, INTERIOR centre [0, 7]): lantai 7×5,5, dinding belakang z 5,
  meja bilik 9 [-0,5, 7,2] + monitor biru, meja Bayu [-2,4, 7,2], papan
  "BILIK 9" [-0,5, 2,5, 5,34], counter kasir [1,9, 7,6] (mesh HANYA s4b),
  lorong z 8,8–9,6 (ayahgame mengepel).
- RUMAH (offset x -14, TERBUKA): lantai kayu, dinding belakang z 5, foto
  keluarga [-14,8, 2,2, 5,34] (Ayah seragam kru kapal + logo perahu),
  meja + ponsel [-12,8, 8,2] (chat terakhir Ayah).
- BELAKANG (offset x +14, TERBUKA): lantai beton, dinding belakang z 5, meja
  komputer tua [14,5, 7,2] + layar oranye ksatria jingga, pel bersandar,
  2 kursi. s10 "ruang tamu sebelah" memakai ruang ini dengan grade cerah.

## Batasan naskah (wajib)

- Jangan perlihatkan wajah petugas kebersihan sebelum adegan 8 — s4a hanya
  punggung (ayahgame view back + topi); s8a darso tetap punggung di depan
  komputer tua; s8b darso menghadap Raka (tanpa topi — VO + putaran badan).
- Raka TIDAK PERNAH menatap kamera.
- SENJA_09 tidak pernah voice chat — chat tampil sebagai kartu teks.
- Petunjuk twist: foto Ayah + perisai perahu (logo sama), jam karet hitam
  (disebut VO, tidak ada prop jam terpisah), "udah dibayar" (kasir),
  online jam 9 / offline jam 11, ping 280 ms (kartu teks merah),
  gaya ketik "tdk/sdh/jgn" huruf kecil, "srek srek" bersamaan "tring-tring".

## TOD / mood

- TOD: 'indoor' (game center malam s1/s3/s4a/s4b/s5a/s5b/s6/s7, ruang belakang
  malam s8a/s8b/s9a/s9b) → 'day' (rumah sore s2a/s2b, ruang tamu cerah s10).
- MOOD (night mood 0..1): game center malam 0,7; rumah sore 0,3; ruang
  belakang malam 0,4 (s9b hangat 0,3); s10 0,1.
- INTERIOR: hanya game center (centre x 0).

## Gates — perjalanan ke PASS

- Ronde 1 (hard=60): LOGIC s6 x60 — senja di [1,2, 8,0] masuk solid
  counter-kasir → senja digeser ke [0,9, 8,2].
- **PASS ronde 2 (hard=0, waived=0, warnings=0).**

## Stills / preview / thumbnail

- Stills: 31 + 3 contact sheets di `kit-raka/out/12_mabar/` (fNNNN.png +
  sheet1_s1-s4b / sheet2_s4b-s7 / sheet3_s7-s10).
- Perbaikan visual ronde 1: sandaran kursi gaming ry=π menutupi Raka dari
  kamera (s1) → semua Stool ry=0 (sandaran ke arah monitor, -z).
- Preview 3 klip (540×960, 60 frame, 2,005 dtk, terverifikasi ffprobe):
  `kit-raka/out/12_mabar/previews/01_hook_s1.mp4` (f 0–59, undangan SENJA_09),
  `02_twist_s7.mp4` (f 983–1042, close-up Raka + perisai perahu),
  `03_resolusi_s9b.mp4` (f 1497–1556, Raka + Ayah mabar sebelahan).
- Thumbnail: `~/workspace/pov-series/thumbnail-teman-mabar-rank-satu.jpg`
  (1080×1920, frame ASLI still f0110 = detik 3,67 — Raka di bilik 9 + kartu
  undangan SENJA_09; dipilih karena tidak membocorkan twist Ayah).
  Judul thumbnail: "RANK 1 NGAJAK BEBAN MABAR?! / TERNYATA AYAH SENDIRI".

## Keterbatasan visual yang diketahui (untuk Edrian)

1. **Headset sobek Raka** — tidak ada prop headset; VO + monitor yang menyampaikan.
2. **Topi/masker Ayah dilepas** — tidak ada animasi melepas; s8a darso punggung,
   s8b darso menghadap (tanpa topi) + VO "melepas topi dan masker".
3. **Headset dibagi dua (s9b)** — tidak dirender; kedekatan duduk + VO.
4. **Jam tangan karet hitam Ayah** — tidak ada prop jam; disebut VO + kartu
   "PING 280 ms" sebagai petunjuk visual.
5. **Kunci ruang belakang di rompi (s4a)** — tidak dirender; pel + topi yang
   menandai petugas kebersihan.
6. **Ruang tamu s10** — memakai ruang belakang dengan grade cerah (bukan set
   ruang tamu terpisah); Ayah beruban memakai model darso yang sama.
7. **"MENANG" + kartu chat** — teks layar kanvas (pola roti), bukan UI game.

## File

- `src/videos/12_mabar/`: SPEC.md, timeline.ts, takes.ts, look.ts, solids.ts,
  stage.ts, set.tsx, tsconfig.json.
- Karakter baru di `src/engine/chars/charparts.ts`: `bayu`, `ayahgame`, `senja`,
  `mbakkasir` (sudah ditambahkan koordinator — JANGAN ubah file itu).
- `public/audio/12_mabar_voice.mp3` (60,00 dtk), `12_mabar_voice_44100.wav`,
  `12_mabar_final_audio.wav`, `12_mabar_timing.txt`, klip di `public/audio/clips/12_*.mp3`.
- Script: `kit-raka/make-mabar-clips.py`, `kit-raka/make-mabar-mix.py`,
  `kit-raka/make-mabar-timeline.py`, `kit-raka/make-mabar-audio.py`,
  `kit-raka/make-mabar-thumbnail.py`.
- Stills: `kit-raka/out/12_mabar/stills/`, contact sheets `kit-raka/out/12_mabar/`.
- Preview: `kit-raka/out/12_mabar/previews/`.
- Render full: Kaggle GPU (urusan koordinator — JANGAN render lokal).
