AmanahMasjid

Sistem informasi Masjid Al-Amanah berbasis web dengan penerapan prinsip amanah dan pelindungan data pribadi jamaah.

Proyek mata kuliah ICT dan Islam, Teknik Informatika, UIN Sunan Gunung Djati Bandung. Dosen pengampu: Maulana Hasan.

Tautan
Bagian	Alamat
Aplikasi (frontend, Vercel)	https://amanahmasjid.vercel.app
REST API (backend, Railway)	https://uasictdanislam-production-d23494e6.up.railway.app/api

Contoh rute publik yang bisa dibuka di peramban: /api/activities dan /api/announcements.

Latar Belakang

Informasi masjid seperti jadwal kajian dan pengumuman sering disampaikan lewat pengeras suara atau pesan berantai sehingga mudah terlewat. Sistem ini menyatukannya dalam satu web. Karena sistem menyimpan data jamaah, data tersebut diperlakukan sebagai amanah: dipakai sesuai tujuan, hanya diakses pihak yang berwenang, dan dapat dihapus oleh pemiliknya.

Landasan yang dipakai: QS. An-Nisa ayat 58, QS. An-Nur ayat 27, QS. Al-Hujurat ayat 12, QS. At-Taubah ayat 18, dan UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi.

Cakupan: satu masjid. Keuangan, donasi, dan zakat tidak termasuk.

Fitur per Peran
Peran	Kemampuan
Pengunjung	Melihat kegiatan dan pengumuman publik
Jamaah	Melihat pengumuman yang terbit, mengelola profil, melihat dan mengekspor data sendiri, menghapus akun
Pengurus	Mengelola kegiatan dan pengumuman, termasuk draf
Admin	Mengelola pengguna, peran, status akun, dan profil masjid

Fitur privasi:

Pendaftaran mewajibkan persetujuan (consent). Akun baru otomatis berperan jamaah.
Ekspor data (JSON) dan hapus akun meminta password ulang dan dibatasi 5 permintaan per menit.
Saat akun dihapus, log lama dianonimkan dan token dicabut.
Saat peran atau status akun diubah, token lama pengguna itu dicabut.
Teknologi
Backend: Laravel 13, PHP 8.4, Laravel Sanctum, MySQL
Frontend: React, TypeScript, Vite
Deployment: Vercel (frontend), Railway (backend dan MySQL)
Daftar Endpoint Utama
Metode	Rute	Keterangan
POST	/api/register	Daftar (wajib consent)
POST	/api/login	Masuk, mengembalikan token
POST	/api/logout	Keluar
GET, PUT	/api/profile	Lihat dan ubah profil sendiri
POST	/api/account/export	Ekspor data sendiri
DELETE	/api/account	Hapus akun sendiri
GET, POST, PUT, DELETE	/api/activities	Kegiatan
GET, POST, PUT, DELETE	/api/announcements	Pengumuman
GET, POST, PUT, DELETE	/api/mosque-profiles	Profil masjid
GET, POST, PUT	/api/users	Kelola pengguna (admin)
GET	/api/admin/dashboard, /api/pengurus/dashboard, /api/jamaah/dashboard	Dashboard per peran

Rute yang butuh login memakai header Authorization: Bearer <token>.

Menjalankan Secara Lokal

Prasyarat: PHP 8.4, Composer, Node.js, dan MySQL.

Backend (jalankan di folder yang berisi artisan):

bash
composer install
cp .env.example .env
php artisan key:generate
# isi DB_* di .env sesuai MySQL lokal
php artisan migrate
php artisan serve

API berjalan di http://127.0.0.1:8000/api.

Frontend (jalankan di folder yang berisi package.json frontend):

bash
npm install
npm run dev

Alamat backend diatur lewat variabel VITE_API_URL. Bila tidak diisi, frontend memakai http://127.0.0.1:8000/api.

Pemeriksaan dan build produksi frontend:

bash
npm run lint
npm run build
Variabel Lingkungan (Produksi)

Nilai rahasia tidak disimpan di repositori, hanya diatur di layanan hosting.

Variabel	Keterangan
APP_ENV	production
APP_DEBUG	false
APP_KEY	Dihasilkan dengan php artisan key:generate --show
LOG_CHANNEL	stderr
DB_CONNECTION	mysql
DB_HOST, DB_PORT, DB_DATABASE, DB_USERNAME, DB_PASSWORD	Mengacu pada variabel layanan MySQL
SESSION_DRIVER, CACHE_STORE	file
RAILPACK_PHP_VERSION	8.4
VITE_API_URL	Alamat API (diatur di Vercel)
Akun Awal

Basis data baru tidak berisi akun. Akun jamaah dibuat lewat POST /api/register. Akun pengurus dan admin dibuat atau diubah perannya secara terpisah (seeder atau php artisan tinker), karena pendaftaran selalu menghasilkan peran jamaah.

Keterbatasan yang Diketahui
Telepon dan alamat pada tabel users masih tersimpan tanpa enkripsi.
Halaman log akses admin masih memakai data contoh, dan riwayat persetujuan belum membaca tabel consents.
Persetujuan belum bisa ditarik terpisah dari penghapusan akun.
Token login disimpan di localStorage, yang rentan jika ada celah XSS.
Pengujian otomatis hak akses dan privasi belum tersedia.

Evaluasi ini berdasarkan telaah kode dan fitur, bukan audit keamanan penuh atau fatwa resmi.

Tim
Nadhifa Zahra Syaifi
Naila Ramadhani
Suci Ramadhani Siregar
Tsulsi Khoirunisa