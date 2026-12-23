# Catatan Pemeriksaan — Tipe C: Katalog Produk UMKM Pesisir

**Mata kuliah:** Praktikum Perancangan Web (INF11194)  
**Cakupan:** Pertemuan minggu 9–15  
**Tipe kasus:** C — Katalog Produk UMKM Pesisir  
**Berkas utama:** `index.html`, `css/style.css`, `js/script.js`, `assets/logo.svg`

---

## 1. Fitur JavaScript (`js/script.js`)

| No. | Fitur | Perilaku |
|-----|-------|----------|
| 1 | Pencarian teks | Mencari pada **nama, deskripsi, dan kategori** ketiga kartu. Tidak membedakan huruf besar/kecil, spasi berlebih, atau tanda baca aksen. Tombol × dan tombol Esc menghapus kata kunci. |
| 2 | Filter kategori | Dropdown `<select>` berisi **Semua, Camilan, Bumbu**. Filter dapat digabung dengan pencarian (keduanya harus cocok). |
| 3 | Reset | Tombol **Reset** di toolbar dan **Tampilkan semua produk** di pesan kosong mengosongkan pencarian, mengembalikan kategori ke *Semua*, menampilkan 3 kartu, dan memfokuskan kolom pencarian. |
| 4 | Pesan tanpa hasil | Jika tidak ada kartu yang cocok, grid disembunyikan dan muncul panel *"Produk tidak ditemukan"* beserta tombol reset. Status `role="status"` mengumumkan jumlah hasil dan kriteria yang aktif. |
| 5 | Validasi formulir | Validasi sisi klien untuk **nama** (wajib, minimal 3 karakter), **email** (wajib, format valid), **topik** (wajib dipilih), dan **pesan** (wajib, minimal 10 karakter, maksimal 500 karakter). Pesan galat tampil di bawah tiap kolom, kolom ditandai `aria-invalid`, fokus pindah ke kolom tidak valid pertama, dan muncul ringkasan galat di atas formulir. Validasi langsung berjalan setelah kolom disentuh atau setelah percobaan kirim. |
| 6 | Umpan balik berhasil | Jika semua data valid, formulir disembunyikan dan panel berhasil tampil berisi nama, topik, dan email pengirim. Data tidak dikirim ke server. Tombol **Kirim pesan lain** mengembalikan formulir kosong. |
| 7 | Pendukung | Tahun footer otomatis. Semua teks dari pengguna ditampilkan dengan `textContent` agar aman dari injeksi HTML. |

---

## 2. Hasil pemeriksaan

Pemeriksaan dijalankan di Google Chrome (mode headless) pada `index.html` dengan skrip uji browser. **Hasil akhir: 203 dari 203 pemeriksaan lulus.**

### a. Pencarian

| Uji | Hasil yang diharapkan | Hasil |
|-----|-----------------------|-------|
| `sambal` | 1 kartu: Sambal bilis; tombol × tampil | Sesuai |
| `KEMASAN 150` | 1 kartu: Sambal bilis (tidak peka huruf besar/kecil, cocok pada deskripsi) | Sesuai |
| `   SAMBAL   ` | 1 kartu: Sambal bilis (spasi berlebih diabaikan) | Sesuai |
| `camilan` | 2 kartu: Kerupuk gonggong, Keripik kelapa | Sesuai |
| `durian` | 0 kartu, panel kosong tampil, grid tersembunyi, status "Tidak ada produk yang cocok…" | Sesuai |
| Tombol × / Esc | Kata kunci terhapus, 3 kartu tampil kembali | Sesuai |

### b. Filter kategori dan reset

| Uji | Hasil yang diharapkan | Hasil |
|-----|-----------------------|-------|
| Kategori **Bumbu** | 1 kartu: Sambal bilis; status menyebut "kategori Bumbu" | Sesuai |
| Kategori **Camilan** | 2 kartu: Kerupuk gonggong, Keripik kelapa | Sesuai |
| Camilan + `kerupuk` | 1 kartu: Kerupuk gonggong | Sesuai |
| Camilan + `sambal` | 0 kartu, panel kosong tampil dengan kriteria lengkap | Sesuai |
| **Reset** toolbar | Semua kartu tampil, pencarian kosong, kategori ke *Semua*, panel kosong hilang, fokus ke kolom pencarian | Sesuai |
| **Tampilkan semua produk** | Semua kartu tampil, pencarian dan kategori direset, fokus ke kolom pencarian | Sesuai |

