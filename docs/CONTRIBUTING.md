# 🤝 Contributing Guide

**Project:** QR Generator Pro  
**Version:** 1.0.0  
**Maintainer:** Ahmad Isnan Wahyudi

---

# Welcome

Terima kasih telah tertarik untuk berkontribusi pada **QR Generator Pro**.

Kami sangat menghargai setiap kontribusi yang membantu meningkatkan kualitas project ini, baik berupa:

- Perbaikan bug
- Penambahan fitur
- Perbaikan dokumentasi
- Optimasi performa
- Penyempurnaan UI/UX
- Refactoring kode

---

# Code of Conduct

Seluruh kontributor diharapkan untuk:

- Bersikap sopan
- Menghormati sesama kontributor
- Memberikan kritik yang membangun
- Menggunakan bahasa yang profesional
- Menghindari konflik yang tidak perlu

---

# Contribution Workflow

```
Fork Repository
        │
        ▼
Clone Repository
        │
        ▼
Create Branch
        │
        ▼
Develop Feature
        │
        ▼
Testing
        │
        ▼
Commit Changes
        │
        ▼
Push Branch
        │
        ▼
Create Pull Request
        │
        ▼
Code Review
        │
        ▼
Merge
```

---

# Getting Started

Clone repository

```bash
git clone https://github.com/username/qr-generator-pro.git
```

Masuk ke folder project

```bash
cd qr-generator-pro
```

Buka menggunakan Visual Studio Code

```bash
code .
```

Jalankan menggunakan Live Server.

---

# Branch Strategy

Gunakan branch sesuai jenis pekerjaan.

## Feature

```
feature/download-png
```

```
feature/dark-mode
```

```
feature/history
```

---

## Bug Fix

```
bugfix/input-validation
```

---

## Documentation

```
docs/update-readme
```

---

## Refactor

```
refactor/qr-module
```

---

# Commit Convention

Gunakan Conventional Commits.

## Feature

```
feat: add PNG download feature
```

---

## Bug Fix

```
fix: resolve empty input validation
```

---

## Documentation

```
docs: update roadmap documentation
```

---

## Refactor

```
refactor: simplify QR generation logic
```

---

## Style

```
style: improve responsive layout
```

---

## Chore

```
chore: update dependencies
```

---

# Pull Request Guidelines

Sebelum membuat Pull Request, pastikan:

- [ ] Kode berjalan tanpa error
- [ ] Tidak ada conflict
- [ ] Dokumentasi diperbarui jika diperlukan
- [ ] Mengikuti Coding Standard
- [ ] Sudah melakukan testing

---

# Pull Request Template

Judul

```
feat: add SVG download feature
```

Deskripsi

```
## Description

Menambahkan fitur download SVG.

## Changes

- Add SVG export
- Update UI
- Update documentation

## Testing

- Desktop
- Mobile
- Chrome
- Firefox
```

---

# Issue Reporting

Jika menemukan bug, gunakan format berikut.

```
Title

Bug: QR not generated

Description

QR tidak muncul setelah tombol Generate ditekan.

Steps

1. Open Website
2. Enter URL
3. Click Generate

Expected Result

QR muncul.

Actual Result

Tidak ada QR.

Browser

Chrome 136

Operating System

Windows 11
```

---

# Feature Request

Gunakan template berikut.

```
Title

Feature Request: Dark Mode

Description

Tambahkan Dark Mode agar aplikasi lebih nyaman digunakan malam hari.

Benefit

- Better UX
- Modern Interface
```

---

# Development Checklist

Sebelum membuat Pull Request.

- [ ] Mengikuti Coding Standard
- [ ] Responsive
- [ ] Tidak ada console.log()
- [ ] Tidak ada warning
- [ ] Tidak ada error JavaScript
- [ ] Dokumentasi diperbarui

---

# Testing Checklist

Desktop

- [ ] Chrome
- [ ] Firefox
- [ ] Edge
- [ ] Safari

---

Mobile

- [ ] Android
- [ ] iPhone

---

Feature

- [ ] Generate QR
- [ ] Download PNG
- [ ] Copy Text
- [ ] Clear Input

---

# Code Review Checklist

Reviewer akan memeriksa:

- Keterbacaan kode
- Konsistensi style
- Penamaan variabel
- Performa
- Keamanan
- Dokumentasi
- Responsif

---

# Documentation Rules

Jika menambahkan fitur baru:

Wajib memperbarui:

- README.md
- ROADMAP.md
- CHANGELOG.md
- API.md (jika diperlukan)

---

# Coding Rules

Ikuti dokumen berikut.

```
docs/CODING_STANDARD.md
```

---

# Project Structure

```
qr-generator-pro/

├── docs/
├── css/
├── js/
├── libs/
├── assets/
├── index.html
└── README.md
```

---

# Communication

Gunakan GitHub Issues untuk:

- Bug Report
- Feature Request
- Discussion
- Improvement

---

# License

Dengan berkontribusi pada project ini, Anda menyetujui bahwa seluruh kontribusi akan berada di bawah lisensi project.

---

# Thank You

Terima kasih atas kontribusi Anda.

Setiap kontribusi, sekecil apa pun, sangat berarti bagi perkembangan **QR Generator Pro**.

Happy Coding! 🚀