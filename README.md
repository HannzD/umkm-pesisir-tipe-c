# Produk UMKM Pesisir — Tipe C

Halaman katalog interaktif untuk Praktikum Perancangan Web (minggu 9–15), Tipe C: **Katalog Produk UMKM Pesisir**. Dibuat dengan HTML5 semantik, CSS eksternal, dan JavaScript native tanpa pustaka atau framework.

Tampilan mengikuti desain acuan: header dan footer biru tua, bagian pembuka biru muda, tombol kuning, kartu produk polos tanpa gambar, filter kategori berupa dropdown, serta tabel dan formulir bergaya datar.

## Menjalankan halaman

Buka `index.html` langsung di browser, atau jalankan server lokal sederhana dari folder ini:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Fitur interaktif

- **Pencarian teks** pada nama, deskripsi, dan kategori produk (tidak peka huruf besar/kecil; tombol × dan Esc menghapus kata kunci).
- **Filter kategori** lewat dropdown: Semua, Camilan, Bumbu; bisa digabung dengan pencarian.
- **Reset** di toolbar dan tombol **Tampilkan semua produk** di pesan tanpa hasil.
- **Validasi formulir minat** (nama, email, topik, pesan) dengan pesan galat di bawah kolom, `aria-invalid`, fokus ke kolom tidak valid pertama, dan ringkasan galat.
- **Umpan balik berhasil** di halaman setelah data valid (tanpa mengirim ke server), dengan tombol **Kirim pesan lain**.
- Navigasi `Produk`, `Harga`, `Pesan` selalu terlihat di semua ukuran layar, tanpa tombol hamburger.

## Desain UI (JPG dalam satu ZIP)

Desain antarmuka dipisah menjadi tiga gambar JPG dan dibungkus dalam satu ZIP:

- **`desain-ui/desain-ui-responsif.zip`** — berisi:
  - `desain-ui-desktop.jpg` (1440 × 900)
  - `desain-ui-tablet.jpg` (768 × 1024)
  - `desain-ui-hp.jpg` (390 × 844)

File JPG yang sama juga tersedia terpisah di folder `desain-ui/`. Sumber desain statis ada di `desain-ui/sumber/`.

## Isi folder

| Berkas / folder | Keterangan |
|-----------------|------------|
| `index.html` | Halaman utama: header + navigasi, bagian pembuka, ringkasan, tiga kartu produk, tabel daftar produk, formulir minat, footer. |
| `css/style.css` | Lembar gaya eksternal: token warna, tipografi, tata letak, komponen, media query (3 kolom → 2 kolom → 1 kolom), dan penanda fokus. |
| `js/script.js` | Pencarian, filter kategori, reset, pesan tanpa hasil, validasi formulir, umpan balik berhasil, dan tahun footer otomatis. |
| `assets/logo.svg` | Ikon tab browser (favicon) bergaya biru tua dan kuning. |
| `desain-ui/` | Tiga gambar desain UI (JPG), satu berkas ZIP berisi ketiganya, serta sumber desain di `sumber/`. |
| `screenshots/` | Tiga tangkapan layar halaman penuh: `desktop-1440.png`, `tablet-768.png`, `mobile-390.png`. |
| `docs/catatan-pemeriksaan.md` | Catatan singkat fitur JavaScript dan hasil pemeriksaan. |

## Ringkasan pemeriksaan

- Pencarian teks, filter kategori dropdown, kombinasi keduanya, reset, dan pesan tanpa hasil berfungsi.
- Validasi formulir (nama, email, topik, pesan) berjalan dan umpan balik berhasil tampil di halaman tanpa mengirim data ke server.
- Diuji pada 14 lebar layar (320–1440 px): tidak ada gulir horizontal, kartu tersusun 3/2/1 kolom, tabel tetap di dalam kontainernya, judul bagian pembuka tidak terpotong, dan console browser bebas galat.
- Hasil akhir: **203 dari 203 pemeriksaan lulus**.
