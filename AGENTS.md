# Aturan untuk Agent (AGENTS.md)

Baca file ini, `PRD.md`, dan `UI-UX-BRIEF.md` sebelum menulis kode. Jika ada konflik, urutan prioritas: PRD > UI-UX-BRIEF > file ini.

## Stack (jangan diganti tanpa izin)
- Vite + React + Tailwind CSS
- Situs **statis murni**: tanpa backend, tanpa database, tanpa API berbayar
- Dependensi seminimal mungkin. Tanya dulu sebelum menambah library baru (kecuali ikon: lucide-react)
- Deploy: Vercel (build command `npm run build`, output `dist`)

## Struktur Folder
```
src/
  components/    # Navbar, Hero, About, Experience, Certificates, Lightbox, Contact, Footer
  data/portfolio.json  # SATU-SATUNYA sumber konten
  assets/        # logo, foto
public/
  admin/         # Sveltia CMS
  certificates/  # gambar sertifikat
  uploads/       # aset media yang dikelola CMS
  cv.pdf
```

## Aturan Kode
1. **Data-driven**: jangan menulis teks konten (nama, pengalaman, sertifikat) langsung di komponen. Ambil dari `src/data/portfolio.json`.
2. Satu komponen per file, nama PascalCase, fungsi komponen saja (tanpa class).
3. Gunakan class Tailwind; hindari CSS kustom kecuali benar-benar perlu.
4. Gunakan tag semantik dan `alt` pada semua gambar.
5. Gambar: `loading="lazy"`, tentukan `width`/`height` agar tidak layout shift.
6. Tanpa `console.log`, kode mati, atau komentar TODO yang tertinggal.
7. Jangan hardcode warna di banyak tempat; pakai variabel/tema Tailwind sesuai palet di brief.

## CMS
- Konten diedit melalui Sveltia CMS di `/admin`.
- Jangan menambah backend atau database.

## Larangan
- Jangan membuat fitur di luar MVP PRD (login, blog, form backend, dll).
- Jangan mengarang data asli (nama perusahaan, sertifikat, tanggal). Pakai data dummy yang jelas ditandai `[DUMMY]`.
- Jangan commit file rahasia, `.env`, atau data pribadi sensitif.
- Jangan ubah file di luar yang diminta tanpa menjelaskan alasannya.
- Jangan upgrade versi major dependensi tanpa izin.

## Cara Kerja
1. Kerjakan **satu milestone per sesi** (lihat PRD bagian 8). Jelaskan rencana singkat sebelum mengedit.
2. Setelah selesai, jalankan `npm run build` dan perbaiki semua error/warning.
3. Cek tampilan di lebar 360px dan 1280px.
4. Akhiri dengan ringkasan: file yang diubah, yang sudah jadi, yang belum, dan langkah berikutnya.
5. Jika instruksi ambigu, tanyakan satu pertanyaan singkat, jangan menebak diam-diam.

## Perintah Penting
```
npm install
npm run dev       # pengembangan lokal
npm run build     # wajib sukses sebelum push
npm run preview   # cek hasil build
```

## Checklist Sebelum Push ke GitHub
- [ ] Build sukses
- [ ] Tidak ada data dummy tersisa di versi final
- [ ] Gambar sudah dikompres, sertifikat sudah disensor
- [ ] Title, meta description, favicon, OG image terisi
