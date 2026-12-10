# SPEC — "Pencuri Roti" (11_roti)

**Sumber naskah**: `~/workspace/pov-series/pencuri-roti-script.md` (naskah #5 dari 10).

## Cerita (60 detik, 10 adegan / 13 beat)

Raka dewasa (±30 th) pemilik toko roti; tiap malam roti sobek cokelat dicuri,
pintu belakang sengaja tak dikunci. Pencurinya Tole (±8 th, kaos merah
kebesaran, sandal beda warna). Misdirect: siluet berjas Pak Harun tampak
seperti orang jahat yang menyuruh Tole. Twist 1: Pak Harun pemilik lama toko,
bagi roti ke anak jalanan di kolong jembatan. Twist 2: buku catatan membuktikan
Raka kecil dulu pencuri roti yang sama, Pak Harun sengaja membiarkan pintu
terbuka. Raka mencoret utang ("LUNAS."). Sebulan kemudian papan nama jadi
"ROTI HARUN & RAKA"; Tole antar roti. CTA: "Kalau kamu jadi Raka: lapor
polisi atau biarkan pintunya terbuka? Tulis di komentar."

## Tokoh & suara

| Tokoh | Model | Suara | Catatan |
|---|---|---|---|
| Raka dewasa (VO) | `rakabaker` (baru, = raka + celemek) | Miles (`avocado_v2:miles`) | VO Raka dewasa WAJIB suara no. 2 |
| Raka kecil (±10 th, flashback s8b) | `kidraka` | qvd_00173 (`avocado_v2:qvd_00173`) | tanpa dialog (visual saja) |
| Raka remaja (flashback s6b) | `teenraka` | — (tanpa dialog) | menguleni adonan |
| Tole (±8 th) | `tole` (baru) | qvd_00173 | kaos merah kebesaran, skala 0,58 |
| Pak Harun (±70 th) | `harun` (baru) | Heartfelt Boot (`avocado_v2:vd2_r82_rep5k_0294_v068_28k_g5k`) | jas panjang cokelat, topi rajut abu, kumis putih, celemek "HARUN" |
| Sinta (±20 th) | `sinta` (baru) | Aria (`avocado_v2:MAI_01`) | kerudung oranye (rambut bob oranye) |
| Tiga anak jalanan | `murid` / `wulan` / `bagas` | — (tanpa dialog) | duduk di kardus, s7 |

CATATAN: `pakharun` SUDAH ADA dari JAM (kepala panti, rompi rajut) — roti
pakai `harun` agar tidak mengubah jam. Celemek "HARUN" = plane kecil di dada
(pola nameTag pesan), bukan bagian rig.

## Audio (sudah selesai, mix terverifikasi)

- 18 klip TTS, speed 145 (raka_s5 + vo8b 140).
- Total ucapan 55,95 dtk + 17 jeda × 0,15 = 58,50, ekor hening 1,50 dtk.
- Mix `public/audio/11_roti_voice.mp3` tepat **60,00 dtk**, 17/17 jeda bersih.
- Wav copy `11_roti_voice_44100.wav` + final SFX/musik `11_roti_final_audio.wav`
  (peak -1 dBFS, 60,00 dtk; script `kit-raka/make-roti-audio.py`).
- Timing `public/audio/11_roti_timing.txt`; script `kit-raka/make-roti-clips.py`,
  `kit-raka/make-roti-mix.py`, `kit-raka/make-roti-timeline.py`.
- SFX/musik (disintesis): "ting" lonceng tiap roti berpindah tangan (5.5 / 13.0 /
  14.2 / 18.0 / 44.0 / 51.5 / 58.6), dengung oven + jangkrik + "klik" gembok
  batal (s1), siulan tiga ketukan (19.5 / 23.0 terputus / 30.0 / 50.5),
  gema jembatan + air sungai (s5, musik berhenti total), api kaleng berderak
  (s6/s7), piano+string naik penuh s8 (42-49), arpeggio cerah s9.

## Timeline

164 kata, 69 caption. 13 beat: s1 0,00; s2 4,94; s3a 10,05; s3b 12,40;
s4 15,82; s5 20,95; s6a 26,08; s6b 28,40; s7 32,40; s8a 38,20; s8b 42,48;
s9 49,13; s10 56,00. SHOT_START (frame): 0, 148, 302, 372, 475, 629, 782,
852, 972, 1146, 1274, 1474, 1680. `WORDS_REAL` dalam bentuk `[kata, mulai, akhir]` (benar).
VO6 mengalir s6a -> s6b (flashback); VO9 mengalir s9 -> s10 (CTA).

## Ruang

- TOKO (offset x 0, INTERIOR centre [0, 7]): lantai 7×5,5, dinding belakang z 5,
  pintu belakang [-1,5, 5,36] (terbuka sejengkal + celah cahaya kuning),
  oven [1,8, 5,35], meja nampan [0,6, 8,0], counter depan [-1,6, 7,4]
  (mesh HANYA s3a — lihat bawah), papan nama di atas pintu [-1,5, 2,5, 5,34].
- JALAN (offset x -14, TERBUKA): aspal, lampu jalan [-15,6, 7,0], tiang
  listrik [-12,6, 6,2], fasad jauh z 12,5 (TANPA dinding belakang z 5 —
  kamera s4 az 180 ada di sisi -z).
- JEMBATAN (offset x +14, TERBUKA): lantai beton, tiang beton [12,6 / 15,6, 6,2],
  api kaleng [14,8, 7,0], kardus [13,4, 9,0], peti kayu + buku [15,4, 7,4],
  air sungai z 12,5.

## Batasan naskah (wajib)

- Jangan perlihatkan wajah Pak Harun sebelum adegan 6 — s4/s5 hanya punggung
  (kamera az 180, pola penjaga pesan s3b); s6a wajah terlihat pertama kali
  (kamera az 90, pola Ayah pesan s8d).
- Raka TIDAK PERNAH menatap kamera.
- Petunjuk twist: bekas tepung di lengan jas (prop putih kecil di tangan kiri
  Harun, s4), siulan tiga ketukan (SFX), huruf "...RUN" di bawah papan nama
  (tekstur papan, s3b).
- Kilas balik s6b/s8b: TOD golden (sepia lewat grade); Harun muda memakai
  model Harun yang sama (batasan kit — tidak ada model muda terpisah).

## TOD / mood

- TOD: 'indoor' (dapur malam s1/s2/s3b/s10) → 'day' (toko pagi s3a, jalan
  malam s4, jembatan malam s5/s6a/s7/s8a) → 'golden' (kilas balik s6b/s8b,
  toko pagi cerah s9).
- MOOD (night mood 0..1): dapur/jalan/jembatan malam 0,7; toko pagi s3a 0;
  kilas balik + s9 pagi 0,1.
- INTERIOR: hanya toko (centre x 0).

## Gates — perjalanan ke PASS

- Ronde 1 (hard=1939): counter-shop solid menutupi Tole/Raka/piring di
  s2/s8b/s9/s10 padahal mesh counter hanya tampil di s3a → solid counter
  DITARIK dari solids.ts (mesh tetap di s3a). Dinding belakang jalan (z 5)
  menutupi semua subjek s4 (kamera az 180 di sisi -z) → dinding dihapus,
  fasad jauh z 12,5. Aktor di dalam solid meja nampan (Raka s2, kidraka s8b,
  Harun s9) → posisi digeser keluar kotak solid. Arah hadap: ry 0 = menghadap
  +z (kamera default), ry 180 = membelakangi — Sinta s3a, Raka s3b/s6a,
  Harun s7, Tole s4 diperbaiki.
- Ronde 2 (hard=798): Tole s4 terhalang Harun (satu garis x) → Tole x -12,5,
  Harun x -13,6. Tole s9 terhalang Raka → Raka pindah ke [1,8, 8,6].
  CROP s2 (1 frame di cut) → s2 MS jadi WS.
- Ronde 3 (hard=142): kidraka s8b terhalang meja nampan → titik akhir jalur
  digeser ke x -0,5 (di luar kotak meja).
- **PASS (hard=0, waived=0, warnings=77 — MISS s4 x77: "subject raka not in
  staging", artefak checker; Raka terlihat di still s4 — verifikasi visual).**

## Keterbatasan visual yang diketahui (untuk Edrian)

1. **Sandal Tole beda warna** — rig hanya 1 warna sepatu; dipakai biru.
   Kaos merah kebesaran + skala kecil tetap terbaca sebagai Tole.
2. **Celemek mini Tole (s9)** — tidak ada part celemek anak; Tole membawa
   keranjang roti (prop tangan) sebagai penanda ia yang antar roti.
3. **Harun muda di kilas balik (s6b/s8b)** — model Harun yang sama (tua);
   sepia + konteks VO yang membedakan waktu.
4. **Gembok s1** — tidak ada prop gembok; tangan Raka di dekat pintu +
   SFX "klik" + VO yang menyampaikan.
5. **"Ting" lonceng** — lonceng pintu tidak dirender sebagai prop; SFX
   "ting" di tiap perpindahan roti.
6. **Pelukan / membagi roti** — rig tidak punya pose membagi; Harun
   `present` + roti di tangan + anak-anak duduk makan.
7. **Raka kecil s8b berkaos sobek** — sobekan bahu tidak dirender;
   kaos kuning kusam (model kidraka standar).

## File

- `src/videos/11_roti/`: SPEC.md, timeline.ts, takes.ts, look.ts, solids.ts,
  stage.ts, set.tsx, tsconfig.json.
- Karakter baru di `src/engine/chars/charparts.ts`: `tole`, `sinta`, `harun`,
  `rakabaker` (+ SHAPES).
- `public/audio/11_roti_voice.mp3` (60,00 dtk), `11_roti_voice_44100.wav`,
  `11_roti_final_audio.wav`, `11_roti_timing.txt`, klip di `public/audio/clips/11_*.mp3`.
- Script: `kit-raka/make-roti-clips.py`, `kit-raka/make-roti-mix.py`,
  `kit-raka/make-roti-timeline.py`, `kit-raka/make-roti-audio.py`.
- Stills: `kit-raka/out/roti/stills/`, contact sheets `kit-raka/out/roti/`.
- Preview: `kit-raka/out/roti/previews/`.
- Render: `kit-raka/render-roti-chunks.sh`.
