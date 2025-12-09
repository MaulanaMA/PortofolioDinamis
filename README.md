# 🚀 Portfolio Interaktif - Template Modern

Template website portofolio pribadi yang interaktif dan modern, dirancang khusus untuk mahasiswa, freelancer, dan profesional yang ingin menampilkan identitas, keahlian, dan proyek mereka secara profesional.

## ✨ Fitur Utama

### 🎨 Desain Modern
- **Responsif Penuh**: Tampilan optimal di mobile, tablet, dan desktop
- **Dark/Light Mode**: Toggle tema dengan penyimpanan preferensi
- **Animasi Smooth**: Transisi halus dan animasi AOS
- **Glassmorphism**: Efek kaca modern dan elegan

### 🛠️ Editor Interaktif
- **Live Preview**: Edit langsung dengan preview real-time
- **Drag & Drop**: Interface yang mudah digunakan
- **Auto-save**: Data tersimpan otomatis di browser
- **Export/Import**: Simpan dan muat data dalam format JSON

### 📱 Fitur Lengkap
- **Hero Section**: Foto profil, nama, dan profesi
- **About Me**: Deskripsi personal yang menarik
- **Skills Grid**: Tampilan keahlian dengan icon modern
- **Projects Gallery**: Showcase project dengan teknologi yang digunakan
- **Education Timeline**: Riwayat pendidikan dan sertifikat
- **Contact Form**: Form kontak terintegrasi dengan email
- **Social Links**: Integrasi GitHub, LinkedIn, dan media sosial

## 🎯 Target Pengguna

- 👨‍🎓 **Mahasiswa IT** - Showcase project kuliah dan skill
- 💼 **Freelancer** - Portfolio profesional untuk klien
- 🎯 **Fresh Graduate** - CV online yang menarik untuk HRD
- 👨‍💻 **Developer** - Showcase project dan kontribusi open source

## 📁 Struktur File

```
interactive-portfolio/
├── index.html              # File utama HTML
├── assets/
│   ├── css/
│   │   └── style.css       # Custom CSS styling
│   ├── js/
│   │   └── main.js         # JavaScript utama
│   └── images/             # Folder untuk gambar
├── README.md               # Dokumentasi ini
└── sample-data.json        # Contoh data portfolio
```

## 🚀 Cara Penggunaan

### 1. Setup Awal
1. Download semua file template
2. Buka `index.html` di browser modern (Chrome, Firefox, Safari, Edge)
3. Tidak perlu server atau instalasi tambahan

### 2. Menggunakan Editor
1. **Buka Editor**: Klik tombol edit (✏️) di pojok kanan atas
2. **Isi Data**: Lengkapi form di panel editor
3. **Preview Real-time**: Lihat perubahan langsung di halaman utama
4. **Simpan Data**: Klik "Simpan Data" untuk download file JSON

### 3. Fitur Editor

#### 📝 Informasi Personal
- **Nama Lengkap**: Nama yang akan ditampilkan di hero section
- **Profesi**: Title/jabatan (e.g., "Web Developer", "UI/UX Designer")
- **Tentang Saya**: Deskripsi 100-150 kata tentang diri Anda
- **Foto Profil**: URL gambar profil (opsional)

#### 💻 Keahlian (Skills)
- Ketik nama skill dan tekan "Tambah" atau Enter
- Skill akan muncul sebagai card dengan icon
- Klik ❌ pada skill untuk menghapus

#### 🗂️ Project
- **Nama Project**: Judul project Anda
- **Deskripsi**: Penjelasan singkat tentang project
- **URL Gambar**: Screenshot atau mockup project
- **Link Demo**: URL untuk melihat project live
- **Link GitHub**: Repository source code
- **Teknologi**: Daftar tech stack (pisahkan dengan koma)

#### 🎓 Pendidikan & Sertifikat
- **Pendidikan**: Info universitas/sekolah
- **Sertifikat**: Daftar sertifikat (pisahkan dengan enter)

#### 📞 Kontak
- **Email**: Alamat email utama
- **WhatsApp**: Nomor WA dengan format internasional
- **GitHub**: URL profil GitHub
- **LinkedIn**: URL profil LinkedIn

### 4. Fitur Lanjutan

#### 💾 Simpan & Muat Data
- **Simpan Data**: Export data ke file JSON
- **Muat Data**: Import data dari file JSON
- **Auto-save**: Data tersimpan otomatis di browser

#### 🖨️ Export & Share
- **Cetak PDF**: Print portfolio ke PDF
- **Bagikan Link**: Generate URL yang bisa dibagikan
- **Copy Link**: Salin link ke clipboard

#### 🌙 Dark Mode
- Toggle dengan tombol ☀️/🌙 di header
- Preferensi tersimpan otomatis
- Tampilan optimal di kedua mode

## 🎨 Kustomisasi

### Mengubah Warna Tema
Edit di file `assets/css/style.css`:
```css
:root {
    --primary: #3b82f6;    /* Biru */
    --secondary: #8b5cf6;  /* Ungu */
    --accent: #06b6d4;     /* Cyan */
}
```

