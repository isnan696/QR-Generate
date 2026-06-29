# ⚙️ Technology Stack

**Project:** QR Generator Pro  
**Version:** 1.0.0  
**Author:** Ahmad Isnan Wahyudi

---

# 1. Overview

Dokumen ini menjelaskan seluruh teknologi yang digunakan dalam pengembangan aplikasi **QR Generator Pro**, beserta alasan pemilihannya.

Tujuan utama pemilihan teknologi adalah:

- Ringan
- Cepat
- Mudah dipelajari
- Mudah dikembangkan
- Tidak bergantung pada backend
- Cocok untuk project portfolio

---

# 2. Technology Architecture

```
Browser
   │
   ▼
HTML
   │
CSS
   │
JavaScript
   │
QRCode.js Library
   │
Generated QR Code
```

---

# 3. Frontend

Seluruh aplikasi dibangun menggunakan teknologi frontend tanpa backend.

| Technology | Version | Purpose |
|------------|---------|---------|
| HTML5 | Latest | Struktur halaman |
| CSS3 | Latest | Styling dan Layout |
| JavaScript ES6 | Latest | Logic aplikasi |

---

# 4. HTML5

HTML digunakan sebagai fondasi struktur halaman.

## Fitur yang digunakan

- Semantic HTML
- Forms
- Button
- Input
- Section
- Header
- Footer
- Main
- Article

## Tujuan

- SEO Friendly
- Accessibility
- Clean Structure

---

# 5. CSS3

CSS digunakan untuk membuat antarmuka modern.

## Teknik yang digunakan

- Flexbox
- CSS Grid
- CSS Variables
- Media Queries
- Animations
- Transitions
- Box Shadow
- Border Radius

---

## Responsive Breakpoint

| Device | Width |
|---------|------:|
| Mobile | < 768px |
| Tablet | 768px - 1024px |
| Desktop | > 1024px |

---

# 6. JavaScript

JavaScript digunakan sebagai inti logika aplikasi.

## Fitur ES6

- Arrow Function
- Template Literal
- let
- const
- Modules (future)
- Async Function (future)
- Clipboard API

---

## DOM Manipulation

Digunakan untuk:

- Generate QR
- Validasi Input
- Download QR
- Clear Data
- Toast Notification

---

# 7. QR Code Library

## Library

QRCode.js

## Fungsi

- Generate QR Code
- Support URL
- Support Text
- Support Email
- Support Phone Number

## Alasan Memilih

- Ringan
- Open Source
- Mudah digunakan
- Dokumentasi lengkap
- Stabil
- Banyak digunakan

---

# 8. Icons

Menggunakan:

```
Font Awesome
```

Digunakan untuk:

- QR Code
- Download
- Copy
- Trash
- Success
- Error

---

# 9. Font

Primary Font

```
Poppins
```

Fallback

```
sans-serif
```

---

# 10. Color System

| Usage | Color |
|--------|--------|
| Primary | #3B82F6 |
| Background | #0F172A |
| Card | #1E293B |
| Border | #334155 |
| Success | #22C55E |
| Error | #EF4444 |
| Warning | #F59E0B |
| Text | #F8FAFC |

---

# 11. Folder Structure

```
qr-generator-pro/

├── docs/
│
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── css/
│   ├── style.css
│   ├── variables.css
│   ├── animation.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── ui.js
│   ├── qr.js
│   ├── utils.js
│   └── download.js
│
├── libs/
│   └── qrcode.min.js
│
├── index.html
│
├── README.md
│
└── LICENSE
```

---

# 12. Browser Compatibility

| Browser | Supported |
|----------|-----------|
| Google Chrome | ✅ |
| Microsoft Edge | ✅ |
| Mozilla Firefox | ✅ |
| Safari | ✅ |
| Opera | ✅ |

---

# 13. Development Tools

## Code Editor

Visual Studio Code

### Recommended Extensions

- Live Server
- Prettier
- ESLint
- Error Lens
- Auto Rename Tag
- HTML CSS Support
- JavaScript Booster

---

# 14. Version Control

Menggunakan Git.

Branch utama

```
main
```

Branch pengembangan

```
develop
```

Feature Branch

```
feature/ui

feature/download

feature/copy

feature/darkmode
```

---

# 15. Git Commit Convention

Menggunakan format Conventional Commits.

Contoh:

```
feat: add QR download feature

fix: resolve input validation bug

style: improve button spacing

docs: update README

refactor: simplify QR generation logic
```

---

# 16. Deployment

Project akan di-deploy menggunakan GitHub Pages.

Keuntungan:

- Gratis
- Mudah digunakan
- Langsung terhubung dengan GitHub
- Mendukung HTTPS
- Cocok untuk portfolio

---

# 17. Performance Target

| Metric | Target |
|---------|--------|
| First Load | < 2 detik |
| Generate QR | < 500 ms |
| Total Size | < 1 MB |
| Lighthouse Performance | > 95 |
| Accessibility | > 95 |
| Best Practices | > 95 |
| SEO | > 90 |

---

# 18. Security

Karena aplikasi berjalan sepenuhnya di sisi klien (Client-Side), tidak ada data pengguna yang dikirim ke server.

Prinsip keamanan:

- Tidak menyimpan data pengguna
- Tidak menggunakan database
- Tidak menggunakan cookies
- Tidak memerlukan autentikasi
- Tidak memerlukan API Key

---

# 19. Future Technology

Versi berikutnya akan mempertimbangkan penggunaan:

| Technology | Purpose |
|------------|---------|
| TypeScript | Type Safety |
| Vite | Faster Development |
| Tailwind CSS | Utility CSS |
| PWA | Offline Support |
| IndexedDB | Local Storage |
| QR Scanner Library | Scan QR Code |
| Web Share API | Share QR |
| Canvas API | Advanced Export |

---

# 20. Coding Philosophy

Project ini mengikuti prinsip:

- Clean Code
- DRY (Don't Repeat Yourself)
- KISS (Keep It Simple, Stupid)
- SOLID (jika project berkembang)
- Reusable Components
- Readable Code
- Consistent Naming

---

# 21. Why This Stack?

Teknologi dipilih berdasarkan beberapa pertimbangan:

- Mudah dipelajari oleh pemula
- Cepat dikembangkan
- Tidak memerlukan backend
- Ringan untuk dijalankan
- Mudah di-deploy
- Mudah dipelihara
- Sangat cocok untuk project portfolio

Dengan stack ini, QR Generator Pro dapat berjalan dengan cepat di berbagai browser modern sekaligus menjadi contoh implementasi aplikasi frontend yang sederhana namun profesional.