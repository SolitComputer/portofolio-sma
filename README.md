# Portofolio lulusan SMA

Website portofolio statis satu halaman bertema lavender. Desain acuannya ada di `referensi/desain-sma.png`. Isinya masih contoh.

## Menjalankan

Butuh Node.js 20.9 ke atas dan koneksi internet (font Google diunduh saat build).

```bash
npm install
npm run dev      # buka http://localhost:3000
npm run lint
npm run cv       # membuat ulang public/cv.pdf dari sumber/cv.html
npm run build    # hasilnya di folder out/
```

## Mengganti isi

Semua teks, kontak, tautan, keahlian, proyek, dan pendidikan ada di `src/data/portofolio.ts`. Cari `TODO` untuk menemukan data yang masih contoh.

1. **Foto dan gambar**: taruh di `public/`, lalu tulis alamat, lebar, tinggi, dan `alt`-nya di file data.
2. **CV**: ubah `sumber/cv.html`, lalu jalankan `npm run cv` (memakai Edge atau Chrome yang terpasang).
3. **Sebelum online**: ubah `situs.isDemo` ke `false` dan isi `situs.url`. Selama `isDemo: true`, semua halaman noindex.

**Warna dan font** diatur di `src/token/`. Font di `src/aset/` dipakai gambar pratinjau tautan dan CV.

## Halaman

- `/`: Home, About, Skills, Projects, Education, Contact
- `/keahlian/`, `/proyek/`, `/pendidikan/`: tujuan tombol "Lihat Semua" dan "Lihat Detail"
- `/cv/`: versi web CV yang bisa dicetak (tidak ditautkan dari menu)
- `/contoh/instagram/`, `/contoh/linkedin/`, `/contoh/whatsapp/`: akun contoh, noindex. Ganti `tautan` di file data dengan link asli, lalu hapus folder `src/app/contoh/`
- `/karya/...`: enam karya fiktif dari desain lama, tidak ditautkan dan noindex. Datanya di `src/data/karya-lama.ts`

## Deploy ke Nginx

```bash
npm run build
rsync -av --delete out/ user@server:/var/www/portofolio/
```

`--delete` menghapus file lama di folder tujuan, jadi pastikan folder itu khusus untuk situs ini.

```nginx
server {
    listen 80;
    server_name portofolio.example.com;
    root /var/www/portofolio;

    gzip on;
    gzip_types text/css application/javascript image/svg+xml text/plain;

    location / {
        try_files $uri $uri/ =404;
    }

    location /_next/static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    error_page 404 /404.html;
}
```

Setelah itu `sudo nginx -t && sudo systemctl reload nginx`, lalu pasang HTTPS, misalnya dengan Certbot. Situs harus berada di akar domain atau subdomain. Untuk subfolder, tambahkan `basePath` di `next.config.ts` dan awali semua `src` gambar dengan subfolder itu.

## Kalau binary native diblokir Windows

Next.js, Tailwind, dan Lightning CSS memakai file `.node` yang tidak selalu bertanda tangan. Smart App Control bisa memblokirnya, dengan pesan seperti "An Application Control policy has blocked this file". Smart App Control tidak perlu dimatikan. Alternatifnya: jalankan proyek di WSL2, atau build di GitHub Actions atau server Linux lalu ambil folder `out/`.
