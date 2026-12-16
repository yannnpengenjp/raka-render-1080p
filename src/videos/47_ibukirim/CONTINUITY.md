# LEMBAR KONTINUITAS — 47_ibukirim (perbaikan v3, 16 Des 2026)

Keluhan Edrian: "pas hape ibu lu taro tiba-tiba ada hape ibu lagi di tangan
1 nya" — kontinuitas prop/aksi antar-beat. Lembar ini ditulis SEBELUM render
dan jadi acuan kode set.tsx/stage.ts. Naskah/dialog/VO tidak diubah.

## Aturan prop (berlaku semua adegan)

- Tiga HP fisik dibedakan warna casing supaya penonton bisa melacak:
  **HP Raka = casing hijau**, **HP Ibu = casing ungu-pink**,
  **HP Ayah = casing biru** (akun Ibu ada di HP Ayah, terungkap s7).
- **HP Raka selalu di tangan kanan Raka** (s1–s5, s10). Tidak pernah pindah
  tangan. HP Ibu di tangan kiri Raka (s1–s2) atau beristirahat di nakas
  kanan (s3–s6). HP Ayah selalu di tangan Ayah (s6–s10).
- Layar HP kecil punya 3 status yang berubah hanya pada kata pemicu:
  mati (gelap) / idle (jam 03.03, tanpa nominal) / notifikasi (Rp3.030).
  Nominal TIDAK tampil di HP kecil sebelum kata notifikasi diucapkan.
- Kartu layar raksasa = zoom layar HP yang aktif: muncul membesar DARI
  posisi HP fisiknya pada kata pemicu, bukan melayang tiba-tiba. Ganti isi
  kartu (catatan muncul) terjadi di tempat, tanpa zoom ulang.
- Setiap perpindahan prop punya aksi terlihat: diambil (bergerak dari nakas
  ke tangan), dimatikan (layar gelap pada kata "kumatikan"), ditaruh
  (bergerak ke nakas dan TETAP terlihat di sana), menyala (pada kata
  "masuk"/"kirim"). Tidak ada prop teleport/dobel/hilang-muncul.
- Furnitur kamar tetap: jendela+bulan kiri, poster kanan, jam dinding kiri
  (posisi sama s1–s6, penekanan membesar halus bukan pop), nakas+lampu
  kanan (s2–s5). Kasur hanya saat ada yang tidur (s1 Ibu, s6 Raka).

## Tabel per adegan/beat

lf = frame lokal adegan (30 fps). "Kartu" = kartu layar raksasa (zoom).

