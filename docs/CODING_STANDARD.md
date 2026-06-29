# 📝 Coding Standard

**Project:** QR Generator Pro  
**Version:** 1.0.0  
**Author:** Ahmad Isnan Wahyudi

---

# Overview

Dokumen ini berisi standar penulisan kode yang digunakan pada project **QR Generator Pro**.

Tujuan utama:

- Menjaga konsistensi kode
- Mempermudah maintenance
- Memudahkan kolaborasi
- Mengurangi bug
- Meningkatkan keterbacaan kode

---

# General Principles

Project ini mengikuti prinsip:

- Clean Code
- DRY (Don't Repeat Yourself)
- KISS (Keep It Simple, Stupid)
- YAGNI (You Aren't Gonna Need It)
- Single Responsibility Principle

---

# Project Structure

```
qr-generator-pro/

├── assets/
│
├── css/
│   ├── style.css
│   ├── variables.css
│   ├── animation.css
│   └── responsive.css
│
├── docs/
│
├── js/
│   ├── app.js
│   ├── qr.js
│   ├── download.js
│   ├── ui.js
│   └── utils.js
│
├── libs/
│
├── index.html
│
└── README.md
```

---

# Naming Convention

Gunakan bahasa Inggris untuk seluruh penamaan.

## Folder

Gunakan huruf kecil.

✅

```
assets
```

❌

```
Assets
```

---

## File

Gunakan kebab-case.

✅

```
download-file.js
```

❌

```
DownloadFile.js
```

---

## Variables

Gunakan camelCase.

✅

```javascript
const qrContainer = "";
```

❌

```javascript
const QR_CONTAINER = "";
```

---

## Constants

Gunakan UPPER_SNAKE_CASE.

✅

```javascript
const MAX_QR_SIZE = 500;
```

---

## Functions

Gunakan kata kerja.

✅

```javascript
generateQRCode()

downloadImage()

copyToClipboard()

showToast()

hideLoading()
```

❌

```javascript
qr()

download()

copy()
```

---

# HTML Standard

Gunakan Semantic HTML.

Contoh:

```html
<header></header>

<main></main>

<section></section>

<footer></footer>
```

---

Selalu gunakan indentasi 2 spasi.

```html
<section>
  <h1>QR Generator</h1>
</section>
```

---

Selalu gunakan atribut yang diperlukan.

```html
<img src="logo.png" alt="QR Generator Logo">
```

---

# CSS Standard

Gunakan pendekatan **BEM (Block Element Modifier)**.

## Contoh

```css
.card {}

.card__header {}

.card__body {}

.card--active {}
```

---

Gunakan CSS Variable.

```css
:root {
  --primary-color: #3B82F6;
  --background-color: #0F172A;
}
```

---

Hindari penggunaan ID selector.

❌

```css
#button {}
```

Gunakan class.

✅

```css
.button {}
```

---

Gunakan urutan properti berikut.

```css
.button {
  display: flex;
  width: 100%;
  padding: 12px;
  margin-top: 16px;
  color: white;
  background: blue;
  border-radius: 12px;
}
```

---

# JavaScript Standard

Gunakan `const` secara default.

Gunakan `let` jika nilai berubah.

Hindari `var`.

---

Gunakan Arrow Function.

✅

```javascript
const generateQRCode = () => {};
```

---

Gunakan Template Literal.

✅

```javascript
const message = `Hello ${username}`;
```

---

Gunakan Early Return.

✅

```javascript
if (!text) {
  return;
}
```

---

Gunakan Strict Comparison.

✅

```javascript
if (value === 10)
```

❌

```javascript
if (value == 10)
```

---

# Function Rules

Satu fungsi hanya memiliki satu tanggung jawab.

Panjang fungsi maksimal:

```
30 baris
```

Jika lebih panjang, pecah menjadi beberapa fungsi.

---

# Comments

Gunakan komentar hanya jika benar-benar diperlukan.

Contoh:

```javascript
// Generate QR Code
```

Jangan menjelaskan hal yang sudah jelas.

❌

```javascript
// Menambahkan angka 1
count++;
```

---

# Error Handling

Gunakan validasi sebelum proses.

```javascript
if (!inputValue.trim()) {
    showToast("Input cannot be empty");
    return;
}
```

---

# File Organization

Urutan isi file JavaScript.

1. Constants
2. Variables
3. DOM Elements
4. Utility Functions
5. Main Functions
6. Event Listeners
7. Initialization

---

# Event Listener

Letakkan di bagian bawah file.

```javascript
generateButton.addEventListener("click", generateQRCode);
```

---

# CSS Organization

Urutan penulisan.

1. Variables
2. Reset
3. Typography
4. Layout
5. Components
6. Utilities
7. Responsive

---

# Responsive Rules

Gunakan pendekatan Mobile First.

```css
.container {
  width: 100%;
}

@media (min-width: 768px) {

}

@media (min-width: 1024px) {

}
```

---

# Git Branch Strategy

```
main
```

Production.

```
develop
```

Development.

```
feature/*
```

New Feature.

```
bugfix/*
```

Bug Fix.

---

# Commit Convention

Gunakan Conventional Commits.

```
feat: add QR download feature
```

```
fix: resolve validation bug
```

```
style: improve button layout
```

```
docs: update roadmap
```

```
refactor: simplify QR generation
```

```
chore: update dependencies
```

---

# Code Review Checklist

Sebelum melakukan commit.

- [ ] Tidak ada console.log()
- [ ] Tidak ada kode yang tidak digunakan
- [ ] Tidak ada komentar yang tidak diperlukan
- [ ] Indentasi konsisten
- [ ] Nama variabel jelas
- [ ] Fungsi tidak terlalu panjang

---

# Performance Checklist

- [ ] Hindari DOM manipulation berulang
- [ ] Cache DOM Element
- [ ] Minimize Reflow
- [ ] Gunakan CSS Animation
- [ ] Hindari Inline Style

---

# Accessibility Checklist

- [ ] Semua gambar memiliki alt
- [ ] Semua tombol memiliki label
- [ ] Keyboard Navigation
- [ ] Focus State terlihat jelas
- [ ] Warna memiliki kontras yang baik

---

# Security Checklist

- [ ] Validasi input
- [ ] Hindari penggunaan innerHTML jika tidak diperlukan
- [ ] Gunakan textContent untuk teks biasa
- [ ] Jangan menyimpan data sensitif
- [ ] Tidak menggunakan eval()

---

# Documentation Rules

Setiap fungsi utama wajib memiliki dokumentasi.

Contoh:

```javascript
/**
 * Generate QR Code from user input.
 *
 * @param {string} text
 * @returns {void}
 */
```

---

# Code Quality Goals

Target kualitas kode:

| Metric | Target |
|--------|--------|
| ESLint Errors | 0 |
| Console Errors | 0 |
| Duplicate Code | < 5% |
| Lighthouse Performance | > 95 |
| Accessibility | > 95 |

---

# Best Practices

- Gunakan nama variabel yang deskriptif.
- Hindari hardcoded value.
- Pisahkan logika dan tampilan.
- Gunakan fungsi kecil yang fokus pada satu tugas.
- Selalu validasi input pengguna.
- Dokumentasikan perubahan penting pada CHANGELOG.md.

---

# Summary

Standar penulisan kode ini dibuat untuk memastikan seluruh source code **QR Generator Pro** tetap konsisten, mudah dipahami, dan siap dikembangkan di masa depan.

Seluruh kontributor diharapkan mengikuti pedoman ini sebelum melakukan perubahan pada project.