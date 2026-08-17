# MySkill Web

Frontend web untuk aplikasi MySkill, dibangun dengan React.js + Vite + Tailwind CSS.

## Tech Stack
- React.js (Vite)
- React Router DOM
- Tailwind CSS
- Axios

## Cara Menjalankan Lokal

1. Install dependencies:
   ```
   npm install
   ```

2. Copy `.env.example` jadi `.env`, isi `VITE_API_URL` sesuai alamat backend
   (contoh lokal: `http://localhost:5000/api`)

3. Jalankan dev server:
   ```
   npm run dev
   ```
   Buka `http://localhost:5173`

## Halaman

| Halaman | Route | Keterangan |
|---|---|---|
| Register | `/register` | Daftar akun baru |
| Login | `/login` | Masuk ke aplikasi |
| Utama | `/` | List konten, filter kategori, search (wajib login) |
| Detail | `/content/:id` | Artikel, video, alat & bahan, langkah praktek (wajib login) |

## Build untuk Produksi
```
npm run build
```
Hasil build ada di folder `dist/`, siap di-deploy ke Vercel (auto-detect sebagai project Vite).
