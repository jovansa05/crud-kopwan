# Aplikasi CRUD Sederhana

Aplikasi web sederhana untuk mengelola data produk dengan operasi CRUD (Create, Read, Update, Delete).

## Fitur
- Tambah produk baru
- Lihat daftar produk
- Edit produk yang sudah ada
- Hapus produk
- Responsif design

## Teknologi yang Digunakan
- Frontend: HTML, CSS, JavaScript
- Backend: PHP
- Database: MySQL

## Cara Menjalankan di Localhost

1. Pastikan Anda memiliki XAMPP, WAMP, atau LAMP stack yang terinstall
2. Clone atau download file-file aplikasi ini
3. Letakkan folder aplikasi di dalam direktori `htdocs` (XAMPP) atau `www` (WAMP)
4. Buat database MySQL dengan nama `crud_app`
5. Buka phpMyAdmin dan import file SQL jika diperlukan (tabel akan dibuat otomatis)
6. Akses aplikasi melalui browser: `http://localhost/crud-app`

## Deployment ke Azure

1. Buat akun Azure dan login ke Azure Portal
2. Buat App Service baru
3. Pilih runtime stack PHP
4. Upload file-file aplikasi ke App Service
5. Konfigurasi database Azure MySQL jika diperlukan
6. Sesuaikan koneksi database di file `server.php`

## Catatan
- Aplikasi ini dibuat untuk tujuan pembelajaran dan tugas komputasi awan
- Untuk penggunaan produksi, perlu dilakukan penambahan keamanan dan validasi data