# Rembuk Pemuda Media

Frontend portal media dan kolaborasi anak muda. Dibangun dengan React, Vite, Tailwind CSS v4, Anime.js, dan Lucide. Homepage mengambil artikel, kategori, dan agenda langsung dari Ruang Pemuda API.

## Tech stack
- React 19 + Vite
- Tailwind CSS v4 via `@tailwindcss/vite`
- Anime.js v4 untuk animasi entrance dan reveal
- Lucide React untuk ikon
- Fetch API untuk komunikasi REST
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
3. Pastikan Ruang Pemuda API berjalan di `http://localhost:3000`, database sudah dibuat, dan migration sudah dijalankan.
4. Jalankan frontend:
   ```bash
   npm run dev
   ```

Build production:
```bash
npm run build
npm run preview
```

## Endpoint homepage
- `GET /articles?per_page=7` — artikel terbit untuk featured dan daftar berita.
- `GET /categories` — daftar topik.
- `GET /events` — agenda mendatang.

Base URL API diatur melalui `VITE_API_URL`. Jika tidak diisi, frontend menggunakan `http://localhost:3000/api/v1`.

## Struktur utama
```
src/
├── components/
│   ├── ArticleCard.jsx
│   ├── Footer.jsx
│   ├── SectionLabel.jsx
│   └── Topbar.jsx
├── lib/
│   └── api.js
├── App.jsx
├── main.jsx
└── styles.css
```

## Arah desain
Editorial youth media: warm off-white canvas, near-black typography, acid-lime and orange accents, oversized Space Grotesk headlines, asymmetric image compositions, category blocks, and restrained motion.

Konten homepage tidak lagi menggunakan mock data. Jika API belum dapat diakses, halaman menampilkan status error dan tombol untuk mencoba kembali.
