# Portofolio Keperawatan

Website portofolio statis (HTML, CSS, JavaScript tanpa framework) dengan tema navy, mode terang/gelap, loader, carousel sertifikat, dan layout responsif.

## Struktur

```
index.html
assets/
  css/style.css
  js/main.js      # daftar sertifikat ada di CERTS
  img/            # taruh foto sertifikat dan dokumentasi
```

## Cara mengubah isi

1. Buka `index.html`, ganti semua teks placeholder (nama, kampus, IPK, kontak, magang, organisasi, keahlian).
2. Taruh gambar sertifikat di `assets/img/`, lalu isi `src` di array `CERTS` pada `assets/js/main.js`.
3. Ubah warna lewat variabel di bagian atas `assets/css/style.css`.

## Deploy ke GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

Lalu di GitHub: **Settings → Pages → Deploy from a branch → main / (root)**. Situs aktif di `https://USERNAME.github.io/NAMA-REPO/`.