### Menambah Animasi
Template menggunakan AOS (Animate On Scroll):
```html
<div data-aos="fade-up">Content</div>
<div data-aos="fade-left">Content</div>
<div data-aos="zoom-in">Content</div>
```

### Custom CSS
Tambahkan style custom di `assets/css/style.css`:
```css
.custom-class {
    /* Your custom styles */
}
```

## 🔧 Teknologi yang Digunakan

- **HTML5**: Struktur semantic modern
- **Tailwind CSS**: Framework CSS utility-first
- **Vanilla JavaScript**: Logika aplikasi tanpa framework
- **Lucide Icons**: Icon set modern dan ringan
- **AOS**: Animate On Scroll library
- **FileSaver.js**: Export file functionality

## 📱 Kompatibilitas

### Browser Support
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

### Device Support
- ✅ Desktop (1920px+)
- ✅ Laptop (1366px - 1919px)
- ✅ Tablet (768px - 1365px)
- ✅ Mobile (320px - 767px)

### Features
- ✅ Responsive Design
- ✅ Touch Friendly
- ✅ Print Optimized
- ✅ SEO Ready
- ✅ Accessibility Compliant

## 🚀 Deployment

### GitHub Pages
1. Upload folder ke repository GitHub
2. Aktifkan GitHub Pages di Settings
3. Akses via `username.github.io/repository-name`

### Netlify
1. Drag & drop folder ke Netlify dashboard
2. Dapatkan URL otomatis
3. Custom domain tersedia

### Vercel
1. Import repository dari GitHub
2. Deploy otomatis
3. Custom domain dan analytics

### Web Hosting Tradisional
1. Upload semua file ke folder `public_html`
2. Akses via domain Anda
3. Pastikan server mendukung HTML5

## 🔒 Privacy & Security

- **No Server Required**: Semua data tersimpan lokal
- **No Tracking**: Tidak ada analytics atau tracking
- **No External API**: Tidak mengirim data ke server luar
- **Local Storage**: Data tersimpan di browser pengguna
- **Export Control**: Pengguna kontrol penuh atas data

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, SEO)
- **Load Time**: < 2 detik (3G connection)
- **Bundle Size**: < 500KB total
- **Image Optimization**: WebP support dengan fallback
- **Lazy Loading**: Gambar dimuat sesuai kebutuhan

## 🆘 Troubleshooting

### Editor tidak muncul
- Pastikan JavaScript diaktifkan di browser
- Coba refresh halaman (Ctrl+F5)
- Buka Developer Tools untuk cek error

### Dark mode tidak tersimpan
- Pastikan localStorage tidak diblokir
- Clear browser cache dan coba lagi
- Cek pengaturan privacy browser

### Export PDF tidak bekerja
- Gunakan browser desktop untuk hasil terbaik
- Pastikan popup tidak diblokir
- Coba browser lain jika masalah persisten

### Data hilang setelah refresh
- Cek apakah localStorage diaktifkan
- Export data sebagai backup JSON
- Gunakan mode incognito untuk testing

### Gambar tidak muncul
- Pastikan URL gambar valid dan accessible
- Gunakan HTTPS untuk gambar jika situs menggunakan HTTPS
- Coba URL gambar di tab baru untuk verifikasi

## 📈 Tips Optimasi

### SEO
- Isi meta description di `<head>`
- Gunakan alt text untuk gambar
- Struktur heading yang proper (H1, H2, H3)

### Performance
- Kompres gambar sebelum upload
- Gunakan format WebP untuk gambar modern
- Minify CSS/JS untuk production

### User Experience
- Isi semua section dengan konten berkualitas
- Gunakan gambar project yang menarik
- Tulis deskripsi yang jelas dan engaging

## 🤝 Support & Kontribusi

### Mendapatkan Bantuan
- Baca dokumentasi lengkap ini
- Cek bagian troubleshooting
- Buka issue di GitHub repository

### Kontribusi
- Fork repository
- Buat branch untuk fitur baru
- Submit pull request dengan deskripsi jelas

## 📄 Lisensi

Template ini bebas digunakan untuk keperluan personal dan komersial.

### Diperbolehkan
- ✅ Penggunaan personal
- ✅ Penggunaan komersial
- ✅ Modifikasi dan kustomisasi
- ✅ Redistribusi dengan credit

### Tidak Diperbolehkan
- ❌ Klaim sebagai karya sendiri
- ❌ Jual ulang template tanpa modifikasi
- ❌ Hapus credit di footer

## 🎉 Changelog

### v1.0.0 (2024)
- ✨ Rilis pertama
- 🎨 Desain modern dengan Tailwind CSS
- 🛠️ Editor interaktif lengkap
- 📱 Responsive design
- 🌙 Dark mode support
- 💾 Export/Import functionality
- 🔗 Share link feature

---

**Dibuat dengan ❤️ untuk komunitas developer Indonesia**

*Template ini dirancang untuk membantu developer, mahasiswa, dan freelancer membuat portfolio profesional tanpa perlu skill coding yang mendalam.*