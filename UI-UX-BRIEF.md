# UI/UX Brief v2: Portofolio Ananda Bayu Prastyo

> Menggantikan UI-UX-BRIEF.md versi lama. Referensi rasa: `docs/reference-bio-tm.html` (landing page bio.tm).
> Ini perubahan **tampilan saja**. Struktur data `portfolio.json`, CMS `/admin`, filter, lightbox, dan dark mode harus tetap berfungsi.

## 1. Subjek dan tujuan
- **Siapa**: mahasiswa Telecommunication Engineering, fokus Digital Systems & Hardware Simulation (Logic Gates, Sensor Integration; tools Proteus, Multisim).
- **Pembaca**: recruiter, dosen, penyedia magang/lab.
- **Tugas halaman**: dalam 10 detik pembaca paham keahliannya, lalu bisa melihat bukti (pengalaman, sertifikat) dan menghubungi.
- Halaman ini portofolio personal, **bukan landing page produk SaaS**. Isinya konten asli, bukan klaim pemasaran.

## 2. Dari referensi: yang diambil dan yang dibuang
**Diambil (rasa dan disiplinnya):**
- Dasar netral terang, teks hampir hitam, hierarki jelas.
- Geist semibold ukuran besar dengan tracking rapat (`-0.04em`) untuk judul.
- Satu warna aksen lime `#D9FF50`, dipakai hemat.
- Pola grid tipis di latar hero (di sini bermakna: kertas grafik/papan rangkaian).
- Bento grid dengan ukuran kartu tidak seragam dan satu blok gelap sebagai kontras.
- Sudut membulat besar untuk blok besar.

**Dibuang (ini komponen template SaaS, bukan identitas):**
marquee logo palsu, kartu kaca melayang dengan statistik palsu, mockup HP, pricing, blob blur lime di hero, garis lengkung di bawah satu kata judul, label huruf kapital berjarak di atas tiap judul, centang-centang, animasi fade-in di tiap section, efek hover naik di tiap kartu, shadow abu-abu di tiap kartu, angka besar dengan label kecil sebagai hiasan.

## 3. Token desain
**Warna (mode terang)**
| Nama | Hex | Pakai untuk |
|---|---|---|
| Kertas | `#FAFAFA` | latar halaman |
| Tinta | `#171717` | teks utama, tombol utama, blok gelap |
| Tinta redup | `#525252` | teks sekunder |
| Garis | `#E5E5E5` | border dan pemisah |
| Sinyal | `#D9FF50` | **hanya** keadaan "aktif/HIGH", seleksi teks, status, hover tautan |
| Lime tua | `#4D7C0F` | bila aksen perlu terbaca sebagai teks di latar terang |

Aturan: lime tidak pernah dipakai sebagai warna teks di latar terang (kontras buruk); teks di atas lime selalu `#171717`. Mode gelap: balik palet (latar `#171717`/`#0F0F0F`, teks `#FAFAFA`), lime tetap sama.

**Tipografi**
- Satu keluarga: **Geist** (Google Fonts lewat `<link>`, bobot 400/500/600). Tanpa dependensi npm baru.
- **Geist Mono** hanya di dalam widget gerbang logika (nilai biner dan tabel kebenaran).
- Judul hero: `clamp(2.75rem, 7vw, 6rem)`, semibold, `letter-spacing -0.04em`, `line-height 0.95`. Judul section: 2rem-3rem, tracking `-0.03em`. Isi: 16-18px, line-height 1.6, lebar baris maksimal 65 karakter.
- Semua label sentence case. Tanpa eyebrow huruf kapital. Tanpa kata "Halo, saya" di atas nama.

**Bentuk**
- Hierarki radius: blok besar 32px, kartu sedang 20px, tombol/chip kecil 12px, pil 9999px. Jangan satu radius untuk semua.
- Pakai border 1px `#E5E5E5` sebagai pembatas. **Tanpa shadow** kartu.

**Gerak**
- Satu momen: judul hero muncul sekali saat halaman dimuat. Selain itu gerak hanya sebagai respons aksi pengguna (buka lightbox, ganti filter, toggle widget).
- Hormati `prefers-reduced-motion`.

## 4. Elemen yang diingat orang: gerbang logika interaktif
Satu-satunya elemen berani di halaman, menggantikan tiga kartu angka (Pengalaman/Sertifikat/Skill) di hero.
- Dua saklar **A** dan **B** (tombol `role="switch"`, `aria-checked`), pemilih gerbang (AND, OR, NAND, NOR, XOR, XNOR) sebagai segmented control, dan lampu **Y**.
- Y menyala **lime** saat HIGH, berupa lingkaran kosong berbingkai saat LOW. Inilah alasan lime ada di halaman: lime = sinyal aktif.
- Tabel kebenaran 4 baris di samping, baris yang sedang aktif disorot. Nilai pakai Geist Mono.
- Kondisi awal: XOR dengan A=1, B=0 sehingga Y menyala.
- Hasil diumumkan lewat `aria-live="polite"` ("Y bernilai 1"). Bisa dioperasikan penuh dengan keyboard.
- Komponen mandiri `src/components/LogicGate.jsx`, tanpa library tambahan. Ini elemen UI, jadi boleh tidak berasal dari `portfolio.json`.
- Mobile: tersusun vertikal, lebar penuh.