### c. Formulir

| Uji | Hasil yang diharapkan | Hasil |
|-----|-----------------------|-------|
| Kirim kosong | 4 pesan galat, `aria-invalid` pada semua kolom, ringkasan galat ("4 kolom"), fokus ke *Nama* | Sesuai |
| Nama `Al`, email `bukan-email`, pesan `pendek` | Galat "minimal 3 karakter", format email, dan "minimal 10 karakter"; topik valid tidak bergalat; ringkasan menyebut 3 kolom | Sesuai |
| Perbaikan data secara langsung | Pesan galat hilang otomatis saat kolom diperbaiki; ringkasan galat menutup | Sesuai |
| Email `siti@contoh.c` | Ditolak karena format email belum valid | Sesuai |
| Nama/pesan berisi spasi saja | Ditolak sebagai "wajib diisi" | Sesuai |
| Topik dikosongkan kembali | Ditolak dengan galat "Pilih salah satu topik terlebih dahulu." | Sesuai |
| Data valid (Siti Rahma, `siti.rahma@contoh.id`, Pemesanan) | Formulir tersembunyi, panel berhasil tampil dengan nama, topik, dan email; fokus ke panel; catatan "tidak dikirim ke server" tampil | Sesuai |
| **Kirim pesan lain** | Formulir kosong tampil kembali tanpa galat, fokus ke *Nama* | Sesuai |
| Input berisi tag HTML | Ditampilkan sebagai teks biasa, tidak dieksekusi | Sesuai |

### d. Tampilan responsif dan aksesibilitas

Diuji pada 14 lebar layar: 1440, 1280, 1025, 1024, 900, 768, 681, 641, 640, 600, 480, 390, 360, dan 320 piksel.

| Aspek | Hasil |
|-------|-------|
| Gulir horizontal | Tidak ada pada semua lebar uji (`scrollWidth` = `clientWidth`, tidak ada elemen keluar viewport) |
| Grid kartu | 3 kolom di desktop (> 1024 px), 2 kolom di tablet (641–1024 px), 1 kolom di ponsel (≤ 640 px) |
| Tabel tiga baris | Tepat di dalam kontainer dan pembungkusnya pada semua ukuran; kolom Produk, Ukuran, Harga tetap terbaca; di tablet/ponsel bergaya kartu berbingkai dengan baris selang-seling |
| Header/navigasi | Brand dan tautan `Produk`, `Harga`, `Pesan` selalu terlihat dan muat di viewport pada semua ukuran; tidak ada tombol hamburger |
| Judul bagian pembuka | Satu baris pada semua lebar 320–1440 px (ukuran huruf menyesuaikan di ponsel) |
| Urutan bagian | Pembuka → Ringkasan → Produk kami → Daftar produk → Formulir minat, berurutan di semua lebar |
| Console browser | Tidak ada pesan kesalahan pada desktop, tablet, maupun ponsel |
| Penanda fokus | Tautan lewati, brand, 3 tautan navigasi, tombol hero, kolom pencarian, dropdown kategori, dan tombol Reset menampilkan outline fokus yang terlihat (kuning di header/footer, biru di area konten) |
| Struktur semantik | Satu `h1` ("Produk UMKM Pesisir"), landmark `header`/`nav`/`main`/`footer` lengkap, tidak ada `id` ganda, semua kolom berlabel, semua tombol memiliki `type`, semua `aria-describedby` valid, tabel memiliki `caption` dan `scope`, bahasa `id`, hanya memuat sumber daya lokal |
| Navigasi jangkar | Klik `Produk` dan `Harga` menggulir ke bagian yang tepat; di ponsel klik `Pesan` menggulir hingga dasar halaman sehingga formulir terlihat penuh (bagian atas 118 px, bawah 791 px pada viewport 844 px) |

### e. Catatan redesain dan penyesuaian

