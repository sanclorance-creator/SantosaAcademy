# santosaacademy.online

| Alamat | Isinya | Sumbernya |
|---|---|---|
| `/` | Situs jualan Belajar Data & HR (Santosa Academy) | dibangun dari repo `belajar-data-hr`, folder `jualan/` |
| `/clorance/` | Porto dan CV Panggah Santosa | di repo ini |

**Jangan mengedit atau menimpa file di halaman depan dari sini.** Semua file situs jualan tercatat di `.situs-jualan.txt` dan ditulis ulang tiap kali dipasang. Yang diubah sumbernya di `belajar-data-hr` (cabang `sepuluh-petak`), lalu `python sumber/pasang_jualan.py <folder repo ini>`. Porto baru dipasang di `/clorance/`, bukan di halaman depan.

## Porto Clorance

- `clorance/index.html`: isi halaman, dengan Santosa Academy sebagai karya utama
- `clorance/cv.html`, `clorance/cv-en.html`: CV Indonesia dan Inggris, beserta PDF-nya (`CV-Panggah-Santosa*.pdf`)
- `clorance/gaya.css`, `clorance/cv.css`: warna, huruf, dan tata letak porto; tampilan layar dan cetak CV
- `clorance/porto.js`: nama yang berganti dan batu yang diasah saat digulir, sepuluh batu, dan senternya. Angka tiap bidang ada di daftar `B`
- `clorance/galaksi/`: semua karya sebagai galaksi. Isinya dibaca dari daftar `#karya` di `index.html`; satu `<li>` jadi satu planet, `data-sudut` tempatnya (0 depan, 90 kanan, 180 belakang, 270 kiri)
- `clorance/gambar/batu/`: salinan dari `assets/batu/`. `clorance/huruf/`: Marcellus dan Gantari (lisensi OFL)
- `clorance/ikon.svg`: ikon daun lama, masih dipakai dua contoh di `contoh/`
- `cv.html`, `cv-en.html`, dan dua PDF di folder utama: supaya link CV yang sudah terlanjur dikirim tetap terbuka. PDF-nya salinan dari `clorance/`

- `contoh/nadia/`, `contoh/dimas/`: contoh website portofolio untuk jualan. Orang dan datanya fiktif, tidak ditautkan dari porto


Setelah mengubah `gaya.css`, `cv.css`, atau `porto.js`, naikkan angka `?v=` di semua halaman supaya pengunjung lama mendapat versi baru.
Kalau isi CV berubah, simpan ulang PDF-nya dari halaman CV (Cetak, lalu Simpan sebagai PDF).

Versi lama tersimpan di cabang:

- `porto-merah`: hitam, putih, merah (sampai 31 Desember 2026)
- `clorance-maple-dahan`: dahan maple, warna hangat (25 Desember 2026)
- `clorance-rumah-jepang`: portofolio rumah Jepang 2D (Desember 2026)
- `santosa-academy-lama`: situs Santosa Academy