| Adegan | HP Raka (hijau, tgn kanan) | HP Ibu (ungu-pink) | HP Ayah (biru) | Prop lain | Karakter | Kartu/elemen layar |
|---|---|---|---|---|---|---|
| s1 lf0–48 | tangan kanan, idle 03.03 | tangan kiri Raka, idle (nyala jam) | — | jam dinding, kasur | Raka kaget kiri; Ibu tidur kanan-bawah mata tertutup | belum ada kartu; chip IBU dekat Ibu tidur lf41 |
| s1 lf49+ | notifikasi Rp3.030 (kata "mengirim uang") | tetap tangan kiri, idle | — | sama | sama | kartu TRANSFER MASUK zoom dari HP Raka lf49; judul lf74; Zzz lf131 |
| s2 (malam sama) | tangan kanan, idle→notif lf9 (kata "tiga ribu") | tetap tangan kiri, idle (tidak hilang) | — | jam, nakas+lampu | Raka sendiri, menoleh jam lf136 | kartu zoom dari HP Raka lf9; catatan lf91; jam membesar halus lf136 |
| s3 (besoknya) | tangan kanan, idle→notif lf35 ("uang itu datang") | beristirahat idle di nakas kanan (terlihat) | — | piring kosong besar di meja rendah sejak awal; jam; nakas | Raka duduk lelah | kartu zoom lf35; catatan lf77; piring membesar halus lf146 ("belum makan") |
| s4 | tangan kanan, layar chat→notif lf38 ("notifikasi") | tetap di nakas, idle | — | jam, nakas+lampu | Raka berdiri cemas | kartu chat zoom lf8; banner transfer menimpa lf38; catatan lf68 |
| s5 lf0–22 | tangan kanan, idle gelap-tenang | DIAMBIL Raka dari nakas ke tangan kiri (aksi terlihat, "Malam berikutnya") | — | jam, nakas+lampu | Raka menatap HP Ibu | belum ada kartu |
| s5 lf44 | tetap tangan kanan idle | DIMATIKAN di tangan kiri tepat kata "kumatikan" (layar gelap) | — | sama | sama | — |
| s5 lf50–80 | tetap tangan kanan idle | DITARUH kembali jauh di nakas kanan, tetap terlihat mati sesudahnya | — | sama | gaze mengikuti HP Ibu lalu ke HP sendiri | — |
| s5 lf89+ | MENYALA notifikasi tepat kata "masuk" | tetap di nakas, mati, terlihat (tidak kembali ke tangan) | — | sama | Raka kaget menatap HP sendiri | kartu zoom dari HP Raka lf89; catatan lf111 |
| s6 | beristirahat idle di nakas kecil samping kasur | beristirahat mati di nakas yang sama | di tangan Ayah, idle, ikut berjalan masuk | kasur, pintu dapur, jam | Raka pura-pura tidur mata terbuka; Ayah masuk dari pintu lf57 ("dengar langkah"), cahaya pintu menyala lf57 | jam membesar halus lf114 ("jam tiga lewat tiga") |
| s7 dapur | tertinggal di kamar (tangan Raka kosong — konsisten s6) | di kamar | tangan Ayah, akun Ibu terungkap lf48 ("akunnya") | kusen pintu di belakang Raka | Raka di pintu kaget; Ayah bicara | kartu AKUN IBU zoom dari HP Ayah lf48; chip AYAH lf48; judul lf161 |
| s8 dapur | — | — | tangan Ayah diturunkan di samping gelas teh (terlihat, tidak hilang) | gelas teh besar + uap di meja sejak awal | Ayah+Raka duduk berhadapan | tanpa kartu/sign |
| s9 dapur | — | — | diangkat Ayah dari posisi turun ke depan (aksi lf0–18) | — | Ayah tersenyum, Raka paham | kartu nominal sejak lf0 (lanjutan s8); "= 03.03" lf41 ("lahir"); judul lf185 |
| s10 lf0–26 | DIAMBIL naik ke tangan kanan lf0–20 (dari bawah frame), kirim lf26 ("kirim") | — | tangan Ayah diturunkan, idle | — | Raka+Ayah berdiri | kartu KIRIM BALIK zoom dari HP Raka lf26 |
| s10 lf62+ | tangan kanan, terkirim | — | MENYALA lf62 (catatan "sudah makan" masuk ke HP Ayah) | — | peluk lf75–92: kedua HP diturunkan ke samping, tetap terlihat tidak terpotong | kartu catatan lf62; CTA besar bertahap lf92/137/157 |

## Transisi antar-adegan (ellipsis yang sah vs yang diperbaiki)

- s1→s2 malam yang sama: kedua HP tetap di tangan yang sama. (Dulu HP Ibu
  hilang di s2.)
- s2→s3 "besoknya": HP Ibu kini di nakas (malam lain, posisi istirahat yang
  sama dipakai s3–s6). HP Raka tetap tangan kanan. (Dulu s3 tidak ada HP
  fisik sama sekali, kartu melayang.)
- s4→s5 "malam berikutnya": HP Ibu diambil dari nakas secara terlihat.
  (Dulu HP Ibu tiba-tiba di tangan kanan — posisi HP Raka sebelumnya — dan
  HP Raka pindah ke tangan kiri terpotong frame; sesudah ditaruh HP Ibu
  rebah datar tak terlihat lalu HP lain menyala terpotong di tepi kiri:
  terbaca "HP Ibu muncul lagi di tangan satunya". Ini keluhan Edrian.)
- s5→s6: kedua HP beristirahat di nakas samping kasur saat Raka pura tidur.
- s6→s7: Ayah sudah memegang HP-nya sejak berjalan di s6, jadi s7 bukan
  HP muncul tiba-tiba. HP Raka tertinggal di kamar (tangan kosong s7–s9).
- s7→s8→s9: HP Ayah tidak pernah hilang; diturunkan di s8, diangkat s9.
  (Dulu hilang di s8, muncul lagi s9.)
- s9→s10: HP Raka diambil naik terlihat lf0–20 sebelum kata "kirim".
  (Dulu langsung ada di tangan + HP Ayah terpotong di tepi kanan saat CTA.)

## Beat naskah yang ambigu secara visual (dicatat, naskah tidak diubah)

- s1: Ibu tidur "di sebelahku" tetapi Raka duduk/berdiri di samping kasur,
  bukan ikut berbaring — rig tidak punya pose berbaring untuk Raka sambil
  memegang dua HP. Terbaca sebagai Raka terjaga di samping Ibu tidur.
- s6: "pura-pura tidur" — rig hanya bisa duduk bersandar berselimut mata
  terbuka, bukan berbaring penuh.
- s10: pelukan = berdampingan rapat + lengan present; rig tidak punya pose
  peluk penuh. HP diturunkan supaya tidak menghalangi.
- Kartu layar raksasa adalah konvensi zoom layar (gaya referensi: satu prop
  raksasa terbaca), kini diikat visual ke HP fisiknya lewat animasi zoom.
