# WHYA FILM

Website streaming bergaya Netflix dengan visual Material You, animasi responsif, pencarian, genre, daftar favorit, detail judul, dan video player.

## Menjalankan di komputer / Termux

1. Ekstrak ZIP.
2. Masuk ke folder `valorafilm-providers-main`.
3. Jalankan `npm install`.
4. Jalankan `npm start`.
5. Buka `http://localhost:3000`.

Untuk mengakses dari perangkat lain di jaringan Wi-Fi yang sama, buka `http://IP-LOKAL:3000`.

## Catatan sumber film

ZIP asli adalah kerangka provider ValoraFilm yang mengumpulkan sumber dari situs pihak ketiga. Website ini memakai struktur dan manifest repositori sebagai dasar proyek, tetapi tidak otomatis menjalankan scraper atau menghubungkan sumber tidak terverifikasi. Demo yang disediakan adalah film pendek open-movie dan contoh video. Gunakan fitur **Tambah video** untuk memasukkan file/URL video yang kamu miliki atau memiliki izin untuk ditayangkan.

Daftar favorit dan video tambahan tersimpan di browser perangkat melalui localStorage.

## Deploy ke Vercel

Project ini sudah disiapkan untuk deteksi Express di Vercel:

1. Upload folder project ini ke repository GitHub.
2. Di Vercel, pilih **Add New → Project**, lalu import repository tersebut.
3. Pastikan **Root Directory** menunjuk ke folder yang berisi `package.json` dan `server.js` (jika repository langsung berisi file project, gunakan `./`).
4. Biarkan Framework Preset terdeteksi otomatis sebagai Express / Other. Jangan isi Output Directory.
5. Klik **Deploy**.

Vercel akan menginstal dependency dari `package.json`. File statis berada di `public/` dan disajikan oleh Vercel; Express menangani endpoint `/api/*`.

Untuk deployment melalui CLI dari folder project:

```bash
npm install
npx vercel
npx vercel --prod
```

Jangan menjalankan `npm start` sebagai Build Command di pengaturan Vercel. Vercel menjalankan aplikasi Express sebagai Function.

Catatan: data favorit dan video tambahan yang disimpan di `localStorage` hanya tersimpan di browser masing-masing pengguna, bukan sebagai database bersama.
