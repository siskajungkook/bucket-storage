# Cloud Bucket Storage v2

Project React + Vite dengan Supabase Storage sebagai backend (BaaS).

## Fitur
- Lima bucket akademik.
- Daftar folder dan file, termasuk subfolder.
- Membuat folder dengan placeholder `.keep`.
- Upload beberapa file.
- Download langsung menggunakan Blob (bukan membuka preview).
- Hapus file dan hapus folder beserta isinya.
- Pencarian file secara rekursif.
- Tidak memerlukan login; akses publik diatur oleh Storage Policies.

## 1. Instalasi
Ekstrak ZIP, buka folder yang berisi `package.json` di VS Code, lalu jalankan:
```bash
npm install
```

## 2. Konfigurasi Supabase
Di Supabase Dashboard → Project Settings → API Keys, salin Project URL dan Publishable Key. Buat file `.env` di folder utama (sejajar dengan package.json), isi:
```env
VITE_SUPABASE_URL=https://YOUR-PROJECT-ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_KEY
```
Jangan gunakan Secret Key atau service_role key di frontend.

## 3. Bucket dan policies
Buka Supabase → SQL Editor, salin dan jalankan isi `supabase-policies.sql`. Periksa Storage → Buckets.
ID bucket yang digunakan kode:
- Bucket Akademik
- Bucket Dosen
- Bucket Materi
- Bucket Administrasi
- Bucket Arsip

ID bucket harus sama persis. Jika bucket yang sudah dibuat memiliki ID berbeda, sesuaikan `src/data/buckets.js` dan SQL policies. Jangan membuat bucket duplikat.

## 4. Jalankan lokal
```bash
npm run dev
```
Buka URL localhost yang diberikan Vite. Untuk build test:
```bash
npm run build
```

## 5. Deploy Vercel
Push project ke GitHub, import repository di Vercel, pilih Vite, Build Command `npm run build`, Output Directory `dist`. Tambahkan Environment Variables `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`, lalu Deploy.

## Keamanan
Policies ini mengizinkan role `anon` membaca, mengunggah, dan menghapus objek pada kelima bucket. Siapa pun yang mengetahui alamat website dapat mengubah isi storage. Ini hanya cocok untuk demonstrasi tugas. Jangan gunakan untuk menyimpan data pribadi atau dokumen akademik sensitif. Untuk penggunaan nyata, terapkan autentikasi dan pembatasan hak akses.
