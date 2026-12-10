# UI/UX Brief: Web Portofolio

> Isi bagian bertanda [ISI] sebelum mulai, atau biarkan agent memakai default.

## 1. Kesan yang Diinginkan
- Kata kunci: **bersih, profesional, hangat, mudah dipindai** [ISI: ganti sesuai selera]
- Pengunjung harus paham "siapa orang ini dan apa keahliannya" dalam 5 detik pertama.

## 2. Gaya Visual
- **Palet** (default, boleh diganti):
  - Background: `#FAFAF9` (light) / `#0F1115` (dark)
  - Teks: `#1C1917` / `#E7E5E4`
  - Aksen: `#2563EB` (biru) [ISI: warna aksen favorit]
  - Permukaan kartu: putih / `#181B21`, border tipis
- **Tipografi**: satu font sans-serif modern (misalnya Inter atau Plus Jakarta Sans via Google Fonts, maksimal 2 weight). Heading tebal, body 16-18px, line-height 1.6.
- **Bentuk**: sudut membulat 12-16px, bayangan halus, banyak ruang kosong.
- **Ikon**: satu set saja (misalnya lucide-react).

## 3. Layout per Section
Satu halaman, scroll vertikal, navbar menempel di atas dengan anchor link.

| Section | Layout |
|---|---|
| Navbar | Logo/inisial kiri, menu kanan, hamburger di HP, toggle dark mode |
| Hero | Nama besar, headline, intro, 2 tombol (utama: Hubungi, sekunder: Unduh CV), foto di samping (desktop) atau di atas (HP) |
| Tentang | Bio 2-3 paragraf pendek + skill dalam bentuk chip/badge |
| Pengalaman | Timeline vertikal; tiap item: logo perusahaan (rounded, 48px), posisi, nama perusahaan, periode, 2-3 poin pencapaian |
| Sertifikat | Grid 1 kolom (HP), 2 (tablet), 3 (desktop); kartu berisi thumbnail, judul, penerbit, tanggal; chip filter kategori di atas grid |
| Kontak | Kartu besar dengan email, tombol WhatsApp, link sosial |
| Footer | Hak cipta singkat, link ke atas |

## 4. Interaksi
- Klik kartu sertifikat membuka **lightbox**: gambar besar, judul, penerbit, tombol "Lihat kredensial" (jika ada URL), tombol tutup. Esc dan klik di luar juga menutup.
- Hover kartu: naik sedikit (translateY -2px) dan bayangan menguat.
- Scroll halus ke section saat klik menu; menu aktif ter-highlight.
- Animasi: fade-in ringan saat section muncul, durasi <= 300ms, hormati `prefers-reduced-motion`.

## 5. Responsif
- Desain mulai dari **360px** (mobile-first), breakpoint 768px dan 1280px.
- Konten maksimum lebar 1100px, di-tengah.
- Tombol dan area ketuk minimal 44x44px.

## 6. Aksesibilitas
- Kontras teks minimal WCAG AA.
- Semua gambar punya `alt` bermakna (misalnya "Sertifikat Google Data Analytics").
- Navigasi keyboard penuh, fokus terlihat jelas, lightbox mengunci fokus di dalamnya.
- Tag semantik: `header`, `nav`, `main`, `section`, `footer`.

## 7. Aset yang Disiapkan
- Foto profil (persegi, min. 600x600)
- Logo perusahaan (PNG/SVG, latar transparan jika bisa)
- Gambar sertifikat (sudah disensor data sensitif)
- CV dalam PDF
- Gambar Open Graph 1200x630 (opsional, agent boleh membuat sederhana)

## 8. Tone Teks
Bahasa Indonesia santai-profesional, kalimat pendek, fokus ke hasil ("Meningkatkan X sebesar Y%"), hindari klise ("pekerja keras dan team player").
