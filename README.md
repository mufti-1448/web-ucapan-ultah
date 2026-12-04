# web-ucapan-ultah

A Little Universe for Michi adalah pengalaman ulang tahun interaktif yang dibangun dengan React, TypeScript, dan Vite.

## Menjalankan secara lokal

Pastikan Node.js dan npm sudah terpasang, lalu jalankan:

```sh
npm install
npm run dev
```

Untuk memeriksa build production secara lokal:

```sh
npm run build
npm run preview
```

Hasil build tersedia di folder `dist/`.

## Deploy ke Vercel

### Melalui dashboard Vercel

1. Push project ke repository GitHub.
2. Masuk ke [Vercel](https://vercel.com/) dan pilih **Add New → Project**.
3. Hubungkan akun GitHub jika diminta.
4. Pilih repository `mufti-1448/web-ucapan-ultah`, lalu pilih **Import**.
5. Pastikan pengaturan project seperti berikut:

   | Pengaturan | Nilai |
   | --- | --- |
   | Framework Preset | Vite |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |
   | Install Command | `npm install` |

6. Project ini tidak memerlukan environment variable untuk build.
7. Pilih **Deploy**. Setelah deployment berhasil, Vercel akan memberikan URL website.

### Deploy berikutnya

Setelah repository terhubung, setiap push ke branch `main` akan memicu production deployment otomatis. Push ke branch lain akan membuat preview deployment.

### Opsional: deploy dengan Vercel CLI

Install dan jalankan CLI dari root project:

```sh
npm install --global vercel
vercel
```

Ikuti instruksi CLI untuk menghubungkan project. Untuk production deployment:

```sh
vercel --prod
```

## Catatan asset

- Foto kenangan dan font saat ini dimuat dari layanan eksternal, sehingga memerlukan koneksi internet.
- Musik bersifat opsional. Jika ingin mengaktifkannya, letakkan file audio di `public/audio/birthday-piano.mp3`.
