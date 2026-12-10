# Portofolio Pribadi

Project statis Vite + React + Tailwind untuk portofolio pribadi. Konten berasal dari `src/data/portfolio.json`.

## Pengembangan

```bash
npm install
npm run dev
npm run build
npm run lint
```

Buka situs di URL Vite yang ditampilkan oleh terminal. Buka `/admin` untuk membuka Sveltia CMS.

## Konfigurasi CMS

1. Ganti `repo: "[USERNAME/NAMA-REPO]"` di `public/admin/config.yml` dengan repository GitHub sebenarnya, misalnya `"username/nama-repo"`.
2. Pastikan branch target adalah `main`.
3. Pastikan akun GitHub memiliki akses write ke repository.

## Login ke `/admin`

Sveltia CMS mendukung login cepat menggunakan GitHub personal access token (PAT):

1. Buka `/admin`.
2. Pilih **Sign In with Token**.
3. Untuk fine-grained PAT, beri akses hanya ke repository yang dipilih.
4. Aktifkan permission repository **Contents: Read and write**.
5. Metadata tidak perlu diatur secara manual karena ditambahkan oleh GitHub.
6. Karena CMS menggunakan workflow sederhana dan commit langsung ke `main`, permission **Pull requests** tidak dibutuhkan.
7. Untuk classic PAT, gunakan scope `repo` pada repository private atau scope yang setara untuk repository yang diizinkan.

Jangan membagikan token atau menyimpannya di source code. Token disimpan Sveltia CMS di local storage browser untuk session berikutnya.
