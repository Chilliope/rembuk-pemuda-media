# Rembuk Pemuda Media

Frontend portal media dan kolaborasi anak muda. Dibangun dengan React, Vite, Tailwind CSS v4, Anime.js, dan Lucide. Homepage mengambil artikel, kategori, dan agenda dari Ruang Pemuda API. Dashboard internal tersedia pada route `/admin`.

## Tech stack
- React 19 + Vite
- Tailwind CSS v4 via `@tailwindcss/vite`
- Anime.js v4 untuk animasi entrance dan reveal
- Lucide React untuk ikon
- Fetch API dengan cookie credentials untuk komunikasi REST
- JavaScript ES Modules

## Menjalankan project
1. Install dependency:
   ```bash
   npm install
   ```
2. Buat file `.env` berdasarkan `.env.example`:
   ```env
   VITE_API_URL=http://localhost:3000/api/v1
   ```
3. Pastikan Ruang Pemuda API berjalan, database sudah dibuat, dan migration sudah dijalankan.
4. Jalankan frontend:
   ```bash
   npm run dev
   ```

Build production:
```bash
npm run build
npm run preview
```

## Routes
- `/` — portal publik Rembuk Pemuda.
- `/admin` — dashboard admin dengan floating sidebar, workspace cards, dan tampilan responsif. Login diarahkan melalui Google OAuth pada backend.

## Integrasi API homepage
- `GET /articles?per_page=7` — artikel terbit.
- `GET /categories` — daftar topik.
- `GET /events` — agenda mendatang.
- `GET /media?type=image` — galeri foto dari URL eksternal.
- `GET /media?type=document` — arsip dokumen eksternal.

## Autentikasi frontend
Semua request API menggunakan `credentials: 'include'` agar browser mengirim session cookie HttpOnly. Frontend tidak menyimpan access token di localStorage. Dashboard memeriksa `GET /auth/me`, memulai login melalui `GET /auth/google`, dan mengakhiri sesi melalui `POST /auth/logout`.

Base URL API diatur melalui `VITE_API_URL`. Jika tidak diisi, frontend menggunakan `http://localhost:3000/api/v1`.

## Struktur utama
```
src/
├── components/
├── lib/
│   └── api.js
├── pages/
│   └── admin/
│       └── AdminDashboard.jsx
├── App.jsx
├── main.jsx
└── styles.css
```

## Arah desain
Portal publik menggunakan editorial youth media: warm off-white canvas, near-black typography, acid-lime and orange accents, oversized Space Grotesk headlines, asymmetric image compositions, dan restrained motion.

Dashboard menggunakan floating workspace layout: floating dark sidebar, translucent topbar, elevated white panels, modular cards, generous spacing, dan motion halus dengan Anime.js. Tailwind CSS v4 menjadi utility styling utama dashboard.

## Status integrasi
Dashboard memiliki pustaka tautan eksternal untuk galeri dan dokumen. Admin memasukkan URL Google Drive, Google Docs, PDF langsung, atau gambar langsung; file tidak diunggah ke server. Preview ditampilkan di dashboard dan media terbit tampil pada bagian Dokumentasi & Arsip di portal publik. Preview tetap bergantung pada izin akses dan kebijakan embed penyedia. Modul berita, agenda, komentar, anggota, dan administrasi lainnya masih menunggu integrasi CRUD penuh.
