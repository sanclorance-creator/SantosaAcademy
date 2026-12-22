# Clorance

Portofolio Panggah Santosa. Sebuah rumah Jepang digambar dua dimensi, dan tiap ruang di dalamnya membuka satu proyek.

Alamat: <https://santosaacademy.online/>

![Tampak depan](gambar/og.jpg)

## Isi folder

| Berkas | Isinya |
|---|---|
| `index.html` | Halaman utama: depan rumah, empat ruang, Tentang |
| `cv.html` | CV satu halaman A4, bisa disimpan sebagai PDF |
| `gaya.css` | Warna, huruf, dan tata letak |
| `rumah.js` | Animasi masuk dan keluar, membuka ruang, ganti bahasa |
| `gambar/` | Semua gambar (WebP) dan `og.jpg` untuk pratinjau tautan |
| `huruf/` | Shippori Antique, lisensi SIL OFL |
| `CNAME` | Nama domain yang dipakai GitHub Pages |

Tidak ada pustaka dan tidak ada langkah build. Ubah berkasnya, simpan, lalu push.

## Mengubah isi

**Teks.** Setiap kalimat ditulis dua kali, `lang="id"` dan `lang="en"`. Ubah keduanya.

**Proyek.** Tiap ruang adalah satu `<article class="ruang">` di `index.html`. Tautannya ada di dalam `<h3>`. Gambar layarnya `gambar/karya1.webp` sampai `karya4.webp`; ganti dengan gambar baru yang perbandingan ukurannya sama.

**Domain.** Ganti isi `CNAME`, lalu cari `santosaacademy.online` di `index.html` dan `cv.html` dan ganti juga di sana.

**Alamat email.** Ada di `index.html` (bagian Tentang) dan `cv.html` (bagian atas).

**Setelah mengubah `gaya.css` atau `rumah.js`.** Naikkan angka `?v=3` di `index.html` dan `cv.html` (menjadi `?v=4`, dan seterusnya). Tanpa itu, orang yang pernah membuka situs ini masih memakai berkas lama yang tersimpan di browsernya.

## Mencoba di laptop

Klik dua kali `index.html`, atau jalankan `python -m http.server 8000` di folder ini dan buka `http://localhost:8000`.

## Gambar rumah

Tampak depan, lorong, pagar, dan keempat ruang diturunkan dari model [Rumah Jepang 3D](https://github.com/sanclorance-creator/rumah-jepang-3d), lalu diwarnai ulang dengan satu tinta nila dan cahaya lampu kuning.

## Versi lama

Situs Santosa Workshop Academy disimpan di cabang `santosa-academy-lama`.