## 5. Layout per bagian
**Navbar**: tanpa logo. Menu di tengah, toggle tema di kanan, hamburger di mobile. Garis bawah 1px, latar kertas semi-transparan.

**Hero**
```
 Ananda Bayu Prastyo  (sangat besar, rata kiri)       [ foto 4:5, radius 32, border 1px ]
 Telecommunication Engineering
 bio 2-3 kalimat (maks 65 karakter per baris)
 [Hubungi saya]  [Unduh CV]       (status "Terbuka untuk kerja" sebagai pil kecil, bila aktif)
 ┌ Gerbang logika ─────────────────────────────┐
 │ A (o)  B (o)  [AND|OR|XOR...]  ->  Y (lampu)  │   tabel kebenaran di kanan
 └──────────────────────────────────────────────┘
```
Latar hero: grid 40px dengan garis `rgba(0,0,0,0.04)`, memudar ke bawah. Tanpa blob blur.

**Tentang** (bento 12 kolom, rata kiri)
```
 ┌────────── bio (8 kolom, terang, border) ───────┐ ┌─ Tools & skill (4, gelap #171717) ─┐
 │ paragraf bio, fokus studi                      │ │ chip: Proteus, Multisim, ...        │
 └────────────────────────────────────────────────┘ └─────────────────────────────────────┘
```
Chip di blok gelap: border tipis, teks terang. Lime hanya muncul di satu chip bila memang relevan, jangan di semuanya.

**Pengalaman**: daftar baris, **bukan kartu**. Kolom kiri periode (teks redup), kolom kanan posisi, organisasi dengan logo kecil 40px, dan poin pencapaian. Pemisah garis 1px antar baris. Ini urutan waktu, jadi susunan berdasarkan tanggal memang bermakna.

**Sertifikat**: chip filter berbentuk pil, lalu grid 3 kolom. Sertifikat `featured: true` memakai 2 kolom dan thumbnail lebih besar di desktop. Kartu: border 1px, radius 20px, thumbnail di latar abu muda, judul medium, "penerbit, tahun" redup. Tanpa shadow. Status fokus terlihat jelas.

**Kontak**: satu-satunya blok gelap besar (inset, radius 32px). Alamat email ditampilkan sebagai teks raksasa yang bisa diklik (tracking rapat), garis bawah berubah lime saat hover. WhatsApp, LinkedIn, GitHub sebagai tautan teks biasa di bawahnya.

**Footer**: satu baris: nama dan tahun.

## 6. Daftar periksa anti-"AI slop"
- [ ] Hanya satu elemen berani (gerbang logika), sisanya tenang.
- [ ] Tidak ada: eyebrow huruf kapital, satu kata judul yang diberi aksen, gradien dekoratif, blob blur, shadow kartu seragam, ikon dalam lingkaran di tiap kartu.
- [ ] Tidak ada angka atau statistik palsu, dan tidak ada daftar centang.
- [ ] Radius bervariasi sesuai hierarki, bukan satu nilai untuk semua.
- [ ] Teks antarmuka spesifik dan pendek, kalimat aktif, sentence case.
- [ ] Lime hanya untuk keadaan aktif, seleksi, status, hover tautan.
- [ ] Tidak ada animasi masuk di tiap section.

## 7. Batas teknis
- Jangan ubah struktur `portfolio.json` kecuali menambah field opsional. Pastikan `/admin` tetap bisa mengedit semuanya.
- Tailwind tetap dipakai. Tanpa dependensi npm baru (ikon: lucide-react yang sudah ada).
- Responsif mulai 360px, fokus keyboard terlihat, kontras minimal WCAG AA, `prefers-reduced-motion` dihormati.

## 8. Kriteria selesai
- [ ] Hero, Tentang, Pengalaman, Sertifikat, Kontak sesuai wireframe di atas.
- [ ] Gerbang logika berfungsi dengan mouse, sentuhan, dan keyboard.
- [ ] Mode terang dan gelap sama-sama rapi.
- [ ] `npm run build` dan `npm run lint` lolos.
- [ ] Tidak ada scroll horizontal di 360px, 768px, 1280px.
- [ ] Lightbox, filter sertifikat, badge "Terbuka untuk kerja", dan data dari CMS tetap bekerja.