1. **Mengikuti desain acuan:** tampilan diubah ke palet biru tua (`#19374f`), biru muda (`#dfedf5`), dan kuning (`#f2d48e`) sesuai mockup acuan. Ilustrasi produk dan menu hamburger dihapus, kartu produk menjadi polos berisi nama, badge kategori, dan deskripsi, filter kategori berubah dari pil tombol menjadi dropdown, dan kolom pencarian tidak lagi memakai ikon. Seluruh konten dan perilaku wajib tetap dipertahankan.
2. **Perbedaan dengan acuan pada tablet:** gambar acuan tablet menampilkan 3 kartu dalam satu baris, tetapi implementasi tetap memakai aturan brief 3 kolom → 2 kolom → 1 kolom sehingga pada 768 px kartu tersusun 2 kolom.
3. **Teks tetap sesuai brief:** penulisan konten memakai huruf kapital dan tanda titik yang benar (misalnya "Camilan", "Olahan laut dalam kemasan 100 gram."), meskipun beberapa label pada gambar acuan memakai huruf kecil.
4. **Penyesuaian ponsel:** judul bagian pembuka memakai ukuran fluida agar tetap satu baris seperti acuan pada lebar 390 px dan tetap muat hingga 320 px. Label "kategori" dipertahankan huruf kecil seperti acuan.
5. **Frame desain UI:** batas bawah konten diatur agar tidak terpotong: 881/900 px (desktop), 980/1024 px (tablet), dan 806/844 px (HP).
6. **Aset:** tiga ilustrasi produk SVG dari versi sebelumnya dihapus karena tidak lagi dipakai; `assets/logo.svg` diperbarui ke palet baru dan dipakai sebagai favicon.
7. **Pengujian ulang:** setelah penulisan ulang HTML/CSS/JS, seluruh 203 pemeriksaan fungsional, aksesibilitas, dan responsif dijalankan dan lulus.

---

## 3. Desain UI terpisah (JPG dalam satu ZIP)

Desain antarmuka disediakan sebagai tiga gambar JPG terpisah sesuai ukuran acuan, lalu dibungkus dalam satu berkas ZIP:

| Versi | Berkas JPG | Ukuran terverifikasi |
|-------|------------|----------------------|
| Desktop | `desain-ui/desain-ui-desktop.jpg` | 1440 × 900 px, RGB |
| Tablet | `desain-ui/desain-ui-tablet.jpg` | 768 × 1024 px, RGB |
| HP | `desain-ui/desain-ui-hp.jpg` | 390 × 844 px, RGB |

- **ZIP berisi ketiga JPG:** `desain-ui/desain-ui-responsif.zip` (isi: `desain-ui-desktop.jpg`, `desain-ui-tablet.jpg`, `desain-ui-hp.jpg`).
- Sumber desain statis: `desain-ui/sumber/purwarupa.html` dan `desain-ui/sumber/purwarupa.css` (hanya untuk ekspor gambar, bukan stylesheet situs).
- Tiga tangkapan layar halaman penuh hasil implementasi ada di `screenshots/` (`desktop-1440.png`, `tablet-768.png`, `mobile-390.png`).

---

## 4. Kesesuaian konten minimum

| Komponen | Ketersediaan |
|----------|--------------|
| Bagian pembuka | Judul **Produk UMKM Pesisir**; pesan **Pilih produk lokal dan temukan cara memesannya.**; tombol **Lihat produk** |
| Ringkasan | "Tersedia 3 produk dalam 2 kategori, camilan dan bumbu, dengan harga mulai Rp20.000. Untuk memesan, isi formulir di bagian bawah halaman." |
| Tiga kartu informasi | Kerupuk gonggong (Camilan) — "Olahan laut dalam kemasan 100 gram."; Sambal bilis (Bumbu) — "Sambal ikan bilis dalam kemasan 150 gram."; Keripik kelapa (Camilan) — "Camilan kelapa dalam kemasan 100 gram." |
| Tabel | Kolom **Produk · Ukuran · Harga**; Kerupuk gonggong / 100 g / Rp25.000; Sambal bilis / 150 g / Rp30.000; Keripik kelapa / 100 g / Rp20.000 |
| Kategori filter | Semua, Camilan, Bumbu |
| Formulir minat | Nama, Email, Topik (Pemesanan, Informasi produk, Kemitraan), Pesan |
| Komponen halaman | Header + navigasi, bagian pembuka, ringkasan, tiga kartu, tabel, formulir, footer |
