# Rembuk Pemuda Media

Frontend portal media dan kolaborasi anak muda. Dibangun dengan React, Vite, Tailwind CSS v4, Anime.js, dan Lucide.

## Tech stack
- React 19 + Vite
- Tailwind CSS v4 via `@tailwindcss/vite`
- Anime.js v4 untuk animasi entrance dan reveal
- Lucide React untuk ikon
- JavaScript ES Modules

## Menjalankan project
```bash
npm install
npm run dev
```

Build production:
```bash
npm run build
npm run preview
```

## Struktur awal
```
src/
├── components/
│   ├── ArticleCard.jsx
│   ├── Footer.jsx
│   ├── SectionLabel.jsx
│   └── Topbar.jsx
├── data/
│   └── content.js
├── App.jsx
├── main.jsx
└── styles.css
```

## Arah desain
Editorial youth media: warm off-white canvas, near-black typography, acid-lime and orange accents, oversized Space Grotesk headlines, asymmetric image compositions, category blocks, and restrained motion.

Konten pada `src/data/content.js` saat ini adalah data mock untuk tahap UI. Integrasi ke Ruang Pemuda API akan dilakukan setelah endpoint siap.
