# santosaacademy.online

| Alamat | Isinya | Sumbernya |
|---|---|---|
| `/` | Situs jualan Belajar Data & HR (Santosa Academy) | dibangun dari repo `belajar-data-hr`, folder `jualan/` |
| `/clorance/` | Porto dan CV Panggah Santosa | di repo ini |

**Jangan mengedit atau menimpa file di halaman depan dari sini.** Semua file situs jualan tercatat di `.situs-jualan.txt` dan ditulis ulang tiap kali dipasang. Yang diubah sumbernya di `belajar-data-hr` (cabang `sepuluh-petak`), lalu `python sumber/pasang_jualan.py <folder repo ini>`. Porto baru dipasang di `/clorance/`, bukan di halaman depan.

## Porto Clorance

- `clorance/index.html`: isi halaman dan gambar daun maple (SVG)
- `clorance/cv.html`, `clorance/cv-en.html`: CV Indonesia dan Inggris, beserta PDF-nya (`CV-Panggah-Santosa*.pdf`)
- `clorance/gaya.css`: warna, huruf, tata letak, dan tampilan cetak CV
- `clorance/porto.js`: huruf judul yang merapikan diri dan daun yang berputar saat digulir
- `clorance/gambar/`, `clorance/huruf/`: gambar proyek dan huruf (lisensi OFL)
- `cv.html`, `cv-en.html`, dan dua PDF di folder utama: supaya link CV yang sudah terlanjur dikirim tetap terbuka. PDF-nya salinan dari `clorance/`

- `contoh/nadia/`, `contoh/dimas/`: contoh website portofolio untuk jualan. Orang dan datanya fiktif, tidak ditautkan dari porto

- `coba/`: percobaan porto versi gelap (sumbernya di cabang `porto-elyse`), dibuka lewat https://santosaacademy.online/coba/ dan tidak ditautkan dari mana pun

Setelah mengubah `gaya.css` atau `porto.js`, naikkan angka `?v=` di semua halaman supaya pengunjung lama mendapat versi baru.
Kalau isi CV berubah, simpan ulang PDF-nya dari halaman CV (Cetak, lalu Simpan sebagai PDF).

Versi lama tersimpan di cabang:

- `clorance-maple-dahan`: dahan maple, warna hangat (25 Desember 2026)
- `clorance-rumah-jepang`: portofolio rumah Jepang 2D (Desember 2026)
- `santosa-academy-lama`: situs Santosa Academy
