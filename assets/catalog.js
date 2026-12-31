// Dibuat otomatis oleh sumber/bangun.py dari sumber/kurikulum.py. Jangan diedit langsung.
// Urutan PAGES, QUIZZES, dan UJIAN dipakai Kunci Progres: isi baru hanya boleh ditambah di akhir.
export const PAGES = [
  {"slug": "00-mulai-di-sini", "jalur": "", "level": 0, "nomor": 0, "code": "Panduan", "title": "Cara main", "minutes": 12, "bisa": []},
  {"slug": "da-01-apa-itu-data-analyst", "jalur": "ed", "level": 1, "nomor": 1, "code": "EDA 1.1", "title": "Apa itu data analyst", "minutes": 45, "bisa": ["Menjelaskan kerja data analyst dengan bahasa sederhana", "Membedakan empat jenis analisis", "Mengubah pertanyaan kabur jadi pertanyaan yang bisa dihitung"]},
  {"slug": "da-02-excel-fondasi", "jalur": "da", "level": 1, "nomor": 1, "code": "Excel 1.1", "title": "Fondasi Excel", "minutes": 120, "bisa": ["Menyusun data jadi Excel Table yang rapi", "Mengunci sel dengan tanda dolar secara tepat", "Membaca arti pesan error Excel"]},
  {"slug": "da-03-excel-rumus-inti", "jalur": "da", "level": 1, "nomor": 2, "code": "Excel 1.2", "title": "Rumus inti", "minutes": 150, "bisa": ["Menghitung dengan COUNTIFS, SUMIFS, dan AVERAGEIFS", "Membuat tabel ringkasan dengan satu rumus", "Menulis logika IF bertingkat tanpa bingung"]},
  {"slug": "da-04-excel-lookup-tanggal-teks", "jalur": "da", "level": 2, "nomor": 1, "code": "Excel 2.1", "title": "Lookup, tanggal, teks", "minutes": 180, "bisa": ["Mengambil data antartabel dengan VLOOKUP dan INDEX MATCH", "Menghitung usia dan masa kerja", "Memecah dan menggabungkan teks"]},
  {"slug": "da-05-excel-data-cleaning", "jalur": "da", "level": 2, "nomor": 2, "code": "Excel 2.2", "title": "Data cleaning", "minutes": 180, "bisa": ["Menemukan duplikat, spasi liar, dan format campur", "Menstandarkan kategori dengan tabel pemetaan", "Mencatat perubahan supaya bisa diperiksa orang lain"]},
  {"slug": "da-06-excel-pivottable", "jalur": "da", "level": 2, "nomor": 3, "code": "Excel 2.3", "title": "PivotTable", "minutes": 150, "bisa": ["Meringkas ribuan baris tanpa rumus", "Menampilkan persentase dan kelompok umur", "Menghitung turnover rate dengan benar"]},
  {"slug": "da-07-excel-visualisasi-dashboard", "jalur": "da", "level": 3, "nomor": 1, "code": "Excel 3.1", "title": "Visualisasi & dashboard", "minutes": 180, "bisa": ["Memilih grafik dari pertanyaannya", "Merancang dashboard satu halaman", "Mengenali grafik yang menipu"]},
  {"slug": "da-08-statistik-untuk-analis", "jalur": "st", "level": 2, "nomor": 1, "code": "Statistik 2.1", "title": "Uji statistik di Excel", "minutes": 180, "bisa": ["Membaca mean, median, dan simpangan baku", "Menguji beda dua kelompok dengan T.TEST", "Melaporkan effect size, bukan cuma p-value"]},
  {"slug": "da-09-langkah-berikutnya", "jalur": "ed", "level": 2, "nomor": 6, "code": "EDA 2.6", "title": "Dari angka ke keputusan", "minutes": 80, "bisa": ["Membedah masalah bisnis jadi pohon pertanyaan", "Merancang dan membaca uji A/B", "Menulis rekomendasi satu halaman"]},
  {"slug": "hr-01-peta-dunia-hr", "jalur": "hr", "level": 1, "nomor": 1, "code": "HR 1.1", "title": "Peta dunia HR", "minutes": 50, "bisa": ["Menjelaskan fungsi-fungsi di dalam HR", "Mengikuti siklus hidup karyawan", "Tahu siapa yang boleh menafsirkan psikotes"]},
  {"slug": "hr-02-rekrutmen-dan-seleksi", "jalur": "hr", "level": 1, "nomor": 2, "code": "HR 1.2", "title": "Rekrutmen & seleksi", "minutes": 75, "bisa": ["Memilih metode seleksi yang terbukti", "Menjalankan wawancara terstruktur", "Menghitung metrik rekrutmen"]},
  {"slug": "hr-03-onboarding-dan-pengembangan", "jalur": "hr", "level": 1, "nomor": 3, "code": "HR 1.3", "title": "Onboarding & pengembangan", "minutes": 70, "bisa": ["Menyusun rencana 30-60-90 hari", "Menganalisis kebutuhan pelatihan", "Mengukur dampak pelatihan"]},
  {"slug": "hr-04-manajemen-kinerja", "jalur": "hr", "level": 2, "nomor": 1, "code": "HR 2.1", "title": "Manajemen kinerja", "minutes": 70, "bisa": ["Menulis KPI yang bisa diukur", "Memberi umpan balik dengan model SBI", "Mengenali bias penilai di data"]},
  {"slug": "hr-05-kompensasi-dan-aturan-ketenagakerjaan", "jalur": "hr", "level": 2, "nomor": 2, "code": "HR 2.2", "title": "Gaji & aturan kerja", "minutes": 90, "bisa": ["Menyusun rentang gaji dan compa-ratio", "Menerapkan UU 27/2026 untuk kontrak, lembur, dan cuti", "Menghitung THR dan pesangon"]},
  {"slug": "hr-06-engagement-dan-hubungan-karyawan", "jalur": "hr", "level": 2, "nomor": 3, "code": "HR 2.3", "title": "Engagement & hubungan karyawan", "minutes": 75, "bisa": ["Merancang survei yang jujur", "Membaca eNPS dan tanda burnout", "Menangani pelanggaran sesuai prosedur"]},
  {"slug": "hr-07-people-analytics", "jalur": "hr", "level": 3, "nomor": 3, "code": "HR 3.3", "title": "People analytics: studi kasus", "minutes": 130, "bisa": ["Memecah masalah turnover jadi pertanyaan", "Menggabungkan tiga sumber bukti", "Menjaga etika data karyawan"]},
  {"slug": "hr-08-karier-dan-portofolio", "jalur": "hr", "level": 4, "nomor": 4, "code": "HR 4.4", "title": "Karier & portofolio", "minutes": 75, "bisa": ["Menyusun portofolio dari proyek di situs ini", "Menulis CV yang lolos penyaringan", "Menjawab wawancara dengan cerita STAR"]},
  {"slug": "kunci-jawaban", "jalur": "", "level": 0, "nomor": 0, "code": "Kunci", "title": "Kunci jawaban", "minutes": 0, "bisa": []},
  {"slug": "sq-01-mengambil-data", "jalur": "sq", "level": 1, "nomor": 1, "code": "SQL 1.1", "title": "Mengambil data", "minutes": 70, "bisa": ["Mengambil kolom dan baris dengan SELECT dan WHERE", "Menggabungkan syarat dengan AND, OR, dan kurung", "Menangani NULL tanpa salah hitung"]},
  {"slug": "sq-02-meringkas-data", "jalur": "sq", "level": 1, "nomor": 2, "code": "SQL 1.2", "title": "Meringkas data", "minutes": 75, "bisa": ["Meringkas per kelompok dengan GROUP BY", "Menyaring ringkasan dengan HAVING", "Membuat kategori dengan CASE WHEN"]},
  {"slug": "sq-03-menggabungkan-tabel", "jalur": "sq", "level": 2, "nomor": 1, "code": "SQL 2.1", "title": "Menggabungkan tabel", "minutes": 80, "bisa": ["Memilih antara JOIN dan LEFT JOIN", "Mencari data yang tidak punya pasangan", "Menghindari baris yang berlipat ganda"]},
  {"slug": "sq-04-query-bertingkat", "jalur": "sq", "level": 3, "nomor": 1, "code": "SQL 3.1", "title": "Query bertingkat & studi kasus", "minutes": 90, "bisa": ["Memecah query panjang dengan WITH", "Membuat peringkat dalam kelompok", "Menjawab kasus turnover dari awal sampai kesimpulan"]},
  {"slug": "py-01-dasar-python", "jalur": "py", "level": 1, "nomor": 1, "code": "Python 1.1", "title": "Dasar Python", "minutes": 80, "bisa": ["Menyimpan nilai di variabel, list, dan dict", "Mengulang pekerjaan dengan for", "Menulis fungsi pertama"]},
  {"slug": "py-02-pandas", "jalur": "py", "level": 1, "nomor": 3, "code": "Python 1.3", "title": "Mengenal pandas", "minutes": 80, "bisa": ["Membuka file Excel dan CSV", "Memilih kolom dan menyaring baris", "Membuat kolom baru dari kolom lama"]},
  {"slug": "py-03-meringkas-dan-membersihkan", "jalur": "py", "level": 2, "nomor": 1, "code": "Python 2.1", "title": "Meringkas & membersihkan", "minutes": 95, "bisa": ["Meringkas dengan groupby dan pivot_table", "Menggabungkan tabel dengan merge", "Membereskan data kotor langkah demi langkah"]},
  {"slug": "py-04-grafik-dan-statistik", "jalur": "py", "level": 2, "nomor": 3, "code": "Python 2.3", "title": "Grafik & laporan", "minutes": 90, "bisa": ["Membuat grafik batang, histogram, dan sebar", "Memberi judul yang menyampaikan temuan", "Menyusun laporan bulanan otomatis"]},
  {"slug": "da-10-power-query", "jalur": "da", "level": 3, "nomor": 2, "code": "Excel 3.2", "title": "Power Query", "minutes": 150, "bisa": ["Menggabungkan banyak file sekaligus", "Mengubah tabel melebar jadi memanjang", "Memperbarui laporan bulanan dengan sekali klik"]},
  {"slug": "da-11-model-data-dan-dax", "jalur": "da", "level": 4, "nomor": 1, "code": "Excel 4.1", "title": "Model data & DAX", "minutes": 180, "bisa": ["Menghubungkan tabel lewat relasi", "Menulis measure dengan CALCULATE", "Membandingkan angka antarperiode"]},
  {"slug": "da-12-skenario-dan-peramalan", "jalur": "da", "level": 4, "nomor": 2, "code": "Excel 4.2", "title": "Skenario & peramalan", "minutes": 150, "bisa": ["Menghitung skenario dengan Data Table dan Goal Seek", "Mencari pilihan terbaik dengan Solver", "Meramal dan mengukur kesalahan ramalan"]},
  {"slug": "sq-05-teks-tanggal-kosong", "jalur": "sq", "level": 1, "nomor": 3, "code": "SQL 1.3", "title": "Teks, tanggal, nilai kosong", "minutes": 75, "bisa": ["Membersihkan teks dengan TRIM, UPPER, dan REPLACE", "Menghitung umur dan selisih hari", "Mengisi nilai kosong dengan COALESCE"]},
  {"slug": "sq-06-subquery-dan-himpunan", "jalur": "sq", "level": 2, "nomor": 2, "code": "SQL 2.2", "title": "Subquery & himpunan", "minutes": 75, "bisa": ["Menyaring dengan IN, EXISTS, dan NOT EXISTS", "Menumpuk hasil dengan UNION ALL", "Menghubungkan tabel dengan dirinya sendiri"]},
  {"slug": "sq-07-merancang-tabel", "jalur": "sq", "level": 2, "nomor": 3, "code": "SQL 2.3", "title": "Merancang tabel", "minutes": 85, "bisa": ["Membuat tabel dengan kunci dan aturan", "Menambah, mengubah, dan menghapus baris dengan aman", "Memecah tabel supaya tidak berulang"]},
  {"slug": "sq-08-window-function", "jalur": "sq", "level": 3, "nomor": 2, "code": "SQL 3.2", "title": "Window function", "minutes": 90, "bisa": ["Menghitung total berjalan dan rata-rata bergerak", "Membandingkan dengan baris sebelumnya memakai LAG", "Mengambil baris terbaik tiap kelompok"]},
  {"slug": "sq-09-kohort-dan-funnel", "jalur": "sq", "level": 3, "nomor": 3, "code": "SQL 3.3", "title": "Kohort, funnel, dan tren", "minutes": 90, "bisa": ["Membuat tabel retensi per angkatan", "Menghitung konversi tiap tahap funnel", "Mengisi bulan yang kosong supaya tren jujur"]},
  {"slug": "sq-10-query-cepat", "jalur": "sq", "level": 4, "nomor": 1, "code": "SQL 4.1", "title": "Query cepat", "minutes": 85, "bisa": ["Membaca EXPLAIN QUERY PLAN", "Memilih kolom yang pantas diberi indeks", "Menulis ulang query yang lambat"]},
  {"slug": "sq-11-model-dan-kualitas-data", "jalur": "sq", "level": 4, "nomor": 2, "code": "SQL 4.2", "title": "Model & kualitas data", "minutes": 95, "bisa": ["Merancang tabel fakta dan dimensi", "Membuat view untuk definisi metrik", "Menulis tes kualitas data"]},
  {"slug": "sq-12-kasus-senior", "jalur": "sq", "level": 4, "nomor": 4, "code": "SQL 4.4", "title": "Kasus lanjutan & wawancara", "minutes": 110, "bisa": ["Memecahkan soal gaps and islands", "Menelusuri struktur atasan dengan rekursi", "Menjelaskan jawaban sambil berpikir di wawancara"]},
  {"slug": "py-05-logika-fungsi-error", "jalur": "py", "level": 1, "nomor": 2, "code": "Python 1.2", "title": "Logika, fungsi, dan error", "minutes": 80, "bisa": ["Menulis list comprehension", "Membaca dan menulis file", "Menangani error dengan try dan except"]},
  {"slug": "py-06-tanggal-dan-teks", "jalur": "py", "level": 2, "nomor": 2, "code": "Python 2.2", "title": "Tanggal & teks", "minutes": 80, "bisa": ["Mengolah tanggal dengan .dt dan resample", "Mencari pola teks dengan regex", "Mengubah bentuk tabel dengan melt dan pivot"]},
  {"slug": "py-07-uji-hipotesis-dan-regresi", "jalur": "st", "level": 2, "nomor": 2, "code": "Statistik 2.2", "title": "Uji hipotesis & regresi di Python", "minutes": 100, "bisa": ["Memilih uji statistik yang tepat", "Melaporkan selang kepercayaan dan effect size", "Membaca hasil regresi"]},
  {"slug": "py-08-sql-api-json", "jalur": "py", "level": 3, "nomor": 1, "code": "Python 3.1", "title": "SQL, API, dan JSON", "minutes": 85, "bisa": ["Menjalankan SQL dari Python", "Mengambil data dari API", "Meratakan JSON jadi tabel"]},
  {"slug": "py-09-laporan-otomatis", "jalur": "py", "level": 3, "nomor": 2, "code": "Python 3.2", "title": "Laporan yang jalan sendiri", "minutes": 90, "bisa": ["Mengolah satu folder berisi banyak file", "Membuat Excel berformat dari Python", "Menjadwalkan skrip di Windows"]},
  {"slug": "py-10-machine-learning", "jalur": "py", "level": 4, "nomor": 1, "code": "Python 4.1", "title": "Machine learning", "minutes": 120, "bisa": ["Membagi data latih dan data uji", "Menilai model dengan recall dan precision", "Mengenali model yang bocor dan tidak adil"]},
  {"slug": "py-11-kode-yang-bisa-dipercaya", "jalur": "py", "level": 4, "nomor": 3, "code": "Python 4.3", "title": "Kode yang bisa dipercaya", "minutes": 95, "bisa": ["Menyusun proyek dan lingkungan Python", "Menulis tes otomatis dengan pytest", "Menyimpan riwayat kerja dengan Git"]},
  {"slug": "py-12-proyek-akhir", "jalur": "py", "level": 4, "nomor": 4, "code": "Python 4.4", "title": "Proyek akhir", "minutes": 180, "bisa": ["Membangun alur data dari mentah sampai laporan", "Membuat aplikasi data dengan Streamlit", "Menulis README yang meyakinkan perekrut"]},
  {"slug": "hr-09-analisis-jabatan", "jalur": "hr", "level": 3, "nomor": 1, "code": "HR 3.1", "title": "Analisis jabatan & kompetensi", "minutes": 85, "bisa": ["Mewawancarai pemegang jabatan", "Menulis uraian dan spesifikasi jabatan", "Menilai bobot jabatan dengan sistem poin"]},
  {"slug": "hr-10-payroll", "jalur": "hr", "level": 3, "nomor": 2, "code": "HR 3.2", "title": "Payroll dari absensi ke gaji", "minutes": 95, "bisa": ["Menghitung lembur, BPJS, dan PPh 21", "Membuat slip gaji di Excel", "Memeriksa payroll sebelum dibayar"]},
  {"slug": "hr-11-perencanaan-tenaga-kerja", "jalur": "hr", "level": 4, "nomor": 1, "code": "HR 4.1", "title": "Perencanaan tenaga kerja", "minutes": 95, "bisa": ["Meramal kebutuhan orang tahun depan", "Menghitung anggaran headcount", "Menyiapkan skenario perekrutan"]},
  {"slug": "hr-12-desain-organisasi", "jalur": "hr", "level": 4, "nomor": 2, "code": "HR 4.2", "title": "Desain organisasi & perubahan", "minutes": 90, "bisa": ["Memilih struktur sesuai strategi", "Memimpin perubahan tanpa bikin panik", "Mengukur kerja HR dengan scorecard"]},
  {"slug": "pb-01-laporan-pertama", "jalur": "pb", "level": 1, "nomor": 1, "code": "Power BI 1.1", "title": "Laporan pertama", "minutes": 90, "bisa": ["Memuat file CSV ke Power BI Desktop", "Membuat tiga visual dan satu slicer", "Mengenali kelima tampilan di sisi kiri"]},
  {"slug": "pb-02-membersihkan-di-power-query", "jalur": "pb", "level": 1, "nomor": 2, "code": "Power BI 1.2", "title": "Membersihkan di Power Query", "minutes": 130, "bisa": ["Memeriksa mutu kolom sebelum memakainya", "Membaca tanggal Indonesia tanpa tertukar", "Membuat langkah yang bisa diulang bulan depan"]},
  {"slug": "pb-03-visual-yang-tepat", "jalur": "pb", "level": 1, "nomor": 3, "code": "Power BI 1.3", "title": "Visual yang tepat", "minutes": 110, "bisa": ["Memilih visual dari pertanyaannya", "Menulis judul yang berisi temuan", "Memakai warna hanya untuk arti"]},
  {"slug": "pb-04-model-bintang", "jalur": "pb", "level": 2, "nomor": 1, "code": "Power BI 2.1", "title": "Model bintang", "minutes": 130, "bisa": ["Menghubungkan tujuh tabel dengan arah saringan yang benar", "Membuat tabel kalender", "Mencegah angka berlipat ganda"]},
  {"slug": "pb-05-measure-pertama", "jalur": "pb", "level": 2, "nomor": 2, "code": "Power BI 2.2", "title": "Measure pertama", "minutes": 150, "bisa": ["Membedakan measure dan kolom hitungan", "Menulis penjualan, laba, dan margin yang bisa dipakai di mana saja", "Mencocokkan measure dengan angka aslinya"]},
  {"slug": "pb-06-laporan-yang-bisa-ditelusuri", "jalur": "pb", "level": 2, "nomor": 3, "code": "Power BI 2.3", "title": "Laporan yang bisa ditelusuri", "minutes": 120, "bisa": ["Mengatur slicer dan interaksi antarvisual", "Membuat halaman rincian dengan drillthrough", "Memakai bookmark dan tooltip secukupnya"]},
  {"slug": "pb-07-calculate-dan-konteks", "jalur": "pb", "level": 3, "nomor": 1, "code": "Power BI 3.1", "title": "CALCULATE dan konteks", "minutes": 170, "bisa": ["Menebak hasil measure sebelum menjalankannya", "Menghitung persen dari total dengan benar", "Menulis measure panjang yang mudah dibaca dengan VAR"]},
  {"slug": "pb-08-membandingkan-waktu", "jalur": "pb", "level": 3, "nomor": 2, "code": "Power BI 3.2", "title": "Membandingkan waktu", "minutes": 150, "bisa": ["Membandingkan dengan tahun lalu secara adil", "Menghitung akumulasi dan rata-rata bergerak", "Menangani bulan yang belum selesai"]},
  {"slug": "pb-09-satu-layar-lima-detik", "jalur": "pb", "level": 3, "nomor": 3, "code": "Power BI 3.3", "title": "Satu layar, lima detik", "minutes": 140, "bisa": ["Menyusun layar menurut urutan mata membaca", "Membuat kartu yang punya pembanding", "Menguji dashboard dengan orang sungguhan"]},
  {"slug": "pb-10-model-yang-cepat", "jalur": "pb", "level": 4, "nomor": 1, "code": "Power BI 4.1", "title": "Model yang cepat", "minutes": 150, "bisa": ["Menemukan visual yang lambat dengan Performance Analyzer", "Mengecilkan ukuran model", "Mengurangi measure kembar dengan calculation group"]},
  {"slug": "pb-11-berbagi-dan-mengamankan", "jalur": "pb", "level": 4, "nomor": 2, "code": "Power BI 4.2", "title": "Berbagi dan mengamankan", "minutes": 130, "bisa": ["Membatasi baris yang boleh dilihat tiap orang", "Memilih cara berbagi sesuai lisensinya", "Menjadwalkan pembaruan data"]},
  {"slug": "pb-12-proyek-portofolio", "jalur": "pb", "level": 4, "nomor": 5, "code": "Power BI 4.5", "title": "Proyek portofolio", "minutes": 180, "bisa": ["Menyelesaikan dashboard dari nol sampai jadi", "Mendokumentasikan model dan keputusanmu", "Menjawab pertanyaan wawancara Power BI"]},
  {"slug": "st-01-pusat-dan-sebaran", "jalur": "st", "level": 1, "nomor": 1, "code": "Statistik 1.1", "title": "Pusat dan sebaran", "minutes": 80, "bisa": ["Memilih mean, median, atau modus", "Membaca simpangan baku dan kuartil", "Mengenali data yang miring sebelum merata-ratakannya"]},
  {"slug": "st-02-peluang-dan-distribusi", "jalur": "st", "level": 1, "nomor": 2, "code": "Statistik 1.2", "title": "Peluang dan distribusi", "minutes": 85, "bisa": ["Menghitung peluang dan peluang bersyarat", "Memakai distribusi binomial dan normal", "Menilai apakah sebuah kejadian memang langka"]},
  {"slug": "st-03-sampel-dan-ketidakpastian", "jalur": "st", "level": 1, "nomor": 3, "code": "Statistik 1.3", "title": "Sampel dan ketidakpastian", "minutes": 85, "bisa": ["Mengambil sampel yang mewakili", "Menghitung selang kepercayaan", "Menentukan jumlah responden"]},
  {"slug": "st-04-eksperimen-ab", "jalur": "st", "level": 2, "nomor": 6, "code": "Statistik 2.6", "title": "Eksperimen A/B", "minutes": 90, "bisa": ["Menghitung ukuran sampel sebelum mulai", "Membaca hasil lewat selangnya, bukan cuma p-value", "Mengenali uji yang rusak"]},
  {"slug": "ed-01-kenalan-dengan-data", "jalur": "ed", "level": 1, "nomor": 2, "code": "EDA 1.2", "title": "Kenalan dengan data", "minutes": 75, "bisa": ["Memeriksa file baru dengan daftar periksa yang sama", "Menulis kamus data", "Menemukan baris yang hilang atau kembar"]},
  {"slug": "ed-02-satu-kolom-dulu", "jalur": "ed", "level": 1, "nomor": 3, "code": "EDA 1.3", "title": "Satu kolom dulu", "minutes": 75, "bisa": ["Membaca bentuk sebaran dari histogram", "Memutuskan nasib pencilan", "Meringkas satu kolom dalam satu kalimat"]},
  {"slug": "ed-03-membandingkan-kelompok", "jalur": "ed", "level": 2, "nomor": 1, "code": "EDA 2.1", "title": "Membandingkan kelompok", "minutes": 85, "bisa": ["Memilih pembanding yang adil", "Membongkar rata-rata yang menipu", "Membedakan hubungan dan sebab"]},
  {"slug": "ed-04-waktu-dan-keanehan", "jalur": "ed", "level": 2, "nomor": 2, "code": "EDA 2.2", "title": "Waktu dan keanehan", "minutes": 85, "bisa": ["Memisahkan tren, musim, dan kebetulan", "Menandai hari yang tidak wajar", "Menelusuri penyebabnya sampai ketemu"]},
  {"slug": "mk-01-corong-pemasaran", "jalur": "mk", "level": 1, "nomor": 1, "code": "Marketing 1.1", "title": "Corong pemasaran", "minutes": 80, "bisa": ["Menghitung CTR, CPC, dan conversion rate", "Menemukan tahap yang paling bocor", "Membandingkan kanal dengan adil"]},
  {"slug": "mk-02-biaya-dan-hasil-iklan", "jalur": "mk", "level": 1, "nomor": 2, "code": "Marketing 1.2", "title": "Biaya dan hasil iklan", "minutes": 85, "bisa": ["Menghitung CAC dan ROAS", "Mencari ROAS impas dari margin", "Mengenali iklan yang rugi walaupun ramai"]},
  {"slug": "mk-03-nilai-pelanggan", "jalur": "mk", "level": 1, "nomor": 3, "code": "Marketing 1.3", "title": "Nilai pelanggan", "minutes": 85, "bisa": ["Menghitung CLV dengan dua cara", "Membandingkan CLV dengan CAC", "Menghitung waktu balik modal"]},
  {"slug": "mk-04-segmentasi-rfm", "jalur": "mk", "level": 2, "nomor": 1, "code": "Marketing 2.1", "title": "Segmentasi pelanggan", "minutes": 85, "bisa": ["Membuat skor RFM", "Memberi nama dan tindakan untuk tiap segmen", "Memeriksa apakah segmennya berguna"]},
  {"slug": "mk-05-retensi-dan-kohort", "jalur": "mk", "level": 2, "nomor": 2, "code": "Marketing 2.2", "title": "Retensi dan kohort", "minutes": 85, "bisa": ["Membaca tabel kohort", "Menghitung tingkat pembelian ulang", "Membedakan retensi yang membaik dan yang kebetulan"]},
  {"slug": "mk-06-atribusi-dan-anggaran", "jalur": "mk", "level": 2, "nomor": 3, "code": "Marketing 2.3", "title": "Atribusi dan anggaran", "minutes": 90, "bisa": ["Membandingkan aturan atribusi", "Mengukur dampak iklan dengan kelompok pembanding", "Memindahkan anggaran dengan alasan yang kuat"]},
  {"slug": "sl-01-membaca-penjualan", "jalur": "sl", "level": 1, "nomor": 1, "code": "Sales 1.1", "title": "Membaca penjualan", "minutes": 80, "bisa": ["Memecah penjualan jadi pesanan dan nilai per pesanan", "Membedakan penjualan kotor dan bersih", "Membandingkan bulan dengan adil"]},
  {"slug": "sl-02-produk-dan-wilayah", "jalur": "sl", "level": 1, "nomor": 2, "code": "Sales 1.2", "title": "Produk dan wilayah", "minutes": 80, "bisa": ["Mengurutkan produk dengan analisis ABC", "Menemukan produk laku yang tidak untung", "Membandingkan wilayah yang ukurannya beda"]},
  {"slug": "sl-03-perilaku-pembelian", "jalur": "sl", "level": 1, "nomor": 3, "code": "Sales 1.3", "title": "Perilaku pembelian", "minutes": 80, "bisa": ["Memisahkan pembeli baru dan pembeli lama", "Mencari produk yang dibeli bersamaan", "Mengukur ketergantungan pada sedikit pembeli"]},
  {"slug": "sl-04-target-dan-tim", "jalur": "sl", "level": 2, "nomor": 1, "code": "Sales 2.1", "title": "Target dan kinerja tim", "minutes": 85, "bisa": ["Menghitung pencapaian dan laju ke target", "Menilai tenaga penjual dengan adil", "Menyusun target yang masuk akal"]},
  {"slug": "sl-05-pipeline-penjualan", "jalur": "sl", "level": 2, "nomor": 2, "code": "Sales 2.2", "title": "Pipeline penjualan", "minutes": 85, "bisa": ["Menghitung win rate dan lama penjualan", "Menimbang nilai pipeline", "Menemukan tahap yang macet"]},
  {"slug": "sl-06-meramal-penjualan", "jalur": "sl", "level": 2, "nomor": 3, "code": "Sales 2.3", "title": "Meramal penjualan", "minutes": 90, "bisa": ["Membuat ramalan pembanding yang sederhana", "Memasukkan pola musiman", "Mengukur kesalahan ramalan"]},
  {"slug": "ku-01-membaca-laba-rugi", "jalur": "ku", "level": 1, "nomor": 1, "code": "Keuangan 1.1", "title": "Membaca laba rugi", "minutes": 80, "bisa": ["Mengikuti uang dari penjualan sampai laba bersih", "Mengubah laporan jadi persentase penjualan", "Menjelaskan kenapa omzet naik tapi laba turun"]},
  {"slug": "ku-02-margin-dan-titik-impas", "jalur": "ku", "level": 1, "nomor": 2, "code": "Keuangan 1.2", "title": "Margin dan titik impas", "minutes": 80, "bisa": ["Memisahkan biaya tetap dan biaya variabel", "Menghitung titik impas", "Menilai diskon sebelum diberikan"]},
  {"slug": "ku-03-anggaran-dan-realisasi", "jalur": "ku", "level": 1, "nomor": 3, "code": "Keuangan 1.3", "title": "Anggaran dan realisasi", "minutes": 85, "bisa": ["Menghitung selisih yang menguntungkan dan merugikan", "Memecah selisih jadi harga dan volume", "Menulis penjelasan selisih yang berguna"]},
  {"slug": "ku-04-arus-kas-dan-neraca", "jalur": "ku", "level": 2, "nomor": 1, "code": "Keuangan 2.1", "title": "Arus kas dan neraca", "minutes": 90, "bisa": ["Membaca neraca dan arus kas", "Menjelaskan kenapa untung tapi kas kosong", "Menghitung berapa bulan kas bertahan"]},
  {"slug": "ku-05-piutang-dan-persediaan", "jalur": "ku", "level": 2, "nomor": 2, "code": "Keuangan 2.2", "title": "Piutang dan persediaan", "minutes": 80, "bisa": ["Menyusun umur piutang", "Menghitung DSO, DIO, dan DPO", "Menemukan uang yang tertahan"]},
  {"slug": "ku-06-proyeksi-dan-kelayakan", "jalur": "ku", "level": 2, "nomor": 3, "code": "Keuangan 2.3", "title": "Proyeksi dan kelayakan", "minutes": 90, "bisa": ["Menyusun proyeksi laba dengan asumsi yang jelas", "Menghitung NPV dan waktu balik modal", "Menguji asumsi yang paling berpengaruh"]},
  {"slug": "st-05-logika-uji-hipotesis", "jalur": "st", "level": 1, "nomor": 4, "code": "Statistik 1.4", "title": "Logika uji hipotesis", "minutes": 95, "bisa": ["Membaca p-value tanpa salah arti", "Membedakan alarm palsu dan yang terlewat", "Menghitung berapa orang yang dibutuhkan"]},
  {"slug": "st-06-proporsi-dan-chi-square", "jalur": "st", "level": 1, "nomor": 5, "code": "Statistik 1.5", "title": "Uji proporsi & chi-square", "minutes": 100, "bisa": ["Menguji persentase terhadap target", "Membaca tabel silang sampai ke selnya", "Menghitung kekuatan hubungannya"]},
  {"slug": "st-07-korelasi-dan-regresi", "jalur": "st", "level": 1, "nomor": 6, "code": "Statistik 1.6", "title": "Korelasi & regresi sederhana", "minutes": 100, "bisa": ["Menarik garis dan membaca kemiringannya", "Menyebut seberapa jauh tebakannya meleset", "Mengenali korelasi yang menipu"]},
  {"slug": "st-08-regresi-berganda-dan-logistik", "jalur": "st", "level": 2, "nomor": 3, "code": "Statistik 2.3", "title": "Regresi berganda & logistik", "minutes": 120, "bisa": ["Memisahkan pengaruh beberapa penyebab", "Menebak peluang untuk hasil ya atau tidak", "Membaca rasio odds dengan benar"]},
  {"slug": "st-09-validitas-dan-reliabilitas", "jalur": "st", "level": 2, "nomor": 4, "code": "Statistik 2.4", "title": "Validitas & reliabilitas kuesioner", "minutes": 110, "bisa": ["Menghitung alpha Cronbach di Excel", "Menemukan butir yang harus dibuang", "Menyusun bukti validitas"]},
  {"slug": "st-10-data-yang-tidak-normal", "jalur": "st", "level": 2, "nomor": 5, "code": "Statistik 2.5", "title": "Saat datanya tidak normal", "minutes": 105, "bisa": ["Memilih antara uji t dan uji peringkat", "Membaca Mann-Whitney, Wilcoxon, dan Kruskal-Wallis", "Membuat selang dengan bootstrap"]},
  {"slug": "ku-07-pembukuan-dan-laporan", "jalur": "ku", "level": 1, "nomor": 4, "code": "Keuangan 1.4", "title": "Pembukuan sampai laporan", "minutes": 110, "bisa": ["Menjurnal dengan debit dan kredit", "Membuat penyesuaian akhir bulan", "Menyusun laporan menurut SAK EMKM"]},
  {"slug": "ku-08-rasio-keuangan", "jalur": "ku", "level": 1, "nomor": 5, "code": "Keuangan 1.5", "title": "Rasio keuangan", "minutes": 95, "bisa": ["Menilai kesehatan usaha lewat rasio", "Membongkar ROE jadi tiga bagian", "Menemukan laba yang ditopang utang"]},
  {"slug": "ku-09-harga-pokok-dan-persediaan", "jalur": "ku", "level": 1, "nomor": 6, "code": "Keuangan 1.6", "title": "Harga pokok & nilai persediaan", "minutes": 95, "bisa": ["Menghitung HPP dengan FIFO dan rata-rata", "Menghitung biaya produk buatan sendiri", "Menelusuri barang yang hilang"]},
  {"slug": "ku-10-pinjaman-dan-cicilan", "jalur": "ku", "level": 2, "nomor": 4, "code": "Keuangan 2.4", "title": "Pinjaman & cicilan", "minutes": 95, "bisa": ["Mengubah bunga flat jadi bunga efektif", "Menyusun jadwal cicilan di Excel", "Menghitung kemampuan bayar usaha"]},
  {"slug": "ku-11-pajak-usaha", "jalur": "ku", "level": 2, "nomor": 5, "code": "Keuangan 2.5", "title": "Pajak usaha", "minutes": 95, "bisa": ["Menghitung PPh final dan PPh badan", "Memisahkan PPN dari penjualan", "Menyisihkan pajak sebelum jatuh tempo"]},
  {"slug": "ku-12-model-tiga-laporan", "jalur": "ku", "level": 2, "nomor": 6, "code": "Keuangan 2.6", "title": "Model tiga laporan & valuasi", "minutes": 130, "bisa": ["Menghubungkan laba rugi, kas, dan neraca", "Mencari kesalahan lewat neraca", "Memperkirakan nilai usaha dengan rentang"]},
  {"slug": "mk-07-riset-pasar-dan-positioning", "jalur": "mk", "level": 1, "nomor": 4, "code": "Marketing 1.4", "title": "Riset pasar & positioning", "minutes": 90, "bisa": ["Menghitung besar pasar dari bawah", "Memilih segmen yang layak dilayani", "Membaca peta persepsi dan menulis positioning"]},
  {"slug": "mk-08-survei-pelanggan", "jalur": "mk", "level": 1, "nomor": 5, "code": "Marketing 1.5", "title": "Survei pelanggan", "minutes": 90, "bisa": ["Menghitung NPS dan CSAT beserta selangnya", "Menemukan penyebab kekecewaan", "Menulis pertanyaan yang tidak mengarahkan"]},
  {"slug": "mk-09-utm-dan-google-analytics", "jalur": "mk", "level": 1, "nomor": 6, "code": "Marketing 1.6", "title": "UTM & Google Analytics", "minutes": 90, "bisa": ["Menandai tautan dengan benar", "Membereskan asal kunjungan yang berantakan", "Membaca laporan GA4 tanpa tertipu"]},
  {"slug": "mk-10-seo-dan-konten", "jalur": "mk", "level": 2, "nomor": 4, "code": "Marketing 2.4", "title": "SEO & konten", "minutes": 90, "bisa": ["Membaca data Search Console", "Membedakan maksud pencarian", "Memilih halaman yang dikerjakan lebih dulu"]},
  {"slug": "mk-11-uji-dampak-iklan", "jalur": "mk", "level": 2, "nomor": 5, "code": "Marketing 2.5", "title": "Uji dampak iklan", "minutes": 100, "bisa": ["Merancang uji per wilayah", "Menghitung penjualan yang benar-benar karena iklan", "Memutuskan dari iROAS dan marginnya"]},
  {"slug": "mk-12-marketing-mix-modeling", "jalur": "mk", "level": 2, "nomor": 6, "code": "Marketing 2.6", "title": "Marketing mix modeling", "minutes": 110, "bisa": ["Memasukkan dampak yang terbawa dan titik jenuh", "Membaca sumbangan tiap kanal", "Memutuskan ke mana rupiah berikutnya"]},
  {"slug": "sl-07-penetapan-harga", "jalur": "sl", "level": 1, "nomor": 4, "code": "Sales 1.4", "title": "Penetapan harga", "minutes": 100, "bisa": ["Menghitung elastisitas dari data sendiri", "Mencari harga dengan laba terbesar", "Menguji harga barang baru lewat survei"]},
  {"slug": "sl-08-dampak-promo", "jalur": "sl", "level": 1, "nomor": 5, "code": "Sales 1.5", "title": "Dampak promo", "minutes": 95, "bisa": ["Membuat garis dasar penjualan", "Menghitung lubang dan kanibal setelah promo", "Menghitung batas impas sebelum menyetujui diskon"]},
  {"slug": "sl-09-penjualan-di-marketplace", "jalur": "sl", "level": 1, "nomor": 6, "code": "Sales 1.6", "title": "Penjualan di marketplace", "minutes": 95, "bisa": ["Menghitung laba tiap pesanan setelah potongan", "Mencari harga jual minimal", "Mencocokkan dana yang masuk"]},
  {"slug": "sl-10-data-crm", "jalur": "sl", "level": 2, "nomor": 4, "code": "Sales 2.4", "title": "Data CRM", "minutes": 95, "bisa": ["Menyatukan prospek yang tercatat dua kali", "Membandingkan sumber dengan adil", "Memberi arti yang jelas untuk tiap tahap"]},
  {"slug": "sl-11-pembagian-wilayah", "jalur": "sl", "level": 2, "nomor": 5, "code": "Sales 2.5", "title": "Pembagian wilayah", "minutes": 95, "bisa": ["Mengukur beban dan potensi tiap wilayah", "Membagi ulang dengan perpindahan sesedikit mungkin", "Menyesuaikan target dengan potensinya"]},
  {"slug": "sl-12-komisi", "jalur": "sl", "level": 2, "nomor": 6, "code": "Sales 2.6", "title": "Merancang komisi", "minutes": 100, "bisa": ["Menghitung komisi berjenjang", "Menguji biayanya sebelum diumumkan", "Mengenali perilaku yang didorong aturannya"]},
  {"slug": "ed-05-data-yang-hilang", "jalur": "ed", "level": 1, "nomor": 4, "code": "EDA 1.4", "title": "Data yang hilang", "minutes": 90, "bisa": ["Membedakan tiga alasan data hilang", "Memeriksa apakah kosongnya berbahaya", "Memilih cara menanganinya dan melaporkannya"]},
  {"slug": "ed-06-boxplot-dan-data-miring", "jalur": "ed", "level": 1, "nomor": 5, "code": "EDA 1.5", "title": "Boxplot dan data miring", "minutes": 90, "bisa": ["Membandingkan sebaran beberapa kelompok", "Memilih median, rata-rata, atau P95", "Memakai logaritma untuk ekor yang panjang"]},
  {"slug": "ed-07-hubungan-banyak-kolom", "jalur": "ed", "level": 2, "nomor": 3, "code": "EDA 2.3", "title": "Hubungan banyak kolom", "minutes": 95, "bisa": ["Membaca matriks korelasi", "Menyingkirkan pengaruh kolom ketiga", "Menemukan yang jauh dari dugaan"]},
  {"slug": "ed-08-ulasan-dan-teks", "jalur": "ed", "level": 2, "nomor": 4, "code": "EDA 2.4", "title": "Ulasan dan teks", "minutes": 95, "bisa": ["Merapikan dan menghitung teks", "Mengubah ulasan jadi keluhan yang bisa dihitung", "Memeriksa ketepatan kamusmu sendiri"]},
  {"slug": "ed-09-studi-kasus-kafe", "jalur": "ed", "level": 2, "nomor": 5, "code": "EDA 2.5", "title": "Studi kasus sampai laporan", "minutes": 120, "bisa": ["Mengubah pesan jadi pertanyaan", "Menelusuri di mana, kapan, lalu kenapa", "Menulis rekomendasi satu halaman"]},
  {"slug": "hr-13-talenta-budaya-dan-inklusi", "jalur": "hr", "level": 4, "nomor": 3, "code": "HR 4.3", "title": "Talenta, budaya & inklusi", "minutes": 95, "bisa": ["Mengukur budaya tanpa tertipu rata-rata", "Memeriksa apakah promosi dan gajinya adil", "Menyiapkan pengganti untuk jabatan kunci"]},
  {"slug": "hr-14-keselamatan-kerja", "jalur": "hr", "level": 2, "nomor": 4, "code": "HR 2.4", "title": "Keselamatan kerja (K3)", "minutes": 90, "bisa": ["Menghitung angka kekerapan dan keparahan kecelakaan", "Mengenali laporan yang terlalu bagus", "Memilih pencegahan dari yang paling kuat"]},
  {"slug": "hr-15-mogok-kerja-dan-pekerja-asing", "jalur": "hr", "level": 3, "nomor": 4, "code": "HR 3.4", "title": "Mogok kerja & pekerja asing", "minutes": 85, "bisa": ["Memeriksa syarat mogok kerja yang sah", "Menyusun daftar periksa pekerja asing", "Menghitung tanggal surat dari aturannya"]},
  {"slug": "da-13-rumus-modern", "jalur": "da", "level": 3, "nomor": 3, "code": "Excel 3.3", "title": "Rumus modern", "minutes": 120, "bisa": ["Menulis rumus panjang yang terbaca dengan LET", "Membuat fungsi sendiri dengan LAMBDA", "Menghitung cicilan dan tabungan dengan PMT dan FV"]},
  {"slug": "da-14-grafik-lanjutan", "jalur": "da", "level": 3, "nomor": 4, "code": "Excel 3.4", "title": "Grafik lanjutan", "minutes": 110, "bisa": ["Membuat grafik air terjun, Pareto, dan sasaran", "Memakai dua sumbu tanpa menipu pembaca", "Menyusun grafik kecil berderet untuk banyak cabang"]},
  {"slug": "da-15-makro", "jalur": "da", "level": 4, "nomor": 3, "code": "Excel 4.3", "title": "Makro", "minutes": 130, "bisa": ["Merekam makro dan membaca kodenya", "Memperbaiki makro supaya jalan di data yang berubah", "Memasang tombol dan menjaga keamanannya"]},
  {"slug": "sq-13-rollup-hak-akses-dan-dialek", "jalur": "sq", "level": 4, "nomor": 3, "code": "SQL 4.3", "title": "Subtotal, hak akses & dialek", "minutes": 95, "bisa": ["Membuat subtotal dengan ROLLUP atau gantinya", "Memberi izin sekecil mungkin lewat view", "Memindahkan query antar-database"]},
  {"slug": "py-13-clustering-dan-grafik-interaktif", "jalur": "py", "level": 4, "nomor": 2, "code": "Python 4.2", "title": "Clustering & grafik interaktif", "minutes": 110, "bisa": ["Mengelompokkan dengan K-means dan menguji hasilnya", "Menamai kelompok dari cirinya", "Membuat grafik interaktif yang bisa dikirim"]},
  {"slug": "pb-13-mode-penyimpanan-dan-pembaruan", "jalur": "pb", "level": 4, "nomor": 3, "code": "Power BI 4.3", "title": "Import, DirectQuery & Direct Lake", "minutes": 110, "bisa": ["Memilih mode penyimpanan dengan alasan yang jelas", "Menjaga query folding di Power Query", "Menjawab permintaan \"real time\" dengan tepat"]},
  {"slug": "pb-14-visual-ai-copilot-dan-hp", "jalur": "pb", "level": 4, "nomor": 4, "code": "Power BI 4.4", "title": "Visual AI, Copilot & tampilan HP", "minutes": 120, "bisa": ["Memakai Key influencers tanpa salah menyimpulkan", "Menulis visual calculation", "Menyusun laporan yang enak dibaca di HP"]}
];
export const QUIZZES = [
  {"id": "da-01", "slug": "da-01-apa-itu-data-analyst", "code": "EDA 1.1", "title": "Apa itu data analyst", "soal": 30},
  {"id": "da-02", "slug": "da-02-excel-fondasi", "code": "Excel 1.1", "title": "Fondasi Excel", "soal": 30},
  {"id": "da-03", "slug": "da-03-excel-rumus-inti", "code": "Excel 1.2", "title": "Rumus inti", "soal": 30},
  {"id": "da-04", "slug": "da-04-excel-lookup-tanggal-teks", "code": "Excel 2.1", "title": "Lookup, tanggal, teks", "soal": 30},
  {"id": "da-05", "slug": "da-05-excel-data-cleaning", "code": "Excel 2.2", "title": "Data cleaning", "soal": 30},
  {"id": "da-06", "slug": "da-06-excel-pivottable", "code": "Excel 2.3", "title": "PivotTable", "soal": 30},
  {"id": "da-07", "slug": "da-07-excel-visualisasi-dashboard", "code": "Excel 3.1", "title": "Visualisasi & dashboard", "soal": 30},
  {"id": "da-08", "slug": "da-08-statistik-untuk-analis", "code": "Statistik 2.1", "title": "Uji statistik di Excel", "soal": 30},
  {"id": "da-09", "slug": "da-09-langkah-berikutnya", "code": "EDA 2.6", "title": "Dari angka ke keputusan", "soal": 30},
  {"id": "hr-01", "slug": "hr-01-peta-dunia-hr", "code": "HR 1.1", "title": "Peta dunia HR", "soal": 30},
  {"id": "hr-02", "slug": "hr-02-rekrutmen-dan-seleksi", "code": "HR 1.2", "title": "Rekrutmen & seleksi", "soal": 30},
  {"id": "hr-03", "slug": "hr-03-onboarding-dan-pengembangan", "code": "HR 1.3", "title": "Onboarding & pengembangan", "soal": 30},
  {"id": "hr-04", "slug": "hr-04-manajemen-kinerja", "code": "HR 2.1", "title": "Manajemen kinerja", "soal": 30},
  {"id": "hr-05", "slug": "hr-05-kompensasi-dan-aturan-ketenagakerjaan", "code": "HR 2.2", "title": "Gaji & aturan kerja", "soal": 30},
  {"id": "hr-06", "slug": "hr-06-engagement-dan-hubungan-karyawan", "code": "HR 2.3", "title": "Engagement & hubungan karyawan", "soal": 30},
  {"id": "hr-07", "slug": "hr-07-people-analytics", "code": "HR 3.3", "title": "People analytics: studi kasus", "soal": 30},
  {"id": "hr-08", "slug": "hr-08-karier-dan-portofolio", "code": "HR 4.4", "title": "Karier & portofolio", "soal": 30},
  {"id": "sq-01", "slug": "sq-01-mengambil-data", "code": "SQL 1.1", "title": "Mengambil data", "soal": 30},
  {"id": "sq-02", "slug": "sq-02-meringkas-data", "code": "SQL 1.2", "title": "Meringkas data", "soal": 30},
  {"id": "sq-03", "slug": "sq-03-menggabungkan-tabel", "code": "SQL 2.1", "title": "Menggabungkan tabel", "soal": 30},
  {"id": "sq-04", "slug": "sq-04-query-bertingkat", "code": "SQL 3.1", "title": "Query bertingkat & studi kasus", "soal": 30},
  {"id": "py-01", "slug": "py-01-dasar-python", "code": "Python 1.1", "title": "Dasar Python", "soal": 30},
  {"id": "py-02", "slug": "py-02-pandas", "code": "Python 1.3", "title": "Mengenal pandas", "soal": 30},
  {"id": "py-03", "slug": "py-03-meringkas-dan-membersihkan", "code": "Python 2.1", "title": "Meringkas & membersihkan", "soal": 30},
  {"id": "py-04", "slug": "py-04-grafik-dan-statistik", "code": "Python 2.3", "title": "Grafik & laporan", "soal": 30},
  {"id": "da-10", "slug": "da-10-power-query", "code": "Excel 3.2", "title": "Power Query", "soal": 30},
  {"id": "da-11", "slug": "da-11-model-data-dan-dax", "code": "Excel 4.1", "title": "Model data & DAX", "soal": 30},
  {"id": "da-12", "slug": "da-12-skenario-dan-peramalan", "code": "Excel 4.2", "title": "Skenario & peramalan", "soal": 30},
  {"id": "sq-05", "slug": "sq-05-teks-tanggal-kosong", "code": "SQL 1.3", "title": "Teks, tanggal, nilai kosong", "soal": 30},
  {"id": "sq-06", "slug": "sq-06-subquery-dan-himpunan", "code": "SQL 2.2", "title": "Subquery & himpunan", "soal": 30},
  {"id": "sq-07", "slug": "sq-07-merancang-tabel", "code": "SQL 2.3", "title": "Merancang tabel", "soal": 30},
  {"id": "sq-08", "slug": "sq-08-window-function", "code": "SQL 3.2", "title": "Window function", "soal": 30},
  {"id": "sq-09", "slug": "sq-09-kohort-dan-funnel", "code": "SQL 3.3", "title": "Kohort, funnel, dan tren", "soal": 30},
  {"id": "sq-10", "slug": "sq-10-query-cepat", "code": "SQL 4.1", "title": "Query cepat", "soal": 30},
  {"id": "sq-11", "slug": "sq-11-model-dan-kualitas-data", "code": "SQL 4.2", "title": "Model & kualitas data", "soal": 30},
  {"id": "sq-12", "slug": "sq-12-kasus-senior", "code": "SQL 4.4", "title": "Kasus lanjutan & wawancara", "soal": 30},
  {"id": "py-05", "slug": "py-05-logika-fungsi-error", "code": "Python 1.2", "title": "Logika, fungsi, dan error", "soal": 30},
  {"id": "py-06", "slug": "py-06-tanggal-dan-teks", "code": "Python 2.2", "title": "Tanggal & teks", "soal": 30},
  {"id": "py-07", "slug": "py-07-uji-hipotesis-dan-regresi", "code": "Statistik 2.2", "title": "Uji hipotesis & regresi di Python", "soal": 30},
  {"id": "py-08", "slug": "py-08-sql-api-json", "code": "Python 3.1", "title": "SQL, API, dan JSON", "soal": 30},
  {"id": "py-09", "slug": "py-09-laporan-otomatis", "code": "Python 3.2", "title": "Laporan yang jalan sendiri", "soal": 30},
  {"id": "py-10", "slug": "py-10-machine-learning", "code": "Python 4.1", "title": "Machine learning", "soal": 30},
  {"id": "py-11", "slug": "py-11-kode-yang-bisa-dipercaya", "code": "Python 4.3", "title": "Kode yang bisa dipercaya", "soal": 30},
  {"id": "py-12", "slug": "py-12-proyek-akhir", "code": "Python 4.4", "title": "Proyek akhir", "soal": 30},
  {"id": "hr-09", "slug": "hr-09-analisis-jabatan", "code": "HR 3.1", "title": "Analisis jabatan & kompetensi", "soal": 30},
  {"id": "hr-10", "slug": "hr-10-payroll", "code": "HR 3.2", "title": "Payroll dari absensi ke gaji", "soal": 30},
  {"id": "hr-11", "slug": "hr-11-perencanaan-tenaga-kerja", "code": "HR 4.1", "title": "Perencanaan tenaga kerja", "soal": 30},
  {"id": "hr-12", "slug": "hr-12-desain-organisasi", "code": "HR 4.2", "title": "Desain organisasi & perubahan", "soal": 30},
  {"id": "pb-01", "slug": "pb-01-laporan-pertama", "code": "Power BI 1.1", "title": "Laporan pertama", "soal": 30},
  {"id": "pb-02", "slug": "pb-02-membersihkan-di-power-query", "code": "Power BI 1.2", "title": "Membersihkan di Power Query", "soal": 30},
  {"id": "pb-03", "slug": "pb-03-visual-yang-tepat", "code": "Power BI 1.3", "title": "Visual yang tepat", "soal": 30},
  {"id": "pb-04", "slug": "pb-04-model-bintang", "code": "Power BI 2.1", "title": "Model bintang", "soal": 30},
  {"id": "pb-05", "slug": "pb-05-measure-pertama", "code": "Power BI 2.2", "title": "Measure pertama", "soal": 30},
  {"id": "pb-06", "slug": "pb-06-laporan-yang-bisa-ditelusuri", "code": "Power BI 2.3", "title": "Laporan yang bisa ditelusuri", "soal": 30},
  {"id": "pb-07", "slug": "pb-07-calculate-dan-konteks", "code": "Power BI 3.1", "title": "CALCULATE dan konteks", "soal": 30},
  {"id": "pb-08", "slug": "pb-08-membandingkan-waktu", "code": "Power BI 3.2", "title": "Membandingkan waktu", "soal": 30},
  {"id": "pb-09", "slug": "pb-09-satu-layar-lima-detik", "code": "Power BI 3.3", "title": "Satu layar, lima detik", "soal": 30},
  {"id": "pb-10", "slug": "pb-10-model-yang-cepat", "code": "Power BI 4.1", "title": "Model yang cepat", "soal": 30},
  {"id": "pb-11", "slug": "pb-11-berbagi-dan-mengamankan", "code": "Power BI 4.2", "title": "Berbagi dan mengamankan", "soal": 30},
  {"id": "pb-12", "slug": "pb-12-proyek-portofolio", "code": "Power BI 4.5", "title": "Proyek portofolio", "soal": 30},
  {"id": "st-01", "slug": "st-01-pusat-dan-sebaran", "code": "Statistik 1.1", "title": "Pusat dan sebaran", "soal": 20},
  {"id": "st-02", "slug": "st-02-peluang-dan-distribusi", "code": "Statistik 1.2", "title": "Peluang dan distribusi", "soal": 20},
  {"id": "st-03", "slug": "st-03-sampel-dan-ketidakpastian", "code": "Statistik 1.3", "title": "Sampel dan ketidakpastian", "soal": 20},
  {"id": "st-04", "slug": "st-04-eksperimen-ab", "code": "Statistik 2.6", "title": "Eksperimen A/B", "soal": 20},
  {"id": "ed-01", "slug": "ed-01-kenalan-dengan-data", "code": "EDA 1.2", "title": "Kenalan dengan data", "soal": 20},
  {"id": "ed-02", "slug": "ed-02-satu-kolom-dulu", "code": "EDA 1.3", "title": "Satu kolom dulu", "soal": 20},
  {"id": "ed-03", "slug": "ed-03-membandingkan-kelompok", "code": "EDA 2.1", "title": "Membandingkan kelompok", "soal": 20},
  {"id": "ed-04", "slug": "ed-04-waktu-dan-keanehan", "code": "EDA 2.2", "title": "Waktu dan keanehan", "soal": 20},
  {"id": "mk-01", "slug": "mk-01-corong-pemasaran", "code": "Marketing 1.1", "title": "Corong pemasaran", "soal": 20},
  {"id": "mk-02", "slug": "mk-02-biaya-dan-hasil-iklan", "code": "Marketing 1.2", "title": "Biaya dan hasil iklan", "soal": 20},
  {"id": "mk-03", "slug": "mk-03-nilai-pelanggan", "code": "Marketing 1.3", "title": "Nilai pelanggan", "soal": 20},
  {"id": "mk-04", "slug": "mk-04-segmentasi-rfm", "code": "Marketing 2.1", "title": "Segmentasi pelanggan", "soal": 20},
  {"id": "mk-05", "slug": "mk-05-retensi-dan-kohort", "code": "Marketing 2.2", "title": "Retensi dan kohort", "soal": 20},
  {"id": "mk-06", "slug": "mk-06-atribusi-dan-anggaran", "code": "Marketing 2.3", "title": "Atribusi dan anggaran", "soal": 20},
  {"id": "sl-01", "slug": "sl-01-membaca-penjualan", "code": "Sales 1.1", "title": "Membaca penjualan", "soal": 20},
  {"id": "sl-02", "slug": "sl-02-produk-dan-wilayah", "code": "Sales 1.2", "title": "Produk dan wilayah", "soal": 20},
  {"id": "sl-03", "slug": "sl-03-perilaku-pembelian", "code": "Sales 1.3", "title": "Perilaku pembelian", "soal": 20},
  {"id": "sl-04", "slug": "sl-04-target-dan-tim", "code": "Sales 2.1", "title": "Target dan kinerja tim", "soal": 20},
  {"id": "sl-05", "slug": "sl-05-pipeline-penjualan", "code": "Sales 2.2", "title": "Pipeline penjualan", "soal": 20},
  {"id": "sl-06", "slug": "sl-06-meramal-penjualan", "code": "Sales 2.3", "title": "Meramal penjualan", "soal": 20},
  {"id": "ku-01", "slug": "ku-01-membaca-laba-rugi", "code": "Keuangan 1.1", "title": "Membaca laba rugi", "soal": 20},
  {"id": "ku-02", "slug": "ku-02-margin-dan-titik-impas", "code": "Keuangan 1.2", "title": "Margin dan titik impas", "soal": 20},
  {"id": "ku-03", "slug": "ku-03-anggaran-dan-realisasi", "code": "Keuangan 1.3", "title": "Anggaran dan realisasi", "soal": 20},
  {"id": "ku-04", "slug": "ku-04-arus-kas-dan-neraca", "code": "Keuangan 2.1", "title": "Arus kas dan neraca", "soal": 20},
  {"id": "ku-05", "slug": "ku-05-piutang-dan-persediaan", "code": "Keuangan 2.2", "title": "Piutang dan persediaan", "soal": 20},
  {"id": "ku-06", "slug": "ku-06-proyeksi-dan-kelayakan", "code": "Keuangan 2.3", "title": "Proyeksi dan kelayakan", "soal": 20},
  {"id": "st-05", "slug": "st-05-logika-uji-hipotesis", "code": "Statistik 1.4", "title": "Logika uji hipotesis", "soal": 20},
  {"id": "st-06", "slug": "st-06-proporsi-dan-chi-square", "code": "Statistik 1.5", "title": "Uji proporsi & chi-square", "soal": 20},
  {"id": "st-07", "slug": "st-07-korelasi-dan-regresi", "code": "Statistik 1.6", "title": "Korelasi & regresi sederhana", "soal": 20},
  {"id": "st-08", "slug": "st-08-regresi-berganda-dan-logistik", "code": "Statistik 2.3", "title": "Regresi berganda & logistik", "soal": 20},
  {"id": "st-09", "slug": "st-09-validitas-dan-reliabilitas", "code": "Statistik 2.4", "title": "Validitas & reliabilitas kuesioner", "soal": 20},
  {"id": "st-10", "slug": "st-10-data-yang-tidak-normal", "code": "Statistik 2.5", "title": "Saat datanya tidak normal", "soal": 20},
  {"id": "ku-07", "slug": "ku-07-pembukuan-dan-laporan", "code": "Keuangan 1.4", "title": "Pembukuan sampai laporan", "soal": 20},
  {"id": "ku-08", "slug": "ku-08-rasio-keuangan", "code": "Keuangan 1.5", "title": "Rasio keuangan", "soal": 20},
  {"id": "ku-09", "slug": "ku-09-harga-pokok-dan-persediaan", "code": "Keuangan 1.6", "title": "Harga pokok & nilai persediaan", "soal": 20},
  {"id": "ku-10", "slug": "ku-10-pinjaman-dan-cicilan", "code": "Keuangan 2.4", "title": "Pinjaman & cicilan", "soal": 20},
  {"id": "ku-11", "slug": "ku-11-pajak-usaha", "code": "Keuangan 2.5", "title": "Pajak usaha", "soal": 20},
  {"id": "ku-12", "slug": "ku-12-model-tiga-laporan", "code": "Keuangan 2.6", "title": "Model tiga laporan & valuasi", "soal": 20},
  {"id": "mk-07", "slug": "mk-07-riset-pasar-dan-positioning", "code": "Marketing 1.4", "title": "Riset pasar & positioning", "soal": 20},
  {"id": "mk-08", "slug": "mk-08-survei-pelanggan", "code": "Marketing 1.5", "title": "Survei pelanggan", "soal": 20},
  {"id": "mk-09", "slug": "mk-09-utm-dan-google-analytics", "code": "Marketing 1.6", "title": "UTM & Google Analytics", "soal": 20},
  {"id": "mk-10", "slug": "mk-10-seo-dan-konten", "code": "Marketing 2.4", "title": "SEO & konten", "soal": 20},
  {"id": "mk-11", "slug": "mk-11-uji-dampak-iklan", "code": "Marketing 2.5", "title": "Uji dampak iklan", "soal": 20},
  {"id": "mk-12", "slug": "mk-12-marketing-mix-modeling", "code": "Marketing 2.6", "title": "Marketing mix modeling", "soal": 20},
  {"id": "sl-07", "slug": "sl-07-penetapan-harga", "code": "Sales 1.4", "title": "Penetapan harga", "soal": 20},
  {"id": "sl-08", "slug": "sl-08-dampak-promo", "code": "Sales 1.5", "title": "Dampak promo", "soal": 20},
  {"id": "sl-09", "slug": "sl-09-penjualan-di-marketplace", "code": "Sales 1.6", "title": "Penjualan di marketplace", "soal": 20},
  {"id": "sl-10", "slug": "sl-10-data-crm", "code": "Sales 2.4", "title": "Data CRM", "soal": 20},
  {"id": "sl-11", "slug": "sl-11-pembagian-wilayah", "code": "Sales 2.5", "title": "Pembagian wilayah", "soal": 20},
  {"id": "sl-12", "slug": "sl-12-komisi", "code": "Sales 2.6", "title": "Merancang komisi", "soal": 20},
  {"id": "ed-05", "slug": "ed-05-data-yang-hilang", "code": "EDA 1.4", "title": "Data yang hilang", "soal": 20},
  {"id": "ed-06", "slug": "ed-06-boxplot-dan-data-miring", "code": "EDA 1.5", "title": "Boxplot dan data miring", "soal": 20},
  {"id": "ed-07", "slug": "ed-07-hubungan-banyak-kolom", "code": "EDA 2.3", "title": "Hubungan banyak kolom", "soal": 20},
  {"id": "ed-08", "slug": "ed-08-ulasan-dan-teks", "code": "EDA 2.4", "title": "Ulasan dan teks", "soal": 20},
  {"id": "ed-09", "slug": "ed-09-studi-kasus-kafe", "code": "EDA 2.5", "title": "Studi kasus sampai laporan", "soal": 20},
  {"id": "hr-13", "slug": "hr-13-talenta-budaya-dan-inklusi", "code": "HR 4.3", "title": "Talenta, budaya & inklusi", "soal": 30},
  {"id": "hr-14", "slug": "hr-14-keselamatan-kerja", "code": "HR 2.4", "title": "Keselamatan kerja (K3)", "soal": 30},
  {"id": "hr-15", "slug": "hr-15-mogok-kerja-dan-pekerja-asing", "code": "HR 3.4", "title": "Mogok kerja & pekerja asing", "soal": 30},
  {"id": "da-13", "slug": "da-13-rumus-modern", "code": "Excel 3.3", "title": "Rumus modern", "soal": 30},
  {"id": "da-14", "slug": "da-14-grafik-lanjutan", "code": "Excel 3.4", "title": "Grafik lanjutan", "soal": 30},
  {"id": "da-15", "slug": "da-15-makro", "code": "Excel 4.3", "title": "Makro", "soal": 30},
  {"id": "sq-13", "slug": "sq-13-rollup-hak-akses-dan-dialek", "code": "SQL 4.3", "title": "Subtotal, hak akses & dialek", "soal": 30},
  {"id": "py-13", "slug": "py-13-clustering-dan-grafik-interaktif", "code": "Python 4.2", "title": "Clustering & grafik interaktif", "soal": 30},
  {"id": "pb-13", "slug": "pb-13-mode-penyimpanan-dan-pembaruan", "code": "Power BI 4.3", "title": "Import, DirectQuery & Direct Lake", "soal": 30},
  {"id": "pb-14", "slug": "pb-14-visual-ai-copilot-dan-hp", "code": "Power BI 4.4", "title": "Visual AI, Copilot & tampilan HP", "soal": 30}
];
export const UJIAN = ["da-l1", "da-l2", "da-l3", "da-l4", "sq-l1", "sq-l2", "sq-l3", "sq-l4", "py-l1", "py-l2", "py-l3", "py-l4", "hr-l1", "hr-l2", "hr-l3", "hr-l4", "pb-l1", "pb-l2", "pb-l3", "pb-l4", "st-l1", "st-l2", "ed-l1", "ed-l2", "mk-l1", "mk-l2", "sl-l1", "sl-l2", "ku-l1", "ku-l2"];
// Jumlah halaman dan kuis pada Kunci Progres versi lama, supaya kodenya tetap terbaca.
export const V1 = {"pages": 19, "quizzes": 17};
export const V2 = {"pages": 27, "quizzes": 25};
export const V3 = {"pages": 50, "quizzes": 48, "levels": 16};
export const BERKAS = {"assets/bank-da.json": "assets/bank-da.json?v=95fc9347", "assets/bank-sq.json": "assets/bank-sq.json?v=7f431d24", "assets/bank-py.json": "assets/bank-py.json?v=6d70219d", "assets/bank-pb.json": "assets/bank-pb.json?v=c6d9bb4c", "assets/bank-st.json": "assets/bank-st.json?v=c69fb49b", "assets/bank-ed.json": "assets/bank-ed.json?v=7ed12c77", "assets/bank-hr.json": "assets/bank-hr.json?v=a0d9a88b", "assets/bank-mk.json": "assets/bank-mk.json?v=226842d5", "assets/bank-sl.json": "assets/bank-sl.json?v=3c0ba429", "assets/bank-ku.json": "assets/bank-ku.json?v=38783463", "assets/sql/pekerja.js": "assets/sql/pekerja.js?v=3a3c329d", "latihan/kantor.db": "latihan/kantor.db?v=f9c4bb62", "latihan/toko-online.db": "latihan/toko-online.db?v=78212071"};
export const DEMO = true;
// alamat situs jualan, untuk batu yang belum dibeli
export const JUALAN = "";
// Banyak level yang terbuka penuh di tiap petak. Di situs jualan 1 atau 0.
export const BUKA = {"da": 1, "sq": 1, "py": 1, "pb": 0, "st": 0, "ed": 0, "hr": 1, "mk": 0, "sl": 0, "ku": 0};
// Halaman yang tidak ada di situs ini.
export const TERKUNCI = ["da-04-excel-lookup-tanggal-teks", "da-05-excel-data-cleaning", "da-06-excel-pivottable", "da-07-excel-visualisasi-dashboard", "da-10-power-query", "da-13-rumus-modern", "da-14-grafik-lanjutan", "da-11-model-data-dan-dax", "da-12-skenario-dan-peramalan", "da-15-makro", "sq-03-menggabungkan-tabel", "sq-06-subquery-dan-himpunan", "sq-07-merancang-tabel", "sq-04-query-bertingkat", "sq-08-window-function", "sq-09-kohort-dan-funnel", "sq-10-query-cepat", "sq-11-model-dan-kualitas-data", "sq-13-rollup-hak-akses-dan-dialek", "sq-12-kasus-senior", "py-03-meringkas-dan-membersihkan", "py-06-tanggal-dan-teks", "py-04-grafik-dan-statistik", "py-08-sql-api-json", "py-09-laporan-otomatis", "py-10-machine-learning", "py-13-clustering-dan-grafik-interaktif", "py-11-kode-yang-bisa-dipercaya", "py-12-proyek-akhir", "pb-02-membersihkan-di-power-query", "pb-03-visual-yang-tepat", "pb-04-model-bintang", "pb-05-measure-pertama", "pb-06-laporan-yang-bisa-ditelusuri", "pb-07-calculate-dan-konteks", "pb-08-membandingkan-waktu", "pb-09-satu-layar-lima-detik", "pb-10-model-yang-cepat", "pb-11-berbagi-dan-mengamankan", "pb-13-mode-penyimpanan-dan-pembaruan", "pb-14-visual-ai-copilot-dan-hp", "pb-12-proyek-portofolio", "st-02-peluang-dan-distribusi", "st-03-sampel-dan-ketidakpastian", "st-05-logika-uji-hipotesis", "st-06-proporsi-dan-chi-square", "st-07-korelasi-dan-regresi", "da-08-statistik-untuk-analis", "py-07-uji-hipotesis-dan-regresi", "st-08-regresi-berganda-dan-logistik", "st-09-validitas-dan-reliabilitas", "st-10-data-yang-tidak-normal", "st-04-eksperimen-ab", "ed-01-kenalan-dengan-data", "ed-02-satu-kolom-dulu", "ed-05-data-yang-hilang", "ed-06-boxplot-dan-data-miring", "ed-03-membandingkan-kelompok", "ed-04-waktu-dan-keanehan", "ed-07-hubungan-banyak-kolom", "ed-08-ulasan-dan-teks", "ed-09-studi-kasus-kafe", "da-09-langkah-berikutnya", "hr-04-manajemen-kinerja", "hr-05-kompensasi-dan-aturan-ketenagakerjaan", "hr-06-engagement-dan-hubungan-karyawan", "hr-14-keselamatan-kerja", "hr-09-analisis-jabatan", "hr-10-payroll", "hr-07-people-analytics", "hr-15-mogok-kerja-dan-pekerja-asing", "hr-11-perencanaan-tenaga-kerja", "hr-12-desain-organisasi", "hr-13-talenta-budaya-dan-inklusi", "hr-08-karier-dan-portofolio", "mk-02-biaya-dan-hasil-iklan", "mk-03-nilai-pelanggan", "mk-07-riset-pasar-dan-positioning", "mk-08-survei-pelanggan", "mk-09-utm-dan-google-analytics", "mk-04-segmentasi-rfm", "mk-05-retensi-dan-kohort", "mk-06-atribusi-dan-anggaran", "mk-10-seo-dan-konten", "mk-11-uji-dampak-iklan", "mk-12-marketing-mix-modeling", "sl-02-produk-dan-wilayah", "sl-03-perilaku-pembelian", "sl-07-penetapan-harga", "sl-08-dampak-promo", "sl-09-penjualan-di-marketplace", "sl-04-target-dan-tim", "sl-05-pipeline-penjualan", "sl-06-meramal-penjualan", "sl-10-data-crm", "sl-11-pembagian-wilayah", "sl-12-komisi", "ku-02-margin-dan-titik-impas", "ku-03-anggaran-dan-realisasi", "ku-07-pembukuan-dan-laporan", "ku-08-rasio-keuangan", "ku-09-harga-pokok-dan-persediaan", "ku-04-arus-kas-dan-neraca", "ku-05-piutang-dan-persediaan", "ku-06-proyeksi-dan-kelayakan", "ku-10-pinjaman-dan-cicilan", "ku-11-pajak-usaha", "ku-12-model-tiga-laporan"];
// Judul modul berbayar, supaya tetap ketemu saat dicari di situs jualan.
export const KUNCI = [["da", "Lookup, tanggal, teks"], ["da", "Data cleaning"], ["da", "PivotTable"], ["da", "Visualisasi & dashboard"], ["da", "Power Query"], ["da", "Rumus modern"], ["da", "Grafik lanjutan"], ["da", "Model data & DAX"], ["da", "Skenario & peramalan"], ["da", "Makro"], ["sq", "Menggabungkan tabel"], ["sq", "Subquery & himpunan"], ["sq", "Merancang tabel"], ["sq", "Query bertingkat & studi kasus"], ["sq", "Window function"], ["sq", "Kohort, funnel, dan tren"], ["sq", "Query cepat"], ["sq", "Model & kualitas data"], ["sq", "Subtotal, hak akses & dialek"], ["sq", "Kasus lanjutan & wawancara"], ["py", "Meringkas & membersihkan"], ["py", "Tanggal & teks"], ["py", "Grafik & laporan"], ["py", "SQL, API, dan JSON"], ["py", "Laporan yang jalan sendiri"], ["py", "Machine learning"], ["py", "Clustering & grafik interaktif"], ["py", "Kode yang bisa dipercaya"], ["py", "Proyek akhir"], ["pb", "Membersihkan di Power Query"], ["pb", "Visual yang tepat"], ["pb", "Model bintang"], ["pb", "Measure pertama"], ["pb", "Laporan yang bisa ditelusuri"], ["pb", "CALCULATE dan konteks"], ["pb", "Membandingkan waktu"], ["pb", "Satu layar, lima detik"], ["pb", "Model yang cepat"], ["pb", "Berbagi dan mengamankan"], ["pb", "Import, DirectQuery & Direct Lake"], ["pb", "Visual AI, Copilot & tampilan HP"], ["pb", "Proyek portofolio"], ["st", "Peluang dan distribusi"], ["st", "Sampel dan ketidakpastian"], ["st", "Logika uji hipotesis"], ["st", "Uji proporsi & chi-square"], ["st", "Korelasi & regresi sederhana"], ["st", "Uji statistik di Excel"], ["st", "Uji hipotesis & regresi di Python"], ["st", "Regresi berganda & logistik"], ["st", "Validitas & reliabilitas kuesioner"], ["st", "Saat datanya tidak normal"], ["st", "Eksperimen A/B"], ["ed", "Kenalan dengan data"], ["ed", "Satu kolom dulu"], ["ed", "Data yang hilang"], ["ed", "Boxplot dan data miring"], ["ed", "Membandingkan kelompok"], ["ed", "Waktu dan keanehan"], ["ed", "Hubungan banyak kolom"], ["ed", "Ulasan dan teks"], ["ed", "Studi kasus sampai laporan"], ["ed", "Dari angka ke keputusan"], ["hr", "Manajemen kinerja"], ["hr", "Gaji & aturan kerja"], ["hr", "Engagement & hubungan karyawan"], ["hr", "Keselamatan kerja (K3)"], ["hr", "Analisis jabatan & kompetensi"], ["hr", "Payroll dari absensi ke gaji"], ["hr", "People analytics: studi kasus"], ["hr", "Mogok kerja & pekerja asing"], ["hr", "Perencanaan tenaga kerja"], ["hr", "Desain organisasi & perubahan"], ["hr", "Talenta, budaya & inklusi"], ["hr", "Karier & portofolio"], ["mk", "Biaya dan hasil iklan"], ["mk", "Nilai pelanggan"], ["mk", "Riset pasar & positioning"], ["mk", "Survei pelanggan"], ["mk", "UTM & Google Analytics"], ["mk", "Segmentasi pelanggan"], ["mk", "Retensi dan kohort"], ["mk", "Atribusi dan anggaran"], ["mk", "SEO & konten"], ["mk", "Uji dampak iklan"], ["mk", "Marketing mix modeling"], ["sl", "Produk dan wilayah"], ["sl", "Perilaku pembelian"], ["sl", "Penetapan harga"], ["sl", "Dampak promo"], ["sl", "Penjualan di marketplace"], ["sl", "Target dan kinerja tim"], ["sl", "Pipeline penjualan"], ["sl", "Meramal penjualan"], ["sl", "Data CRM"], ["sl", "Pembagian wilayah"], ["sl", "Merancang komisi"], ["ku", "Margin dan titik impas"], ["ku", "Anggaran dan realisasi"], ["ku", "Pembukuan sampai laporan"], ["ku", "Rasio keuangan"], ["ku", "Harga pokok & nilai persediaan"], ["ku", "Arus kas dan neraca"], ["ku", "Piutang dan persediaan"], ["ku", "Proyeksi dan kelayakan"], ["ku", "Pinjaman & cicilan"], ["ku", "Pajak usaha"], ["ku", "Model tiga laporan & valuasi"]];
export const PETA = {"analis": ["ed-l1", "da-l1", "sq-l1", "st-l1", "da-l2", "sq-l2", "pb-l1", "sl-l1", "pb-l2", "py-l1", "st-l2", "ed-l2"], "hr": ["hr-l1", "da-l1", "hr-l2", "st-l1", "da-l2", "hr-l3", "st-l2", "hr-l4"], "bisnis": ["da-l1", "sl-l1", "mk-l1", "ku-l1", "st-l1", "mk-l2", "sl-l2", "ku-l2", "pb-l1"]};
export const TAHAP = [["Bongkahan", "Masih berkulit. Warnanya baru mengintip."], ["Dipotong", "Kulitnya mulai lepas, warnanya mulai kelihatan."], ["Dibentuk", "Sudah melengkung, tinggal menghaluskan."], ["Digosok", "Cahaya sudah tembus. Hampir jadi."], ["Jadi cincin", "Dipoles, diikat perak, siap dipakai."]];
export const JALUR = {
 "da": {
  "nama": "Excel",
  "kelompok": "alat",
  "rumah": "excel",
  "level": [
   "Beginner",
   "Junior",
   "Intermediate",
   "Advanced"
  ],
  "batu": "bacan",
  "nama_batu": "Bacan",
  "asal": "Halmahera Selatan, Maluku Utara",
  "kekuatan": "Membuat angka berantakan jadi jawaban.",
  "posisi": [
   "Merapikan data ke dalam tabel dan menjawab pertanyaan \"berapa\" dengan rumus.",
   "Menggabungkan tabel, membereskan data kotor, dan meringkas ribuan baris dengan PivotTable.",
   "Membuat dashboard satu halaman, mengimpor data tanpa kerja ulang, dan menulis fungsi sendiri.",
   "Membangun model data, meramal, dan mengubah pekerjaan berulang jadi satu tombol."
  ]
 },
 "sq": {
  "nama": "SQL",
  "kelompok": "alat",
  "rumah": "sql",
  "level": [
   "Beginner",
   "Junior",
   "Intermediate",
   "Advanced"
  ],
  "batu": "spiritus",
  "nama_batu": "Spiritus",
  "asal": "Baturaja, Sumatera Selatan",
  "kekuatan": "Bertanya langsung ke database.",
  "posisi": [
   "Mengambil, menyaring, dan meringkas data dari satu tabel.",
   "Menggabungkan beberapa tabel dan merancang tabel sendiri.",
   "Menulis query bertingkat, membandingkan antarwaktu, dan membaca kohort.",
   "Membuat query cepat, merancang model data dan hak aksesnya, dan menjawab soal wawancara tingkat lanjut."
  ]
 },
 "py": {
  "nama": "Python",
  "kelompok": "alat",
  "rumah": "python",
  "level": [
   "Beginner",
   "Junior",
   "Intermediate",
   "Advanced"
  ],
  "batu": "wonogiri",
  "nama_batu": "Fire Opal",
  "asal": "Wonogiri, Jawa Tengah",
  "kekuatan": "Kerja sekali, jalan berkali-kali.",
  "posisi": [
   "Menulis kode kecil, memahami pesan error, dan membuka data dengan pandas.",
   "Membersihkan, menggabungkan, dan menggambar data tanpa menyentuh Excel.",
   "Menarik data dari API dan database, dan membuat laporan yang jalan sendiri.",
   "Melatih model prediksi, mengelompokkan pelanggan, menulis kode yang bisa dipercaya, dan merilis proyek akhir."
  ]
 },
 "pb": {
  "nama": "Power BI",
  "kelompok": "alat",
  "rumah": "power-bi",
  "level": [
   "Beginner",
   "Junior",
   "Intermediate",
   "Advanced"
  ],
  "batu": "belimbing",
  "nama_batu": "Belimbing",
  "asal": "Nagan Raya, Aceh",
  "kekuatan": "Dashboard yang dibuka orang.",
  "posisi": [
   "Memuat data, membersihkannya, dan memilih visual yang tepat.",
   "Menyusun model bintang, menulis measure, dan membuat laporan yang bisa ditelusuri.",
   "Menguasai CALCULATE, membandingkan waktu, dan merancang satu layar yang terbaca dalam lima detik.",
   "Mempercepat model, mengatur siapa boleh melihat apa, memeriksa jawaban AI, dan menyelesaikan proyek portofolio."
  ]
 },
 "st": {
  "nama": "Statistik",
  "kelompok": "dasar",
  "rumah": "statistik",
  "level": [
   "Dasar",
   "Lanjut"
  ],
  "batu": "kecubung",
  "nama_batu": "Kecubung",
  "asal": "Ketapang, Kalimantan Barat",
  "kekuatan": "Membedakan pola dari kebetulan.",
  "posisi": [
   "Meringkas data dengan ukuran yang tepat, menguji persentase, dan menarik garis regresi.",
   "Memisahkan beberapa penyebab sekaligus, menguji kuesioner, dan merancang eksperimen A/B."
  ]
 },
 "ed": {
  "nama": "EDA",
  "kelompok": "dasar",
  "rumah": "eda",
  "level": [
   "Dasar",
   "Lanjut"
  ],
  "batu": "kalimaya",
  "nama_batu": "Kalimaya",
  "asal": "Lebak, Banten",
  "kekuatan": "Mengenal data sebelum menyimpulkan.",
  "posisi": [
   "Memeriksa file yang baru diterima, menangani data yang hilang, dan membandingkan sebaran.",
   "Menelusuri sebuah masalah dari satu pertanyaan sampai rekomendasi satu halaman."
  ]
 },
 "hr": {
  "nama": "HR",
  "kelompok": "bisnis",
  "rumah": "hr",
  "level": [
   "Beginner",
   "Junior",
   "Intermediate",
   "Advanced"
  ],
  "batu": "raflesia",
  "nama_batu": "Raflesia",
  "asal": "Bengkulu",
  "kekuatan": "Paham orang di balik datanya.",
  "posisi": [
   "Paham siklus kerja HR, dari membuka lowongan sampai karyawan betah.",
   "Mengelola kinerja, gaji, aturan kerja, keselamatan, dan hubungan karyawan.",
   "Menganalisis jabatan, menghitung payroll, dan memecahkan kasus turnover dengan data.",
   "Merencanakan tenaga kerja, merancang organisasi, menyiapkan talenta, dan jadi mitra bisnis."
  ]
 },
 "mk": {
  "nama": "Marketing",
  "kelompok": "bisnis",
  "rumah": "marketing",
  "level": [
   "Dasar",
   "Lanjut"
  ],
  "batu": "pancawarna",
  "nama_batu": "Pancawarna",
  "asal": "Garut, Jawa Barat",
  "kekuatan": "Tahu iklan mana yang membawa pembeli.",
  "posisi": [
   "Menentukan siapa yang dilayani, membaca corong dan biaya iklan, dan tahu dari mana pembelinya datang.",
   "Mengukur retensi, menguji dampak iklan per kota, dan membagi anggaran dengan marketing mix modeling."
  ]
 },
 "sl": {
  "nama": "Sales",
  "kelompok": "bisnis",
  "rumah": "sales",
  "level": [
   "Dasar",
   "Lanjut"
  ],
  "batu": "solar",
  "nama_batu": "Bio Solar",
  "asal": "Nagan Raya, Aceh",
  "kekuatan": "Menjelaskan kenapa penjualan naik atau turun.",
  "posisi": [
   "Memecah penjualan sampai ketemu sebabnya, menetapkan harga, dan menghitung laba bersih promo dan marketplace.",
   "Membereskan data CRM, meramal penjualan, membagi wilayah, dan merancang komisi yang adil."
  ]
 },
 "ku": {
  "nama": "Keuangan",
  "kelompok": "bisnis",
  "rumah": "keuangan",
  "level": [
   "Dasar",
   "Lanjut"
  ],
  "batu": "es",
  "nama_batu": "Kecubung Es",
  "asal": "Pontianak, Kalimantan Barat",
  "kekuatan": "Omzet naik belum tentu untung.",
  "posisi": [
   "Mencatat transaksi sampai jadi laporan, membaca rasio, dan menghitung harga pokok serta titik impas.",
   "Mengikuti uangnya sampai ke kas, menghitung cicilan dan pajak, lalu membuat proyeksi tiga laporan."
  ]
 }
};
export const DISPLAY_ORDER = ["00-mulai-di-sini", "da-02-excel-fondasi", "da-03-excel-rumus-inti", "da-04-excel-lookup-tanggal-teks", "da-05-excel-data-cleaning", "da-06-excel-pivottable", "da-07-excel-visualisasi-dashboard", "da-10-power-query", "da-13-rumus-modern", "da-14-grafik-lanjutan", "da-11-model-data-dan-dax", "da-12-skenario-dan-peramalan", "da-15-makro", "sq-01-mengambil-data", "sq-02-meringkas-data", "sq-05-teks-tanggal-kosong", "sq-03-menggabungkan-tabel", "sq-06-subquery-dan-himpunan", "sq-07-merancang-tabel", "sq-04-query-bertingkat", "sq-08-window-function", "sq-09-kohort-dan-funnel", "sq-10-query-cepat", "sq-11-model-dan-kualitas-data", "sq-13-rollup-hak-akses-dan-dialek", "sq-12-kasus-senior", "py-01-dasar-python", "py-05-logika-fungsi-error", "py-02-pandas", "py-03-meringkas-dan-membersihkan", "py-06-tanggal-dan-teks", "py-04-grafik-dan-statistik", "py-08-sql-api-json", "py-09-laporan-otomatis", "py-10-machine-learning", "py-13-clustering-dan-grafik-interaktif", "py-11-kode-yang-bisa-dipercaya", "py-12-proyek-akhir", "pb-01-laporan-pertama", "pb-02-membersihkan-di-power-query", "pb-03-visual-yang-tepat", "pb-04-model-bintang", "pb-05-measure-pertama", "pb-06-laporan-yang-bisa-ditelusuri", "pb-07-calculate-dan-konteks", "pb-08-membandingkan-waktu", "pb-09-satu-layar-lima-detik", "pb-10-model-yang-cepat", "pb-11-berbagi-dan-mengamankan", "pb-13-mode-penyimpanan-dan-pembaruan", "pb-14-visual-ai-copilot-dan-hp", "pb-12-proyek-portofolio", "st-01-pusat-dan-sebaran", "st-02-peluang-dan-distribusi", "st-03-sampel-dan-ketidakpastian", "st-05-logika-uji-hipotesis", "st-06-proporsi-dan-chi-square", "st-07-korelasi-dan-regresi", "da-08-statistik-untuk-analis", "py-07-uji-hipotesis-dan-regresi", "st-08-regresi-berganda-dan-logistik", "st-09-validitas-dan-reliabilitas", "st-10-data-yang-tidak-normal", "st-04-eksperimen-ab", "da-01-apa-itu-data-analyst", "ed-01-kenalan-dengan-data", "ed-02-satu-kolom-dulu", "ed-05-data-yang-hilang", "ed-06-boxplot-dan-data-miring", "ed-03-membandingkan-kelompok", "ed-04-waktu-dan-keanehan", "ed-07-hubungan-banyak-kolom", "ed-08-ulasan-dan-teks", "ed-09-studi-kasus-kafe", "da-09-langkah-berikutnya", "hr-01-peta-dunia-hr", "hr-02-rekrutmen-dan-seleksi", "hr-03-onboarding-dan-pengembangan", "hr-04-manajemen-kinerja", "hr-05-kompensasi-dan-aturan-ketenagakerjaan", "hr-06-engagement-dan-hubungan-karyawan", "hr-14-keselamatan-kerja", "hr-09-analisis-jabatan", "hr-10-payroll", "hr-07-people-analytics", "hr-15-mogok-kerja-dan-pekerja-asing", "hr-11-perencanaan-tenaga-kerja", "hr-12-desain-organisasi", "hr-13-talenta-budaya-dan-inklusi", "hr-08-karier-dan-portofolio", "mk-01-corong-pemasaran", "mk-02-biaya-dan-hasil-iklan", "mk-03-nilai-pelanggan", "mk-07-riset-pasar-dan-positioning", "mk-08-survei-pelanggan", "mk-09-utm-dan-google-analytics", "mk-04-segmentasi-rfm", "mk-05-retensi-dan-kohort", "mk-06-atribusi-dan-anggaran", "mk-10-seo-dan-konten", "mk-11-uji-dampak-iklan", "mk-12-marketing-mix-modeling", "sl-01-membaca-penjualan", "sl-02-produk-dan-wilayah", "sl-03-perilaku-pembelian", "sl-07-penetapan-harga", "sl-08-dampak-promo", "sl-09-penjualan-di-marketplace", "sl-04-target-dan-tim", "sl-05-pipeline-penjualan", "sl-06-meramal-penjualan", "sl-10-data-crm", "sl-11-pembagian-wilayah", "sl-12-komisi", "ku-01-membaca-laba-rugi", "ku-02-margin-dan-titik-impas", "ku-03-anggaran-dan-realisasi", "ku-07-pembukuan-dan-laporan", "ku-08-rasio-keuangan", "ku-09-harga-pokok-dan-persediaan", "ku-04-arus-kas-dan-neraca", "ku-05-piutang-dan-persediaan", "ku-06-proyeksi-dan-kelayakan", "ku-10-pinjaman-dan-cicilan", "ku-11-pajak-usaha", "ku-12-model-tiga-laporan"];
export const PRAKTIK = {"da-l1": "praktik-excel-1", "da-l2": "praktik-excel-2", "da-l3": "praktik-excel-3", "da-l4": "praktik-excel-4", "sq-l1": "praktik-sql-1", "sq-l2": "praktik-sql-2", "sq-l3": "praktik-sql-3", "sq-l4": "praktik-sql-4", "py-l1": "praktik-python-1", "py-l2": "praktik-python-2", "py-l3": "praktik-python-3", "py-l4": "praktik-python-4", "pb-l1": "praktik-power-bi-1", "pb-l2": "praktik-power-bi-2", "pb-l3": "praktik-power-bi-3", "pb-l4": "praktik-power-bi-4", "st-l1": "praktik-statistik-1", "st-l2": "praktik-statistik-2", "ed-l1": "praktik-eda-1", "ed-l2": "praktik-eda-2", "hr-l1": "praktik-hr-1", "hr-l2": "praktik-hr-2", "hr-l3": "praktik-hr-3", "hr-l4": "praktik-hr-4", "mk-l1": "praktik-marketing-1", "mk-l2": "praktik-marketing-2", "sl-l1": "praktik-sales-1", "sl-l2": "praktik-sales-2", "ku-l1": "praktik-keuangan-1", "ku-l2": "praktik-keuangan-2"};
export const PROYEK = [{"id": "01", "slug": "proyek-pesanan-ramai-uangnya-turun", "judul": "Pesanan ramai, uangnya turun", "tingkat": "Junior", "angka": 6, "rubrik": 8}, {"id": "02", "slug": "proyek-kampanye-mana-yang-dihentikan", "judul": "Kampanye mana yang dihentikan", "tingkat": "Junior", "angka": 6, "rubrik": 8}, {"id": "03", "slug": "proyek-checkout-baru", "judul": "Checkout baru, dipasang atau tidak", "tingkat": "Intermediate", "angka": 6, "rubrik": 8}, {"id": "04", "slug": "proyek-diskon-pelanggan-baru", "judul": "Diskon pelanggan baru", "tingkat": "Intermediate", "angka": 6, "rubrik": 8}, {"id": "05", "slug": "proyek-lima-ratus-hadiah", "judul": "Lima ratus hadiah akhir tahun", "tingkat": "Intermediate", "angka": 6, "rubrik": 8}, {"id": "06", "slug": "proyek-gudang-retur-penuh", "judul": "Gudang retur penuh", "tingkat": "Junior", "angka": 6, "rubrik": 8}, {"id": "07", "slug": "proyek-ongkir-luar-jawa", "judul": "Ongkir luar Jawa", "tingkat": "Intermediate", "angka": 6, "rubrik": 8}, {"id": "08", "slug": "proyek-angka-yang-tidak-pernah-cocok", "judul": "Angka yang tidak pernah cocok", "tingkat": "Junior", "angka": 6, "rubrik": 8}, {"id": "09", "slug": "proyek-stok-ramadan", "judul": "Stok Ramadan 2027", "tingkat": "Advanced", "angka": 6, "rubrik": 8}, {"id": "10", "slug": "proyek-satu-layar-untuk-direksi", "judul": "Satu layar untuk direksi", "tingkat": "Advanced", "angka": 6, "rubrik": 8}];
export const AMBANG = {"kuis": 7, "ujian": 7, "praktik": 6};
export const SOAL_PRAKTIK = 8;
export const EXAM_QUESTION_COUNT = 30;
export const STORAGE_KEY = 'coba-bdh:progress:v1';
