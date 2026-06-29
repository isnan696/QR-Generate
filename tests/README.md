# Testing Guide

Dokumen ini menjelaskan cara menguji QR Generator Pro.

## Tujuan Testing

- Memastikan QR Code dapat dibuat dari URL dan plain text.
- Memastikan validasi input kosong berjalan.
- Memastikan tombol Copy Text, Clear, dan Download PNG aktif pada kondisi yang tepat.
- Memastikan tampilan tetap responsif di desktop dan mobile.
- Memastikan aplikasi tidak menghasilkan error JavaScript di browser.

## Cara Menjalankan

1. Jalankan proyek menggunakan Live Server atau server lokal.
2. Buka halaman utama aplikasi.
3. Ikuti skenario pada `manual-test-cases.md`.
4. Untuk smoke test cepat, buka `tests/smoke-test.html` melalui server lokal yang sama.

Contoh URL jika server lokal berjalan pada port 5173:

```text
http://127.0.0.1:5173/tests/smoke-test.html
```

## Target Lulus

Semua test case prioritas tinggi harus berstatus Pass sebelum project dipublikasikan.
