# PRD: Web Portofolio Pribadi

## 1. Ringkasan
Website portofolio statis, gratis, yang menampilkan profil, pengalaman kerja (lengkap dengan logo perusahaan), dan galeri sertifikat. Di-deploy di Vercel dan dikelola lewat satu file data supaya mudah di-update.

## 2. Tujuan
- Jadi tautan tunggal yang bisa dikirim ke recruiter/klien (CV, LinkedIn, lamaran).
- Membuktikan kredibilitas lewat sertifikat dan pengalaman yang bisa dilihat langsung.
- Biaya Rp0: tanpa backend, tanpa database, tanpa layanan berbayar.

## 3. Target Pengguna
| Pengguna | Kebutuhan |
|---|---|
| Recruiter / HR | Lihat pengalaman dan skill dalam < 1 menit |
| Calon klien | Lihat bukti kerja dan cara menghubungi |
| Pemilik situs (saya) | Tambah sertifikat/pengalaman baru dengan edit 1 file |

## 4. Ruang Lingkup MVP
**Masuk (wajib):**
1. Hero: nama, jabatan/headline, 1-2 kalimat intro, tombol "Hubungi" dan "Unduh CV".
2. Tentang: foto, bio singkat, daftar skill.
3. Pengalaman: timeline dengan logo perusahaan, posisi, periode, deskripsi singkat.
4. Sertifikat: grid thumbnail, klik untuk lihat ukuran besar (modal/lightbox), filter berdasarkan kategori.
5. Kontak: email, LinkedIn, GitHub/Instagram (opsional), tombol WhatsApp.
6. Responsif (HP dulu), dark/light mode mengikuti sistem.
7. SEO dasar: title, meta description, Open Graph image, favicon.

**Di luar scope (jangan dibuat dulu):**
Database, blog, form dengan backend, multi-bahasa, analytics berbayar, animasi berat.

## 5. Struktur Data
Semua konten disimpan di `src/data/portfolio.json`:
```json
{
  "profile": { "name": "", "headline": "", "bio": "", "photo": "", "email": "", "links": [], "cv": "", "whatsapp": "", "openToWork": true },
  "skills": [],
  "experiences": [
    { "company": "", "logo": "", "role": "", "start": "", "end": "", "description": "", "highlights": [] }
  ],
  "certificates": [
    { "title": "", "issuer": "", "date": "", "category": "", "image": "", "credentialUrl": "", "featured": false }
  ]
}
```

Konten dapat diedit melalui Sveltia CMS di `/admin`.

## 6. Kebutuhan Non-Fungsional
- Lighthouse: Performance, Accessibility, SEO masing-masing >= 90.
- Gambar sertifikat dan logo: WebP/JPG, thumbnail <= 200 KB, lazy-loading.
- Total ukuran halaman awal < 1.5 MB.
- Bisa dibuka di HP layar 360px tanpa scroll horizontal.
- Data pribadi sensitif di sertifikat (nomor ID, tanggal lahir) wajib disensor sebelum diupload.

## 7. Kriteria Selesai (Definition of Done)
- [ ] Semua section MVP tampil dan datanya diambil dari `portfolio.json`
- [ ] Menambah 1 sertifikat baru cukup dengan menambah 1 objek + 1 gambar
- [ ] Lightbox sertifikat bisa ditutup dengan tombol, klik luar, dan tombol Esc
- [ ] Tampilan rapi di 360px, 768px, 1280px
- [ ] `npm run build` sukses tanpa error
- [ ] Live di URL Vercel dan skor Lighthouse tercapai

## 8. Milestone
1. **Setup**: project, struktur folder, data dummy.
2. **Konten**: semua section dengan data dummy.
3. **Polish**: responsif, dark mode, aksesibilitas, SEO.
4. **Isi data asli**: sertifikat, logo, CV.
5. **Deploy**: GitHub, Vercel, cek di HP asli.
